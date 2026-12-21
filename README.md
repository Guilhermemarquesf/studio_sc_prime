# Studio SC Prime — Landing Page & Unidade Digital

Página institucional e de conversão em **PT-BR** desenvolvida para o **Studio SC Prime** (`@studio_sc_prime`, direção de **Samuel Costa**), no Centro de **Esmeraldas - MG**. O projeto combina identidade visual *dark mode* autoral com uma arquitetura inspirada em páginas de unidade de alta conversão (galeria interativa, painel lateral fixo, comparativo de planos, complementos e grade por dia da semana).

## Principais funcionalidades
- **Cabeçalho e CTAs contextuais:** navegação por âncoras e links diretos para o WhatsApp (`+55 31 97595-3213`) com mensagens pré-preenchidas por plano, modalidade ou visita guiada.
- **Bloco da unidade (Split Layout):** galeria com miniaturas clicáveis e legenda dinâmica ao lado de um card *sticky* com endereço, horários, referência promocional e rota no Google Maps.
- **Comparativo de planos:** grade em 3 colunas (*Prime Essencial*, *Clube + SC* em destaque e *SC Personal*) com *checklist* alinhado e números em `tabular-nums`.
- **Complementos e estrutura:** cards de serviços adicionais (*Avaliação & Direcionamento*, *Protocolo de Readaptação*, *Passes Zumba & Forró*) com marcação de interesse e faixa de áreas/estrutura.
- **Grade interativa por dia (`SEG` a `DOM`):** abas acessíveis (`role="tab"` / `tabpanel`) exibindo programação e estado vazio para domingo.
- **Equipe, guias rápidos e botão flutuante:** apresentação de papéis, conteúdos curtos de treino e *fab* fixo de WhatsApp.
- **Dados centralizados:** estrutura em `STUDIO_DATA` (e base tipada em `studioData.ts`) para atualizar textos, fotos, horários e mensagens sem refatorar o layout.

## Stack e direção de arte
- **Base atual:** protótipo em arquivo único (`index.html`) com HTML5, CSS3 modular e JavaScript puro (sem dependências externas de build).
- **Tipografia:** `Space Grotesk` (títulos) e `Inter` (corpo e leitura).
- **Paleta:** fundo `#07080A`, superfícies `#101318` / `#151A22`, *hairline borders* sutis e acento azul `#2563EB` / `#60A5FA`.

## Informações da unidade e validação comercial
- **Endereço:** Rua Padre Burgos, nº 111 — Centro, Esmeraldas - MG
- **Horários:** Seg–Sex, 06h às 21h | Sáb, 08h às 12h
- **Observação:** a referência de entrada (*a partir de R$ 74,00*), a grade horária detalhada por dia, a composição da equipe e as condições finais dos planos devem ser conferidas com a recepção antes da publicação definitiva.

## Como executar
1. Coloque `index.html` e a imagem do logotipo na mesma pasta (ou ajuste o caminho em `STUDIO_DATA.brand.logo` e `gallery`).
2. Abra o `index.html` no navegador ou sirva com um servidor local (ex.: Live Server no VS Code).

## Próximos passos
- Substituir os *slots* da galeria por fotos reais do salão e das aulas (sem *prints* de interface).
- Validar turmas e horários definitivos de Musculação, Zumba e Forró.
- Opcionalmente migrar os componentes para React + Vite + Tailwind CSS.
