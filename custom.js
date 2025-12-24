
const skillSection = document.querySelector('.skills');
const circles = document.querySelectorAll('.progress-circle');
const counters = document.querySelectorAll('.counter');

let skillAnimated = false;

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !skillAnimated) {
        skillAnimated = true;

        // Animate circles
        circles.forEach((circle, index) => {
          const targetPercent = counters[index].dataset.target;
          const radius = 45;
          const circumference = 2 * Math.PI * radius;
          const offset = circumference - (targetPercent / 100) * circumference;

          circle.style.strokeDashoffset = offset;
        });

        // Animate numbers
        counters.forEach(counter => {
          const target = +counter.dataset.target;
          let current = 0;
          const increment = target / 60;

          const updateCounter = () => {
            if (current < target) {
              current += increment;
              counter.textContent = Math.ceil(current);
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target;
            }
          };

          updateCounter();
        });
      }
    });
  },
  { threshold: 0.5 }
);

skillObserver.observe(skillSection);


/* ===================== FIGURES SECTION ===================== */
let figuresStarted = false;

const figuresSection = document.querySelector('.figures');

const figuresObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !figuresStarted) {
        figuresStarted = true;

        counters.forEach(counter => {
          const target = +counter.dataset.target;
          let current = 0;

          const update = () => {
            if (current < target) {
              current++;
              counter.textContent = current;
              requestAnimationFrame(update);
            } else {
              counter.textContent = target;
            }
          };

          update();
        });
      }
    });
  },
  { threshold: 1.0 }
);

figuresObserver.observe(figuresSection);


/* ===================== PROJECTS SECTION ===================== */
const projectSection = document.querySelector('#projects');
const projectCards = document.querySelectorAll('.project-card');

const projectObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        projectCards.forEach(card => {
          card.classList.add('show');
        });
        projectObserver.unobserve(projectSection); // run only once
      }
    });
  },
  { threshold: 0.3 }
);

projectObserver.observe(projectSection);


const experienceSection = document.querySelector('.experience');

const experienceObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        experienceSection.classList.add('animate');
        experienceObserver.unobserve(experienceSection); // run once
      }
    });
  },
  { threshold: 0.3 }
);

experienceObserver.observe(experienceSection);







