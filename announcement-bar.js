/**
 * ANNOUNCEMENT BAR PRO — LiquidShop
 * Message rotation, countdown, dismiss with
 * localStorage memory, and date scheduling.
 */

(function () {
  'use strict';

  document.querySelectorAll('.abp-bar').forEach(initBar);

  function initBar(bar) {
    const sectionId = bar.dataset.sectionId;
    const dismissible = bar.dataset.dismissible === 'true';
    const rotationSpeed = (parseInt(bar.dataset.rotationSpeed, 10) || 5) * 1000;
    const countdownDate = bar.dataset.countdown;
    const scheduleStart = bar.dataset.scheduleStart;
    const scheduleEnd = bar.dataset.scheduleEnd;
    const storageKey = `abp_dismissed_${sectionId}`;

    // ---- Schedule Check ----
    const now = new Date();
    if (scheduleStart) {
      const start = new Date(scheduleStart);
      if (now < start) { bar.classList.add('abp-hidden'); return; }
    }
    if (scheduleEnd) {
      const end = new Date(scheduleEnd + 'T23:59:59');
      if (now > end) { bar.classList.add('abp-hidden'); return; }
    }

    // ---- Dismissed Check ----
    if (dismissible && localStorage.getItem(storageKey)) {
      bar.classList.add('abp-hidden');
      return;
    }

    // ---- Dismiss Button ----
    const dismissBtn = bar.querySelector('.abp-dismiss');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        bar.classList.add('abp-hidden');
        localStorage.setItem(storageKey, Date.now());
      });
    }

    // ---- Message Rotation ----
    const messages = bar.querySelectorAll('.abp-message');
    if (messages.length > 1) {
      let currentIndex = 0;
      setInterval(() => {
        const current = messages[currentIndex];
        current.classList.remove('abp-active');
        current.classList.add('abp-exit');

        currentIndex = (currentIndex + 1) % messages.length;
        const next = messages[currentIndex];
        next.classList.remove('abp-exit');
        next.classList.add('abp-active');

        // Clean exit class after transition
        setTimeout(() => {
          current.classList.remove('abp-exit');
        }, 600);
      }, rotationSpeed);
    }

    // ---- Countdown Timer ----
    if (countdownDate) {
      const target = new Date(countdownDate).getTime();
      const cdEl = bar.querySelector(`#abp-countdown-${sectionId}`);
      if (!cdEl) return;

      const days = cdEl.querySelector('[data-cd="days"]');
      const hours = cdEl.querySelector('[data-cd="hours"]');
      const minutes = cdEl.querySelector('[data-cd="minutes"]');
      const seconds = cdEl.querySelector('[data-cd="seconds"]');

      function updateCountdown() {
        const diff = target - Date.now();
        if (diff <= 0) {
          cdEl.style.display = 'none';
          return;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        if (days) days.textContent = String(d).padStart(2, '0');
        if (hours) hours.textContent = String(h).padStart(2, '0');
        if (minutes) minutes.textContent = String(m).padStart(2, '0');
        if (seconds) seconds.textContent = String(s).padStart(2, '0');
      }

      updateCountdown();
      setInterval(updateCountdown, 1000);
    }
  }
})();
