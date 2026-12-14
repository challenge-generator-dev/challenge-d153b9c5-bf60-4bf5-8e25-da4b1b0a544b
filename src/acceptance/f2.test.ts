import { Request, Response } from 'express';
import {
  DynamoDBDocumentClient,
  GetCommand,
  QueryCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { Product } from '../domain/models/Product';
import { DuplicateProductNameError } from '../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import { UpdateProductInput } from '../application/dto/UpdateProductInput';
import { ReadUpdateProductUseCase } from '../application/ports/in/ReadUpdateProductUseCase';
import { ProductReadUpdateRepository } from '../application/ports/out/ProductReadUpdateRepository';
import { ProductReadUpdateService } from '../application/use-cases/ProductReadUpdateService';
import { DynamoProductReadUpdateRepository } from '../infrastructure/persistence/dynamodb/DynamoProductReadUpdateRepository';
import { ProductReadUpdateController } from '../infrastructure/http/controllers/ProductReadUpdateController';

const CREATED_AT = '2026-01-01T00:00:00.000Z';
const UPDATED_AT = '2026-01-02T00:00:00.000Z';

function buildProduct(overrides: Partial<Product> = {}): Product {
  return new Product({
    id: overrides.id ?? 'product-1',
    name: overrides.name ?? 'Teclado',
    price: overrides.price ?? 120000,
    stock: overrides.stock ?? 5,
    category: overrides.category ?? 'Accesorios',
    createdAt: overrides.createdAt ?? CREATED_AT,
    updatedAt: overrides.updatedAt ?? CREATED_AT,
  });
}

function buildItem(
  overrides: Record<string, unknown> = {}
): Record<string, unknown> {
  return {
    id: 'product-1',
    name: 'Teclado',
    normalizedName: 'TECLADO',
    price: 120000,
    stock: 5,
    category: 'Accesorios',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    ...overrides,
  };
}

describe('ProductReadUpdateService', () => {
  function buildRepository() {
    const findById = jest.fn();
    const update = jest.fn();
    const repository = { findById, update };

    return {
      repository: repository as unknown as ProductReadUpdateRepository,
      findById,
      update,
    };
  }

  it('Obtiene producto por id', async () => {
    const product = buildProduct();
    const { repository, findById, update } = buildRepository();
    findById.mockResolvedValue(product);
    const service = new ProductReadUpdateService(repository);

    await expect(service.getById('product-1')).resolves.toBe(product);

    expect(findById).toHaveBeenCalledTimes(1);
    expect(findById).toHaveBeenCalledWith('product-1');
    expect(update).not.toHaveBeenCalled();
  });

  it('Informa producto inexistente al consultar', async () => {
    const { repository, findById, update } = buildRepository();
    findById.mockResolvedValue(null);
    const service = new ProductReadUpdateService(repository);

    await expect(service.getById('missing')).rejects.toBeInstanceOf(
      ProductNotFoundError
    );

    expect(update).not.toHaveBeenCalled();
  });

  it('Propaga un fallo de persistencia sin convertirlo en ausencia', async () => {
    const { repository, findById } = buildRepository();
    const failure = new PersistenceError(
      'DynamoDB unavailable',
      undefined,
      'find product by id'
    );
    findById.mockRejectedValue(failure);
    const service = new ProductReadUpdateService(repository);

    await expect(service.getById('product-1')).rejects.toBe(failure);
  });

  it('Rechaza actualización inválida sin escribir', async () => {
    const { repository, update } = buildRepository();
    const service = new ProductReadUpdateService(repository);
    const invalidChanges: unknown[] = [
      {},
      { name: '   ' },
      { name: 'Teclado', price: 0 },
      { name: 'Teclado', price: -1 },
      { name: 'Teclado', price: Number.NaN },
      { name: 'Teclado', price: '120000' },
    ];

    for (const changes of invalidChanges) {
      await expect(
        service.update('product-1', changes as UpdateProductInput)
      ).rejects.toBeInstanceOf(ValidationError);
    }

    expect(update).not.toHaveBeenCalled();
  });

  it('Actualiza solo campos permitidos', async () => {
    const updatedProduct = buildProduct({
      name: 'Teclado mecánico',
      price: 180000,
      stock: 0,
      updatedAt: UPDATED_AT,
    });
    const { repository, update } = buildRepository();
    update.mockResolvedValue(updatedProduct);
    const service = new ProductReadUpdateService(repository);
    const changes = {
      id: 'another-product',
      name: '  Teclado   mecánico  ',
      price: 180000,
      stock: 99,
      category: 'Otra categoría',
      createdAt: '1999-01-01T00:00:00.000Z',
    } as unknown as UpdateProductInput;

    await expect(service.update('product-1', changes)).resolves.toBe(
      updatedProduct
    );

    expect(update).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledWith('product-1', {
      name: 'Teclado mecánico',
      price: 180000,
    });
  });
});

describe('DynamoProductReadUpdateRepository', () => {
  function buildRepository() {
    const send = jest.fn();
    const client = { send } as unknown as DynamoDBDocumentClient;
    const repository = new DynamoProductReadUpdateRepository(
      client,
      'products',
      'normalizedName-index'
    );

    return { repository, send };
  }

  it('Lee el producto desde DynamoDB', async () => {
    const { repository, send } = buildRepository();
    send.mockResolvedValue({ Item: buildItem() });

    const result = await repository.findById('product-1');

    expect(result).toBeInstanceOf(Product);
    expect(result).toMatchObject({
      id: 'product-1',
      name: 'Teclado',
      price: 120000,
      stock: 5,
      category: 'Accesorios',
    });

    const getCommand = send.mock.calls[0][0] as GetCommand;
    expect(getCommand).toBeInstanceOf(GetCommand);
    expect(getCommand.input).toEqual({
      TableName: 'products',
      Key: { id: 'product-1' },
    });
  });

  it('Aplica actualización condicional y devuelve el nuevo estado', async () => {
    const { repository, send } = buildRepository();
    const updatedItem = buildItem({
      name: 'Teclado Pro',
      normalizedName: 'TECLADO PRO',
      price: 180000,
      updatedAt: UPDATED_AT,
    });

    send.mockImplementation(async (command: unknown) => {
      if (command instanceof QueryCommand) {
        return { Items: [] };
      }

      if (command instanceof UpdateCommand) {
        return { Attributes: updatedItem };
      }

      throw new Error('Unexpected DynamoDB command');
    });

    const result = await repository.update('product-1', {
      name: 'Teclado Pro',
      price: 180000,
    });

    expect(result).toMatchObject({
      id: 'product-1',
      name: 'Teclado Pro',
      price: 180000,
      stock: 5,
      category: 'Accesorios',
      createdAt: CREATED_AT,
      updatedAt: UPDATED_AT,
    });

    const updateCommand = send.mock.calls
      .map((call) => call[0] as unknown)
      .find(
        (command): command is UpdateCommand =>
          command instanceof UpdateCommand
      );

    if (!updateCommand) {
      throw new Error('The repository did not execute UpdateItem.');
    }

    expect(updateCommand.input.Key).toEqual({ id: 'product-1' });
    expect(updateCommand.input.ConditionExpression).toBe(
      'attribute_exists(id)'
    );
    expect(updateCommand.input.ReturnValues).toBe('ALL_NEW');
    expect(updateCommand.input.ExpressionAttributeValues).toMatchObject({
      ':name': 'Teclado Pro',
      ':normalizedName': 'TECLADO PRO',
      ':price': 180000,
    });
  });

  it('Distingue ausencia de producto de fallo de DynamoDB', async () => {
    const readRepository = buildRepository();
    readRepository.send.mockResolvedValue({});

    await expect(
      readRepository.repository.findById('missing')
    ).resolves.toBeNull();

    const conditionalError = new Error('Conditional check failed');
    conditionalError.name = 'ConditionalCheckFailedException';
    const conditionalRepository = buildRepository();
    conditionalRepository.send.mockRejectedValue(conditionalError);

    await expect(
      conditionalRepository.repository.update('missing', { price: 150000 })
    ).rejects.toBeInstanceOf(ProductNotFoundError);

    const sdkFailureRepository = buildRepository();
    sdkFailureRepository.send.mockRejectedValue(
      new Error('socket hang up')
    );

    await expect(
      sdkFailureRepository.repository.findById('product-1')
    ).rejects.toBeInstanceOf(PersistenceError);
    await expect(
      sdkFailureRepository.repository.update('product-1', { price: 150000 })
    ).rejects.toBeInstanceOf(PersistenceError);
  });

  it('Rechaza un nombre normalizado que pertenece a otro producto', async () => {
    const { repository, send } = buildRepository();
    send.mockImplementation(async (command: unknown) => {
      if (command instanceof QueryCommand) {
        return { Items: [buildItem({ id: 'another-product' })] };
      }

      throw new Error('UpdateItem should not be executed');
    });

    await expect(
      repository.update('product-1', { name: '  teclado  ' })
    ).rejects.toBeInstanceOf(DuplicateProductNameError);

    const executedUpdate = send.mock.calls.some(
      (call) => call[0] instanceof UpdateCommand
    );
    expect(executedUpdate).toBe(false);
  });
});

describe('ProductReadUpdateController', () => {
  function buildUseCase() {
    const getById = jest.fn();
    const update = jest.fn();
    const useCase = { getById, update };

    return {
      useCase: useCase as unknown as ReadUpdateProductUseCase,
      getById,
      update,
    };
  }

  function buildResponse() {
    const response = {
      status: jest.fn(),
      json: jest.fn(),
    };

    response.status.mockReturnValue(response);
    response.json.mockReturnValue(response);

    return response;
  }

  it('Expone lectura y actualización exitosas', async () => {
    const product = buildProduct();
    const updatedProduct = buildProduct({
      price: 150000,
      updatedAt: UPDATED_AT,
    });
    const { useCase, getById, update } = buildUseCase();
    getById.mockResolvedValue(product);
    update.mockResolvedValue(updatedProduct);
    const controller = new ProductReadUpdateController(useCase);
    const getRequest = {
      params: { id: 'product-1' },
      body: {},
    } as unknown as Request;
    const putRequest = {
      params: { id: 'product-1' },
      body: { price: 150000 },
    } as unknown as Request;
    const getResponse = buildResponse();
    const putResponse = buildResponse();

    await controller.getById(
      getRequest,
      getResponse as unknown as Response
    );
    await controller.update(
      putRequest,
      putResponse as unknown as Response
    );

    expect(getById).toHaveBeenCalledWith('product-1');
    expect(getResponse.status).toHaveBeenCalledWith(200);
    expect(getResponse.json).toHaveBeenCalledWith(product);
    expect(update).toHaveBeenCalledWith('product-1', { price: 150000 });
    expect(putResponse.status).toHaveBeenCalledWith(200);
    expect(putResponse.json).toHaveBeenCalledWith(updatedProduct);
  });

  it('Mapea 404 y 400 en lectura y actualización', async () => {
    const { useCase, getById, update } = buildUseCase();
    const controller = new ProductReadUpdateController(useCase);
    const request = {
      params: { id: 'product-1' },
      body: {},
    } as unknown as Request;

    getById.mockRejectedValue(new ProductNotFoundError('missing'));
    const missingReadResponse = buildResponse();
    await controller.getById(
      request,
      missingReadResponse as unknown as Response
    );

    expect(missingReadResponse.status).toHaveBeenCalledWith(404);
    expect(missingReadResponse.json).toHaveBeenCalledWith({
      error: expect.any(String),
    });

    update.mockRejectedValue(ValidationError.emptyUpdate());
    const invalidUpdateResponse = buildResponse();
    await controller.update(
      request,
      invalidUpdateResponse as unknown as Response
    );

    expect(invalidUpdateResponse.status).toHaveBeenCalledWith(400);
    expect(invalidUpdateResponse.json).toHaveBeenCalledWith({
      error: expect.any(String),
    });

    update.mockRejectedValue(new ProductNotFoundError('missing'));
    const missingUpdateResponse = buildResponse();
    await controller.update(
      request,
      missingUpdateResponse as unknown as Response
    );

    expect(missingUpdateResponse.status).toHaveBeenCalledWith(404);
    expect(missingUpdateResponse.json).toHaveBeenCalledWith({
      error: expect.any(String),
    });
  });

  it('Responde 500 sin filtrar detalles internos', async () => {
    const { useCase, getById, update } = buildUseCase();
    const controller = new ProductReadUpdateController(useCase);
    const request = {
      params: { id: 'product-1' },
      body: { price: 150000 },
    } as unknown as Request;

    getById.mockRejectedValue(new PersistenceError('sensitive AWS detail'));
    const readResponse = buildResponse();
    await controller.getById(request, readResponse as unknown as Response);

    update.mockRejectedValue(new Error('sensitive unexpected detail'));
    const updateResponse = buildResponse();
    await controller.update(
      request,
      updateResponse as unknown as Response
    );

    expect(readResponse.status).toHaveBeenCalledWith(500);
    expect(readResponse.json).toHaveBeenCalledWith({
      error: 'Internal server error',
    });
    expect(updateResponse.status).toHaveBeenCalledWith(500);
    expect(updateResponse.json).toHaveBeenCalledWith({
      error: 'Internal server error',
    });
    expect(JSON.stringify(readResponse.json.mock.calls[0][0])).not.toContain(
      'sensitive'
    );
    expect(JSON.stringify(updateResponse.json.mock.calls[0][0])).not.toContain(
      'sensitive'
    );
  });
});