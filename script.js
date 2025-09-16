// ==== 1. Scroll Reveal Animation ====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}
window.addEventListener('scroll', revealOnScroll);

// ==== 2. Typing Effect ====
function typeEffect(element, speed) {
  const text = element.innerHTML;
  element.innerHTML = "";
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// jalankan typing di element dengan id "typing-text"
document.addEventListener("DOMContentLoaded", () => {
  const typingEl = document.getElementById("typing-text");
  if (typingEl) typeEffect(typingEl, 80);
});

document.addEventListener("scroll", function() {
  const boxes = document.querySelectorAll(".animate-on-scroll");
  
  boxes.forEach(box => {
    const boxPosition = box.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3; // Mulai animasi saat 70% masuk viewport

    if (boxPosition < screenPosition) {
      box.classList.add("animate");
    }
  });
});

// Jalankan sekali saat halaman dimuat untuk elemen yang sudah terlihat
window.addEventListener("load", function() {
  const boxes = document.querySelectorAll(".animate-on-scroll");
  boxes.forEach(box => {
    const boxPosition = box.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    if (boxPosition < screenPosition) {
      box.classList.add("animate");
    }
  });
});

document.addEventListener("scroll", function() {
  const boxes = document.querySelectorAll(".animate-on-scroll");
  const counter = document.querySelector(".counter");
  
  boxes.forEach(box => {
    const boxPosition = box.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (boxPosition < screenPosition) {
      box.classList.add("animate");
    }
  });

  // Animasi counter
  if (counter) {
    const counterPosition = counter.getBoundingClientRect().top;
    if (counterPosition < screenPosition && !counter.classList.contains("counted")) {
      let count = 0;
      const target = 15;
      const duration = 2000; // Durasi animasi dalam milidetik (2 detik)
      const increment = target / (duration / 100); // Kecepatan increment

      const counterInterval = setInterval(() => {
        count += increment;
        if (count >= target) {
          count = target;
          clearInterval(counterInterval);
          counter.classList.add("counted"); // Tandai sebagai sudah dianimasikan
        }
        counter.textContent = Math.floor(count);
      }, 100);

      counter.classList.add("animate");
    }
  }
});

// Jalankan sekali saat halaman dimuat
document.addEventListener("scroll", function() {
  const boxes = document.querySelectorAll(".animate-on-scroll");
  
  boxes.forEach(box => {
    const boxPosition = box.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3; // Mulai animasi saat 70% masuk viewport

    if (boxPosition < screenPosition) {
      box.classList.add("animate");
    }
  });
});

// Jalankan sekali saat halaman dimuat untuk elemen yang sudah terlihat
window.addEventListener("load", function() {
  const boxes = document.querySelectorAll(".animate-on-scroll");
  boxes.forEach(box => {
    const boxPosition = box.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    if (boxPosition < screenPosition) {
      box.classList.add("animate");
    }
  });
});

// Toggle skill box color on click
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('click', () => {
    const color = card.getAttribute('data-color');
    card.style.backgroundColor = color;
    card.style.color = "#fff";
  });
});

// Animasi fade-in saat scroll
const fadeEls = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

fadeEls.forEach(el => observer.observe(el));