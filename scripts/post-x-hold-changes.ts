import { loadDataset } from '../src/lib/data';
import { getJstDateParts } from '../src/lib/schedule';
import { getSiteUrl } from '../src/lib/site';
import { buildHoldChangeDigestTweet, postTweetOrDryRun } from '../src/lib/x-post';

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const { gyms, events } = loadDataset();
  const { dateStr } = getJstDateParts(new Date());
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || getSiteUrl() || 'https://tokyo-climb.jp';
  const normalizedUrl = siteUrl.includes('localhost') ? 'https://tokyo-climb.jp' : siteUrl;

  const tweet = buildHoldChangeDigestTweet(gyms, events, dateStr, normalizedUrl);
  if (!tweet) {
    console.log(`[SKIP] No hold-change events in the next 7 days from ${dateStr}.`);
    return;
  }

  await postTweetOrDryRun(tweet, dryRun);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
