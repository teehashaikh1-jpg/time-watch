function updateClock() {
  const now = new Date();

  const sec = now.getSeconds() * 6; 
  const min = now.getMinutes() * 6 + sec / 60;
  const hr = (now.getHours() % 12) * 30 + min / 12;

  document.getElementById("hour").style.transform = `translateX(-50%) rotate(${hr}deg)`;
  document.getElementById("minute").style.transform = `translateX(-50%) rotate(${min}deg)`;
  document.getElementById("second").style.transform = `translateX(-50%) rotate(${sec}deg)`;
}

setInterval(updateClock, 1000);
updateClock();

