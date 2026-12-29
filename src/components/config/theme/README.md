# Modernização da interface

Auditoria visual, fundamentos e plano incremental. Stack mantida: Next.js 14 (pages router), MUI 5 + Emotion, i18next.

## Auditoria

| Elemento | Problema e impacto | Correção | Arquivos |
| --- | --- | --- | --- |
| Botões primários | Texto branco sobre `#F29134` tem contraste 2,31:1 (mínimo AA: 4,5:1); altura de 24 a 32px, pílula e caixa alta. Difíceis de ler e de tocar. | Texto escuro sobre o laranja da marca (7,1:1), altura mínima de 36px, texto em caixa normal. | `config/theme`, `styles/global.tsx`, `molecules/modals/modal.tsx`, `organisms/footer.tsx` |
| Azul e verde de apoio | `#00A3FF` (2,73:1), `#43D16B` (1,99:1) e toast verde (2,56:1) não têm contraste para texto ou ícone. O azul compete com o laranja como ação principal. | Cores semânticas AA; ações principais sempre em laranja. | `config/theme`, `organisms/footer.tsx`, `atoms/stepper` |
| Barra lateral | "Início" fica escondido sob a barra superior no desktop; "Reportar" aparece sempre como ativo; submenus só abrem com hover, inacessíveis por teclado e toque; um listener de scroll é registrado a cada render. | Barra superior fixa, item ativo real, abertura por botão, foco ou hover. | `config/pages/navbar.tsx`, `config/pages/topbar.tsx` |
| Listagem de materiais | Sem título (a prop `title` é recebida e ignorada), tudo centralizado, coluna "Ensaio" exibindo o tipo do material. Difícil de escanear. | Cabeçalho com título e total, texto à esquerda, coluna "Tipo" com chip. | `templates/materials` |
| Estados da listagem | Vazio e erro são idênticos. Em solos e concreto, erro de carga vira spinner infinito. Falha ao excluir exibe toast de sucesso. | Skeleton, vazio, sem resultados e erro com nova tentativa; a exclusão propaga a falha. | `templates/materials`, `utils/hooks/asphalt/materials.hooks.tsx`, `pages/*/materials`, `pages/soils/samples` |
| Confirmação de exclusão | "Cancelar" azul e "Deletar" laranja com o mesmo peso; não fecha com Esc. | Ação destrutiva em vermelho, foco inicial em "Cancelar", Esc fecha. | `templates/modals/deleteMaterialModal.tsx` |
| Modais | `Modal` sem `role="dialog"` nem título associado; larguras em % (27% da tela); contorno preto de foco. | `Dialog` com título associado, larguras máximas fixas e rodapé padronizado. | `molecules/modals/modal.tsx` |
| Tabela no mobile | Quatro colunas de 25% em 390px: cabeçalho cortado, linhas de cinco linhas de altura, ações de 18px. | Tipo e data passam para baixo do nome; ações de 40px. | `templates/materials` |
| Campos | Linha inferior única, rótulo dentro do campo com aparência de texto desabilitado. | Rótulo acima e caixa visível, definidos no tema. | `config/theme` |
| Superfícies | Raios de 5, 8, 10, 12, 15 e 20px e sombras arbitrárias. | Raios de 8 e 12px; borda em vez de sombra. | `config/theme`, templates compartilhados |
| Cards de ensaios e normas | Rodapé preto em todos os cards: 20 blocos escuros competindo pelo mesmo peso. | Superfície clara; destaque só em hover e foco. | `atoms/containers/card.tsx` |

## Fundamentos

Os valores ficam em `src/components/config/theme/tokens.ts`; o tema os aplica aos componentes MUI.

- **Marca**: laranja `#F29134`, com texto escuro. Para texto ou link laranja sobre fundo claro, use `primary.dark`.
- **Semânticas**: `error`, `success`, `warning` e `info` do tema. A cor nunca é o único sinal.
- **Tipografia**: Roboto. Caixa normal; pesos 400, 500 e 700.
- **Espaçamento**: múltiplos de 8px via `theme.spacing`.
- **Raios**: 8px em controles, 12px em superfícies.
- **Elevação**: borda para superfícies estáticas; sombra só em menus e diálogos.
- **Controles**: mínimo de 36px; ações por ícone com 40px; 28px dentro de `DataGrid`, onde o rótulo fica só para leitores de tela.
- **Camadas**: `theme.zIndex`; sem números avulsos.

### Pontos de quebra

| Faixa | Comportamento |
| --- | --- |
| Mobile (até 767px) | Barra lateral vira gaveta com fundo escurecido; filtros empilhados; tabela resumida. |
| Tablet (768 a 1024px) | Barra lateral recolhida, expansível por botão, foco ou hover. |
| Desktop (1025px ou mais) | Igual ao tablet, com conteúdo limitado a 1280px nas listagens. |

## Plano incremental

1. Concluído: fundamentos no tema.
2. Concluído: navegação e componentes compartilhados.
3. Concluído: piloto na listagem de materiais e amostras.
4. Concluído: início, boas-vindas, catálogos de ensaios e normas, estrutura dos ensaios.
5. Próximos: dosagens (Marshall, Superpave, ABCP), Pro-MeDiNa, configurações e login.

## Como validar uma tela

- Larguras de 390, 820, 1100 e 1440px, sem rolagem horizontal da página.
- Navegação completa por teclado, com foco visível.
- Estados de carregamento, vazio, erro e sucesso.
- `npm run lint`, `npm test` e `npm run build`.
Alterações r/f
