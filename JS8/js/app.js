// Проект JS8: логіка витягнута з inline-скрипту index.html в окремий файл
  window.addEventListener('wheel', function(e) {
    if (e.deltaY > 0) {
      console.log("ВНИЗ");
    }
    else if (e.deltaY < 0) {
      console.log("ВВЕРХ");
    }

  });
