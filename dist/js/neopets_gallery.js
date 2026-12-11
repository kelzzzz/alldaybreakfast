const neopets = {
  twinprimes: 'https://pets.neopets.com/cpn/twinprimes/1/4.png',
  sunny_escape: 'https://pets.neopets.com/cpn/sunny_escape/1/4.png',
  sunflowertangle: 'https://pets.neopets.com/cpn/sunflowertangle/1/4.png',
  atropan: 'https://pets.neopets.com/cpn/atropan/1/4.png',
  cuitero: 'https://pets.neopets.com/cpn/cuitero/1/4.png',
  medievaltorture: 'https://pets.neopets.com/cpn/medievaltorture/1/4.png',
  myelomatosis: 'https://pets.neopets.com/cpn/myelomatosis/1/4.png'
};
const neopetNames = Object.keys(neopets);

const image = document.getElementById('neopets-image');
const imageLink = document.getElementById('neopets-image-link');
const name = document.getElementById('neopets-name');
const previousButton = document.getElementById('neopets-previous');
const nextButton = document.getElementById('neopets-next');
let currentIndex = 0;

function showImage(index) {
  currentIndex = (index + neopetNames.length) % neopetNames.length;
  const neopetName = neopetNames[currentIndex];
  image.src = neopets[neopetName];
  imageLink.href = neopets[neopetName];
  image.alt = `${neopetName} Neopets image`;
  name.textContent = neopetName;
}

previousButton.addEventListener('click', () => showImage(currentIndex - 1));
nextButton.addEventListener('click', () => showImage(currentIndex + 1));

showImage(0);