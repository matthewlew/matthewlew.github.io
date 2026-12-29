# matthewlew.github.io

Portfolio for design systems and product design roles. Static, no build step. Keep it that way.

## Rules
- Paint only from the seven One Token roles: `--background`, `--text`, `--text-accent`,
  `--text-subdued`, `--icon`, `--border`, `--border-subdued`. Hex values appear only in the
  `.theme-*` block in `site.css` and the `themes` object in `hero.js`.
- Each case study is a full-width band with its own `.theme-*` class. Keep text contrast at 4.5:1 or higher.
- Type is Instrument Serif for headings and Instrument Sans for everything else, matching the résumé
  and work samples PDFs. Fonts are self-hosted.
- The site uses the One Token role names but does not load the `@lew-ds/lds` stylesheet. The design
  system lives in matthewlew/lds and its showcase is at https://matthewlew.github.io/lds/.
- Both pages must link `site.css`. The previous homepage shipped without it and lost its nav styling.

## Content
- The résumé PDF is the source of truth for dates, titles and numbers. The library reduction is 80%.
- Do not add the phone number, or screenshots that show internal DoorDash tools.
- Update the availability line in the footer of both pages together.
