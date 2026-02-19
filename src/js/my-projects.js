import managerFinanceImg from '/img/my-projects/maneger-finance.avif';
import managerFinanceImg2x from '/img/my-projects/maneger-finance-2x.avif';

import vegetablesImg from '/img/my-projects/vegetables.avif';
import vegetablesImg2x from '/img/my-projects/vegetables-2x.avif';

import discoverImg from '/img/my-projects/discover.avif';
import discoverImg2x from '/img/my-projects/discover-2x.avif';

import transformYourImg from '/img/my-projects/transform-your.avif';
import transformYourImg2x from '/img/my-projects/transform-your-2x.avif';

import traditionsUkraineImg from '/img/my-projects/traditions-ukarain.avif';
import traditionsUkraineImg2x from '/img/my-projects/traditions-ukarain-2x.avif';

import getBodyImg from '/img/my-projects/get-body.avif';
import getBodyImg2x from '/img/my-projects/get-body-2x.avif';


import urlSprite from '/img/icons.svg';

const projects = [
  {
    title: 'August Poltava - 3300 UAH',
    image: managerFinanceImg,
    image2x: managerFinanceImg2x,
    techStack: 'Origin: Made in Ukraine.',
    link: 'https://github.com/alex-usenko325/project-Dream4ce',
    alt: 'August Poltava - 3300 UAH',
  },
  {
    title: 'Blouse Gorgany - 3350 UAH',
    image: vegetablesImg,
    image2x: vegetablesImg2x,
    techStack: 'Origin: Made in Ukraine.',
    link: 'https://github.com/alex-usenko325/project-Dream4ce',
    alt: 'Blouse Gorgany - 3350 UAH',
  },
  {
    title: 'Blouse Crimea - 4000 UAH',
    image: discoverImg,
    image2x: discoverImg2x,
    techStack: 'Origin: Made in Ukraine.',
    link: 'https://github.com/alex-usenko325/project-Dream4ce',
    alt: 'Blouse Crimea - 4000 UAH',
  },
  {
    title: 'Shirt Verkhovina - 3100 UAH',
    image: transformYourImg,
    image2x: transformYourImg2x,
    techStack: 'Origin: Made in Ukraine.',
    link: 'https://github.com/alex-usenko325/project-Dream4ce',
    alt: 'Shirt Verkhovina - 3100 UAH',
  },
  {
    title: 'Shirt Yasen - 1700 UAH',
    image: traditionsUkraineImg,
    image2x: traditionsUkraineImg2x,
    techStack: 'Origin: Made in Ukraine.',
    link: 'https://github.com/alex-usenko325/project-Dream4ce',
    alt: 'Shirt Yasen - 1700 UAH',
  },
  {
    title: 'Mountain shirt - 3300 UAH',
    image: getBodyImg,
    image2x: getBodyImg2x,
    techStack: 'Origin: Made in Ukraine.',
    link: 'https://github.com/alex-usenko325/project-Dream4ce',
    alt: 'Mountain shirt - 3300 UAH',
  },
];

let currentIndex = 0;
const projectsPerPage = 3;

function loadProjects() {
  const projectListEl = document.querySelector('.project-list');
  const projectsToLoad = projects.slice(
    currentIndex,
    currentIndex + projectsPerPage
  );

  const projectsItems = projectsToLoad
    .map(({ image, image2x, alt, techStack, title, link, svg }, index) => {
      return `
            <li class="project-item">
                <img  srcset="${image} 1x, ${image2x} 2x" src="${image}"  alt="${alt}" class="project-image">
                <div class="project-content">
                    <p class="project-tech">${techStack}</p>
                    <div class="project-name-btn">
                        <h3 class="project-name">${title}</h3>
                        <div class="centered">
                                <a href="${link}" class="project-link" target="_blank">VISIT
                                 <svg class="project-icon" width="15" height="15">
                                        <use href="${urlSprite}#icon-vector"></use>
                                    </svg>
                                </a>
                                
                        </div>
                    </div>
                </div>
            </li>
            `;
    })
    .join('');

  projectListEl.innerHTML += projectsItems;

  const newlyAddedItems = document.querySelectorAll('.project-item:not(.show)');
  newlyAddedItems.forEach((item, i) => {
    setTimeout(() => {
      item.classList.add('show');
    }, i * 200);  
  });
  
  currentIndex += projectsPerPage;

  if (currentIndex >= projects.length) {
    document.querySelector('.load-more').style.display = 'none';
  }
}

document.querySelector('.load-more').addEventListener('click', loadProjects);
loadProjects();
