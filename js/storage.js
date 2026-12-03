export function saveAudit(audit) {
  try {
    const history = getAudits();
    history.unshift(audit);
    localStorage.setItem('discernement_rdc_audits', JSON.stringify(history));
  } catch (e) {
    console.error('Erreur lors de la sauvegarde :', e);
  }
}

export function getAudits() {
  try {
    const data = localStorage.getItem('discernement_rdc_audits');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Erreur lors de la lecture :', e);
    return [];
  }
}

export function clearAudits() {
  try {
    localStorage.removeItem('discernement_rdc_audits');
  } catch (e) {
    console.error('Erreur lors du nettoyage :', e);
  }
}
