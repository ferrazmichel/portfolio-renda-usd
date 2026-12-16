# Checkpoint TR-19 — Portfólio Renda USD
**Preparado em:** 15/12/2026 · **Período avaliado:** 19/11/2026 (início) a 15/12/2026 · **Meta:** R$ 1.650 líquidos/mês (~US$ 280 líquidos / US$ 400–450 brutos)

> Atualizado em 15/12/2026 com todas as frentes coletadas: Apify (API somente leitura), Chrome Web Store, Dodo Payments e Search Console/GA4. Os números estão completos; falta apenas a decisão de Michel na seção 5.

## 1. Execução do plano de tração (TR-01 a TR-19)

- **16 de 19 concluídas** (TR-01 a TR-15 e TR-18).
- **2 em andamento, bloqueadas por plataforma:** TR-16 (Reddit ShopPulse) e TR-17 (Reddit HomeEnergyCalcs) — filtros de conta nova; novos posts pausados até **26/12/2026**. O TR-18 foi concluído via pivô: artigo consolidado EIA 2026 no Dev.to publicado em 14/12, com backlinks para homeenergycalcs.com.
- **1 pendente:** o próprio TR-19 (este checkpoint), previsto para ~16/12.

Leitura: o gargalo diagnosticado em 25/11 (~95% construção / 5% distribuição) foi atacado. O ciclo foi de distribuição, não de construção — como planejado.

## 2. Foto por frente

### 2.1 Suíte MCP / 8 Actors Apify — frente B2B recorrente
Confirmado:
- 8/8 Actors públicos, US$ 5/1k eventos, custo fixo US$ 0.
- Última medição registrada (TR-12, 27/11): 17/17 endpoints saudáveis, `users_total=16`, `runs_total=49` (inclui testes próprios/validações).
- Distribuição feita: Discord Apify, r/mcp, r/ClaudeAI, r/ClaudeMCP, artigo Dev.to, template n8n (openFDA), diretórios MCP (Glama aprovado; PRs em listas curadas), badge M8ven Verified Publisher (07/12).
Coletado via API somente leitura em 15/12/2026:
- [x] 8 Actors, **52 runs no total**; reviews e bookmarks: 0 em todos.
- [x] 7 Actors com `totalUsers=2` e último run em 24–25/11 — compatível com dono + validação da plataforma, sem usuário externo confirmado.
- [x] Exceção: **`usitc-hts-tariff-mcp`** com `totalUsers=3`, 2 usuários em 7/30 dias, 10 runs e último run em 12/12/2026 — sinal compatível com 1 usuário externo recente; é o Actor que merece a próxima hora de trabalho.
- [x] Receita acumulada da Apify: **US$ 0** (informado por Michel; a receita da Store não é exposta pela API verificada).

### 2.2 ShopPulse — frente de primeiro dólar rápido
Confirmado:
- Publicado na Chrome Web Store em 25/11; v1.0.1 testada em perfil limpo em 03/12, checkout Dodo Payments (US$ 15/mês, US$ 120/ano).
- Product Hunt no ar desde 03/12; AlternativeTo e SaaSHub cadastrados/verificados; showcases em r/chrome_extensions (04/12) e r/SideProject (08/12).
Coletado no Developer Dashboard em 15/12/2026 (últimos 30 dias, gráficos de 15/11 a 13/12):
- [x] Instalações no período: **466**; desinstalações: **3**. O painel não exibe total acumulado separado.
- [x] Usuários semanais/ativos: **2** (+0% vs. período anterior), consistente com os 2 usuários da lista de itens.
- [x] Impressões: **46**; visualizações da página da loja: **29**.
- [x] Avaliações: **0** (sem média, sem comentários) — meta do plano: 5–10 avaliações 5★.
- Versão publicada: 1.0.1, status "Publicada - público", última atualização em 02/12/2026. Publisher ID: `eb521656-4093-421c-887d-587a23b73114`.
- ⚠️ Anomalia a investigar: 466 instalações com apenas 46 impressões, 29 visualizações e 2 usuários ativos. Instalações muito acima do funil da loja sugerem instalações que não viram uso (ex.: tráfego automatizado/bots, instalações via link direto sem abertura, ou contagem do painel incluindo algo além de usuários reais). Não tratar 466 como usuários reais; o número que importa para conversão é usuários ativos = 2.
Coletado na Dodo Payments em 15/12/2026 (modo Live/Produção, login via GitHub aprovado por Michel; período 16/11 a 15/12):
- [x] Receita: **US$ 0** (bruta, líquida, reembolsos e saldo todos US$ 0; lista de pagamentos vazia, acumulado observado US$ 0).
- [x] Assinaturas: **0** em todos os estados (ativas, trial, atrasadas, canceladas); MRR US$ 0. Clientes: 0. Pagamentos concluídos/falhados: 0/0.
- Produtos conferem: ShopPulse Pro Monthly US$ 15 e Annual US$ 120, criados em 26/11/2026. ⚠️ Aba "Todos" mostra 2 produtos, mas "Ativos" mostra 0 — verificar se os produtos estão realmente ativos para checkout.
- Cliques/checkouts abandonados: o painel não exibe essa informação.
Falta coletar:
- [ ] Upvotes/comentários do Product Hunt

### 2.3 HomeEnergyCalcs — frente passiva de médio prazo
Confirmado:
- Site no ar (verificado em 15/12), 161 páginas / 3 verticais, domínio registrado em 20/11/2026.
- 158 páginas indexadas no Google em 07/12 (TR-04).
- Artigo Dev.to de 14/12 com backlinks; posts Reddit removidos pelos filtros (conta/domínio novos).
- Relógio Mediavine: 120 dias de domínio → ~20/03/2027; faltam também 5.000 sessões/mês Tier-1.
Coletado em 15/12/2026 (Search Console, propriedade de domínio; GA4 mesmo login):
- [x] Desempenho 20/11–13/12: **891 impressões, 4 cliques, CTR 0,4%, posição média 25,9**; 112 consultas e 135 páginas com impressões; top consultas todas com 0 cliques.
- [x] Indexação (10/12): **159 páginas indexadas**, 13 não indexadas (8× 404, 3× redirecionamento, 2× detectada não indexada).
- ⚠️ Tendência preocupante: impressões subiram rápido até pico de 102/dia em 27/11 e patamar de ~70–95/dia até 30/11, mas caíram em dezembro para 1–4/dia entre 09/12 e 13/12. Hipóteses: fim do "honeymoon" de domínio novo, reavaliação de qualidade de conteúdo programático pelo Google, ou sazonalidade — investigar antes de produzir mais páginas.
- [x] GA4 (17/11–14/12): 167 sessões somadas por origem — direct 154, google/organic 12, bing/organic 1; usuários ativos 161, engajamento médio 2s. Direct dominante sugere testes próprios/bots; tráfego orgânico real ainda mínimo.
Falta coletar:
- [ ] Visualizações/reações do artigo Dev.to de 14/12 e do artigo MCP

## 3. Financeiro
- Nov/2026 fechado no ledger: receita US$ 0,00; custos US$ 15,44 (domínio US$ 10,44 + taxa Chrome Web Store US$ 5,00).
- Dez/2026 ainda em aberto no `data/receitas_portfolio.json` — preencher no checkpoint com Apify + Dodo + ads/afiliados.
- Marcos: US$ 20 (primeiro payout Wise) → US$ 280 líquidos/mês (meta) → US$ 1.000/mês.

## 4. Higiene de documentação (fazer junto do checkpoint)
- [ ] Trocar referências a **Polar.sh** por **Dodo Payments** (README, catálogo, TR-19, kit ShopPulse).
- [ ] Atualizar status do ShopPulse no `CATALOGO_ATIVOS.md` (ainda consta "Submetido").
- [ ] Rodar `scripts/monitor_health.py` — o `STATUS_SAUDE_SISTEMAS.md` está parado em 21/11.
- [ ] Arquivar FMCSA ML Phase 0 (No-Go, 08/12) e confirmar Shopify ML #2 como Phase 0 ativo.

## 5. Decisão TR-19 (fechada em 15/12/2026)
Critérios sugeridos:
- **Se algum Actor tem uso externo repetido** → dobrar a aposta nele: melhorar README/SEO da Store, 1 caso de uso novo, e só então considerar Actor #9.
- **Se o ShopPulse tem instalações crescendo mas zero assinaturas** → o problema é conversão: revisar paywall/limite do free e página da loja antes de mais divulgação.
- **Se o ShopPulse tem 1+ assinatura** → é o canal vencedor de curto prazo: priorizar avaliações e contribuições pós-26/12 (r/shopify, r/ecommerce).
- **Se impressões do HomeEnergyCalcs crescem semana a semana** → manter ritmo leve (1 conteúdo/backlink por semana) até o relógio Mediavine; sem investir pesado agora.
- **Etsy EUA (1099-NEC/Schedule C, US$ 24):** só abrir se as três frentes estiverem fracas **e** com time-box fechado (ex.: 2 fins de semana), porque a janela fiscal jan–abr/2027 é real, mas um 4º produto dilui a distribuição — que continua sendo o gargalo.

Recomendação após os números (15/12): **fechar sem produto novo e focar distribuição** — retomar Reddit em 26/12, dobrar no Actor de tarifas HTS (único sinal de usuário externo), verificar os produtos "ativos" na Dodo e investigar a queda de impressões do HomeEnergyCalcs. Ressalva registrada: pelo critério original, o Etsy abriria justamente com as três frentes fracas, e a janela fiscal jan–abr/2027 é real.

**Decisão de Michel (15/12/2026): aceita a recomendação — sem produto novo neste ciclo, foco em distribuição.** Michel também atribuiu ao Muse o papel consultivo de gestão comercial/vendas, financeira e operacional do portfólio, com liberdade para revisar o plano de negócios e de execução e sugerir mudanças, propondo e confirmando com ele antes de alterar qualquer coisa.

## 6. Próximos 21 dias (rascunho)
1. 16/12: fechar TR-19 com os números e registrar a decisão no plano.
2. 26/12: retomar TR-16/TR-17 (r/shopify, r/ecommerce, r/evcharging) com comentários úteis antes de postar.
3. Semanal: medição rápida (Apify users/runs, instalações ShopPulse, impressões GSC) — 15 min.
4. Janeiro: avaliar Etsy com time-box, conforme critério da seção 5.

## Respostas do usuário (15/12/2026)
- Pergunta 1/8 — Receita acumulada Apify: **US$ 0**.
- Apify conectado ao Muse em 15/12/2026 com token limitado (Actors Read + List runs, 90 dias). Coleta direta via API: 8 Actors, 52 runs no total; 7 Actors com totalUsers=2 e último run em 24–25/11; exceção: usitc-hts-tariff-mcp com totalUsers=3, 2 usuários em 7/30 dias, 10 runs e último run em 12/12/2026 — sinal compatível com 1 usuário externo recente. Reviews e bookmarks: 0 em todos.
- ShopPulse coletado pelo Muse no Chrome Web Store Developer Dashboard em 15/12/2026 (login aprovado por Michel): últimos 30 dias com 466 instalações, 3 desinstalações, 2 usuários ativos/semanais, 46 impressões, 29 visualizações da página e 0 avaliações. Ver anomalia instalações × usuários na seção 2.2.
- Dodo Payments coletado pelo Muse em 15/12/2026 (Live, login via GitHub): receita US$ 0, 0 assinaturas, 0 clientes, 0 pagamentos, saldo US$ 0. Produtos Monthly US$ 15 / Annual US$ 120 presentes, mas aba "Ativos" mostra 0 — verificar ativação para checkout.
- HomeEnergyCalcs coletado pelo Muse em 15/12/2026: Search Console 20/11–13/12 com 891 impressões, 4 cliques, posição média 25,9 e 159 páginas indexadas; impressões em queda acentuada em dezembro (1–4/dia em 09–13/12). GA4 com 167 sessões, só 13 orgânicas.
