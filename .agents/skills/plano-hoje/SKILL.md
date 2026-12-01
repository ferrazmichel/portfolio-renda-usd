---
name: plano-hoje
description: >-
  Analyze the active portfolio task plan (portfolio-renda-usd) and return today's prioritized
  next steps, ready-to-copy English outreach texts, external approval checks, and calendar
  reminders. Use when the user invokes /plano-hoje or asks what to do today, next steps in the
  task plan, or pending checks in portfolio-renda-usd.
---

# Plano Hoje (Próximos Passos e Pendências do Portfólio)

Analisa automaticamente o planejamento ativo do portfólio `portfolio-renda-usd` e entrega um briefing direto de **o que fazer hoje**, **pendências externas para conferir** e **próximos passos agendados**, sem exigir que o usuário aponte arquivos ou repita instruções.

## Descoberta Automática dos Arquivos

1. **Localize `portfolio-renda-usd`:**
   - Primeiro no workspace atual (`<WORKSPACE_ROOT>/portfolio-renda-usd` ou caso o próprio workspace já seja `portfolio-renda-usd`).
   - Se não estiver no workspace atual, verifique os caminhos padrão:
     - **macOS / Linux:** `~/Documents/Meus projetos/pessoal/portfolio-renda-usd`
     - **Windows:** `%USERPROFILE%\Documents\Meus projetos\pessoal\portfolio-renda-usd`
2. **Identifique o guia ativo do ciclo:**
   - Leia `portfolio-renda-usd/AGENTS.md` (especialmente o link **"Guia ativo do ciclo atual"** no topo) para garantir que você abrirá o plano vigente, mesmo quando houver troca de ciclo.
   - Atualmente, o guia ativo é `docs/PLANO_TRACAO_E_PENDENCIAS_NOV_2026.md`.
3. **Leia os arquivos necessários:**
   - Leia o **guia ativo do ciclo** (checklist mestre, regras do ciclo e materiais prontos).
   - Quando o checklist estiver próximo de fechar, houver nova ideia/ciclo ou surgir dúvida de cadência, consulte também `docs/ROTINA_E_BACKLOG_PORTFOLIO.md`, `docs/KIT_PUBLICACAO_SHOPPULSE.md` e `docs/KIT_DISTRIBUICAO_MCP.md`.
4. **Contextualize data e ambiente:**
   - Verifique a data/hora local atual e o **dia da semana** (dia útil vs. fim de semana).
   - Considere o ambiente provável do usuário (**macOS de casa** vs. **Windows corporativo**, onde Reddit e redes/serviços pessoais podem estar bloqueados e sem Python/Node instalados).

## Modos de Uso

- **`/plano-hoje` (padrão):** entrega o briefing completo do dia (1–2 prioridades + textos prontos em inglês + pendências externas + lembretes próximos).
- **`/plano-hoje resumo`:** visão geral enxuta de todas as fases (`✅` / `🔄` / `⬜`) e pendências externas, sem colar textos longos de posts.
- **`/plano-hoje atualizar`** *(ou quando o usuário relatar o que acabou de concluir)*: atualiza o status (`⬜` → `🔄` → `✅`), a data e as observações na tabela/seções correspondentes do guia ativo e **pergunta** se o usuário deseja fazer `commit` e `push`.

## Regras de Priorização e Segurança

1. **Máximo de 1 a 2 tarefas por vez:** recomende apenas **1 a 2 itens pendentes (`🔄` ou `⬜`)** respeitando rigorosamente a ordem das Fases (`0 → 1 → 2 → 3 → 4`).
2. **Respeite pré-requisitos / gates:** nunca mande executar uma tarefa bloqueada por gate externo pendente (ex.: não publicar no Product Hunt nem subir pacote dependente de checkout antes da aprovação do gateway de pagamento e teste ao vivo dos links).
3. **Respeite a janela anti-spam do Reddit:** no máximo **1 post no Reddit a cada 2–3 dias** na mesma conta — nunca 2 subreddits no mesmo dia. Sempre lembre o usuário de ativar o **Editor de Markdown** e colar com **`Cmd + Shift + V`** (macOS) ou **`Ctrl + Shift + V`** (Windows) para não quebrar a formatação.
4. **Respeite dia da semana e ambiente:** sinalize claramente quando uma análise externa costuma rodar apenas em **dias úteis** (ex.: compliance bancário/gateway no sábado/domingo) ou quando uma tarefa precisa ser feita no **PC de casa**.
5. **Zero atrito na execução:** sempre que uma tarefa recomendada envolver ação externa (post, comentário, cadastro em diretório, e-mail, formulário), **já inclua na resposta o título e o texto completo prontos em inglês** (copiar e colar), além do link exato, ordem de cliques e flair/tags sugeridas.
6. **Regras de Git:** **nunca** execute `git commit`, `git push`, `merge`, `rebase` ou `reset` automaticamente ao atualizar o plano — sempre peça confirmação explícita do usuário. Nunca altere `gh auth switch` global nem exponha tokens/credenciais.

## Formato Padrão da Resposta

Responda em **português**, de forma enxuta, clara e acionável:

1. **Cabeçalho rápido:** data de hoje (`DD/MM/AAAA`, dia da semana), dia do ciclo atual e barra curta de progresso por fase (ex.: `Fase 0 ✅ | Fase 1 ✅ | Fase 2 🔄 | Fase 3 ⬜ | Fase 4 ⬜`).
   - Se **não houver nenhuma ação obrigatória para hoje** (ex.: aguardando janela do Reddit ou análise externa em dias úteis), diga isso explicitamente logo na primeira frase!
2. **Prioridades para hoje (1–2 tarefas):** o que fazer, por que agora, passo a passo exato e texto pronto em inglês (no modo padrão).
3. **Pendências externas para conferir hoje:** lista objetiva das aprovações abertas (ex.: Dodo Payments, `community.n8n.io`, Glama, PRs GitHub, AlternativeTo/SaaSHub, GSC/Bing), indicando o que vale checar hoje vs. o que apenas aguardar.
4. **Próximos passos / Lembretes de calendário:** datas-alvo mais próximas (próxima janela do Reddit, `/painel-usd` semanal, checkpoint do ciclo).

## Instalação Global (PC de Casa / Trabalho / Mac)

Após fazer `git pull` do repositório `portfolio-renda-usd`, entre na pasta do repositório e instale esta skill globalmente no computador executando:

**Windows (PowerShell):**

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".\.agents\skills\plano-hoje\scripts\install_global.ps1"
```

**macOS / Linux (Bash / Zsh):**

```bash
bash "./.agents/skills/plano-hoje/scripts/install_global.sh"
```

