// Проект JS24: логіка витягнута з inline-скрипту index.html в окремий файл
  async function findCountries() {
    const output = document.getElementById('output');
    output.innerHTML = "<i>⏳ Завантаження країн...</i>";

    try {
      // Робимо точковий запит за літерою/звуком "zh" (Ж), як показував викладач
      const url = 'https://restcountries.com/v3.1/name/zh?fields=name,capital,currencies,translations';

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      // Обрізаємо масив до топ 10 за умовою завдання
      const filtered = data.slice(0, 10);

      output.innerHTML = ""; // Очищуємо текст завантаження

      filtered.forEach((country, index) => {
        // Беремо українську назву з translations, якщо вона є, або стандартну
        const nameUkr = country.translations?.ukr?.common || country.name.common;

        // Витягуємо назву валюти
        let currencyName = "Невідомо";
        if (country.currencies) {
          const firstKey = Object.keys(country.currencies)[0];
          currencyName = country.currencies[firstKey].name;
        }

        // Витягуємо столицю
        const capital = country.capital && country.capital.length > 0 ? country.capital[0] : "Немає";

        output.innerHTML += `
                    <div class="item">
                        <strong>${index + 1}. ${nameUkr}</strong> (${country.name.common})<br>
                        <small>🏙 Столиця: ${capital} | 💰 Валюта: ${currencyName}</small>
                    </div>
                `;
      });

    } catch (error) {
      console.error("Помилка:", error);
      output.innerHTML = `<div class="error">Помилка: Помилка при отриманні даних з REST Countries API</div>`;
    }
  }
