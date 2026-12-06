# Meu Estúdio

App de agendamento e gestão para estúdios e profissionais autônomos (nail designer, cabelo, sobrancelha, barbearia etc.).
Funciona direto no navegador (web/PWA), sem servidor: os dados ficam no próprio aparelho.

## Telas do app

| ![Boas-vindas](screenshots/01-boas-vindas.png)<br>**Boas-vindas** | ![Criar conta](screenshots/02-criar-conta.png)<br>**Criar conta** |
|---|---|
| ![Login](screenshots/03-login.png)<br>**Login (com Google)** | ![Início](screenshots/04-home.png)<br>**Início** |
| ![Agenda](screenshots/05-agenda.png)<br>**Agenda** | ![Clientes](screenshots/06-clientes.png)<br>**Clientes** |
| ![Financeiro](screenshots/07-financeiro.png)<br>**Financeiro** | ![Configurações](screenshots/08-configuracoes.png)<br>**Configurações** |
| ![Gestão](screenshots/10-gestao.png)<br>**Gestão** | ![Início no computador](screenshots/09-home-desktop.png)<br>**Início no computador** |

## O que tem
Agenda em linha do tempo, clientes (foto, VIP, anamnese em PDF), serviços e campanhas (com arte para Stories), financeiro (caixa, a receber, despesas parceladas),
estoque com dose por atendimento, equipe e comissões, relatórios com período e CSV, lembrete e comprovante por WhatsApp, tema claro/escuro, bloqueio por PIN ou padrão e backup em arquivo.

## Estrutura
- `docs/` – o app web (um único `index.html` + `manifest.webmanifest`, `sw.js` e ícones). É o que vai para o ar.
- `ios/`, `capacitor.config.json`, `package.json` – projeto do iPhone (Capacitor) que reaproveita a pasta `docs/`.
- `codemagic.yaml` – build na nuvem para o TestFlight (sem precisar de Mac). Veja `LEIA-ME-TESTFLIGHT.txt` e `LEIA-ME-iOS.txt`.

## Rodar no computador
```bash
python3 -m http.server -d docs 8080     # ou: npx serve docs
```
Abra http://localhost:8080

## Publicar de graça no GitHub Pages
1. Envie este projeto para um repositório no GitHub.
2. No repositório: **Settings > Pages > Build and deployment > Deploy from a branch**.
3. Branch **main** e pasta **/docs** > Save.
4. Em alguns minutos o app abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Instalar como aplicativo
- Android/PC (Chrome ou Edge): menu > **Instalar app**.
- iPhone (Safari): **Compartilhar > Adicionar à Tela de Início**.

## Dados e backup
Tudo é guardado no navegador do aparelho (localStorage). Use **Configurações > Dados e backup > Exportar** com frequência.
Limpar os dados do navegador apaga o app; o backup em arquivo restaura tudo (mesclar ou substituir).

## Segurança
Não envie para o GitHub chaves de assinatura (`.jks`), chaves da App Store (`.p8`) nem backups com dados de clientes.
