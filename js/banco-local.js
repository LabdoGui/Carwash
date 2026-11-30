/* Carwash — js/banco-local.js
   Onde os dados ficam guardados (localStorage do navegador) e o estado da tela atual. */
'use strict';
/* No GitHub Pages, todos os sites de labdogui.github.io dividem o mesmo localStorage.
   Por isso as chaves do Carwash começam com 'carwash-app.' e não se misturam com os outros projetos. */
const KEY = 'carwash-app.v1';
const OLD_KEY = 'carwash.v1'; // nome antigo, usado no site do Netlify

const emptyDB = () => ({ users: [], vehicles: [], bookings: [], cards: [], holds: [], requests: [] });
function loadDB() {
  try {
    let raw = localStorage.getItem(KEY);
    // quem já usava o site do Netlify continua com os seus dados
    if (raw === null && !/\.github\.io$/.test(location.hostname)) raw = localStorage.getItem(OLD_KEY);
    const d = JSON.parse(raw);
    if (d && d.users) return Object.assign(emptyDB(), d);
  } catch (e) {}
  return emptyDB();
}
let D = loadDB();
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(D));
  } catch (e) {}
}

const S = {
  screen: 'login',
  staffName: '',
  terms: null,
  resched: null,
  req: null,
  user: null,
  adminOk: false,
  staffOk: false,
  staff: { code: '', id: null, prob: false, ptxt: '' },
  modal: null,
  draft: { vehicleId: null, serviceId: null, unit: null, date: null, time: null },
  gv: { cat: 'Carro', sub: 'Sedan', model: '', color: '', plate: '' },
  showForm: false,
  pix: null,
  last: null,
  vTab: 'Carro',
  adm: { q: '', unit: '', status: '', limit: 12 },
  browse: false,
  place: null
};
let timers = [];
