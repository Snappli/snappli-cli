// Generado por scripts/sync-shared.mjs desde snappli-backend/src/shared/schemas/public-api.schema.ts. No editar.
import { z } from 'zod';
import type { ConnectorOperationView, ConnectorTestResult, ConnectorView } from '../connectors.js';
import { paginationSchema } from './pagination.schema.js';
import {
  webhookEventTypeSchema,
  type WebhookMappingResult,
  type WebhookResponseMapping,
} from './webhook-integration.schema.js';

/**
 * Permisos de una API key (`Authorization: Bearer sk_…`). Las keys anteriores a los permisos
 * tienen solo `contacts:read`, el acceso que ya tenían.
 */
export const API_KEY_SCOPES = [
  'contacts:read',
  'contacts:write',
  'webhooks:read',
  'webhooks:test',
  'connectors:read',
  'connectors:test',
] as const;

export type ApiKeyScope = (typeof API_KEY_SCOPES)[number];

export const apiKeyScopeSchema = z.enum(API_KEY_SCOPES);

export const DEFAULT_API_KEY_SCOPES: ApiKeyScope[] = ['contacts:read'];

/** Permisos que hacen algo real (envían a la URL del cliente o ejecutan en su sistema). */
export const API_KEY_ACTION_SCOPES: ApiKeyScope[] = [
  'contacts:write',
  'webhooks:test',
  'connectors:test',
];

export const API_KEY_SCOPE_LABELS: Record<ApiKeyScope, { label: string; description: string }> = {
  'contacts:read': {
    label: 'Leer contactos',
    description: 'GET /v1/contacts y /v1/contacts/:id.',
  },
  'contacts:write': {
    label: 'Crear contactos',
    description:
      'POST /v1/contacts: crea un contacto o completa los campos vacíos del que ya existe.',
  },
  'webhooks:read': {
    label: 'Leer webhooks',
    description: 'Integraciones (sin secretos), historial de entregas y vista previa del mapeo.',
  },
  'webhooks:test': {
    label: 'Probar webhooks',
    description: 'Envía pruebas y reintenta entregas: llegan de verdad a la URL configurada.',
  },
  'connectors:read': {
    label: 'Leer conectores',
    description: 'Conectores, operaciones (sin secretos) y últimas llamadas.',
  },
  'connectors:test': {
    label: 'Probar conectores',
    description: 'Ejecuta operaciones de un conector en el sistema del cliente.',
  },
};

export const createApiKeySchema = z.object({
  name: z.string().trim().min(1).max(80),
  scopes: z
    .array(apiKeyScopeSchema)
    .min(1, 'Elige al menos un permiso')
    .transform((scopes) => [...new Set(scopes)])
    .default(DEFAULT_API_KEY_SCOPES),
});

export type CreateApiKeyInput = z.infer<typeof createApiKeySchema>;

/** Teléfono E.164. Propio de este archivo: `snappli-cli` copia estos schemas y no debe arrastrar `contact.util`. */
const E164_PHONE = /^\+[1-9]\d{1,14}$/;

/** Etiquetas por petición en `POST /v1/contacts`. */
export const PUBLIC_CONTACT_MAX_TAGS = 20;

/**
 * `POST /v1/contacts`: crea el contacto o, si ya existe uno con ese teléfono (o, si no hay
 * teléfono, ese email), completa solo sus campos vacíos. Los campos personalizados van por su
 * clave, no por su id interno.
 */
export const publicContactUpsertSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Indica el nombre').max(120),
    lastName: z.string().trim().max(120).optional(),
    phone: z
      .string()
      .trim()
      .refine((value) => !value || E164_PHONE.test(value), {
        message: 'El teléfono debe cumplir el formato E.164 (por ejemplo +593999999999)',
      })
      .optional(),
    email: z.string().trim().email('Email inválido').max(254).optional().or(z.literal('')),
    language: z.string().trim().max(10).optional(),
    countryCode: z.string().trim().max(5).optional(),
    /** Origen del contacto (por ejemplo `linkeate:form-123`). */
    source: z.string().trim().min(1, 'Indica el origen').max(60),
    /** Valores por la clave del campo personalizado (de la organización, sin departamento). */
    customFields: z.record(z.string().min(1).max(100), z.unknown()).optional(),
    /** Nombres de etiquetas que ya existan en la organización. */
    tags: z.array(z.string().trim().min(1).max(100)).max(PUBLIC_CONTACT_MAX_TAGS).optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.phone?.trim() && !data.email?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Indica al menos un teléfono o un email',
        path: ['phone'],
      });
    }
  });

export type PublicContactUpsertInput = z.infer<typeof publicContactUpsertSchema>;

export type PublicContactWarningCode = 'UNKNOWN_TAG' | 'FIELD_NOT_UPDATED' | 'INVALID_FIELD_VALUE';

export interface PublicContactWarning {
  code: PublicContactWarningCode;
  message: string;
}

/** `POST /v1/contacts`: 201 si crea, 200 si el contacto ya existía. */
export interface PublicContactUpsertResult {
  created: boolean;
  contact: unknown;
  warnings: PublicContactWarning[];
}

/** `POST /v1/contacts/:id/files/:fieldKey`: el archivo queda pendiente de revisión en el panel. */
export interface PublicContactFileResult {
  /** Clave del campo de archivo. */
  key: string;
  file: {
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    mimeType: string;
    size: number;
    fileName: string | null;
    uploadedAt: string;
  };
}

/** Peticiones por minuto y key en la API pública. */
export const PUBLIC_API_RATE_LIMIT_PER_MIN = 120;

/** `GET /v1/me`. */
export interface PublicApiMe {
  organization: { id: string; name: string };
  apiKey: { id: string; name: string; keyPrefix: string; scopes: ApiKeyScope[]; createdAt: string };
  rateLimitPerMin: number;
}

/** Integración de webhook en la API pública: nunca lleva el secreto ni el valor de la cabecera. */
export interface PublicWebhookIntegration {
  id: string;
  label: string;
  url: string;
  enabled: boolean;
  hasSecret: boolean;
  authHeaderName: string | null;
  hasAuthHeaderValue: boolean;
  subscribedEvents: z.infer<typeof webhookEventTypeSchema>[];
  stageIds: string[];
  tagIds: string[];
  conditions: unknown;
  fileUrlTtlHours: number;
  skipIfFieldSet: string | null;
  responseMapping: WebhookResponseMapping | null;
  createdAt: string;
}

export const WEBHOOK_DELIVERY_STATUSES = [
  'PENDING',
  'SUCCESS',
  'FAILED',
  'APPROVAL_PENDING',
  'APPROVED',
  'REJECTED',
  'SKIPPED',
] as const;

export type WebhookDeliveryStatusValue = (typeof WEBHOOK_DELIVERY_STATUSES)[number];

export const publicWebhookDeliveryQuerySchema = paginationSchema.extend({
  webhookIntegrationId: z.string().optional(),
  status: z.enum(WEBHOOK_DELIVERY_STATUSES).optional(),
});

export type PublicWebhookDeliveryQuery = z.infer<typeof publicWebhookDeliveryQuerySchema>;

/** Entrega en el listado. El detalle añade cabeceras (redactadas) y el cuerpo de la respuesta. */
export interface PublicWebhookDelivery {
  id: string;
  contactId: string | null;
  stageId: string | null;
  conversationId: string | null;
  webhookIntegrationId: string | null;
  triggerSource: 'AI' | 'AGENT' | 'MANUAL' | 'BULK' | 'TEST' | 'SYSTEM';
  status: WebhookDeliveryStatusValue;
  payload: unknown;
  responseStatus: number | null;
  errorMessage: string | null;
  mappingResult: WebhookMappingResult | null;
  attempts: number;
  createdAt: string;
  updatedAt: string;
  sentAt: string | null;
}

export interface PublicWebhookDeliveryDetail extends PublicWebhookDelivery {
  requestHeaders: Record<string, string> | null;
  responseHeaders: Record<string, string> | null;
  responseBody: string | null;
}

/** `POST /v1/webhook-integrations/:id/test`. */
export interface PublicWebhookTestResult {
  success: boolean;
  status: number;
  responseBody: string;
  deliveryId: string;
  mappingResult: WebhookMappingResult | null;
}

/** `POST /v1/webhook-integrations/:id/mapping-preview`: usa el mapeo guardado. */
export const publicMappingPreviewSchema = z.object({
  body: z.string().max(20000),
});

export type PublicMappingPreviewInput = z.infer<typeof publicMappingPreviewSchema>;

/**
 * Conector en la API pública: sin el secreto de autenticación (solo `authSecretConfigured`) ni los
 * valores de las cabeceras por defecto, que pueden llevar credenciales (solo sus nombres).
 */
export type PublicConnector = Omit<ConnectorView, 'defaultHeaders'> & {
  defaultHeaderNames: string[];
};

export type PublicConnectorOperation = ConnectorOperationView;

/** Última llamada a un conector (de la IA o de una prueba). */
export interface PublicConnectorCallLog {
  id: string;
  conversationId: string | null;
  operation: string;
  kind: string;
  /** Parámetros enviados; en conectores sensibles, solo sus nombres. */
  requestSummary: unknown;
  responseStatus: number | null;
  latencyMs: number;
  error: string | null;
  isTest: boolean;
  createdAt: string;
}

/** `POST /v1/connectors/:id/operations/:operationId/test`: `text` es lo que leería la IA. */
export type PublicConnectorTestResult = Omit<ConnectorTestResult, 'raw'>;
