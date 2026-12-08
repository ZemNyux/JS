// Проект JS17: логіка витягнута з inline-скрипту index.html в окремий файл

  function prepareIngredient(ingredient, time) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.2) {
          resolve(`Страва ${ingredient} готова!`);
        } else {
          reject(`Не вдалося приготувати ${ingredient}!`);
        }
      }, time);
    });
  }

  function startSpaceMeal() {
    document.getElementById('spaceMeal').textContent = 'Починаємо готувати космічний обід...\n';
    prepareIngredient('Лазерна лазанья з протонним соусом', 2000)
      .then((result) => {
        document.getElementById('spaceMeal').textContent += result + '\n';
        return prepareIngredient('Галактичний ролл парадокса часу', 1500);
      })
      .then((result) => {
        document.getElementById('spaceMeal').textContent += result + '\n';
        return prepareIngredient('Венеріанський салат', 1000);
      })
      .then((result) => {
        document.getElementById('spaceMeal').textContent += result + '\nОбід готовий!';
      })
      .catch((error) => {
        document.getElementById('spaceMeal').textContent += `Помилка: ${error}`;
      });
  }

  // promise.all: зв’язок із кількома планетами
  function contactPlanet(planet, time, successChance) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < successChance) {
          resolve(`Зв’язок з ${planet} встановлено!`);
        } else {
          reject(`Зв’язок з ${planet} не вдався.`);
        }
      }, time);
    });
  }

  function contactAllPlanets() {
    document.getElementById('allPlanets').textContent = 'Надсилаємо сигнали на планети...\n';
    Promise.all([
      contactPlanet('Марсом', 2000, 0.8),
      contactPlanet('Венерою', 1500, 0.7),
      contactPlanet('Юпітером', 3000, 0.6)
    ])
      .then((results) => {
        results.forEach((result) => {
          document.getElementById('allPlanets').textContent += result + '\n';
        });
        document.getElementById('allPlanets').textContent += 'Усі планети відповіли!';
      })
      .catch((error) => {
        document.getElementById('allPlanets').textContent += `Помилка: ${error}`;
      });
  }

  function racePlanets() {
    document.getElementById('racePlanets').textContent = 'Запускаємо перегони сигналів...\n';
    Promise.race([
      contactPlanet('Марсом', 2000, 0.8),
      contactPlanet('Венерою', 1000, 0.7),
      contactPlanet('Юпітером', 3000, 0.6)
    ])
      .then((result) => {
        document.getElementById('racePlanets').textContent += `Перший сигнал: ${result}`;
      })
      .catch((error) => {
        document.getElementById('racePlanets').textContent += `Помилка: ${error}`;
      });
  }

  function settleAllPlanets() {
    document.getElementById('settledPlanets').textContent = 'Перевіряємо всі сигнали...\n';
    Promise.allSettled([
      contactPlanet('Марсом', 2000, 0.8),
      contactPlanet('Венерою', 1500, 0.7),
      contactPlanet('Юпітером', 3000, 0.6)
    ])
      .then((results) => {
        results.forEach((result, index) => {
          if (result.status === 'fulfilled') {
            document.getElementById('settledPlanets').textContent += `Планета ${index + 1}: ${result.value}\n`;
          } else {
            document.getElementById('settledPlanets').textContent += `Планета ${index + 1}: ${result.reason}\n`;
          }
        });
        document.getElementById('settledPlanets').textContent += 'Перевірку завершено!';
      });
  }

  function contactAnyPlanet() {
    document.getElementById('anyPlanet').textContent = 'Шукаємо перший успішний сигнал...\n';
    Promise.any([
      contactPlanet('Марсом', 2000, 0.8),
      contactPlanet('Венерою', 1500, 0.7),
      contactPlanet('Юпітером', 3000, 0.6)
    ])
      .then((result) => {
        document.getElementById('anyPlanet').textContent += `Успіх: ${result}`;
      })
      .catch((error) => {
        document.getElementById('anyPlanet').textContent += `Помилка: ${error}`;
      });
  }
