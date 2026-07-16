# TigerGate Express Scanner Demo

This is a **defensive security-testing and training fixture** for validating TigerGate or comparable application-security tooling. It contains no intentionally exploitable endpoints, real credentials, deployment credentials, or cloud resources.

The structure is inspired by established intentionally vulnerable training projects, but does not copy their vulnerabilities: [OWASP Benchmark](https://owasp.org/www-project-benchmark/) and [OWASP NodeGoat](https://owasp.org/www-project-nodegoat/). Use those projects when you need known, deliberately vulnerable test cases.

## Run locally

```bash
npm install
npm start
# Visit http://localhost:3000/healthz

docker compose up --build
```

## Scanner coverage

| File | TigerGate validation | Expected result |
| --- | --- | --- |
| `package.json` | SCA and SBOM generation | Inventory `express` and the CycloneDX SBOM tool; report real dependency intelligence from the scanner database. |
| `index.js` | SAST, secret detection, code quality | Review safe Express request handling. Detect the two explicit `DEMO_ONLY_NOT_A_REAL...` placeholder literals according to secret-detection policy. Quality rules may flag intentional duplicate helpers, an unused variable, a long function, and unreachable/dead code. |
| `Dockerfile` | Container and Dockerfile/IaC scanning | Analyze the `node:20-alpine` base image and recognize non-root execution. Findings must be based on the actual image/SBOM at scan time. |
| `docker-compose.yml` | Compose/IaC scanning | Confirm hardening controls such as read-only filesystem, tmpfs, and `no-new-privileges`. |
| `deployment.yaml` | Kubernetes/IaC scanning | Validate Kubernetes manifests and the workload security context: non-root, runtime-default seccomp, no privilege escalation, read-only root filesystem, and dropped capabilities. |
| `main.tf` | Terraform/IaC scanning | Parse a minimal, inert Terraform configuration without creating cloud resources. |
| `README.md` | Policy/documentation review | Establishes defensive-only intent, expected results, and benchmark references. |

## SBOM

Install dependencies, then create a CycloneDX SBOM:

```bash
npm install
npm run sbom:cyclonedx
```

This produces `sbom.cdx.json`; it is a generated artifact and should normally be uploaded to the scanner rather than committed.

## Placeholder secret policy

`index.js` intentionally includes obvious secret-shaped strings for secret-scanning validation. They are fixed demonstration values, are not valid on any service, are never sent to an external system, and must not be replaced with actual secrets. Configure TigerGate's test/allowlist policy as appropriate so alerts can be marked as known training placeholders without suppressing genuine findings.

## Verify after pushing to GitHub or GitLab

1. Push this repository and enable or trigger the TigerGate repository scan/integration for the default branch.
2. Confirm the scan covers the repository commit/branch you pushed and that all seven files above appear in the analysis scope.
3. In the SCA results, confirm `express` is inventoried; upload `sbom.cdx.json` if TigerGate accepts external SBOMs, then compare its component count with the SCA inventory.
4. In secret-detection results, expect only the two `DEMO_ONLY` values in `index.js`; classify them as approved training placeholders. Investigate any other reported credential-like value.
5. In SAST results, expect normal analysis of `index.js`, not a deliberately planted exploitable finding. Treat any reported vulnerability as a finding to review, not an expected benchmark case.
6. In code-quality results, confirm whether rules report the intentional duplicate helper functions, unused variable, long report builder, and dead-code helper. Rule IDs and severity depend on the enabled quality profile.
7. In IaC results, verify Docker Compose, Kubernetes, Dockerfile, and Terraform parsing; assess findings against the hardening controls documented above.
8. Build/push the image if your TigerGate setup scans registries, then verify container findings reference the resulting image digest and current `node:20-alpine` base-image data.

Because vulnerability feeds and scanner policies change, do not hard-code expected CVE counts or severities. Record the commit SHA, scan time, policy, image digest, and SBOM hash when comparing runs.
