// Проект JS28: логіка витягнута з inline-скрипту index.html в окремий файл
  // Токен Олександра Дмитровича зі скріншоту
  const API_KEY = 'zYydatIjUtDCotZ5SRtEAnQmt9CwHFP6mMfAkkKy';

  // Допоміжна функція для створення штучної паузи (щоб сервер не блокував запити)
  const delay = ms => new Promise(res => setTimeout(res, ms));

  async function loadQuotes() {
    const resultDiv = document.getElementById('quotesResult');
    resultDiv.innerHTML = '<p style="text-align:center; color:#64748b;"><i>⏳ Безпечне завантаження 10 унікальних цитат через Axios...</i></p>';

    try {
      resultDiv.innerHTML = ''; // Очищуємо контейнер
      const totalQuotes = 10;

      // Запускаємо послідовний цикл замість агресивного Promise.all
      for (let i = 0; i < totalQuotes; i++) {
        // Використовуємо офіційний ендпоінт API Ninjas
        const response = await axios.get('https://api.api-ninjas.com/v1/quotes', {
          params: { category: 'happiness' },
          headers: { 'X-Api-Key': API_KEY }
        });

        const quoteData = response.data[0];
        if (quoteData) {
          const quoteCard = document.createElement('div');
          quoteCard.className = 'quote-card';
          quoteCard.innerHTML = `
            <p class="quote-text">"${quoteData.quote}"</p>
            <p class="quote-author">— ${quoteData.author}</p>
          `;
          resultDiv.appendChild(quoteCard);
        }

        // Робимо маленьку паузу в 150 мілісекунд між запитами для стабільності
        await delay(150);
      }

    } catch (error) {
      console.error('Помилка Axios:', error);
      resultDiv.innerHTML = `<p style="color:red;">Не вдалося завантажити цитати. Сервер повернув статус помилки. Деталі в консолі DevTools.</p>`;
    }
  }
