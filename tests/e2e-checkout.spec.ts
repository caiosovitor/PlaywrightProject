import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('SauceDemo - UI Test Suite', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    await loginPage.visit();
  });

  // 1. Fluxo Feliz de Compra de um produto
  test('Should buy a product successfully', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.verifyProductsTitle();
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.openCart();
    await cartPage.checkout();
    await cartPage.fillInformation('John', 'Doe', '12345');
    await cartPage.finishOrder();
  });

  // 2. Fluxo Negativo - Login Incorreto e validando a mensagem de erro retornada
  test('Should show error message with invalid credentials', async ({ page }) => {
    await loginPage.login('invalid_user', 'wrong_password');
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toContainText('Username and password do not match any user');
  });

  // 3. Fluxo Negativo - Usuário Bloqueado e validando a mensagem de erro retornada
  test('Should show error message for locked out user', async ({ page }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toContainText('Sorry, this user has been locked out');
  });

  // 4. Fluxo Negativo - Checkout sem dados preenchidos e validando a mensagem de error retornada
  test('Should validate required fields on checkout', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.openCart();
    await cartPage.checkout();
    await page.getByRole('button', { name: 'Continue' }).click();
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toContainText('Error: First Name is required');
  });

  // 5. Interação - Adicionar e Remover item do carrinho e verificar o comportamento da aplicacao
  test('Should dynamic update cart badge when adding and removing items', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await productsPage.removeItemFromCart('Sauce Labs Backpack');
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

  // 6. Ordenação - Preço do menor para o maior e verificar a reordenação dos produtos
  test('Should sort products by price low to high', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.sortBy('lohi');
    await productsPage.verifyFirstProductPrice('$7.99');
  });

  // 7. Ordenação - Preço do maior para o menor e verificar a reordenação dos produtos
  test('Should sort products by price high to low', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.sortBy('hilo');
    await productsPage.verifyFirstProductPrice('$49.99');
  });
});