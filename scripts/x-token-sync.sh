#!/usr/bin/env bash
# X の OAuth 2.0 リフレッシュトークンは使うたびに入れ替わる。新しいトークンを GitHub Secrets に
# 保存できないと次回の投稿から認証に失敗するため、保存先に届くことを投稿の前に確かめ（preflight）、
# 投稿の後はすべての保存先へ書き込んでから結果を判定する（save）。
#
#   x-token-sync.sh preflight
#   x-token-sync.sh save <token-file> <secret-name>
#
# 環境変数: GH_TOKEN（Secrets を書ける PAT）、X_SYNC_REPOS（カンマ区切り。未設定なら GITHUB_REPOSITORY）
set -u

target_repos() {
  local repos="${X_SYNC_REPOS:-${GITHUB_REPOSITORY:-}}"
  echo "${repos//,/ }"
}

require_token_and_repos() {
  if [ -z "${GH_TOKEN:-}" ]; then
    echo "::error::GH_PAT secret is missing or empty. The rotated refresh token cannot be saved."
    return 1
  fi
  if [ -z "$(target_repos)" ]; then
    echo "::error::No target repository. Set X_SYNC_REPOS or GITHUB_REPOSITORY."
    return 1
  fi
}

preflight() {
  require_token_and_repos || return 1
  local failed=""
  for repo in $(target_repos); do
    # gh secret set も最初にこの公開鍵を取得する。ここで失敗するなら保存もできない。
    if gh api "repos/$repo/actions/secrets/public-key" --silent; then
      echo "Secrets are reachable in $repo"
    else
      failed="$failed $repo"
    fi
  done
  if [ -n "$failed" ]; then
    echo "::error::GH_PAT cannot reach Actions secrets in:$failed. Not posting, so the current refresh token stays valid."
    return 1
  fi
}

save() {
  local file="${1:-}" name="${2:-}"
  if [ -z "$file" ] || [ -z "$name" ]; then
    echo "::error::usage: x-token-sync.sh save <token-file> <secret-name>"
    return 2
  fi
  if [ ! -s "$file" ]; then
    echo "No rotated token to save."
    return 0
  fi
  if ! require_token_and_repos; then
    rm -f "$file"
    return 1
  fi
  local failed=""
  for repo in $(target_repos); do
    if gh secret set "$name" --repo "$repo" < "$file"; then
      echo "Updated $name secret in $repo"
    else
      failed="$failed $repo"
    fi
  done
  rm -f "$file"
  if [ -n "$failed" ]; then
    echo "::error::Could not save $name in:$failed. Copy the secret from a repository that was updated, or re-run the OAuth setup."
    return 1
  fi
}

case "${1:-}" in
  preflight) preflight ;;
  save) shift; save "$@" ;;
  *) echo "usage: x-token-sync.sh preflight | save <token-file> <secret-name>" >&2; exit 2 ;;
esac
