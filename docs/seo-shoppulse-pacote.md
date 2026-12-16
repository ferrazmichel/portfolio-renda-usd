# SEO ShopPulse — pacote preparado em 15/12/2026 (aguardando aprovação para publicar)

## Diagnóstico da landing (ferrazmichel.github.io/shoppulse-docs)
- ✅ Title e meta description bons, com keywords certas.
- ❌ Sem canonical, sem Open Graph/Twitter Card (compartilhamento sem preview rico).
- ❌ Sem dados estruturados (SoftwareApplication + FAQPage) — perde rich results.
- ❌ Sem robots.txt e sem sitemap.xml no repo.
- ❌ Página única: nenhuma página mirando buscas de intenção ("how to check if a shopify store has facebook pixel", "shopify app detector", "export shopify products csv without admin").
- ❌ Landing não indexada (verificado em 15/12/2026): falta submeter no Search Console e backlinks (SaaSHub já aponta pra ela; Ask & Offer e Indie Hackers vão apontar).

## Ajustes de texto/código prontos para aplicar no repo shoppulse-docs
1. `<link rel="canonical" href="https://ferrazmichel.github.io/shoppulse-docs/" />`
2. Open Graph + Twitter Card com título, descrição e imagem (screenshot existente).
3. JSON-LD SoftwareApplication: name, applicationCategory BrowserApplication, operatingSystem Chrome, offers Free US$0 e Pro US$15/mês, author Michel Ferraz.
4. JSON-LD FAQPage a partir das 5 perguntas já existentes na página.
5. robots.txt permitindo tudo + linha do sitemap.
6. sitemap.xml com a home (e futuras páginas de conteúdo).

## Páginas de conteúdo propostas (intenção de busca, CTA pra Chrome Web Store)
1. "How to check which pixels a Shopify store is running (Meta, TikTok, GA4)" — guia manual + atalho com ShopPulse.
2. "How to see which apps a Shopify store uses" — sinais no HTML + detector.
3. "Export a Shopify store's product catalog to CSV without admin access" — /products.json explicado + exportação 1 clique.

## Fora do texto (precisa de Michel ou de tempo)
- Adicionar a propriedade no Google Search Console e submeter o sitemap (conta dele).
- Backlinks: SaaSHub (feito), Indie Hackers, Dev.to, diretórios de extensões.
- Chrome Web Store: título/descrição/screenshots são editáveis no Developer Dashboard (login dele); preparar texto otimizado com keywords "shopify pixel checker", "shopify app detector", "shopify store inspector".
