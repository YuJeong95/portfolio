"use strict";
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#gnb");
const mobile = window.matchMedia("(max-width: 640px)");
function closeMenu(restore = false) {
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "메뉴 열기");
  menu.textContent = "MENU";
  nav.hidden = mobile.matches;
  if (restore && mobile.matches) menu.focus();
}
function syncMenu() {
  menu.hidden = !mobile.matches;
  closeMenu();
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
  menu.setAttribute("aria-label", open ? "메뉴 열기" : "메뉴 닫기");
  menu.textContent = open ? "MENU" : "X";
  nav.hidden = open;
});
nav.addEventListener("click", (e) => {
  if (mobile.matches && e.target.closest("a")) {
    const target = document.querySelector(e.target.getAttribute("href"));
    closeMenu();
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") closeMenu(true);
});
mobile.addEventListener("change", syncMenu);
syncMenu();
document.querySelector("#year").textContent = new Date().getFullYear();
const topLink = document.querySelector(".top");
function updateTop() {
  topLink.hidden = window.scrollY < 300;
}
window.addEventListener("scroll", updateTop, { passive: true });
updateTop();

/* ========================================
   Project Modal
======================================== */
document.querySelectorAll("[data-modal-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.getElementById(button.dataset.modalTarget);

    if (!modal || modal.open) return;

    modal.showModal();
  });
});

document.querySelectorAll(".project-modal").forEach((modal) => {
  const closeButton = modal.querySelector(".modal-close");

  // 닫기 버튼
  closeButton?.addEventListener("click", () => {
    modal.close();
  });

  // 팝업 외부 클릭 시 닫기
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;

    const rect = modal.getBoundingClientRect();

    const isOutside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;

    if (isOutside) {
      modal.close();
    }
  });
});
