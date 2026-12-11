# Meu Estúdio

App de agendamento e gestão para estúdios e profissionais autônomos (nail designer, cabelo, sobrancelha, barbearia etc.).
Funciona direto no navegador (web/PWA), sem servidor próprio: os dados ficam no aparelho e, com login do Google, sincronizam na nuvem (Firebase) para ficarem iguais em todos os aparelhos.

**Versão atual: 58** — veja as novidades em [Novidades da versão 58](#novidades-da-versão-58).

## Telas do app

Prints da versão 20.

| ![Boas-vindas](screenshots/01-boas-vindas.png)<br>**Boas-vindas** | ![Criar conta](screenshots/02-criar-conta.png)<br>**Criar conta** |
|---|---|
| ![Login](screenshots/03-login.png)<br>**Login (com Google)** | ![Início](screenshots/04-home.png)<br>**Início** |
| ![Agenda](screenshots/05-agenda.png)<br>**Agenda** | ![Clientes](screenshots/06-clientes.png)<br>**Clientes** |
| ![Financeiro](screenshots/07-financeiro.png)<br>**Financeiro** | ![Configurações](screenshots/08-configuracoes.png)<br>**Configurações** |
| ![Gestão](screenshots/10-gestao.png)<br>**Gestão** | ![Início no computador](screenshots/09-home-desktop.png)<br>**Início no computador** |

## Novidades da versão 58
- **Atualização num botão só:** quando sair uma versão nova, o aviso já mostra o que mudou e tem um botão só, "Atualizar" — ao tocar, o app reinicia direto na versão nova, sem um segundo aviso depois. Tocar fora do aviso dispensa aquela versão.

## Novidades da versão 57
- **Sincronização mais segura:** dois aparelhos editando ao mesmo tempo não perdem mais dados — o envio agora usa transação e o conflito resolvido pela nuvem não é mais desfeito.
- **Lista de espera sem double-booking:** confirmar um pendente sobre um horário já ocupado é recusado, e o pendente não bloqueia mais o horário para outros agendamentos.
- **Botão "+" sempre visível na Agenda:** mesmo no dia lotado — dá para criar lista de espera e bloqueio quando mais precisa.
- **Várias correções de validação e navegação:** excluir agendamento arquivado, preço menor que o já pago, estorno ao marcar Falta, "Precisam de atenção" com os pendentes dos próximos dias e os cartões do Início abrindo a lista certa.

## Novidades da versão 56
- **Sinal sempre ligado ao atendimento:** o sinal agora mostra a qual atendimento pertence — nas Movimentações do Financeiro aparece cliente, data do atendimento e serviço.
- **"Registrar pagamento" não vira mais sinal:** o pagamento registrado no detalhe de um atendimento ainda não concluído entra como pagamento normal; só o botão "Adicionar sinal" cria um sinal.
- **Sinal sem atendimento ou de atendimento arquivado aparece identificado:** nas Movimentações, em vez de só o nome da cliente, aparece "sem atendimento vinculado" ou "atendimento não encontrado" (e "(arquivado)" quando o atendimento foi arquivado).
- **Sinais de outros dias no resumo do dia:** os sinais recebidos no dia para atendimentos de outros dias aparecem numa seção própria no resumo do dia, com o atendimento vinculado — toque para abrir o atendimento.

## Novidades da versão 55
- **Adicionar sinal na edição:** agora dá para incluir o sinal ali mesmo, na seção Sinal do formulário de edição do agendamento — sem precisar abrir o detalhe.
- **Sinal na hora, sem fechar o formulário:** informe o valor e a forma de pagamento (Pix como padrão) e toque em "Adicionar sinal": o "Sinal já pago" e o "Restante" atualizam na hora.
- **Mesmas regras de antes:** valor negativo e valor maior que o saldo são recusados, e em agendamento Concluído o sinal não é oferecido — o pagamento continua em "Registrar pagamento".

## Novidades da versão 54
- **Adicionar sinal depois:** esqueceu o sinal na hora de criar o agendamento? Agora dá para incluir depois — no detalhe do agendamento, toque em "Adicionar sinal", informe o valor e a forma de pagamento (Pix como padrão).
- **Sinal adicionado depois entra como pago:** abate do restante e aparece no selo "Sinal R$ X" do cartão e no resumo do dia, igual ao sinal informado na criação.
- **Sinal só antes de concluir:** o sinal só pode ser adicionado enquanto o atendimento não está Concluído; em agendamento Concluído o pagamento continua em "Registrar pagamento".

## Novidades da versão 53
- **Menu do botão "+" renovado:** agora com "Lista de espera" e "Bloqueio", em visual novo com ícones e descrições.
- **"Agendamento no passado" saiu do menu:** o formulário normal já identifica data ou hora passada e pergunta ao salvar, com "Sim" para continuar.
- **"Bloqueio" no menu:** pressione e segure o botão "+" da Agenda e toque em "Bloqueio" para fechar um horário (Intervalo, Folga ou Férias), igual ao de Configurações — a Agenda inativa aqueles horários.

## Novidades da versão 52
- **Agendamento com horário passado:** agora dá para criar um agendamento com horário que já passou — o app mostra um aviso e, ao tocar em "Sim", salva normalmente. O aviso só aparece quando o horário está no passado; horários futuros salvam como antes.
- **Agendamento no passado pelo botão "+":** pressione e segure o botão "+" da Agenda para ver a opção "Agendamento no passado", que abre o formulário já permitindo escolher um horário passado.
- **Lista de espera:** pressione e segure o botão "+" da Agenda e toque em "Lista de espera" para registrar alguém aguardando — o agendamento fica como Pendente, sem confirmar, até você tocar em "Confirmar".

## Novidades da versão 51
- **Textos mais legíveis em todas as telas:** o link "Ver recebimentos" do Início virou um botão branco sobre o hero, e os textos cinza, os números coloridos e as etiquetas de status ficaram mais escuros no tema claro.
- **Aviso de versão nova unificado:** o aviso agora já mostra o que mudou na versão nova, e ao tocar em "Atualizar agora" o app reinicia direto na versão nova, sem mostrar as novidades de novo.

## Novidades da versão 50
- **Sinal no popup da Agenda:** ao tocar na barra de resumo do dia, cada agendamento que tem sinal mostra "Sinal R$ X" em letra pequena abaixo do serviço — só quando houver sinal.

## Novidades da versão 49
- **Barra de rolagem removida:** a barra cinza da direita não aparece mais em nenhuma tela nem nos modais — a rolagem continua funcionando normalmente com o toque, a roda do mouse e o teclado.
- **Sinal no cartão da Agenda:** ao expandir um agendamento que tem sinal, aparece o selo "Sinal R$ X" ao lado do "Resta" — só quando houver sinal.

## Novidades da versão 48
- **Editar a data do recebimento:** toque em um recebimento nas Movimentações do Financeiro para corrigir a data — os totais (Saldo de hoje, Recebido no mês e Recebido por forma) passam a usar a data corrigida. Data futura é recusada.
- **Data no detalhe do agendamento:** cada pagamento agora mostra também a sua data.

## Novidades da versão 47
- **Sinal no agendamento:** ao criar um agendamento, informe o valor do sinal e a forma de pagamento — o restante aparece na hora, e o sinal já entra como pago no detalhe e no Financeiro.
- **Edição sem duplicar:** ao editar um agendamento, o sinal já pago aparece como informação — novos pagamentos continuam em "Registrar pagamento" no detalhe.

## Novidades da versão 46
- **Aviso de versão nova com o app aberto:** quando sair uma atualização enquanto você está usando o app, aparece um aviso com "Atualizar agora" ou "Depois" — não precisa mais fechar e abrir o app para saber que tem versão nova.

## Novidades da versão 45
- **Saldo de hoje clicável:** toque no saldo do Início para abrir o Financeiro, onde os recebimentos de hoje aparecem no topo das Movimentações.

## Novidades da versão 44
- **Aviso "Precisa de atenção" com toque por parte:** na Gestão, cada contador do aviso leva à sua lista — "para retorno" abre Clientes com o filtro "Para retornar" já aplicado, "pendentes" abre a Agenda com os pendentes e "em falta" abre o Estoque.

## Novidades da versão 43
- **Novo visual da tela de Clientes:** linhas compactas com foto, selo de status, telefone, serviço e último atendimento, botão rápido de WhatsApp na linha e filtro "Para retornar" com contador — toque na cliente para ver as ações (Mensagem, Agendar, Histórico, Editar, Anamnese, Inativar).
- **Resumo de clientes com "para retornar"** e filtros de aniversariantes com contador.
- **Textos dourados e âmbar da Gestão mais legíveis:** o dourado do topo agora é mais claro sobre o verde, os rótulos do faturamento ficaram brancos e o âmbar de aviso ficou mais escuro no tema claro.

## Novidades da versão 42
- **Novo visual da tela da Agenda:** nome completo sem cortar, serviço visível no cartão fechado, hora só na lateral com a duração embaixo, rótulos de Tarde e Noite mais leves e linha "AGORA" marcando a hora atual.
- **Linha "AGORA" só no dia de hoje:** aparece na posição da hora atual dentro da grade; em outros dias ela não aparece.
- **Novo visual da tela da Gestão:** faturamento do mês com comparação com o mês anterior, 4 números no topo (atendimentos, clientes, ticket médio, a receber), aviso "Precisa de atenção" com pendentes, retornos e estoque em falta, menu com ícones, desempenho do mês e os mesmos 6 gráficos.
- **Nenhum dado foi removido da Gestão:** todos os números, gráficos, equipe e atalhos continuam iguais — só o visual mudou.

## Novidades da versão 41
- **Novo visual da tela de Novo agendamento:** seções organizadas (Cliente, Serviços, Produtos usados, Data e horário, Lembrete), cartão do cliente com foto e telefone, horários livres como botões, atalhos de duração (30min, 1h, 1h30, 2h) e WhatsApp como chavinha, com o total sempre visível na barra fixa.
- **Preço e duração continuam editáveis:** os atalhos só preenchem os valores, e o seletor de horário completo continua disponível para qualquer horário.

## Novidades da versão 40
- **Rótulo do aviso corrigido:** em Configurações › Notificações, o aviso de atendimento atrasado/em andamento agora deixa claro que o atendimento atrasado repete a cada 2 minutos e que o atendimento em andamento sem conclusão avisa uma só vez após o fim previsto.

## Novidades da versão 39
- **Aviso de atendimento em andamento só depois do fim previsto:** quando o atendimento continua "Em andamento" depois do horário previsto de término (início + duração), o app avisa uma só vez para concluir ou cancelar — antes ele repetia a cada 2 minutos desde o início do atendimento.

## Novidades da versão 38
- **Selo de status colorido no popup da Agenda:** ao tocar na barra de resumo do dia, cada agendamento mostra o selo com a cor do próprio status (Agendado, Confirmado, Pendente, Em andamento, Concluído, Cancelado ou Falta) — a mesma cor do chip do cartão e do calendário mensal.

## Novidades da versão 37
- **Balão de horários livres removido:** a Agenda não mostra mais o cartão "Horários livres". Os horários livres continuam aparecendo na linha do tempo ("Livre · toque para agendar") e no seletor de horário ao criar ou remarcar um agendamento.

## Novidades da versão 36
- **Status sem duplicar:** ao abrir o cartão do agendamento, o status aparece uma só vez, no detalhe expandido — o chip pequeno do cartão fechado fica escondido enquanto ele está aberto.
- **Chip de status menor:** o status no cartão fechado ficou menor e mais discreto, sem mudar o tamanho da tag de status do detalhe expandido.

## Novidades da versão 35
- **Status no cartão fechado:** agora dá para ver o status do agendamento (Agendado, Confirmado, Em andamento, Concluído, Cancelado, Falta ou Pendente) sem abrir o cartão. Quando o horário já passou e o atendimento ainda está aberto, o cartão mostra "Atrasado" em vermelho.
- **Atendimento em andamento pisca em verde:** quando o atendimento começa, o cartão pulsa suavemente em verde, para você ver de longe que já começou.
- **Atendimento esquecido aberto pisca em amarelo:** se o atendimento continua "Em andamento" depois do horário previsto de término, o cartão passa a pulsar suavemente em amarelo — o aviso aparece sozinho, sem precisar recarregar o app.

## Novidades da versão 34
- **Reconexão automática com a nuvem:** se o app abriu sem internet, agora ele reconecta sozinho quando a internet volta — sem precisar fechar e reabrir o app. A sessão do Google já logada é restaurada e a sincronização volta (bolinha verde) sozinha. Quem nunca entrou com o Google continua precisando tocar em "Entrar com Google" em Configurações.
- **Toque único no cartão do agendamento:** tocar em qualquer lugar do cartão (nome, hora, valor ou setinha) agora abre o detalhe e os botões de ação ao mesmo tempo; tocar de novo fecha os dois. A setinha continua girando para indicar que o cartão está aberto.
- **Atualização com um toque:** quando há uma versão nova do app, aparece um aviso com OK — ao tocar em OK, o app recarrega sozinho já na versão nova, sem precisar fechar e reabrir.

## Novidades da versão 33
- **O app não volta mais para o topo:** quando a nuvem atualiza, quando você volta de outra tela ou quando o app recarrega (nova versão ou app fechado em segundo plano), você continua na mesma tela e na mesma posição da rolagem.

## Novidades da versão 32
- **Mês no calendário mensal:** com o calendário aberto, o cabeçalho agora mostra o mês e o ano (ex.: "Dezembro 2026") em destaque, entre as setas. O deslize para mudar o mês continua funcionando.

## Novidades da versão 31
- **Visão mensal da Agenda com os nomes das clientes:** no calendário mensal, cada dia mostra os nomes de quem tem agendamento (ordenados por horário, até 3 nomes por dia e "+N" quando há mais), com a cor do status de cada um. Cancelados e faltas não aparecem. Tocar num dia continua levando para aquele dia.

## Novidades da versão 30
- **Correções de segurança da sincronização:** um aparelho novo (ou reinstalado) não apaga mais a configuração do estúdio na primeira sincronização — nome, telefone, endereço, chave Pix, cor e horários da nuvem passam a vencer sobre os dados de exemplo do aparelho novo. Se a leitura da nuvem falhar, o envio daquela seção é pulado em vez de gravar sem mesclar, e os envios agora rodam em fila (sem duas execuções ao mesmo tempo). Mudanças remotas que chegam durante um envio não são mais descartadas: a seção é revisitada quando o envio termina. O `nucleo` passa a usar o mesmo merge 3 vias das outras seções, e conflitos de edição simultânea ficam registrados (no histórico do agendamento, ou na lista de conflitos locais).
- **Restaurar backup com "Substituir todos os dados" agora mostra a comparação antes de confirmar:** quantos clientes e agendamentos o backup tem vs. quantos existem hoje (na nuvem, quando disponível, ou neste aparelho) e quantos itens seriam apagados — com confirmação explícita. O import também valida as entradas (clientes precisam ter id e nome; agendamentos, id, data e hora) e recusa o arquivo quando a maioria é inválida.
- **Agendamentos arquivados com saldo voltam a aceitar pagamento:** pagar, ver detalhes, avisar, mudar status e excluir agora funcionam também para agendamentos arquivados (mais de 90 dias).
- **Serviço com ponto no nome não trava mais a sincronização:** o nome é recusado no cadastro (`. / # [ ]`) com aviso, e nomes inválidos vindos de backup não derrubam mais o envio da seção de serviços.
- **PIN e senha com proteção mais forte:** a senha e o PIN passam a usar PBKDF2 (WebCrypto, 100 mil iterações, salt por aparelho). Quem já tem PIN/senha valida uma vez com o hash antigo e migra sozinho, sem precisar trocar nada.
- **Comissão sobre o recebido:** a comissão do profissional agora é calculada sobre o valor efetivamente recebido, alocado proporcionalmente aos serviços (produtos não entram), em vez do valor total do atendimento.
- **"Avisar" só marca como enviado depois da confirmação:** ao abrir o WhatsApp o agendamento fica como "Aviso aberto"; ao tocar de novo, o app pergunta se o lembrete já foi enviado antes de marcar como "Avisado".
- **Campanha com preço acima do normal pede confirmação,** e preço negativo não é mais aceito no formulário de agendamento.
- **Fotos de cliente:** quando os dois aparelhos têm fotos diferentes, vence a mais recente (por data); renomear um serviço agora atualiza também a lista de serviços da cliente.
- **Ajustes de detalhes:** seletor de hora não transforma mais 09:58 em 09:00 (vira 10:00); o "amanhã" do lembrete compara a data em vez das horas decorridas; bloqueios sobrepostos são recusados; o texto de notificações só promete aviso com o app fechado quando há app nativo (no navegador, explica que funciona com o app aberto); o app recalcula o dia/mês ao voltar ao primeiro plano; a tela de notificações mostra quantos avisos ficaram fora do limite de agendamento; o backup pode ser exportado sem os dados de saúde da anamnese (com aviso na tela de backup); o PDF de relatório/anamnese não falha mais em silêncio; e a ocupação da agenda não erra mais em períodos maiores que 800 dias. Também foram removidos ~67 KB de imagem e código morto, e a busca de clientes e os cálculos do Financeiro ficaram mais rápidos.

## Novidades da versão 29
- **Novo modelo da Story da campanha (Modelo A):** a arte gerada em "Gerar story" agora tem fundo em gradiente roxo forte (#6d28d9 → #a78bfa) com círculos, confetes e galhos decorativos, logo do estúdio em círculo no topo, cartão branco central com o título da campanha num selo roxo, serviço, categoria, preço antigo riscado, preço promocional gigante em roxo e validade. O selo amarelo "-N% OFF" inclinado no canto do cartão é calculado do preço normal vs. o preço da campanha (ex.: de R$ 150 por R$ 130 = -13%) e só aparece quando há desconto. O botão "Agende pelo WhatsApp" ficou verde com o ícone do WhatsApp, e telefone e endereço continuam no rodapé quando preenchidos. Quando o conteúdo é longo (título, serviço ou destaque com 2 linhas), o desenho se compacta sozinho para caber tudo na imagem 1080×1920.

## Novidades da versão 28
- **Comprovante de atendimento em formato de nota de bobina:** o botão "Comprovante" (em atendimentos Concluídos) agora gera uma imagem de cupom térmico — papel branco estreito com borda serrilhada em cima e embaixo, logo do estúdio em círculo com anel roxo, nome do estúdio e subtítulo "— NAIL DESIGN —", data e hora, cliente, serviços com preço alinhado à direita, produtos, total em destaque, forma de pagamento e valor pago, carimbo "★ QUITADO ★" quando não há saldo (ou "Saldo: R$ X" quando há), e "Obrigado pela preferência! / Até a próxima. Volte sempre! 💅" no final. A pré-visualização oferece "Compartilhar no WhatsApp" (compartilha a imagem; se o aparelho não suportar, baixa a imagem para anexar) e "Copiar texto" (o texto do comprovante, como alternativa). O envio fica registrado no histórico do atendimento.

## Novidades da versão 27
- **Busca de clientes sem perder o foco:** ao pesquisar um cliente, a sincronização com a nuvem não tira mais o foco do campo de busca — o texto digitado e a posição do cursor são mantidos, e dá para continuar digitando sem interrupção.

## Novidades da versão 26
- **Cores por categoria em Serviços e preços:** cada categoria agora tem sua cor — Aplicação em roxo (a cor do estúdio), Manutenção em verde, Extras em âmbar e Geral em azul — aplicada ao título da categoria e a uma borda colorida em cada serviço. Funciona no modo claro e no escuro. Uma categoria nova criada depois ganha uma cor automaticamente.
- **Crédito do desenvolvedor:** no fim de Configurações, logo abaixo da versão, aparece "Desenvolvido por Bruno Lima".

## Novidades da versão 25
- **Menu em vidro (Glass):** o menu de navegação agora pode ter estilo vidro fosco (fundo translúcido com desfoque). Ative ou desative em Configurações › Aparência › "Menu em vidro (Glass)". A escolha é a mesma em todos os aparelhos (sincroniza como a cor). Por padrão vem desligado, mantendo a barra em gradiente como antes.
- **Fundo / papel de parede:** em Configurações › Aparência, dá para definir um fundo com imagem da galeria do aparelho ou colando o link de uma imagem, e remover quando quiser. O fundo fica atrás do conteúdo com um véu da cor do tema por cima, para o texto continuar legível no claro e no escuro. Vale só para o aparelho onde foi definido (não sincroniza).
- **Aviso de novidades:** quando o app atualiza, na primeira abertura aparece uma janela com a versão nova e o que mudou. Ela aparece só uma vez por atualização (por aparelho); depois de fechar, só volta na próxima versão.

## Novidades da versão 24
- **Agendamentos do dia numa janela:** na Agenda, tocar na barra de resumo (quantidade de agendamentos e total) agora abre uma janela bonita com a lista daquele dia (ou do período selecionado): hora, cliente, serviço, valor e selo de status. Tocar num agendamento abre o detalhe dele. Tocar fora da janela (ou no botão "Fechar") fecha e volta à listagem normal. Nada mais mudou na Agenda.

## Novidades da versão 23
- **Folga passada aparece como concluída:** na tela de Horários, a folga (bloqueio) cuja data já passou agora fica opaca, com o selo "Concluído" — fica claro que ela já finalizou. A folga de hoje e as futuras continuam com a aparência normal de ativas. A folga passada continua na lista e pode ser removida; nada é apagado automaticamente.

## Novidades da versão 22
- **Servidor de WhatsApp removido:** a configuração do servidor, o "Conectar número" (QR/código) e o chat do WhatsApp dentro do app foram removidos — esse recurso não será usado. O aviso manual continua como antes: o botão "Avisar" mostra a mensagem pré-programada e abre o WhatsApp da cliente (wa.me) com o texto pronto para enviar.
- **Agenda com mais respiro:** o calendário da semana agora fica mais afastado do título da tela.
- **Busca de cliente sem sumir atrás do teclado:** ao criar um novo agendamento e pesquisar a cliente, os resultados agora ficam visíveis enquanto o teclado está aberto.
- **Cartão do agendamento colapsado:** na linha do tempo, o cartão mostra só hora, cliente e valor; uma setinha expande os detalhes (foto, selos, serviços, duração). O horário ao lado do cartão ficou mais compacto.
- **Mensagem do "Avisar" com o tempo que falta:** novo marcador {falta} no modelo de lembrete — a mensagem já vem com o tempo que falta ("daqui a 2h30", "daqui a 30 minutos", "amanhã", "daqui a 2 dias"). Funciona também em modelos personalizados (basta incluir {falta} no texto).

## Novidades da versão 21
- **Lembrete automático no WhatsApp removido:** o envio automático (véspera/manhã) foi retirado a pedido do estúdio — sem hospedagem, sem servidor ligado. O aviso manual continua como antes: o botão "Avisar" mostra a mensagem pré-programada e abre o WhatsApp da cliente (wa.me) com o texto pronto para enviar. A configuração do servidor e o chat do WhatsApp dentro do app continuam lá.

## Novidades da versão 20
- **Arquivamento automático:** agendamentos concluídos, cancelados ou com falta há mais de 90 dias vão para um arquivo separado, para a agenda não estourar o limite da nuvem. Relatórios e histórico da cliente continuam funcionando. Também há um botão em Configurações para arquivar na hora.
- **Despesa fixa de verdade:** a despesa marcada como fixa agora aparece todo mês, até ser excluída.
- **Lembrete automático no WhatsApp:** com o servidor de WhatsApp conectado, o app avisa a cliente sozinho na véspera, na manhã do atendimento ou nos dois (opção em Configurações › WhatsApp).
- **Alarmes corrigidos:** os avisos agora cobrem os próximos atendimentos sem deixar os do fim do mês de fora.
- **Relatórios:** o faturamento passou a ser o valor dos atendimentos concluídos (antes era igual ao recebido), e o ticket médio e o lucro acompanham.
- **Mais rápido no celular:** o app só grava os dados quando eles mudam, com uma pequena espera, em vez de gravar tudo a cada toque.
- **Previsão de manutenção:** a data de retorno anotada na ficha técnica da cliente agora aparece no "Precisam de atenção" da Início, e a ficha aparece dentro do agendamento.
- **Clientes:** a lista mostra 50 por vez (botão "Ver mais") e a busca também acha pelo telefone.
- **Estoque:** nova lista de movimentações (entradas e saídas) dentro da tela de Estoque.
- **Gestão mais limpa:** os atalhos de Pacotes e da Página de agendamento (que não existiam de verdade) foram removidos.
- **Valores sempre com 2 casas decimais.**

## O que tem
Agenda em linha do tempo, clientes (foto, VIP, anamnese em PDF, ficha técnica com previsão de manutenção), serviços e campanhas (com arte para Stories), financeiro (caixa, a receber, despesas fixas que repetem todo mês e parceladas),
estoque com dose por atendimento e histórico de movimentações, equipe e comissões, relatórios com período e exportação em PDF, lembrete pelo botão Avisar (já com o tempo que falta) e comprovante por WhatsApp, alarmes de atendimento, tema claro/escuro, bloqueio por PIN ou padrão, sincronização na nuvem com login do Google e backup em arquivo.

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
Os dados ficam guardados no navegador do aparelho (localStorage) e, com login do Google, sincronizam na nuvem (Firebase) para ficarem iguais em todos os aparelhos. Agendamentos antigos (concluídos, cancelados ou com falta há mais de 90 dias) são arquivados automaticamente para a agenda não crescer sem limite.
Use **Configurações > Dados e backup > Exportar** com frequência. Limpar os dados do navegador apaga a cópia local; o backup em arquivo restaura tudo (mesclar ou substituir).

## Segurança
Não envie para o GitHub chaves de assinatura (`.jks`), chaves da App Store (`.p8`) nem backups com dados de clientes.
