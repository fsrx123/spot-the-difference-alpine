// Round definitions for Emberpine Lodge.
// Each difference has a stable id the scene painter checks, a centre point
// in panel coordinates (560x420) used for click tests and markers, a click
// radius, and a friendly name shown when the player finds it.

export const PANEL_W = 560;
export const PANEL_H = 420;

export const DIFFS = {
  moon:      { x: 148, y: 84,  r: 34, name: 'The moon changed its phase' },
  snowman:   { x: 82,  y: 178, r: 36, name: 'A snowman appeared outside' },
  plant:     { x: 176, y: 196, r: 30, name: 'The windowsill plant bloomed' },
  owl:       { x: 258, y: 52,  r: 30, name: 'An owl moved onto the shelf' },
  book:      { x: 243, y: 138, r: 28, name: 'One book changed its cover' },
  picture:   { x: 238, y: 196, r: 34, name: 'The little painting changed' },
  lantern:   { x: 318, y: 74,  r: 34, name: 'The hanging lantern went out' },
  garland:   { x: 300, y: 30,  r: 38, name: 'The star garland changed colour' },
  candles:   { x: 362, y: 118, r: 32, name: 'A candle vanished from the mantel' },
  clock:     { x: 426, y: 112, r: 32, name: 'The mantel clock tells another time' },
  stocking:  { x: 478, y: 168, r: 30, name: 'A stocking appeared by the fire' },
  firewood:  { x: 322, y: 322, r: 34, name: 'The wood pile grew a log' },
  cat:       { x: 282, y: 366, r: 42, name: 'The cat changed its coat' },
  rug:       { x: 282, y: 392, r: 40, name: 'The rug medallion changed colour' },
  mug:       { x: 214, y: 292, r: 30, name: 'The cocoa mug changed colour' },
  skis:      { x: 524, y: 268, r: 38, name: 'The skis were repainted' },
  mittens:   { x: 512, y: 128, r: 30, name: 'One mitten went missing' },
  teapot:    { x: 188, y: 282, r: 32, name: 'The teapot lost its steam' },
};

export const ROUNDS = [
  {
    title: 'Dusk at the Lodge',
    sky: ['#2c355e', '#7a4a63', '#d98a5a'],
    wall: '#7a4b2a',
    wallDark: '#5f3820',
    floor: '#8a5a33',
    glow: 'rgba(255,170,80,0.20)',
    diffs: ['moon', 'candles', 'cat', 'book', 'skis', 'mug', 'garland'],
  },
  {
    title: 'Deep Night',
    sky: ['#0d1533', '#26355e', '#4a5a86'],
    wall: '#6b4023',
    wallDark: '#4e2d18',
    floor: '#75502c',
    glow: 'rgba(255,150,60,0.26)',
    diffs: ['snowman', 'owl', 'clock', 'lantern', 'rug', 'teapot', 'stocking'],
  },
  {
    title: 'First Light',
    sky: ['#3a4a7a', '#b06a7a', '#f2b879'],
    wall: '#85552f',
    wallDark: '#68401f',
    floor: '#96653a',
    glow: 'rgba(255,190,110,0.16)',
    diffs: ['plant', 'picture', 'firewood', 'mittens', 'moon', 'cat', 'candles'],
  },
];
