// Проект JS22: логіка витягнута з inline-скрипту index.html в окремий файл
  async function fetchData() {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=46.4775&longitude=30.7326&current=temperature_2m,weather_code&timezone=Europe/Kiev';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Помилка запиту до Open-Meteo API');
    return await response.json();
  }

  // варіант з async/await
  async function fetchWithAsyncAwait() {
    const output = document.getElementById('asyncResult');
    output.textContent = 'Завантаження...\n';
    try {
      const data = await fetchData();
      const temp = data.current.temperature_2m;
      const weatherCode = data.current.weather_code;

      const weatherDesc = weatherCode === 0 ? 'Ясно' :
        weatherCode <= 3 ? 'Хмарно' :
          weatherCode <= 67 ? 'Дощ' : 'Гроза';
      output.textContent += `Місто: Одеса\n`;
      output.textContent += `Температура: ${temp}°C\n`;
      output.textContent += `Погода: ${weatherDesc}\n`;
      output.textContent += 'Успішно!';
    } catch (error) {
      output.textContent += `Помилка: ${error.message}`;
    }
  }

  // еквівалентний варіант з проміcами (по суті демонстрація, як async/await розгортається під капотом)
  function fetchWithPromises() {
    const output = document.getElementById('promiseResult');
    output.textContent = 'Завантаження...\n';
    // async функція обгортається в Promise
    return new Promise((resolve) => {
      // await перетворюється в .then()
      fetchData()
        .then(data => {
          const temp = data.current.temperature_2m;
          const weatherCode = data.current.weather_code;

          const weatherDesc = weatherCode === 0 ? 'Ясно' :
            weatherCode <= 3 ? 'Хмарно' :
              weatherCode <= 67 ? 'Дощ' : 'Гроза';
          output.textContent += `Місто: Одеса\n`;
          output.textContent += `Температура: ${temp}°C\n`;
          output.textContent += `Погода: ${weatherDesc}\n`;
          output.textContent += 'Успішно!';
          resolve();
        })
        .catch(error => {
          output.textContent += `Помилка: ${error.message}`;
          resolve();
        });
    });
  }
