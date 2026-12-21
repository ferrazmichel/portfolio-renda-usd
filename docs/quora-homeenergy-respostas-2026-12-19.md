# Quora — HomeEnergyCalcs, respostas preparadas (19/12/2026)

Nada publicado. Aguardando aprovação de Michel. Regras do canal (pesquisa 18/12): autopromoção só dentro de resposta sincera/direta/útil, disclosure de afiliação, sem affiliate links, resposta tem que se sustentar sem clique; produto promovido exige Professional Business Profile — confirmar perfil antes de publicar. Hipótese/métrica/kill: 6 respostas em 3 semanas; kill se <50 views totais ou 0 cliques UTM em 45 dias. Espaçar publicações (não postar todas no mesmo dia), 1 link por resposta no máximo, com UTM `?utm_source=quora&utm_medium=answer`.

Dados usados: só os já publicados — EIA Electric Power Monthly Table 5.6.A, setembro/2026 preliminar: média US 18.17¢/kWh, Hawaii 48.31¢, Nevada 13.25¢, California 30.86¢, ME/MA/CA/RI ~30–31¢, NV/TN/LA/UT/KY <13.6¢. Slugs de destino validados ao vivo em 19/12.

Disclosure padrão (fechar cada resposta): "Disclosure: I run HomeEnergyCalcs, a free calculator site — the numbers above stand on their own, the link is just where I keep the state table updated."

---

## 1. Heat pump vs gas furnace — custo de operação
Pergunta-alvo (perene, várias variantes no Quora; escolher a com mais views no dia): "Is a heat pump cheaper to run than a gas furnace?"
Destino: https://homeenergycalcs.com/heat-pump-vs-gas

> It depends almost entirely on your local electricity rate, and the math is simpler than most answers make it.
>
> A heat pump with a seasonal COP of 3 turns 1 kWh of electricity into 3 kWh of heat. So your cost per kWh of heat is just your electricity rate divided by 3:
>
> - US average electricity (18.17¢/kWh, EIA Sep 2026): ~6.1¢ per kWh of heat
> - Nevada (13.25¢): ~4.4¢
> - California (30.86¢): ~10.3¢
> - Hawaii (48.31¢): ~16.1¢
>
> A 95% gas furnace delivers about 27.8 kWh of heat per therm. Break-even gas price = 27.8 × your heat cost. At the US average rate that's ~$1.69/therm: if your all-in gas price (supply + delivery, check the bill, not the headline rate) is below that, gas is cheaper to run; above it, the heat pump wins. In California the break-even rises to ~$2.86/therm, which is why heat pumps pencil out there despite expensive electricity — gas delivery charges are high too.
>
> Two caveats: COP drops in deep cold (below ~20°F many air-source units fall to COP 2 or lower, and resistance backup heat is COP 1), and this is running cost only — installed cost and whether you also need AC replacement change the total picture.
>
> I keep the state-by-state rates and this break-even calculation updated here: [link]. Disclosure: I run HomeEnergyCalcs, a free calculator site — the numbers above stand on their own.

## 2. Custo de carregar EV em casa por milha
Pergunta-alvo: https://www.quora.com/How-much-does-it-cost-to-charge-an-electric-car-per-mile-How-many-miles-can-you-get-on-a-kilowatt-hour-kWh
Destino: https://homeenergycalcs.com/ev-charging-cost

> Cost per mile = your electricity rate ÷ your car's efficiency. Most EVs do 3–4 miles per kWh in mixed driving; use 3 to be conservative (winter, highway, bigger vehicle).
>
> At 3 mi/kWh, using EIA state averages (Sep 2026):
>
> - Nevada 13.25¢/kWh → ~4.4¢/mile
> - US average 18.17¢ → ~6.1¢/mile
> - California 30.86¢ → ~10.3¢/mile
> - Hawaii 48.31¢ → ~16.1¢/mile
>
> Same car, same driving: home charging costs 3.6× more per mile in Hawaii than in Nevada, purely because of the rate. At 1,000 miles/month that's roughly $44 vs $161.
>
> The two levers that actually move your number: (1) time-of-use/off-peak rates — many utilities sell overnight kWh well below the state average, and scheduling charging there is the cheapest change you can make; (2) where you charge — public DC fast charging at 40–50¢/kWh erases most of the fuel saving vs gasoline, so the home-charging assumption does all the work in EV savings claims.
>
> State table and a per-mile calculator: [link]. Disclosure: I run HomeEnergyCalcs, a free calculator site — the numbers above stand on their own.

## 3. Solar vale a pena / payback
Pergunta-alvo: https://www.quora.com/Are-solar-panels-worth-the-cost-for-homes
Destino: https://homeenergycalcs.com/solar-payback

> The honest answer is a formula, not a yes/no:
>
> Payback years = net installed cost ÷ annual bill savings.
>
> Annual savings is where most estimates go wrong, because a solar kWh has two different values:
>
> 1. Self-consumed kWh: worth your full retail rate (you didn't buy it).
> 2. Exported kWh: worth whatever your utility credits — under net billing (e.g. California's current rules) that can be a small fraction of the retail rate, especially at midday.
>
> So two identical systems on identical roofs can have very different paybacks depending on (a) the retail rate — 48.31¢/kWh in Hawaii vs 13.25¢ in Nevada (EIA, Sep 2026) means each self-consumed kWh is worth 3.6× more in Hawaii — and (b) how much of the production the house actually uses while the sun is up (EV charging, pool pump, pre-cooling on a timer all raise self-consumption).
>
> Before signing anything: get your last 12 months of kWh, your all-in rate from the bill, your utility's export credit, and run payback with self-consumption at a realistic share (40–60% without a battery is common) instead of assuming every kWh offsets retail. If a quote assumes 100% retail offset under net billing, the payback in that quote is fiction.
>
> Calculator with state rates and export-credit assumptions: [link]. Disclosure: I run HomeEnergyCalcs, a free calculator site — the framework above stands on its own.

## 4. Tarifa de eletricidade por estado (dados)
Pergunta-alvo: variantes de "which US state has the cheapest/most expensive electricity?" — escolher no dia.
Destino: https://homeenergycalcs.com/electricity-rates-by-state

> As of the EIA's September 2026 data (Electric Power Monthly, Table 5.6.A, preliminary), residential rates span a 3.6× range:
>
> - Most expensive: Hawaii, 48.31¢/kWh. Next tier ~30–31¢: Maine, Massachusetts, California, Rhode Island.
> - US average: 18.17¢/kWh.
> - Cheapest: Nevada, 13.25¢/kWh, with Tennessee, Louisiana, Utah and Kentucky also under 13.6¢.
>
> Practical consequence people miss: anything electric — EV charging, heat pump heating, a pool pump — costs 3.6× more to run in Hawaii than in Nevada before efficiency enters the picture. National-average assumptions in savings calculators can be off by 2×+ at either end.
>
> Caveats: these are state averages across utilities; your bill's all-in rate (including delivery and fees) and any time-of-use schedule matter more than the average. Full 51-state table with method: [link]. Disclosure: I run HomeEnergyCalcs, where I compile this table from EIA releases.

---

## Ordem sugerida de publicação (após ok)
1. Resposta 2 (EV/milha) — pergunta existente com tráfego, destino validado.
2. Resposta 3 (solar) — pergunta existente grande; cuidado: já tem muitas respostas, entrar só se o ângulo net-billing não estiver coberto no topo.
3. Respostas 1 e 4 — escolher pergunta-alvo com mais views no dia.
Espaçar ≥2–3 dias entre respostas; medir views/cliques UTM em 45 dias (kill <50 views ou 0 cliques).
