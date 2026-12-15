# Portfolio

Personal portfolio site built with [Next.js](https://nextjs.org) (App Router), React and TypeScript, styled with plain CSS (global tokens in `src/app/globals.css` and a CSS module per component).

## Development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint + Prettier
```

## Deploying to Vercel

Import the repository in Vercel. It detects Next.js automatically; no environment variables or extra configuration are needed. The home page is static and is regenerated once a day (`revalidate` in `src/app/page.tsx`) so the age in the About section stays current.

## Editing content

Text, projects, skills, hobbies and social links live in `src/lib/data.ts`. To feature another live project, add an entry to `featuredProjects` with its `url` and `repo`. To list a new prototype on `/prototypes`, add it to the top of `prototypes`; links must be publicly viewable for visitors to open them.

## Credits


`Icons made by <a href="http://www.freepik.com/" title="Freepik">Freepik</a> from <a href="https://www.flaticon.com/" title="Flaticon"> www.flaticon.com</a>`

`<div>Icons made by <a href="https://www.flaticon.com/authors/smashicons" title="Smashicons">Smashicons</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a></div>`
Photo by Gustas Brazaitis[https://unsplash.com/@gustasbrazaitis] on Unsplash[https://unsplash.com/]