/** "org/repo" from a GitHub URL, or null for anything else. */
export function githubRepo(href: string): string | null {
  const m = href.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/);
  return m ? m[1] : null;
}
