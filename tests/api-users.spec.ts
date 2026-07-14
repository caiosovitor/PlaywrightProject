import { test, expect, request as playwrightRequest } from '@playwright/test';

test.describe('API - User Management Contract Tests', () => {
  
  // 8. Teste de API - POST (Criação)
  test('Should create a new user via API and validate payload schema', async () => {
    const apiContext = await playwrightRequest.newContext({
      baseURL: 'https://jsonplaceholder.typicode.com'
    });

    const response = await apiContext.post('/users', {
      data: {
        name: 'QA Engineer',
        username: 'qa_automation',
        email: 'qa@example.com'
      },
    });

    // JSONPlaceholder retorna 201 Created para POST com sucesso
    expect(response.status()).toBe(201);
    const body = await response.json();
    
    // Valida o contrato do retorno da API pública
    expect(body).toHaveProperty('id');
    expect(body.name).toBe('QA Engineer');
    expect(body.username).toBe('qa_automation');

    await apiContext.dispose();
  });

  // 9. Teste de API - GET (Listagem)
  test('Should fetch users list and validate response structure', async () => {
    const apiContext = await playwrightRequest.newContext({
      baseURL: 'https://jsonplaceholder.typicode.com'
    });

    const response = await apiContext.get('/users');
    
    // JSONPlaceholder retorna 200 OK para GET com sucesso
    expect(response.status()).toBe(200);
    const body = await response.json();
    
    // Valida que o retorno é um array e verifica propriedades do primeiro usuário
    expect(Array.isArray(body)).toBe(true);
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('email');
    expect(body[0]).toHaveProperty('username');

    await apiContext.dispose();
  });
});