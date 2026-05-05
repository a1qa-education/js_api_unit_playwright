// @ts-check
import { test, expect } from '@playwright/test';
import { baseURL } from './constants';

const randomString = crypto.randomUUID();
const petId = Date.now();

test('Test Case 3 - Update a Pet', async ({ request }) => {
    const newPet = {
        id: petId,
        name: randomString,
        category: null,
        photoUrls: [],
        tags: [],
        status: 'available',
    };

    const updatedPet = {
        id: newPet.id,
        name: newPet.name,
        category: {
            id: new Date().getTime(),
            name: crypto.randomUUID(),
        },
        photoUrls: [],
        tags: [],
        status: 'available',
    };
    // Create a pet using POST method

    // validate the response status code

    // Update the created pet category using PUT method

    // validate the response status code and the updated pet's details

    // Retrieve the updated pet using GET method and validate its details

    // validate the response status code for GET request

    // expect the retrieved pet's category name to match the updated category name
});

test.afterEach(async ({ request }) => {
  // delete the created pet using its ID

  // validate the response status code for deletion
});
