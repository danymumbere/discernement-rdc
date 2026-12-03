import { checklistsData, doutesData, whatsappTemplates } from './data.js';
import { renderChecklist, calculateAuditResult } from './audit.js';
import { saveAudit, getAudits, clearAudits } from './storage.js';

export function initUI() {
  setupNavigation();
  setupChecklistModule();
  setupDouteModule();
  setupShareModule();
  setupHistoryModule();
}

function setupNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.app-section');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = 'section-' + btn.id.replace('nav-', '');
      
      navButtons.forEach(b => b.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      btn.classList.add('active');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });

  const startAuditBtn = document.getElementById('btn-start-audit');
  if (startAuditBtn) {
    startAuditBtn.addEventListener('click', () => {
      document.getElementById('nav-checklist').click();
    });
  }
}

function setupChecklistModule() {
  const select = document.getElementById('select-audit-type');
  const container = document.getElementById('checklist-container');
  const submitBtn = document.getElementById('btn-submit-audit');
  const resultBox = document.getElementById('audit-result-box');

  if (!select || !container) return;

  const updateList = () => {
    renderChecklist(select.value, container);
    if (resultBox) resultBox.innerHTML = '';
  };

  select.addEventListener('change', updateList);
  updateList();

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const checkedBoxes = container.querySelectorAll('input[type="checkbox"]:checked');
      const checkedIds = Array.from(checkedBoxes).map(cb => cb.value);
      const result = calculateAuditResult(select.value, checkedIds);

      saveAudit(result);

      resultBox.innerHTML = `
        <h3 style="color: ${result.color};">Niveau de vigilance : ${result.level}</h3>
        <p><strong>Critères cochés :</strong> ${result.score} / ${result.total} (${result.percentage}%)</p>
        <p><strong>Conseil bérénicien :</strong> ${result.advice}</p>
        <p style="font-size: 0.85rem; color: var(--text-light); margin-top: 0.5rem;">Sauvegardé dans l'historique.</p>
      `;
      renderHistoryList();
    });
  }
}

function setupDouteModule() {
  const searchInput = document.getElementById('doute-search-input');
  const contentBox = document.getElementById('doute-content-box');

  if (!searchInput || !contentBox) return;

  const renderDoutes = (filter = '') => {
    const filtered = doutesData.filter(d => 
      d.motif.toLowerCase().includes(filter.toLowerCase()) ||
      d.reponse.toLowerCase().includes(filter.toLowerCase())
    );

    contentBox.innerHTML = filtered.map(d => `
      <div style="margin-bottom: 1.25rem;">
        <h4 style="color: var(--primary); margin-bottom: 0.3rem;">• ${d.motif}</h4>
        <p style="color: var(--text); font-size: 0.95rem; line-height: 1.4;">${d.reponse}</p>
      </div>
    `).join('') || '<p>Aucun motif trouvé.</p>';
  };

  searchInput.addEventListener('input', (e) => {
    renderDoutes(e.target.value);
  });

  renderDoutes();
}

function setupShareModule() {
  const select = document.getElementById('share-target-select');
  const textarea = document.getElementById('whatsapp-preview');
  const copyBtn = document.getElementById('btn-copy-whatsapp');

  if (!select || !textarea) return;

  const updatePreview = () => {
    textarea.value = whatsappTemplates[select.value] || '';
  };

  select.addEventListener('change', updatePreview);
  updatePreview();

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      textarea.select();
      navigator.clipboard.writeText(textarea.value).then(() => {
        alert('Message copié pour WhatsApp !');
      }).catch(() => {
        alert('Erreur lors de la copie.');
      });
    });
  }
}

function setupHistoryModule() {
  renderHistoryList();

  const clearBtn = document.getElementById('btn-clear-history');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Voulez-vous vraiment effacer l’historique des audits ?')) {
        clearAudits();
        renderHistoryList();
      }
    });
  }
}

function renderHistoryList() {
  const container = document.getElementById('history-list-container');
  if (!container) return;

  const audits = getAudits();

  if (audits.length === 0) {
    container.innerHTML = '<p style="color: var(--text-light);">Aucun audit enregistré pour le moment.</p>';
    return;
  }

  container.innerHTML = audits.map(a => `
    <div class="history-card">
      <h4 style="color: var(--primary);">Audit : ${a.type}</h4>
      <p style="margin: 0.2rem 0; font-size: 0.9rem;"><strong>Niveau :</strong> <span style="color: ${a.color};">${a.level}</span></p>
      <p style="margin: 0.2rem 0; font-size: 0.9rem;"><strong>Score :</strong> ${a.score} / ${a.total} (${a.percentage}%)</p>
      <small style="color: var(--text-light);">${a.date}</small>
    </div>
  `).join('');
}
