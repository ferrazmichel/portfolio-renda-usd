# Ideias com distribuição embutida — pesquisa 16/12/2026

> Contexto: Michel, cientista de dados (Brasil), meta R$ 1.650 líquidos/mês (~US$ 280 líquidos / US$ 400–450 brutos). Portfólio atual: ShopPulse (extensão Chrome Shopify), 8 Actors Apify de dados oficiais EUA, HomeEnergyCalcs. **Decisão vigente: nenhum produto novo neste ciclo de 21 dias** — isto é fila validável para o próximo ciclo, não autorização de construção.
>
> Critério central: o gargalo comprovado é distribuição, não construção. Só entram ideias onde um marketplace/plataforma já concentra busca com intenção (loja interna, busca de categoria, recomendação) e onde Michel tem vantagem reutilizável (dados/SQL/Python, Shopify, dados oficiais EUA, finanças pessoais).

## Leitura do mercado (sinais coletados)

- **Apify Store:** 145 mil+ Actors e ~US$ 2M/mês pagos a desenvolvedores (dez/2026); 80% de revenue share antes de custos de uso. Mas análise de 1.384 Actors mostra: wrappers de API pública gratuita e Actors `*-mcp-server` avulsos geram ~zero tráfego; quem ganha é scraper comercial com keyword de compra (LinkedIn, Reddit, Facebook Ads Library, Google Maps), pay-per-event, muitas vezes com dezenas/centenas de Actors. Tradução: os 8 Actors atuais de dados oficiais estão no segmento fraco da loja; o segmento forte é dado comercial que gera lead/receita para o comprador.
- **Shopify App Store:** US$ 1,3 bi pagos a desenvolvedores em 2025, 21 mil+ apps, 0% de comissão no primeiro US$ 1M vitalício, taxa de registro US$ 19. Receita muito concentrada: metade dos apps divide 0,6% da receita estimada; mediana < US$ 1.000/mês; caminho típico de app solo: 3–6 meses abaixo de US$ 500 MRR, US$ 1–3 mil no primeiro ano. Distribuição embutida existe (busca interna), mas exige reviews e keyword de nicho vencível.
- **Chrome Web Store:** 57% das extensões monetizadas ganham US$ 0; mediana de quem ganha ~US$ 76–400/mês; B2B/workflow é o segmento que paga (conversão 5–15%, US$ 15–49/mês, US$ 500–4.000/mês com 1–5 mil usuários ativos). ShopPulse já está nesse segmento — extensão nova só faz sentido adjacente a um workflow pago.
- **Etsy digital:** demanda real e busca interna forte, preço mediano baixo (~US$ 6); planilhas/templates de negócio ~US$ 9–10, planners de nicho US$ 5–12. Margem 75–90% após taxas. Vence sub-nicho específico, não termo genérico. É o marketplace com descoberta mais “grátis” para quem não tem audiência — mas ticket baixo exige volume (meta = ~50–80 vendas/mês a US$ 9).
- **Figma Community:** monetização nativa com 15% de taxa; mediana de plugin pago com 500+ installs ~US$ 200–800/mês; só 87 plugins acima de US$ 1.000/mês. Bom encaixe para data-viz/design systems, mas Michel não é designer — vantagem fraca.
- **Notion Marketplace:** só 50 de 8.943 criadores fazem ≥US$ 100/mês; vencedores têm audiência (YouTube) e preço ≥US$ 20. Distribuição embutida fraca sem audiência — rebaixado.
- **VS Code Marketplace:** não processa pagamento (só selo Free/Trial); checkout e licença por conta própria (Dodo serve). Distribuição de installs forte, monetização fraca; dev tools de banco de dados têm concorrência relativamente baixa.
- **MCP marketplaces:** diretórios grandes (Glama 135 mil+, mcp.so/PulseMCP 21 mil+) não pagam; quem paga: MCPize e Apify (80%), RapidAPI (75%). Listagem paga de MCP bem-sucedida rende US$ 100–3.000/mês — faixa que cobre a meta, mas descoberta ainda imatura.
- **n8n Creator Hub:** templates pagos só após 3 templates gratuitos aprovados (verified creator); checkout próprio; template sozinho vende pouco — dinheiro está em setup/manutenção. Distribuição embutida moderada, esforço de suporte alto.

## Shortlist ranqueada (10)

Escala: Distribuição / Demanda / Concorrência vencível / Esforço (1–5, 5 = melhor para Michel). Esforço estimado com IA (Gemini) em horas de Michel.

### 1. Actor Apify comercial adjacente: “Shopify Store Leads / App Stack Scraper” (Apify Store)
- **Ideia:** transformar o motor do ShopPulse em Actor que, dada uma lista de domínios ou keyword, devolve lojas Shopify com tema, apps, pixels e sinais de contato — lead gen para agências/apps Shopify. É o segmento que a Apify premia (dado que gera receita ao comprador), reaproveitando detecção já construída.
- **Distribuição 5 · Demanda 4 · Concorrência 3 · Esforço 4** (~10–20h: empacotar detecção server-side + README SEO da loja)
- **Monetização:** pay-per-event US$ 0,01–0,05/loja auditada; meta = ~10–40 mil lojas/mês ou poucos clientes recorrentes de agência.
- **Validação antes de construir:** buscar na Apify Store por “shopify scraper/store leads” e registrar usuários 30d/preço dos top 5; postar oferta de lista gratuita de 100 lojas no Ask & Offer/agências do outreach e medir pedidos. Só construir se houver ≥3 pedidos qualificados ou concorrente com tração clara e brecha (apps/pixels que eles não entregam).
- **Kill:** top concorrentes com <100 usuários/mês (sem demanda) ou zero resposta à oferta gratuita em 14 dias.

### 2. App Shopify de nicho: auditoria de tracking/pixels dentro da loja (Shopify App Store)
- **Ideia:** versão “dentro da loja” do ShopPulse: app instalado pelo lojista que monitora pixels/apps/scripts esquecidos e alerta duplicação — keyword de nicho (“pixel checker”, “tracking audit”) em vez de termo cabeça.
- **Distribuição 5 · Demanda 4 · Concorrência 3 · Esforço 2** (~40–80h: OAuth, billing, review da Shopify, suporte)
- **Monetização:** US$ 9–19/mês; meta = 25–50 lojas pagantes. Comissão 0% até US$ 1M.
- **Validação:** analisar App Store nas keywords-alvo (nº de apps, reviews dos top 10, preço); landing com waitlist + oferta nas respostas Ask & Offer; só construir com ≥20 lojistas na waitlist ou 5 conversas com dor confirmada.
- **Kill:** top 10 da keyword com milhares de reviews e preço grátis, ou waitlist <5 em 30 dias de divulgação orgânica.

### 3. Planilha Etsy para vendedores: “Etsy Seller Finance & Fees Tracker” (Etsy + Gumroad)
- **Ideia:** Google Sheets/Excel que importa CSV de vendas da Etsy e calcula taxas, lucro por listing, margem e imposto estimado — usa a força de Michel (dados/finanças) num sub-nicho com busca interna.
- **Distribuição 4 · Demanda 4 · Concorrência 3 · Esforço 5** (~6–12h)
- **Monetização:** US$ 9–19 one-time; meta = 30–60 vendas/mês somando Etsy+Gumroad.
- **Validação:** pesquisar Etsy por “etsy seller spreadsheet/fees calculator” (vendas/reviews dos top listings, preço); listar 1 versão mínima e medir favoritos/cliques por 14 dias antes de expandir.
- **Kill:** <200 visualizações ou 0 vendas em 30 dias com listing otimizado; ou top listings com preço <US$ 5 dominando.

### 4. Repacotar Actors atuais no MCPize/RapidAPI (MCP pago)
- **Ideia:** os 8 Actors de dados oficiais já existem; listar os 2–3 melhores (HTS, USAspending, SEC) onde há payout MCP (MCPize 80%, RapidAPI 75%) e diretórios gratuitos (Glama, mcp.so, PulseMCP) como vitrine.
- **Distribuição 3 · Demanda 3 · Concorrência 4 · Esforço 5** (~4–8h, quase só empacotamento)
- **Monetização:** por chamada/assinatura; faixa realista US$ 100–3.000/mês para listing que acerta — improvável sozinho, mas custo ~zero.
- **Validação:** é o próprio teste — listar e medir chamadas/pagantes em 30–45 dias.
- **Kill:** 0 pagantes e <50 chamadas externas em 45 dias → manter só Apify e não investir mais.

### 5. Extensão Chrome B2B adjacente: auditor de anúncios/lojas para agências (Chrome Web Store)
- **Ideia:** segunda extensão no mesmo workflow pago do ShopPulse (ex.: inspecionar Meta Ads Library + landing da loja e gerar brief), vendida para o mesmo público do outreach — distribuição cruzada com ShopPulse.
- **Distribuição 3 · Demanda 3 · Concorrência 3 · Esforço 3** (~20–40h)
- **Monetização:** US$ 15–29/mês; meta = 15–30 assinantes.
- **Validação:** perguntar às agências do outreach/Ask & Offer qual auditoria repetem semanalmente; só construir com ≥5 respostas convergentes na mesma dor.
- **Kill:** dores dispersas sem padrão, ou ShopPulse ainda sem usuários reais ao fim do ciclo (não duplicar o problema).

### 6. Templates n8n de auditoria Shopify/lead gen (n8n Creator Hub + Gumroad)
- **Ideia:** workflow que roda auditoria de loja (via Actor/ShopPulse) e entrega relatório no Slack/Sheets; 3 templates gratuitos para virar verified creator, pago depois.
- **Distribuição 3 · Demanda 3 · Concorrência 4 · Esforço 3** (~15–30h + suporte)
- **Monetização:** US$ 29–99/template + setup opcional; meta = 5–15 vendas/mês.
- **Validação:** publicar 1 template gratuito e medir downloads/instalações em 30 dias antes dos outros dois.
- **Kill:** <50 downloads no gratuito ou suporte consumindo >2h/semana.

### 7. Plugin Figma de data-viz para dashboards (Figma Community)
- **Ideia:** gerar gráficos/tabelas de dados (CSV/Sheets) com estilo consistente — ponte dados→design, onde Michel tem vantagem técnica.
- **Distribuição 4 · Demanda 3 · Concorrência 2 · Esforço 3** (~20–40h)
- **Monetização:** US$ 5–15/mês ou US$ 29 one-time, taxa Figma 15%; mediana do segmento US$ 200–800/mês.
- **Validação:** buscar Community por “chart/data visualization” (installs, pagos existentes, reclamações); protótipo gratuito e medir installs/semana.
- **Kill:** incumbentes gratuitos dominando com 100 mil+ installs e sem brecha de qualidade.

### 8. Extensão VS Code para SQL/Oracle (VS Code Marketplace + Dodo)
- **Ideia:** utilitário para quem trabalha com Oracle/SQL (formatação, explain, export) — domínio profissional real de Michel, categoria database com concorrência menor.
- **Distribuição 3 · Demanda 3 · Concorrência 3 · Esforço 3** (~20–40h)
- **Monetização:** licença US$ 29–49/ano via Dodo; marketplace não cobra, mas também não vende.
- **Validação:** analisar extensões Oracle/SQL existentes (installs, reviews negativos recorrentes = brecha); landing/waitlist em comunidades de dados.
- **Kill:** brecha só em features que a Oracle/Microsoft já entregam grátis.

### 9. Template Notion financeiro de nicho (Notion Marketplace + Etsy)
- **Ideia:** sistema de finanças para freelancer/microempresa (reaproveita lógica do FinançasCloud) a US$ 20–35.
- **Distribuição 2 · Demanda 3 · Concorrência 2 · Esforço 5** (~6–10h)
- **Monetização:** one-time; só 50/8.943 criadores ≥US$ 100/mês — sem audiência, expectativa baixa.
- **Validação:** listar também na Etsy (busca interna melhor) e medir vendas em 30 dias.
- **Kill:** 0 vendas em 30 dias nos dois canais.

### 10. Gumroad: pack de dados/templates para agências Shopify (Gumroad Discover)
- **Ideia:** bundle de checklists, briefs de auditoria e planilhas de prospecção — produto de informação para o público que o outreach já mapeou.
- **Distribuição 2 · Demanda 3 · Concorrência 3 · Esforço 5** (~8–15h)
- **Monetização:** US$ 29–79 one-time; Discover cobra 30%, direto 10%+US$ 0,50.
- **Validação:** pré-venda para a lista do outreach/comunidade com página simples; só produzir completo com ≥5 pré-compras ou 20 e-mails interessados.
- **Kill:** interesse só “grátis” — ninguém paga pelo pack.

## Recomendação de sequência (próximo ciclo, após os 21 dias)

1. **Quase grátis primeiro:** #4 (repack MCP) pode rodar em paralelo a qualquer coisa — custo de horas, não de foco.
2. **Aposta principal:** #1 (Actor comercial Shopify) — reaproveita ShopPulse, entra no segmento que a Apify realmente distribui, e valida com a audiência que o outreach já está abrindo.
3. **Teste barato de marketplace novo:** #3 (planilha Etsy) — 1 fim de semana, descoberta interna real, mata rápido se não vender.
4. **#2 (app Shopify)** é o maior teto, mas só com validação forte (waitlist/conversas), porque é o maior esforço e o suporte mais pesado.

Regra para qualquer um: validar demanda com sinal de compra (pedido, waitlist, pré-venda, concorrente com tração) **antes** de construir; teto de tempo por teste; kill criteria acima valem sem renegociação emocional.

## Fontes

- Apify/MCP: https://mcpize.com/alternatives/apify · https://tech-for-dev-beta.vercel.app/articles/5209102 · https://mcpize.com/alternatives
- Shopify App Store: https://convert2x.com/learn/is-a-shopify-app-worth-building · https://www.adsx.com/blog/how-much-shopify-app-developers-make · https://metrichq.app/blog/how-much-do-shopify-apps-make
- Chrome Web Store: https://affirmation1.substack.com/p/making-money-with-browser-extensions · https://jakeinsight.com/side-income/2026-03-03-build-and-sell-a-chrome-extension-as-a-developer/
- Etsy: https://listimize.io/en/best-selling-digital-products-on-etsy · https://podkon.com/selling-digital-products/digital-products-to-sell
- Figma: https://jakeinsight.com/side-income/2026-03-12-create-and-sell-figma-plugins-as-a-developer/ · https://www.kelviq.com/blog/figma-plugin-monetization/
- Notion: https://skewreport.com/articles/make-money-selling-notion-templates/ · https://greyjournal.net/hustle/how-to-sell-notion-templates/
- VS Code: https://zeroraised.com/blog/how-to-monetize-a-vs-code-extension
- n8n: https://zeroraised.com/blog/how-to-sell-n8n-templates · https://www.builtwithagents.ai/blog/how-to-sell-n8n-workflows
