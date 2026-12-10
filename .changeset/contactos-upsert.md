---
"@snappli/sdk": minor
"@snappli/cli": minor
---

Crear o completar contactos por la API: `client.contacts.upsert()` en el SDK (con `idempotencyKey` opcional), `snappli contacts upsert --file contacto.json --yes` en el CLI y la herramienta MCP `snappli_upsert_contact` (solo con `SNAPPLI_ALLOW_WRITE=1`). Necesita una key con el permiso `contacts:write`. Si ya existe un contacto con ese teléfono (o email), solo se completan sus campos vacíos.
