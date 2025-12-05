const { Given, Then } = require ('@cucumber/cucumber');
const supertest = require ('supertest');

const url = supertest ('https://gorest.co.in/public-api');

Given ('I send a POST request to {string} with the following data:', async function (endpoint, dataTable){
    const data = dataTable.hashes()[0];
    const response = await url.post(endpoint)
    //unable to using this token, it will be return an auth
    .set('Authorization', '37acc380a83371c62bc2e1506bcee363ac013c7a1d8e35ca46bae0bedf4197d2')
    .send(data);

    console.log('POST response:', JSON.stringify(response.body, null, 2));

    if (response.body.code === 401 || response.body.data.message === 'Authentication failed') {
        throw new Error('Authentication failed. Please check your API token.');
    }

    if (response.body.code === 404 || !response.body.data.id) {
        throw new Error('Failed to create user. The response body is: ' + JSON.stringify(response.body, null, 2));
    }

    this.userId = response.body.data.id;    
    this.response = response;
});

Given ('I send a GET request to {string}', async function (endpoint){
    if (!this.userId) {
        throw new Error('User ID is not defined. Make sure the user was created successfully.');
    }

    const response = await url.get(endpoint.replace('{userId}', this.userId))
    //unable to using this token, it will be return an auth
    .set('Authorization', '37acc380a83371c62bc2e1506bcee363ac013c7a1d8e35ca46bae0bedf4197d2');

    this.response = response;
});

Given ('I send a PUT request to {string} with the following data:', async function (endpoint, dataTable){
    if (!this.userId) {
        throw new Error('User ID is not defined. Make sure the user was created successfully.');
    }

    const data = dataTable.hashes()[0];
    const response = await url.put(endpoint.replace('{userId}', this.userId))
    //unable to using this token, it will be return an auth
    .set('Authorization', '37acc380a83371c62bc2e1506bcee363ac013c7a1d8e35ca46bae0bedf4197d2')
    .send(data);

    this.response = response;
});

Then('I should receive a response with status code {int}', async function (statusCode){
    if (this.response.status !== statusCode) {
        throw new Error(`Expected status code ${statusCode} but got ${this.response.status}`);
    }
});

Then('The response should contain user details', async function () {
    const user = this.response.body.data;
    console.log('Created User Response:', JSON.stringify(user, null, 2));

    if (!user || !user.name || !user.email || !user.gender || !user.status) {
        throw new Error('User details are missing required infomation');
    }

    if (!user.name.trim() || !user.email.trim() || !user.gender.trim() || !user.status.trim() ) {
        throw new Error('User details contain empty fields');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email))
    {
        throw new Error('User email is not in a valid format');
    }
});

Then('The response should contain the updated user details', async function () {
    const user = this.response.body.data;
    console.log('Updated User Details:', JSON.stringify(this.response.body, null, 2));

    if (!user.name || !user.email || !user.gender || !user.status) {
        throw new Error('Updated user details are missing required information');
    }
    if (user.name !== 'Matsu' || user.gender !== 'female' || user.status !== 'inactive') {
        throw new Error('Updated user details are incorrect');
    }
});