/* ===================================================
   IVY'S KITCHEN — MENU JS
   Tab switching · mobile select · stagger animations
   =================================================== */

(function () {
  'use strict';

  const tabList   = document.querySelector('.menu__tabs');
  const tabs      = document.querySelectorAll('.menu__tab');
  const panels    = document.querySelectorAll('.menu__panel');
  const selectEl  = document.querySelector('.menu__select');

  if (!tabs.length || !panels.length) return;

  /* ---- Activate a tab by its data-tab value ---- */
  function activateTab(tabId) {
    // Update tabs
    tabs.forEach(tab => {
      const isActive = tab.dataset.tab === tabId;
      tab.setAttribute('aria-selected', String(isActive));
    });

    // Update panels
    panels.forEach(panel => {
      const isActive = panel.id === `panel-${tabId}`;
      panel.hidden = !isActive;
      // Stagger animate the new panel's dish cards
      if (isActive) staggerPanel(panel);
    });

    // Sync select element
    if (selectEl) selectEl.value = tabId;
  }

  /* ---- Stagger-animate dish cards when a panel becomes visible ---- */
  function staggerPanel(panel) {
    const cards = panel.querySelectorAll('.dish-card');
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 45}ms`;
      card.classList.remove('is-visible');
      // Force reflow then re-add
      void card.offsetWidth;
      card.classList.add('is-visible');
    });
  }

  /* ---- Tab click ---- */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  });

  /* ---- Keyboard navigation within tablist ---- */
  if (tabList) {
    tabList.addEventListener('keydown', (e) => {
      const currentIndex = [...tabs].findIndex(t => t.getAttribute('aria-selected') === 'true');
      let nextIndex = currentIndex;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        nextIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== currentIndex) {
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex].dataset.tab);
        // Scroll tab into view if overflowing
        tabs[nextIndex].scrollIntoView({ inline: 'nearest', behavior: 'smooth' });
      }
    });
  }

  /* ---- Mobile select ---- */
  if (selectEl) {
    selectEl.addEventListener('change', () => activateTab(selectEl.value));
  }

  /* ---- Initialise — show first tab ---- */
  const firstTab = tabs[0];
  if (firstTab) activateTab(firstTab.dataset.tab);
})();
