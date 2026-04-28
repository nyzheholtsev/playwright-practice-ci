import { test, expect } from '@playwright/test';

test('Отримання списку постів через GET', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response).toBeOK();
    
    const body = await response.json();
    expect(body).toMatchObject({
        id: 1,
        userId: 1
    });
    expect(typeof body.title).toBe('string');
});

test('Створення нового поста через POST', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'Мій тестовий пост',
            body: 'Це зміст мого запиту',
            userId: 1
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('Мій тестовий пост');
    expect(body).toHaveProperty('id');
});

test('Завдання 1: Отримання повного переліку публікацій', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');
    expect(response).toBeOK();
    
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
});

test('Завдання 2: Створення власного ресурсу', async ({ request }) => {
    const payload = {
        title: 'Тестування API',
        body: 'Виконуємо ПР 6 за допомогою Playwright',
        userId: 99
    };

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: payload,
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body).toHaveProperty('id');
});

test('Завдання 3: Отримання неіснуючої публікації', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/9999');
    expect(response.status()).toBe(404);
    expect(response.ok()).toBeFalsy();
});

test('Завдання 4: Видалення ресурсу', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(Object.keys(body).length).toBe(0);
    
    const responseIdempotency = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    expect(responseIdempotency.status()).toBe(200);
});