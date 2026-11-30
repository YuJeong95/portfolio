document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const sidenav = document.querySelector(".sidenav");
  const sidenavCloseBtn = document.querySelector(".sidenav-close");
  const sidenavLinks = document.querySelectorAll(".sidenav a");
  const body = document.body;
  const header = document.querySelector("header");

  const resumeBtn = document.querySelector(".resume-btn");
  const resumePopup = document.querySelector(".resume-popup");
  const resumeCloseBtn = document.querySelector(".resume-popup__close");
  const resumeOverlay = document.querySelector(".resume-popup__overlay");

  // 🍔 햄버거 메뉴 열기
  hamburger.addEventListener("click", () => {
    hamburger.classList.add("active");
    sidenav.classList.add("open");
  });

  // ❌ 사이드 메뉴 닫기
  sidenavCloseBtn.addEventListener("click", () => {
    hamburger.classList.remove("active");
    sidenav.classList.remove("open");
    body.classList.remove("no-scroll");
  });

  // 🔗 사이드 메뉴 내 링크 클릭 시 닫기
  sidenavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      sidenav.classList.remove("open");
      body.classList.remove("no-scroll");
    });
  });

  // ⎋ ESC 키로 사이드 메뉴 닫기
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hamburger.classList.remove("active");
      sidenav.classList.remove("open");
      body.classList.remove("no-scroll");

      // 팝업도 닫기
      resumePopup.classList.remove("active");
      resumePopup.setAttribute("aria-hidden", "true");
    }
  });

  // 📜 스크롤 시 헤더 블러 효과
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // 📄 경력기술서 팝업 열기
  resumeBtn?.addEventListener("click", () => {
    resumePopup.classList.add("active");
    resumePopup.setAttribute("aria-hidden", "false");
    body.classList.add("no-scroll");
  });

  // ❌ 팝업 닫기 (닫기 버튼)
  resumeCloseBtn?.addEventListener("click", () => {
    resumePopup.classList.remove("active");
    resumePopup.setAttribute("aria-hidden", "true");
    body.classList.remove("no-scroll");
  });

  // ✋ 팝업 외부 클릭 시 닫기
  resumeOverlay?.addEventListener("click", () => {
    resumePopup.classList.remove("active");
    resumePopup.setAttribute("aria-hidden", "true");
    body.classList.remove("no-scroll");
  });

  // swiper
  const swiper = new Swiper(".portfolio-swiper", {
    slidesPerView: 1, // 한 번에 하나씩만 보이도록 설정
    spaceBetween: 30,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  // copyright 계산
  const year = new Date().getFullYear();
  document.getElementById("copyright-year").textContent = `Copyright ${year}.`;

  const toTopBtn = document.querySelector(".to-top-btn");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      toTopBtn.style.display = "flex";
    } else {
      toTopBtn.style.display = "none";
    }
  });
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  AOS.init({
    once: true,
    duration: 800,
    offset: 100,
  });
});
