'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validar } = require('./reservas.cjs');
const atual = {sala:'A',inicio:600,fim:660,estado:'ativa'};
const cenarios = [
  ['mesma sala com sobreposição', 'A', 630, 690, [atual], 'CONFLITO'],
  ['limite de 11h sem sobreposição', 'A', 660, 720, [atual], 'ACEITAR'],
  ['mesmo horário em outra sala', 'B', 630, 690, [atual], 'ACEITAR'],
  ['intervalo vazio', 'A', 660, 660, [atual], 'INVALIDO'],
  ['reserva cancelada não bloqueia', 'A', 630, 690, [{...atual,estado:'cancelada'}], 'ACEITAR']
];
for (const [nome,sala,inicio,fim,agenda,esperado] of cenarios) {
  test(nome, () => assert.equal(validar({sala,inicio,fim},agenda),esperado));
}
