import { expect, APIResponse } from '@playwright/test';
import { validateSchema } from './schemaValidator';

export async function assertResponse(response: APIResponse, validStatuses: number[], schema?: any) {
  const status = response.status();

  if (!validStatuses.includes(status)) {
    const text = await response.text();
    console.error('API call failed. Status:', status, 'Body:', text);
    throw new Error(`API call failed with status ${status}`);
  }

  if (schema) {
    const body = await response.json();
    const valid = validateSchema(schema, body);
    expect(valid).toBe(true);
    return body;
  } else {
    return response;
  }
}