<p align="center">
  <img src="public/logo.svg" width="150" alt="Lights Off">
</p>

# Lights Off

[![build](https://github.com/remarkablegames/lights-off/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/lights-off/actions/workflows/build.yml)
[![test](https://github.com/remarkablegames/lights-off/actions/workflows/test.yml/badge.svg)](https://github.com/remarkablegames/lights-off/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/remarkablegames/lights-off/graph/badge.svg?token=Nav5N3Ra6k)](https://codecov.io/gh/remarkablegames/lights-off)

💡 **Lights Off** is a puzzle game about turning every light off in the grid, but each move flips its neighbors. This game is inspired by [Lights Out](<https://wikipedia.org/wiki/Lights_Out_(game)>).

Play in your browser:

- [Wavedash](https://wavedash.com/games/lights-off)
- [itch.io](https://remarkablegames.itch.io/lights-off)
- [remarkablegames](https://remarkablegames.org/lights-off/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/lights-off/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/lights-off/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/lights-off/releases/latest/download/linux.zip)

Read the [blog post](https://remarkablegames.org/posts/lights-off/).

## How to Play

Click any light to toggle it and its plus-shaped neighbors (up, down, left, right). The goal is to turn off every light in the grid. Each click counts as one move. When all lights are off, you win!

## Features

- 5x5 grid of clickable lights
- Each move toggles the clicked light plus its adjacent neighbors
- Move counter to track your progress
- Win state with a confirmation message
- "New Game" button to start a fresh puzzle
- Light/dark mode support
- Responsive layout for mobile, tablet, and desktop

## Credits

- Sound effects from [websfx](https://github.com/remarkablemark/websfx)

## Prerequisites

[nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```sh
brew install nvm
```

## Install

Clone the repository:

```sh
git clone https://github.com/remarkablegames/lights-off.git
cd lights-off
```

Install the dependencies:

```sh
npm install
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the game in development mode.

Open [http://127.0.0.1:5173](http://127.0.0.1:5173) to view it in the browser.

The page will reload if you make edits.

You will also see any errors in the console.

### `npm run build`

Builds the game for production to the `dist` folder.

It correctly bundles in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

Your game is ready to be deployed!

### `npm run lint`

Checks the code quality.

### `npm run lint:tsc`

Checks for type errors.

### `npm test`

Runs the tests.

## License

[MIT](LICENSE)
