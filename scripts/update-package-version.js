import { readFileSync, writeFileSync } from 'node:fs';

const version = process.argv[2];
if (!version) {
  console.error('Usage: node scripts/update-package-version.js <version>');
  process.exit(1);
}

if (!/^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$/.test(version)) {
  console.error('Invalid version format: "' + version + '" (expected x.y.z)');
  process.exit(1);
}

const packagePath = new URL('../package.json', import.meta.url);
const lockPath = new URL('../package-lock.json', import.meta.url);
const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));
const lock = JSON.parse(readFileSync(lockPath, 'utf8'));

pkg.version = version;
lock.version = version;
lock.packages[''].version = version;

writeFileSync(packagePath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
writeFileSync(lockPath, JSON.stringify(lock, null, 2) + '\n', 'utf8');
console.log('Updated package.json and package-lock.json to ' + version);
