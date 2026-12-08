// Проект JS19: логіка витягнута з inline-скрипту index.html в окремий файл
  function getAdvice() {
    const adviceBox = document.getElementById('adviceBox');
    adviceBox.textContent = 'Завантаження';

    fetch('https://api.adviceslip.com/advice')
      .then(response => response.json())
      .then(data => {
        adviceBox.textContent = data.slip.advice;
      })
      .catch(error => {
        adviceBox.textContent = 'Помилка при завантаженні';
        console.error(error);
      });
  }
