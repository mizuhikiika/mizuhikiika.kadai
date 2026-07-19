const scene1 = document.getElementById('scene1');
const btn = document.getElementById('assessment');
const shark = document.getElementById('movingCharacter');
const bon = document.getElementById('bakuhatu');
const scene2 = document.getElementById('scene2');

btn.addEventListener('click', () => {
  shark.classList.add('run');
});

btn.addEventListener('click', () => {
setTimeout(() => {
  bon.play();
}, 250);
});

btn.addEventListener('click',() => {
setTimeout(() => {
  scene1.classList.add('hidden');
  scene2.classList.remove('hidden');
  scene2.classList.add('fade-in');
}, 3000);
});