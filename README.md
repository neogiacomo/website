# neogiacomo.net

Giacomo Corrias’s personal site. Eleventy turns Markdown notes and HTML templates into static files.

With Bun and Node.js 26.x, run `bun install --frozen-lockfile` and `bun run dev` to serve the site at <http://localhost:3000>. `bun run build` writes `_site/`; `bun run start` previews that build.

Vercel serves `_site/` using the headers in `vercel.json`. Run `bun audit` after dependency updates.

Edit the bio, Now, Experiences, and Appearances in `src/index.liquid`. Notes in `src/notes/` have a title, description, date, and Markdown body. Use `YYYY-MM` for month-only dates or `YYYY-MM-DD` for a specific day. Set `lang` if the note is not in English. Use `$…$` for inline math and `$$…$$` for display blocks; KaTeX renders both to MathML at build time.

All notes appear in the notes archive (`/notes/`). The RSS feed (`/feed.xml`) includes each note’s summary and full formatted text. To feature one on the homepage, set `featured` to its position in the list. For a mirrored article, link to the original publication in the opening note.

For `/notes/example/`, the Markdown URL is `/notes/example.md`. The HTML advertises it with `rel="alternate"`.

The build generates link previews from `src/assets/icon.png` and the site name. Each note gets its own PNG with the title from its front matter.

Code: [MIT](LICENSE). Site text: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
