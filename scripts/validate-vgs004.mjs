#!/usr/bin/env node
/**
 * scripts/validate-vgs004.mjs
 *
 * Zero-dependency VGS-004 repository compliance gate.
 * Verifies:
 *   1. All required documents exist.
 *   2. veklom.yaml exists and contains all 21 required top-level sections.
 *   3. README.md contains no broken M365 proxy URLs.
 *   4. No secret patterns are committed inside veklom.yaml.
 */

import fs from 'node:fs';

const REQUIRED_DOCS = [
  'README.md',
  'veklom.yaml',
  'schemas/veklom.schema.json',
  'LICENSE',
  'NOTICE.md',
  'SECURITY.md',
  'CONTRIBUTING.md',
  'SUPPORT.md',
  'CHANGELOG.md',
  'RELEASES.md',
  'docs/INDEX.md',
  'docs/ARCHITECTURE.md',
  'docs/KNOWN_LIMITATIONS.md',
  'docs/REPRODUCIBILITY.md',
  'docs/EVIDENCE_REGISTER.md',
  'docs/THREAT_MODEL.md',
];

const REQUIRED_SECTIONS = [
  'schema',
  'organization',
  'product',
  'repository',
  'capabilities',
  'limitations',
  'architecture',
  'distribution',
  'verification',
  'security',
  'privacy',
  'intellectual_property',
  'licensing',
  'commercial',
  'discovery',
  'governance',
  'roadmap',
  'support',
  'contributions',
  'legal',
  'manifest',
];

const errors = [];

for (const file of REQUIRED_DOCS) {
  if (!fs.existsSync(file)) {
    errors.push(`MISSING_REQUIRED_DOC: ${file}`);
  }
}

if (fs.existsSync('veklom.yaml')) {
  const yaml = fs.readFileSync('veklom.yaml', 'utf8');
  for (const sec of REQUIRED_SECTIONS) {
    if (!new RegExp(`^${sec}:`, 'm').test(yaml)) {
      errors.push(`MISSING_MANIFEST_SECTION: ${sec}`);
    }
  }
  if (/sk_live_|ghp_|AIza[0-9A-Za-z_-]{20,}/.test(yaml)) {
    errors.push('SECRET_DETECTED_IN_MANIFEST');
  }
}

if (fs.existsSync('README.md')) {
  const readme = fs.readFileSync('README.md', 'utf8');
  if (readme.includes('cr.m365copilotapp.svc.cloud.microsoft')) {
    errors.push('BROKEN_PROXY_LINK_IN_README');
  }
}

if (errors.length > 0) {
  console.error('VGS-004 VALIDATION FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      standard: 'VGS-004',
      checkedDocs: REQUIRED_DOCS.length,
      checkedSections: REQUIRED_SECTIONS.length,
    },
    null,
    2,
  ),
);
