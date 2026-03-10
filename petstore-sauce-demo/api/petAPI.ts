// api/petAPI.ts
import { APIRequestContext, APIResponse } from '@playwright/test';

export class PetAPI {
  constructor(private request: APIRequestContext) {}

  async deletePet(id: number): Promise<APIResponse> {
    return this.request.delete(`/pet/${id}`); // <-- include the pet ID in the path
  }

  async getPet(id: number): Promise<APIResponse> {
    return this.request.get(`/pet/${id}`);
  }

  async createPet(body: any): Promise<APIResponse> {
    return this.request.post('/pet', { data: body });
  }

  async updatePet(body: any): Promise<APIResponse> {
    return this.request.put('/pet', { data: body });
  }
}