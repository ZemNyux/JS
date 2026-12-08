// Проект JS29: логіка витягнута з inline-скрипту index.html в окремий файл
  let catHistory = [];
  let currentIndex = -1;

  const catImgTag = document.getElementById('cat-image');
  const prevBtn = document.getElementById('prevBtn');

  function fetchRandomCatImage() {

    fetch('https://api.thecatapi.com/v1/images/search')
      .then(response => {
        if (!response.ok)
          throw new Error('Помилка сервера The Cat API');
        return response.json();
      })
      .then(data => {
        const catUrl = data[0].url;

        catHistory.push(catUrl);
        currentIndex = catHistory.length - 1;

        displayImage();
      })
      .catch(error => {
        console.error('Сталася помилка при отриманні котика:', error);
      });
  }

  function displayImage() {
    catImgTag.src = catHistory[currentIndex];

    if (currentIndex <= 0) {
      prevBtn.disabled = true;
    } else {
      prevBtn.disabled = false;
    }
  }

  function showNext() {
    if (currentIndex < catHistory.length - 1) {
      currentIndex++;
      displayImage();
    } else {
      fetchRandomCatImage();
    }
  }

  function showPrevious() {
    if (currentIndex > 0) {
      currentIndex--;
      displayImage();
    }
  }

  fetchRandomCatImage();
