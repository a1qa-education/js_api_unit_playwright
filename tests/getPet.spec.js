// @ts-check
import { test, expect } from '@playwright/test';
import { baseURL } from './constants';

const randomString = crypto.randomUUID();
const petId = Date.now();

test('Test Case 2 - Get a Pet by ID', async ({ request }) => {
  const newPet = {
    id: petId,
    name: randomString,
    category: null,
    photoUrls: [],
    tags: [],
    status: 'available',
  };
  // const response = ... to create a pet using POST method

  // validate the response status code

  // retrieve the created pet using GET method and validate its details

  // expect the retrieved pet's name to match the created pet's name
});

test.afterEach(async ({ request }) => {
  // delete the created pet using its ID

  // validate the response status code for deletion
});
