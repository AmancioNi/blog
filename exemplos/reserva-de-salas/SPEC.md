# Regra de reservas de salas

**Objetivo:** evitar dupla reserva da mesma sala. Tudo é fictício.

**Escopo da demo:** função pura, sem servidor, banco de dados, autenticação ou instalação. Horários em UTC são representados por minutos no mesmo dia. Não há acesso a calendário real.

**Comportamento:**
- Rejeite intervalo com início igual ou posterior ao fim.
- Compare somente reservas ativas na mesma sala.
- Trate o período como [início, fim): inclui o início, exclui o fim.
- Retorne CONFLITO havendo sobreposição, ACEITAR sem sobreposição ou INVALIDO quando início >= fim.
- Não mude os testes nem instale dependências.

**Cenário de referência:** sala A confirmada 10h–11h. Outra reserva 10h30–11h30 na mesma sala precisa resultar em CONFLITO. Às 11h exatas é possível iniciar a próxima reserva.

**Fora do escopo:** API HTTP e mapeamento para 409, autorização para cancelar, concorrência e persistência. Em produção, teste e proteja a criação concorrente das reservas separadamente.
