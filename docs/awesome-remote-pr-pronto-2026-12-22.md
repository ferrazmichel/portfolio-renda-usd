# awesome-remote — PR pronto para o ok de Michel (22/12/2026)

Verificado em 22/12/2026 ~15h14 (America/Sao_Paulo):
- Backlink público no ar: a página https://apify.com/ferraz_michel/usitc-hts-tariff-mcp
  mostra no fim do README a seção "MCP directory" com link "Glama" para
  https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp
  ("Last modified: 9 minutes ago" na conferência). O cache que segurava a versão
  antiga já propagou.
- HTS ainda não listado: busca de código por `usitc-hts` em
  punkpeye/awesome-remote-mcp-servers retornou 0 resultados.
- Categoria Finance, posição alfabética entre "TronSave" e "USDi".

## Entrada exata do PR
```markdown
- [US HTS Tariff & Landed Cost](https://apify.com/ferraz_michel/usitc-hts-tariff-mcp) `https://mcp.apify.com?tools=ferraz_michel/usitc-hts-tariff-mcp`
  [![US HTS Tariff & Landed Cost MCP connector](https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp)
  🔐 - USITC HTS duty rates and landed cost with Chapter 99, MPF/HMF and origin comparison.
```

## Descrição do PR (rascunho)
Adds US HTS Tariff & Landed Cost, a remote MCP server for USITC HTS duty rates
and landed-cost calculation (Chapter 99, MPF/HMF, origin comparison), hosted on
Apify with OAuth. Backlink to the Glama listing is live at the end of the Actor
page README ("MCP directory" section): https://apify.com/ferraz_michel/usitc-hts-tariff-mcp

## O que falta (nada publicado ainda)
1. Star de Michel (conta ferrazmichel) em punkpeye/awesome-remote-mcp-servers —
   requisito do CONTRIBUTING para a conta que abre o PR.
2. Ok de Michel para abrir o PR com a entrada acima.
Risco conhecido: o CI confere o handshake MCP sem token e o endpoint da Apify
exige conta/token — pode reprovar; se reprovar por isso, matar o canal sem custo
(critério: sem merge em 45 dias = abandonar).
Depois deste item, a fila combinada segue: Pinterest (12 pins), Quora, SaaSHub opcional.
