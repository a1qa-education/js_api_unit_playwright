// @ts-check
import { test, expect } from '@playwright/test';
import { baseURL } from './constants';

const randomString = crypto.randomUUID();
const petId = Date.now();

test('Test Case 7 - Place an Order', async ({ request }) => {
    const newPet = {
        id: petId,
        name: randomString,
        category: null,
        photoUrls: [],
        tags: [],
        status: 'available',
    };
    const newOrder = {
        petId: newPet.id,
        quantity: 1,
        id: null,
        shipDate: null,
        complete: false,
        status: null,
    };

    // Create a pet using POST method

    // validate the response status code

    // Place an order for the created pet using POST method

    // validate the response status code

    // expect Content type of the response is JSON

    // expect the order's petId to match the created pet's ID

    // expect the order's quantity to be 1

    // expect the order's complete status to be false

    // Retrieve the placed order using GET method and validate its details

    // validate the response status code for GET request

});

test.afterEach(async ({ request }) => {
  // delete the created pet using its ID

  // validate the response status code for deletion
});
