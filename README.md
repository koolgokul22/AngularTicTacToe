# Angular Tic-Tac-Toe

**Two-player tic-tac-toe in Angular: players take turns on a 3×3 board, the app checks every row, column and diagonal for a win, and calls a draw when the board is full.**

[![CI](https://github.com/koolgokul22/AngularTicTacToe/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/koolgokul22/AngularTicTacToe/actions/workflows/ci.yml)
![Angular](https://img.shields.io/badge/Angular_12-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?logo=fontawesome&logoColor=white)

**[Live demo](https://gokulstictactoe.netlify.app/)**

<!-- Add a screenshot here once you have one, e.g. ![Tic-Tac-Toe](docs/screenshot.png) -->

## Features

- Two players on one screen, with the current player shown above the board
- Win detection across all 3 rows, 3 columns and 2 diagonals
- Draw detection when all 9 cells are filled
- Toast messages for a filled cell, a win or a draw (ngx-toastr)
- Reload button to start a new game

## How it works

```mermaid
flowchart LR
    C["Cell click"] --> H["handleClick()<br/>place circle or cross"]
    H --> W["isWinner()<br/>8 winning lines"]
    H --> D["isDrawCheck()"]
    W --> R["Game over panel<br/>Reload Game"]
    D --> R
    B["IconComponent"] -.->|"draws each cell"| C
```

The board is a 9-item array in `AppComponent`. `IconComponent` renders each cell as a circle, a cross or an empty marker using Font Awesome icons.

## Getting started

Angular 12 builds best on Node 14 or 16.

```bash
git clone https://github.com/koolgokul22/AngularTicTacToe.git
cd AngularTicTacToe
npm install
npm start                       # http://localhost:4200
```

## Tests

```bash
npx ng test --watch=false        # Karma + Jasmine, needs Chrome
```

The specs play real games against the component: turns alternate, a filled cell is ignored, wins on a row, a column and both diagonals, a draw only after nine moves with no winner, a ninth-move win counts as a win, and reload clears the board. GitHub Actions builds the app and runs them on every push and pull request.

## Project structure

```
src/app/
  app.component.ts           board state, win and draw checks
  app.component.html         board and game-over panel
  components/icon/           circle, cross or empty cell icon
```
