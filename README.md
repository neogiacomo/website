# neogiacomo.net

Giacomo Corrias’s personal site. Eleventy turns Markdown notes and HTML templates into static files.

With Bun and Node.js installed:

```sh
bun install
bun run dev      # http://localhost:3000
bun run build    # writes _site/
bun run start    # previews the built site
```

Edit the bio, CV, and appearances in `src/index.liquid`. Notes in `src/notes/` have a title, description, date, and Markdown body. Use `YYYY-MM` for month-only dates or `YYYY-MM-DD` for a specific day. Set `lang` if the note is not in English.

All pieces appear in the writing archive (`/notes/`) and RSS feed (`/feed.xml`). To feature one on the homepage, set `featured` to its position in the list. For a piece published elsewhere, follow `src/elsewhere/coordination-trilemma.md`: its title links directly to the original publication.

For `/notes/example/`, the Markdown URL is `/notes/example.md`. The HTML advertises it with `rel="alternate"`.

Code: [MIT](LICENSE). Writing: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
