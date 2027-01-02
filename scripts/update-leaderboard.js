// Node script executed by .github/workflows/update-leaderboard.yml
// Parses a [SCORE] GitHub issue, validates bounds, updates leaderboard.json, and writes outputs.

const fs = require('fs');
const path = require('path');

const LEADERBOARD_PATH = path.join(process.cwd(), 'leaderboard.json');

function setOutput(key, value) {
  const outFile = process.env.GITHUB_OUTPUT;
  const safeVal = String(value).replace(/\r?\n/g, ' ');
  if (outFile) {
    fs.appendFileSync(outFile, `${key}=${safeVal}\n`);
  } else {
    console.log(`OUTPUT ${key}=${safeVal}`);
  }
}

function sanitizeText(raw, maxLen) {
  return String(raw || '')
    .replace(/[\r\n\t<>`"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function main() {
  const body = process.env.ISSUE_BODY || '';
  const issueNum = process.env.ISSUE_NUMBER || '0';
  const issueUser = process.env.ISSUE_USER || 'player';

  const jsonMatch = body.match(/```json\s*([\s\S]*?)```/i);
  if (!jsonMatch) {
    setOutput('valid', 'false');
    setOutput('message', 'Could not find a valid JSON score block. Please submit using the **Post to Global Leaderboard** button inside the game.');
    return;
  }

  let payload;
  try {
    payload = JSON.parse(jsonMatch[1].trim());
  } catch {
    setOutput('valid', 'false');
    setOutput('message', 'Score JSON could not be parsed. Please submit directly from the game.');
    return;
  }

  const name = sanitizeText(payload.name, 24) || sanitizeText(issueUser, 24) || 'Anonymous Hero';
  const score = Math.round(Number(payload.score));
  const levelsCleared = Math.round(Number(payload.levelsCleared));
  const rosterLeft = Math.round(Number(payload.rosterLeft));
  const victory = Boolean(payload.victory);
  const mvp = sanitizeText(payload.mvp, 32) || 'Spider-Man';

  if (!Number.isFinite(score) || score <= 0 || score > 1000000) {
    setOutput('valid', 'false');
    setOutput('message', 'Score value is out of valid bounds (1 - 1,000,000).');
    return;
  }
  if (!Number.isFinite(levelsCleared) || levelsCleared < 0 || levelsCleared > 200) {
    setOutput('valid', 'false');
    setOutput('message', 'Levels cleared value is invalid.');
    return;
  }
  if (!Number.isFinite(rosterLeft) || rosterLeft < 0 || rosterLeft > 36) {
    setOutput('valid', 'false');
    setOutput('message', 'Surviving roster count is invalid.');
    return;
  }

  let board = { updatedAt: new Date().toISOString(), entries: [] };
  if (fs.existsSync(LEADERBOARD_PATH)) {
    try {
      board = JSON.parse(fs.readFileSync(LEADERBOARD_PATH, 'utf8'));
      if (!Array.isArray(board.entries)) board.entries = [];
    } catch {
      board = { updatedAt: new Date().toISOString(), entries: [] };
    }
  }

  const newEntry = {
    id: `gh-${issueNum}`,
    name,
    score,
    levelsCleared,
    rosterLeft,
    victory,
    mvp,
    date: new Date().toISOString().slice(0, 10)
  };

  // Deduplicate if same issue id already processed
  board.entries = board.entries.filter(e => e.id !== newEntry.id);
  board.entries.push(newEntry);

  // Sort highest score first, tie-break by levels cleared
  board.entries.sort((a, b) => b.score - a.score || b.levelsCleared - a.levelsCleared);
  board.entries = board.entries.slice(0, 50);
  board.updatedAt = new Date().toISOString();

  fs.writeFileSync(LEADERBOARD_PATH, JSON.stringify(board, null, 2) + '\n');

  const rank = board.entries.findIndex(e => e.id === newEntry.id) + 1;
  setOutput('valid', 'true');
  setOutput(
    'message',
    rank > 0
      ? `🏆 Score recorded for **${name}** — **${score.toLocaleString()} pts** (Rank **#${rank}** on the Global Leaderboard)! Refresh the game to see your name on the board.`
      : `Score processed for **${name}** (${score.toLocaleString()} pts), outside the current Top 50.`
  );
}

main();
