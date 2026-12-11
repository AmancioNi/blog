'use strict';
function validar(pedido, existentes) {
  if (pedido.inicio >= pedido.fim) return 'INVALIDO';
  const colide = existentes.some(r =>
    r.estado === 'ativa' && r.sala === pedido.sala &&
    pedido.inicio <= r.fim && r.inicio <= pedido.fim);
  return colide ? 'CONFLITO' : 'ACEITAR';
}
module.exports = { validar };
