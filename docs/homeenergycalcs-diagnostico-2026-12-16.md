# HomeEnergyCalcs — Diagnóstico público da queda de impressões
**Data:** 16/12/2026 · **Escopo:** somente evidências públicas (sem Search Console/GA4, sem login) · **Site:** https://homeenergycalcs.com

## Resumo executivo
O site está no ar, indexável e tecnicamente limpo no essencial (robots, sitemap, canonicals de páginas internas, redirects). **Não há evidência de problema técnico que explique a queda.** A explicação mais provável é a combinação de (1) **spam update do Google de 8–9/12/2026** atingindo um site novo, 100% programático (153 das 161 páginas são o mesmo template × 51 estados), com (2) **fim do período de teste/honeymoon** de um domínio sem autoridade/backlinks visíveis, num nicho onde concorrentes programáticos semelhantes já publicam dados mais recentes e modelos mais profundos. A data da queda (1–4 impressões/dia em 09–13/12, contra 70–102/dia no fim de novembro) coincide quase exatamente com o spam update. Sazonalidade e canibalização são fatores menores. **Não produzir páginas novas agora; não deletar/noindex em massa em pânico.** Prioridade: confirmar no Search Console (checklist abaixo), atualizar dados/modelos, diferenciar de verdade as páginas-âncora e conseguir os primeiros sinais externos (links/menções).

Contexto fornecido por Michel: 161 páginas, ~158 indexadas em 07/12; Search Console 20/11–13/12: 891 impressões, 4 cliques, CTR 0,4%, posição média 25,9; impressões 70–102/dia (fim nov) → 1–4/dia (09–13/12); GA4: 167 sessões, 13 orgânicas.

---

## 1. Evidências coletadas (16/12/2026)

### 1.1 Site no ar / técnico
- `https://homeenergycalcs.com/` → **200 OK** (Cloudflare), HTML ~132 KB, resposta ~1,1 s na leitura feita. `www` e `http://` redirecionam para o apex HTTPS. ✔
- `robots.txt` (https://homeenergycalcs.com/robots.txt): `User-Agent: * / Allow: /` + linha `Sitemap: https://homeenergycalcs.com/sitemap.xml`. Nenhum bloqueio. ✔
- `sitemap.xml` → 200, **161 URLs únicas**, exatamente: home + 3 hubs (`/ev-charging-cost`, `/heat-pump-vs-gas`, `/solar-payback`) + 3×51 páginas estaduais + `/methodology`, `/about`, `/privacy-policy`, `/disclaimer`. **Todas com o mesmo `lastmod` 2026-11-23T17:22:16Z** — sinal forte de publicação/atualização em lote (e de que nada foi atualizado desde 23/11). ✔ existe, mas “congelado”.
- Amostra de páginas (home, hub EV, EV/CA, EV/TX, solar/CA, heat-pump/TX): títulos e meta descriptions únicos e bem formados, com números do estado; **canonical autorreferente correto** nas internas; **sem meta robots** (= indexável); JSON-LD presente (2–4 blocos); ~980–1.200 palavras/página. ⚠️ **Única falha: a home não tem canonical** (as internas têm). Não explica a queda, mas corrigir.
- HTML pesado para calculadora (60–141 KB; hubs com 76 scripts na amostra). Não é, por si, causa de queda de impressões; medir Core Web Vitals depois (PageSpeed) antes de otimizar.
- Busca `site:homeenergycalcs.com` retorna hubs e páginas estaduais com snippets ricos e “Last Crawl: 2 days ago” (~14/12) — ou seja, **o Google continua rastreando e mantendo páginas no índice após a queda**. Isso enfraquece hipótese de desindexação/bloqueio e reforça perda de posição (páginas caíram para além da página 3–5, onde quase não geram impressão). Posição média 25,9 no período já era página 3: bastava cair ~10–20 posições para as impressões irem a ~zero.

### 1.2 Estrutura/conteúdo (o ponto fraco)
- **153/161 páginas (95%) são 3 templates × 51 estados.** Na amostra, CA vs TX (EV) diferem essencialmente por tarifa, preço da gasolina e números derivados; seções, tabelas e FAQs seguem o mesmo molde (“Climate & Local Charging Insights”, nota genérica de TOU etc.). É o perfil clássico que a política de **scaled content abuse** do Google descreve (muitas páginas geradas com pouca diferenciação), mesmo havendo dado real por estado.
- **Dados defasados vs. concorrência:** o site cita “EIA 2026-08” em todas as páginas (ex.: CA 29,8¢/kWh). Concorrentes nas mesmas queries já exibem EIA set/out 2026 e CA ~32,4–32,6¢/kWh (ChargeMath, ChargingCostCalculator, CalcFormula). Para calculadora, tarifa errada/defasada é defeito de qualidade visível.
- **Modelo solar simplificado demais para 2026:** payback CA de 5,7 anos valorando **toda** a produção à tarifa cheia de varejo (o próprio texto admite “always preserves full retail utility value… even in states with reduced export credits”), botão “30% Tax Credit” ainda presente embora o crédito federal 25D tenha acabado para instalações após 31/12/2025, e sem NEM 3.0/net billing, degradação ou escalada de tarifa no resultado principal. Concorrentes destacam exatamente esses pontos. Isso é risco de qualidade/E-E-A-T no cluster solar.
- Heat pump: usa 9,5 HSPF2 e 85% AFUE fixos e 3 faixas de clima; concorrentes usam HDD por estado, COP ajustado por temperatura de projeto, 95% AFUE e RECS. Menos grave que solar, mas também “template”.
- **Autoridade externa ~zero visível:** busca pelo domínio só retorna o próprio site (nenhuma menção/review/link de terceiro nos resultados). About sem autor nomeado/credencial; contato genérico. Para YMYL-adjacente (decisão de gasto de US$ 20k+), isso pesa.
- Canibalização potencial moderada: a home é, ao mesmo tempo, calculadora EV nacional e hub; `/ev-charging-cost` é outro hub EV com tabela dos 51 estados. Queries genéricas de EV podem oscilar entre as duas. Não explica queda sitewide.

### 1.3 Concorrência nas queries prováveis (16/12)
HomeEnergyCalcs **não aparece** na primeira página de nenhuma das três queries testadas:
- “cost to charge EV at home California calculator” → chargemath.com, offgridsizer.com, chargingcostcalculator.com, solardrivecalc.com, calcformula.com (vários também programáticos, mas com ZIP/utilities, tabelas por modelo de EV, dados set–nov/2026).
- “solar panel payback period California calculator” → gocalculator.com, energy-solutions.co (NEM 3.0 por utility), evsolarcalc.com, offgridsizer.com.
- “heat pump vs gas furnace cost calculator by state” → homeyardstick.com, calcmyhvac.com, energypricesbystate.com, thehvacbrief.com, wattsplain.com (dados atualizados até 07–10/12/2026).
Leitura: o nicho virou uma corrida de calculadoras programáticas novas; o diferencial hoje é **frescor de dado + profundidade do modelo + especificidade local real**, não a existência da página estadual.

### 1.4 Linha do tempo do Google (fator decisivo)
- **Core update de novembro/2026:** 10–24/11. O site (lastmod 23/11) ganhou impressões altas justamente no fim de novembro — depois/durante o fim desse update; portanto ele **não** é o suspeito principal da queda de dezembro.
- **Spam update de dezembro/2026:** **8–9/12** (global, ~28 h), mirando políticas de spam, incluindo scaled content abuse. A queda para 1–4 impressões/dia começa em **09/12** — encaixe temporal quase perfeito.
- **Core update de dezembro/2026:** pré-anunciado em 24/11, **ainda não iniciado** até 11–14/12 segundo as fontes; foco declarado em perguntas longas/complexas e personalização. Ou seja: ainda vem volatilidade pela frente — não fazer cirurgia estrutural antes dele assentar, mas também não esperar recuperação automática.
Fontes: https://www.danielfiser.cz/en/blog/google-core-update-november-december-2026/ · https://studiohawk.co.uk/blog/google-core-update · https://marketingunscripted.net/articles/google-december-2026-spam-update/ · https://www.richexplorer.com/blog/programmatic-seo-llms-google-spam-policies · https://optimizeforseo.com/blog/google-december-spam-update

---

## 2. Hipóteses ranqueadas

| # | Hipótese | Prob. | A favor | Contra / como confirmar no Search Console |
|---|---|---|---|---|
| 1 | **Spam update 8–9/12 (scaled content) sobre site programático novo** | **Alta (~50%)** | Data exata da queda; 95% template×estado; lastmod único em lote; sem autoridade externa | Confirmar: Performance por página/query comparando 01–07/12 × 10–16/12 — queda concentrada nas páginas estaduais (hubs/home caem menos)? Manual Actions vazio (spam update é algorítmico, não gera aviso). Indexação estável com posição despencando = assinatura típica. |
| 2 | **Fim de honeymoon/teste de domínio novo sem links** (Google testou em posição ~20–30 e rebaixou ao “nível real”) | **Alta (~30%)**, provavelmente combinada à #1 | Site aparentemente lançado/atualizado em lote em 23/11; posição média já era 25,9 e CTR 0,4% (sinais fracos); zero menções externas visíveis | Confirmar: queda gradual já entre 28/11–07/12 (antes do spam update)? Queries que geravam impressão eram long-tail estaduais? Se a curva já descia antes de 08/12, peso desta sobe. |
| 3 | Qualidade/frescor inferior aos concorrentes (tarifa ago/2026, solar sem net billing/crédito expirado) | Média como causa isolada; **alta como fator que impede recuperação** | Concorrentes com dados set–dez/2026 e modelos mais fiéis ocupam a 1ª página | Confirmar: quais clusters caíram mais? Se solar caiu mais que EV/heat-pump, modelo solar é parte do problema. |
| 4 | Problema técnico (noindex, canonical, sitemap, robots, downtime) | **Baixa (<5%)** | — | Evidência pública contrária: tudo limpo, crawl em ~14/12, páginas no índice. Confirmar mesmo assim: Cobertura/Indexação (páginas indexadas hoje vs. 158 em 07/12), relatório de sitemap (URLs descobertas/erros), inspeção de 2–3 URLs. Só a home sem canonical (corrigir). |
| 5 | Canibalização home × hub EV / hubs × estaduais | Baixa–média (~10% como agravante) | Home e `/ev-charging-cost` disputam intenção EV genérica | Confirmar: mesma query gerando impressão para 2+ URLs do site com posições alternando. |
| 6 | Sazonalidade (festas de fim de ano) | **Baixa** | Dezembro reduz buscas de projeto residencial | Não explica −95%; heat pump deveria subir no inverno. Descartar como causa principal. |
| 7 | Ação manual / penalidade | Baixa | Queda brusca é compatível | Confirmar em 1 clique: Segurança e ações manuais. Se houver, muda tudo (aí é corrigir e pedir reconsideração). |

**Síntese:** trate como “site novo programático rebaixado pelo spam update + sem sinais de autoridade para segurar posição”. Recuperação de spam update, quando vem, é lenta (semanas–meses) e depende de elevar o valor único por página — não de truque técnico. O relógio Mediavine estimado para mar/2027 deve ser considerado **em risco** até as impressões voltarem a crescer de forma sustentada; com 13 sessões orgânicas no GA4, qualquer projeção de receita por ads hoje é especulativa.

---

## 3. Ações recomendadas (priorizadas, sem páginas novas)

**Agora (esta semana)**
1. **Checklist Search Console (30 min):** Ações manuais; indexação atual vs. 07/12; Performance 01–07/12 × 10–16/12 por página e por query (separar hubs × estaduais × clusters); queries com posição 8–30 antes da queda (são as recuperáveis); inspeção de URL de 1 hub + 2 estaduais. Isso decide entre hipóteses 1/2/4/7.
2. **Congelar expansão:** nenhuma página/cluster novo; não deletar nem noindex em massa (destruiria o que pode recuperar e não acelera saída de spam update).
3. **Correções baratas:** canonical na home; atualizar `lastmod` só quando houver mudança real por página (parar de carimbar o site inteiro com a mesma data).

**Curto prazo (2–4 semanas) — elevar valor único onde importa**
4. **Atualizar os dados para a vintage mais recente da EIA** (e exibir a data por página). Tarifa defasada é o defeito mais fácil de corrigir e o mais visível contra concorrentes.
5. **Corrigir o modelo solar:** remover/rotular o botão de 30% (crédito federal encerrado p/ 2026), incluir valor de exportação/net billing (ao menos CA, NY, HI, MA, AZ), degradação e escalada de tarifa opcionais. Sem isso, o cluster solar é o mais vulnerável a nova queda.
6. **Diferenciar de verdade um piloto de 9–12 páginas-âncora** (3 clusters × CA/TX/FL/NY ou estados que o GSC mostrar com mais impressão): utilities reais e TOU do estado, incentivos vigentes, HDD/clima específico, net-metering local, FAQ com perguntas realmente locais. Medir se o piloto recupera posição antes de replicar — é o teste da hipótese #1.
7. **Resolver a sobreposição home × `/ev-charging-cost`:** home vira porta de entrada dos 3 clusters (sem competir como calculadora EV nacional) ou canonical/redirect pensado; links internos dos hubs para as âncoras, com âncoras descritivas.
8. **Autoridade mínima:** About com responsável/método nomeados, página de metodologia linkada de cada calculadora (já existe — dar destaque), e **primeiros sinais externos**: diretórios de ferramentas, comunidades EV/solar/HVAC, posts de dados (“electricity rates by state, updated Dec 2026”) que outros citem. Sem nenhum link, posição ~25 é o teto esperado.

**Monitoramento / decisão**
9. Acompanhar semanalmente (não diariamente): impressões, posição média e nº de queries com impressão; anotar o início/fim do **core update de dezembro** quando sair e só julgar recuperação 7+ dias após o fim dele.
10. **Critério de corte/pivô:** se até ~45–60 dias após as correções (dados + piloto diferenciado) as impressões não voltarem a pelo menos ~30–50% do pico de novembro com tendência de alta, reavaliar o ativo: consolidar para hubs fortes + poucos estados, em vez de manter 153 páginas estaduais — e revisar a premissa Mediavine mar/2027 no plano do portfólio.

## URLs de referência
- Site: https://homeenergycalcs.com/ · https://homeenergycalcs.com/robots.txt · https://homeenergycalcs.com/sitemap.xml · https://homeenergycalcs.com/about · https://homeenergycalcs.com/ev-charging-cost · https://homeenergycalcs.com/heat-pump-vs-gas · https://homeenergycalcs.com/solar-payback
- Amostras: https://homeenergycalcs.com/ev-charging-cost/california · https://homeenergycalcs.com/ev-charging-cost/texas · https://homeenergycalcs.com/solar-payback/california · https://homeenergycalcs.com/heat-pump-vs-gas/texas
- Concorrentes citados: https://chargemath.com/ev-charging-cost · https://www.chargingcostcalculator.com/states/california · https://energy-solutions.co/tools/us-pge-sce-sdge-nem3-solar-battery-payback-calculator · https://homeyardstick.com/hvac/heat-pump-vs-gas-cost-calculator/ · https://wattsplain.com/tools/heating-cost-calculator/
- Updates Google: ver fontes na seção 1.4.
