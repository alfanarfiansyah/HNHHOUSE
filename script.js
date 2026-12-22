
/* =====================================
   HNH HOUSE MAKASSAR
   JAVASCRIPT INTERACTION
===================================== */

// =====================================
// 1. WHATSAPP
// =====================================

// GANTI dengan nomor WhatsApp admin.
// Gunakan format 62, tanpa tanda +.

const WHATSAPP_NUMBER = "6285382920804";

const WHATSAPP_MESSAGE =
  "Halo HNH House, saya ingin bertanya tentang ketersediaan kamar dan jadwal melihat unit.";

document.querySelectorAll(".wa-link").forEach(link => {

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";

});


// =====================================
// 2. TAHUN FOOTER OTOMATIS
// =====================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// =====================================
// 3. MOBILE MENU
// =====================================

const menuToggle =
  document.querySelector(".menu-toggle");

const navMenu =
  document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {

  const isOpen =
    navMenu.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.textContent =
    isOpen ? "×" : "☰";

});

navMenu.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navMenu.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.textContent = "☰";

  });

});


// =====================================
// 4. TESTIMONI SLIDER OTOMATIS
// =====================================

const track =
  document.querySelector(".testimonial-track");

const cards =
  [...document.querySelectorAll(".testimonial-card")];

const dotsContainer =
  document.querySelector(".slider-dots");

let currentSlide = 0;

let autoSlide;


// Membuat titik navigasi otomatis.

cards.forEach((card, index) => {

  const dot =
    document.createElement("button");

  dot.type = "button";

  dot.setAttribute(
    "aria-label",
    `Lihat testimoni ${index + 1}`
  );

  dot.addEventListener("click", () => {

    goToSlide(index);
    startAutoSlide();

  });

  dotsContainer.appendChild(dot);

});

const dots =
  [...dotsContainer.querySelectorAll("button")];


// Menentukan jumlah card yang tampil.

function visibleCards() {

  return window.innerWidth <= 900 ? 1 : 2;

}


// Menggerakkan slider.

function goToSlide(index) {

  const maxIndex = Math.max(
    0,
    cards.length - visibleCards()
  );

  currentSlide =
    (index + maxIndex + 1) % (maxIndex + 1);

  const gap = 14;

  const cardWidth =
    cards[0].getBoundingClientRect().width + gap;

  track.style.transform =
    `translateX(-${currentSlide * cardWidth}px)`;

  dots.forEach((dot, i) => {

    dot.classList.toggle(
      "active",
      i === currentSlide
    );

  });

}


// Menjalankan slider otomatis setiap 4,5 detik.

function startAutoSlide() {

  clearInterval(autoSlide);

  autoSlide = setInterval(() => {

    goToSlide(currentSlide + 1);

  }, 4500);

}


// Tombol sebelumnya.

document
  .querySelector(".slider-prev")
  .addEventListener("click", () => {

    goToSlide(currentSlide - 1);
    startAutoSlide();

  });


// Tombol berikutnya.

document
  .querySelector(".slider-next")
  .addEventListener("click", () => {

    goToSlide(currentSlide + 1);
    startAutoSlide();

  });


// Berhenti sementara saat mouse berada di atas slider.

const testimonialWindow =
  document.querySelector(".testimonial-window");

testimonialWindow.addEventListener(
  "mouseenter",
  () => clearInterval(autoSlide)
);

testimonialWindow.addEventListener(
  "mouseleave",
  startAutoSlide
);


// Menyesuaikan slider ketika layar berubah.

window.addEventListener("resize", () => {

  goToSlide(currentSlide);

});

goToSlide(0);

startAutoSlide();


// =====================================
// 5. LIGHTBOX GALERI
// =====================================

const lightbox =
  document.querySelector(".lightbox");

const lightboxImage =
  lightbox.querySelector("img");


// Klik foto untuk memperbesar.

document.querySelectorAll(".gallery-item")
  .forEach(item => {

    item.addEventListener("click", event => {

      event.preventDefault();

      lightboxImage.src = item.href;

      lightboxImage.alt =
        item.querySelector("img").alt;

      lightbox.classList.add("open");

      lightbox.setAttribute(
        "aria-hidden",
        "false"
      );

    });

  });


// Menutup lightbox.

function closeLightbox() {

  lightbox.classList.remove("open");

  lightbox.setAttribute(
    "aria-hidden",
    "true"
  );

  lightboxImage.src = "";

}


// Tombol close.

lightbox
  .querySelector(".lightbox-close")
  .addEventListener("click", closeLightbox);


// Klik background untuk menutup.

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {

    closeLightbox();

  }

});


// Tekan ESC untuk menutup.

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeLightbox();

  }

});
