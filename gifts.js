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
  12: { name: 'a cool wikipedia page', type: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Our_House_(Crosby,_Stills,_Nash_%26_Young_song)#Origins', image: 'photos/deja-vu.png' },
  13: { name: 'vanilla chai scone' },
  14: {
    name: 'custom mini crossword', type: 'crossword',
    // TEST puzzle — replace with the real one. Rows of letters, # = black square.
    grid: ['CATS', 'AREA', 'REAL', 'TALE'],
    across: { 1: 'Purring pets', 5: 'Square footage', 6: 'Genuine', 7: 'Story' },
    down: { 1: 'Shopping wagon', 2: 'Region', 3: 'Blue-green', 4: 'Discount event' },
  },
  15: { name: 'smiski ornament' },
  16: { name: 'spotify mini playlist', type: 'spotify', url: 'https://open.spotify.com/playlist/0dFBUoKB2tDLUXprn94zXy?si=ba07984b79994ef1' },
  17: { name: 'candle' },
  18: { name: 'youtube video', type: 'youtube', url: 'https://www.youtube.com/watch?v=O_9uJwF1410' }, // TEST link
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
