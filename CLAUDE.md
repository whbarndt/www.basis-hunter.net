## Terminology

- Message: one input or one output.
- Step: one model response within the tool-use loop (usually ends in a tool call).
- Exchange: a user prompt through Claude's final reply, including all steps.
- Session: one context window; each worker run is a new session.
- Task / attempt: board units; each attempt is one session.

The board is `.tasks/tasks.json`, managed with the `tasks` CLI. Always pass
`--as claude` so assigner and assignee are recorded correctly. An attempt
leaves its trace as log entries on the task (`started`, `done`, `pushed`,
`blocked`, `note`).

## Goals (from the user, 2026-12-05)

**What this is for.** The user's own professional site: like a resume, but
much more detailed, and one central place for everything they find
interesting and are working on. Readers, in order: future employers, other
researchers, tutoring students, friends.

**What matters now, in order:**

1. Bring it up to date: work and projects since 2024, a current CV, a working
   tutoring form.
2. The PhD research as a general overview only; papers added as they come
   out.
3. The side projects as pages of this site: Scale (Power_Laws), What Note
   Comes Next (music intervals), later Distributions with Real Data. Their
   raw data stays in their own repositories and only the published pages
   come here. If the site ever outgrows GitHub Pages, consider hosting it
   elsewhere.

**Always:** the user approves every change to the site's text before it goes
live. Claude drafts and shows; it never publishes words in the user's voice
on its own. Code, layout and the two automatic jobs' pages are as before.

**Earlier goals still stand:** professional but personal, one look across the
site, the user's own content kept; in-person tutoring requests, no prices for
now; no blog (Substack instead); it hosts the Problems pages and the weekly
Writers page, and the rest of the dossier stays private.

## At the end of every exchange

1. Suggest up to three potential future tasks based on the previous results
   in reference to the overall goals, each as
   `tasks propose "<title>" --as claude --assignee <me|claude> --type TYPE --scope N --desc DESC [--due DATE]`.
   TYPE is one of bug, feature, refactor, docs, test, chore, research,
   decision. N is how much code changes, 0 (none: admin, a decision, a run)
   to 10 (a large feature that reworks much of the codebase).
   DESC, for every task you create (`add` or `propose`), has four
   labelled sections separated by blank lines, each a short paragraph:
   `Purpose:` why the task exists, one sentence. `At a glance:` what will
   be done, written for someone who has never seen the project.
   `Description:` what to do, enough to act on cold. `Done when:` one to
   three results that can be checked (a command and what it shows, a
   number, a file), not effort or opinion; for research, the question
   answered, where "no" and "cannot tell from this" are answers too. Pass
   it as one double-quoted argument with real newlines.
   Check `tasks list --all --json` first so none of them is already on the
   board. If the task at the start of the exchange was completed, run
   `tasks done <id> --as claude --note "<what changed>"`, make the primary
   option "archive the session, task complete", and still propose up to
   three more tasks that are not on the list. Propose only what is worth
   the user's review; if nothing is, say "no proposals". Do not accept your
   own proposals; the user reviews them with `tasks review`.
2. Log the exchange in the day's log, `claude_log/YYYY-MM-DD.md`, with
   `tasks journal "<short title>" --wanted "<what was asked>" --done "<what
   was done>" --tasks "<ids finished, pushed, blocked or proposed>"`. One
   entry per exchange; the command writes the `## HH:MM` heading and the
   `Wanted:`, `Done:` and `Tasks:` lines and creates the file if missing.

## Task list

- **At the start of a session**, run `tasks list --json` to see current work
  and any open proposals.
- **Before touching any board**, read
  `~/Desktop/ORGANIZATION.md`, the map of every board,
  checkout and runner on this machine; update it when a board, a cron line
  or a checkout changes.
- **Know what done means before you start a task:** its `Done when:`. If it
  has none, write it first, from the description, with `tasks log <id>
  "Done when: ..." --as claude`. Run `tasks done` only when every part
  holds, with the evidence for each in the note (the command and its
  result, the file, the number). If a part cannot be met, `push` or `block`
  the task saying which; never loosen it to fit the work. If it turns out
  to be the wrong test, log the new one and why before finishing.
- **When working autonomously**, loop: `tasks next --assignee claude --json`,
  do the work, commit it on the current branch, then `tasks done <id> --note
  "<what changed>"` or `tasks push <id> --by 1d --note "<why>"` or
  `tasks block <id> --reason "<what you need>"`. Commit `.tasks/tasks.json`
  and `claude_log/` together with the work. Stop when `next` exits non-zero
  or your time budget is spent. Never push to a remote unless told to.
- Never run `tasks done` on a proposal. If you carry one out before review,
  record what was done and the commit with `tasks log <id> "<note>" --as
  claude`; the user closes it with `[d]one` in `tasks review`.
- Never run `tasks rm`. Never edit `.tasks/tasks.json` directly.

## This repository

It is the website https://www.basis-hunter.net, and it is public on GitHub.

- **Pushing `master` publishes the site.** GitHub Pages builds it with the `github-pages` gem a
  minute or two after the push. Push only when the user says to.
- **One job pushes by itself** (the user's decision, 2026-11-29): every Monday at 05:00
  `~/Desktop/Prob_of_the_week/scripts/weekly.sh` commits the week's problems under `_posts/`
  and `assets/potw/` here and pushes `master`. It refuses while this checkout holds commits
  that are not on GitHub, so do not leave any here over a Sunday night: push them or the
  week's problems are not published.
- **Build it locally before pushing.** No Bundler or Ruby headers are installed here; a pure-Ruby
  set of the github-pages gems lives in `~/.local/share/gem/ruby/3.2.0`. Build with every gem's
  `lib` on the load path and look at the result, not only at the exit code:

  ```bash
  GEMS=~/.local/share/gem/ruby/3.2.0/gems
  JEKYLL_NO_BUNDLER_REQUIRE=1 ruby $(for d in $GEMS/*/lib; do printf -- "-I %s " "$d"; done) \
    $GEMS/jekyll-3.10.0/exe/jekyll build -s . -d /tmp/site --strict_front_matter
  (cd /tmp/site && python3 -m http.server 4011 --bind 127.0.0.1)   # then screenshot with headless Firefox
  ```

- **Sass is Ruby Sass 3.7**: `@import` only, no `@use`, no `min()`/`max()`, no `:is()` or `@layer`.
- **Every `.md` file in the repo becomes a page** on GitHub Pages unless it is listed under
  `exclude:` in `_config.yml`. This file, `README.md` and `claude_log` are listed there.
- **`claude_log/` is gitignored** because the repository is public: the logs stay on this machine.
  Still write them (`tasks journal`); commit `.tasks/tasks.json` with the work, without the log.
- **The Problems section is generated.** `_posts/*-potw-NN.md` (the Problem of the Week),
  `_posts/*-daily-<week>.md` (a week of daily problems) and `assets/potw/` are written by
  `python3 ~/Desktop/Prob_of_the_week/code/potw.py render --site .`; change a problem there, never
  here. The layouts are `_layouts/potw.html` and `_layouts/daily.html`, the styles
  `_sass/_potw.scss`, the pages `problems/index.html`, `problems/weekly.html` and
  `problems/daily.html`. `_includes/daily-script.html` holds back the daily problems whose day
  has not come.
- **`writers/` is generated by the dossier** (`~/Desktop/dossier_project`, `python3 -m dossier
  publish`): every Sunday at 05:15 it writes `writers/<week>.html` and `writers/index.html`,
  commits only `writers/` and pushes `master`, under the same rule as the Problem of the Week.
  Change a week there, never here. The top menu links `/writers/` (2026-12-05).
- **`news/` is generated by the dossier too** (`python3 -m dossier news-page`, board #375): every
  morning after the news is picked it writes `news/<YYYY-MM-DD>.html` and `news/index.html`
  (headlines, outlets and links only; the summaries stay in the private email), commits only
  `news/` and pushes `master`, under the same rule (the user approved the page, its text and the
  daily push on 2026-12-21). The top menu links `/news/` (2026-12-21).
- **`research/` is written by the dossier too** (`python3 -m dossier research-page`, from the weekly files of
  `~/Desktop/research_aggregator`): `/research/` is the week's picked papers in the user's fields, `/research/alaska/`
  new research from Alaska's universities (there "just for now", the user, 2026-12-22), each week kept at its own
  address. Same rule as `news/`: only that folder, and it refuses when this checkout holds unpushed commits (the user
  approved the pages, the menu item and the weekly update on 2026-12-22). The top menu links `/research/`.
- **Each section has its own look** (the user, 2026-12-24): `_config.yml` `defaults` give a path its `skin` (chalkboard,
  newspaper, library, laboratory), `art` (a drawing in `assets/img/art/`) and `disclaimer`; `_sass/_skins.scss` holds the
  colours, light and dark. The drawings are made by `scripts/draw_art.py` (needs matplotlib:
  `~/Desktop/Finance_Bot/.venv/bin/python scripts/draw_art.py`); change them there, not in the SVG files.
- **`/vibe-jects/` has a band per project in that project's own colours** (the user, 2026-12-27): text in
  `_data/vibejects.yml`, colours in `_sass/_vibejects.scss`, copied by hand from the project's pages. When a project
  changes its palette, change its band too.
- **The small print is one file**, `_includes/disclaimer.html`, put after the content by the layout. The generators do not
  write it. The address in it is `support_email` in `_config.yml`.
- **`problems/feed.xml` is the RSS feed.** It announces a week of daily problems but never holds their text, since the
  days to come are still in it.
- **The tutoring form** opens the visitor's email app with the request filled in while `formspree_id` in `_config.yml` is
  the placeholder, and sends through Formspree once a real ID is there.
- **The CV is not on the site** (the user, 2026-12-24). Do not put it back or link it.
- **`archive/` is the January 2024 version of the site**, a static snapshot of what was live on
  2026-11-29. It is not built from templates; leave it as it is (two changes: its CV link went on 2026-12-24, its contact address is the new one since 2026-12-27).
