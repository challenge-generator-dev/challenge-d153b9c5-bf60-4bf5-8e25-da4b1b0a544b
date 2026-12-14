# Implementación de CRUD de productos en DynamoDB con Express

El sistema debe permitir la creación, lectura, actualización y eliminación de productos en una base de datos DynamoDB, expuestos a través de una API REST construida con Express. Los productos tienen atributos como nombre, precio, stock y categoría. El sistema debe manejar validaciones para evitar nombres duplicados y precios negativos. Además, se deben implementar pruebas unitarias con Jest para asegurar la funcionalidad de las operaciones CRUD.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de productos

**Objetivo:** Configurar el entorno de desarrollo y permitir la creación de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Configura el proyecto con Express y DynamoDB.
- Implementa la funcionalidad para crear productos, asegurando que no se permitan nombres duplicados ni precios negativos.

**Entregable:** API REST que permite crear productos con validaciones de nombre y precio.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que los productos deben tener atributos de nombre, precio, stock y categoría.
- Considera cómo manejarías los errores de validación.

</details>

### Fase 2: Lectura y actualización de productos

**Objetivo:** Implementar funcionalidades para leer y actualizar productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Añade endpoints para leer un producto por su ID y para actualizar sus atributos.
- Asegúrate de que las actualizaciones respeten las mismas validaciones que la creación de productos.

**Entregable:** API REST extendida con endpoints para leer y actualizar productos, manteniendo las validaciones.

<details>
<summary>Pistas de conocimiento</summary>

- Piensa en cómo estructurarás tus endpoints para que sean intuitivos y seguidos de las mejores prácticas de REST.
- Considera cómo manejarías la actualización de productos con stock cero.

</details>

### Fase 3: Eliminación de productos y pruebas unitarias

**Objetivo:** Implementar la funcionalidad para eliminar productos y cubrir todas las operaciones CRUD con pruebas unitarias.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Añade un endpoint para eliminar productos por su ID.
- Implementa pruebas unitarias con Jest para cubrir todas las operaciones CRUD, asegurando la correcta funcionalidad y manejo de errores.

**Entregable:** API REST completa con funcionalidades CRUD y suite de pruebas unitarias en Jest.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda cubrir todos los casos de éxito y error en tus pruebas unitarias.
- Considera cómo podrías mejorar la estructura de tus pruebas para que sean más mantenibles.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en el desarrollo de APIs?
- **paraQueSirve**: ¿Para qué sirve validar los datos de entrada en las operaciones CRUD?
- **comoSeUsa**: ¿Cómo se usa Jest para escribir pruebas unitarias que cubran las operaciones CRUD?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de una API REST con operaciones CRUD sobre DynamoDB?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo con Express y DynamoDB.
- Implementación de la funcionalidad para crear productos con validaciones de nombre y precio.
- Implementación de endpoints para leer y actualizar productos, manteniendo las validaciones.
- Implementación de un endpoint para eliminar productos.
- Cobertura completa de las operaciones CRUD con pruebas unitarias en Jest.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
