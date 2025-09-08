import { expect, driver } from "@wdio/globals";
import homePage from "../pageobjects/home.page";
import loginPage from "../pageobjects/login.page";
import profilePage from "../pageobjects/profile.page";

describe("My Login application", () => {
  it("should login with valid credentials", async () => {
    await homePage.openMenu(', Profile');
    await loginPage.login('cliente@ebac.art.br', 'GD*peToHNJ1#c$sgk08EaYJQ');
    await homePage.openMenu(', Profile');
    expect((await profilePage.profileName('EBAC Cliente')).isDisplayed()).toBeTruthy();
    await driver.pause(10000);
  });
});
