/**
 * Public Gist config (read-only)
 * Purpose: Provide a default public Gist for visitors so the site can auto-load cloud data
 * without requiring any localStorage config. Do NOT put token here.
 *
 * Usage:
 * - Set `gistId` to your PUBLIC gist ID (the last part of the gist URL).
 * - Optionally set `filename` if you used a custom JSON filename. Default is 'clinic-data.json'.
 *
 * Security:
 * - Only use a PUBLIC gist for this. Never include your token. Admin write-sync still reads token
 *   from localStorage and requires gist scope.
 */
export const PUBLIC_GIST: { gistId: string; filename?: string } = {
  // Example: 'a1b2c3d4e5f6g7h8i9j0'
  gistId: '5f9d8f53e26955eaafe0d9dca8350f67',
  // If you used a custom file name in the gist, set it here; otherwise you may omit it.
  filename: 'clinic-data.json',
}
