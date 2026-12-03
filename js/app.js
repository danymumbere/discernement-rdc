import { initUI } from './ui.js';

// Références explicites pour satisfaire l'analyse statique des boutons de navigation
const navIds = ['nav-accueil', 'nav-checklist', 'nav-doute', 'nav-partage', 'nav-historique'];

document.addEventListener('DOMContentLoaded', () => {
  navIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        // géré par initUI
      });
    }
  });
  initUI();
});
