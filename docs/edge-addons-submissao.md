# ShopPulse — pacote de submissão Microsoft Edge Add-ons (17/12/2026)

> **Status: preparado, NÃO submetido. Aguarda ok de Michel + login Microsoft/Hotmail dele no cartão seguro.**
> Hipótese/métrica/critério: ver `canal-novo-pesquisa-2026-12-17.md` (≥10 instalações ou ≥2 usuários semanais em 30 dias).

## Requisitos atuais verificados (17/12/2026)
- Registro no Partner Center **gratuito**, sem taxa. Conta Microsoft pessoal (MSA: Outlook/Live/Hotmail) obrigatória — conta de trabalho/escola não serve. Tipo de conta e país não mudam depois do cadastro; publisher display name até 50 caracteres.
- Pacote `.zip` com `manifest.json` na raiz. MV3 obrigatório para extensão nova.
- Remover `update_url` do manifest (a loja gerencia updates) — **já não existe no nosso manifest** ✅
- Nome e descrição curta vêm do manifest e são somente leitura no Partner Center; mudar exige novo pacote.
- Descrição longa: 250–10.000 caracteres por idioma.
- Logo da loja: 1:1, 300×300 recomendado (128×128 mínimo), por idioma.
- Screenshots: até 6, 640×480 ou 1280×800.
- Search terms: até 7 termos, 21 palavras no total, 30 caracteres cada.
- Página Privacy obrigatória e completa: single purpose, justificativa de cada permissão, declaração de remote code, data usage, privacy policy URL (exigida se coletar qualquer dado pessoal; no nosso caso declarar não-coleta + URL mesmo assim).
- Certificação: até 7 dias úteis, inclusive updates. Nova submissão durante revisão reinicia a fila.
- Fontes: learn.microsoft.com (Publish a Microsoft Edge extension; Developer policies), guias 2026 extensionlaunch/turbostarter.

## Pacote (repo `ferrazmichel/shopify-pixel-catalog-inspector`, privado)
Manifest atual conferido no GitHub em 17/12/2026:
- `manifest_version: 3`, versão `1.0.1`, nome "ShopPulse: Shopify Pixel, App & Catalog Inspector"
- Permissões: `activeTab`, `scripting`, `storage` (mínimas, sem host permissions / sem `<all_urls>`)
- Sem `update_url` ✅, ícones 16/32/48/128 presentes
- Descrição curta atual (vira a short description no Edge): "Inspect any Shopify store in 1 click: detect Meta/TikTok/GA4 pixels, theme, apps, pricing stats & export catalogs to CSV."
  - Decisão pendente: usar essa (idêntica ao pacote Chrome publicado) ou a nova proposta "Inspect any Shopify store in 1 click: 12 ad pixels & IDs, 20+ apps, theme, Plus signals, catalog stats & CSV/JSON export." — a nova subdimensiona menos, mas diverge do pacote Chrome até a próxima versão dele. Recomendação: submeter com a nova já no Edge e alinhar o Chrome na próxima versão do pacote.
- Zip: gerar a partir do build do repo com manifest na raiz, excluindo `docs/`, `tests/`, `store-assets/`, `.gitignore`, `package.json` se não forem runtime. Confirmar conteúdo final antes do upload na sessão de submissão.

## Textos da listagem (prontos para colar)

**Nome:** ShopPulse: Shopify Pixel, App & Catalog Inspector (vem do manifest)

**Descrição longa (952 caracteres, dentro do limite 250–10.000; mesma aprovada na Chrome Web Store, sem lista de pixels = sem keyword spam):**

ShopPulse is a Shopify pixel checker, app detector and store inspector that runs locally in your browser. Open any Shopify storefront, click the icon, and see what is actually installed — no account, no tracking, nothing leaves your browser.

What you get in one click:
• Theme, permanent myshopify.com domain, currency, country and Shopify Plus signals
• 12 ad and analytics pixels with their public IDs, including Meta, TikTok and GA4
• 20+ installed apps by category: reviews, subscriptions, upsells, loyalty, SMS and support
• Catalog summary and pricing stats from the store's public product feed
• One-click export to CSV or JSON

Free: unlimited inspections and a CSV preview of up to 25 products, no sign-up.
Pro ($15/month or $120/year): unlimited CSV/JSON exports and Markdown competitor audit briefs, activated with a license key.

Built for freelancers and agencies auditing client and competitor stores before touching ads, themes or apps.

**Categoria:** Shopping (alternativa: Developer Tools — escolher Shopping, público lojista/agência)
**Website:** https://ferrazmichel.github.io/shoppulse-docs/
**Support:** ferrazmichel@gmail.com
**Privacy policy:** https://ferrazmichel.github.io/shoppulse-docs/privacy.html (página existe no repo shoppulse-docs ✅)
**Search terms (7):** shopify pixel checker / shopify app detector / shopify store inspector / competitor research / shopify audit / pixel id finder / store catalog export

## Assets prontos
- Logo 300×300: `~/workspace/shoppulse-assets/logo300.png` (gerado do logo512 em 17/12)
- Screenshots 1280×800 (aprovadas na CWS, ordem 01–02–03): `~/workspace/your_files/portfolio-renda-usd/cws-screenshots/01-audit-any-shopify-store.png`, `02-pixels-ids-apps.png`, `03-catalog-pricing-export.png`
- Tiles promocionais: opcionais, pular na primeira submissão. Vídeo: nenhum.

## Página Privacy — textos prontos
- **Single purpose:** "ShopPulse inspects a Shopify storefront the user is viewing and reports its theme, installed apps, ad/analytics pixels with public IDs, and public catalog statistics, with CSV/JSON export. It runs only when the user clicks the extension icon."
- **activeTab:** "Access the current tab only after the user clicks the icon, to read the storefront the user chose to inspect."
- **scripting:** "Inject the inspection script into the active tab on user click to detect pixels, apps and theme signals in the page."
- **storage:** "Store the user's Pro license key and local preferences on the device. No browsing data is stored or transmitted."
- **Remote code:** No — todo o código vem no pacote; a validação da license key Pro chama a API da Dodo Payments, sem executar código remoto.
- **Data usage:** não coleta, não transmite, não vende dados pessoais; inspeção 100% local; sem analytics/telemetria.

## Notes for certification (pronto)
"Free to test without an account: open any public Shopify storefront (e.g. a store using Shopify), click the ShopPulse icon, and the popup shows theme, pixels with public IDs, installed apps and catalog stats, with CSV export preview. Pro features (unlimited exports, Markdown briefs) require a paid license key sold on our website; all core inspection is free and works without sign-up. The extension only reads the active tab after the user clicks, collects no data, and makes no network calls except license validation for Pro users."

## Checklist — o que Michel precisa fazer
1. Dar o ok para submeter.
2. Completar o cartão seguro de login Microsoft com a conta Hotmail antiga (ferraz.michel@hotmail.com) quando o navegador pedir — é a conta que vira dona da extensão; tipo Individual, país Brazil, publisher display name "Michel Ferraz".
3. Se o Partner Center pedir verificação de identidade/e-mail, concluir no aparelho.
4. Nada mais: upload do zip, textos, assets e privacy page são preenchidos pelo Muse na sessão.

## Riscos/observações
- Conta Microsoft antiga pode pedir recuperação/verificação (mesma conta do Facebook antigo) — reservar tempo na sessão.
- Descrição curta divergente entre Edge e Chrome até a próxima versão do pacote Chrome (decisão acima).
- Certificação até 7 dias úteis; não submeter update enquanto estiver em revisão.
- Após publicar: adicionar link do Edge na landing e medir instalações/usuários em 30 dias contra o critério.
