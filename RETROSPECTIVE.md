<!-- RETROSPECTIVE — Playwright Automation Framework Demo

Trade-offs

- Simplicity vs completeness: Chose Playwright built-in reporter and simple logger to keep the demo compact. Integrating Allure or a centralized test-ops platform would add complexity but provide richer capabilities.
- Language: JavaScript chosen for quick iteration; Java + TestNG would be more common in enterprise but requires more boilerplate.

Next 3 steps to scale for a banking product

1. Security: integrate secrets manager (Vault/Azure Key Vault) and secure test data encryption; run tests in isolated networks.
2. Compliance & Audit: add immutable test execution records, signed artifacts, and role-based access to test reports; store logs centrally with retention policies.
3. Performance & Reliability: add cross-browser/grid execution, test parallelization on self-hosted runners, flaky-test detection (historical retries), and synthetic monitoring.
 -->
