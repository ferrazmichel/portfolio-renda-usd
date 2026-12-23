# Produto A — 2026 1099-NEC Contractor Tracker & W-9 Kit (Etsy)

## 1. Gerar a planilha (5 min, só navegador)

1. Logado na conta Google pessoal, abrir https://script.google.com → **Novo projeto** (projeto *standalone*, não pela planilha).
2. Apagar o conteúdo padrão, colar todo o [`build_1099_tracker.gs`](build_1099_tracker.gs) e salvar.
3. Selecionar a função `buildTracker` → **Executar** → autorizar (é a sua própria conta).
4. O log mostra a URL da planilha criada no seu Drive. Conferir as abas e os casos de exemplo (tabela abaixo).
5. Compartilhar a planilha como **"Qualquer pessoa com o link: Leitor"** e trocar o final da URL `/edit...` por **`/copy`**. Testar o link numa janela anônima.

**Link de entrega (validado em 22/12/2026; permissão pública confirmada em 23/12/2026):** https://docs.google.com/spreadsheets/d/1YUbfys1zUD_AzSE_xBO6oeAmfmY5nyOLv4MLbEOqKkU/copy — não publicar fora do PDF de entrega.

> **Para atualizar a planilha já compartilhada sem mudar o link `/copy`:** cole o novo `build_1099_tracker.gs` no projeto standalone e execute **`updateExistingSheet`** (em vez de `buildTracker`).

Como o script é *standalone*, a planilha entregue não carrega código — o comprador não vê pedido de autorização.

**Resultado esperado dos dados de exemplo (conferência):**

| Contratado | Federal 1099-NEC? | Box 1 | Próxima ação |
|---|---|---|---|
| Jordan Rivera | YES – file 1099-NEC | $3,600 (mercadoria avulsa de $300 excluída) | Issue 1099-NEC by Feb 1, 2027 |
| Casey Morgan | YES – file 1099-NEC | $2,500 (PayPal de $600 excluído) | Request W-9 now (exposição $600) |
| Brightline Marketing Inc. | Exempt – corporation | — | Keep W-9 on file |
| Summit Legal Group PC | YES – attorney fees | $2,500 | Issue 1099-NEC by Feb 1, 2027 |
| Taylor Brooks | No – below threshold | — | Request W-9 now |

## 2. Anúncio Etsy

**Preço de lançamento:** US\$ 12,99 (mediana do top 10 do Muse ≈ US\$ 8–9; sem avaliações não dá para cobrar US\$ 19). Subir para US\$ 14,99–16,99 após 5 avaliações. Pacote com o produto B: US\$ 19,99.

**Status:** 🟢 **Publicado em 23/12/2026** na loja `TaxSheetStudioCo` — https://www.etsy.com/listing/4647045589/1099-contractor-spreadsheet-2026-google

**Título publicado (14 palavras, 0 repetições):**
`1099 Contractor Spreadsheet 2026, Google Sheets 1099-NEC W-9 Payment Tracker, Small Business Tax Template`

**13 tags (≤ 20 caracteres):**
`1099 contractor`, `1099 nec template`, `contractor tracker`, `w9 tracker`, `1099 spreadsheet`, `contractor payments`, `freelancer payments`, `small business tax`, `google sheets`, `bookkeeping template`, `tax spreadsheet`, `tax season 2026`, `business expense log`

**Descrição:**

> Know exactly which contractors need a Form 1099-NEC for 2026 — before the Feb 1, 2027 deadline.
>
> This Google Sheets tracker does more than add up payments. It applies the rules most templates skip:
>
> ✔ New 2026 federal threshold ($2,000) built in — editable for future years
> ✔ Excludes card, PayPal, Venmo and Stripe business payments (covered by Form 1099-K / IRC §6050W rules)
> ✔ Excludes standalone merchandise/goods (not incidental to a service), rent (1099-MISC) and adequately accounted-for reimbursements
> ✔ Flags corporations as exempt — except attorney legal fees — and separates foreign contractors (W-8BEN)
> ✔ W-9 status for every contractor, with a ready-to-send request email and follow-up
> ✔ Estimates 24% backup withholding exposure when a W-9 is missing
> ✔ Optional state threshold field to flag contractors to check for state filing
> ✔ Dashboard: forms to file, missing W-9s, total Box 1, days until the deadline
> ✔ 1099 Summary tab with Box 1 amounts ready for IRS IRIS (requires TCC — apply early) or your e-file service
>
> WHAT YOU GET
> • 1 PDF with your instant-copy link (Google account required, free)
> • 7 tabs: Start Here, Dashboard, Contractors, Payments, 1099 Summary, W-9 Request Email, Settings
> • Sample data so you can see how it works — delete it in seconds
>
> WORKS WITH: Google Sheets (free). You can download it as Excel, but formulas are built and tested for Google Sheets.
>
> PLEASE NOTE: This is a digital download — no physical item ships. This tracker is an organizational tool, not tax or legal advice. Rules have exceptions; confirm with the IRS instructions for Forms 1099-MISC and 1099-NEC or a tax professional.

**Configuração:** Digital · Feito por mim · Template · Renovação automática · sem variações.

## 3. PDF de entrega (1 página)

- Título: *Your 2026 1099-NEC Contractor Tracker*
- Botão grande: **CLICK HERE TO MAKE YOUR COPY** → link `/copy`
- 3 passos: (1) clique e faça login no Google; (2) clique em *Make a copy*; (3) abra a aba *START HERE*.
- Rodapé: *Questions? Message us on Etsy.* + aviso organizacional (sem aconselhamento fiscal).
- **Canva editável (Muse):** https://www.canva.com/design/DAHefF2BpRc/zMGfiW6TrcFBksRGbnnSwQ/edit
- **PDF final pronto para upload (v2):** `../etsy-entrega-final-2026-12-23/v2-final/A-delivery-PDF-final.pdf`

## 4. Imagens (5–7, 2000×2000 ou 4:3)

- **Canva editável (Muse):** https://www.canva.com/design/DAHee24REVQ/geAZfgkPBCFTXRH-2czj_g/edit
- **PNGs 2000×2000 prontos para upload (v2):** `../etsy-entrega-final-2026-12-23/v2-final/A-imagens/A1..A7`

1. Capa: notebook com o Dashboard + selo "Updated for the 2026 $2,000 rule" + "Google Sheets · Instant Download".
2. Contractors com as colunas "Federal 1099-NEC?" e "Next action" em destaque.
3. Payments mostrando a exclusão automática de PayPal/cartão (1099-K).
4. 1099 Summary (Box 1 pronto).
5. Aba W-9 Request Email.
6. "What's included" (lista das 7 abas).
7. "How it works" em 3 passos (o mesmo do PDF).
