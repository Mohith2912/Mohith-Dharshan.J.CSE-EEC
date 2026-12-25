# Contributing

Thanks for taking a look at the source behind Mohith Dharshan J's portfolio!

## Local setup

1. Preview the static site locally:
   ```bash
   python -m http.server 4173
   ```
   Open `http://localhost:4173`.
2. Run the integrity and SEO checks (Node.js 18+):
   ```bash
   npm run check
   ```

## Branch & pull request workflow

Using focused branches and pull requests keeps history readable and triggers the automated validation workflow (`.github/workflows/validate.yml`):

1. Create a short-lived branch from `main`:
   ```bash
   git checkout -b feat/short-description
   ```
2. Make focused, atomic commits with descriptive messages (`feat:`, `fix:`, `docs:`, `chore:`).
3. Verify locally with `npm run check` and inspect both light/dark themes and desktop/mobile layouts.
4. Open a pull request using the PR template and wait for the **Site integrity & SEO checks** workflow to pass before merging.

## Honest collaboration & attribution

- When genuinely pairing with another developer on a commit, credit them using a `Co-authored-by:` git trailer so GitHub attributes the work accurately.
- Keep `assets/Mohith_Dharshan_Resume_Original.pdf` untouched; its SHA-256 hash is checked by CI.
- If you have questions or feedback on projects, use Issues or enable **GitHub Discussions** in repository settings for open Q&A.
