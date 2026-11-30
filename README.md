# Pife Deluxe

## Requisitos
- Node.js 18 ou superior
- npm

## Executar
1. Extraia o ZIP.
2. Abra um terminal na pasta `pife`.
3. Execute `npm install` (caso as dependências ainda não estejam instaladas).
4. Execute `npm start` ou `node server.js`.
5. Acesse http://localhost:3000.

O perfil e o saldo local ficam no `localStorage`; o servidor mantém o cadastro e o saldo online em `banco_usuarios.json`. O servidor é a autoridade para as moedas das mesas online. Para testar uma partida online local, abra o endereço em duas janelas/navegadores com perfis diferentes.

## Observações
- O jogo usa Socket.IO para partidas online em tempo real.
- As partidas contra a IA e os torneios são executados no navegador. Os torneios têm três confrontos contra bots nomeados e cobram a inscrição uma única vez.
- Para publicação em lojas, será necessário empacotar o site (por exemplo, Capacitor), configurar ícones, identificadores, política de privacidade e testes em dispositivos reais.

Os arquivos `pife.py` e `pife_visual.py` foram preservados como protótipos Python legados; não são utilizados pelo servidor web Node.js.
