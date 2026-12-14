import {
  Product,
  ProductSnapshot,
} from '../../../domain/models/Product';

/**
 * Representación persistida de un producto en la tabla de DynamoDB.
 *
 * La clave primaria es id. normalizedName contiene el nombre recortado,
 * normalizado y sin distinción de mayúsculas que alimenta el índice secundario
 * utilizado para detectar nombres duplicados.
 */
export interface DynamoProductItem {
  id: string;
  name: string;
  normalizedName: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

/** Clave mínima necesaria para operaciones GetItem, UpdateItem y DeleteItem. */
export type DynamoProductItemKey = Pick<DynamoProductItem, 'id'>;

const WHITESPACE_PATTERN = /\s+/g;
const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;

/**
 * Genera el valor del índice de unicidad con la misma regla utilizada por los
 * adaptadores de escritura: recorta extremos, colapsa espacios, elimina
 * diacríticos y convierte el resultado a mayúsculas.
 */
export function normalizeProductName(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

/**
 * Comprueba que un valor leído de DynamoDB contiene todos los atributos
 * requeridos antes de convertirlo en una entidad del dominio.
 */
export function isDynamoProductItem(
  value: unknown
): value is DynamoProductItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.normalizedName === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    typeof item.stock === 'number' &&
    Number.isInteger(item.stock) &&
    typeof item.category === 'string' &&
    typeof item.createdAt === 'string' &&
    typeof item.updatedAt === 'string'
  );
}

/**
 * Convierte el registro persistido en una instantánea del dominio, omitiendo
 * atributos exclusivos de infraestructura como normalizedName.
 */
export function toProductSnapshot(
  item: DynamoProductItem
): ProductSnapshot {
  return {
    id: item.id,
    name: item.name,
    price: item.price,
    stock: item.stock,
    category: item.category,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

/** Reconstruye la entidad Product a partir de un ítem válido de DynamoDB. */
export function toProduct(item: DynamoProductItem): Product {
  return new Product(toProductSnapshot(item));
}

/**
 * Construye el ítem persistible a partir del agregado. Si el adaptador ya
 * calculó normalizedName puede proporcionarlo; en caso contrario se deriva del
 * nombre actual del producto.
 */
export function toDynamoProductItem(
  product: Product,
  normalizedName: string = normalizeProductName(product.name)
): DynamoProductItem {
  return {
    id: product.id,
    name: product.name,
    normalizedName,
    price: product.price,
    stock: product.stock,
    category: product.category,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

/** Alias de mapeo hacia el dominio para adaptadores de lectura. */
export function toDomain(item: DynamoProductItem): Product {
  return toProduct(item);
}

/** Alias de mapeo desde el dominio para adaptadores de escritura. */
export function fromProduct(
  product: Product,
  normalizedName?: string
): DynamoProductItem {
  return toDynamoProductItem(product, normalizedName);
}