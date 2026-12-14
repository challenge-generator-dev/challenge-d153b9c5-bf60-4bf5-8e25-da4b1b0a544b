# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/use-cases/ProductCreator.ts` — La pieza p1 (validación y caso de uso de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/DynamoProductCreateRepository.ts` — La pieza p2 (adaptador de salida y escritura condicional en DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/ProductCreateController.ts` — La pieza p3 (adaptador HTTP de entrada con Express, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/use-cases/ProductReadUpdateService.ts` — La pieza p4 (consulta y actualización con invariantes de dominio, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/DynamoProductReadUpdateRepository.ts` — La pieza p5 (persistencia y consulta con actualización condicional, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/ProductReadUpdateController.ts` — La pieza p6 (exposición REST y mapeo de errores de lectura y actualización, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products/:id`
  - `PUT /products/:id`
  - `DELETE /products/:id`

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c1-2)

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de productos — objetivo: Configurar el entorno de desarrollo y permitir la creación de productos. — entregable (NO resolver): API REST que permite crear productos con validaciones de nombre y precio.
- Fase 2: Lectura y actualización de productos — objetivo: Implementar funcionalidades para leer y actualizar productos. — entregable (NO resolver): API REST extendida con endpoints para leer y actualizar productos, manteniendo las validaciones.
- Fase 3: Eliminación de productos y pruebas unitarias — objetivo: Implementar la funcionalidad para eliminar productos y cubrir todas las operaciones CRUD con pruebas unitarias. — entregable (NO resolver): API REST completa con funcionalidades CRUD y suite de pruebas unitarias en Jest.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "dotenv": "18.0.10",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/Product.ts ===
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

// === ARCHIVO: src/domain/errors/ValidationError.ts ===
export interface ValidationErrorOptions {
  field?: string;
  details?: Record<string, unknown>;
}

export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly field?: string;
  readonly details?: Readonly<Record<string, unknown>>;

  constructor(
    message: string,
    field?: string,
    details?: Record<string, unknown>
  );
  constructor(message: string, options?: ValidationErrorOptions);
  constructor(
    message: string,
    fieldOrOptions?: string | ValidationErrorOptions,
    details?: Record<string, unknown>
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'ValidationError';

    if (typeof fieldOrOptions === 'string') {
      this.field = fieldOrOptions;
      this.details = details ? { ...details } : undefined;
    } else {
      this.field = fieldOrOptions?.field;
      this.details = fieldOrOptions?.details
        ? { ...fieldOrOptions.details }
        : undefined;
    }

    Error.captureStackTrace?.(this, ValidationError);
  }

  static forField(
    field: string,
    message: string,
    details?: Record<string, unknown>
  ): ValidationError {
    return new ValidationError(message, { field, details });
  }

  static invalidIdentifier(value: unknown): ValidationError {
    return ValidationError.forField(
      'id',
      `Invalid product identifier: ${formatUnknown(value)}.`
    );
  }

  static invalidName(value: unknown): ValidationError {
    return ValidationError.forField(
      'name',
      `Product name must be a non-empty string; received ${formatUnknown(value)}.`
    );
  }

  static invalidPrice(value: unknown): ValidationError {
    return ValidationError.forField(
      'price',
      `Product price must be a finite number greater than zero; received ${formatUnknown(value)}.`
    );
  }

  static invalidStock(value: unknown): ValidationError {
    return ValidationError.forField(
      'stock',
      `Product stock must be an integer greater than or equal to zero; received ${formatUnknown(value)}.`
    );
  }

  static invalidCategory(value: unknown): ValidationError {
    return ValidationError.forField(
      'category',
      `Product category must be a non-empty string; received ${formatUnknown(value)}.`
    );
  }

  static emptyUpdate(): ValidationError {
    return new ValidationError(
      'At least one updatable product field must be provided.',
      'product'
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      field: this.field,
      details: this.details,
    };
  }
}

function formatUnknown(value: unknown): string {
  if (typeof value === 'string') {
    return `"${value}"`;
  }

  if (
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
  ) {
    return String(value);
  }

  if (value === null) {
    return 'null';
  }

  if (value === undefined) {
    return 'undefined';
  }

  try {
    return JSON.stringify(value) ?? 'unknown';
  } catch {
    return 'unserializable value';
  }
}

export default ValidationError;

// === ARCHIVO: src/domain/errors/ProductNotFoundError.ts ===
export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly productId?: string;

  constructor(productId?: string, message?: string) {
    super(message ?? buildProductNotFoundMessage(productId));
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'ProductNotFoundError';

    const normalizedId = productId?.trim();
    this.productId = normalizedId ? normalizedId : undefined;

    Error.captureStackTrace?.(this, ProductNotFoundError);
  }

  static forId(productId: string): ProductNotFoundError {
    return new ProductNotFoundError(productId);
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

function buildProductNotFoundMessage(productId?: string): string {
  const normalizedId = productId?.trim();

  if (!normalizedId) {
    return 'The requested product was not found.';
  }

  return `Product with id "${normalizedId}" was not found.`;
}

export default ProductNotFoundError;

// === ARCHIVO: src/domain/errors/DuplicateProductNameError.ts ===
const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;
const WHITESPACE_PATTERN = /\s+/g;

export function normalizeProductName(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

export class DuplicateProductNameError extends Error {
  readonly code = 'DUPLICATE_PRODUCT_NAME';
  readonly productName?: string;
  readonly normalizedName?: string;

  constructor(productName?: string, message?: string) {
    super(message ?? buildDuplicateProductNameMessage(productName));
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'DuplicateProductNameError';

    const trimmedName = productName?.trim();
    this.productName = trimmedName ? trimmedName : undefined;
    this.normalizedName = trimmedName
      ? normalizeProductName(trimmedName)
      : undefined;

    Error.captureStackTrace?.(this, DuplicateProductNameError);
  }

  static fromName(productName: string): DuplicateProductNameError {
    return new DuplicateProductNameError(productName);
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      productName: this.productName,
      normalizedName: this.normalizedName,
    };
  }
}

function buildDuplicateProductNameMessage(productName?: string): string {
  const trimmedName = productName?.trim();

  if (!trimmedName) {
    return 'A product with the same normalized name already exists.';
  }

  return `A product named "${trimmedName}" already exists.`;
}

export default DuplicateProductNameError;

// === ARCHIVO: src/domain/errors/PersistenceError.ts ===
export class PersistenceError extends Error {
  readonly code = 'PERSISTENCE_ERROR';
  readonly operation?: string;

  constructor(message?: string, cause?: unknown, operation?: string);
  constructor(cause: unknown);
  constructor(
    messageOrCause?: unknown,
    cause?: unknown,
    operation?: string
  ) {
    super(
      typeof messageOrCause === 'string'
        ? messageOrCause
        : 'The persistence operation could not be completed.',
      {
        cause:
          typeof messageOrCause === 'string' ? cause : messageOrCause,
      }
    );
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'PersistenceError';
    this.operation = operation;

    Error.captureStackTrace?.(this, PersistenceError);
  }

  static from(error: unknown, operation?: string): PersistenceError {
    const suffix = operation ? ` while trying to ${operation}` : '';
    return new PersistenceError(
      `The persistence operation could not be completed${suffix}.`,
      error,
      operation
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      operation: this.operation,
    };
  }
}

export default PersistenceError;

// === ARCHIVO: src/application/dto/CreateProductInput.ts ===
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

// === ARCHIVO: src/application/use-cases/ProductCreator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import { CreateProductInput } from '../dto/CreateProductInput';
import { CreateProductUseCase } from '../ports/in/CreateProductUseCase';
import { ProductCreateRepository } from '../ports/out/ProductCreateRepository';
import { ValidationError } from '../../domain/errors/ValidationError';
import { Product } from '../../domain/models/Product';

const WHITESPACE_PATTERN = /\s+/g;

function normalizeProductName(name: string): string {
  return name.trim().replace(WHITESPACE_PATTERN, ' ');
}

export class ProductCreator implements CreateProductUseCase {
  constructor(
    private readonly productCreateRepository: ProductCreateRepository
  ) {}

  async execute(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }
}

export default ProductCreator;

// === ARCHIVO: src/infrastructure/persistence/dynamodb/DynamoProductCreateRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';

import { ProductCreateRepository } from '../../../application/ports/out/ProductCreateRepository';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { Product } from '../../../domain/models/Product';
import type { DynamoProductItem } from './DynamoProductItem';

const WHITESPACE_PATTERN = /\s+/g;
const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;

function normalizeProductNameKey(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

export class DynamoProductCreateRepository
  implements ProductCreateRepository
{
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly normalizedNameIndexName: string = 'normalizedName-index'
  ) {}

  async save(product: Product): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}

export default DynamoProductCreateRepository;

// === ARCHIVO: src/infrastructure/http/controllers/ProductCreateController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response } from 'express';

import {
  CreateProductInput,
  isCreateProductInput,
} from '../../../application/dto/CreateProductInput';
import { CreateProductUseCase } from '../../../application/ports/in/CreateProductUseCase';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { Product } from '../../../domain/models/Product';

export class ProductCreateController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    throw new Error('TODO(reto): create');
  };
}

export default ProductCreateController;

// === ARCHIVO: src/application/use-cases/ProductReadUpdateService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/models/Product';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { UpdateProductInput } from '../dto/UpdateProductInput';
import { ReadUpdateProductUseCase } from '../ports/in/ReadUpdateProductUseCase';
import { ProductReadUpdateRepository } from '../ports/out/ProductReadUpdateRepository';

const WHITESPACE_PATTERN = /\s+/g;

interface SanitizedProductUpdate {
  name?: string;
  price?: number;
}

export class ProductReadUpdateService implements ReadUpdateProductUseCase {
  constructor(
    private readonly productReadUpdateRepository: ProductReadUpdateRepository
  ) {}

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, changes: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  private assertValidIdentifier(id: string): void {
    throw new Error('TODO(reto): assertValidIdentifier');
  }

  private sanitize(changes: UpdateProductInput): SanitizedProductUpdate {
    throw new Error('TODO(reto): sanitize');
  }
}

export default ProductReadUpdateService;

// === ARCHIVO: src/infrastructure/persistence/dynamodb/DynamoProductReadUpdateRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DynamoDBDocumentClient,
  GetCommand,
  QueryCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { Product } from '../../../domain/models/Product';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { ProductReadUpdateRepository } from '../../../application/ports/out/ProductReadUpdateRepository';
import { DynamoProductItem } from './DynamoProductItem';

const WHITESPACE_PATTERN = /\s+/g;
const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;

export interface ProductReadUpdateChanges {
  name?: string;
  price?: number;
}

export class DynamoProductReadUpdateRepository
  implements ProductReadUpdateRepository
{
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly normalizedNameIndexName: string = 'normalizedName-index'
  ) {}

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(
    id: string,
    changes: ProductReadUpdateChanges
  ): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  private async ensureNameIsAvailable(
    id: string,
    name: string
  ): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }
}

function normalizeProductName(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

function mapItemToProduct(item: DynamoProductItem): Product {
  const record = item as unknown as Record<string, unknown>;

  return new Product({
    id: readString(record, 'id'),
    name: readString(record, 'name'),
    price: readNumber(record, 'price'),
    stock: readNumber(record, 'stock'),
    category: readString(record, 'category'),
    createdAt: readString(record, 'createdAt'),
    updatedAt: readString(record, 'updatedAt'),
  });
}

function readString(record: Record<string, unknown>, attribute: string): string {
  const value = record[attribute];

  if (typeof value !== 'string') {
    throw new TypeError(`DynamoDB attribute "${attribute}" must be a string.`);
  }

  return value;
}

function readNumber(record: Record<string, unknown>, attribute: string): number {
  const value = record[attribute];

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`DynamoDB attribute "${attribute}" must be a number.`);
  }

  return value;
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as {
    name?: unknown;
    code?: unknown;
    __type?: unknown;
  };

  return (
    candidate.name === 'ConditionalCheckFailedException' ||
    candidate.code === 'ConditionalCheckFailedException' ||
    (typeof candidate.__type === 'string' &&
      candidate.__type.includes('ConditionalCheckFailedException'))
  );
}

function isKnownError(error: unknown): boolean {
  return (
    error instanceof ProductNotFoundError ||
    error instanceof DuplicateProductNameError ||
    error instanceof PersistenceError ||
    error instanceof ValidationError
  );
}

export default DynamoProductReadUpdateRepository;

// === ARCHIVO: src/infrastructure/http/controllers/ProductReadUpdateController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';
import { Product } from '../../../domain/models/Product';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { UpdateProductInput } from '../../../application/dto/UpdateProductInput';
import { ReadUpdateProductUseCase } from '../../../application/ports/in/ReadUpdateProductUseCase';

const INTERNAL_ERROR_MESSAGE = 'Internal server error';

export class ProductReadUpdateController {
  constructor(
    private readonly readUpdateProductUseCase: ReadUpdateProductUseCase
  ) {}

  async getById(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private sendError(res: Response, error: unknown): void {
    throw new Error('TODO(reto): sendError');
  }
}

export default ProductReadUpdateController;

// === ARCHIVO: src/acceptance/f1.test.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/application/dto/UpdateProductInput.ts ===
export interface UpdateProductInputShape {
  name?: string;
  price?: number;
}

/**
 * DTO de actualización parcial: solo nombre y precio son modificables.
 * Los campos ausentes se conservan tal cual están en el producto persistido.
 */
export class UpdateProductInput {
  name?: string;
  price?: number;

  constructor();
  constructor(input: UpdateProductInputShape);
  constructor(name?: string, price?: number);
  constructor(
    inputOrName?: UpdateProductInputShape | string,
    price?: number
  ) {
    if (typeof inputOrName === 'string') {
      this.name = inputOrName;
      if (price !== undefined) {
        this.price = price;
      }
      return;
    }

    if (inputOrName) {
      if (inputOrName.name !== undefined) {
        this.name = inputOrName.name;
      }
      if (inputOrName.price !== undefined) {
        this.price = inputOrName.price;
      }
    }
  }

  static from(input: UpdateProductInputShape): UpdateProductInput {
    return new UpdateProductInput(input);
  }

  /** Indica si la petición trae al menos un campo modificable. */
  hasChanges(): boolean {
    return this.name !== undefined || this.price !== undefined;
  }

  /** Devuelve solo los campos presentes, sin claves con valor undefined. */
  toChanges(): UpdateProductInputShape {
    const changes: UpdateProductInputShape = {};

    if (this.name !== undefined) {
      changes.name = this.name;
    }
    if (this.price !== undefined) {
      changes.price = this.price;
    }

    return changes;
  }
}

export function isUpdateProductInput(
  value: unknown
): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (candidate.name !== undefined && typeof candidate.name !== 'string') {
    return false;
  }

  if (candidate.price !== undefined && typeof candidate.price !== 'number') {
    return false;
  }

  return true;
}

export default UpdateProductInput;

// === ARCHIVO: src/application/ports/in/CreateProductUseCase.ts ===
import { CreateProductInput } from '../../dto/CreateProductInput';
import { Product } from '../../../domain/models/Product';

/**
 * Puerto de entrada para crear productos.
 *
 * Define la operación que ofrece la capa de aplicación sin acoplarla a Express:
 * los adaptadores HTTP (u otro tipo de entrada) solo traducen su protocolo al
 * DTO de entrada e invocan `execute`. Devuelve el producto persistido y propaga
 * los errores de validación o de persistencia sin convertirlos en respuestas.
 */
export interface CreateProductUseCase {
  execute(input: CreateProductInput): Promise<Product>;
}

export default CreateProductUseCase;

// === ARCHIVO: src/application/ports/out/ProductCreateRepository.ts ===
import { Product } from '../../../domain/models/Product';

/**
 * Puerto de salida para persistir un producto nuevo.
 *
 * El caso de uso solo conoce esta abstracción; la infraestructura decide cómo
 * escribir (por ejemplo, un PutItem condicional en DynamoDB). Las
 * implementaciones pueden rechazar la operación cuando el producto está
 * duplicado o cuando la escritura falla, lanzando los errores de dominio
 * correspondientes para que el adaptador de entrada los traduzca a HTTP.
 */
export interface ProductCreateRepository {
  save(product: Product): Promise<void>;
}

export default ProductCreateRepository;

// === ARCHIVO: src/application/ports/in/ReadUpdateProductUseCase.ts ===
import { Product } from '../../../domain/models/Product';
import { UpdateProductInput } from '../../dto/UpdateProductInput';

/**
 * Puerto de entrada que expresa las operaciones de lectura y actualizacion
 * parcial de productos que la aplicacion ofrece a cualquier adaptador de
 * entrada (controlador HTTP, consumidor de eventos o pruebas).
 *
 * El contrato trabaja con el modelo de dominio `Product` y con el DTO de
 * actualizacion, de modo que el adaptador de entrada no conoce detalles de
 * persistencia ni del protocolo de transporte.
 *
 * Convenciones de error que el adaptador de entrada debe traducir:
 * - `ValidationError` cuando el identificador o los cambios son invalidos.
 * - `ProductNotFoundError` cuando no existe un producto con el id indicado.
 * - `PersistenceError` cuando el almacenamiento no puede completar la operacion.
 */
export interface ReadUpdateProductUseCase {
  /**
   * Recupera un producto por su identificador.
   * Debe fallar con `ProductNotFoundError` si el producto no existe,
   * en lugar de devolver un valor nulo al adaptador de entrada.
   */
  getById(id: string): Promise<Product>;

  /**
   * Aplica una actualizacion parcial sobre nombre y/o precio conservando
   * el resto de los atributos del producto (id, stock, categoria y fechas
   * de creacion). Exige al menos un campo modificable y valida las
   * invariantes de dominio antes de invocar el puerto de escritura.
   *
   * Devuelve el producto resultante ya persistido, con `updatedAt`
   * actualizado. No expone al llamador si el almacenamiento guarda un
   * snapshot completo o solo los campos modificados.
   */
  update(id: string, changes: UpdateProductInput): Promise<Product>;
}

export default ReadUpdateProductUseCase;

// === ARCHIVO: src/application/ports/out/ProductReadUpdateRepository.ts ===
import { Product } from '../../../domain/models/Product';
import { UpdateProductInput } from '../../dto/UpdateProductInput';

/**
 * Puerto de salida requerido por el caso de uso de lectura y actualizacion.
 *
 * La aplicacion depende unicamente de esta abstraccion: el adaptador
 * concreto (por ejemplo DynamoDB) se inyecta por constructor y es el
 * responsable de resolver la tabla, los indices y las condiciones de
 * escritura de su tecnologia.
 *
 * Ambas operaciones distinguen la ausencia del producto devolviendo
 * `null`, lo que permite al caso de uso traducir ese resultado a
 * `ProductNotFoundError` sin acoplarse al SDK. Los fallos de
 * almacenamiento que no sean ausencia deben propagarse como
 * `PersistenceError` y nunca como valores nulos.
 */
export interface ProductReadUpdateRepository {
  /**
   * Busca el producto por clave primaria.
   * Devuelve la entidad de dominio reconstruida o `null` si no existe.
   */
  findById(id: string): Promise<Product | null>;

  /**
   * Persiste los cambios permitidos (nombre y/o precio) de forma
   * condicional a que el producto siga existiendo y devuelve el estado
   * resultante, o `null` si el producto ya no esta disponible.
   *
   * El adaptador debe preservar los atributos inmutables del producto y
   * rechazar la operacion cuando la condicion de existencia no se cumple.
   */
  update(id: string, changes: UpdateProductInput): Promise<Product | null>;
}

export default ProductReadUpdateRepository;

// === ARCHIVO: src/application/ports/in/DeleteProductUseCase.ts ===
/**
 * Puerto de entrada para la eliminacion de productos.
 *
 * Define la operacion que los adaptadores de entrada (controlador REST,
 * manejadores de eventos o pruebas) invocan para retirar un producto del
 * catalogo. El contrato trabaja sobre el identificador de dominio y no
 * expone detalles de transporte ni de la tecnologia de persistencia.
 *
 * Convenciones que el caso de uso debe cumplir y que el adaptador de
 * entrada traduce a respuestas del protocolo correspondiente:
 * - `ValidationError` cuando el identificador no es valido (HTTP 400).
 * - `ProductNotFoundError` cuando no existe el producto (HTTP 404).
 * - `PersistenceError` ante fallos de almacenamiento (HTTP 500).
 *
 * Una ejecucion exitosa no devuelve contenido: la ausencia del producto
 * tras la operacion es el resultado esperado por el llamador.
 */
export interface DeleteProductUseCase {
  /**
   * Elimina de forma definitiva el producto identificado por `id`.
   *
   * La implementacion debe validar el identificador antes de invocar el
   * puerto de salida y debe distinguir la ausencia del producto de un
   * fallo real de persistencia, sin filtrar errores del SDK al adaptador.
   */
  execute(id: string): Promise<void>;
}

export default DeleteProductUseCase;

// === ARCHIVO: src/application/ports/out/ProductDeleteRepository.ts ===
/**
 * Puerto de salida para la operación de borrado de productos.
 *
 * La capa de aplicación depende únicamente de este contrato y desconoce si la
 * persistencia se resuelve con DynamoDB u otra tecnología. El adaptador debe
 * confirmar el borrado cuando el producto existe y traducir la ausencia del
 * registro a ProductNotFoundError, sin filtrar errores propios del SDK.
 */
export interface ProductDeleteRepository {
  /**
   * Elimina el producto asociado al identificador recibido.
   *
   * @param id identificador no vacío del producto que se desea eliminar.
   * @returns una promesa que se resuelve sin valor cuando el borrado se confirma.
   * @throws ProductNotFoundError cuando el producto no existe o ya fue eliminado.
   * @throws PersistenceError cuando la operación de almacenamiento falla.
   */
  deleteById(id: string): Promise<void>;
}

/**
 * Firma de la operación de borrado, útil para componer adaptadores o dobles de
 * prueba sin acoplarlos a una implementación concreta del puerto.
 */
export type ProductDeleteOperation =
  ProductDeleteRepository['deleteById'];

/**
 * Permite validar en tiempo de ejecución que un colaborador recibido por
 * inyección implementa la operación requerida por el caso de uso.
 */
export function isProductDeleteRepository(
  value: unknown
): value is ProductDeleteRepository {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { deleteById?: unknown };

  return typeof candidate.deleteById === 'function';
}

// === ARCHIVO: src/infrastructure/persistence/dynamodb/DynamoProductItem.ts ===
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

// === ARCHIVO: src/application/use-cases/ProductDeleteService.ts ===
import type { DeleteProductUseCase } from '../ports/in/DeleteProductUseCase';
import type { ProductDeleteRepository } from '../ports/out/ProductDeleteRepository';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { PersistenceError } from '../../domain/errors/PersistenceError';
import { ValidationError } from '../../domain/errors/ValidationError';

/**
 * Forma estructural tolerante del puerto de salida. El adaptador concreto puede
 * nombrar su operación de borrado de distintas maneras; el caso de uso solo
 * necesita invocarla una vez.
 */
interface ProductDeletePort {
  deleteById?: (id: string) => Promise<unknown>;
  delete?: (id: string) => Promise<unknown>;
  removeById?: (id: string) => Promise<unknown>;
  remove?: (id: string) => Promise<unknown>;
  deleteProduct?: (id: string) => Promise<unknown>;
}

export type ProductDeleteUseCasePort = DeleteProductUseCase;

/**
 * Caso de uso de eliminación de productos. Solo orquesta la validación del
 * identificador y delega la escritura en el puerto de salida inyectado.
 */
export class ProductDeleteService {
  constructor(
    private readonly productDeleteRepository: ProductDeleteRepository
  ) {}

  async delete(id: string): Promise<void> {
    const productId = this.assertValidIdentifier(id);
    await this.invokeDeletion(productId);
  }

  async deleteById(id: string): Promise<void> {
    await this.delete(id);
  }

  async deleteProduct(id: string): Promise<void> {
    await this.delete(id);
  }

  async remove(id: string): Promise<void> {
    await this.delete(id);
  }

  private assertValidIdentifier(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw ValidationError.invalidIdentifier(id);
    }

    return id.trim();
  }

  private async invokeDeletion(id: string): Promise<void> {
    const repository = this
      .productDeleteRepository as unknown as ProductDeletePort;
    const operation =
      repository.deleteById ??
      repository.delete ??
      repository.deleteProduct ??
      repository.removeById ??
      repository.remove;

    if (typeof operation !== 'function') {
      throw new PersistenceError(
        `The product delete repository does not expose a delete operation for "${id}".`,
        undefined,
        'deleteProduct'
      );
    }

    const result = await operation.call(this.productDeleteRepository, id);

    // Un repositorio que informa "no existía" no debe producir un 204 falso.
    if (result === false) {
      throw ProductNotFoundError.forId(id);
    }
  }
}

export default ProductDeleteService;

// === ARCHIVO: src/infrastructure/config/environment.ts ===
import dotenv from 'dotenv';

export interface Environment {
  readonly port: number;
  readonly awsRegion: string;
  readonly dynamoDbEndpoint?: string;
  readonly dynamoDbTableName: string;
  readonly dynamoDbNameIndex: string;
}

const DEFAULTS = {
  port: 3000,
  awsRegion: 'us-east-1',
  dynamoDbEndpoint: 'http://localhost:8000',
  dynamoDbTableName: 'Products',
  dynamoDbNameIndex: 'normalizedName-index',
} as const;

function readText(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function readPort(value: string | undefined): number {
  const candidate = readText(value);

  if (!candidate) {
    return DEFAULTS.port;
  }

  const port = Number(candidate);

  if (!Number.isInteger(port) || port <= 0 || port > 65_535) {
    return DEFAULTS.port;
  }

  return port;
}

function readEndpoint(value: string | undefined): string {
  const candidate = readText(value) ?? DEFAULTS.dynamoDbEndpoint;

  try {
    const endpoint = new URL(candidate);

    if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
      return DEFAULTS.dynamoDbEndpoint;
    }

    return candidate;
  } catch {
    return DEFAULTS.dynamoDbEndpoint;
  }
}

function readWithDefault(
  value: string | undefined,
  fallback: string
): string {
  return readText(value) ?? fallback;
}

export function loadEnvironment(
  source: NodeJS.ProcessEnv = process.env
): Environment {
  dotenv.config();

  return {
    port: readPort(source.PORT),
    awsRegion: readWithDefault(source.AWS_REGION, DEFAULTS.awsRegion),
    dynamoDbEndpoint: readEndpoint(source.DYNAMODB_ENDPOINT),
    dynamoDbTableName: readWithDefault(
      source.DYNAMODB_TABLE_NAME,
      DEFAULTS.dynamoDbTableName
    ),
    dynamoDbNameIndex: readWithDefault(
      source.DYNAMODB_NAME_INDEX,
      DEFAULTS.dynamoDbNameIndex
    ),
  };
}

export function getEnvironment(): Environment {
  return environment;
}

export const environment: Environment = loadEnvironment();
export const env: Environment = environment;
export const config: Environment = environment;

export default environment;

// === ARCHIVO: src/infrastructure/persistence/dynamodb/DynamoProductDeleteRepository.ts ===
import {
  DeleteCommand,
  DynamoDBDocumentClient,
} from '@aws-sdk/lib-dynamodb';

import { ProductDeleteRepository } from '../../../application/ports/out/ProductDeleteRepository';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';

/**
 * Adaptador de salida que elimina productos en DynamoDB. La condición
 * attribute_exists(id) evita borrados silenciosos de elementos inexistentes.
 */
export class DynamoProductDeleteRepository
  implements ProductDeleteRepository
{
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly normalizedNameIndexName: string = 'normalizedName-index'
  ) {}

  async delete(id: string): Promise<void> {
    try {
      await this.client.send(
        new DeleteCommand({
          TableName: this.tableName,
          Key: { id },
          ConditionExpression: 'attribute_exists(id)',
        })
      );
    } catch (error) {
      if (
        error instanceof ProductNotFoundError ||
        error instanceof PersistenceError
      ) {
        throw error;
      }

      if (isConditionalCheckFailed(error)) {
        throw ProductNotFoundError.forId(id);
      }

      throw PersistenceError.from(error, 'deleteProduct');
    }
  }

  async deleteById(id: string): Promise<void> {
    await this.delete(id);
  }

  async deleteProduct(id: string): Promise<void> {
    await this.delete(id);
  }

  async remove(id: string): Promise<void> {
    await this.delete(id);
  }
}

function readProperty(error: unknown, property: string): unknown {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  return (error as Record<string, unknown>)[property];
}

function isConditionalCheckFailed(error: unknown): boolean {
  const name = readProperty(error, 'name');
  const code = readProperty(error, 'code');
  const type = readProperty(error, '__type');
  const message = readProperty(error, 'message');

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    (typeof type === 'string' &&
      type.includes('ConditionalCheckFailedException')) ||
    (typeof message === 'string' &&
      (message.includes('ConditionalCheckFailedException') ||
        message.toLowerCase().includes('conditional request failed')))
  );
}

export default DynamoProductDeleteRepository;

// === ARCHIVO: src/infrastructure/http/controllers/ProductDeleteController.ts ===
import { Request, Response } from 'express';

import { DeleteProductUseCase } from '../../../application/ports/in/DeleteProductUseCase';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';

type DeleteOperation = (id: string) => Promise<void>;

interface DeleteUseCaseOperations {
  delete?: DeleteOperation;
  execute?: DeleteOperation;
  deleteById?: DeleteOperation;
  deleteProduct?: DeleteOperation;
  remove?: DeleteOperation;
}

export class ProductDeleteController {
  constructor(
    private readonly deleteProductUseCase: DeleteProductUseCase
  ) {}

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id: unknown = req.params?.id;

      if (typeof id !== 'string' || id.trim().length === 0) {
        throw ValidationError.invalidIdentifier(id);
      }

      await this.invokeDelete(id);
      res.status(204).send();
    } catch (error) {
      this.sendError(res, error);
    }
  }

  private async invokeDelete(id: string): Promise<void> {
    const useCase = this
      .deleteProductUseCase as unknown as DeleteUseCaseOperations;

    const candidates: Array<DeleteOperation | undefined> = [
      useCase.delete,
      useCase.execute,
      useCase.deleteById,
      useCase.deleteProduct,
      useCase.remove,
    ];

    const operation = candidates.find(
      (candidate): candidate is DeleteOperation =>
        typeof candidate === 'function'
    );

    if (!operation) {
      throw new PersistenceError(
        'The delete product use case is not available.',
        undefined,
        'deleteProduct'
      );
    }

    await operation.call(this.deleteProductUseCase, id);
  }

  private sendError(res: Response, error: unknown): void {
    if (error instanceof ValidationError) {
      res.status(400).json({ error: error.message });
      return;
    }

    if (error instanceof ProductNotFoundError) {
      res.status(404).json({ error: error.message });
      return;
    }

    if (error instanceof PersistenceError) {
      res.status(500).json({ error: 'Internal server error' });
      return;
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

export default ProductDeleteController;

// === ARCHIVO: src/infrastructure/config/dynamoDbClient.ts ===
import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

const DEFAULT_AWS_REGION = 'us-east-1';

export interface DynamoDbClientOptions {
  region?: string;
  endpoint?: string;
  awsRegion?: string;
  dynamoDbRegion?: string;
  dynamoDbEndpoint?: string;
  dynamoDBEndpoint?: string;
}

function nonBlank(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function resolveRegion(options: DynamoDbClientOptions): string {
  return (
    nonBlank(options.region) ??
    nonBlank(options.awsRegion) ??
    nonBlank(options.dynamoDbRegion) ??
    nonBlank(process.env.DYNAMODB_REGION) ??
    nonBlank(process.env.AWS_REGION) ??
    nonBlank(process.env.AWS_DEFAULT_REGION) ??
    DEFAULT_AWS_REGION
  );
}

function resolveEndpoint(options: DynamoDbClientOptions): string | undefined {
  return (
    nonBlank(options.endpoint) ??
    nonBlank(options.dynamoDbEndpoint) ??
    nonBlank(options.dynamoDBEndpoint) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT_URL) ??
    nonBlank(process.env.AWS_ENDPOINT_URL_DYNAMODB) ??
    nonBlank(process.env.AWS_ENDPOINT_URL)
  );
}

export function createDynamoDbClient(
  options?: DynamoDbClientOptions
): DynamoDBDocumentClient;
export function createDynamoDbClient(
  region?: string,
  endpoint?: string
): DynamoDBDocumentClient;
export function createDynamoDbClient(
  optionsOrRegion: DynamoDbClientOptions | string = {},
  explicitEndpoint?: string
): DynamoDBDocumentClient {
  const options: DynamoDbClientOptions =
    typeof optionsOrRegion === 'string'
      ? { region: optionsOrRegion, endpoint: explicitEndpoint }
      : optionsOrRegion;

  const clientConfig: DynamoDBClientConfig = {
    region: resolveRegion(options),
  };

  const endpoint = resolveEndpoint(options);
  if (endpoint !== undefined) {
    clientConfig.endpoint = endpoint;
  }

  const dynamoDbClient = new DynamoDBClient(clientConfig);

  return DynamoDBDocumentClient.from(dynamoDbClient, {
    marshallOptions: {
      convertClassInstanceToMap: false,
      convertEmptyValues: false,
      removeUndefinedValues: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export const createDynamoDBDocumentClient = createDynamoDbClient;
export const createDynamoDocumentClient = createDynamoDbClient;
export const buildDynamoDbClient = createDynamoDbClient;

export default createDynamoDbClient;

// === ARCHIVO: src/infrastructure/config/dependencies.ts ===
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ProductCreator } from '../../application/use-cases/ProductCreator';
import { ProductDeleteService } from '../../application/use-cases/ProductDeleteService';
import { ProductReadUpdateService } from '../../application/use-cases/ProductReadUpdateService';
import { ProductCreateController } from '../http/controllers/ProductCreateController';
import { ProductDeleteController } from '../http/controllers/ProductDeleteController';
import { ProductReadUpdateController } from '../http/controllers/ProductReadUpdateController';
import { createProductRouter } from '../http/routes/productRoutes';
import { DynamoProductCreateRepository } from '../persistence/dynamodb/DynamoProductCreateRepository';
import { DynamoProductDeleteRepository } from '../persistence/dynamodb/DynamoProductDeleteRepository';
import { DynamoProductReadUpdateRepository } from '../persistence/dynamodb/DynamoProductReadUpdateRepository';
import { createDynamoDbClient } from './dynamoDbClient';
import { loadEnvironment } from './environment';

const DEFAULT_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'Products';
const DEFAULT_NORMALIZED_NAME_INDEX = 'normalizedName-index';

const REGION_KEYS = [
  'region',
  'awsRegion',
  'dynamoDbRegion',
  'dynamoDBRegion',
  'DYNAMODB_REGION',
  'AWS_REGION',
  'AWS_DEFAULT_REGION',
] as const;

const ENDPOINT_KEYS = [
  'endpoint',
  'dynamoDbEndpoint',
  'dynamoDBEndpoint',
  'dynamoDbEndpointUrl',
  'dynamoDBEndpointUrl',
  'DYNAMODB_ENDPOINT',
  'DYNAMODB_ENDPOINT_URL',
  'AWS_ENDPOINT_URL_DYNAMODB',
  'AWS_ENDPOINT_URL',
] as const;

const TABLE_KEYS = [
  'tableName',
  'productsTableName',
  'productTableName',
  'productsTable',
  'productTable',
  'dynamoDbTableName',
  'dynamoDBTableName',
  'dynamoDbTable',
  'PRODUCTS_TABLE_NAME',
  'PRODUCTS_TABLE',
  'DYNAMODB_TABLE_NAME',
  'DYNAMODB_TABLE',
  'TABLE_NAME',
] as const;

const INDEX_KEYS = [
  'normalizedNameIndexName',
  'normalizedNameIndex',
  'dynamoDbNormalizedNameIndexName',
  'dynamoDBNormalizedNameIndexName',
  'NORMALIZED_NAME_INDEX_NAME',
  'NORMALIZED_NAME_INDEX',
] as const;

type UnknownRecord = Record<string, unknown>;

export interface DependenciesOptions {
  environment?: unknown;
  dynamoDbClient?: DynamoDBDocumentClient;
  documentClient?: DynamoDBDocumentClient;
  region?: string;
  endpoint?: string;
  tableName?: string;
  normalizedNameIndexName?: string;
}

type DeleteRepositoryConstructor = new (
  client: DynamoDBDocumentClient,
  tableName: string,
  normalizedNameIndexName: string
) => DynamoProductDeleteRepository;

type DeleteServiceConstructor = new (
  repository: DynamoProductDeleteRepository
) => ProductDeleteService;

type DeleteControllerConstructor = new (
  useCase: ProductDeleteService
) => ProductDeleteController;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function nonBlank(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function readEnvironmentSafely(): UnknownRecord {
  try {
    const read = loadEnvironment as unknown as () => unknown;
    const loaded: unknown = read();
    return isRecord(loaded) ? loaded : {};
  } catch {
    return {};
  }
}

function collectEnvironmentSources(environment: UnknownRecord): UnknownRecord[] {
  const sources: UnknownRecord[] = [environment];

  for (const key of [
    'dynamoDb',
    'dynamodb',
    'dynamoDB',
    'dynamo',
    'aws',
    'database',
    'config',
  ]) {
    const nested = environment[key];
    if (isRecord(nested)) {
      sources.push(nested);
    }
  }

  return sources;
}

function pickString(
  sources: readonly UnknownRecord[],
  keys: readonly string[]
): string | undefined {
  for (const source of sources) {
    for (const key of keys) {
      const value = nonBlank(source[key]);
      if (value !== undefined) {
        return value;
      }
    }
  }

  return undefined;
}

function createDeleteRepository(
  client: DynamoDBDocumentClient,
  tableName: string,
  normalizedNameIndexName: string
): DynamoProductDeleteRepository {
  const RepositoryConstructor =
    DynamoProductDeleteRepository as unknown as DeleteRepositoryConstructor;

  return new RepositoryConstructor(
    client,
    tableName,
    normalizedNameIndexName
  );
}

function createDeleteService(
  repository: DynamoProductDeleteRepository
): ProductDeleteService {
  const ServiceConstructor =
    ProductDeleteService as unknown as DeleteServiceConstructor;

  return new ServiceConstructor(repository);
}

function createDeleteController(
  useCase: ProductDeleteService
): ProductDeleteController {
  const ControllerConstructor =
    ProductDeleteController as unknown as DeleteControllerConstructor;

  return new ControllerConstructor(useCase);
}

/**
 * Compone el grafo de dependencias de la aplicación. Cada pieza se construye
 * desde su propio módulo; este archivo solo conecta las capas por constructor.
 */
export function createDependencies(options: DependenciesOptions = {}) {
  const environment = isRecord(options.environment)
    ? options.environment
    : readEnvironmentSafely();
  const environmentSources = collectEnvironmentSources(environment);

  const region =
    nonBlank(options.region) ??
    pickString(environmentSources, REGION_KEYS) ??
    nonBlank(process.env.DYNAMODB_REGION) ??
    nonBlank(process.env.AWS_REGION) ??
    DEFAULT_REGION;

  const endpoint =
    nonBlank(options.endpoint) ??
    pickString(environmentSources, ENDPOINT_KEYS) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT_URL) ??
    nonBlank(process.env.AWS_ENDPOINT_URL_DYNAMODB);

  const tableName =
    nonBlank(options.tableName) ??
    pickString(environmentSources, TABLE_KEYS) ??
    nonBlank(process.env.PRODUCTS_TABLE_NAME) ??
    nonBlank(process.env.PRODUCTS_TABLE) ??
    nonBlank(process.env.DYNAMODB_TABLE_NAME) ??
    nonBlank(process.env.DYNAMODB_TABLE) ??
    DEFAULT_TABLE_NAME;

  const normalizedNameIndexName =
    nonBlank(options.normalizedNameIndexName) ??
    pickString(environmentSources, INDEX_KEYS) ??
    nonBlank(process.env.NORMALIZED_NAME_INDEX_NAME) ??
    nonBlank(process.env.NORMALIZED_NAME_INDEX) ??
    DEFAULT_NORMALIZED_NAME_INDEX;

  const dynamoDbClient =
    options.dynamoDbClient ??
    options.documentClient ??
    createDynamoDbClient({ region, endpoint });

  const productCreateRepository = new DynamoProductCreateRepository(
    dynamoDbClient,
    tableName,
    normalizedNameIndexName
  );
  const productReadUpdateRepository = new DynamoProductReadUpdateRepository(
    dynamoDbClient,
    tableName,
    normalizedNameIndexName
  );
  const productDeleteRepository = createDeleteRepository(
    dynamoDbClient,
    tableName,
    normalizedNameIndexName
  );

  const createProductUseCase = new ProductCreator(productCreateRepository);
  const readUpdateProductUseCase = new ProductReadUpdateService(
    productReadUpdateRepository
  );
  const deleteProductUseCase = createDeleteService(productDeleteRepository);

  const createProductController = new ProductCreateController(
    createProductUseCase
  );
  const readUpdateProductController = new ProductReadUpdateController(
    readUpdateProductUseCase
  );
  const deleteProductController = createDeleteController(deleteProductUseCase);

  const controllers = {
    createProductController,
    readUpdateProductController,
    deleteProductController,
  };

  const useCases = {
    createProductUseCase,
    readUpdateProductUseCase,
    deleteProductUseCase,
  };

  const repositories = {
    productCreateRepository,
    productReadUpdateRepository,
    productDeleteRepository,
  };

  const productRouter = createProductRouter(controllers);

  return {
    environment,
    dynamoDbClient,
    documentClient: dynamoDbClient,
    tableName,
    productsTableName: tableName,
    normalizedNameIndexName,
    productCreateRepository,
    productReadUpdateRepository,
    productDeleteRepository,
    repositories,
    createProductUseCase,
    readUpdateProductUseCase,
    deleteProductUseCase,
    useCases,
    createProductController,
    readUpdateProductController,
    deleteProductController,
    controllers,
    productRouter,
    productRoutes: productRouter,
    router: productRouter,
    routes: productRouter,
  };
}

export type ApplicationDependencies = ReturnType<typeof createDependencies>;

export const buildDependencies = createDependencies;
export const createApplicationDependencies = createDependencies;
export const createContainer = createDependencies;
export const getDependencies = createDependencies;
export const loadDependencies = createDependencies;

export default createDependencies;

// === ARCHIVO: src/infrastructure/http/routes/productRoutes.ts ===
import {
  Router,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import { ProductCreateController } from '../controllers/ProductCreateController';
import { ProductDeleteController } from '../controllers/ProductDeleteController';
import { ProductReadUpdateController } from '../controllers/ProductReadUpdateController';

export const PRODUCT_COLLECTION_PATH = '/products';
export const PRODUCT_ITEM_PATH = '/products/:id';

const CREATE_METHODS = [
  'create',
  'createProduct',
  'store',
  'handle',
] as const;

const READ_METHODS = [
  'getById',
  'getProductById',
  'findById',
  'show',
  'get',
] as const;

const UPDATE_METHODS = [
  'update',
  'updateProduct',
  'edit',
] as const;

const DELETE_METHODS = [
  'delete',
  'deleteProduct',
  'deleteById',
  'remove',
  'destroy',
] as const;

type UnknownRecord = Record<string, unknown>;

type ControllerHandler = (
  request: Request,
  response: Response,
  next: NextFunction
) => unknown;

export interface ProductControllerSet {
  productCreateController?: ProductCreateController;
  productReadUpdateController?: ProductReadUpdateController;
  productDeleteController?: ProductDeleteController;
  createProductController?: ProductCreateController;
  readUpdateProductController?: ProductReadUpdateController;
  deleteProductController?: ProductDeleteController;
}

export interface ProductRouteDependencies extends ProductControllerSet {
  controllers?: ProductControllerSet;
  productControllers?: ProductControllerSet;
}

export type ProductRouterInput =
  | ProductRouteDependencies
  | ProductCreateController;

function isRecord(value: unknown): value is UnknownRecord {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isDependencyContainer(
  value: unknown
): value is ProductRouteDependencies {
  if (!isRecord(value)) {
    return false;
  }

  return (
    'productCreateController' in value ||
    'createProductController' in value ||
    'productReadUpdateController' in value ||
    'readUpdateProductController' in value ||
    'productDeleteController' in value ||
    'deleteProductController' in value ||
    'controllers' in value ||
    'productControllers' in value
  );
}

function asControllerSet(value: unknown): ProductControllerSet {
  return isRecord(value) ? (value as ProductControllerSet) : {};
}

function resolveControllers(
  input?: ProductRouterInput,
  readUpdateController?: ProductReadUpdateController,
  deleteController?: ProductDeleteController
): ProductControllerSet {
  if (!isDependencyContainer(input)) {
    return {
      productCreateController: input as ProductCreateController | undefined,
      productReadUpdateController: readUpdateController,
      productDeleteController: deleteController,
    };
  }

  const nestedControllers = {
    ...asControllerSet(input.controllers),
    ...asControllerSet(input.productControllers),
  };

  return {
    productCreateController:
      input.productCreateController ??
      input.createProductController ??
      nestedControllers.productCreateController ??
      nestedControllers.createProductController,
    productReadUpdateController:
      input.productReadUpdateController ??
      input.readUpdateProductController ??
      nestedControllers.productReadUpdateController ??
      nestedControllers.readUpdateProductController,
    productDeleteController:
      input.productDeleteController ??
      input.deleteProductController ??
      nestedControllers.productDeleteController ??
      nestedControllers.deleteProductController,
  };
}

function resolveHandler(
  controller: unknown,
  methodNames: readonly string[]
): ControllerHandler {
  if (!isRecord(controller)) {
    throw new TypeError('The product controller is not configured.');
  }

  for (const methodName of methodNames) {
    const candidate = controller[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(controller) as ControllerHandler;
    }
  }

  throw new TypeError(
    `The product controller does not expose any of: ${methodNames.join(', ')}.`
  );
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.then === 'function';
}

function createControllerHandler(
  controller: unknown,
  methodNames: readonly string[]
): RequestHandler {
  return (request, response, next): void => {
    try {
      const handler = resolveHandler(controller, methodNames);
      const result = handler(request, response, next);

      if (isPromiseLike(result)) {
        void Promise.resolve(result).catch(next);
      }
    } catch (error) {
      next(error);
    }
  };
}

function normalizeMountPoint(): RequestHandler {
  return (request, _response, next): void => {
    const baseUrl = request.baseUrl ?? '';

    if (
      baseUrl === PRODUCT_COLLECTION_PATH ||
      baseUrl.endsWith(PRODUCT_COLLECTION_PATH)
    ) {
      const currentPath = request.url.length > 0 ? request.url : '/';
      request.url = `${PRODUCT_COLLECTION_PATH}${currentPath}`;
    }

    next();
  };
}

export function createProductRouter(
  input?: ProductRouterInput,
  readUpdateController?: ProductReadUpdateController,
  deleteController?: ProductDeleteController
): Router {
  const controllers = resolveControllers(
    input,
    readUpdateController,
    deleteController
  );
  const router = Router();

  router.use(normalizeMountPoint());

  router.post(
    PRODUCT_COLLECTION_PATH,
    createControllerHandler(
      controllers.productCreateController,
      CREATE_METHODS
    )
  );

  router.get(
    PRODUCT_ITEM_PATH,
    createControllerHandler(
      controllers.productReadUpdateController,
      READ_METHODS
    )
  );

  router.put(
    PRODUCT_ITEM_PATH,
    createControllerHandler(
      controllers.productReadUpdateController,
      UPDATE_METHODS
    )
  );

  router.delete(
    PRODUCT_ITEM_PATH,
    createControllerHandler(
      controllers.productDeleteController,
      DELETE_METHODS
    )
  );

  return router;
}

export const createProductRoutes = createProductRouter;
export const buildProductRouter = createProductRouter;
export const buildProductRoutes = createProductRouter;
export const configureProductRoutes = createProductRouter;

export default createProductRouter;

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';
import { createDependencies as createProductDependencies, type ApplicationDependencies } from './infrastructure/config/dependencies';
import {
  loadEnvironment,
  type Environment,
} from './infrastructure/config/environment';

export interface ApplicationContext {
  readonly app: Express;
  readonly environment: Environment;
  readonly dependencies: ApplicationDependencies;
}

export function createApplication(
  environment: Environment = loadEnvironment()
): ApplicationContext {
  const dependencies = createProductDependencies({
    environment,
    region: environment.awsRegion,
    endpoint: environment.dynamoDbEndpoint,
    tableName: environment.dynamoDbTableName,
    normalizedNameIndexName: environment.dynamoDbNameIndex,
  });

  const app = createApp(dependencies);

  return {
    app,
    environment,
    dependencies,
  };
}

export async function bootstrap(port?: number): Promise<Server> {
  const { startServer } = await import('./server');
  return startServer(port);
}

export default createApplication;

if (require.main === module) {
  void bootstrap().catch((error: unknown) => {
    console.error('[main] Failed to start the HTTP server.', error);
    process.exitCode = 1;
  });
}

// === ARCHIVO: src/app.ts ===
import express, {
  type Express,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import {
  createProductRouter,
  type ProductRouterInput,
} from './infrastructure/http/routes/productRoutes';

export interface HealthResponse {
  status: 'ok';
}

interface HttpErrorMetadata {
  status?: unknown;
  statusCode?: unknown;
  type?: unknown;
}

function isRouter(value: unknown): value is RequestHandler {
  if (typeof value !== 'function') {
    return false;
  }

  const candidate = value as { use?: unknown; handle?: unknown };

  return (
    typeof candidate.use === 'function' &&
    typeof candidate.handle === 'function'
  );
}

function findEmbeddedRouter(value: unknown): RequestHandler | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined;
  }

  const record = value as Record<string, unknown>;

  for (const key of ['productRouter', 'router'] as const) {
    const candidate = record[key];

    if (isRouter(candidate)) {
      return candidate;
    }
  }

  return undefined;
}

function resolveProductRouter(dependencies: unknown): RequestHandler {
  if (isRouter(dependencies)) {
    return dependencies;
  }

  try {
    return createProductRouter(dependencies as ProductRouterInput);
  } catch (error) {
    const embeddedRouter = findEmbeddedRouter(dependencies);

    if (embeddedRouter) {
      return embeddedRouter;
    }

    throw error;
  }
}

function readStatusCode(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const metadata = error as HttpErrorMetadata;
  const candidate = metadata.status ?? metadata.statusCode;

  if (
    typeof candidate !== 'number' ||
    !Number.isInteger(candidate) ||
    candidate < 400 ||
    candidate > 599
  ) {
    return undefined;
  }

  return candidate;
}

function isMalformedJson(error: unknown): boolean {
  if (error instanceof SyntaxError) {
    return true;
  }

  if (typeof error !== 'object' || error === null) {
    return false;
  }

  return (error as HttpErrorMetadata).type === 'entity.parse.failed';
}

function notFound(request: Request, response: Response): void {
  response.status(404).json({
    error: 'Not Found',
    message: `No route matches ${request.method} ${request.originalUrl}.`,
  });
}

function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  const statusCode = readStatusCode(error);

  if (statusCode === 400) {
    response.status(400).json({
      error: 'Bad Request',
      message: isMalformedJson(error)
        ? 'The request body contains malformed JSON.'
        : 'The request body could not be processed.',
    });
    return;
  }

  if (statusCode === 413) {
    response.status(413).json({
      error: 'Payload Too Large',
      message: 'The request body exceeds the allowed size.',
    });
    return;
  }

  if (statusCode !== undefined && statusCode < 500) {
    response.status(statusCode).json({
      error: 'Request Error',
      message: 'The request could not be completed.',
    });
    return;
  }

  console.error('[app] Unhandled request error.', error);
  response.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred.',
  });
}

export function createApp(dependencies?: unknown): Express {
  const app = express();

  app.disable('x-powered-by');

  // El health check se registra antes del parser y de los adaptadores de DynamoDB.
  app.get('/health', (_request: Request, response: Response) => {
    const body: HealthResponse = { status: 'ok' };
    response.status(200).json(body);
  });

  app.use(express.json({ limit: '1mb' }));

  if (dependencies !== undefined && dependencies !== null) {
    app.use(resolveProductRouter(dependencies));
  }

  app.use(notFound);
  app.use(handleError);

  return app;
}

export default createApp;

// === ARCHIVO: src/server.ts ===
import type { Server } from 'node:http';
import { loadEnvironment } from './infrastructure/config/environment';
import {
  createApplication,
  type ApplicationContext,
} from './main';

let activeServer: Server | undefined;
let activeContext: ApplicationContext | undefined;
let startingServer: Promise<Server> | undefined;
let shuttingDown = false;

const signalHandlers = new Map<NodeJS.Signals, () => void>();

export function getActiveApplication(): ApplicationContext | undefined {
  return activeContext;
}

export function startServer(port?: number): Promise<Server> {
  if (activeServer?.listening) {
    return Promise.resolve(activeServer);
  }

  if (startingServer) {
    return startingServer;
  }

  startingServer = listen(port).finally(() => {
    startingServer = undefined;
  });

  return startingServer;
}

async function listen(portOverride?: number): Promise<Server> {
  const environment = loadEnvironment();
  const context = createApplication(environment);
  const requestedPort = portOverride ?? environment.port;
  const server = context.app.listen(requestedPort);

  try {
    await waitForListening(server);
  } catch (error) {
    try {
      server.close(() => undefined);
    } catch {
      // El socket pudo no llegar a abrirse.
    }

    throw error;
  }

  activeServer = server;
  activeContext = context;

  server.on('error', (error: Error) => {
    console.error('[server] HTTP server error.', error);
  });

  server.on('close', () => {
    if (activeServer === server) {
      activeServer = undefined;
      activeContext = undefined;
      unregisterSignalHandlers();
    }
  });

  registerSignalHandlers();

  const address = server.address();
  const listeningPort =
    typeof address === 'object' && address !== null
      ? address.port
      : requestedPort;

  console.log(
    `[server] Product API listening on http://localhost:${listeningPort}`
  );

  return server;
}

function waitForListening(server: Server): Promise<void> {
  if (server.listening) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve, reject) => {
    const onListening = (): void => {
      server.off('error', onError);
      resolve();
    };

    const onError = (error: Error): void => {
      server.off('listening', onListening);
      reject(error);
    };

    server.once('listening', onListening);
    server.once('error', onError);
  });
}

function registerSignalHandlers(): void {
  if (signalHandlers.size > 0) {
    return;
  }

  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    const handler = (): void => handleSignal(signal);
    signalHandlers.set(signal, handler);
    process.once(signal, handler);
  }
}

function unregisterSignalHandlers(): void {
  for (const [signal, handler] of signalHandlers) {
    process.removeListener(signal, handler);
  }

  signalHandlers.clear();
}

function handleSignal(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`[server] Received ${signal}. Shutting down gracefully.`);

  void stopServer()
    .then(() => {
      process.exitCode = 0;
    })
    .catch((error: unknown) => {
      console.error('[server] Graceful shutdown failed.', error);
      process.exitCode = 1;
    })
    .finally(() => {
      shuttingDown = false;
    });
}

export async function stopServer(server?: Server): Promise<void> {
  const target = server ?? activeServer;

  unregisterSignalHandlers();

  if (!target) {
    return;
  }

  try {
    if (target.listening) {
      await new Promise<void>((resolve, reject) => {
        let forceTimer: NodeJS.Timeout | undefined;
        let settled = false;

        const finish = (error?: Error): void => {
          if (settled) {
            return;
          }

          settled = true;

          if (forceTimer) {
            clearTimeout(forceTimer);
          }

          if (error) {
            reject(error);
            return;
          }

          resolve();
        };

        forceTimer = setTimeout(() => {
          target.closeAllConnections();
          finish();
        }, 10_000);
        forceTimer.unref();

        target.close((error) => finish(error));
        target.closeIdleConnections();
      });
    }
  } finally {
    if (target === activeServer) {
      activeServer = undefined;
      activeContext = undefined;
    }
  }
}

export default startServer;

if (require.main === module) {
  void startServer().catch((error: unknown) => {
    console.error('[server] Failed to start the HTTP server.', error);
    process.exitCode = 1;
  });
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `Products` (pk `id`), `products` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "Products" "id"
create_table "products" "id"

```
