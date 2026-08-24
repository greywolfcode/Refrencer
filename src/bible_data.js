const books = new Map([
  ["genesis", 0],
  ["exodus", 1],
  ["leviticus", 2],
  ["numbers", 3],
  ["deuteronomy", 4],
  ["joshua", 5],
  ["judges", 6],
  ["ruth", 7],
  ["1samuel", 8],
  ["2samuel", 9],
  ["1kings", 10],
  ["2kings", 11],
  ["1chronicles", 12],
  ["2chronicles", 13],
  ["ezra", 14],
  ["nehemiah", 15],
  ["esther", 16],
  ["job", 17],
  ["psalm", 18],
  ["proverbs", 19],
  ["ecclesiastes", 20],
  ["songofsolomon", 21],
  ["isaiah", 22],
  ["jeremiah", 23],
  ["lamentations" , 24],
  ["ezekiel", 25],
  ["daniel", 26],
  ["hosea", 27],
  ["joel", 28],
  ["amos", 29],
  ["obadiah", 30],
  ["jonah", 31],
  ["micah", 32],
  ["nahum", 33],
  ["habakkuk", 34],
  ["zephaniah", 35],
  ["haggai", 36],
  ["zechariah", 37],
  ["malachi", 38],
  ["matthew", 39],
  ["mark", 40],
  ["luke", 41],
  ["john", 42],
  ["acts", 43],
  ["romans", 44],
  ["1corinthians", 45],
  ["2corinthians", 46],
  ["galatians", 47],
  ["ephesians", 48],
  ["philippians", 49],
  ["colossians", 50],
  ["1thessalonians", 51],
  ["2thessalonians", 52],
  ["1timothy", 53],
  ["2timothy", 54],
  ["titus", 55],
  ["philemon", 56],
  ["hebrews", 57],
  ["james", 58],
  ["1peter", 59],
  ["2peter", 60],
  ["1john", 61],
  ["2john", 62],
  ["3john", 63],
  ["jude", 64],
  ["revelation", 65]
]);

const books_abbrev = new Map([
  ["gen", 0],
  ["exo", 1],
  ["lev", 2],
  ["num", 3],
  ["deu", 4],
  ["jos", 5],
  ["jdg", 6],
  ["rth", 7],
  ["1sa", 8],
  ["2sa", 9],
  ["1ki", 10],
  ["2ki", 11],
  ["1ch", 12],
  ["2ch", 13],
  ["ezr", 14],
  ["neh", 15],
  ["est", 16],
  ["job", 17],
  ["psa", 18],
  ["pro", 19],
  ["ecc", 20],
  ["sng", 21],
  ["isa", 22],
  ["jer", 23],
  ["lam" , 24],
  ["eze", 25],
  ["dan", 26],
  ["hos", 27],
  ["joe", 28],
  ["amo", 29],
  ["oba", 30],
  ["jon", 31],
  ["mic", 32],
  ["nah", 33],
  ["hab", 34],
  ["zep", 35],
  ["hag", 36],
  ["zec", 37],
  ["mal", 38],
  ["mat", 39],
  ["mar", 40],
  ["luk", 41],
  ["jhn", 42],
  ["act", 43],
  ["rom", 44],
  ["1co", 45],
  ["2co", 46],
  ["gal", 47],
  ["eph", 48],
  ["phl", 49],
  ["col", 50],
  ["1th", 51],
  ["2th", 52],
  ["1ti", 53],
  ["2ti", 54],
  ["tit", 55],
  ["phm", 56],
  ["heb", 57],
  ["jas", 58],
  ["1pe", 59],
  ["2pe", 60],
  ["1jo", 61],
  ["2jo", 62],
  ["3jo", 63],
  ["jde", 64],
  ["rev", 65]
]);

const bible_chapters = new Map([
  [0, 50],   // Genesis
  [1, 40],   // Exodus
  [2, 27],   // Leviticus
  [3, 36],   // Numbers
  [4, 34],   // Deuteronomy
  [5, 24],   // Joshua
  [6, 21],   // Judges
  [7, 4],    // Ruth
  [8, 31],   // 1 Samuel
  [9, 24],   // 2 Samuel
  [10, 22],  // 1 Kings
  [11, 25],  // 2 Kings
  [12, 29],  // 1 Chronicles
  [13, 36],  // 2 Chronicles
  [14, 10],  // Ezra
  [15, 13],  // Nehemiah
  [16, 10],  // Esther
  [17, 42],  // Job
  [18, 150], // Psalms
  [19, 31],  // Proverbs
  [20, 12],  // Ecclesiastes
  [21, 8],   // Song of Solomon
  [22, 66],  // Isaiah
  [23, 52],  // Jeremiah
  [24, 5],   // Lamentations
  [25, 48],  // Ezekiel
  [26, 12],  // Daniel
  [27, 14],  // Hosea
  [28, 3],   // Joel
  [29, 9],   // Amos
  [30, 1],   // Obadiah
  [31, 4],   // Jonah
  [32, 7],   // Micah
  [33, 3],   // Nahum
  [34, 3],   // Habakkuk
  [35, 3],   // Zephaniah
  [36, 2],   // Haggai
  [37, 14],  // Zechariah
  [38, 4],   // Malachi
  [39, 28],  // Matthew
  [40, 16],  // Mark
  [41, 24],  // Luke
  [42, 21],  // John
  [43, 28],  // Acts
  [44, 16],  // Romans
  [45, 16],  // 1 Corinthians
  [46, 13],  // 2 Corinthians
  [47, 6],   // Galatians
  [48, 6],   // Ephesians
  [49, 4],   // Philippians
  [50, 4],   // Colossians
  [51, 5],   // 1 Thessalonians
  [52, 3],   // 2 Thessalonians
  [53, 6],   // 1 Timothy
  [54, 4],   // 2 Timothy
  [55, 3],   // Titus
  [56, 1],   // Philemon
  [57, 13],  // Hebrews
  [58, 5],   // James
  [59, 5],   // 1 Peter
  [60, 3],   // 2 Peter
  [61, 5],   // 1 John
  [62, 1],   // 2 John
  [63, 1],   // 3 John
  [64, 1],   // Jude
  [65, 22]   // Revelation
]);


const blb_book_names = new Map([
  [0, "gen"],
  [1, "exo"],
  [2, "lev"],
  [3, "num"],
  [4, "deu"],
  [5, "jos"],
  [6, "jdg"],
  [7, "rth"],
  [8, "1sa"],
  [9, "2sa"],
  [10, "1ki"],
  [11, "2ki"],
  [12, "1ch"],
  [13, "2ch"],
  [14, "ezr"],
  [15, "neh"],
  [16, "est"],
  [17, "job"],
  [18, "psa"],
  [19, "pro"],
  [20, "ecc"],
  [21, "sng"],
  [22, "isa"],
  [23, "jer"],
  [24, "lam"],
  [25, "eze"],
  [26, "dan"],
  [27, "hos"],
  [28, "joe"],
  [29, "amo"],
  [30, "oba"],
  [31, "jon"],
  [32, "mic"],
  [33, "nah"],
  [34, "hab"],
  [35, "zep"],
  [36, "hag"],
  [37, "zec"],
  [38, "mal"],
  [39, "mat"],
  [40, "mar"],
  [41, "luk"],
  [42, "jhn"],
  [43, "act"],
  [44, "rom"],
  [45, "1co"],
  [46, "2co"],
  [47, "gal"],
  [48, "eph"],
  [49, "phl"],
  [50, "col"],
  [51, "1th"],
  [52, "2th"],
  [53, "1ti"],
  [54, "2ti"],
  [55, "tit"],
  [56, "phm"],
  [57, "heb"],
  [58, "jas"],
  [59, "1pe"],
  [60, "2pe"],
  [61, "1jo"],
  [62, "2jo"],
  [63, "3jo"],
  [64, "jde"],
  [65, "rev"]
]);

const blb_versions = [
  "kjv",
  "nkjv",
  "nlt",
  "niv",
  "esv",
  "csb",
  "nasb20",
  "nasb95",
  "lsb",
  "amp",
  "net",
  "rsv",
  "asv",
  "ylt",
  "dby",
  "web",
  "hnv",
  "vul",
  "nav",
  "wlc",
  "lxx",
  "mgnt",
  "tr",
  "svd",
  "bes",
  "rvr09",
  "rvr60",
  "bbe",
  "cht",
  "em",
  "kor",
  "ls",
  "lut",
  "rst",
  "se"
];