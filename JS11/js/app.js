// Проект JS11: логіка витягнута з inline-скрипту index.html в окремий файл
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
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }

  let totalSeconds = 0;

  function startCounters() {

    let cookieVisits = getCookie("cookie_visits");
    if (cookieVisits === null) {
      cookieVisits = 1;
    } else {
      cookieVisits = parseInt(cookieVisits) + 1;
    }
    setCookie("cookie_visits", cookieVisits, 30);
    document.getElementById("cookieCount").textContent = cookieVisits;

    let localVisits = localStorage.getItem("local_visits");
    if (localVisits === null) {
      localVisits = 1;
    } else {
      localVisits = parseInt(localVisits) + 1;
    }
    localStorage.setItem("local_visits", localVisits);
    document.getElementById("localCount").textContent = localVisits;

    let savedTime = getCookie("site_time");

    if (savedTime === null) {
      totalSeconds = 0;
    } else {
      totalSeconds = parseInt(savedTime);
    }

    document.getElementById("timeCount").textContent = totalSeconds;

    setInterval(function() {
      totalSeconds++;

      setCookie("site_time", totalSeconds, 30);

      document.getElementById("timeCount").textContent = totalSeconds;
    }, 1000);

  }

  function resetAllCounters() {
    deleteCookie("cookie_visits");
    deleteCookie("site_time");
    localStorage.removeItem("local_visits");
    location.reload();
  }

  window.onload = startCounters;
