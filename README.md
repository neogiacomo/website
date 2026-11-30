# neogiacomo.net

Giacomo Corrias’s personal site. Eleventy turns Markdown notes and HTML templates into static files.

With Bun and Node.js installed, run `bun install` and `bun run dev` to serve the site at <http://localhost:3000>. `bun run build` writes `_site/`; `bun run start` previews that build.

Edit the bio, Experiences, and Appearances in `src/index.liquid`. Notes in `src/notes/` have a title, description, date, and Markdown body. Use `YYYY-MM` for month-only dates or `YYYY-MM-DD` for a specific day. Set `lang` if the note is not in English.

All notes appear in the notes archive (`/notes/`) and RSS feed (`/feed.xml`). To feature one on the homepage, set `featured` to its position in the list. For a mirrored article, link to the original publication in the opening note.

For `/notes/example/`, the Markdown URL is `/notes/example.md`. The HTML advertises it with `rel="alternate"`.

Code: [MIT](LICENSE). Site text: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
