export interface ProductSnapshot {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export class Product implements ProductSnapshot {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;

  constructor(snapshot: ProductSnapshot);
  constructor(
    id: string,
    name: string,
    price: number,
    stock: number,
    category: string,
    createdAt: string,
    updatedAt: string
  );
  constructor(
    snapshotOrId: ProductSnapshot | string,
    name?: string,
    price?: number,
    stock?: number,
    category?: string,
    createdAt?: string,
    updatedAt?: string
  ) {
    if (typeof snapshotOrId === 'string') {
      if (
        name === undefined ||
        price === undefined ||
        stock === undefined ||
        category === undefined ||
        createdAt === undefined ||
        updatedAt === undefined
      ) {
        throw new TypeError('All product attributes are required.');
      }

      this.id = snapshotOrId;
      this.name = name;
      this.price = price;
      this.stock = stock;
      this.category = category;
      this.createdAt = createdAt;
      this.updatedAt = updatedAt;
      return;
    }

    this.id = snapshotOrId.id;
    this.name = snapshotOrId.name;
    this.price = snapshotOrId.price;
    this.stock = snapshotOrId.stock;
    this.category = snapshotOrId.category;
    this.createdAt = snapshotOrId.createdAt;
    this.updatedAt = snapshotOrId.updatedAt;
  }

  static from(snapshot: ProductSnapshot): Product {
    return new Product({ ...snapshot });
  }

  static isProduct(value: unknown): value is Product {
    return isProduct(value);
  }
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

export default Product;