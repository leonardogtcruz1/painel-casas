# LEG Property Management — Painel Patrimonial & Gestão

Painel administrativo estático (zero-build) para gestão de sublocação de quartos em Dublin:

- **Acesso online (GitHub Pages):** https://leonardogtcruz1.github.io/painel-casas/
- **Módulos:**
  - **Visão Geral:** saldo total em conta, caixa livre próprio vs. passivo de depósitos dos moradores, demonstrativo de caixa, meta da próxima aquisição (`Giro €3k` / `Bruto €6k`) e extrato de movimentações extras.
  - **Imóveis & Quartos:** mapa interativo de Dublin com pins por casa e por quarto, conversão de sala em **Drywall** com payback automático, status (`Ocupado`, `Notice`, `Vago`, `Manutenção`) e baixa de pagamentos.
  - **Cobranças & Bills:** rateio automático de luz, gás, internet e bins pelos quartos ativos + gerador de cobrança WhatsApp em **PT-BR** e **EN**.
  - **Contratos & Operação:** repasses e vencimentos de landlords, checklists de vistoria e chamados de manutenção.
  - **Sócios:** meta de 8 casas com 100% de reinvestimento e divisão dinâmica entre sócios em Dublin vs. Brasil.

## Persistência e Privacidade

- Os dados editados ficam salvos localmente no seu navegador (`localStorage`), com opção de **Exportar / Importar Backup JSON** no menu `⋯` e botão **Ocultar valores** no cabeçalho.
- O repositório público contém apenas dados fictícios de demonstração.
