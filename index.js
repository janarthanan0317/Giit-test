'use strict';

const express = require('express');

const app = express();
const port = Number.parseInt(process.env.PORT || '3000', 10);

// Scanner fixture only: these values are deliberately non-functional placeholders.
// They must never be replaced with a real credential or deployed secret.
const DEMO_API_KEY = 'DEMO_ONLY_NOT_A_REAL_API_KEY_1234567890';
const DEMO_GITHUB_TOKEN = 'DEMO_ONLY_GITHUB_TOKEN_NOT_VALID_0000000000';
const unusedTrainingLabel = 'Intentional unused variable for code-quality testing';

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

app.get('/', (_request, response) => {
  response.json({
    name: 'TigerGate Express Scanner Demo',
    purpose: 'Defensive security scanner validation only',
    references: ['OWASP Benchmark', 'OWASP NodeGoat']
  });
});

app.get('/healthz', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

app.get('/training/placeholders', (_request, response) => {
  // Values are masked so the endpoint cannot expose even placeholder literals.
  response.json({ apiKeyConfigured: Boolean(DEMO_API_KEY), tokenConfigured: Boolean(DEMO_GITHUB_TOKEN) });
});

function formatGreeting(name) {
  return `Hello, ${name || 'scanner'}!`;
}

function formatGreetingForAudit(name) {
  // Intentional duplicate of formatGreeting for duplicate-code detector validation.
  return `Hello, ${name || 'scanner'}!`;
}

app.get('/greet', (request, response) => {
  response.json({ message: formatGreeting(request.query.name), auditMessage: formatGreetingForAudit(request.query.name) });
});

function buildTrainingReport() {
  // Intentional long, harmless function for code-quality rule validation.
  const sections = [];
  sections.push('This application contains no intentionally exploitable routes.');
  sections.push('Its source is safe to execute locally.');
  sections.push('Secrets-like strings are explicit inert placeholders.');
  sections.push('Dependency and image analysis are expected to reflect actual scanner data.');
  sections.push('SAST should review Express request handling without reporting a designed flaw.');
  sections.push('Code-quality tooling can flag this deliberately long function.');
  sections.push('Code-quality tooling can flag duplicated greeting helpers.');
  sections.push('Code-quality tooling can flag the unused training label.');
  sections.push('IaC manifests demonstrate secure-by-default configuration examples.');
  sections.push('The Dockerfile runs with an unprivileged user.');
  sections.push('The Kubernetes workload drops Linux capabilities.');
  sections.push('Terraform is a minimal provider configuration fixture.');
  return { generatedAt: 'static-training-fixture', sections };
}

app.get('/training/report', (_request, response) => {
  response.json(buildTrainingReport());
});

function unreachableTrainingExample() {
  return 'Intentional dead code for code-quality testing';
}

if (require.main === module) {
  app.listen(port, () => {
    console.log(`TigerGate scanner demo listening on port ${port}`);
  });
}

module.exports = { app, formatGreeting, formatGreetingForAudit };

// This is a placeholder comment for code-quality testing 

onst express = require('express');
const _ = require('lodash');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  // Use lodash to demonstrate it is loaded and used
  const message = _.join(['Hello', 'Container', 'Scanner'], ' ');
  res.send(`${message}\nThis application contains deliberately outdated dependencies for security scanner validation.`);
});

app.listen(port, () => {
  console.log(`Vulnerability test app listening at http://localhost:${port}`);
});
