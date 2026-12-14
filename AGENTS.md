# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de productos en DynamoDB con Express**.

| | |
|---|---|
| Tema | CRUD de productos con Express y DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4.21 |
| Patron arquitectonico | hexagonal/puertos y adaptadores con API REST Express, casos de uso independientes y adaptadores DynamoDB con cliente inyectado |
| Tiempo estimado | 10 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- dotenv 18.0.10
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `npm install --no-audit --no-fund && npm run build && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de productos**: API REST que permite crear productos con validaciones de nombre y precio.
- **Fase 2 — Lectura y actualización de productos**: API REST extendida con endpoints para leer y actualizar productos, manteniendo las validaciones.
- **Fase 3 — Eliminación de productos y pruebas unitarias**: API REST completa con funcionalidades CRUD y suite de pruebas unitarias en Jest.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/use-cases/ProductCreator.ts` — La pieza p1 (validación y caso de uso de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/DynamoProductCreateRepository.ts` — La pieza p2 (adaptador de salida y escritura condicional en DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/ProductCreateController.ts` — La pieza p3 (adaptador HTTP de entrada con Express, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/use-cases/ProductReadUpdateService.ts` — La pieza p4 (consulta y actualización con invariantes de dominio, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/DynamoProductReadUpdateRepository.ts` — La pieza p5 (persistencia y consulta con actualización condicional, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/ProductReadUpdateController.ts` — La pieza p6 (exposición REST y mapeo de errores de lectura y actualización, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de productos | validación y caso de uso de creación | `src/application/use-cases/ProductCreator.ts:ProductCreator` | POST /products con nombre válido y precio positivo responde 201 y devuelve el producto con un identificador generado.; Un nombre vacío o un precio menor o igual que cero responde 400 y no ejecuta ninguna escritura.; El producto creado queda persistido en DynamoDB con su nombre normalizado, precio e identificador.; Un fallo de persistencia se traduce en una respuesta HTTP controlada, sin confirmar la creación ni exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de productos | adaptador de salida y escritura condicional en DynamoDB | `src/infrastructure/persistence/dynamodb/DynamoProductCreateRepository.ts:DynamoProductCreateRepository` | POST /products con nombre válido y precio positivo responde 201 y devuelve el producto con un identificador generado.; Un nombre vacío o un precio menor o igual que cero responde 400 y no ejecuta ninguna escritura.; El producto creado queda persistido en DynamoDB con su nombre normalizado, precio e identificador.; Un fallo de persistencia se traduce en una respuesta HTTP controlada, sin confirmar la creación ni exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de productos | adaptador HTTP de entrada con Express | `src/infrastructure/http/controllers/ProductCreateController.ts:ProductCreateController` | POST /products con nombre válido y precio positivo responde 201 y devuelve el producto con un identificador generado.; Un nombre vacío o un precio menor o igual que cero responde 400 y no ejecuta ninguna escritura.; El producto creado queda persistido en DynamoDB con su nombre normalizado, precio e identificador.; Un fallo de persistencia se traduce en una respuesta HTTP controlada, sin confirmar la creación ni exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Lectura y actualización de productos | consulta y actualización con invariantes de dominio | `src/application/use-cases/ProductReadUpdateService.ts:ProductReadUpdateService` | GET /products/:id devuelve 200 y el producto cuando existe, y 404 cuando no existe.; PUT /products/:id con datos válidos actualiza nombre y precio, conserva el identificador y devuelve 200 con el nuevo estado.; Una actualización con nombre vacío, precio inválido o sin campos modificables responde 400 sin escribir en DynamoDB.; Actualizar un producto inexistente responde 404 y una actualización concurrente no puede sobrescribir un producto eliminado.; Los fallos del cliente de DynamoDB se distinguen de la ausencia del producto y no producen respuestas exitosas falsas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de productos | persistencia y consulta con actualización condicional | `src/infrastructure/persistence/dynamodb/DynamoProductReadUpdateRepository.ts:DynamoProductReadUpdateRepository` | GET /products/:id devuelve 200 y el producto cuando existe, y 404 cuando no existe.; PUT /products/:id con datos válidos actualiza nombre y precio, conserva el identificador y devuelve 200 con el nuevo estado.; Una actualización con nombre vacío, precio inválido o sin campos modificables responde 400 sin escribir en DynamoDB.; Actualizar un producto inexistente responde 404 y una actualización concurrente no puede sobrescribir un producto eliminado.; Los fallos del cliente de DynamoDB se distinguen de la ausencia del producto y no producen respuestas exitosas falsas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de productos | exposición REST y mapeo de errores de lectura y actualización | `src/infrastructure/http/controllers/ProductReadUpdateController.ts:ProductReadUpdateController` | GET /products/:id devuelve 200 y el producto cuando existe, y 404 cuando no existe.; PUT /products/:id con datos válidos actualiza nombre y precio, conserva el identificador y devuelve 200 con el nuevo estado.; Una actualización con nombre vacío, precio inválido o sin campos modificables responde 400 sin escribir en DynamoDB.; Actualizar un producto inexistente responde 404 y una actualización concurrente no puede sobrescribir un producto eliminado.; Los fallos del cliente de DynamoDB se distinguen de la ausencia del producto y no producen respuestas exitosas falsas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Eliminación de productos y pruebas unitarias | caso de uso de eliminación y manejo de ausencia | — | DELETE /products/:id elimina un producto existente, responde 204 y una consulta posterior devuelve 404.; Eliminar un producto inexistente responde 404 y un fallo de persistencia responde 500 sin confirmar el borrado.; La suite de Jest ejecuta los casos de creación, lectura, actualización y eliminación usando dobles de puertos y del cliente de DynamoDB.; La suite completa pasa sin credenciales de AWS, sin red y sin una instancia real de DynamoDB. | — | — |
| f3 — Eliminación de productos y pruebas unitarias | borrado condicional y traducción de errores de persistencia | — | DELETE /products/:id elimina un producto existente, responde 204 y una consulta posterior devuelve 404.; Eliminar un producto inexistente responde 404 y un fallo de persistencia responde 500 sin confirmar el borrado.; La suite de Jest ejecuta los casos de creación, lectura, actualización y eliminación usando dobles de puertos y del cliente de DynamoDB.; La suite completa pasa sin credenciales de AWS, sin red y sin una instancia real de DynamoDB. | — | — |
| f3 — Eliminación de productos y pruebas unitarias | endpoint DELETE y contrato HTTP de eliminación | — | DELETE /products/:id elimina un producto existente, responde 204 y una consulta posterior devuelve 404.; Eliminar un producto inexistente responde 404 y un fallo de persistencia responde 500 sin confirmar el borrado.; La suite de Jest ejecuta los casos de creación, lectura, actualización y eliminación usando dobles de puertos y del cliente de DynamoDB.; La suite completa pasa sin credenciales de AWS, sin red y sin una instancia real de DynamoDB. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (37)

- `package.json`
- `tsconfig.json`
- `src/domain/models/Product.ts`
- `src/domain/errors/ValidationError.ts`
- `src/domain/errors/ProductNotFoundError.ts`
- `src/domain/errors/DuplicateProductNameError.ts`
- `src/domain/errors/PersistenceError.ts`
- `src/application/dto/CreateProductInput.ts`
- `src/application/use-cases/ProductCreator.ts`
- `src/infrastructure/persistence/dynamodb/DynamoProductCreateRepository.ts`
- `src/infrastructure/http/controllers/ProductCreateController.ts`
- `src/application/use-cases/ProductReadUpdateService.ts`
- `src/infrastructure/persistence/dynamodb/DynamoProductReadUpdateRepository.ts`
- `src/infrastructure/http/controllers/ProductReadUpdateController.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/application/dto/UpdateProductInput.ts`
- `src/application/ports/in/CreateProductUseCase.ts`
- `src/application/ports/out/ProductCreateRepository.ts`
- `src/application/ports/in/ReadUpdateProductUseCase.ts`
- `src/application/ports/out/ProductReadUpdateRepository.ts`
- `src/application/ports/in/DeleteProductUseCase.ts`
- `src/application/ports/out/ProductDeleteRepository.ts`
- `src/infrastructure/persistence/dynamodb/DynamoProductItem.ts`
- `src/application/use-cases/ProductDeleteService.ts`
- `src/infrastructure/config/environment.ts`
- `src/infrastructure/persistence/dynamodb/DynamoProductDeleteRepository.ts`
- `src/infrastructure/http/controllers/ProductDeleteController.ts`
- `src/infrastructure/config/dynamoDbClient.ts`
- `src/infrastructure/config/dependencies.ts`
- `src/infrastructure/http/routes/productRoutes.ts`
- `src/main.ts`
- `src/app.ts`
- `src/server.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src/application/dto` (presente)
- `src/application/ports/in` (presente)
- `src/application/ports/out` (presente)
- `src/application/use-cases` (presente)
- `src/domain/errors` (presente)
- `src/domain/models` (presente)
- `src/infrastructure/config` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/persistence/dynamodb` (presente)
- `src/__tests__/unit` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **hexagonal/puertos y adaptadores con API REST Express, casos de uso independientes y adaptadores DynamoDB con cliente inyectado**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c1-2)
- Mision: Persistir y consultar productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
