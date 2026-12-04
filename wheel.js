"use strict";

// The same segment calculation drives the pointer label and the final landing.
function spinDishWheel(winner, catalog, signal) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
  const canvas = document.getElementById("wheelCanvas");
  const context = canvas.getContext("2d");
  if (!context || signal.aborted) return Promise.resolve();

  const remaining = catalog.filter(dish => dish !== winner);
  const slots = [];
  while (slots.length < 5 && remaining.length) {
    slots.push(remaining.splice(Math.floor(Math.random() * remaining.length), 1)[0]);
  }
  const landing = Math.floor(Math.random() * (slots.length + 1));
  slots.splice(landing, 0, winner);

  const pictures = slots.map(dish => {
    const image = new Image();
    image.src = "/images/" + dish.id + ".jpg";
    return image;
  });
  const colors = ["#ab442f", "#fad886", "#83ac94", "#eba7a7", "#a3a1c4", "#edb481"];
  const fullTurn = Math.PI * 2;
  const arc = fullTurn / slots.length;
  const endAngle = 4 * fullTurn - landing * arc;
  const dishLabel = document.getElementById("wheelDish");
  let lastSlot = -1;

  function paint(angle) {
    context.setTransform(canvas.width / 320, 0, 0, canvas.height / 320, canvas.width / 2, canvas.height / 2);
    context.clearRect(-160, -160, 320, 320);
    for (let index = 0; index < slots.length; index++) {
      const middle = angle + index * arc - Math.PI / 2;
      context.beginPath();
      context.moveTo(0, 0);
      context.arc(0, 0, 153, middle - arc / 2, middle + arc / 2);
      context.closePath();
      context.fillStyle = colors[index];
      context.fill();
      context.strokeStyle = "#fff6db";
      context.lineWidth = 2;
      context.stroke();
      const x = 99 * Math.cos(middle);
      const y = 99 * Math.sin(middle);
      context.save();
      context.beginPath();
      context.arc(x, y, 35, 0, fullTurn);
      context.fillStyle = "#fff6dd";
      context.fill();
      context.clip();
      if (pictures[index].naturalWidth) context.drawImage(pictures[index], x - 35, y - 35, 70, 70);
      context.restore();
      context.strokeStyle = "#fff6db";
      context.lineWidth = 4;
      context.stroke();
    }
    const current = (slots.length - Math.round(angle / arc) % slots.length) % slots.length;
    if (lastSlot !== current) {
      dishLabel.textContent = t(slots[current].name);
      lastSlot = current;
    }
  }

  return new Promise(resolve => {
    let frame;
    let hold;
    function finish() {
      cancelAnimationFrame(frame);
      clearTimeout(hold);
      signal.removeEventListener("abort", finish);
      resolve();
    }
    signal.addEventListener("abort", finish, { once: true });
    const started = performance.now();
    function tick(now) {
      const progress = Math.min((now - started) / 2650, 1);
      paint(endAngle * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else hold = setTimeout(finish, 650);
    }
    tick(started);
  });
}
