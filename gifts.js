// Gift for each day. Reorder by moving lines around.
// Paste a link into url for digital gifts:
//   spotify  -> shows the playlist cover and name, with a listen button
//   youtube  -> video plays right in the popup
//   wikipedia -> shows the article's picture, title and summary
//               (add #Section to the link to show that section instead;
//                image: 'photos/x.jpg' to use your own picture)
//   photos   -> put pictures in the photos folder and list them in images;
//               shows them as a grid, click one to see it big, each can be downloaded
//   crossword -> playable mini crossword in the popup
//   wordle   -> playable wordle in the popup
//   movie    -> poster and title with one or more letterboxd reviews side by side
//   link     -> a card with an optional preview image (image: 'photos/x.jpg')
const gifts = {
  11: { name: 'stickers' },
  12: {
    name: 'custom mini crossword', type: 'crossword',
    // Rows of letters, # = black square. Clue numbers go left to right, top to bottom.
    grid: [
      '#KISS',
      'A##E#',
      'SPIT#',
      'HOMO#',
      '#MUNA',
    ],
    across: { 1: '(clue for KISS)', 4: 'The card game', 7: 'Cinco de ___ (from Adults)', 8: '(clue for MUNA)' },
    down: { 2: 'Saint Elizabeth Ann ___', 3: 'Volcano leftovers', 5: "Cheerleader's fluffy prop, for short", 6: 'Hawaiian underground oven' },
  },
  13: { name: 'vanilla chai scone' },
  14: { name: 'a cool wikipedia page', type: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Jack_Baker_and_Michael_McConnell', image: 'photos/baker-mcconnell.png' },
  15: { name: 'smiski ornament' },
  16: { name: 'spotify mini playlist', type: 'spotify', url: 'https://open.spotify.com/playlist/0dFBUoKB2tDLUXprn94zXy?si=ba07984b79994ef1' },
  17: { name: 'candle' },
  18: { name: 'music video', type: 'youtube', url: 'https://www.youtube.com/watch?v=nLkmfL6IVQs' },
  19: { name: 'monchichi' },
  20: { name: 'custom wordle', type: 'wordle', word: 'HEART' }, // TEST word — replace with the real one (5 letters)
  21: { name: 'photo booth frame' },
  22: {
    name: 'movie reviews', type: 'movie',
    title: 'Bottoms', year: 2023,
    poster: 'photos/bottoms-poster.jpg',
    reviews: [
      { who: 'cinemalia', stars: 5, liked: true, text: 'hot sexy', url: 'https://letterboxd.com/cinemalia/film/bottoms/' },
      { who: 'sanyav', stars: 5, liked: true, text: 'gay sex can change the world!', url: 'https://letterboxd.com/sanyav/film/bottoms/1/' },
    ],
  },
  23: { name: 'mini photo album', type: 'photos', images: ['photos/test-1.svg', 'photos/test-2.svg', 'photos/test-3.svg', 'photos/test-4.svg', 'photos/test-5.svg'] }, // TEST photos — swap for real ones
  24: { name: 'love letter' },
  25: { name: 'book' },
};
