# Kostta Loja

Aplicativo de loja do Mercado Kostta. Arquivo único (`index.html`), roda no celular como aplicativo instalado, funciona sem sinal e compartilha o que importa pela nuvem.

- **Aplicativo:** https://kostta-loja.github.io/
- **Repositório:** https://github.com/kostta-loja/kostta-loja.github.io
- **Versão:** 2026.12.11av (confira em Mais → Ajustes) · cache `kostta-v76`
- **Banco:** Supabase, projeto `kostta-loja` (`ydaqaktlwjhsxidivibv`)

## O que ele faz

Quatro abas na barra de baixo:

| Aba | Para quê |
|---|---|
| **Pedidos** | Montar o pedido de compra. Lê o PDF do fornecedor, ou item a item pelo código de barras. |
| **Conferir** | Receber a mercadoria: cruza a NF-e com o pedido e com a Grade do ERP e aponta o que está fora. |
| **Liberar** | Fila do que está parado esperando um ajuste da retaguarda para poder ir à gôndola. |
| **Validade** | Prevenção de perdas: produto perto do vencimento e a ação para não virar prejuízo. |
| **Mais** | Modo Blecaute (venda sem energia), Histórico de compras, Grade do ERP e Ajustes. |

Ao abrir, o app mostra a marca, a barra de abas e **um cartão com a fila de liberação**: quantos produtos estão parados esperando a retaguarda e há quanto tempo o mais antigo espera. Um toque leva para a aba Liberar. Embaixo dele, quando houver, o cartão dos produtos perto do vencimento. Depois de **3 minutos parado**, o app volta sozinho para essa tela: entre um uso e outro ele vira um painel da fila. Nada se perde — o pedido em andamento continua onde estava, é só tocar na aba. A única exceção é o PDF compartilhado do WhatsApp, que já cai direto em **Pedidos** com o pedido lido.

---

## 1. Pedidos

Todo pedido começa por **Loja** e **prazo de pagamento**. O fornecedor é digitado ou lido do PDF.

### PDF do fornecedor (modo padrão)

O app lê a tabela do PDF e monta o pedido. Como ele acerta:

- **Guarda a posição de cada pedaço de texto**, em vez de achatar o PDF em linhas. Descrição que quebra em duas linhas continua ligada aos seus números.
- **Descobre as colunas pelos vãos verticais** da tabela e lê o cabeçalho para saber o que é cada uma.
- **A aritmética decide:** o app testa as combinações de colunas até achar aquela em que *quantidade × preço = total* em cada linha, e confere a soma contra o total impresso no pedido. É isso que separa leitura confiável de palpite.
- **Dois formatos de número** convivem (`1.234,56` e `1,234.56`); o app descobre qual é pela própria conta.
- **PDF girado 90°** é detectado e desvirado.
- **Várias páginas:** o cabeçalho só existe na primeira; as demais herdam as colunas dela.

### Dados do pedido

**Loja, Fornecedor e Prazo** ficam num bloco destacado logo abaixo dos botões de leitura — é onde você completa o que o PDF não trouxe. Enquanto faltar algo, o bloco fica com borda laranja e diz o que falta; completo, ele recua para o cinza.

### A lista de pedidos

Vem **recolhida**: a tela fica limpa e um toque em **Ver pedidos** abre. Dentro, **Recebidos** e **Quarentena** são seções próprias, também recolhidas.

Tocar num pedido abre o detalhe — isso vale para qualquer status, e serve para consultar sem mexer.

| Status | O que dá para fazer |
|---|---|
| **Aberto** | **editar itens**: o pedido volta para a tela de montagem; ao salvar, ele é atualizado, não vira pedido novo, e passa a mostrar a etiqueta **editado** |
| **Aguardando NF** em diante | só leitura. Para mexer, use **voltar para aberto** — o app confirma antes, para a mudança ser consciente |

### Quarentena

Pedido de teste não precisa ser apagado: **mandar para a quarentena** tira ele da lista e das contas, e ele continua guardado para consulta. Em **Arrumar a lista** dá para marcar vários de uma vez e mandar todos juntos. Voltar é um toque. A quarentena acompanha as quatro lojas pela nuvem.

### Fornecedor novo? É só ler

**O app não precisa conhecer o fornecedor para ler o PDF.** A leitura é geométrica: ele acha a tabela pela posição do texto na página e confirma as colunas pela aritmética (quantidade × preço = total em pelo menos 80% das linhas). Fornecedor inédito é lido na primeira vez, igual aos outros.

Nem todo pedido vem em tabela. Quando não vem, o app tenta uma segunda leitura, por blocos, que cobre três formatos comuns:

| Formato | Como é | Exemplo |
|---|---|---|
| **Ficha rotulada** | cada produto é um bloco de `rótulo: valor` | `SKU: 12246308 · EAN: … · Valor unitário: R$ 4,13 · Total: R$ 16,52` |
| **Expressão** | o produto numa linha, a conta na seguinte | `1,98 * 10,73 = R$ 21,24` |
| **Código e quantidade** | só código, produto e quantidade, sem preço | `26119 IOG NATURAL INTEGRAL CP 165G` / `1,98` |

Em todos eles a aritmética continua decidindo: o app testa qual campo é a quantidade e qual é o preço pela conta que fecha.

### Preencher os custos

Quando o pedido vem sem preço — ou alguma linha fica em branco — aparece **Preencher os custos (N)** acima dos botões. Ele abre a lista só dos itens que faltam, um campo por linha: digite e toque em **seguir** no teclado para ir ao próximo, sem abrir e fechar cada item. Quem já foi comprado antes nesta loja traz o botão **último R$ X**, que preenche em um toque. O total do pedido vai se atualizando enquanto você digita, e o que ficar em branco continua sem custo — o preço entra na conferência da nota.

Cabeçalho espalhado em várias linhas (`Preço / unitário / bruto` um sobre o outro) também é tratado, e o app compara a soma com **Valor produtos** quando o PDF traz esse campo — é o número que corresponde às linhas, ao contrário do "Valor total", que já inclui ST e desconto. Quando só há o valor total, o app procura a ST nas colunas e diz quanto dela entrou na diferença.

Tabela com **sub-linha de detalhe** (`Emb.:`, `NCM:`, `Cod. Barras:`) também é tratada: essas linhas saem da grade de colunas, e o **código de barras delas é aproveitado** para reconhecer o produto na Grade.

O que o histórico muda é só a **conferência**: sem layout guardado o app pede para você conferir item a item antes de salvar; com dois pedidos lidos corretamente, ele dispensa.

Abaixo do botão de ler o PDF fica a lista **fornecedores com a leitura aprendida**, mostrando quantos pedidos cada um já teve, quantos fecharam a conta e quais já entram **direto**. O ✕ esquece um layout, caso ele tenha aprendido errado — o app reaprende no PDF seguinte.

### Ensinar o app a ler um PDF

Quando a leitura falha, aparece **Ensinar o app a ler este PDF**. Ele mostra as linhas da primeira página, com as prováveis em negrito, e pede um toque na que é o **cabeçalho da tabela** — aquela com Produto, Descrição, Qtde, Preço. O app relê a partir dali na hora.

Deu certo? Ajuste o que precisar em **Conferir as colunas** e toque em **Salvar o layout deste fornecedor**. Dessa vez o app guarda também **o texto do cabeçalho**, então o próximo pedido desse fornecedor é lido sozinho — e o layout vale para as quatro lojas, porque sobe para a nuvem.

Não deu? Toque em outra linha e tente de novo; o botão continua ali.

Sobra o caso em que o pedido **não é uma tabela** e nenhum cabeçalho existe para apontar — ou é foto de papel digitalizado. Aí use **O PDF não funcionou → Copiar para suporte**: esse arquivo precisa ser visto por quem mantém o app.

### Layout por fornecedor

Na primeira vez, confira em **Conferir as colunas** e toque em **Salvar o layout deste fornecedor**. O perfil guarda, por CNPJ (ou pelo nome, quando o PDF não traz o CNPJ do emitente): o papel de cada coluna, o formato numérico e quantas vezes a conta fechou. Da segunda vez em diante o pedido entra pronto; depois de dois pedidos com tudo fechando, o app dispensa a conferência item a item.

### Dicionário de produtos

Cada item confirmado fica gravado ligando **o código e a descrição que o fornecedor usa** ao produto da Grade. Na leitura seguinte o app tenta, nesta ordem: EAN → código do fornecedor → descrição exata → descrição parecida. Layouts e dicionário sobem para a nuvem e valem para as quatro lojas.

### Quem é o fornecedor

O app descarta o CNPJ do cliente (reconhece "Cliente:", "Destinatário", "Dados do cliente"), valida o dígito verificador para não confundir número de pedido com CNPJ, e **aprende os CNPJs do grupo** para ignorá-los nos próximos arquivos. Se o nome vier de palpite, pergunta antes de salvar. Depois de salvo, corrija em **renomear fornecedor** no histórico — isso corrige junto o layout guardado.

### Manual

Leitura do código de barras ou busca na Grade por nome e código, com preço, EAN e histórico de compra do produto.

### Acrescentar item ao pedido lido do PDF

Faltou um item no PDF, ou o comprador quer somar algo à mão? **Acrescentar item** abre, logo abaixo do botão, o **leitor de código de barras** e a busca na Grade, **sem sair do modo PDF** e sem apagar o que já foi lido. É o caminho para completar o pedido, não para refazê-lo.

**O PDF não funcionou** é o socorro: colar o texto do pedido, ler a foto ou copiar o arquivo para o suporte.

### Troca / bonificação

Item acertado na negociação para vir **bonificado na nota** é marcado no próprio item, em **Troca / bonificação**. A partir daí:

- Fica em destaque na lista do pedido (etiqueta **TROCA**, barra laranja) e **não entra no total** — você não vai pagar por ele.
- O espelho enviado ao fornecedor traz a linha marcada e um bloco **TROCAS COMBINADAS** no fim, para não haver dúvida no faturamento.
- Na chegada da nota, a aba Conferir compara e aponta: **Troca conferida** (veio sem custo, como acertado), **Troca com custo** (a nota cobrou — não lance antes de falar com quem negociou) ou **Troca não veio** (a bonificação não foi faturada).
- Linha da nota com valor zero que *não* estava marcada no pedido aparece como **Bonificado na nota**, para conferir se foi combinada. Em qualquer desses casos o app deixa de reclamar da margem, que não faz sentido com custo zero.

### Chegar com o PDF em um toque

Android, no WhatsApp: segure o PDF → **Compartilhar** → **Kostta Loja**. No iPhone o Safari não permite isso: salve em Arquivos e use **Ler PDF do fornecedor**.

---

## 2. Conferir

Painel com Pedidos e Notas fiscais. Com a nota aberta, a tela vira **uma lista única de itens**:

- **Filtros em chips** com contagem: Pendências (padrão, ajustável em Ajustes), Cadastro, Preço, Nota × pedido, Conferidos, Tudo.
- **Cada linha** mostra o problema mais grave, EAN, código, quantidade × custo e total, com barra colorida pela gravidade.
- **Folha de detalhe** ao tocar: um bloco por problema, cada um com o botão que resolve ali — associar à Grade, informar embalagem, ligar o EAN ao item do pedido, confirmar substituição, aceitar como item a mais, marcar preço ajustado, mandar para Liberar.
- **Rodapé com uma ação só:** *Mandar N para Liberar*, depois *Mandar as N pendências*, depois *Marcar como recebido*.

O confronto é **por produto, não por linha**: os dois lados são somados por código antes de comparar. Substituição de produto é detectada por semelhança de descrição e pode ser confirmada, ligada a outro item ou recusada. O XML das 12 últimas notas fica no aparelho, então a conferência reabre inteira depois de fechar o app.

### Regras de cálculo

Como o app decide o custo, a margem e o status de cada item da nota.

**Cruzamento com a Grade**
- EAN da unidade (`cEANTrib`), depois `cEAN`. EAN-14 (DUN-14) gera o EAN da unidade pelo dígito verificador.
- Sem correspondência: busca manual na Grade por código ou nome, com associação salva por EAN.

**Custo unitário** = (`vProd` + ICMS-ST + IPI) ÷ quantidade tributável. *Somar ICMS-ST e IPI* é parâmetro.
- Unidade de embalagem (Fd, Cx, Display etc.): divide pelas unidades por embalagem, na ordem: valor salvo (manual) > fator da descrição ("x 30", "C/12", "12x500g") > sugestão pelo custo do ERP (exige confirmação) > informar manualmente.
- Unidade em KG: custo por kg × peso por unidade da descrição ("170g"). Item vendido por kg (Grade com "KG", ou peso = caixa) fica em custo por kg. Peso editável (`56`, `56g`, `0,056kg`; `0` = por kg).
- Perfil por fornecedor (CNPJ): Automático, Embalagem ou Unidade. Valores aprendidos são salvos por fornecedor + EAN.

**Margem e preço**
- Lucro sobre a venda = 1 − custo ÷ preço (igual ao "Lucro sobre a venda" do ERP). Markup atual = preço ÷ custo − 1.
- Faixa esperada padrão: **37,5% a 40,5%** (equivale a markup de 60% e margem líquida de 30% a 33% com 7,5 pontos de deduções).
- Preço sugerido = custo × (1 + markup), com arredondamento opcional (final ,90).

**Status do item**

| Status | Condição | Ação |
|---|---|---|
| Cadastrar Item | Não está na Grade | Cadastrar no ERP |
| Informar embalagem | Unidade de embalagem sem fator | Informar unidades por embalagem |
| Ajustar | Lucro abaixo da faixa | Ajustar o preço para o sugerido |
| Atenção | Lucro acima da faixa | Verificar o preço |
| Liberado | Dentro da faixa | Liberar para venda |

**Variação de custo vs ERP:** custo da nota ÷ custo com encargos da Grade. Acima de 1% (parâmetro): subiu ou caiu. Acima de 40%: aviso para conferir unidades. Item com marca "OF" na Grade: aviso de oferta.

**Chave da nota:** confere a chave informada com o XML carregado e avisa se a nota já foi carregada antes (neste aparelho).

---

## 3. Liberar

A fila do que está parado esperando a retaguarda. Entra pela conferência; travam a venda: cadastrar, ajustar preço, margem acima e ajuste de EAN no ERP.

Mostra quantos estão na fila, há quanto tempo está o mais antigo e quantos foram resolvidos hoje com o tempo médio. Cada linha tem **Marcar feito**, **Mandar** (texto pronto para o grupo do WhatsApp) e um ✕ para tirar da fila. Fecha sozinha quando o item é resolvido na própria loja. O contador na aba mostra o total de todas as lojas.

---

## 4. Validade — prevenção de perdas

Produto com validade curta registrado a tempo é dinheiro que volta; esquecido, é prejuízo. A aba existe para cobrar a ação enquanto ainda dá.

**Registrar** leva um toque: leia o código de barras (ou procure na Grade), informe a quantidade e a data de validade. O app já mostra quantos dias faltam e quanto está em risco, usando o custo do produto.

A lista vem ordenada pelo que vence primeiro, com três faixas — **atenção** em 30 dias, **urgente** em 15, **crítico** em 7. Os prazos mudam em **Mais › Ajustes › Alertas de validade**.

Tocando no produto, quatro caminhos:

| Ação | O que acontece |
|---|---|
| **Rebaixar o preço** | Você informa o preço novo e o pedido entra na **fila Liberar**. O Everaldo muda no ERP e marca feito — mesmo caminho dos outros ajustes de preço. |
| **Trocar com o fornecedor** | Anote o fornecedor. Ao montar o próximo pedido dele, o app avisa e inclui o item já marcado como **troca**, para vir bonificado na nota. |
| **Transferir para outra loja** | Escolha a loja de destino. Por ora o app registra a intenção e o valor. |
| **Retirar de circulação** | Produto fora de venda. Vira a perda efetiva — o número que o módulo existe para diminuir. |

### Comprovação com foto

Fornecedor costuma pedir foto para aceitar a troca. Dentro do produto há dois espaços fixos: **data de validade** e **quantidade**. Toque, fotografe, pronto — a foto é reduzida e guardada no aparelho, e sobe para a nuvem quando houver internet. Dá para acrescentar outras fotos se precisar.

Com as duas no lugar, **Mandar para o fornecedor** envia pelo WhatsApp as fotos anexadas e o texto com produto, código, **quantidade, custo unitário e valor total**, validade e data do registro. Na lista o produto passa a mostrar **📷 comprovado**.

No fim, você conclui: vendeu, trocou, transferiu, ou virou perda. O painel soma **em risco**, **recuperado**, **perda** e o **percentual solucionado**. Relatório para o grupo e CSV para a planilha ficam no rodapé da aba.

Tudo sincroniza entre as quatro lojas: o que a Loja 01 registra, a retaguarda e as outras enxergam.

---

## 5. Mais

- **Modo Blecaute** — venda sem energia: lê o código, monta a lista, fecha **tickets** e gera o relatório do movimento. Não emite documento fiscal nem baixa estoque.

### Montar a lista do Blecaute

1. **Ler o código do produto** (câmera ou galeria): EAN-13, EAN-8, UPC, Code 128, Code 39 e ITF. Ou digitar o código de barras ou o código interno; o campo aceita só números e abre o teclado numérico.
2. Cada item entra com **quantidade 1**, editável, aceitando fração (`2,5` para granel). Ler o mesmo produto de novo soma a quantidade e o traz para o topo.
3. **Caixa de seleção** por item: só os marcados entram no total. O **✕** remove o item.
4. **Totalizador**: produtos, itens e total em destaque.

Preço usado: `P.VENDA` da Grade. A lista e os tickets fechados ficam guardados no aparelho e sobrevivem a fechar o app ou ficar sem bateria. O **Exportar CSV** sai com uma linha por item, o número do ticket e a linha de total (`Kostta_blecaute_AAAAMMDD_HHMM.csv`).

### Ticket, forma de pagamento e movimento

Cada venda fechada é um **ticket numerado** (001, 002, 003…) dentro do movimento. Antes de fechar, escolha a **forma de pagamento** nos botões acima — o botão de fechar mostra a escolhida, então o caso comum sai em um toque.

As formas ficam em **Mais › Ajustes › Formas de pagamento** (dinheiro, PIX, débito, crédito, voucher, o que a loja usar). São compartilhadas pelas quatro lojas.

Quando o cliente paga em mais de uma forma, toque em **Dividir o pagamento**: digite o valor de uma delas e toque em **resto** na outra para o app completar. O botão só fecha quando a soma bate com o total do ticket — se faltar ou passar, ele diz quanto. Cada parte entra na forma certa no movimento.

A seção **Movimento** mostra, enquanto a venda acontece: quantos tickets, o **total por forma de pagamento** e o total do movimento. Com isso dá para conferir a gaveta e as maquininhas antes de fechar.

Conferido, **Fechamento do Período** guarda o relatório (tickets, formas, produtos vendidos), manda para a nuvem e **zera o movimento**. O movimento seguinte abre no próximo ticket, começando do 001. Os fechados ficam em **Movimentos fechados**, no fim da tela, com o relatório à mão.
- **Histórico de compras** — por loja, fornecedor e produto: última compra, variação de preço, volume médio e intervalo entre compras.
- **Grade do ERP** — carregar no computador e publicar; os celulares baixam sozinhos.
- **Ajustes** — nuvem, lojas, prazos, faixa de margem, embalagens salvas, o que a tela de Conferir mostra ao abrir, limpar dados de teste.

---

## 6. Instalação

A tela de abertura traz **Instalar app**, diagnóstico embutido (navegador, manifest, ícones, service worker, https) e alternativa por "abrir no Chrome". Fluxo: ler o QR code → instalar → entrar na nuvem → baixar a Grade → usar. Cartaz com QR em `Kostta_Loja_instalacao.pdf`.

Depois de instalar: **Mais → Ajustes → Nuvem** para entrar, e **Configurações → Lojas** para escolher a loja daquele aparelho.

---

## 7. Publicar uma versão nova

> **O repositório é o `kostta-loja/kostta-loja.github.io`.** Existe outro parecido, `kostta-loja/kostta-loja`, que é cópia arquivada e **não publica nada** — subir arquivo nele não muda o app, e o aparelho continua na versão antiga sem dar nenhum erro.

1. Baixe o `.zip` da versão.
2. No repositório **kostta-loja.github.io**, substitua `index.html` e `sw.js` (e `manifest.webmanifest` se tiver mudado).
3. Espere o "pages build and deployment" ficar verde em **Actions** (1 a 3 minutos).
4. Abra o app e confira a versão em **Mais → Ajustes**. Se continuar a anterior, feche e reabra uma vez.

## 8. Banco de dados

Rode cada script uma vez no **SQL Editor** do Supabase:

| Arquivo | Cria |
|---|---|
| `supabase-passo-a-passo.md` | bucket da Grade, `vendas`, `conferencias` |
| `supabase-embalagens.sql` | `embalagens`, `associacoes` |
| `supabase-pedidos.sql` | `pedidos` |
| `supabase-entregas.sql` | `entregas` (histórico de compras) |
| `supabase-liberacoes.sql` | `liberacoes` (fila para a retaguarda) |
| `supabase-layouts.sql` | `layouts` e `dicionario` (leitura de PDF) |
| `supabase-movimento.sql` | `formas_pagamento`, `movimentos` e as colunas de ticket em `vendas` |
| `supabase-validades.sql` | `validades` (prevenção de perdas) |
| `supabase-limpar-testes.sql` | apaga lançamentos de teste, preserva Grade e aprendizado |

`keepalive.yml` (em `.github/workflows/`) mantém o projeto gratuito ativo às segundas e quintas. Os segredos `SUPABASE_URL` e `SUPABASE_KEY` ficam em Settings → Secrets and variables → Actions.

**Segurança:** só a chave *publishable* fica no app, protegida por RLS. A chave `service_role` nunca é usada nem compartilhada.

## 9. Quando algo não funciona

| Sintoma | O que fazer |
|---|---|
| Versão não muda depois de publicar | Espere o Actions ficar verde, feche e reabra o app. |
| "Este PDF não tem texto" | É digitalização. Use "não deu certo?" → Ler foto do pedido. |
| A conta do PDF não fecha | **Conferir as colunas**, corrija o que estiver trocado e salve o layout. |
| Fornecedor com o nome do cliente | Corrija no campo Fornecedor antes de salvar, ou **renomear fornecedor** depois. |
| Fila vazia em outro aparelho | Falta rodar `supabase-liberacoes.sql`, ou entrar na nuvem naquele aparelho. |
| Produto não encontrado na Grade | A Grade pode estar velha: republique pelo computador em Mais → Grade. |
| Compartilhar do WhatsApp não mostra o app | Android: desinstale e instale de novo uma vez. iPhone: não existe, salve em Arquivos. |

## 10. Limitações conhecidas

- Cada aparelho guarda uma cópia local para funcionar sem internet. Grade, pedidos, conferências, histórico, fila, layouts e dicionário são compartilhados pela nuvem; os tickets do Modo Blecaute e os movimentos fechados sobem para a nuvem (`vendas`, `movimentos`) e ficam também no aparelho que os fez.
- PDF digitalizado (foto de papel) não tem texto para extrair: depende de OCR, que erra número em tabela.
- Preço escrito à mão no PDF não é lido; ajuste o custo na linha do item.
- O download do XML no Meu DANFE é manual (o site usa verificação anti-robô).
- Não há conferência de NCM, CEST ou CST: a Grade exportada não traz esses campos.
- A variação de custo compara com o custo com encargos do ERP, que pode incluir frete.
- O XML das notas fica só no aparelho que o carregou (12 últimas). Em outro aparelho a nota aparece na lista, mas o confronto item a item precisa do XML.
- O histórico de compras começa na primeira nota enviada para a nuvem; entregas anteriores ao app não entram.
- Os indicadores da fila (tempo até liberar, resolvido no mesmo dia) só existem a partir do momento em que a retaguarda passa a marcar como feito no app.

## 11. Como as mudanças são testadas

Ambiente em `/tmp/t`: jsdom carregando o `index.html` como navegador, mock HTTP em Python imitando o Supabase, e Playwright com Chromium para conferir em tamanho de celular (Android e iPhone). Toda alteração passa por essa bateria antes de virar pacote.
