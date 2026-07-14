import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  private readonly page: Page;
  private readonly titleHeader: Locator;
  private readonly sortSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titleHeader = page.getByText('Products');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
  }

  async verifyProductsTitle() {
    await expect(this.titleHeader).toBeVisible();
  }

  async addItemToCart(productName: string) {
    const productContainer = this.page.locator('.inventory_item').filter({ hasText: productName });
    await productContainer.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItemFromCart(productName: string) {
    const productContainer = this.page.locator('.inventory_item').filter({ hasText: productName });
    await productContainer.getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }

  async verifyFirstProductPrice(expectedPrice: string) {
    const firstPrice = this.page.locator('.inventory_item_price').first();
    await expect(firstPrice).toHaveText(expectedPrice);
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}