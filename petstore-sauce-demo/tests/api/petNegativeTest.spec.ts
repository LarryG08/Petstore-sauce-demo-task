import { test, expect } from '../../fixtures/apiFixture';

test.describe('Pet API negative tests', () => {

  test('Get non-existent pet returns 404', async ({ petAPI }) => {
    const nonExistentId = 999999; 
    const response = await petAPI.getPet(nonExistentId);
    
    // Petstore correctly returns 404 for missing pet
    expect(response.status()).toBe(404);
  });

  test('Delete non-existent pet returns 405', async ({ petAPI }) => {
    const nonExistentId = 888888;
    const response = await petAPI.deletePet(nonExistentId);
    
    // Petstore returns 405 Method Not Allowed instead of 404
    expect(response.status()).toBe(405);
  });

  test('Create pet with invalid body returns 404 or 405', async ({ petAPI }) => {
    const invalidPet = {
      id: 'abc',           // invalid type
      name: '',            // empty name
      status: 'flying',    // invalid status
      photoUrls: [''],
      category: { id: 0, name: 'string' },
      tags: [{ id: 0, name: 'string' }]
    };
  
    const response = await petAPI.createPet(invalidPet as any);
  
    // Petstore API can return 404 or 405 for invalid create requests
    expect([404, 405]).toContain(response.status());
  });
  

  test('Update pet with non-existent ID returns 405', async ({ petAPI }) => {
    const invalidPet = {
      id: 123456789, // assuming this ID does not exist
      name: 'Ghost',
      status: 'available',
      photoUrls: ['string'],
      category: { id: 0, name: 'string' },
      tags: [{ id: 0, name: 'string' }],
    };

    const response = await petAPI.updatePet(invalidPet);

    // PetStore returns 405 instead of 404 for updating missing pet
    expect(response.status()).toBe(405);
  });

});