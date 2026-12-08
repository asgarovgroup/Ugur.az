/* dc-lite: tiny template runtime for UĞURGROUP.AZ (templates with {{holes}}, <sc-for>, <sc-if>) */
(function () {
  'use strict';
  class DCLogic {
    constructor() { this.state = {}; this.props = {}; }
    setState(patch) {
      Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch);
      if (this.__render) this.__schedule();
    }
  }
  window.DCLogic = DCLogic;
  // clean values left by the previous version of the site
  try {
    const ls = window.localStorage;
    const lg = ls.getItem('ugur_lang');
    if (lg !== null && ['az', 'ru', 'en'].indexOf(lg) === -1) {
      const m = String(lg).replace(/[^a-z]/g, '');
      if (['az', 'ru', 'en'].indexOf(m) !== -1) ls.setItem('ugur_lang', m); else ls.removeItem('ugur_lang');
    }
    const fv = ls.getItem('ugur_favs');
    if (fv !== null) {
      let o = null;
      try { o = JSON.parse(fv); } catch (e) { o = null; }
      if (Array.isArray(o)) { const n = {}; o.forEach((id) => { n[id] = true; }); ls.setItem('ugur_favs', JSON.stringify(n)); }
      else if (!o || typeof o !== 'object') ls.removeItem('ugur_favs');
    }
    ['ugur_open', 'ugur_view'].forEach((k) => { const v = ls.getItem(k); if (v && k === 'ugur_open') { try { JSON.parse(v); } catch (e) { ls.removeItem(k); } } });
  } catch (e) {}

  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const ONE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  function lookup(expr, scope) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    const parts = expr.split('.');
    let v;
    for (let i = scope.length - 1; i >= 0; i--) {
      if (scope[i] && Object.prototype.hasOwnProperty.call(scope[i], parts[0])) { v = scope[i][parts[0]]; break; }
    }
    for (let i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function interp(str, scope) {
    const m = str.match(ONE);
    if (m) return lookup(m[1], scope);
    return str.replace(HOLE, (_, e) => { const v = lookup(e, scope); return v == null ? '' : String(v); });
  }
  function evName(attr, tag) {
    const n = attr.slice(2).toLowerCase();
    if (n === 'change' && (tag === 'input' || tag === 'textarea')) return 'input';
    return n;
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interp(node.nodeValue, scope) ?? '')); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-for') {
      const list = lookup((node.getAttribute('list') || '').replace(/[{}]/g, ''), scope) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => {
        const s = scope.concat([{ [as]: item, $index: i }]);
        node.childNodes.forEach((c) => build(c, s, out));
      });
      return;
    }
    if (tag === 'sc-if') {
      const v = lookup((node.getAttribute('value') || '').replace(/[{}]/g, ''), scope);
      if (v) node.childNodes.forEach((c) => build(c, scope, out));
      return;
    }
    const el = node.namespaceURI === 'http://www.w3.org/2000/svg'
      ? document.createElementNS(node.namespaceURI, node.localName)
      : document.createElement(tag);
    el.__h = {};
    for (const a of Array.from(node.attributes)) {
      const name = a.name;
      if (name.startsWith('hint-')) continue;
      if (/^on[a-z]/i.test(name)) {
        const fn = interp(a.value, scope);
        if (typeof fn === 'function') el.__h[evName(name, tag)] = fn;
        continue;
      }
      const v = interp(a.value, scope);
      if (v === false || v == null) continue;
      el.setAttribute(name, v === true ? 'true' : String(v));
    }
    const kids = [];
    node.childNodes.forEach((c) => build(c, scope, kids));
    kids.forEach((k) => el.appendChild(k));
    out.push(el);
  }

  function bindAll(el) {
    if (el.nodeType !== 1) return;
    bind(el, el.__h || {});
    Array.from(el.childNodes).forEach(bindAll);
    if ((el.localName === 'input' || el.localName === 'textarea') && el.hasAttribute('value')) el.value = el.getAttribute('value');
  }
  function bind(el, h) {
    el.__h = h;
    el.__b = el.__b || {};
    Object.keys(h).forEach((type) => {
      if (!el.__b[type]) {
        el.__b[type] = true;
        el.addEventListener(type, (e) => { const f = el.__h && el.__h[type]; if (f) f(e); });
      }
    });
  }
  function same(a, b) {
    return a.nodeType === b.nodeType && (a.nodeType !== 1 || (a.localName === b.localName && a.namespaceURI === b.namespaceURI));
  }
  function morph(oldEl, newEl) {
    // attributes
    if (oldEl.nodeType === 1) {
      for (const a of Array.from(oldEl.attributes)) if (!newEl.hasAttribute(a.name)) oldEl.removeAttribute(a.name);
      for (const a of Array.from(newEl.attributes)) if (oldEl.getAttribute(a.name) !== a.value) oldEl.setAttribute(a.name, a.value);
      bind(oldEl, newEl.__h || {});
      if ((oldEl.localName === 'input' || oldEl.localName === 'textarea')) {
        const nv = newEl.getAttribute('value') ?? '';
        if (oldEl.value !== nv && document.activeElement !== oldEl) oldEl.value = nv;
      }
    }
    const oc = Array.from(oldEl.childNodes), nc = Array.from(newEl.childNodes);
    for (let i = 0; i < nc.length; i++) {
      const o = oc[i], n = nc[i];
      if (!o) { oldEl.appendChild(n); bindAll(n); continue; }
      if (!same(o, n)) { oldEl.replaceChild(n, o); bindAll(n); continue; }
      if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; continue; }
      morph(o, n);
    }
    for (let i = nc.length; i < oc.length; i++) oldEl.removeChild(oc[i]);
  }

  window.DC = {
    mount(Comp, root, tpl) {
      const c = new Comp();
      let queued = false;
      const render = () => {
        queued = false;
        const vals = c.renderVals();
        const tmp = document.createElement('div');
        for (const a of Array.from(root.attributes)) tmp.setAttribute(a.name, a.value);
        const out = [];
        tpl.content.childNodes.forEach((n) => build(n, [vals], out));
        out.forEach((n) => tmp.appendChild(n));
        if (!root.__mounted) {
          root.innerHTML = '';
          Array.from(tmp.childNodes).forEach((n) => root.appendChild(n));
          bindAll(root);
          root.__mounted = true;
        } else {
          morph(root, tmp);
        }
      };
      c.__render = render;
      c.__schedule = () => { if (!queued) { queued = true; Promise.resolve().then(render); } };
      render();
      return c;
    }
  };
})();
