// Проект JS1: перший скрипт — сітка квадратів із випадковими кольорами
  let body = document.getElementById("body");
  body.addEventListener("keydown", move);

  let square = document.getElementById('square');
  square.style.position = 'absolute';
  let x = 50; // початкова позиція квадратика зліва
  let y = 50; // початкова позиція квадратика зверху

  function move(event) {
    // alert(event.keyCode);
    if (event.keyCode === 37) {
      // alert("left");
      x -= 10;
      square.style.left = x + "px";
    } else if (event.keyCode === 39) {
      // alert("right");
      x += 10;
      square.style.left = x + "px";
    } else if (event.keyCode === 38) {
      // alert("up");
      y -= 10;
      square.style.top = y + "px";
    } else if (event.keyCode === 40) {
      // alert("down");
      y += 10;
      square.style.top = y + "px";
    }
  }
