// @ts-check
import { test, expect } from '@playwright/test';
import { baseURL } from './constants';

const randomString = crypto.randomUUID();
const petId = Date.now();

test('Test Case 1 - Create a Pet', async ({ request }) => {
  const newPet = {
    id: petId,
    name: randomString,
    category: null,
    photoUrls: [],
    tags: [],
    status: 'available',
  };

  // const response = ... to create a pet using POST method

  // validate the response status code and the created pet's details

  // expect Content type of the response is JSON

  // expect response header ‘Access-Control-Allow-Methods’ to include 'DELETE'
});

test.afterEach(async ({ request }) => {
  // delete the created pet using its ID

  // validate the response status code for deletion
});
