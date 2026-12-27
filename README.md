# basis-hunter.net

Personal site for Hunter Barndt: home, projects, and a tutoring request page.
Built with Jekyll and served by GitHub Pages from the `master` branch.

## Editing content

- **Home**: `index.html`. The featured project cards come from `_data/featured.yml`.
- **Projects**: `projects.md`, plain Markdown.
- **Tutoring**: `tutoring.html`. Subjects, steps, and FAQ entries live in its front matter.
- **Site-wide settings** (title, email, nav links, Formspree form ID): `_config.yml`.
- **Social links and icons**: `_data/social.yml`.
- **Photos**: `assets/img/headshot.jpg` is the headshot used on the home and tutoring pages
  (an initials placeholder appears if it is missing). The home-page photo strip is listed in
  `_data/photos.yml`. Full-resolution originals stay in `assets/pictures/`, which is gitignored
  and not built; put web-sized copies in `assets/img/`.
- **Documents** (CV, papers, slides, posters): `assets/`.
- **Open tasks**: the task board in `.tasks/tasks.json` (run `tasks list` here).

## Local preview

One-time setup on Ubuntu:

```bash
sudo apt install ruby-dev libssl-dev
gem install --user-install bundler
export PATH="$HOME/.local/share/gem/ruby/3.2.0/bin:$PATH"   # add to ~/.bashrc
bundle config set --local path vendor/bundle
bundle install
```

Then:

```bash
bundle exec jekyll serve --livereload
```

and open <http://127.0.0.1:4000>.

## Deploy

Push to `master`. GitHub Pages builds the site with the `github-pages` gem, so no
Actions workflow is needed. The custom domain is set in `CNAME`.

## Tutoring request form

The form on `/tutoring/` posts to [Formspree](https://formspree.io). To activate it:

1. Create a form at formspree.io using whbarndt@basis-hunter.net and confirm the email.
2. In the form settings, turn off reCAPTCHA (required for the inline success message).
3. Paste the form ID into `formspree_id` in `_config.yml` and push.
