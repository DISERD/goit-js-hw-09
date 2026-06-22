//1
const images = document.querySelectorAll('.image');

const modal = document.createElement('div');
modal.classList.add('full-image-container');

const modalImg = document.createElement('img');
modalImg.classList.add('full-image');

modal.appendChild(modalImg);
document.body.appendChild(modal);

let currentIndex = 0;

for (let i = 0; i < images.length; i++) {
  images[i].addEventListener('click', function() {
    currentIndex = i;
    modalImg.src = images[i].src;
    modal.style.display = 'block';
  });
}

modal.addEventListener('click', function() {
  modal.style.display = 'none';
});

window.addEventListener('keydown', function(event) {
  if (modal.style.display !== 'block') {
    return;
  }

  switch (event.code) {
    case 'Escape':
      modal.style.display = 'none';
      break;

    case 'ArrowRight':
      currentIndex = currentIndex + 1;
      
      if (currentIndex >= images.length) {
        currentIndex = 0;
      }
      
      modalImg.src = images[currentIndex].src;
      break;

    case 'ArrowLeft':
      currentIndex = currentIndex - 1;
      
      if (currentIndex < 0) {
        currentIndex = images.length - 1;
      }
      
      modalImg.src = images[currentIndex].src;
      break;
  }
});

//2
const input = document.querySelector('#controls input');
const btnCreate = document.querySelector('button[data-action="render"]');
const btnDestroy = document.querySelector('button[data-action="destroy"]');
const boxesContainer = document.querySelector('#boxes');

function getRandomRgbColor() {
  const r = Math.round(Math.random() * 255);
  const g = Math.round(Math.random() * 255);
  const b = Math.round(Math.random() * 255);
  
  return `rgb(${r}, ${g}, ${b})`;
}

function createBoxes(amount) {
  let size = 30;
  
  for (let i = 0; i < amount; i++) {
    const div = document.createElement('div');
    
    div.style.width = size + 'px';
    div.style.height = size + 'px';
    div.style.backgroundColor = getRandomRgbColor();
    
    boxesContainer.appendChild(div);
    
    size = size + 10;
  }
}

function destroyBoxes() {
  boxesContainer.innerHTML = '';
}

btnCreate.addEventListener('click', function() {
  const amount = Number(input.value);
  createBoxes(amount);
});

btnDestroy.addEventListener('click', function() {
  destroyBoxes();
});