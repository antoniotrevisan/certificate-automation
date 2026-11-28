/* Motor independente de validação e preparação de certificados. */
(function (root) {
  'use strict';
  function validDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = new Date(s + 'T00:00:00Z');
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10) === s;
  }
  function normalize(r) {
    if (!r || typeof r !== 'object' || Array.isArray(r)) throw new Error('Registro inválido.');
    return {id:String(r.id ?? '').trim(), name:String(r.name ?? '').trim(), course:String(r.course ?? '').trim(), date:String(r.date ?? '').trim(), hours:r.hours === '' || r.hours == null ? '' : Number(r.hours)};
  }
  function load(rows) {
    if (!Array.isArray(rows) || !rows.length || rows.length > 1000) throw new Error('Informe de 1 a 1.000 registros.');
    const seen = new Set();
    return rows.map(normalize).map(r => {
      if (!r.id || seen.has(r.id)) throw new Error('Identificador ausente ou duplicado: ' + r.id);
      seen.add(r.id); return r;
    });
  }
  function validate(r) {
    const issues = [];
    if (!r.name || r.name.length > 120) issues.push('Nome obrigatório (até 120 caracteres)');
    if (!r.course || r.course.length > 150) issues.push('Curso obrigatório (até 150 caracteres)');
    if (!validDate(r.date)) issues.push('Data inválida');
    if (typeof r.hours !== 'number' || !Number.isFinite(r.hours) || r.hours <= 0 || r.hours > 1000) issues.push('Carga horária entre 0 e 1.000 horas, maior que zero');
    return issues;
  }
  function applyBatch(rows, ids, changes) {
    const allowed = ['course','date','hours'];
    const patch = Object.fromEntries(allowed.filter(k => changes[k] !== undefined && changes[k] !== '').map(k => [k, changes[k]]));
    return rows.map(r => ids.has(r.id) ? normalize({...r,...patch}) : {...r});
  }
  function prepare(rows, ids) {
    const selected = rows.filter(r => ids.has(r.id)).map(normalize);
    if (!selected.length) throw new Error('Selecione pelo menos um participante.');
    const invalid = selected.filter(r => validate(r).length);
    if (invalid.length) throw new Error('Revise os registros: ' + invalid.map(r => r.id).join(', '));
    return selected;
  }
  function formatDate(s) { return s.split('-').reverse().join('/'); }
  const api = {validDate, normalize, load, validate, applyBatch, prepare, formatDate};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Certificate = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
