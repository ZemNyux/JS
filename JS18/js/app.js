// Проект JS18: логіка витягнута з inline-скрипту index.html в окремий файл
  // отримання випадкової картини за роком (Harvard Art Museums API)
  function getPaintingByYear(year) {
    const apiKey = '3a0ac081-0b02-4fa4-8b3d-aebc991047aa'; // тут бажано вказати ваш власний апі-ключ
    const url = `https://api.harvardartmuseums.org/object?yearmade=${year}&hasimage=1&size=100&apikey=${apiKey}`;
    return fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Помилка при запиті до Harvard API');
        return response.json();
      })
      .then(data => {
        if (!data.records || data.records.length === 0) {
          throw new Error('Картин за цей рік не знайдено');
        }
        return data.records;
      });
  }

  // отримання інформації про автора картини
  function getArtistInfo(artistId) {
    const apiKey = '3a0ac081-0b02-4fa4-8b3d-aebc991047aa';
    const url = `https://api.harvardartmuseums.org/person/${artistId}?apikey=${apiKey}`;
    return fetch(url) // https://uk.javascript.info/fetch
      .then(response => {
        if (!response.ok) throw new Error('Помилка при запиті інформації про автора');
        return response.json();
      });
  }

  // геокодування міста народження художника (Nominatim)
  function getCityCoordinates(city) {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1&addressdetails=1`;
    return fetch(url, {
      headers: { 'User-Agent': 'PaintingSunsetApp/1.0' }
    })
      .then(response => {
        if (!response.ok) throw new Error('Помилка при геокодуванні міста');
        return response.json();
      })
      .then(data => {
        if (!data || data.length === 0) {
          throw new Error('Місто не знайдено');
        }
        return {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          display_name: data[0].display_name,
          timezone: data[0].timezone || null
        };
      });
  }

  // пошук найближчого магазину АТБ
  function findNearestATB(lat, lon) {
    const url = `https://nominatim.openstreetmap.org/search?q=АТБ+near+${lat},${lon}&format=json&limit=1&addressdetails=1`;
    return fetch(url, {
      headers: { 'User-Agent': 'PaintingSunsetApp/1.0' }
    })
      .then(response => {
        if (!response.ok) throw new Error('Помилка при пошуку магазину АТБ');
        return response.json();
      })
      .then(data => {
        if (!data || data.length === 0) {
          return 'Магазин АТБ не знайдено поблизу';
        }
        const store = data[0];
        const storeLat = parseFloat(store.lat);
        const storeLon = parseFloat(store.lon);
        const distance = haversineDistance(lat, lon, storeLat, storeLon);
        return `Найближчий магазин АТБ: ${store.display_name}\nКоординати: (${storeLat}, ${storeLon})\nВідстань: ${distance.toFixed(2)} км`;
      });
  }

  // обчислення відстані між двома точками (формула гаверсинуса)
  function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // радіус Землі в км
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // приблизне визначення часового поясу за довготою
  function estimateTimezone(lon) {
    const hoursOffset = Math.round(lon / 15); // 1 година на 15° довготи
    if (hoursOffset === 0) return { name: 'UTC', offset: 0 };
    const sign = hoursOffset > 0 ? '+' : '-';
    return { name: `UTC${sign}${Math.abs(hoursOffset)}`, offset: hoursOffset };
  }

  // повторні спроби для запитів
  function fetchWithRetry(url, options, retries = 3, delayMs = 1000) {
    return new Promise((resolve, reject) => {
      let attempt = 0;
      function tryFetch() {
        fetch(url, options)
          .then(response => {
            if (!response.ok) throw new Error(`HTTP помилка: ${response.status}`);
            return response.json();
          })
          .then(data => resolve(data))
          .catch(error => {
            if (attempt < retries - 1) {
              attempt++;
              setTimeout(tryFetch, delayMs);
            } else {
              reject(error);
            }
          });
      }
      tryFetch();
    });
  }

  // отримання поточного часу і часового поясу
  function getCurrentTime(lat, lon) {
    const formatTime = (date, timezone) => date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: timezone
    });

    const apiKey = '1AKVDXKKF55B'; // тут так само ключик треба поставити свій, бо може не працювати
    const url = `http://api.timezonedb.com/v2.1/get-time-zone?key=${apiKey}&format=json&by=position&lat=${lat}&lng=${lon}`;
    return fetchWithRetry(url, { headers: { 'User-Agent': 'PaintingSunsetApp/1.0' } })
      .then(data => {
        if (!data.status || data.status !== 'OK' || !data.timestamp || !data.zoneName) {
          throw new Error('Дані про час або часовий пояс недоступні');
        }
        console.log('TimeZoneDB response:', data);
        const date = new Date(data.timestamp * 1000);
        const time = formatTime(date, data.zoneName);
        const isDst = data.dst === 1;
        const dstOffsetHours = isDst ? 1 : 0;
        return {
          currentTime: time,
          timezone: data.zoneName,
          dst_offset: dstOffsetHours,
          is_dst: isDst
        };
      })
      .catch(error => {
        console.error('TimeZoneDB помилка:', error);
        const url = `https://api.sunrisesunset.io/json?lat=${lat}&lng=${lon}&date=today`;
        return fetchWithRetry(url, { headers: { 'User-Agent': 'PaintingSunsetApp/1.0' } })
          .then(data => {
            if (data.status !== 'OK' || !data.results.timezone) {
              throw new Error('Помилка в даних Sunrise-Sunset API');
            }
            console.log('Sunrise-Sunset response:', data);
            const timezone = data.results.timezone || 'UTC';
            const date = new Date();
            const time = formatTime(date, timezone);
            const isDst = timezone.includes('America') && new Date().getMonth() === 3;
            const dstOffsetHours = isDst ? 1 : 0;
            return {
              currentTime: time,
              timezone: timezone,
              dst_offset: dstOffsetHours,
              is_dst: isDst
            };
          })
          .catch(fallbackError => {
            console.error('Sunrise-Sunset помилка:', fallbackError);
            return {
              currentTime: 'Помилка: не вдалося отримати час',
              timezone: 'Недоступно',
              dst_offset: 0,
              is_dst: false
            };
          });
      });
  }

  // отримання часу сходу/заходу та тривалості дня
  function getSunriseSunset(lat, lon, timezone) {
    const url = `https://api.sunrisesunset.io/json?lat=${lat}&lng=${lon}&date=today${timezone && timezone !== 'UTC' ? `&tzid=${encodeURIComponent(timezone)}` : ''}`;
    return fetchWithRetry(url, { headers: { 'User-Agent': 'PaintingSunsetApp/1.0' } })
      .then(data => {
        if (data.status !== 'OK') {
          throw new Error('Помилка в даних Sunrise-Sunset API');
        }
        return {
          sunrise: data.results.sunrise,
          sunset: data.results.sunset,
          day_length: data.results.day_length
        };
      })
      .catch(error => {
        console.error('Sunrise-Sunset API помилка:', error);
        return {
          sunrise: 'Недоступно',
          sunset: 'Недоступно',
          day_length: 'Недоступно'
        };
      });
  }

  // затримка для запобігання перевищення лімітів API
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // основна функція для обробки запиту
  function findPainting() {
    const year = document.getElementById('yearInput').value;
    const output = document.getElementById('result');
    const image = document.getElementById('paintingImage');
    output.textContent = 'Шукаємо картину...\n';
    image.style.display = 'none';
    image.src = '';

    if (!year || isNaN(year) || year < 1000 || year > 2025) {
      output.textContent = 'Помилка: Введіть коректний рік (1000-2025)';
      return;
    }

    getPaintingByYear(year)
      .then(paintings => {
        let attempts = 0;
        const maxAttempts = paintings.length > 10 ? 10 : paintings.length;
        function tryFindPainting() {
          if (attempts >= maxAttempts) {
            throw new Error('Не вдалося знайти картину з відомим автором і містом народження');
          }
          const randomIndex = Math.floor(Math.random() * paintings.length);
          const painting = paintings[randomIndex];
          attempts++;
          if (!painting.people || painting.people.length === 0) {
            return tryFindPainting();
          }
          const artistId = painting.people[0].personid;
          return getArtistInfo(artistId)
            .then(artist => {
              const birthplace = artist.displayname && artist.birthplace ? artist.birthplace : 'Невідомо';
              if (!artist.displayname || birthplace === 'Невідомо') {
                return tryFindPainting();
              }
              output.textContent += `Картина: ${painting.title || 'Без назви'}\n`;
              if (painting.primaryimageurl) {
                image.src = painting.primaryimageurl;
                image.style.display = 'block';
              } else {
                output.textContent += 'Зображення картини недоступне\n';
              }
              output.textContent += `Художник: ${artist.displayname}\n`;
              output.textContent += `Місто народження: ${birthplace}\n`;
              return { painting, artist, birthplace };
            });
        }
        return tryFindPainting();
      })
      .then(({ painting, artist, birthplace }) => {
        return getCityCoordinates(birthplace)
          .then(city => {
            output.textContent += `Координати міста: (${city.lat}, ${city.lon})\n`;
            output.textContent += `Повна назва: ${city.display_name}\n`;
            return city;
          });
      })
      .then(city => {
        return delay(1000).then(() => city);
      })
      .then(city => {
        return getCurrentTime(city.lat, city.lon)
          .then(timeData => {
            output.textContent += `Поточний час: ${timeData.currentTime} (${timeData.timezone})\n`;
            return { city, timeData };
          });
      })
      .then(({ city, timeData }) => {
        return getSunriseSunset(city.lat, city.lon, timeData.timezone)
          .then(sunData => {
            output.textContent += `Схід: ${sunData.sunrise}\n`;
            output.textContent += `Захід: ${sunData.sunset}\n`;
            output.textContent += `Тривалість дня: ${sunData.day_length}\n`;
            return city;
          });
      })
      .then(city => {
        return findNearestATB(city.lat, city.lon)
          .then(atbInfo => {
            output.textContent += `${atbInfo}\n`;
            output.textContent += 'Завдання виконано!';
          });
      })
      .catch(error => {
        console.error('Помилка:', error);
        output.textContent += `Помилка: ${error.message || 'Не вдалося виконати запит. Спробуйте знову.'}`;
      });
  }

  // обробник натискання Enter у полі введення
  document.getElementById('yearInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
      findPainting();
    }
  });
