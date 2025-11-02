let currentPlayer = 1;
let gameOver = false;

function check_state(id) {
  const bg = document.getElementById(String(id)).style.backgroundColor;
  if (bg === 'orange') return 1;
  if (bg === 'yellow') return 2;
  return 0;
}

function setStatusText(text) {
  const p = document.querySelector('.p_button p');
  if (p) p.textContent = text;
}

function countInDirection(startId, dx, dy, player) {
  let count = 0;
  let id = startId;

  while (true) {
    const col = (id - 1) % 7;
    const row = Math.floor((id - 1) / 7);
    const ncol = col + dx;
    const nrow = row + dy;

    if (ncol < 0 || ncol > 6 || nrow < 0 || nrow > 5) break;

    const nextId = ncol + 1 + nrow * 7;
    if (check_state(nextId) !== player) break;

    count++;
    id = nextId;
  }
  return count;
}

function check_win_from(lastId, player) {
  const dirs = [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
  ];

  for (const [dx, dy] of dirs) {
    const forward = countInDirection(lastId, dx, dy, player);
    const backward = countInDirection(lastId, -dx, -dy, player);
    if (1 + forward + backward >= 4) return true;
  }
  return false;
}

function isBoardFull() {
  for (let id = 1; id <= 42; id++) {
    if (check_state(id) === 0) return false;
  }
  return true;
}

function firstEmptyInColumn(col) {
  const ids = [];
  for (let r = 0; r < 6; r++) {
    ids.push(col + r * 7);
  }

  for (let i = 0; i < ids.length; i++) {
    if (check_state(ids[i]) === 0) return ids[i];
  }
  return null;
}

function play_column(col) {
  const targetId = firstEmptyInColumn(col);
  if (targetId === null) return null;
  if (currentPlayer == 1) {
    color = 'orange';
  } else color = 'yellow';
  document.getElementById(String(targetId)).style.backgroundColor = color;
  return targetId;
}

function play(id) {
  if (gameOver) return;
  const col = ((id - 1) % 7) + 1;
  const placedId = play_column(col);
  if (placedId === null) {
    return;
  }

  if (check_win_from(placedId, currentPlayer)) {
    setStatusText(
      `Joueur ${currentPlayer === 1 ? 'Orange' : 'Jaune'} a gagné !`,
    );
    gameOver = true;
    return;
  }

  if (isBoardFull()) {
    setStatusText('Match nul !');
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;
  setStatusText(`Jeu au joueur ${currentPlayer === 1 ? 'Orange' : 'Jaune'}`);
}

function reset() {
  for (let id = 1; id <= 42; id++) {
    document.getElementById(String(id)).style.backgroundColor = 'white';
  }
  currentPlayer = 1;
  gameOver = false;
  setStatusText('Jeu au joueur Orange');
}
