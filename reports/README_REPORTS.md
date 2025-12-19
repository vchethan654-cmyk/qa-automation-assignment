This folder contains generated reports after running tests.

To generate an HTML report locally:

```bash
npm test
npx playwright show-report reports/html-report
```

In CI the `.github/workflows/ci.yml` uploads `reports/html-report` as an artifact.
