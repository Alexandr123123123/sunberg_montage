/**
 * Adds the base path to a file from /public. next/image does not do it itself,
 * and on GitHub Pages the site lives under /<repository>.
 * @param {string} path
 */
export function assetPath(path) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
}
