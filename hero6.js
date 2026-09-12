/**
 * Hero 6: Red X Visors (Bionic Sci-Fi Edition)
 * Interactive Engine: Modals, Parallax Tilt, Drawer Navigation & Language Switcher
 */

(function () {
  'use strict';

  // DOM Elements
  const btnLangToggle = document.getElementById('btnLangToggle');
  const langTag = document.getElementById('langTag');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const menuDrawer = document.getElementById('menuDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const bionicCard = document.getElementById('bionicCard');
  const frameContainer = document.getElementById('frameContainer');
  const bionicPortraitImg = document.getElementById('bionicPortraitImg');

  let isArabic = false;

  // --- Modal Management ---
  function openModal(modalId) {
    const dialog = document.getElementById(`modal-${modalId}`);
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  }

  function closeModal(dialog) {
    if (dialog && typeof dialog.close === 'function') {
      dialog.close();
    }
  }

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-modal');
      openModal(modalId);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const dialog = btn.closest('dialog');
      closeModal(dialog);
    });
  });

  document.querySelectorAll('dialog.bionic-modal').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        closeModal(dialog);
      }
    });
  });

  // --- Drawer Navigation ---
  function openDrawer() {
    if (menuDrawer) menuDrawer.classList.add('open');
  }

  function closeDrawer() {
    if (menuDrawer) menuDrawer.classList.remove('open');
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  // --- Language Toggle (EN / AR) ---
  function toggleLanguage() {
    isArabic = !isArabic;
    document.body.classList.toggle('lang-ar', isArabic);
    document.body.classList.toggle('lang-en', !isArabic);
    document.documentElement.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', isArabic ? 'ar' : 'en');

    if (langTag) langTag.textContent = isArabic ? 'EN' : 'AR';

    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      el.textContent = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
  }

  if (btnLangToggle) {
    btnLangToggle.addEventListener('click', toggleLanguage);
  }

  // --- 3D Parallax Mouse Tracking on Card ---
  if (bionicCard && frameContainer) {
    bionicCard.addEventListener('mousemove', (e) => {
      const rect = bionicCard.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to +0.5
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;

      frameContainer.style.transform = `perspective(1000px) rotateY(${xNorm * 8}deg) rotateX(${-yNorm * 8}deg) translateZ(10px)`;
      
      if (bionicPortraitImg) {
        bionicPortraitImg.style.transform = `scale(1.04) translate(${xNorm * -10}px, ${yNorm * -8}px)`;
      }
    });

    bionicCard.addEventListener('mouseleave', () => {
      frameContainer.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
      if (bionicPortraitImg) {
        bionicPortraitImg.style.transform = 'scale(1) translate(0px, 0px)';
      }
    });
  }

})();
