# Validação zero-código do Radar — 23/12/2026

> Opção 2 aprovada por Michel em 23/12/2026. Pesquisa **sem código e sem contas novas** sobre as frentes vivas de [`RADAR_IDEIAS_FASE_2.md`](RADAR_IDEIAS_FASE_2.md). Nada aqui autoriza construção antes dos checkpoints de 13/01 e 06/02/2027.

## Fontes e limites

- **Shopify App Store:** busca pública `apps.shopify.com/search` lida por HTTP em 23/12 (nome, nota, nº de avaliações e plano dos 8 primeiros resultados). Contagens lidas do HTML do cartão; um valor isolado parece erro de leitura (`RetentionFlow` com 51.858 avaliações em uma busca e 15 em outra) e foi ignorado.
- **Etsy:** a busca da Etsy não foi raspada (proteção anti-robô). Faixas de preço vêm de resumos de busca web com links para anúncios Etsy — servem como sinal, **não** como contagem confiável. A contagem real fica para o Muse (protocolo na seção 4), como foi feito em 22/12.

## 1. Planilhas perenes na Etsy (mesma loja `TaxSheetStudioCo`)

| Candidato | Preço observado na Etsy | Leitura | Veredito provisório |
| :--- | :--- | :--- | :--- |
| Cleaning Business Command Center | US\$ 7–15 (descontos de 25–50% são comuns) | Nicho consolidado; os vencedores já combinam calculadora de orçamento por cômodo + agenda + receitas/despesas | 🟡 Candidato #1, mas a US\$ 12,99–14,99, não US\$ 29 |
| Shopify / TikTok Shop / Etsy Profit & Landed Cost | US\$ 10–30, muitos pacotes multicanal | Concorrência alta; diferencial possível em custo de importação (tarifas, MPF/HMF) — conhecimento já usado no Actor HTS | 🟡 Candidato #2 (sinergia com Actor Shopify e HTS) |
| HVAC / Electrical / Handyman Job Costing | US\$ 4–8 (orçamento simples) e US\$ 10–25 (job costing completo); nichos de tabela de preços HVAC US\$ 20–99 | Mercado fragmentado; reclamação recorrente: planilhas grandes demais ou feitas no Excel que quebram no Google Sheets | 🟡 Candidato #3 |
| Airbnb Co-Host & Schedule E | Alternativas gratuitas fortes (Stessa, Lodgify, blogs) | Concorre com software grátis que importa transações | 🔻 Rebaixado |
| Etsy Seller Finance & Fees | US\$ 9–19 (pesquisa 16/12) | Público é vendedor Etsy, muito servido por planilhas baratas | 🔻 Rebaixado (só como bônus de pacote) |

**Correção de premissa:** o estudo de nov/2026 previa US\$ 24–39 para os perenes. O mercado observado está em **US\$ 7–25**. Planejar com US\$ 12,99–14,99 (mesmo patamar dos produtos A e B) e pacote de 2 em US\$ 19,99.

## 2. App nativo na Shopify App Store (Ideia G e Shortlist #2)

| Ângulo / busca | O que aparece no topo | Leitura | Veredito |
| :--- | :--- | :--- | :--- |
| *pixel audit*, *pixel checker*, *tracking audit* | Instaladores de pixel Meta/TikTok gratuitos (45–253 avaliações) e apps de rastreio de pedidos (milhares de avaliações) | Não existe categoria de “auditoria de pixel”; a busca é dominada por apps grátis de instalação | ❌ Descartar app de auditoria de pixels (confirma o resultado fraco do ShopPulse) |
| *churn prediction*, *customer churn* | Poucos apps diretos e quase sem avaliações (Miko AI 1, enComm 2, Retain AI 17 com nota 3,9) | Pouca oferta, mas também nenhum sinal de demanda; retenção é dominada por Klaviyo/plataformas de e-mail | 🔻 Rebaixar |
| *reorder reminder* | 7+ apps pequenos (1–62 avaliações), quase todos grátis | Saturado e sem preço | ❌ Descartar |
| *return fraud*, *refund abuse*, *serial returners* | Concorrente direto **Return Radar: Abuse Scoring** (25 avaliações, nota 5,0; planos US\$ 0 / 39 / 99 / 249 por mês); também Blox (23), Helios (8), FairGate (3); grandes de devolução (Loop 457, ReturnGO) e antifraude (Signifyd, SEON) | Único ângulo com **preço validado por concorrente** (US\$ 39–249/mês) e oferta ainda rasa | 🟡 Manter apenas este ângulo vivo |

**Leitura de sócio:** se a Ideia G voltar depois de 06/02, deve ser **só pontuação de abuso de devolução/reembolso**, não churn nem lembrete de recompra. O Return Radar já ocupa o posicionamento (plano grátis de auditoria de 12 meses, modo sombra, orientação de conformidade na UE), então entrar exigiria diferencial claro — por exemplo, foco em lojas pequenas dos EUA, preço de entrada menor ou integração com o app de devoluções que o lojista já usa. Esforço continua em 40–80 h (OAuth, webhooks GDPR, cobrança e revisão da Shopify).

## 3. Decisão (aprovada por Michel em 23/12/2026)

1. **Etsy perene:** fila = Cleaning (#1) → Profit & Landed Cost (#2) → HVAC Job Costing (#3). Airbnb e Etsy Seller Finance saem da fila principal.
2. **App Shopify:** descartar os ângulos de pixel, churn e recompra; manter só abuso de devolução como candidato pós-06/02.
3. **Nada é construído antes de 13/01 (Etsy) e 06/02/2027.**

## 4. Protocolo para o Muse (contagem real na Etsy, 15–20 min)

Para cada termo, pesquisar em etsy.com (navegador normal, logado ou não) e anotar:

- **Termos:** `cleaning business spreadsheet`, `cleaning quote calculator`, `shopify profit tracker`, `landed cost calculator`, `handyman estimate template`, `job costing spreadsheet`.
- **Anotar por termo:** total de resultados exibido; nº de avaliações da **loja** dos 3 primeiros anúncios orgânicos (ignorar “Anúncio”); preço dos 10 primeiros; quantos têm selo *Bestseller*; se algum dos 10 primeiros é planilha feita para Google Sheets com link `/copy`.
- **Regra de leitura:** termo com topo fraco (3 primeiros com < 100 avaliações de loja ou sem planilha dedicada) = boa porta de entrada, como foi *quarterly tax estimator* em 22/12.
- **Quando:** junto da revisão de 13/01/2027 (não é urgente; a decisão só vale depois de 06/02).

## Tabela de atividades

| Atividade | Status |
| :--- | :--- |
| Ler a Shopify App Store nas buscas de pixel, churn, recompra e abuso de devolução | ✅ 23/12 |
| Levantar faixas de preço Etsy dos 5 candidatos perenes (sinal, via busca web) | ✅ 23/12 |
| Contagem real de concorrência Etsy pelo Muse (protocolo da seção 4) | ⬜ até 13/01/2027 |
| Michel aprovar a fila e os descartes propostos na seção 3 | ✅ 23/12 |
| Repacote MCPize/RapidAPI e extensão VS Code Oracle/SQL | ⬜ pós-06/02 (não pesquisados nesta rodada) |
