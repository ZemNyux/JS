// Проект JS16: логіка витягнута з inline-скрипту index.html в окремий файл
  const logEl = document.getElementById('logOutput');

  function logMessage(message) {
    console.log(message);
    logEl.textContent += message + '\n';
  }

  function createOrder(orderId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`Замовлення створено: ${orderId}`);
      }, 1000);
    });
  }

  function processOrder(orderId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`Замовлення оброблено: ${orderId}`);
      }, 2000);
    });
  }

  function deliverOrder(orderId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`Замовлення доставлено: ${orderId}`);
      }, 3000);
    });
  }

  const id = "#45892";
  logMessage("Починаємо процес обробки...");

  createOrder(id)
    .then((result) => {
      logMessage(result);
      logMessage("Відправляємо на склад для обробки...");
      return processOrder(id);
    })
    .then((result) => {
      logMessage(result);
      logMessage("Передаємо замовлення в службу доставки...");
      return deliverOrder(id);
    })
    .then((result) => {
      logMessage(result);
      logMessage("Усі етапи успішно завершено!");
    })
    .catch((error) => {
      logMessage("Сталася помилка: " + error);
    });
