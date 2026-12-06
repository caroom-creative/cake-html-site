/**
 * 慢烤・甜室 SlowBake Patisserie — 共用 JavaScript
 * 功能：
 * 1. GTM / GA4 dataLayer 事件追蹤：whatsapp_click
 * 2. 手機版導航選單開關
 * 3. 產品頁分類篩選
 * 4. 常見問題 FAQ 摺疊展開
 */

(function () {
  "use strict";

  // 確保 dataLayer 已經初始化（配合 Google Tag Manager 使用）
  window.dataLayer = window.dataLayer || [];

  // 1. WhatsApp 點擊追蹤：推送 whatsapp_click 事件到 dataLayer 供 GA4 接收
  function initWhatsAppTracking() {
    var waLinks = document.querySelectorAll('a[href*="wa.me"], .js-whatsapp-link');

    waLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        var locationTag = link.getAttribute("data-location") || "unknown";
        var cakeName = link.getAttribute("data-cake") || "一般查詢";

        window.dataLayer.push({
          event: "whatsapp_click",
          button_location: locationTag,
          cake_name: cakeName,
          page_path: window.location.pathname,
          link_url: link.getAttribute("href")
        });
      });
    });
  }

  // 2. 手機版漢堡選單
  function initMobileNav() {
    var toggleBtn = document.querySelector(".nav-toggle");
    var navLinks = document.querySelector(".nav-links");

    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. 產品頁分類篩選
  function initProductFilter() {
    var filterButtons = document.querySelectorAll(".filter-btn");
    var productCards = document.querySelectorAll(".cake-card[data-category]");

    if (!filterButtons.length || !productCards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        productCards.forEach(function (card) {
          var categories = (card.getAttribute("data-category") || "").split(" ");
          if (selected === "all" || categories.indexOf(selected) !== -1) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 4. 自我介紹頁 FAQ 摺疊
  function initFaqAccordion() {
    var questions = document.querySelectorAll(".faq-question");
    if (!questions.length) return;

    questions.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        if (!item) return;

        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppTracking();
    initMobileNav();
    initProductFilter();
    initFaqAccordion();
  });
})();
