import { loadDataset } from '../src/lib/data';
import { getJstDateParts } from '../src/lib/schedule';
import { buildEnglishGymSpotlightTweet, postTweetOrDryRun } from '../src/lib/x-post';

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const { gyms } = loadDataset();
  const { dateStr } = getJstDateParts(new Date());

  const tweet = buildEnglishGymSpotlightTweet(gyms, dateStr);
  await postTweetOrDryRun(tweet, dryRun, 'X_EN_');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
