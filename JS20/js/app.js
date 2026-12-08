// Проект JS20: логіка витягнута з inline-скрипту index.html в окремий файл
  function getNewDog() {
    const dogImgTag = document.getElementById('dogImage');

    fetch('https://dog.ceo/api/breeds/image/random')
      .then(response => response.json())
      .then(data => {
        dogImgTag.src = data.message;
      })
      .catch(error => {
        console.error('помилка при завантаженні песика:', error);
        alert('не вдалося завантажити фотку');
      });
  }
  getNewDog();
