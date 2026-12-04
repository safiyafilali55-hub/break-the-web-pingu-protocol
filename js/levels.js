const COMPONENTS = ['button','nav','form','image','ad','cookie','link','error'];

function makeBrick(type, label, hp = 1) {
  return { type, label, hp, maxHp: hp };
}

export function getLevel(level) {
  if (level === 3) return { name: 'THE BIG BUG', bricks: [], boss: true, speed: 5.3, lives: null };
  const rows = level === 1 ? 4 : 5;
  const cols = 10;
  const bricks = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (level === 2 && (row + col) % 9 === 0) continue;
      let type = COMPONENTS[(row * 3 + col + level) % COMPONENTS.length];
      let label = ['&lt;button&gt;', 'nav', 'form', 'img', 'ad.exe', 'cookie', 'a href', '404'][COMPONENTS.indexOf(type)];
      let hp = 1;
      if ((row * cols + col) % (level === 1 ? 13 : 7) === 0) { type = 'armor'; label = '🔒 DOM'; hp = 2; }
      else if ((row * cols + col) % 17 === 5) { type = 'explode'; label = 'BOOM!'; }
      else if ((row * cols + col) % 19 === 8) { type = 'regen'; label = '↻ LIVE'; hp = 2; }
      else if ((row * cols + col) % 23 === 11) { type = 'bonus'; label = '+100'; }
      else if ((row * cols + col) % 29 === 14) { type = 'virus'; label = 'VIRUS'; }
      else if (level === 2 && (row * cols + col) % 11 === 3) { type = 'invisible'; label = '???'; }
      bricks.push({ ...makeBrick(type, label, hp), row, col, moving: level === 2 && row === 1 && col % 2 === 0 });
    }
  }
  return { name: level === 1 ? 'CACHE CORRUPT' : 'POP-UP PANDEMONIUM', bricks, boss: false, speed: level === 1 ? 4.5 : 5.2 };
}
