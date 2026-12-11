# User Directory

Search users from an API, mark favorites and read their posts.

Live: https://kaanmaden.github.io/user-directory/

## Features

- List users from jsonplaceholder
- Search by name
- Mark favorites (saved in localStorage)
- Click a name to see the user's posts (cached per user)
- Sort by name or city

## Run locally

```
npm install
npm start
```

## Scripts

- `npm start` - local server
- `npm test` - unit tests with node:test
- `npm run lint` - ESLint
- `npm run format` - Prettier

## Project structure

```
js/api.js       fetch users
js/posts.js     fetch posts of a user
js/storage.js   localStorage helpers
js/filter.js    filter and sort (pure functions, tested)
js/ui.js        render the page
js/main.js      state + events
test/           node:test unit tests
```

## Reflection

**Which SDLC phase was the hardest for you, and why?**

For me the hardest phase was Design. When I started I wanted to write all the code in one
file, but then the project became hard to change. I had to decide which module does which job
(api, storage, ui, main) and what each function takes and returns before writing code. For example
moving the filter logic to filter.js was only possible because it did not use the DOM or
localStorage, so it was easy to test. Once the design was clear, building and testing were much
easier.
