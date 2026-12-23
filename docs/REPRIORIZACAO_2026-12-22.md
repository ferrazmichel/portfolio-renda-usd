# Repriorização do portfólio — 22/12/2026

> Aprovada por Michel em 22/12/2026. **Prevalece sobre [`visao-estrategica-2026-12-15.md`](visao-estrategica-2026-12-15.md)** nos pontos de prioridade, foco e cortes. Governança (aprovação de Michel antes de publicar, comunicar ou gastar) continua igual.
> Análise feita pelo GitHub Copilot (modo consultor), com dados públicos da Apify Store coletados em 22/12/2026.

## 1. Correção de premissa

Michel **não é servidor público**: tem contrato **PJ** com a SEFAZ-ES. Não há vedação estatutária. Pontos a confirmar com contador:
- Cláusulas de exclusividade/não concorrência do contrato PJ (os produtos não têm relação com o objeto do contrato).
- Receber em **PF (Carnê-Leão)** ou pela **PJ existente** (CNAE compatível com venda de software/produto digital ao exterior; exportação pode ter tratamento tributário favorável).

## 2. Diagnóstico (fatos)

**Demanda na Apify Store (usuários nos últimos 30 dias, 22/12/2026):**

| Nicho | Usuários/30d | Leitura |
|---|---|---|
| OSHA / openFDA / USAspending / HTS | 2–20 por Actor (nicho inteiro pequeno) | Teto estrutural baixo; nosso HTS (2 usuários) já é dos maiores do nicho |
| FMCSA | 35 (`scrapesage`, 31 mil runs) | Demanda é **lead-gen de transportadoras novas**, não "MCP de risco" |
| Listas de lojas Shopify | ~680 somando os 3 maiores | Demanda real e recorrente |
| Etsy / TikTok Shop / Trustpilot | 1.700–3.100 | Muito maior, porém scraping com manutenção alta |

- **Actors atuais:** nichos com pouca demanda, framing "MCP/risco" em vez de "scraper/leads/API" e preço por linha em consultas que devolvem 1–5 linhas (centavos por run).
- **ShopPulse:** concorre com inspetores gratuitos; o Pro destrava pouco (CSV > 25 linhas); 2 usuários ativos/semana; 0 respostas de 10 agências.
- **HomeEnergyCalcs:** rebaixado no spam update de 8–9/12; 13 sessões orgânicas vs. 5.000/mês exigidas pela Mediavine.
- **Erro do plano de 15/12:** adiou a única frente com **demanda pronta + janela sazonal agora** (Etsy, temporada fiscal dos EUA). Os gatilhos de revisão (fim de fev) chegam com metade da janela perdida.

### 2.1 Verificações do Muse (22/12, dados reais — arquivo local `verificacoes-reais-2026-12-22.md`, fora do repositório)

- **Etsy Brasil:** elegível; Etsy Payments via Payoneer obrigatório; taxa de abertura só aparece logado (relatos US\$ 15–29); Payoneer 3–7 dias úteis.
- **Demanda Etsy:** todos os termos com "mais de 1.000 itens". Incumbentes fortes em *1099 tracker* (3,6 mil avaliações) e *self employed tax tracker* (11,4 mil). **Não existe a lacuna "concorrentes ainda em US\$ 600"** — o US\$ 2.000 já é argumento comum. Termos com topo fraco: *1099 contractor spreadsheet* (83 / sem / sem) e *quarterly tax estimator* (5 / sem / sem). Preço mediano do top 10 ≈ US\$ 8–9.
- **Apify (dez/2026):** 374 pessoas viram a página de detalhe → 17 abriram o input → **1 iniciou**. O problema não é só demanda: as páginas não convertem.
- **ShopPulse:** 3 usuários semanais reais; as 675 instalações/30d são 91% Romênia, sem referrer — tráfego artificial.
- **HomeEnergyCalcs:** 9 impressões e 0 cliques em 14–21/12.

**Consequência:** a Etsy continua sendo a melhor aposta disponível, mas como **exceção limitada** (2 anúncios, teto de tempo e custo), com diferencial funcional (regras de 1099-K, corporações, W-9 e backup withholding) em vez de "regra nova", preço de entrada menor e expectativa de receita reduzida.

## 3. Prioridades (nesta ordem)

### P1 — Etsy: planilhas fiscais para pequenos negócios dos EUA (janela jan–15/abr)

| Produto | Preço | Janela | Status |
|---|---|---|---|
| **A. 2026 1099-NEC Contractor Tracker & W-9 Kit** — título mira *1099 contractor spreadsheet* | US\$ 12,99 (subir após 5 avaliações) | até **01/02/2027** (31/01 cai num domingo) | 🟢 **Publicado em 23/12** (`listing/4647045589`, loja `TaxSheetStudioCo`) |
| **B. Quarterly Tax Estimator + Schedule C Bookkeeping** — título mira *quarterly tax estimator* | US\$ 12,99–14,99 | até 15/04/2027 (estimado Q4/2026 vence 15/01/2027) | 🟢 **Publicado em 23/12** (`listing/4647039170`, loja `TaxSheetStudioCo`; atualizar milhagem 2027 quando IRS publicar) |
| Pacote A+B | US\$ 19,99 | — | PDF combinado, capa 2000×2000 (`v2-final/Bundle-AB/`) e anúncio prontos em [`products/etsy-bundle-ab/LISTING.md`](../products/etsy-bundle-ab/LISTING.md); falta teste anônimo do PDF e publicar |
| Depois de abril: produtos perenes (limpeza, HVAC job costing, Shopify profit) | US\$ 24–39 | ano todo | Backlog |

- **Diferencial:** regras que planilhas genéricas ignoram — exclusão de cartão/PayPal (1099-K), materiais, aluguel; corporações isentas exceto honorários advocatícios; status de W-9 com e-mail pronto; exposição de 24% de backup withholding; contagem regressiva até 01/02/2027. O limite de US\$ 2.000 é requisito mínimo, não diferencial.
- **Cuidado de qualidade:** não vender matriz de limites estaduais sem verificação estado a estado. O produto A usa campo configurável de limite estadual. (A matriz de 51 estados do Actor `us-1099-nec-state-compliance-mcp` foi gerada por IA e não foi auditada — revisar antes de usá-la como argumento de venda.)
- **Anúncios Etsy:** proposta de teste de US\$ 1–2/dia por 14 dias após publicar (depende do ok de Michel).
- **Critérios de corte:** 45 dias sem venda nem favorito qualificado (critério do Muse), ou < 300 visualizações por anúncio em 21 dias.
- **Não pagar a taxa de abertura** sem Michel ver o valor exato logado.

### P2 — Actor "Shopify Store Tech Stack & Pixel Audit (bulk)" na Apify

- Reaproveita `shopify-pixel-catalog-inspector/src/analyzer.mjs`: lista de domínios → pixels, apps, tema, sinais de Plus.
- Complementa os Actors de listas de lojas (ex.: `clearpath/shopify-store-leads`, 206 usuários/30d): o comprador gera a lista lá e qualifica aqui.
- Preço: US\$ 3–5 por 1.000 lojas analisadas. Deploy via repositório Git no Apify Console (sem instalação local).
- É a versão self-service da "lista curada" que as agências não responderam.
- **Critério de corte:** < 10 usuários externos em 45 dias após publicação.
- **Status 23/12 (PUBLICADO ✅):** `shopify-store-tech-stack-audit` (`XYzD9Ypf97YYT2nUk`, commit `be61523`, build `0.0.5`) publicado em https://apify.com/ferraz_michel/shopify-store-tech-stack-audit com PPE **`US$ 0.004` por `store-analyzed` (US\$ 4,00/1k)**, categorias `ECOMMERCE / LEAD_GENERATION / MARKETING`, `512 MB` e 3/3 runs determinísticas (`gorjana.com` `ok/16`). Critério de corte: < 10 usuários externos até 06/02/2027.

### P3 — Ajustes rápidos e congelamento

- **Status 23/12 (P3):** READMEs e títulos sincronizados no Git (`bbdf073` em `us-public-data-actors`), mas os 8 Actors antigos seguem em `0.1:SOURCE_FILES` (Web IDE) no Console Apify — **não trocar fonte para GitHub nem sobrescrever até sincronizar integralmente as versões do Console**. Verificado via API (23/12): `osha-safety-compliance-mcp` **já possui `DOL_API_KEY` configurada**. O Actor de 1099 segue sem divulgação ativa até a matriz estadual ser auditada. Preço por consulta adiado.
- **8 Actors atuais (374 visitas → 1 run):** o gargalo é a página. Renomear títulos/SEO para termos de busca ("API", "Scraper", "Leads"), colocar exemplo de input pronto para rodar no topo do README e cobrar por consulta (US\$ 0,02–0,05) em vez de por linha nos Actors de consulta pontual (HTS, 1099, EPA, OSHA). Depois disso, **congelar** — nenhum Actor novo de dados de governo.
- **ShopPulse:** adicionar licença vitalícia US\$ 29–39 na Dodo; encerrar prospecção manual.
- **HomeEnergyCalcs:** apenas corrigir erros factuais (botão de crédito solar de 30% encerrado após 2025, dados EIA defasados) e automatizar atualização das tarifas. Sem novas páginas nem divulgação.

## 4. Cortes (parar a partir de hoje)

- Diretórios com fila em 2027 (Uneed, SaaSCity) e novos diretórios gratuitos.
- Respostas em fóruns sem oferta (Shopify Community, Indie Hackers) como canal de aquisição.
- Pinterest e Quora para o HomeEnergyCalcs.
- Outreach por e-mail em pequena escala para agências.
- Novos Actors de dados de governo; Glama/awesome-lists além do que já está feito.
- Status diários extensos: substituir por **painel semanal de 10 linhas** (receita, vendas Etsy, visualizações Etsy, usuários Apify, usuários ativos ShopPulse).

## 5. Cronograma

| Data | Entrega | Responsável |
|---|---|---|
| 22/12 | Script do produto A + textos do anúncio | Copilot ✅ |
| 23/12 | Abrir loja Etsy + Payoneer (caminho crítico; teto R\$ 107 autorizado) | Michel ✅ |
| 23/12 | Auditoria fiscal/fórmulas Nível 1 + 95 testes + `updateExistingSheet` nos 2 links `/copy` | Agente + Michel ✅ |
| 23/12 | Pacote `v2-final` (2 PDFs com botão real + 14 PNGs 2000×2000) + links Canva + teste dos 2 PDFs em janela anônima | Agente + Muse + Michel ✅ |
| 23/12 | **Publicar Produto A e Produto B** na loja `TaxSheetStudioCo` + **Actor Shopify** na Apify Store (PPE US\$ 4/1k) | Michel + Agente ✅ |
| 23–26/12 | Testar PDF do **Pacote A+B** em janela anônima e publicar (US\$ 19,99); Muse prepara rascunhos de divulgação (Pinterest Share & Save + post técnico Web Pixels) sem publicar sem OK | Michel + Muse |
| 28–30/12 | **Muse checa no e-mail:** aprovação final Payoneer (3–5 dias úteis) + anúncio IRS da taxa de milhagem 2027 (para rodar `updateExistingSheet` no Produto B) | Muse + Michel |
| 02–04/01 | Decisão sobre teste de Etsy Ads (US\$ 1–2/dia) com ~10 dias de dados orgânicos + Payoneer aprovada | Michel + Muse |
| 13/01 | Revisão 21 dias Etsy (critério < 300 visualizações por anúncio) | Muse + Michel |
| 06/02 | Revisão 45 dias: Etsy (A, B, Bundle) e Actor Shopify (< 10 usuários externos) | Todos |

## 6. Previsão revisada (estimativa, não garantia)

| Período | Cenário base (bruto) | Condição |
|---|---|---|
| Jan/2027 | US\$ 0–60; primeira venda Etsy possível | Produto A no ar até 05/01 (só ~4 semanas de janela do 1099) |
| Fev–Abr/2027 | US\$ 30–200/mês | Produto B + 1 anúncio performando contra incumbentes |
| Mai–Set/2027 | Meta depende de fontes perenes | Produtos Etsy do ano todo + Actor Shopify |
