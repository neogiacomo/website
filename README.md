# neogiacomo.net

Giacomo Corrias’s personal site. Eleventy turns Markdown notes and HTML templates into static files.

With Bun and Node.js installed:

```sh
bun install
bun run dev      # http://localhost:3000
bun run build    # writes _site/
bun run start    # previews the built site
```

Edit the homepage in `src/index.liquid`. To add a note, copy a `.md` file in `src/notes/`, choose a permanent filename, and replace its title, description, date and body. Set `lang` to the language of the note (English if omitted). The homepage, RSS feed (`/feed.xml`) and plain Markdown version of each note are generated together.

For `/notes/example/`, the Markdown URL is `/notes/example.md`. The HTML advertises it with `rel="alternate"`.

Code: [MIT](LICENSE). Writing: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The self-hosted [Arimo](https://fontsource.org/fonts/arimo) fallback is licensed under the [SIL Open Font License](src/assets/fonts/Arimo-OFL.txt).
