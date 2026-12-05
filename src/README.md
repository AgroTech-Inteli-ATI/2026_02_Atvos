# Painel de Viabilidade — Centro de Distribuição de Materiais MRO (Atvos)

Site independente desenvolvido no guia de estilos da **Atvos** para apoio à decisão e visualização interativa da planilha de viabilidade de materiais MRO.

## Como abrir e visualizar

Não é necessária nenhuma instalação de pacotes ou etapa de build:

1. **Abertura direta:** dê um clique duplo em `src/index.html` para abrir direto no navegador (Chrome, Edge, Firefox ou Safari).
2. **Servidor local (opcional):**
   ```bash
   python -m http.server 8080 --directory src
   ```
   E acesse `http://localhost:8080`.

## Estrutura dos arquivos

```text
src/
├── index.html                                 # Página principal do site
├── assets/
│   ├── atvos-logo.svg                         # Logotipo institucional Atvos
│   ├── agrotech-logo.png                      # Logotipo AgroTech Inteli
│   └── Planilha_Viabilidade_CD_MRO_Atvos.xlsx # Planilha editável (.xlsx) com 6 abas e 234 fórmulas
├── css/
│   └── styles.css                             # Estilos na identidade visual oficial da Atvos (atvos.com)
└── js/
    ├── data.js                                # Arquivo único de dados e premissas (editar aqui)
    ├── engine.js                              # Cálculos financeiros, payback e sensibilidade
    ├── charts.js                              # Gráficos SVG interativos
    ├── map.js                                 # Mapa geográfico das 8 unidades da Atvos
    └── app.js                                 # Controlador das 5 visões do painel, cenários e simulador
```

## Como atualizar com os dados finais

1. **Na planilha Excel:** abra `src/assets/Planilha_Viabilidade_CD_MRO_Atvos.xlsx` na aba `1_Premissas_Fontes` e substitua apenas as células de texto azul pelos valores confirmados (cotações, frete contratado, validação fiscal e taxa de desconto). Todas as fórmulas e gráficos atualizam automaticamente.
2. **No site:** abra `src/js/data.js` e atualize os valores numéricos em `ALTERNATIVES_BASE`, `REGIONS_DATA` e `STUDY_SOURCES`. Basta salvar e recarregar `src/index.html` no navegador.
