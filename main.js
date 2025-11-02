const welcome = document.getElementById('welcome');
const nextBtn = document.getElementById('nextBtn');
const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');
const wallBtn = document.getElementById('wallBtn');
const musikBtn = document.getElementById('musikBtn');
const musicPlayer = document.getElementById('musicPlayer');
const getarBtn = document.getElementById('getarBtn');
const senterBtn = document.getElementById('senterBtn');

let flashlightOn = false;

// Animasi awal
setTimeout(() => {
  welcome.style.display = 'none';
  nextBtn.style.display = 'block';
}, 2500);

// Saat klik NEXT
nextBtn.onclick = () => {
  nextBtn.style.display = 'none';
  menuToggle.style.display = 'block';
  document.body.style.background = '#111';
  alert("Selamat datang di control page!");
};

// Toggle menu
menuToggle.onclick = () => {
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
};

// Tombol fungsional lokal (simulasi)
wallBtn.onclick = () => {
  document.body.style.backgroundImage = "url('hack.jpg')";
};

musikBtn.onclick = () => {
  musicPlayer.play();
};

getarBtn.onclick = () => {
  if (navigator.vibrate) navigator.vibrate(300);
  else alert("Perangkat tidak mendukung getar.");
};

senterBtn.onclick = () => {
  flashlightOn = !flashlightOn;
  document.body.style.background = flashlightOn ? 'white' : '#111';
};