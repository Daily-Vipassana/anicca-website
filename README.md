# dailyvipassana.org

Landing page for [**Anicca**](https://dailyvipassana.org) (impermanence), a free and open source app to keep your Vipassana practice alive.

Unofficial. Not affiliated with Dhamma.org.

## Run it on your computer

```bash
npm ci
npm run serve
```

Then open http://localhost:4173.

> [!NOTE]
> The waitlist form sends signups only on dailyvipassana.org. On your own computer it shows "You're on the list" but sends nothing.

## Check the pages for mistakes

Before you open a pull request, run:

```bash
npm run check
```

It checks the HTML of the three pages (home, privacy, changelog) for mistakes, such as a tag that is never closed. The same check runs on every pull request.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you start.

## Licence

MIT, with extra terms: the code may not be used to train AI. See [LICENSE](LICENSE).
