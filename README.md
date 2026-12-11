# User Directory

Search users, save favorites and read posts.

Live: https://kaanmaden.github.io/user-directory/

## Run locally

```
npm install
npm start
```

## Scripts

- `npm test` - unit tests with node:test
- `npm run lint` - ESLint
- `npm run format` - Prettier

## Reflection

**Which SDLC phase was the hardest for you, and why?**

For me the hardest phase was Design. When I started I wanted to write all the code in one file, but
then the project became hard to change. I had to decide which module does which job (api, storage,
ui, main) and what each function takes and returns before writing code. For example moving the
filter logic to filter.js was only possible because it did not use the DOM or localStorage, so it
was easy to test. Once the design was clear, building and testing were much easier.
