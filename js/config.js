/* Carwash — js/config.js
   CONFIGURAÇÕES: serviços e preços, unidades FMU, horários, colaboradores, senhas, e-mail de contato e a CHAVE PIX. */
'use strict';
/* ============ dados ============ */
const SERVICES = [
  {
    id: 'express',
    grp: 'Lavagens',
    name: 'Lavagem Externa Rápida',
    price: 80,
    desc: 'Lavagem externa rápida com secagem'
  },
  {
    id: 'ecologica',
    grp: 'Lavagens',
    name: 'Lavagem Ecológica (a seco)',
    price: 100,
    desc: 'Limpeza a seco, sem uso de água'
  },
  {
    id: 'ducha',
    grp: 'Lavagens',
    name: 'Ducha Proteção',
    price: 120,
    desc: 'Lavagem externa com ducha de proteção'
  },
  {
    id: 'simples',
    grp: 'Lavagens',
    name: 'Simples c/ Cera',
    price: 170,
    desc: 'Lavagem externa com aplicação de cera'
  },
  {
    id: 'completa',
    grp: 'Lavagens',
    name: 'Completa c/ Cera',
    price: 220,
    desc: 'Lavagem externa e interna com cera'
  },
  {
    id: 'motor',
    grp: 'Estética e cuidados',
    name: 'Lavagem de Motor',
    price: 90,
    desc: 'Limpeza e proteção do compartimento do motor'
  },
  {
    id: 'farois',
    grp: 'Estética e cuidados',
    name: 'Polimento de Faróis',
    price: 140,
    desc: 'Recupera a transparência dos faróis'
  },
  {
    id: 'couro',
    grp: 'Estética e cuidados',
    name: 'Hidratação de Couro',
    price: 180,
    desc: 'Limpeza e hidratação dos bancos de couro',
    only: 'Carro'
  },
  {
    id: 'bancos',
    grp: 'Estética e cuidados',
    name: 'Higienização de Bancos',
    price: 240,
    desc: 'Limpeza e higienização de estofados',
    only: 'Carro'
  },
  {
    id: 'higien',
    grp: 'Estética e cuidados',
    name: 'Higienização Profunda',
    price: 310,
    desc: 'Limpeza profunda e higienização do veículo'
  },
  {
    id: 'polimento',
    grp: 'Estética e cuidados',
    name: 'Polimento Técnico',
    price: 380,
    desc: 'Correção de riscos leves e brilho na pintura'
  },
  {
    id: 'cristal',
    grp: 'Estética e cuidados',
    name: 'Cristalização de Pintura',
    price: 450,
    desc: 'Proteção e brilho duradouro da pintura'
  }
];
const UNITS = [
  'FMU Liberdade',
  'FMU Brigadeiro/Liberdade',
  'FMU Santo Amaro',
  'FMU Vila Mariana',
  'FMU Vila Mariana II',
  'FMU Vergueiro',
  'FMU Itaim Bibi',
  'FMU Morumbi',
  'FMU Centro'
].map(n => ({ id: n, city: n.replace('FMU ', '') + ' · São Paulo/SP' }));
const SLOTS = Array.from({ length: 10 }, (_, i) => pad(8 + i) + ':00');
const SUBS = { Carro: ['Sedan', 'Hatch', 'SUV'], Moto: ['Custom', 'Esportiva'] };
const COLORS = [
  'Branco',
  'Preto',
  'Prata',
  'Cinza',
  'Vermelho',
  'Azul',
  'Verde',
  'Amarelo',
  'Marrom',
  'Laranja'
];
const STATUSES = ['Aguardando', 'Iniciando', 'Em Lavagem', 'Com Problema', 'Concluído'];
const STATUSES_ALL = STATUSES.concat(['Cancelado']);
const ADMIN_PASS = 'Admin@2026';
const STAFF = ['Eziel', 'Guilherme', 'Murilo', 'Eduarda', 'Lucas'],
  staffPass = n => n + '@2026';
const SUPPORT_EMAIL = 'murilosantos0933@gmail.com'; /* e-mail de contato mostrado ao cliente */
/* ===== CONFIGURE AQUI O SEU PIX =====
   PIX_KEY : sua chave Pix (e-mail, CPF/CNPJ só com números, celular no formato +5511999999999 ou chave aleatória)
   PIX_NAME: nome de quem recebe (até 25 letras, MAIÚSCULAS, sem acento)
   PIX_CITY: cidade (até 15 letras, MAIÚSCULAS, sem acento)
   Enquanto a chave abaixo não for trocada, o app fica em modo demonstração (pagamento simulado). */
const PIX_KEY = 'pix@carwash.example',
  PIX_NAME = 'CARWASH',
  PIX_CITY = 'SAO PAULO';
const PIX_DEMO = PIX_KEY === 'pix@carwash.example',
  PIX_MINUTES = 15;
