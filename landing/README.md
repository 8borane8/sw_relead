# Relead landing page

Angular 22 + Angular Material (Material 3, orange/violet theme).

```sh
npm install
npm start          # dev server on http://localhost:4200
npm run build      # production build in dist/landing/browser
```

## Structure

- `src/app/app.*`: page sections (hero, stats, problem, how it works, ban-safe toggle, pricing slider, FAQ, waitlist)
- `src/app/demo/`: interactive, simulated product demo in the hero (pick an example or type a URL)
- `src/app/shared/reveal.directive.ts`: fade-in on scroll

## TODO

- Connect the waitlist form to a real backend (`joinWaitlist()` in `app.ts`)
- Real logo and favicon
