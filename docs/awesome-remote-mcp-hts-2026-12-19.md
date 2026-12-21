# Item 3 corrigido: awesome-remote-mcp-servers (não awesome-mcp-servers) — 19/12/2026

Preparado sem publicar nada. Verificação ao vivo em 19/12/2026.

## Correção de rota
- `punkpeye/awesome-mcp-servers` é para servidores com repo público que o usuário roda
  localmente; o CI exige badge `glama.ai/mcp/servers/OWNER/REPO/badges/score.svg`.
  O HTS é remote-only (endpoint hospedado da Apify) e a listagem do Glama é de
  *connector*: `glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp`.
  Logo, PR na lista clássica tende a falhar no check.
- A lista certa é `punkpeye/awesome-remote-mcp-servers` (6.159 stars, atualizado
  19/12/2026): endpoints remotos por URL, badge de connector do Glama.
  Busca de código por `usitc-hts` no repo: 0 resultados (não listado ainda).

## Requisitos conferidos no CONTRIBUTING.md (punkpeye/awesome-remote-mcp-servers)
1. Endpoint público responde MCP `initialize`; CI confere em todo PR.
   Risco: o endpoint `https://mcp.apify.com?tools=ferraz_michel/usitc-hts-tariff-mcp`
   exige conta/token Apify (health-check sem token retornou 401 em 18/12).
   "Servers that fail the handshake behind a paywall are not listed" — pode reprovar.
2. Usável por qualquer um (cadastro público ok) — Apify ok nesse ponto.
3. Streamable HTTP ou SSE — ok (Glama: Streamable HTTP, Healthy, uptime 71,4%/24h,
   último teste 19/12 12:48 UTC).
4. Listado como Glama connector com badge — ok, badge abaixo.
5. **Backlink obrigatório:** só mergeiam PR mostrando que o *site* linka de volta
   para a listagem do Glama; URL da página com o link vai na descrição do PR.
   README do GitHub ou a própria página do Glama não contam. Hoje o HTS não tem
   site próprio com esse link (página do Actor na Apify é candidata, a confirmar
   se aceitam; alternativa é página simples no domínio existente).
6. **Star no repo pela conta que abre o PR é obrigatório.**
7. Ordem alfabética na categoria; descrição de 1 frase, até 120 caracteres;
   marcador de auth: 🔐 OAuth (caminho principal da Apify) ou 🔑 token.

## Entrada pronta (rascunho, não enviada)
Categoria sugerida: Finance (alternativa: E-Commerce). Nome/homepage a definir
conforme o backlink (item 5).

```markdown
- [US HTS Tariff & Landed Cost](HOMEPAGE_COM_BACKLINK) `https://mcp.apify.com?tools=ferraz_michel/usitc-hts-tariff-mcp`
  [![US HTS Tariff & Landed Cost MCP connector](https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp)
  🔐 - USITC HTS duty rates and landed cost with Chapter 99, MPF/HMF and origin comparison.
```
Descrição: 91 caracteres (limite 120).

## Recomendação
Não abrir PR hoje. Sequência de segunda, junto da sessão agrupada:
1. Adicionar link para a listagem do Glama na página do Actor (README novo do HTS,
   já aprovado para segunda) e confirmar se isso satisfaz o backlink; se não,
   página mínima em domínio próprio.
2. Michel dá star no repo (conta ferrazmichel).
3. Abrir PR sabendo do risco do handshake com auth; se o CI reprovar por isso,
   matar o canal sem custo (critério anterior: sem merge em 45 dias = abandonar).
