# Domínio próprio para o ShopPulse — análise consultiva (17/12/2026)

> Nada foi comprado. Preços pesquisados em 17/12/2026 (USD/ano, sem impostos/IOF). Disponibilidade exata de cada nome só se confirma na busca/checkout do registrador — nomes "limpos" (shoppulse.*) têm homônimos ativos e provavelmente estão tomados ou premium.

## Resposta curta

**Vale comprar, sim — é o gasto mais barato com maior destrave do portfólio hoje.** Custo ~US$ 11/ano (~R$ 65/ano) num `.com` com prefixo, trabalho de migração de 1–2h (quase tudo do Muse; Michel só paga/cria conta, ~10 min). Destrava SaaSCity (recusado hoje pelo github.io), Uneed, elegibilidade ao BetaList, e-mail no domínio, confiança no outreach e SEO próprio. Não é gasto de mídia: é infraestrutura permanente, e cada mês sem domínio é autoridade/backlink acumulando num endereço que não é nosso.

## Opções de nome

Homônimos reais encontrados: ShopPulse alemão de monitoramento e-commerce (shoppulsehq.com, desde 2024), ShopPulse de oficinas automotivas (shoppulseus.com / Noregon), extensão Shopify homônima de outro dev, ShopPulse Etsy/Amazon no Firefox. Ou seja: **a marca "ShopPulse" sozinha não é defensável**; o domínio serve para operar, não para "dominar" o nome.

| Opção | Avaliação |
|---|---|
| shoppulse.com / .app / .io | Provavelmente tomados/premium; se aparecerem a preço padrão, ótimo, mas não pagar premium por eles |
| **getshoppulse.com** | Padrão SaaS consagrado (get-), curto, `.com` — **primeira escolha** |
| **tryshoppulse.com** | Idem, tom de teste grátis combina com free tier — segunda escolha |
| shoppulseapp.com | Claro, um pouco longo — terceira |
| useshoppulse.com | Alternativa aceitável |
| getshoppulse.app / tryshoppulse.app | Se os `.com` estiverem tomados; `.app` exige HTTPS (ok, GitHub Pages fornece) |
| shoppulse.io | Evitar: renovação US$ 50/ano na Cloudflare, 4,5× o `.com` |
| shoppulsehq.com | Tomado pelo homônimo alemão — fora |

Regra de compra: só a preço padrão de registro. Se o nome escolhido estiver premium (dezenas/centenas de US$), trocar de nome, não pagar.

## Custo anual por registrador (pesquisado 17/12/2026)

| Registrador | .com registro | .com renovação | .app registro | .app renovação | .io renovação |
|---|---|---|---|---|---|
| **Cloudflare Registrar** | US$ 11,17 | **US$ 11,17** | US$ 8,20 | US$ 14,20 | US$ 50,00 |
| Porkbun | US$ 11,81 | US$ 11,81 | US$ 8,75 | US$ 14,93 | US$ 51,80 |
| Namecheap | US$ 11,38 (promo) | US$ 19,98 | US$ 10,98 (promo) | US$ 22,98 | US$ 75,98 |

- **Cloudflare é a recomendação**: preço de custo (sem markup), renovação igual ao registro, e já junta DNS + Email Routing grátis na mesma conta. Ressalva: exige usar o DNS da Cloudflare (para nós, vantagem).
- Porkbun é alternativa honesta (renovação justa, sem armadilha).
- Namecheap: promoção no 1º ano, renovação ~80% mais cara — evitar para segurar o domínio.
- Total realista: **~US$ 11/ano ≈ R$ 65/ano** (+ IOF do cartão). Menos que 1 mês de Pro vendido (US$ 15). Comparação: novembro do portfólio custou US$ 15,44 sem domínio; isto é da mesma ordem, mas permanente.
- Opcionais que NÃO precisamos agora: e-mail pago, WHOIS privacy (incluso grátis nos três), certificado (grátis via GitHub Pages/Let's Encrypt).

## Trabalho de migração (GitHub Pages continua hospedando)

Estimativa: **1–2h de trabalho do Muse + ~10 min de Michel** (criar conta Cloudflare/pagar). Propagação DNS/HTTPS: minutos a 24h (teto oficial do GitHub).

1. Registrar domínio na Cloudflare, auto-renovação ligada.
2. DNS: registros A do apex para os IPs do GitHub Pages + CNAME `www` → `ferrazmichel.github.io`; arquivo CNAME no repo `shoppulse-docs`; Enforce HTTPS quando o certificado emitir. Apex e www redirecionam entre si automaticamente; o endereço github.io antigo passa a redirecionar para o domínio novo (links já divulgados não quebram).
3. Trocar no site: canonical, Open Graph, JSON-LD, sitemap.xml, robots.txt e links internos das 8 páginas para o domínio novo (busca-e-substitui, commit único).
4. Search Console: nova propriedade de domínio (verificação por DNS TXT na Cloudflare, cobre apex+www), enviar sitemap novo. Obs.: a ferramenta Change of Address não se aplica a propriedade de caminho (`ferrazmichel.github.io/shoppulse-docs/`), então a migração se apoia no redirect do GitHub + canonicals + sitemap — suficiente, porque a landing ainda quase não tem tráfego/indexação a perder. **Este é o momento mais barato para migrar: quanto mais backlink/tráfego no github.io, mais cara a troca.**
5. Badges/diretórios: badges (TheSaaSDir, Fazier, SaaSCity) continuam no footer — reverificação automática lê o domínio novo; atualizar URL do site em SaaSHub, Indie Hackers, Product Hunt, Dev.to, Fazier/TheSaaSDir e nas lojas Chrome/Edge (website/support/privacy) na próxima edição de cada um, sem pressa onde houver revisão.
6. E-mail: Cloudflare Email Routing grátis — `hello@`/`support@dominio` encaminhando ao Gmail. Receber é grátis e ilimitado; responder *como* o domínio exige serviço de envio (Workers Paid US$ 5/mês ou caixa postal paga) — **não contratar agora**; só receber já resolve verificação de diretórios e suporte. Atenção: o truque Gmail "send as" para terceiros acaba em jan/2027, então não construir sobre ele.
7. Reenviar SaaSCity (badge já está no site) e submeter Uneed na fila grátis.

## Benefícios em outras frentes

- **Diretórios**: SaaSCity destravado de imediato (recusa de hoje foi só o subdomínio). Uneed pede landing "real" (não vercel/netlify/github). BetaList exige domínio próprio (mas é pago — elegibilidade, não recomendação de pagar agora). SaaSHub pede e-mail no domínio para submissões novas. AlternativeTo/TinyLaunch/StartupBase também tratam melhor produto com domínio.
- **Confiança/conversão**: outreach para agências e página de checkout com domínio próprio vs `ferrazmichel.github.io/shoppulse-docs` — a segunda parece projeto pessoal; a primeira, produto. Para quem vende auditoria a agência, isso pesa mais que qualquer badge.
- **SEO**: autoridade e backlinks (Dev.to, diretórios, badges) passam a acumular num ativo nosso, portável entre hospedagens; canonical próprio encerra a dependência do subdomínio do GitHub.
- **E-mail profissional**: support@ para lojas/diretórios e futuras verificações (SaaSHub, lojas, Dodo).
- **Futuro**: subdomínios para app/docs/status, landing de waitlist do app Shopify (ideia 2) e da lista curada (ideia 1) sem novo registro; se o ShopPulse virar app, o domínio já existe.
- **Portabilidade**: sair do GitHub Pages um dia (ex.: Cloudflare Pages) vira troca de DNS, sem trocar URL pública. Nota: os termos do GitHub Pages desaconselham uso primariamente comercial/SaaS — outro motivo para o domínio ser nosso e a hospedagem ser trocável.

## Riscos e custos ocultos

- **Marca fraca/homônimos**: domínio não resolve colisão de nome nem dá direito de marca; não investir em premium nem em identidade pesada sobre "ShopPulse" até haver receita. Se um homônimo reclamar, trocar de nome com domínio novo custa outros US$ 11 — barato enquanto pequeno.
- **Renovação esquecida** = perder o domínio e os backlinks. Mitigação: auto-renovação + cartão válido + lembrete anual.
- **Migração malfeita** (canonical/sitemap esquecidos, badge fora do ar) pode pausar reverificações de diretório — mitigado pelo checklist acima e por fazer tudo num commit só.
- **Câmbio/IOF**: custo em USD; variação cambial muda os ~R$ 65, sem relevância na meta de R$ 1.650/mês (0,3% da meta anualizada).
- **Não gera usuário sozinho**: domínio destrava canais e confiança; não substitui distribuição. Critério de sucesso continua sendo usuários/avaliações, não "site bonito".

## Recomendação consultiva

1. **Comprar agora, 1 domínio, `.com` com prefixo** — ordem de tentativa: `getshoppulse.com` → `tryshoppulse.com` → `shoppulseapp.com` → equivalentes `.app`. Só a preço padrão (~US$ 11); premium = troca de nome.
2. **Registrador: Cloudflare** (custo + DNS + e-mail routing grátis). Michel cria a conta e paga (~10 min); Muse faz DNS, migração, canonicals, sitemap, Search Console e reenvio ao SaaSCity/Uneed.
3. **Não comprar**: `.io`, premium, e-mail pago, segundo domínio defensivo, BetaList pago. Reavaliar e-mail de envio só quando houver cliente pagante.
4. **Timing**: fazer antes do lançamento no Fazier (15/01/2027) e da retomada do Reddit (26/12), para os links desses canais já nascerem no domínio definitivo.

Custo total da decisão: ~US$ 11/ano e uma tarde de migração do Muse. É menos que o custo de novembro do portfólio e remove um bloqueio que já nos custou um diretório hoje e custaria os próximos.
