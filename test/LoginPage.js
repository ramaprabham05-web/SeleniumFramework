
const { expect } = require('chai');
const loginPage = require('../PageObjects/login.page.js');
const { baseUrl } = require('../Config/env.config.js');


describe ('Login Page',() => {
    it('should open the login page', async () => {
        await loginPage.open();
        await loginPage.login('admin', 'admin123');
        expect(await browser.getTitle()).to.equal('OrangeHRMoute');
    });
});