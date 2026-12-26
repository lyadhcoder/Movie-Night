   document.addEventListener("DOMContentLoaded", function () {
    const grids = document.querySelectorAll('.lazy-grid');

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible'); 
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15 
    });

    grids.forEach(grid => {
      observer.observe(grid);
    });
  });
