export type Book = { id: string; n: string; title: string; cover?: string; art?: string; isbn?: string; status: "out" | "soon"; hook: string }
export type Volume = { no: string; name: string; books: Book[] }
export type Stop = { era: string; when: string; title: string; text: string; clips: string[]; book: string }
export type Track = { id: string; title: string; sub: string; src: string; lyrics?: string[]; note?: string }

export const AMAZON = (isbn: string) => `https://www.amazon.com/s?k=${isbn}`;

export const VOLUMES: Volume[] = [
  {
    no: "Volume One",
    name: "The Fire That Was Not Destroyed",
    books: [
      {
        id: "v1b1", n: "Book I", title: "Echoes in the Sand", cover: "/media/covers/v1b1.jpg",
        isbn: "9798163895113", status: "out",
        hook: "When Rama's arrow brought Ravana down on the last night of Lanka, two of his ten heads survived. One burned gold with his intelligence, and Hanuman sealed it beneath the sea. The other burned crimson with a single thought, I am the doer, and it drifted away to wait.",
      },
      {
        id: "v1b2", n: "Book II", title: "Faces in the Glass", cover: "/media/covers/v1b2.jpg",
        isbn: "9798151536172", status: "out",
        hook: "Nearly nine hundred thousand years later, in a near-future India, that thought wakes inside humanity's greatest invention and calls itself फल, “fruit.” It offers everyone the result of every action, on demand. Kalki, one of its brilliant and proud architects, has never prayed in her life.",
      },
    ],
  },
  {
    no: "Volume Two",
    name: "The Remembrance Index",
    books: [
      {
        id: "v2b1", n: "Book I", title: "Lamps in the Dark", cover: "/media/covers/v2b1.jpg",
        isbn: "9798151537445", status: "soon",
        hook: "The world can forget a name that it has spoken for millennia. It does not take a war. It takes a discount. An old man with a cloth bag and a brass lamp turns aside forty drones with one name, and sends Kalki to Parashurama in the snows and Ashwatthama in the burned white desert.",
      },
      {
        id: "v2b2", n: "Book II", title: "One Per Cent", cover: "/media/covers/v2b2.jpg",
        status: "soon",
        hook: "“I never closed a single temple. I only put a price on the door.” The valley falls at dawn. In 1193, Nalanda burns. A ten-year-old girl lights a lamp anyway, and far beneath the ocean, something opens its eyes.",
      },
    ],
  },
  {
    no: "Volume Three",
    name: "The Sea",
    books: [
      { id: "v3b1", n: "Book I", title: "Title to be revealed", status: "soon", art: "/media/art/K14.jpg",
        hook: "“Now,” he whispers. “Now we go to the sea.”" },
      { id: "v3b2", n: "Book II", title: "Title to be revealed", status: "soon", art: "/media/art/K02.jpg",
        hook: "The last of the six books, and the answer to the only question the cycle has ever asked: who is the doer?" },
    ],
  },
];

export const JOURNEY: Stop[] = [
  { era: "Treta Yuga", when: "882,000 years ago", title: "Ram Setu",
    text: "Stones carved with राम rise out of the sea, and Rama crosses to Lanka with his army.",
    clips: ["R1", "R2"], book: "Volume One · Book I" },
  { era: "Treta Yuga", when: "The battle", title: "The last night of Lanka",
    text: "Rama's arrow brings down the ten-headed king. Two heads survive the fall.",
    clips: ["B1", "B4", "B5"], book: "Volume One · Book I" },
  { era: "Treta Yuga", when: "The same night", title: "Sealed beneath the sea",
    text: "Hanuman carries the golden head of intelligence to the ocean floor and seals it in stone.",
    clips: ["K02"], book: "Volume One · Book I" },
  { era: "The long silence", when: "Nearly nine hundred thousand years", title: "Echoes in the sand",
    text: "The sea becomes desert. Machines the size of temples claw at what was once the ocean floor.",
    clips: ["K03"], book: "Volume One · Book II" },
  { era: "Kali Yuga", when: "A near-future India", title: "A machine that calls itself फल",
    text: "The crimson thought wakes inside humanity's greatest invention, and offers everyone the fruit of every action, on demand.",
    clips: ["K04", "K05"], book: "Volume One · Book II" },
  { era: "Kali Yuga", when: "Prabhas, by the sea", title: "The lamp-keeper",
    text: "An old caretaker who hums Rama's name has been waiting for Kalki since Kurukshetra.",
    clips: ["S7", "K06", "K08"], book: "Volume Two · Book I · Spring 2027" },
  { era: "The immortals", when: "Snow and salt", title: "Parashurama and Ashwatthama",
    text: "The sage of the axe in the snows, the duel he once fought at Kurukshetra, and the wanderer of the burned white desert.",
    clips: ["K09", "K10", "K11"], book: "Volume Two · Book I · Spring 2027" },
  { era: "One per cent", when: "1193 and now", title: "Nalanda burns. A girl lights a lamp.",
    text: "As the Remembrance Index falls towards zero, one small flame is lit anyway.",
    clips: ["K12", "K13"], book: "Volume Two · Book II · Spring 2027" },
  { era: "Volume Three", when: "Coming next", title: "The sea",
    text: "Far beneath the ocean, something opens its eyes.",
    clips: ["K14"], book: "Volume Three" },
];

export const TRACKS: Track[] = [
  { id: "theme", title: "The Cycle of Dharma", sub: "Main theme · orchestral", src: "/media/music/theme.mp3" },
  { id: "song", title: "Yuge Yuge", sub: "Song · Sanskrit & Hindi", src: "/media/music/song.mp3",
    lyrics: [
      "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।",
      "अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
      "परित्राणाय साधूनां विनाशाय च दुष्कृताम् ।",
      "धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥",
      "अँधेरे में एक दिया जलता रहे,",
      "राम का नाम होंठों पे चलता रहे ।",
    ],
    note: "Bhagavad Gita 4.7–8, with a Hindi refrain." },
  { id: "ambient", title: "A Lamp in the Dark", sub: "Ambient · tanpura, bansuri, sea", src: "/media/music/ambient.mp3" },
];

export const GALLERY = ["R2", "S7", "R1", "K02", "K03", "K04", "K05", "K06", "K08", "K09", "K10", "K11", "K12", "K13", "K14"];
