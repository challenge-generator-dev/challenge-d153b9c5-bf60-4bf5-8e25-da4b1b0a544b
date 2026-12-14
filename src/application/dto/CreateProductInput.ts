export interface CreateProductInputShape {
  name: string;
  price: number;
  stock: number;
  category: string;
}

export class CreateProductInput {
  name: string;
  price: number;
  stock: number;
  category: string;

  constructor();
  constructor(input: CreateProductInputShape);
  constructor(
    name: string,
    price: number,
    stock: number,
    category: string
  );
  constructor(
    inputOrName?: CreateProductInputShape | string,
    price?: number,
    stock?: number,
    category?: string
  ) {
    if (typeof inputOrName === 'string') {
      this.name = inputOrName;
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      this.category = category ?? '';
      return;
    }

    if (inputOrName) {
      this.name = inputOrName.name;
      this.price = inputOrName.price;
      this.stock = inputOrName.stock;
      this.category = inputOrName.category;
      return;
    }

    this.name = '';
    this.price = 0;
    this.stock = 0;
    this.category = '';
  }

  static from(input: CreateProductInputShape): CreateProductInput {
    return new CreateProductInput({
      name: input.name,
      price: input.price,
      stock: input.stock,
      category: input.category,
    });
  }
}

export function isCreateProductInput(
  value: unknown
): value is CreateProductInput {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string'
  );
}

export default CreateProductInput;