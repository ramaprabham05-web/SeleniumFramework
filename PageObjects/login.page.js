class LoginPage{
    get username(){return $('//*[@placeholder="Username"]');}
    get password(){return $('//*[@placeholder="Password"]')}
    get loginbtn () {return $("//*[@type='submit']")}

    async open(){
        await browser.url('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    }
    async login(username, password){
        await this.username.setValue(username);
        await this.password.setValue(password);
        await this.loginbtn.click();
    }
}

module.exports = new LoginPage();