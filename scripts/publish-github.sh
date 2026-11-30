#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# EftuScript v1.1.0 — Clean GitHub Public Repo + Topics + Release Publisher
# Usage:
#   GITHUB_TOKEN=ghp_xxx ./scripts/publish-github.sh
# (Requires a GitHub Personal Access Token with 'repo' + 'delete_repo' scopes)
# ==============================================================================

OWNER="whyefkan"
REPO="EftuScript"
TAG="v1.1.0"
DESC="EftuScript — Next-generation, 100% self-hosted programming language with 44 built-in modules, 17 MB RAM desktop IDE (EftuIDE), ~407 B pure ELF64 output & one-command GUI installers."

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  read -rsp "GitHub Personal Access Token (repo + delete_repo): " GITHUB_TOKEN
  echo
fi

if [[ -z "$GITHUB_TOKEN" ]]; then
  echo "Error: GITHUB_TOKEN is required." >&2
  exit 1
fi

API="https://api.github.com"
AUTH=(-H "Authorization: Bearer $GITHUB_TOKEN" -H "Accept: application/vnd.github+json" -H "X-GitHub-Api-Version: 2022-11-28")

echo "[1/5] Removing old repository $OWNER/$REPO (if it exists)..."
curl -sS -X DELETE "${AUTH[@]}" "$API/repos/$OWNER/$REPO" >/dev/null || true
sleep 2

echo "[2/5] Creating fresh public repository $OWNER/$REPO..."
curl -sS -f -X POST "${AUTH[@]}" "$API/user/repos" \
  -d "$(python3 -c 'import json,sys; print(json.dumps({"name":sys.argv[1],"description":sys.argv[2],"private":False,"has_issues":True,"has_wiki":True}))' "$REPO" "$DESC")" >/dev/null

echo "[3/5] Applying discoverability topics/tags..."
curl -sS -f -X PUT "${AUTH[@]}" "$API/repos/$OWNER/$REPO/topics" \
  -d '{"names":["programming-language","compiler","self-hosted","bytecode-vm","aot-compiler","x86-64","elf64","ide","gui-framework","zero-dependencies","scripting-language","windows-installer","cross-platform","eftuscript","native-gui","opensource"]}' >/dev/null

echo "[4/5] Pushing clean main branch..."
git push "https://${OWNER}:${GITHUB_TOKEN}@github.com/${OWNER}/${REPO}.git" main --force

echo "[5/5] Creating release $TAG & uploading Windows + Linux installers..."
REL_JSON=$(curl -sS -f -X POST "${AUTH[@]}" "$API/repos/$OWNER/$REPO/releases" \
  -d "{\"tag_name\":\"$TAG\",\"name\":\"EftuScript $TAG — EftuIDE, Setup Wizard & Open Source\",\"body\":\"Official release of EftuScript $TAG by Efkan Tunç.\\n\\n### Downloads\\n- **Windows (x64):** \`EftuScript-Setup.exe\` (5-step, 7-language Setup Wizard with EftuIDE, CLI, PATH & .eftu file icons)\\n- **Linux (x86_64):** \`EftuScript-1.1.0-linux-x86_64.tar.gz\` (577 KB portable bundle with EftuIDE, CLI & install.sh)\",\"draft\":false,\"prerelease\":false}")

UPLOAD_URL=$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["upload_url"].split("{")[0])' "$REL_JSON")

for FILE in dist/EftuScript-Setup.exe dist/EftuScript-1.1.0-linux-x86_64.tar.gz; do
  if [[ -f "$FILE" ]]; then
    NAME=$(basename "$FILE")
    echo "   -> Uploading $NAME..."
    curl -sS -f -X POST \
      -H "Authorization: Bearer $GITHUB_TOKEN" \
      -H "Content-Type: application/octet-stream" \
      --data-binary "@$FILE" \
      "${UPLOAD_URL}?name=${NAME}" >/dev/null
  else
    echo "   ! Missing $FILE (skipping)"
  fi
done

echo ""
echo "✓ Done! Live at: https://github.com/$OWNER/$REPO"
echo "✓ Release URL:   https://github.com/$OWNER/$REPO/releases/tag/$TAG"
