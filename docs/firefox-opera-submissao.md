# ShopPulse — pacotes Firefox AMO + Opera Add-ons (18/12/2026)

> **Status: preparados, NÃO submetidos. Aguardam ok + login de Michel (Mozilla c/ 2FA; conta Opera).**
> Hipótese/métrica/kill: `canais-novos-pesquisa-2026-12-18.md` itens 1 e 3 (≥10 instalações ou ≥2 usuários semanais/30d mantém; <5 e 0 semanais = manter listagem sem investir).

## Pacotes gerados (a partir do zip Edge 1.0.1, repo não alterado)
- Firefox: `~/workspace/shoppulse-assets/shoppulse-firefox-1.0.1.zip` (18.123 bytes, 10 arquivos, manifest na raiz)
- Opera: `~/workspace/shoppulse-assets/shoppulse-opera-1.0.1.zip` (18.007 bytes, idem)
- Screenshots Opera 612×408: `~/workspace/shoppulse-assets/opera-screenshots/opera-1..3.png` (redimensionadas das aprovadas 1280×800)
- Logo: `logo512.png` / `logo300.png` em `~/workspace/shoppulse-assets/`; screenshots 1280×800 em `cws-screenshots/`

## Adaptações feitas nos dois pacotes
1. **Shim cross-browser** em `popup.mjs`: `const extApi = globalThis.browser ?? globalThis.chrome;` e `chrome.tabs/scripting/storage` → `extApi.*` (Firefox usa `browser.*` com Promises; Chromium segue `chrome.*`). Sintaxe validada (`node --check`).
2. **URLs atualizadas** p/ domínio próprio: privacy `https://tryshoppulse.com/privacy.html` (200 ✅) e pricing `https://tryshoppulse.com/#pricing` (antes github.io).
3. Sem background/service worker no produto (só popup) → nada a portar nesse ponto. `scripting.executeScript` com `world:"MAIN"` suportado no Firefox desde 128.

## Firefox (AMO) — específico
- Manifest: `browser_specific_settings.gecko.id = "shoppulse@tryshoppulse.com"` (**permanente** após publicar — confirmar ok), `strict_min_version: "140.0"` (consentimento de dados embutido), `data_collection_permissions: {required:["none"], optional:["authenticationInfo"]}` — opcional porque a license key Pro só é enviada à Dodo se o usuário ativar o Pro; inspeção não transmite nada.
- **Nome encurtado p/ 40 caracteres** (limite AMO 45; o nome Chrome tem 46): "ShopPulse: Shopify Pixel & App Inspector".
- `web-ext lint`: **0 erros**, 1 warning (Android <142 sem suporte à declaração de dados — listagem desktop-only, aceitável).
- Código não minificado/bundled → sem submissão de source separada.
- Conta Mozilla gratuita, **2FA obrigatório** p/ submeter; revisão manual pode levar dias/semanas.
- Categoria sugerida: Shopping (alternativa Web Development). Licença: proprietária/todos os direitos (produto comercial freemium) — escolher na tela.
- Summary (≤250): "Inspect any Shopify store in 1 click: 12 ad pixels & IDs, 20+ apps, theme, Plus signals, catalog stats & CSV/JSON export."
- Descrição longa: mesma do Edge (arquivo `edge-addons-submissao.md`), trocando website p/ https://tryshoppulse.com.
- Notes for reviewers: mesmo texto do Edge ("Free to test without an account…"), acrescentar: "Desktop only. Data collection: none required; optional authenticationInfo is the Pro license key the user pastes, sent only to Dodo Payments for validation."

## Opera Add-ons — específico
- Mesmo zip Chromium/MV3 (nome completo mantido, sem "Opera" no título ✅, sem JS externo ✅).
- Conta Opera gratuita; moderadores testam manualmente, revisão pode demorar.
- Categoria: Shopping. Summary = descrição curta do manifest. Descrição longa = mesma do Edge c/ website novo.
- Ícone 512 (logo512), screenshots 612×408 geradas (máx 3).
- Support: ferrazmichel@gmail.com · Website: https://tryshoppulse.com · Privacy: https://tryshoppulse.com/privacy.html
- Platforms tested: declarar só o que for verdade na sessão (não testado em Opera ainda — ideal testar o zip no Opera antes/declarar Chromium-based).

## Checklist Michel (sessão de submissão)
1. Ok p/ submeter os dois + confirmar o gecko.id permanente.
2. Login Mozilla (criar conta se não tiver) + ativar 2FA quando pedir.
3. Login/criar conta Opera.
4. Nada mais: upload, textos e assets preenchidos pelo Muse na sessão. Nenhum pagamento (ambas gratuitas).

## Riscos/observações
- Não testado em Firefox/Opera reais ainda (sem navegador aqui) — primeiro teste é a própria revisão; se AMO/Opera apontarem bug, corrigir e resubmeter.
- Divergência de nome Firefox vs Chrome/Edge/Opera (limite 45) — cosmética.
- Após publicar: links na landing + medir 30d contra critério.
