# Canais novos de distribuição — pesquisa 18/12/2026

Fora dos já usados/pesquisados: Shopify Community, Facebook, Shopbrew, Indie Hackers, Dev.to, SaaSHub, diretórios 16/12, outreach, Edge (submetido), Online Geniuses, Show HN, DTC Fam, newsletters, Reddit (26/12), SaaSCity, Uneed, Website Launches. Nada publicado/submetido nesta pesquisa. Custos/regras conferidos em fontes públicas em 18/12/2026; reconfirmar na tela no dia da submissão.

## Ranking geral (impacto × esforço × custo)

### 1. Firefox Add-ons (AMO) — ShopPulse ⭐ próximo teste recomendado
- **Vivo/custo:** sim, conta Mozilla gratuita, sem taxa de registro; assinatura/publicação geralmente até 24h, revisão manual pode levar dias/semanas.
- **Regras/esforço:** build Firefox separado do Chrome: `browser_specific_settings.gecko.id`, declaração de coleta de dados, background scripts vs service worker, 2FA obrigatório na submissão, código-fonte se minificado/bundled. Esforço estimado: meio dia de port+teste (Muse) + login/2FA de Michel.
- **Fit:** busca de alta intenção igual CWS/Edge, audiência menor mas dev/freelancer — perfil que audita loja. Terceira vitrine de loja sem custo.
- **Hipótese:** listagem AMO gera instalações orgânicas de nicho Shopify com concorrência baixa.
- **Métrica:** instalações + usuários semanais AMO em 30 dias; avaliações.
- **Kill:** <5 instalações e 0 usuários semanais em 30 dias = manter listagem (custo zero) mas não investir em otimização; ≥10 instalações ou ≥2 semanais = atualizar junto com Chrome/Edge a cada release.
- Fontes: https://www.turbostarter.dev/blog/publish-firefox-extension-addons-mozilla-org · https://trymy.app/blog/publish-firefox-add-on

### 2. MCP Registry oficial + Glama — Actors Apify (piloto só HTS) ⭐ maior teto, com pré-requisito
- **Vivo/custo:** sim, gratuito, sem revisão; Glama importa do registry oficial (e PulseMCP, pausado, diz que importará). Publicar no registry propaga p/ Glama/GitHub MCP Registry (VS Code) potencialmente.
- **Regras/esforço:** registry guarda só metadados: exige pacote publicado (npm/PyPI/OCI/MCPB) **ou** URL remota pública Streamable HTTP, namespace provado via GitHub (`io.github.ferrazmichel/*`) ou domínio, `server.json` via `mcp-publisher`, descrição ≤100 chars, versão imutável.
- **⚠️ Pré-requisito não verificado:** os Actors hoje vivem na Apify; o endpoint MCP é da Apify (`mcp.apify.com?tools=<actor>`, auth com token do usuário). Listar namespace próprio apontando p/ URL da Apify pode ser recusado/confundir ownership. Rotas honestas: (a) publicar pacote wrapper MCP fino (npm/PyPI) que chama o Actor — esforço 1-2 dias, vira produto instalável; (b) verificar se Glama aceita repo público `us-gov-mcp-suite` direto (Add MCP Server via GitHub, grátis).
- **Hipótese:** descoberta fora da Apify Store (onde wrapper de API pública não rankeia) traz usuários de agentes/Claude/VS Code pro HTS, único Actor com sinal externo.
- **Métrica:** runs externos do HTS + usuários novos em 30-45 dias pós-listagem (baseline: última run 12/12, 3 usuários totais).
- **Kill:** 0 runs externos novos em 45 dias = não replicar pros outros 7; se ≥3 usuários externos ou receita >0 = replicar pacote pros demais.
- Fontes: https://plugandship.dev/guides/where-to-submit-mcp-server · https://saascity.io/mcp-server-directories · https://mcplisted.com/blog/publish-official-mcp-registry/

### 3. Opera Add-ons — ShopPulse (carona do pacote Edge)
- **Vivo/custo:** sim, gratuito, conta Opera; moderadores testam manualmente, revisão pode demorar.
- **Regras/esforço:** mesmo zip Chromium/MV3 do Edge, screenshots 612×408 preferidas (máx 800×600), sem "Opera" no título, sem JS externo. Esforço: ~1h reaproveitando assets + login de Michel.
- **Fit:** audiência menor que Edge/Firefox, mas custo quase zero e mais uma busca de alta intenção.
- **Hipótese/métrica/kill:** idem Edge — ≥10 instalações ou ≥2 semanais/30d mantém; zero = arquivar sem custo.
- Fonte: https://help.opera.com/en/extensions/publishing-guidelines

### 4. Pinterest Business — HomeEnergyCalcs (canal de tráfego, não diretório)
- **Vivo/custo:** sim, conta business gratuita, claim do domínio homeenergycalcs.com, analytics de outbound clicks.
- **Regras/esforço:** pins originais 2:3 (1000×1500), destino tem que entregar o prometido, nada de re-pin repetido (spam). Esforço: lote inicial 10-15 pins dos dados por estado/heat pump (Muse gera), depois 2-5/semana. Tráfego compõe em meses, não dias.
- **Fit:** home/DIY é nicho forte no Pinterest; página de dados "electricity rates by state" e calculadoras são pináveis (infográfico por estado). Ataca o gargalo certo do HomeEnergy: sessões, não produto.
- **Hipótese:** pins de dados estaduais geram sessões Tier-1 recorrentes sem depender do Google.
- **Métrica:** outbound clicks + sessões GA4 via Pinterest em 60-90 dias.
- **Kill:** <20 sessões/mês após 90 dias e 30+ pins = parar produção, manter conta.
- Fontes: https://www.insightpins.com/blog/how-to-get-traffic-from-pinterest.html · https://more.you/blog/pinterest-for-business/

### 5. Quora (respostas úteis) — HomeEnergyCalcs + ShopPulse
- **Vivo/custo:** sim, gratuito; respostas promovendo produto exigem Professional Business Profile.
- **Regras:** autopromoção só dentro de resposta sincera/direta/útil, disclosure de afiliação, sem affiliate links, resposta tem que se sustentar sem clique. Mesmo playbook das respostas Shopify Community.
- **Fit:** perguntas perenes tipo "heat pump vs gas furnace cost", "how to check a Shopify store's apps" rankeiam no Google por anos.
- **Hipótese/métrica/kill:** 6 respostas em 3 semanas; kill se <50 views totais ou 0 cliques UTM em 45 dias.
- Fonte: https://zeroraised.com/blog/how-to-use-quora-to-market-a-saas

### 6. awesome-mcp-servers (GitHub PR) — Actors, depois do Glama
- **Vivo/custo:** sim, gratuito; exige repo público + listagem Glama com badge de score no README, ordem alfabética, PR com checks automáticos. Fila grande de PRs abertos relatada.
- **Fit:** descoberta por devs de agentes; depende do item 2 (Glama primeiro).
- **Métrica/kill:** PR mergeado em 30d e runs externos; sem merge em 45d = abandonar sem custo.
- Fonte: https://another.directory/where-to-launch/awesome-mcp-servers

### 7. Diretórios de extensão restantes (ExtensionHub/ExtensionFinder/Extension Club) — ShopPulse, baixa prioridade
- Vivos segundo listagens de dez/2026, em geral grátis a partir do link/ID da CWS; alcance baixo, valor é backlink/corroboração. Só em lote de 30 min se sobrar tempo; kill = não medir, não repetir.
- Fonte: https://launchranked.com/directories/for/chrome-extensions

## Descartados / adiados com motivo
- **Claude Connectors Directory:** exige servidor MCP remoto HTTPS próprio + plano Claude pago p/ submeter + OAuth/annotations; só faz sentido se o wrapper do item 2 existir e provar uso. Revisitar depois.
- **Smithery:** fontes divergem — docs de publish sem taxa vs. relato de shutdown do proxy/CLI em 31/10/2026 sem fluxo de submissão visível. Não investir até confirmar vivo.
- **mcp.so:** grátis com review ou US$39 p/ publicar já; pagar não se justifica sem prova; fila grátis só se item 2 andar.
- **PulseMCP:** submissões pausadas (desde set/2026); entra via registry oficial quando reabrir — nada a fazer.
- **Shopify Developer Community (community.shopify.dev):** fórum técnico de APIs, spam/promoção removidos; serve p/ ajudar/responder, não vitrine. Não é canal de distribuição do ShopPulse.
- **Fóruns DIY solar (DIYSolarForum/SolarPanelTalk):** ativos, mas público off-grid/DIY pesado, fit fraco p/ calculadoras residenciais grid-tie e regras anti-promoção; Reddit 26/12 cobre melhor esse ângulo.
- **Ultimate Free Tools / diretórios de calculadoras:** categoria de energy calculators existe e é curada por humanos, mas processo de submissão não confirmado nas fontes; verificar formulário antes de prometer — candidato a checagem rápida, não a aposta.

## Sequência recomendada (aprovação de Michel por item)
1. **Hoje/amanhã:** preparar port Firefox do ShopPulse (Muse) → submeter AMO com login/2FA de Michel.
2. **Em seguida:** Opera Add-ons com o zip do Edge (1h).
3. **Semana que vem:** verificar rota Glama/repo público e, se viável, piloto MCP do HTS (wrapper ou registry) — decisão de esforço separada.
4. **Paralelo leve:** lote inicial Pinterest HomeEnergyCalcs + claim do domínio.
5. Quora e awesome-mcp-servers entram conforme 2/4 mostrarem sinal.
