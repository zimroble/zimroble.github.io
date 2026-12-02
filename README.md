# zimroble.github.io

Personal portfolio. Plain HTML, CSS and JS, no build step.

## Run locally

```
python -m http.server 5500
```

Then open http://localhost:5500.

## Deploy to GitHub Pages

1. Create a new public repo on GitHub named exactly `zimroble.github.io`.
2. From this folder:

   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/zimroble/zimroble.github.io.git
   git push -u origin main
   ```

3. On GitHub, go to the repo's Settings > Pages and set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After about a minute the site is live at https://zimroble.github.io.

## Editing

- Content is all in `index.html`.
- Colors are the CSS variables at the top of `style.css` (`--accent` is the blue).
- To update the resume, replace `assets/Nazim_Roble_Resume.pdf` and keep the same filename.
