/* Gilnova Properties · listings page: filters kept in the address bar, so any search can be shared. */
window.GL_PAGE_INIT = function (GL) {
  'use strict';
  var form = GL.$('#filters');
  if (!form) return;
  var results = GL.$('#results'), empty = GL.$('#empty');
  var countEl = GL.$('#count'), countLabel = GL.$('#count-label');
  var title = GL.$('#lp-title');
  var clearBtn = GL.$('#f-clear'), emptyClear = GL.$('#empty-clear');
  var budget = form.elements.max;
  var all = (GL.data.listings || []).slice();
  var first = true;

  var params = new URLSearchParams(location.search);
  var state = {
    purpose: ['rent', 'sale'].indexOf(params.get('purpose')) > -1 ? params.get('purpose') : '',
    type: params.get('type') || '',
    area: params.get('area') || '',
    beds: params.get('beds') || '',
    max: params.get('max') || '',
    sort: params.get('sort') || 'new'
  };

  GL.fillAreas(form.elements.area, state.area);
  function syncBudget() {
    GL.fillBudget(budget, state.purpose, state.max);
    var ok = Array.prototype.some.call(budget.options, function (o) { return o.value === state.max; });
    if (!ok) state.max = '';
    budget.value = state.max;
    budget.title = state.purpose ? '' : 'Choose Rent or Buy to set a budget';
  }

  function writeForm() {
    var r = form.querySelector('input[name=purpose][value="' + state.purpose + '"]');
    if (r) r.checked = true;
    form.elements.type.value = state.type;
    form.elements.area.value = state.area;
    form.elements.beds.value = state.beds;
    form.elements.sort.value = state.sort;
    syncBudget();
  }

  function readForm() {
    var r = form.querySelector('input[name=purpose]:checked');
    var purpose = r ? r.value : '';
    var purposeChanged = purpose !== state.purpose;
    state.purpose = purpose;
    state.type = form.elements.type.value;
    state.area = form.elements.area.value;
    state.beds = form.elements.beds.value;
    state.sort = form.elements.sort.value;
    if (purposeChanged) syncBudget();
    state.max = budget.value;
  }

  function filtered() {
    var list = all.filter(function (l) {
      if (state.purpose && l.purpose !== state.purpose) return false;
      if (state.type && l.type !== state.type) return false;
      if (state.area && l.area !== state.area) return false;
      if (state.beds && !(l.beds != null && l.beds >= +state.beds)) return false;
      if (state.max && l.price > +state.max) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === 'low') return a.price - b.price;
      if (state.sort === 'high') return b.price - a.price;
      return b.listed.localeCompare(a.listed);
    });
    return list;
  }

  function writeUrl() {
    var q = new URLSearchParams();
    ['purpose', 'type', 'area', 'beds', 'max'].forEach(function (k) { if (state[k]) q.set(k, state[k]); });
    if (state.sort && state.sort !== 'new') q.set('sort', state.sort);
    var qs = q.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    if (GL.setActiveNav) GL.setActiveNav();
  }

  function render() {
    var list = filtered();
    var heading = state.purpose === 'rent' ? 'Places to rent' : state.purpose === 'sale' ? 'Homes for sale' : 'All properties';
    if (title.textContent !== heading) title.textContent = heading;
    document.title = heading + ' | Gilnova Properties';
    countEl.textContent = list.length;
    countLabel.textContent = (list.length === 1 ? 'property' : 'properties') +
      (state.purpose === 'rent' ? ' to rent' : state.purpose === 'sale' ? ' for sale' : '');
    results.innerHTML = list.map(function (l, i) { return GL.cardHTML(l, { reveal: first, eager: i < 3 }); }).join('');
    if (first) results.setAttribute('data-reveal-group', '');
    empty.hidden = list.length > 0;
    var anySet = !!(state.purpose || state.type || state.area || state.beds || state.max);
    clearBtn.hidden = !anySet;
    ['type', 'area', 'beds', 'max'].forEach(function (k) { form.elements[k].classList.toggle('is-set', !!state[k]); });
    if (!first) GL.enter(results.children);
    first = false;
  }

  function clearAll() {
    state = { purpose: '', type: '', area: '', beds: '', max: '', sort: state.sort };
    writeForm(); writeUrl(); render();
    var r = form.querySelector('input[name=purpose]:checked');
    if (r) r.focus();
  }

  form.addEventListener('change', function () { readForm(); writeUrl(); render(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  clearBtn.addEventListener('click', clearAll);
  if (emptyClear) emptyClear.addEventListener('click', clearAll);

  writeForm();
  render();
};
