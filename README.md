# Adivinhe 🔤

Jogo de adivinhação de palavras feito com React e TypeScript. O jogo sorteia uma palavra do mundo da programação, mostra uma dica e o jogador tenta descobrir a palavra letra por letra antes de acabarem as tentativas.

## 🎮 Como jogar

1. Leia a dica que aparece na tela.
2. Digite uma letra no campo **Palpite** e clique em **Confirmar**.
3. Se a letra fizer parte da palavra, ela aparece no lugar certo, em verde.
4. Todas as letras já usadas ficam listadas em **Letras utilizadas**: verdes para acertos e amarelas para erros.
5. Você vence quando descobre todas as letras. Se as tentativas acabarem antes, você perde.

O número de tentativas depende da palavra: é o tamanho da palavra mais uma margem de 5 tentativas.

## ✨ Funcionalidades

- Sorteio aleatório de uma palavra com sua dica
- Revelação das letras certas na palavra
- Lista de letras utilizadas, com cores diferentes para acertos e erros
- Aviso ao tentar repetir uma letra já usada
- Contador de tentativas com limite baseado no tamanho da palavra
- Detecção de fim de jogo por vitória ou derrota
- Botão para reiniciar a partida, com confirmação

## 🛠️ Tecnologias

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- CSS Modules

## 🚀 Como rodar o projeto

Você precisa ter o [Node.js](https://nodejs.org/) instalado.

```bash
# Clone o repositório
git clone <url-do-repositório>

# Entre na pasta do projeto
cd project-react

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## 📁 Estrutura

```
project-react/
└── src/
    ├── assets/          # Logo e ícones
    ├── components/
    │   ├── Button/      # Botão de confirmar
    │   ├── Header/      # Logo, contador de tentativas e botão de reiniciar
    │   ├── Input/       # Campo do palpite
    │   ├── Letter/      # Quadradinho de cada letra
    │   ├── LettersUsed/ # Lista de letras já utilizadas
    │   └── Tip/         # Caixa com a dica
    ├── utils/
    │   └── words.ts     # Lista de palavras e dicas
    └── App.tsx          # Lógica principal do jogo
```

## ➕ Adicionando novas palavras

As palavras ficam em `src/utils/words.ts`. Para adicionar uma nova, inclua um objeto na lista `WORDS`:

```ts
{ id: 6, word: "NODE", tip: "Ambiente para rodar JavaScript fora do navegador" },
```
