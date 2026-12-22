# awesome-remote — próximo passo após HTS (22/12/2026)

Estado: itens 1 (Ask & Offer) e 2 (HTS na Apify, build 0.1.5) concluídos cedo hoje.
Restam na fila: awesome-remote, Pinterest, Quora, SaaSHub (opcional).

## Trava do awesome-remote
A lista `punkpeye/awesome-remote-mcp-servers` só mergeia PR se o site/página do
servidor linkar de volta para a listagem do Glama (URL com o link vai na descrição
do PR). A edição do README do HTS aplicada hoje adicionou o exemplo de input e
suavizou o "batch", mas não incluiu esse link — então o PR ainda reprovaria nesse
requisito.

## Trecho pronto para o README do Actor (aguardando ok para publicar)

```markdown
[![US HTS Tariff & Landed Cost MCP connector](https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ferrazmichel/usitc-hts-tariff-mcp)
```

Página com o link (para a descrição do PR): https://apify.com/ferraz_michel/usitc-hts-tariff-mcp
Ressalva registrada em 19/12: confirmar se aceitam a página do Actor como "site";
se não, página mínima em domínio próprio.

## Depois do backlink
1. Michel dá star em `punkpeye/awesome-remote-mcp-servers` (obrigatório para quem abre o PR).
2. PR com a entrada já preparada em `awesome-remote-mcp-hts-2026-12-19.md`
   (categoria Finance, descrição de 91/120 caracteres, marcador 🔐).
3. Risco conhecido: o CI testa o handshake MCP sem token e o endpoint da Apify
   exige conta/token — se reprovar por isso, matar o canal sem custo.
