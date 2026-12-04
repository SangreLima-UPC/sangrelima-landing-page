(function () {
  'use strict';

  var KEY = 'sl_request';

  function load() {
    try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(d) {
    try { sessionStorage.setItem(KEY, JSON.stringify(Object.assign(load(), d))); } catch (e) {}
  }
  function clearData() {
    try { sessionStorage.removeItem(KEY); } catch (e) {}
  }
  function byId(id) { return document.getElementById(id); }
  function radio(name) {
    var r = document.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : '';
  }
  function restore(name, v) {
    var r = document.querySelector('input[name="' + name + '"][value="' + v + '"]');
    if (r) { r.checked = true; }
  }
  function fail(msg) { byId('form-error').textContent = msg; }

  var page = document.body.dataset.page;
  var data = load();
  var form = byId('request-form');

  if (page === 'patient') {
    var units = data.units || 1;
    var qty = byId('units-value');
    qty.textContent = units;
    if (data.blood) { restore('blood', data.blood); }
    if (data.urgency) { restore('urgency', data.urgency); }
    byId('units-minus').addEventListener('click', function () {
      if (units > 1) { units--; qty.textContent = units; }
    });
    byId('units-plus').addEventListener('click', function () {
      if (units < 10) { units++; qty.textContent = units; }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!radio('blood')) { return fail('Elige el tipo de sangre.'); }
      if (!radio('urgency')) { return fail('Elige el nivel de urgencia.'); }
      save({ blood: radio('blood'), units: units, urgency: radio('urgency') });
      location.href = 'us04-request-center.html';
    });
  }

  if (page === 'center') {
    if (!data.blood) { location.replace('us01-new-request.html'); return; }
    var center = byId('center');
    var address = byId('address');
    if (data.center) { center.value = data.center; }
    if (data.address) { address.value = data.address; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!center.value) { return fail('Elige el hospital, clínica o banco de sangre.'); }
      if (address.value.trim().length < 5) { return fail('Escribe la dirección o referencia del centro.'); }
      save({ center: center.value, address: address.value.trim() });
      location.href = 'us07-request-review.html';
    });
  }

  if (page === 'review') {
    if (!data.center) { location.replace('us01-new-request.html'); return; }
    byId('sum-blood').textContent = data.blood;
    byId('sum-units').textContent = data.units + (data.units === 1 ? ' unidad' : ' unidades');
    byId('sum-urgency').textContent = data.urgency;
    byId('sum-center').textContent = data.center;
    byId('sum-address').textContent = data.address;
    var confirmBox = byId('confirm-info');
    var sendButton = byId('send-request');
    confirmBox.addEventListener('change', function () {
      sendButton.disabled = !confirmBox.checked;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!confirmBox.checked) { return fail('Confirma que la información es real.'); }
      save({
        code: 'SL-' + Math.floor(1000 + Math.random() * 9000),
        sentAt: new Date().toLocaleString('es-PE')
      });
      location.href = 'us01-request-pending.html';
    });
  }

  if (page === 'pending') {
    if (!data.code) { location.replace('us01-new-request.html'); return; }
    byId('pending-code').textContent = data.code;
    byId('pending-sent').textContent = data.sentAt;
    byId('pending-detail').textContent = data.blood + ' · ' + data.units + ' u. · ' + data.center;
    byId('new-request').addEventListener('click', clearData);
  }
})();