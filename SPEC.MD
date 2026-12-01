# Especificação do Projeto - Barbie Magic Academy

## 1. Contexto

O **Barbie Magic Academy** é uma experiência web estática, infantil e familiar, ambientada em uma escola de magia. O projeto usa HTML, CSS e JavaScript puro para oferecer uma landing page, escolha de identidade e casa mágica, laboratório de feitiços ilustrativos e um pátio interativo em Canvas 2D.

Não possui backend, autenticação, banco de dados ou APIs externas. Os dados permanecem no navegador: apenas a casa selecionada é persistida.

## 2. Objetivo do produto

- Receber o visitante em uma interface temática e encantada.
- Coletar o nome ou apelido do jogador.
- Permitir escolher uma entre quatro casas: Fênix, Dragão, Estrela ou Lua.
- Mostrar uma demonstração visual segura de feitiços.
- Permitir explorar o pátio da academia com movimento, interação e conversas.
- Manter uma experiência responsiva e acessível em desktop e dispositivos móveis.

## 3. Stack e estrutura

- HTML5 para estrutura e semântica.
- CSS3 para tema, responsividade, estados e animações.
- JavaScript puro para navegação e interações.
- Canvas 2D para renderização isométrica.
- `localStorage` para persistir a casa escolhida.

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
├── SPEC.MD
├── assets/
│   └── images/
└── src/
    ├── game-scene.js
    └── scenery.js
```

Não há dependências, processo de build ou etapa de compilação. O projeto pode ser aberto diretamente no navegador ou servido por um servidor estático.

## 4. Arquitetura da interface

O documento possui uma única página com telas controladas pelo atributo `hidden`:

1. Landing page.
2. Boas-vindas e entrada do nome.
3. Seleção das casas mágicas.
4. Laboratório de feitiços.
5. Cena explorável do pátio.

Os scripts trocam telas sem recarregar a página, fazem transições breves e atualizam o foco para o próximo título ou controle principal.

## 5. Fluxo funcional

### Landing page

- Exibe a apresentação da academia.
- O botão **Entrar na Academia** abre o onboarding.
- O botão **Explorar o Pátio da Academia** abre a cena jogável.

### Onboarding

- Solicita nome ou apelido, limitado a 30 caracteres.
- Impede o envio vazio e anuncia o erro.
- Após o envio válido, exibe uma saudação personalizada.
- O nome permanece apenas na memória da sessão atual.

### Casas mágicas

Cada cartão apresenta um nome, símbolo e significado:

| Casa | Símbolo |
|---|---|
| Fênix | 🔥 |
| Dragão | 🐉 |
| Estrela | ✨ |
| Lua | 🌙 |

Ao selecionar uma casa:

- O cartão recebe estado visual de seleção.
- O valor é salvo na chave `escolaDeMagiaCasa`.
- Uma mensagem confirma a escolha.
- O botão **Ir ao Laboratório** é exibido.
- O uniforme e o emblema da cena usam a identidade da casa.

### Laboratório

Exibe feitiços ilustrativos: Lumos, Aquamenti, Incendio e Expecto. Cada feitiço reinicia uma animação CSS e atualiza uma região de status.

Os efeitos são visuais e não simulam dano, combate ou mecânicas perigosas.

### Pátio

A cena desenha castelo, fonte, jardins, caminho, portão, estudantes e funcionários.

O jogador pode:

- Mover-se com `W`, `A`, `S`, `D` ou setas.
- Usar o direcional tátil em dispositivos móveis.
- Clicar em personagens ou pontos de interesse.
- Pressionar `E` ou o botão de interação para conversar/inspecionar.
- Ajustar o zoom com roda do mouse ou gesto de pinça.

O personagem não pode atravessar limites ou obstáculos. A navegação por clique usa busca de caminho em grade.

## 6. Arquitetura JavaScript

### `script.js`

Gerencia:

- Navegação entre telas.
- Validação do nome.
- Seleção das casas.
- Persistência no `localStorage`.
- Animações dos feitiços.
- Atualização de foco e estados visuais.

### `src/game-scene.js`

Gerencia:

- Estado e aparência do personagem.
- Movimento e colisões.
- Personagens não jogáveis e pontos de interesse.
- HUD, diálogos e controles.
- Conversas e integração entre interface e cena.
- Eventos de teclado, toque, clique e zoom.

### `src/scenery.js`

Expõe `window.drawAcademyScene(context, width, height, state)`. Desenha todo o cenário em Canvas 2D e devolve áreas clicáveis para o módulo da cena.

## 7. Persistência e dados

| Dado | Local | Chave |
|---|---|---|
| Casa selecionada | `localStorage` | `escolaDeMagiaCasa` |
| Nome do jogador | Memória JavaScript | Não aplicável |

No estado atual, a casa é gravada ao ser selecionada, mas não é restaurada automaticamente ao recarregar a página.

## 8. Identidade visual

- Fundo: `#fff7fc`.
- Rosa principal: `#df3b91`.
- Lilás: `#a68bcc`.
- Roxo: `#67487d`.
- Dourado: `#bd9857`.
- Texto principal: `#39283d`.
- Texto secundário: `#796a7d`.

Usar tipografia Segoe UI para interface e Georgia para títulos. O estilo combina gradientes rosas/lilases, bordas douradas, cantos arredondados, sombras suaves e detalhes mágicos.

A mídia `prefers-reduced-motion: reduce` deve reduzir ou eliminar transições e animações.

## 9. Responsividade

- Corpo com largura mínima de 320 px.
- Ajustes para larguras menores que 760 px e 420 px.
- Landing page passa de duas colunas para uma coluna.
- Casas e feitiços passam para uma coluna.
- Controles da cena permanecem acessíveis em telas móveis.
- A área da cena se adapta à largura e altura disponíveis.

## 10. Acessibilidade

- Usar estruturas semânticas HTML.
- Labels associados a campos e opções.
- Mensagens com `role="alert"` ou `role="status"`.
- Estados `aria-invalid` no campo de nome.
- Foco visível em controles.
- Foco atualizado ao mudar de tela.
- Canvas com descrição acessível.
- Controles táteis com rótulos.
- Respeito à preferência de movimento reduzido.

## 11. Tratamento de erros

O sistema deve:

- Validar nome vazio.
- Informar falhas ao gravar no `localStorage`.
- Informar falha ao carregar a função de desenho da cena.
- Informar indisponibilidade do contexto Canvas 2D.
- Registrar detalhes técnicos no console.

## 12. Validação mínima

Antes de concluir uma alteração, verificar:

1. Todos os arquivos locais carregam sem dependências externas.
2. Landing page abre sem telas alternativas visíveis.
3. Nome vazio é rejeitado e nome válido avança.
4. Todas as casas possuem seleção visual.
5. Casa selecionada altera o emblema e o uniforme da cena.
6. Laboratório ativa animação e mensagem para cada feitiço.
7. Navegação por botões não recarrega a página.
8. Movimento por teclado e toque funciona.
9. Personagem não atravessa limites ou obstáculos.
10. Interação por `E` e clique abre diálogos quando próximo.
11. Zoom e redimensionamento preservam a cena.
12. Layout funciona próximo de 320 px, 420 px, 760 px e desktop.
13. Navegação por teclado e foco continuam utilizáveis.
14. Falta de Canvas apresenta mensagem clara.

## 13. Limitações

- Sem backend ou progresso compartilhado.
- Sem efeitos sonoros.
- Sem validação server-side.
- Sem restauração automática da casa no carregamento atual.
- Feitiços são demonstrações, não um sistema de regras.
- Cena em Canvas 2D isométrica, não em 3D real.
- Personagens são formas simples, sem sprites detalhados.
- A pasta `assets/images` está vazia nesta versão.

## 14. Diretrizes para evolução

- Restaurar a casa selecionada ao recarregar.
- Persistir o nome somente com consentimento e limpeza definidos.
- Centralizar dados de casas e feitiços.
- Adicionar testes automatizados de DOM e navegação.
- Separar telas ou módulos quando o fluxo crescer.
- Não introduzir bibliotecas externas sem necessidade.
- Documentar toda nova chave de persistência.
- Atualizar este documento junto das mudanças funcionais.
