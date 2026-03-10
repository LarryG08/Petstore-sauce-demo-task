import { test as base } from '@playwright/test';
import { PetAPI } from '../api/petAPI'; 

export const test = base.extend<{ petAPI: PetAPI }>({  
  petAPI: async ({ request }, use) => {
    const petAPI = new PetAPI(request);
    await use(petAPI);
  },
});

export const expect = test.expect;