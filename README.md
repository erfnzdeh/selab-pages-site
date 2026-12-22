# selab-pages-site

A static site (React and Vite) that explains the CI/CD pipeline of
[selab-ci-cd](https://github.com/erfnzdeh/selab-ci-cd), part 6 of Experiment 6
of the Software Engineering Lab at Sharif University of Technology.

Live at <https://erfnzdeh.github.io/selab-pages-site/>. Every push to `main`
runs `.github/workflows/pages.yml`: lint, unit tests, build, an end-to-end test
on the built files, and only then the deployment.

```
npm ci
npm run dev                          # development server
npm run lint && npm run test:unit
npm run build && npm run test:e2e    # needs: npx playwright install chromium
```
