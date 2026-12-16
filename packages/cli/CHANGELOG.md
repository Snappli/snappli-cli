# @snappli/cli

## 0.6.0

### Minor Changes

- 75eb2a8: Los avisos de `contacts.upsert` incluyen el código `INVALID_FIELD_VALUE`: un valor de `customFields` que no corresponde al tipo del campo no se guarda y se informa.

### Patch Changes

- Updated dependencies [75eb2a8]
  - @snappli/sdk@0.6.0

## 0.5.0

### Minor Changes

- 71ecba5: Subir el archivo de un campo de archivo del contacto: `client.contacts.uploadFile(contactId, fieldKey, { data, fileName, mimeType })` en el SDK, `snappli contacts upload <contactId> <campo> --file doc.pdf --yes` en el CLI y la herramienta MCP `snappli_upload_contact_file` (solo con `SNAPPLI_ALLOW_WRITE=1`). Necesita el permiso `contacts:write`. El archivo queda pendiente de revisión en el panel; uno ya aprobado no se reemplaza (409).

### Patch Changes

- Updated dependencies [71ecba5]
  - @snappli/sdk@0.5.0

## 0.4.0

### Minor Changes

- 5e5ed59: Crear o completar contactos por la API: `client.contacts.upsert()` en el SDK (con `idempotencyKey` opcional), `snappli contacts upsert --file contacto.json --yes` en el CLI y la herramienta MCP `snappli_upsert_contact` (solo con `SNAPPLI_ALLOW_WRITE=1`). Necesita una key con el permiso `contacts:write`. Si ya existe un contacto con ese teléfono (o email), solo se completan sus campos vacíos.

### Patch Changes

- Updated dependencies [5e5ed59]
  - @snappli/sdk@0.4.0

## 0.3.1

### Patch Changes

- Updated dependencies [db11e71]
  - @snappli/sdk@0.3.1

## 0.3.0

### Minor Changes

- a1d4554: Conectores con API key: `connectors.list/get/logs/testOperation` en el SDK; `connectors list/get/logs/test` en el CLI (la operación por id o nombre; escrituras con `--allow-write`); herramientas MCP `snappli_connectors`, `snappli_connector_logs` y `snappli_test_connector_operation` (escrituras solo con `SNAPPLI_ALLOW_WRITE=1`).

### Patch Changes

- Updated dependencies [a1d4554]
  - @snappli/sdk@0.3.0

## 0.2.0

### Minor Changes

- e040871: Webhooks con API key: `Snappli.me()`, `webhookIntegrations` y `webhookDeliveries` en el SDK; `login`, `logout`, `whoami` y `webhooks list/get/deliveries/mapping-preview/test/retry` en el CLI; herramientas MCP `snappli_account`, `snappli_webhook_integrations`, `snappli_webhook_deliveries`, `snappli_preview_mapping` y, con `SNAPPLI_ALLOW_WRITE=1`, `snappli_test_webhook` y `snappli_retry_delivery`. Tipos de la API pública sincronizados desde el backend.

### Patch Changes

- Updated dependencies [e040871]
  - @snappli/sdk@0.2.0

## 0.1.0

### Minor Changes

- 107b034: Primera versión: SDK (verificación de webhooks, descarga de documentos, eventos de conector, JSONPath y cliente de la API pública), CLI (`init`, `webhooks example/trigger/verify/serve`, `events send`, `connectors check-response`, `skill`), servidor MCP y plugin con la skill para Claude Code.

### Patch Changes

- Updated dependencies [107b034]
  - @snappli/sdk@0.1.0
