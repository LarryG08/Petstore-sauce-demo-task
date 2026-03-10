import { test, expect } from '../../fixtures/apiFixture';
import petSchema from '../../schemas/petSchema.json';
import { validateSchema } from '../../utils/schemaValidator';

test.describe('Pet lifecycle with schema validation', () => {

  test('Full CRUD: Create, Get, Update, Delete', async ({ petAPI }) => {
    const petId = Math.floor(Math.random() * 1000000);
    const pet = {
      id: petId,
      name: `doggie-${petId}`,
      status: 'available',
      photoUrls: ['https://example.com/photo.jpg'],
      category: { id: 1, name: 'Dogs' },
      tags: [{ id: 1, name: 'tag1' }]
    };

    // ------------------------------
    // CREATE PET
    // ------------------------------
    const createResp = await petAPI.createPet(pet);
    expect([200, 201]).toContain(createResp.status());
    const createBody = await createResp.json();
    expect(validateSchema(petSchema, createBody)).toBe(true);

    // ------------------------------
    // GET PET
    // ------------------------------
    const getResp = await petAPI.getPet(petId);
    expect(getResp.status()).toBe(200);
    const getBody = await getResp.json();
    expect(validateSchema(petSchema, getBody)).toBe(true);

    // ------------------------------
    // UPDATE PET
    // ------------------------------
    const updatedPet = { ...pet, name: `updated-dog-${petId}` };
    const updateResp = await petAPI.updatePet(updatedPet);
    expect([200, 201]).toContain(updateResp.status());
    const updateBody = await updateResp.json();
    expect(validateSchema(petSchema, updateBody)).toBe(true);

    // ------------------------------
    // DELETE PET
    // ------------------------------
    const deleteResp = await petAPI.deletePet(petId);
    expect([200, 204]).toContain(deleteResp.status());
  });

});