# Visão estratégica e plano revisado — 15/12/2026

> Documento de referência para Michel e para qualquer IA/ferramenta que trabalhe neste portfólio.
> Registra o checkpoint TR-19, a decisão tomada e o plano aprovado em 15/12/2026.
> Em caso de conflito com documentos mais antigos, este documento prevalece até ser substituído por um mais recente.

## 1. Objetivo

Construir renda em dólar com ativos digitais self-service para o mercado americano/global,
com mínima intervenção manual.

- **Primeira meta:** R$ 1.650 líquidos/mês (aprox. US$ 280 líquidos / US$ 400–450 brutos por mês).
- **Marcos:** US$ 20 (primeiro payout) → US$ 280 líquidos/mês (meta) → US$ 1.000/mês.
- **Contexto de Michel:** trabalho atual estabilizado, com tempo livre relativamente amplo,
  que ele quer investir ao máximo na evolução dos produtos, com a ambição de um dia viver
  somente deles. Oportunidades novas neste contexto devem ser trazidas para discussão.

## 2. Governança (papel consultivo do Muse)

Em 15/12/2026, Michel atribuiu ao Muse o papel consultivo de gestão comercial/vendas,
financeira e operacional do portfólio:

- O Muse pode revisar todo o plano de negócios e de execução e sugerir mudanças.
- **Nenhuma alteração é feita sem propor e confirmar com Michel antes** — vale para produtos,
  contas, preços, comunicação externa em nome dele e gastos.
- Comunicação externa (posts, e-mails, abordagens) só é enviada após aprovação do texto por Michel.
- Sempre que possível, configurar acessos somente leitura (APIs/conectores) para o Muse coletar
  métricas e executar sozinho; deixar para Michel apenas o que nenhuma API expõe.
- Cadência de gestão: painel semanal curto (usuários ativos, trials, receita, impressões,
  experimentos em andamento). Cada experimento nasce com hipótese, métrica, prazo e critério
  de matar ou dobrar a aposta.

## 3. Foto do checkpoint TR-19 (15/12/2026)

Plano de tração TR-01 a TR-19: 16 concluídas; TR-16/TR-17 (Reddit) bloqueadas por filtros de
conta nova, retomada a partir de 26/12/2026. Financeiro: novembro/2026 com receita US$ 0 e
custos US$ 15,44.

### 3.1 ShopPulse (extensão Chrome, Shopify) — frente de primeiro dólar
- Chrome Web Store, últimos 30 dias: 466 instalações, 3 desinstalações, **2 usuários
  ativos/semanais**, 46 impressões, 29 visualizações da página, **0 avaliações**.
- Anomalia: instalações muito acima do funil da loja e do uso real. Não tratar instalações
  como usuários; a métrica de tração é usuários ativos.
- Dodo Payments (Live): receita US$ 0, 0 assinaturas, 0 clientes, 0 pagamentos.
  Produtos Monthly US$ 15 / Annual US$ 120 presentes; aba "Ativos" mostra 0 — verificar
  ativação para checkout.

### 3.2 Suíte MCP / 8 Actors Apify
- 8 Actors públicos, US$ 5/1k eventos, custo fixo US$ 0. Receita acumulada: US$ 0.
- 52 runs no total, 0 reviews, 0 bookmarks.
- Único sinal de usuário externo: `usitc-hts-tariff-mcp` (tarifas HTS), com uso recente em
  12/12/2026. Os outros 7 Actors só mostram dono + validação da plataforma.

### 3.3 HomeEnergyCalcs (SEO programático)
- Search Console 20/11–13/12: 891 impressões, 4 cliques, CTR 0,4%, posição média 25,9.
- 159 páginas indexadas; 13 não indexadas (8× 404, 3× redirecionamento, 2× detectada).
- Impressões caíram de ~70–102/dia no fim de novembro para 1–4/dia em 09–13/12.
  Hipóteses: fim do "honeymoon" de domínio novo, reavaliação de qualidade de conteúdo
  programático, sazonalidade. Investigar antes de produzir mais páginas.
- GA4: 167 sessões no período, apenas 13 orgânicas; direct dominante (testes/bots).
- Relógio Mediavine: 120 dias de domínio → ~março/2027, além de 5.000 sessões/mês Tier-1.

## 4. Decisão do TR-19 (aprovada por Michel em 15/12/2026)

**Sem produto novo neste ciclo. Foco em distribuição e primeiros usuários reais.**

- O produto Etsy EUA (1099-NEC/Schedule C) fica adiado, apesar da janela fiscal jan–abr/2027,
  porque uma quarta frente diluiria a distribuição das três atuais, ainda sem tração.
- Leitura central: o gargalo é distribuição/conversão, não falta de produto.
- A conta da meta: o ShopPulse precisaria de ~22–25 assinantes mensais (ou mistura com anuais);
  a Apify, de 80 mil+ eventos/mês (escala de longo prazo); o HomeEnergyCalcs depende de
  tráfego e do relógio da Mediavine. O primeiro dólar deve vir do ShopPulse ou de um
  usuário pagante da Apify.

## 5. Plano revisado — próximos 21 dias (aprovado)

1. **Congelar construção nova** por 21 dias. Só entra código que destrave venda: correção,
   checkout e instrumentação. Nada de feature nova, Actor #9 ou páginas novas no
   HomeEnergyCalcs até entender a queda de impressões.
2. **Enxergar o funil do ShopPulse:** medir ativação, abertura do paywall e clique no
   checkout; confirmar produtos ativos na Dodo com teste de checkout ponta a ponta.
3. **Distribuição com intenção de compra:** comunidades de lojistas Shopify, agências e
   freelancers que montam lojas, além do Reddit a partir de 26/12 (TR-16/TR-17, começando
   por contribuições úteis, respeitando regras anti-spam). Listas e textos preparados pelo
   Muse, aprovados por Michel antes de qualquer envio.
4. **Dobrar no Actor de tarifas HTS:** melhorar README/SEO da Store, criar caso de uso
   prático e divulgar em comunidades de importação/comércio exterior e automação.
5. **HomeEnergyCalcs em modo diagnóstico:** investigar queda de impressões e 404s, melhorar
   títulos e links internos das páginas que já têm impressões, sem produzir volume novo.
6. **Gestão com cadência semanal** e experimentos com hipótese, métrica, prazo e critério
   de matar/dobrar.
7. **Automatizar a medição:** configurar APIs somente leitura (Chrome Web Store, Dodo
   Payments, Search Console/GA4). Apify já configurada com token limitado; receita da Store
   da Apify segue manual por não vir via API.

### Metas de 21 dias
- ShopPulse: 25+ usuários ativos reais, 3–5 avaliações, pelo menos 1 trial ou assinatura.
- Actor de tarifas HTS: usuários externos repetindo uso.
- HomeEnergyCalcs: impressões estabilizadas acima de 20/dia.

## 6. Higiene documental pendente

- Trocar referências a Polar.sh por Dodo Payments (README, catálogo, kits).
- Atualizar status do ShopPulse no `CATALOGO_ATIVOS.md` (ainda consta "Submetido").
- Rodar `scripts/monitor_health.py` (status de saúde parado desde 21/11).
- Arquivar FMCSA ML Phase 0 (No-Go, 08/12) e confirmar Shopify ML #2 como Phase 0 ativo.

## 7. Instruções para outra IA trabalhando neste portfólio

- Leia este documento antes de propor ou executar qualquer coisa.
- Não crie produto novo, feature nova ou frente nova sem aprovação explícita de Michel.
- Priorize distribuição, conversão e medição sobre construção.
- Não trate instalações da Chrome Web Store como usuários; use usuários ativos.
- Não envie comunicação externa em nome de Michel sem aprovação do texto.
- Registre decisões e métricas com data, distinguindo dado coletado, resposta manual e inferência.
