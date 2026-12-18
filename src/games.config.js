// Single, unified configuration for all six Cosmic Games titles.
// Each game is ONE object holding its URL, id, localized title,
// description, genre badge, categories, mobile-support flag,
// screenshot and alt text.
// Cards are rendered from this file alone — there is no second list to
// keep in sync. Order and URLs must stay exactly as shipped.

// Catalogue categories (genre filter). Each game lists the
// categories it really belongs to in its `categories` array, so the
// filter in src/main.js is just `game.categories.includes(id)` —
// adding a game to a category needs no filter code change, and a
// category with no games yet simply shows the empty state.
export const CATEGORIES = [
  'all',
  'arcade',
  'strategy',
  'sports',
  'puzzle',
];

// Languages a game link may carry — validated against the SAME list
// the landing switcher uses (SUPPORTED_LANGS in ./i18n.js). Anything
// else falls back to the default. Kept literal here so this config
// file stays dependency-free.
const GAME_LINK_LANGS = ['en', 'ru'];
const GAME_LINK_DEFAULT_LANG = 'en';

// How the language is passed to a game. Every Cosmic game now uses a
// language path segment (`/en/` or `/ru/`) with no query parameter,
// so every entry builds `.../<game>/<lang>/`.
const GAME_LINK_LANG_MODES = {
  'cosmic-arkanoid': 'path',
  'cosmic-billiards': 'path',
  'cosmic-chess': 'path',
  'cosmic-draughts': 'path',
  'cosmic-tetris': 'path',
  'cosmic-galaxy': 'path',
  'cosmic-snake': 'path',
  'cosmic-boulder-dash': 'path',
};

// Single place forming a game URL. For a 'path' game it appends the
// language as a path segment (`/<lang>/`) and drops any `lang` query
// param. The 'query' branch is kept only as a safe fallback and is
// not used by any current game. Both preserve any other query params
// and the hash fragment; searchParams.set()
// guarantees no duplicate `lang` params, and the bare configured URL
// is never mutated, so calling this repeatedly (e.g. on every language
// switch) is idempotent. Only 'en'/'ru' are allowed — anything else
// falls back to 'en'.
export function buildGameUrl(game, lang) {
  const url = new URL(game.url);
  const safeLang = GAME_LINK_LANGS.includes(lang) ? lang : GAME_LINK_DEFAULT_LANG;
  if (GAME_LINK_LANG_MODES[game.id] === 'path') {
    url.searchParams.delete('lang');
    if (!url.pathname.endsWith('/')) url.pathname += '/';
    // Replace a trailing /en/ or /ru/ segment if one is already there
    // (e.g. a manually localized config URL), else append the segment.
    url.pathname = url.pathname.replace(/\/(en|ru)\/$/, `/${safeLang}/`);
    if (!url.pathname.endsWith(`/${safeLang}/`)) {
      url.pathname += `${safeLang}/`;
    }
  } else {
    url.searchParams.set('lang', safeLang);
  }
  return url.href;
}

export const GAMES = [
  {
    id: 'cosmic-arkanoid',
    url: 'https://ecomsys.github.io/cosmic-arkanoid/',
    title: { en: 'Arkanoid', ru: 'Arkanoid' },
    description: {
      en: 'Smash the alien brick wall with your paddle and ball across orbital levels.',
      ru: 'Разбивайте стену инопланетных кирпичей платформой и шаром на орбитальных уровнях.',
    },
    badge: { en: 'Arcade', ru: 'Аркады' },
    categories: ['arcade'],
    mobileSupported: false,
    image: 'public/images/games/cosmic-arkanoid.webp',
    alt: {
      en: 'Screenshot of Arkanoid gameplay: paddle, ball and a wall of blue bricks',
      ru: 'Скриншот игрового процесса Arkanoid: платформа, шар и стена синих кирпичей',
    },
  },
  {
    id: 'cosmic-billiards',
    url: 'https://ecomsys.github.io/cosmic-billiards/',
    title: { en: 'Billiards', ru: 'Billiards' },
    description: {
      en: 'Aim, shoot and sink the numbered balls on a zero-gravity table.',
      ru: 'Целитесь, наносите удары и загоняйте пронумерованные шары в невесомости.',
    },
    badge: { en: 'Sports', ru: 'Спорт' },
    categories: ['sports'],
    mobileSupported: false,
    image: 'public/images/games/cosmic-billiards.webp',
    alt: {
      en: 'Screenshot of Billiards gameplay: pool table with racked balls and aiming line',
      ru: 'Скриншот игрового процесса Billiards: бильярдный стол с выстроенными шарами и линией прицела',
    },
  },
  {
    id: 'cosmic-chess',
    url: 'https://ecomsys.github.io/cosmic-chess/',
    title: { en: 'Chess', ru: 'Chess' },
    description: {
      en: 'Classic chess against the computer under a neon starfield.',
      ru: 'Классические шахматы против компьютера под неоновым звёздным небом.',
    },
    badge: { en: 'Strategy', ru: 'Стратегии' },
    categories: ['strategy'],
    mobileSupported: true,
    image: 'public/images/games/cosmic-chess.webp',
    alt: {
      en: 'Screenshot of Chess gameplay: chessboard with glowing pieces at the start of a game',
      ru: 'Скриншот игрового процесса Chess: шахматная доска со светящимися фигурами в начале партии',
    },
  },
  {
    id: 'cosmic-draughts',
    url: 'https://ecomsys.github.io/cosmic-draughts/',
    title: { en: 'Draughts', ru: 'Draughts' },
    description: {
      en: 'Russian draughts with captures, kings and a full move history.',
      ru: 'Русские шашки с взятиями, дамками и полной историей ходов.',
    },
    badge: { en: 'Strategy', ru: 'Стратегии' },
    categories: ['strategy'],
    mobileSupported: true,
    image: 'public/images/games/cosmic-draughts.webp',
    alt: {
      en: 'Screenshot of Draughts gameplay: draughts board in the starting position',
      ru: 'Скриншот игрового процесса Draughts: шашечная доска в начальной позиции',
    },
  },
  {
    id: 'cosmic-tetris',
    url: 'https://ecomsys.github.io/cosmic-tetris/',
    title: { en: 'Tetris', ru: 'Tetris' },
    description: {
      en: 'Stack falling tetrominoes, clear lines and chase the high score.',
      ru: 'Складывайте падающие фигуры, убирайте линии и гонитесь за рекордом.',
    },
    badge: { en: 'Puzzle', ru: 'Головоломки' },
    categories: ['puzzle'],
    mobileSupported: true,
    image: 'public/images/games/cosmic-tetris.webp',
    alt: {
      en: 'Screenshot of Tetris gameplay: falling block above a growing stack',
      ru: 'Скриншот игрового процесса Tetris: падающая фигура над растущей стопкой',
    },
  },
  {
    id: 'cosmic-galaxy',
    url: 'https://ecomsys.github.io/cosmic-galaxy/',
    title: { en: 'Galaxy', ru: 'Galaxy' },
    description: {
      en: 'Blast waves of alien ships and defend the galaxy, one level at a time.',
      ru: 'Уничтожайте волны инопланетных кораблей и защищайте галактику уровень за уровнем.',
    },
    badge: { en: 'Arcade', ru: 'Аркады' },
    categories: ['arcade'],
    mobileSupported: false,
    image: 'public/images/games/cosmic-galaxy.webp',
    alt: {
      en: 'Screenshot of Galaxy gameplay: player ship facing a formation of alien invaders',
      ru: 'Скриншот игрового процесса Galaxy: корабль игрока против строя инопланетных захватчиков',
    },
  },
  {
    id: 'cosmic-snake',
    url: 'https://ecomsys.github.io/cosmic-snake/',
    title: { en: 'Snake', ru: 'Snake' },
    description: {
      en: 'Guide a glowing neon snake, collect energy spheres and star cores, and avoid walls and obstacles.',
      ru: 'Ведите светящуюся неоновую змейку, собирайте энергетические сферы и звёздные ядра, избегайте стен и препятствий.',
    },
    badge: { en: 'Arcade', ru: 'Аркады' },
    categories: ['arcade'],
    mobileSupported: false,
    image: 'public/images/games/cosmic-snake.webp',
    alt: {
      en: 'Screenshot of Snake gameplay: a glowing snake on a neon grid arena',
      ru: 'Скриншот игрового процесса Snake: светящаяся змейка на неоновой сетчатой арене',
    },
  },
  {
    id: 'cosmic-boulder-dash',
    url: 'https://ecomsys.github.io/cosmic-boulder-dash/',
    title: { en: 'Boulder Dash', ru: 'Boulder Dash' },
    description: {
      en: 'Dig through caves, collect diamonds, and survive falling boulders and enemies.',
      ru: 'Копайте пещеры, собирайте алмазы и выживайте среди падающих камней и врагов.',
    },
    badge: { en: 'Arcade', ru: 'Аркады' },
    categories: ['arcade'],
    mobileSupported: false,
    image: 'public/images/games/cosmic-boulder-dash.webp',
    alt: {
      en: 'Screenshot of Boulder Dash gameplay: Rockford in a cave with boulders and diamonds',
      ru: 'Скриншот игрового процесса Boulder Dash: Рокфорд в пещере с камнями и алмазами',
    },
  },
];
