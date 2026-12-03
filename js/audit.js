import { checklistsData } from './data.js';

export function renderChecklist(type, container) {
  const items = checklistsData[type] || [];
  container.innerHTML = items.map(item => `
    <div class="checklist-item">
      <input type="checkbox" id="check-${item.id}" value="${item.id}" />
      <div>
        <label for="check-${item.id}">${item.text}</label>
        <small style="color: var(--primary); font-weight: bold;">Réf: ${item.ref}</small>
      </div>
    </div>
  `).join('');
}

export function calculateAuditResult(type, checkedIds) {
  const total = (checklistsData[type] || []).length;
  const score = checkedIds.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let level = 'Faible';
  let color = 'var(--success)';
  let advice = 'Votre assemblée semble présenter de bons repères bibliques. Continuez à sonder les Écritures (Actes 17:11).';

  if (percentage >= 60) {
    level = 'Élevé (Alerte rouge)';
    color = 'var(--danger)';
    advice = 'Attention ! De nombreux critères de dérive sectaire ou mercantile sont présents. Il est plus que temps de fuir et de chercher un lieu de culte sain fondé sur la Parole pure.';
  } else if (percentage >= 30) {
    level = 'Modéré (Vigilance requise)';
    color = 'var(--warning)';
    advice = 'Plusieurs signaux d’alerte sont détectés. Exercez un discernement accru et discutez-en avec des chrétiens matures extérieurs au groupe.';
  }

  return {
    type: type === 'secte' ? 'Anti-Piège Spirituel' : 'Prospérité Mercantile',
    score,
    total,
    percentage,
    level,
    color,
    advice,
    date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  };
}
