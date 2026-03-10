export function createPetPayload() {
  return {
    id: Math.floor(Math.random() * 100000),
    name: 'doggie',
    status: 'available',
    photoUrls: ['https://example.com/photo.jpg'],
    category: { id: 1, name: 'dogs' },
    tags: [{ id: 1, name: 'friendly' }]
  };
}