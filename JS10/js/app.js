// Проект JS10: логіка витягнута з inline-скрипту index.html в окремий файл
  function setCookie(name, value, days) {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + value + expires + "; path=/; SameSite=Lax";
  }

  function getCookie(name) {
    const nameEQ = name + "=";
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(nameEQ)) {
        return cookie.substring(nameEQ.length);
      }
    }
    return null;
  }

  function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;";
  }

  function updateCounter() {
    let visits = getCookie("visits");

    if (visits === null) {
      visits = 1;
    } else {
      visits = parseInt(visits) + 1;
    }

    setCookie("visits", visits, 30);

    document.getElementById("visitCount").textContent = visits;
  }

  function resetCounter() {
    deleteCookie("visits");

    location.reload();
  }

  window.onload = updateCounter;
