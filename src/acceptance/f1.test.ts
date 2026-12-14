import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import type { Request, Response } from 'express';

import { CreateProductInput } from '../application/dto/CreateProductInput';
import type { CreateProductUseCase } from '../application/ports/in/CreateProductUseCase';
import type { ProductCreateRepository } from '../application/ports/out/ProductCreateRepository';
import { ProductCreator } from '../application/use-cases/ProductCreator';
import { DuplicateProductNameError } from '../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../domain/errors/PersistenceError';
import { ValidationError } from '../domain/errors/ValidationError';
import { Product } from '../domain/models/Product';
import { ProductCreateController } from '../infrastructure/http/controllers/ProductCreateController';
import { DynamoProductCreateRepository } from '../infrastructure/persistence/dynamodb/DynamoProductCreateRepository';

function buildProduct(): Product {
  return new Product(
    'product-1',
    'Teclado',
    120000,
    5,
    'Accesorios',
    '2026-01-01T00:00:00.000Z',
    '2026-01-01T00:00:00.000Z'
  );
}

function createResponseDouble() {
  const response = {
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return response;
}

describe('ProductCreator', () => {
  it('Crea un producto válido', async () => {
    const save = jest.fn();
    const repository = { save } as unknown as ProductCreateRepository;
    const creator = new ProductCreator(repository);

    const result = await creator.execute(
      new CreateProductInput({
        name: '  Teclado  ',
        price: 120000,
        stock: 5,
        category: 'Accesorios',
      })
    );

    expect(save).toHaveBeenCalledTimes(1);

    const savedProduct = save.mock.calls[0][0] as Product;
    expect(savedProduct.name).toBe('Teclado');
    expect(savedProduct.price).toBe(120000);
    expect(savedProduct.id).toEqual(expect.any(String));
    expect(savedProduct.id.length).toBeGreaterThan(0);
    expect(result).toBe(savedProduct);
  });

  it('Rechaza nombre o precio inválidos', async () => {
    const save = jest.fn();
    const repository = { save } as unknown as ProductCreateRepository;
    const creator = new ProductCreator(repository);

    const invalidInputs = [
      new CreateProductInput({
        name: '   ',
        price: 120000,
        stock: 5,
        category: 'Accesorios',
      }),
      ...[0, -100, Number.NaN, Number.POSITIVE_INFINITY].map(
        (price) =>
          new CreateProductInput({
            name: 'Teclado',
            price,
            stock: 5,
            category: 'Accesorios',
          })
      ),
    ];

    for (const input of invalidInputs) {
      await expect(creator.execute(input)).rejects.toBeInstanceOf(
        ValidationError
      );
    }

    expect(save).not.toHaveBeenCalled();
  });

  it('No confirma creación si falla la persistencia', async () => {
    const cause = new Error('DynamoDB no disponible');
    const save = jest.fn().mockRejectedValue(cause);
    const repository = { save } as unknown as ProductCreateRepository;
    const creator = new ProductCreator(repository);

    await expect(
      creator.execute(
        new CreateProductInput({
          name: 'Teclado',
          price: 120000,
          stock: 5,
          category: 'Accesorios',
        })
      )
    ).rejects.toBe(cause);
  });
});

describe('DynamoProductCreateRepository', () => {
  it('Persiste producto con escritura condicional', async () => {
    const send = jest.fn().mockResolvedValue({ Items: [] });
    const client = { send } as unknown as DynamoDBDocumentClient;
    const repository = new DynamoProductCreateRepository(
      client,
      'Products',
      'normalizedName-index'
    );

    await repository.save(buildProduct());

    const commands = send.mock.calls.map((call) => call[0] as unknown);
    const queryCommand = commands.find(
      (command): command is QueryCommand => command instanceof QueryCommand
    );
    const putCommand = commands.find(
      (command): command is PutCommand => command instanceof PutCommand
    );

    expect(queryCommand?.input).toMatchObject({
      TableName: 'Products',
      IndexName: 'normalizedName-index',
      KeyConditionExpression: 'normalizedName = :normalizedName',
    });
    expect(putCommand).toBeDefined();
    expect(putCommand?.input).toMatchObject({
      TableName: 'Products',
      ConditionExpression: 'attribute_not_exists(id)',
      Item: {
        id: 'product-1',
        name: 'Teclado',
        normalizedName: 'TECLADO',
        price: 120000,
        stock: 5,
        category: 'Accesorios',
      },
    });
  });

  it('Traduce fallos de DynamoDB al guardar', async () => {
    const send = jest.fn();
    const client = { send } as unknown as DynamoDBDocumentClient;
    const repository = new DynamoProductCreateRepository(
      client,
      'Products',
      'normalizedName-index'
    );

    const causes = [
      Object.assign(new Error('Service unavailable'), {
        name: 'ServiceUnavailable',
      }),
      Object.assign(new Error('Conditional check failed'), {
        name: 'ConditionalCheckFailedException',
      }),
    ];

    for (const cause of causes) {
      send.mockReset();
      send.mockResolvedValueOnce({ Items: [] });
      send.mockRejectedValueOnce(cause);

      let capturedError: unknown;

      try {
        await repository.save(buildProduct());
      } catch (error) {
        capturedError = error;
      }

      expect(capturedError).toBeInstanceOf(PersistenceError);
      expect(
        (capturedError as Error & { cause?: unknown }).cause
      ).toBe(cause);
      expect((capturedError as Error).message).not.toContain('Express');
    }
  });

  it('Traduce un nombre duplicado detectado en el índice', async () => {
    const send = jest.fn().mockResolvedValueOnce({
      Items: [{ id: 'existing-product' }],
    });
    const client = { send } as unknown as DynamoDBDocumentClient;
    const repository = new DynamoProductCreateRepository(
      client,
      'Products',
      'normalizedName-index'
    );

    await expect(repository.save(buildProduct())).rejects.toBeInstanceOf(
      DuplicateProductNameError
    );
  });
});

describe('ProductCreateController', () => {
  const validBody = {
    name: 'Teclado',
    price: 120000,
    stock: 5,
    category: 'Accesorios',
  };

  it('Responde 201 al crear producto', async () => {
    const product = buildProduct();
    const execute = jest.fn().mockResolvedValue(product);
    const useCase = { execute } as unknown as CreateProductUseCase;
    const controller = new ProductCreateController(useCase);
    const response = createResponseDouble();

    await controller.create(
      { body: validBody } as Request,
      response as unknown as Response
    );

    expect(execute).toHaveBeenCalledTimes(1);
    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.json).toHaveBeenCalledWith(product);
  });

  it('Responde 400 ante datos inválidos', async () => {
    const validationError = new ValidationError(
      'El nombre del producto es obligatorio.',
      'name'
    );
    const execute = jest.fn().mockRejectedValue(validationError);
    const useCase = { execute } as unknown as CreateProductUseCase;
    const controller = new ProductCreateController(useCase);
    const response = createResponseDouble();

    await controller.create(
      { body: { ...validBody, name: '' } } as Request,
      response as unknown as Response
    );

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({
      message: validationError.message,
    });
    expect(JSON.stringify(response.json.mock.calls[0][0])).not.toContain(
      'stack'
    );
  });

  it('Responde 500 ante fallo de persistencia', async () => {
    const persistenceError = new PersistenceError(
      'Connection refused by internal host',
      new Error('Connection refused by internal host'),
      'createProduct'
    );
    const execute = jest.fn().mockRejectedValue(persistenceError);
    const useCase = { execute } as unknown as CreateProductUseCase;
    const controller = new ProductCreateController(useCase);
    const response = createResponseDouble();

    await controller.create(
      { body: validBody } as Request,
      response as unknown as Response
    );

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({
      message: 'No se pudo crear el producto.',
    });
    expect(JSON.stringify(response.json.mock.calls[0][0])).not.toContain(
      'Connection refused'
    );
  });
});