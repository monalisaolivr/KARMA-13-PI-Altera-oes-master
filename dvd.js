// Seleciona todos os DVDs
const dvds = document.querySelectorAll('.dvd');

// Animação inicial dos DVDs (fade in)
dvds.forEach((dvd, index) => {
  setTimeout(() => {
    dvd.style.animationDelay = "0s";
    dvd.style.opacity = "1";
  }, index * 1000);
});

// Clique para abrir modal
dvds.forEach(dvd => {
  dvd.addEventListener("click", () => {
    const modal = document.getElementById("modal");
    const img = document.getElementById("modal-img");
    const title = document.getElementById("modal-title");
    const views = document.getElementById("modal-views");

    // Pega os atributos data-
    img.src = dvd.dataset.img;
    title.innerText = dvd.dataset.musica;
    views.innerText = dvd.dataset.views;

    modal.style.display = "flex"; // abre o modal
  });
});

// Função para fechar o modal
function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

// ---------------- INTERSECTION OBSERVER PARA CDs ----------------
document.addEventListener('DOMContentLoaded', () => {
  const row = document.getElementById('cdRow');
  const cds = Array.from(row.querySelectorAll('.cd'));

  function triggerEnter() {
    cds.forEach((cd, i) => {
      void cd.offsetWidth; // força reflow
      setTimeout(() => cd.classList.add('in'), i * 120);
    });
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerEnter();
          observer.unobserve(entry.target); // só roda uma vez
        }
      });
    }, { threshold: 0.25 });
    obs.observe(row);
  } else {
    // fallback
    setTimeout(triggerEnter, 600);
  }
});

// ---------------- INTERSECTION OBSERVER PARA DVDs ----------------
document.addEventListener('DOMContentLoaded', () => {
  const row = document.getElementById('cdRow');
  const dvdsRow = row.querySelectorAll('.dvd');

  function triggerEnter() {
    dvdsRow.forEach((dvd, i) => {
      setTimeout(() => {
        dvd.classList.add('in');
      }, i * 400); // delay entre cada DVD
    });
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerEnter();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 }); // 30% visível já dispara
    obs.observe(row);
  } else {
    setTimeout(triggerEnter, 600);
  }
});

// ---------------- ANIMAÇÃO FINAL ----------------
setTimeout(() => {
  document.querySelector(".dvds").classList.add("juntos");
}, 2000);
