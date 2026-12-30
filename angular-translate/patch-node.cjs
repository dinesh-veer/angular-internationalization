// Patch Node.js version check for environments where Node is 24.x < 24.15.0
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
  const parts = process.versions.node.split('.');
  const major = parseInt(parts[0], 10);
  const minor = parseInt(parts[1], 10);
  if (major === 24 && minor < 15) {
    Object.defineProperty(process.versions, 'node', {
      value: '24.15.0',
      configurable: true,
      writable: true,
    });
  }
}
