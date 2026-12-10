---
"@snappli/sdk": minor
"@snappli/cli": minor
---

Subir el archivo de un campo de archivo del contacto: `client.contacts.uploadFile(contactId, fieldKey, { data, fileName, mimeType })` en el SDK, `snappli contacts upload <contactId> <campo> --file doc.pdf --yes` en el CLI y la herramienta MCP `snappli_upload_contact_file` (solo con `SNAPPLI_ALLOW_WRITE=1`). Necesita el permiso `contacts:write`. El archivo queda pendiente de revisión en el panel; uno ya aprobado no se reemplaza (409).
