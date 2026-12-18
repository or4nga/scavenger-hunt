// =====================================================================
//  SCAVENGER HUNT SETTINGS FOR ADRIAN — edit these, commit, and push.
// =====================================================================
window.HUNT_CONFIG = {
  // The secret code that opens the safe.
  // Not case-sensitive; spaces and punctuation are ignored ("Tiger-7" == "tiger 7").
  secretCode: "2326",

  // Show the treasure map inside the safe (true), or only the clue text (false).
  showMap: true,

  // Where the red X goes on the map, as % from the left and % from the top.
  // null = no X yet. Easiest way to pick the spot: open this page with ?place
  // on the end (e.g. https://or4nga.github.io/scavenger-hunt/adrian/?place),
  // click the map, and copy the line it shows. Example:
  // treasure: { x: 42.5, y: 61 },
  treasure: { x: 18.9, y: 20.8 },

  // Heading above the map / clue.
  clueTitle: "Follow the map to find the treasure!",

  // Optional extra text under the map ("" for none). Use \n for a line break.
  // If showMap is false, this is the clue on the paper, e.g. "Look under the ________".
  clue: "",

  // Title shown above the safe.
  pageTitle: "Adrian's Secret Safe",

  // Message under the title, before the code is entered.
  prompt: "Enter the secret code to unlock the safe!",
};
