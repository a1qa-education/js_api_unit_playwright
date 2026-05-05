// @ts-check
import { test, expect } from '@playwright/test';
import { baseURL } from './constants';

const randomString = crypto.randomUUID();
const petId = Date.now();

test('Test Case 6 - Create a Pet Using PUT Method', async ({ request }) => {
  const newPet = {
    id: new Date().getTime(),
    name: crypto.randomUUID(),
    category: null,
    photoUrls: [],
    tags: [],
    status: 'available',
  };

  // Create a pet using PUT method

  // validate the response status code and the created pet's details

  // Retrieve the created pet using GET method and validate its details

  // validate the response status code for GET request

  // expect the retrieved pet's name to match the created pet's name
});

test.afterEach(async ({ request }) => {
  // delete the created pet using its ID

  // validate the response status code for deletion
});
