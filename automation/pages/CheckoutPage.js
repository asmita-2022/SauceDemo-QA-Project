
export class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Locators - Checkout Information
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.cancelButton = page.locator('#cancel');
    this.errorMessage = page.locator('[data-test="error"]');

    // Locators - Checkout Overview
    this.finishButton = page.locator('#finish');
    this.summaryItems = page.locator('.cart_item');
   this.summaryTotal = page.locator('.summary_total_label');

    // Locators - Checkout Complete
    this.completeHeader = page.locator('.complete-header');
    this.backHomeButton = page.locator('#back-to-products');
  }

  // Page Actions
  async enterCustomerInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueCheckout() {
    await this.continueButton.click();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}
