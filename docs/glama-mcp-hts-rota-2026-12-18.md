# Rota Glama / MCP Registry — Actor HTS (verificação 18/12/2026)

Status: **verificação apenas. Nada publicado, submetido ou reivindicado.**
Actor: `ferraz_michel/usitc-hts-tariff-mcp` — US Tariff, HTS Code & Landed Cost Calculator.
Baseline: 3 usuários totais, última run 12/12/2026, US$ 0,005/registro pay-per-event.

## Veredito

**Viável sem wrapper e sem pacote.** A rota certa é publicar uma entrada
*remote-only* no MCP Registry oficial apontando para o endpoint hospedado da
Apify com só o Actor HTS pré-selecionado. O Glama importa endpoints
Streamable HTTP do registry de hora em hora, sem revisão manual, e a listagem
resultante pode ser reivindicada com a conta GitHub `ferrazmichel`.

Isso corrige a pesquisa de canais de hoje cedo, que tratava pacote/wrapper
como pré-requisito. O próprio FAQ do Glama usa exatamente este caso como
exemplo: um Actor servido em `https://mcp.apify.com?tools=you/actor` não pode
ser reivindicado por domínio/endpoint, então a instrução é publicar no
registry oficial sob o namespace GitHub com a mesma URL; o Glama importa
(geralmente em ~1h), substitui a listagem e o dono reivindica via GitHub.

Endpoint proposto (sintaxe atual `tools=`; o antigo `actors=` ainda funciona,
mas não usar em listagem nova):

```
https://mcp.apify.com?tools=ferraz_michel/usitc-hts-tariff-mcp
```

## Achado: já existe listagem Glama da suíte, unhealthy

- https://glama.ai/mcp/connectors/com.apify.mcp/us-gov-mcp-suite
- Namespace `com.apify.mcp` (não é do Michel), descrição desatualizada
  (7 datasets; hoje são 8), status **Unhealthy**, uptime 0% em 24h,
  último teste 18/12/2026 16:29 UTC, transporte Streamable HTTP, OAuth.
- Causa provável indicada pela própria página: health check sem credencial
  de teste. Sem claim + test profile, ela ranqueia abaixo de connectors
  saudáveis e não descobre as tools.
- Não foi encontrada listagem Glama específica do HTS nem entrada
  `io.github.ferrazmichel/*` no registry (busca pública 18/12; confirmar na
  API do registry antes de publicar).

Consequência prática: em vez de tentar reivindicar a listagem da suíte
(claim por domínio/endpoint não funciona em URL da Apify), publicar a
entrada própria do HTS no registry e reivindicar essa. A suíte pode ganhar
entrada própria depois, com URL distinta listando os 8 Actors, se o piloto
mostrar sinal.

## Requisitos conferidos

### MCP Registry oficial (preview — breaking changes/data resets possíveis)
- Guarda só metadados, não código. Remote-only: `server.json` com `remotes`,
  sem `packages`. URL remota precisa ser publicamente acessível.
- Nome `io.github.ferrazmichel/<nome>` exige login GitHub dessa conta
  (`mcp-publisher login github`, device flow). Namespace de domínio exigiria
  DNS TXT no apex ou arquivo `/.well-known/mcp-registry-auth` — desnecessário aqui.
- O registry verifica o dono do **namespace**, não o dono da URL remota.
  É isso que torna a URL da Apify listável sob o nome do Michel, sem
  fingir ownership do host: a descrição deve deixar claro que roda via Apify.
- `description` ≤ 100 caracteres. Versão única e **imutável** por publicação;
  corrigir metadado = publicar versão nova. Nome não tem rename.
- Headers podem ser declarados no `remotes[]` (`name`, `description`,
  `isRequired`, `isSecret`) sem incluir segredo nenhum.
- Pacotes (npm/PyPI/OCI/MCPB) só entram se houver pacote; cada tipo tem
  marcador de ownership próprio (`mcpName` no npm, `mcp-name:` no README do
  PyPI etc.). Não se aplica à rota remote-only.

### Apify MCP hospedado
- `https://mcp.apify.com` é Streamable HTTP. `?tools=<owner>/<actor>` expõe
  só aquele Actor como tool (mais helpers de run/storage), com o schema de
  input do Actor virando o schema da tool.
- Rodar Actor exige autenticação: OAuth (recomendado) ou
  `Authorization: Bearer <APIFY_TOKEN>`. Sem auth, só tools de descoberta
  funcionam — não é o nosso caso.
- Cobrança continua sendo a do Actor: quem chama usa a própria conta Apify
  e paga o pay-per-event (US$ 0,005/registro) + plataforma. Michel recebe
  como hoje. Nenhum custo novo de hospedagem.

### Glama
- Sync horário do registry oficial, sem revisão manual; depois, claim.
- Claim de connector `io.github.ferrazmichel/*`: vincular a conta GitHub
  correspondente. Grátis e self-serve.
- Connector com auth pode ser listado; para health check saudável e
  descoberta de tools é preciso **test profile** (Admin → Test Profile):
  API key Bearer ou OAuth. O check de hora em hora só inicializa sessão e
  lista tools/prompts/resources — **não chama tools**, logo não gera run
  nem custo pay-per-event. Credenciais ficam criptografadas no Glama.
- Ranking de connector: relevância, health, ownership verificado, qualidade
  das tools (schema/descrições), thumbnail, suporte, publisher, recência.
  Sem test profile = unhealthy = fundo da busca, como a suíte hoje.

## server.json proposto (rascunho, não publicado)

```json
{
  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  "name": "io.github.ferrazmichel/usitc-hts-tariff-mcp",
  "title": "US HTS Tariff & Landed Cost (via Apify)",
  "description": "US HTS duty rates and landed cost with Chapter 99, MPF/HMF, via Apify (account required).",
  "version": "1.0.0",
  "repository": {
    "url": "https://github.com/ferrazmichel/us-gov-mcp-suite",
    "source": "github"
  },
  "websiteUrl": "https://apify.com/ferraz_michel/usitc-hts-tariff-mcp",
  "remotes": [
    {
      "type": "streamable-http",
      "url": "https://mcp.apify.com?tools=ferraz_michel/usitc-hts-tariff-mcp",
      "headers": [
        {
          "name": "Authorization",
          "description": "Apify API token, e.g. 'Bearer <token>'. Optional for clients that support OAuth sign-in to Apify.",
          "isRequired": false,
          "isSecret": true
        }
      ]
    }
  ]
}
```

Decisões embutidas: nome igual ao slug do Actor (reconhecível, permanente);
descrição de 92 caracteres com o diferencial (landed cost + Chapter 99 +
MPF/HMF) e o atrito declarado (conta Apify); header opcional porque OAuth é
o caminho recomendado. Conferir schema/campos opcionais com
`mcp-publisher validate` antes de publicar — a versão 1.0.0 não pode ser editada.

## Rotas comparadas

| Rota | Custo | Esforço | Veredito |
|---|---|---|---|
| A. Registry remote-only → import Glama → claim + test profile | US$ 0 | ~30–60 min Muse + ~10 min Michel (login GitHub, claim, token de teste) | **Recomendada** |
| B. Submeter connector direto no Glama | US$ 0 | similar, com revisão | Redundante: claim por domínio/endpoint não funciona em URL Apify; o próprio Glama manda fazer A |
| C. Add MCP Server via repo `us-gov-mcp-suite` | US$ 0 | baixo, mas repo é showcase, não servidor executável | Não: build/health do Glama falharia; sem Dockerfile/servidor stdio real |
| D. Wrapper stdio próprio (PyPI/npm) chamando o Actor | US$ 0 (PyPI/npm grátis) | ~0,5–1,5 dia: tool + schema espelhado, chamada run-sync, erros/timeout, testes, publicar pacote com marcador, server.json de pacote, README/licença/Dockerfile p/ score Glama | Só se A falhar ou se quiser listagem "server" com score/release e caminho p/ awesome-mcp-servers |
| E. Wrapper remoto hospedado próprio | hospedagem + auth/billing | dias + operação contínua | Não: se usar token do Michel, abuso vira custo dele; se exigir token do usuário, é a rota A com uma camada a mais |

Nota sobre D: wrapper stdio rodando na máquina do usuário com o
`APIFY_TOKEN` dele preserva a economia atual (ele paga o pay-per-event,
Michel recebe). É viável tecnicamente — precedente público de wrappers
finos sobre Actors pagos existe — mas compra pouco sobre a rota A: mesma
auth, mesmo custo por chamada, mais superfície para manter (schema do Actor
muda → wrapper desatualiza). Guardar como plano B.

## Riscos e atritos honestos

- **Concorrência gratuita no Glama:** já há servidores HTS gratuitos, sem
  cadastro e saudáveis (ex.: cyanheads/usitc-tariffs-mcp-server, TradeFacts,
  theluckystrike). Nosso diferencial é landed cost completo (Chapter 99,
  MPF/HMF, FTA/USMCA, comparação multi-país), não lookup básico — a
  listagem precisa vender isso, porque em preço/atrito perdemos.
- **Atrito de auth + pagamento:** conta Apify + OAuth/token + pay-per-event
  contra concorrente grátis sem login. Esperar conversão baixa; é teste de
  descoberta, não aposta de receita imediata.
- **Token de teste no Glama:** usar token dedicado, mínimo privilégio,
  revogável — nunca o token principal nem o token somente-leitura atual
  (Actors Read + List runs provavelmente não lista a tool do Actor; testar).
  Health check não chama tools, mas o token fica guardado no Glama.
- **Registry em preview:** metadado pode resetar/mudar antes do GA; versão
  publicada é imutável e não há unpublish (só deprecated/deleted via status).
- **Qualidade da tool = schema do Actor:** o Glama pontua nome/descrição/
  parâmetros da tool descoberta. Descrições de input do Actor viram a
  interface; revisar antes (clareza, limites, exemplos) vale mais que
  qualquer ajuste de listagem.
- Fontes divergem sobre duplicidade de URL remota no registry (uma URL por
  nome vs. vários nomes por URL). Não importa aqui: HTS e futura suíte terão
  URLs distintas.

## Plano de execução (aguarda ok de Michel)

1. Michel aprova nome/descrição do rascunho acima (permanentes).
2. Muse: instalar `mcp-publisher`, validar `server.json`, confirmar na API
   do registry que o nome está livre.
3. Michel: `mcp-publisher login github` (device code) — ou autorizar o
   fluxo via GitHub Actions OIDC no repo, sem segredo guardado.
4. Muse publica, confere a entrada na API do registry.
5. Aguardar import do Glama (~1h), Michel reivindica com GitHub, Muse
   orienta test profile (token dedicado), categorias, thumbnail, suporte.
6. Medir 45 dias: runs externos/usuários novos do HTS vs. baseline
   (3 usuários, última run 12/12). Kill: 0 runs externos novos = não
   replicar pros outros 7 nem pra suíte. Sinal: ≥3 usuários externos ou
   receita >0 = replicar (suíte e/ou Actors individuais) e considerar
   awesome-mcp-servers.

## Fontes (conferidas 18/12/2026)

- MCP Registry quickstart (remote-only, namespace ≠ URL, descrição ≤100):
  https://modelcontextprotocol.io/registry/quickstart
- Package types e marcadores de ownership:
  https://modelcontextprotocol.io/registry/package-types
- Glama FAQ (submit/claim de connector, caso Apify, test profile, sync horário):
  https://glama.ai/mcp/faq#faq-submit-mcp-connector
- Listagem atual da suíte no Glama:
  https://glama.ai/mcp/connectors/com.apify.mcp/us-gov-mcp-suite
- Apify MCP server (tools=, OAuth/Bearer): https://github.com/apify/apify-mcp-server
- Exemplo público de server.json remote-only apontando p/ Apify:
  https://dev.to/fast_data_asap/how-to-list-a-remote-mcp-server-in-the-official-mcp-registry-with-a-github-action-no-secrets-4h57
