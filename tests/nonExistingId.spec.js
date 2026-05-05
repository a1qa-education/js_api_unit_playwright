// @ts-check
import { test, expect } from '@playwright/test';
import { baseURL } from './constants';

test('Test Case 4 - Get a Pet by a Non-existing ID', async ({ request }) => {
    const nonExistingId = 999999999009090;
    
    // Attempt to retrieve a pet using a non-existing ID and validate the response status code
});   
