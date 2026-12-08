// Проект JS26: логіка витягнута з inline-скрипту index.html в окремий файл
  const textUrl = 'https://gist.githubusercontent.com/sunmeat/ecf3777064319856fb3474a6b7311885/raw/23584e74d99f448ce65011b058aaae38de17ed45/final%2520task.txt';
  const imageUrl = 'https://raw.githubusercontent.com/sunmeat/gallery/main/MyApplication/cats/cat%20(1).jpg';
  const jsonObjectUrl = 'https://jsonplaceholder.typicode.com/users/1';
  const jsonArrayUrl = 'https://jsonplaceholder.typicode.com/posts';
  const postUrl = 'https://petstore.swagger.io/v2/pet';

  async function loadText() {
    const resultDiv = document.getElementById('textResult');
    resultDiv.innerHTML = '<p>Завантаження...</p>';

    try {
      const response = await fetch(textUrl);
      if (!response.ok) {
        throw new Error(`Помилка: ${response.status} ${response.statusText}`);
      }
      const content = await response.text();
      resultDiv.innerHTML = `
        <p>Текстовий файл завантажено:</p>
        <pre>${content}</pre>
        <button onclick="downloadText()">Завантажити файл</button>
      `;
      window.textContent = content;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }

  function downloadText() {
    if (window.textContent) {
      const blob = new Blob([window.textContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'file.txt';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  async function loadImage() {
    const resultDiv = document.getElementById('imageResult');
    resultDiv.innerHTML = '<p>Завантаження...</p>';

    try {
      const response = await fetch(imageUrl);
      if (!response.ok) {
        throw new Error(`Помилка: ${response.status} ${response.statusText}`);
      }
      const blob = await response.blob();
      const imgUrl = URL.createObjectURL(blob);
      resultDiv.innerHTML = `
        <p>Зображення завантажено:</p>
        <img src="${imgUrl}" alt="Зображення">
        <button onclick="downloadImage()">Завантажити зображення</button>
      `;
      window.imageBlob = blob;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }

  function downloadImage() {
    if (window.imageBlob) {
      const url = URL.createObjectURL(window.imageBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'image.jpg';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  async function loadJsonObject() {
    const resultDiv = document.getElementById('jsonObjectResult');
    resultDiv.innerHTML = '<p>Завантаження...</p>';

    try {
      const response = await fetch(jsonObjectUrl);
      if (!response.ok) {
        throw new Error(`Помилка: ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      const formattedJson = JSON.stringify(json, null, 2);
      resultDiv.innerHTML = `
        <p>JSON-об’єкт завантажено:</p>
        <pre>${formattedJson}</pre>
        <button onclick="downloadJsonObject()">Завантажити JSON</button>
      `;
      window.jsonObjectContent = formattedJson;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }

  function downloadJsonObject() {
    if (window.jsonObjectContent) {
      const blob = new Blob([window.jsonObjectContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'user.json';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  async function loadJsonArray() {
    const resultDiv = document.getElementById('jsonArrayResult');
    resultDiv.innerHTML = '<p>Завантаження...</p>';

    try {
      const response = await fetch(jsonArrayUrl);
      if (!response.ok) {
        throw new Error(`Помилка: ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      const formattedJson = JSON.stringify(json, null, 2);
      resultDiv.innerHTML = `
        <p>JSON-масив завантажено:</p>
        <pre>${formattedJson}</pre>
        <button onclick="downloadJsonArray()">Завантажити JSON</button>
      `;
      window.jsonArrayContent = formattedJson;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }

  function downloadJsonArray() {
    if (window.jsonArrayContent) {
      const blob = new Blob([window.jsonArrayContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'posts.json';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  async function sendPost() {
    const resultDiv = document.getElementById('postResult');
    resultDiv.innerHTML = '<p>Надсилання...</p>';

    try {
      const response = await fetch(postUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: "Fluffy",
          status: "available"
        })
      });
      if (!response.ok) {
        throw new Error(`Помилка: ${response.status} ${response.statusText}`);
      }
      const responseData = await response.json();
      const formattedResponse = JSON.stringify(responseData, null, 2);
      resultDiv.innerHTML = `
        <p>Тварина успішно додана до магазину:</p>
        <pre>${formattedResponse}</pre>
      `;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }
