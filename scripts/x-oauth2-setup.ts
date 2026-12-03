/**
 * Interactive one-time OAuth 2.0 PKCE setup helper for X API v2 (2026+ apps).
 *
 * Usage:
 *   npx tsx scripts/x-oauth2-setup.ts \
 *     --client-id "<YOUR_CLIENT_ID>" \
 *     --client-secret "<YOUR_CLIENT_SECRET>" \
 *     --redirect "https://tokyo-climb.jp" \
 *     --repos "araiyutaro/tokyo-climb"
 *
 * For shared shikaku account across both repos:
 *   npx tsx scripts/x-oauth2-setup.ts \
 *     --client-id "<YOUR_CLIENT_ID>" \
 *     --client-secret "<YOUR_CLIENT_SECRET>" \
 *     --redirect "https://shikaku-calendar.jp" \
 *     --repos "araiyutaro/shikaku-calendar,araiyutaro/shikaku-drill"
 */

import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { execFileSync } from 'node:child_process';
import { buildOAuth2AuthorizeUrl } from '../src/lib/x-post';

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

async function main() {
  const rl = readline.createInterface({ input, output });
  try {
    const clientId = getArg('--client-id') || (await rl.question('X Client ID: ')).trim();
    const clientSecret = getArg('--client-secret') || (await rl.question('X Client Secret: ')).trim();
    const redirectUri =
      getArg('--redirect') ||
      (await rl.question('Callback/Redirect URI [https://tokyo-climb.jp]: ')).trim() ||
      'https://tokyo-climb.jp';
    const reposArg = getArg('--repos') || '';
    const secretPrefix = getArg('--secret-prefix') || 'X_';

    if (!clientId || !clientSecret) {
      throw new Error('Client ID and Client Secret are required.');
    }

    const { url, codeVerifier, state } = buildOAuth2AuthorizeUrl({
      clientId,
      redirectUri,
    });

    console.log('\n======================================================');
    console.log('Step 1: Open this URL in the browser logged into your X account:');
    console.log('======================================================\n');
    console.log(url);
    console.log('\nStep 2: Click "Authorize app" ("アプリにアクセスを許可").');
    console.log('Step 3: After redirect, copy the FULL URL from your browser address bar and paste below.');
    console.log('        (Example: https://tokyo-climb.jp/?state=...&code=...)\n');

    const pasted = (await rl.question('Redirected URL: ')).trim();
    const parsed = new URL(pasted);
    const returnedState = parsed.searchParams.get('state');
    const code = parsed.searchParams.get('code');

    if (!code) {
      throw new Error('No "code" query parameter found in the pasted URL.');
    }
    if (returnedState && returnedState !== state) {
      throw new Error('State mismatch! Please re-run the script with a fresh authorize URL.');
    }

    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const body = new URLSearchParams({
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
      code_verifier: codeVerifier,
    }).toString();

    const res = await fetch('https://api.x.com/2/oauth2/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });

    if (!res.ok) {
      throw new Error(`Token exchange failed (HTTP ${res.status}): ${await res.text()}`);
    }

    const data = (await res.json()) as {
      access_token?: string;
      refresh_token?: string;
      scope?: string;
    };

    if (!data.refresh_token) {
      throw new Error('Response did not include refresh_token. Ensure offline.access scope was approved.');
    }

    console.log('\n✅ OAuth 2.0 tokens obtained! Scopes:', data.scope);

    const repos = reposArg
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);

    if (repos.length > 0) {
      const confirm = (
        await rl.question(`\nSet GitHub Secrets (${secretPrefix}CLIENT_ID, ${secretPrefix}CLIENT_SECRET, ${secretPrefix}REFRESH_TOKEN) on [${repos.join(', ')}] via gh CLI? (y/N): `)
      ).trim().toLowerCase();

      if (confirm === 'y' || confirm === 'yes') {
        for (const repo of repos) {
          execFileSync('gh', ['secret', 'set', `${secretPrefix}CLIENT_ID`, '--repo', repo], { input: clientId });
          execFileSync('gh', ['secret', 'set', `${secretPrefix}CLIENT_SECRET`, '--repo', repo], { input: clientSecret });
          execFileSync('gh', ['secret', 'set', `${secretPrefix}REFRESH_TOKEN`, '--repo', repo], { input: data.refresh_token });
          if (repos.length > 1 && secretPrefix === 'X_') {
            execFileSync('gh', ['variable', 'set', 'X_SYNC_REPOS', '--repo', repo, '--body', repos.join(',')]);
          }
          console.log(`  ✓ Secrets (${secretPrefix}*) saved to ${repo}`);
        }
        console.log(`\n🎉 Done! Ensure GH_PAT (Fine-grained PAT with Actions Secrets Read & Write) is set on the repo(s) so GitHub Actions can auto-rotate ${secretPrefix}REFRESH_TOKEN on every run.`);
      } else {
        console.log(`\n${secretPrefix}REFRESH_TOKEN:\n`, data.refresh_token);
      }
    } else {
      console.log(`\nSave this as GitHub Secret ${secretPrefix}REFRESH_TOKEN (keep it private!):\n`);
      console.log(data.refresh_token);
    }
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error('\n❌ Error:', err.message);
  process.exit(1);
});
