/**
 * ===================================================================
 * 💖 BIRTHDAY WISH CONFIGURATION FILE FOR HARSH & VIDHU
 * ===================================================================
 * Harsh, you can easily change names, birthday dates, photos,
 * messages, reasons, and the love letter here in this ONE file!
 * Everything will update automatically across all pages.
 */

const BIRTHDAY_CONFIG = {
  // 1. Couple Details & Birthday
  herName: "Vidhu",
  hisName: "Harsh",
  nickname: "My Love", // e.g. "Babu", "Princess", "My Heart"
  birthdayDate: "November 28", // Change to her actual birthday date
  birthDateISO: "2004-11-28T00:00:00", // Used for the live elapsed timer (Days, Hours, Mins, Secs)
  birthdayGreetingPopout: "Happy 22nd Birthday!", // Shown when the cake is cut
  relationshipSince: "2022",

  // 2. Welcome Page (index.html) Greetings
  welcome: {
    badge: "Special Birthday Surprise Just For You",
    mainHeading: "Happy 22nd Birthday, Vidhu!",
    subHeading: "To the most beautiful girl in my entire universe 💖",
    typewriterMessages: [
      "Another year of your beautiful smile...",
      "Another year of making my life infinitely better...",
      "Today is all about celebrating YOU!",
      "I have planned a few surprises for your special day 💕",
      "Ready to explore? Click below!"
    ],
    introNote: "Every day with you is a gift, but today is the most special because it's the day the world was blessed with you. I created this little corner of the internet just to celebrate your birthday and show you how much you mean to me.",
    buttonText: "Let's Cut The Cake! 🎂"
  },

  // 3. Virtual Cake Page (cake.html)
  cake: {
    title: "Make a Birthday Wish, Vidhu! 🎂",
    subTitle: "Blow out the candles, cut your cake, and make a secret wish!",
    wishMadeText: "May all your dreams come true, my love! You deserve every ounce of happiness in this world.",
    candleInstruction: "Tap the candles to blow them out 🕯️",
    cutInstruction: "Now tap the cake to make the first slice! 🍰"
  },

  // 4. Memory Lane / Photos (memories.html)
  // Put your own photo files in the 'images/' folder and update the image paths below!
  memories: [
    {
      id: 1,
      image: "images/1.png",
      fallbackTitle: "The Day We Met",
      date: "JUNE 14, 2025",
      title: "Where Our Story Began",
      caption: "One of the first you came lying to you home , just to see my face",
      backStory: "I know it's not the photo of the day we met , I still remember what you were wearing and how nervous I was to talk to you. Little did I know that day would change my entire life forever."
    },
    {
      id: 2,
      image: "images/2.jpeg",
      fallbackTitle: "0",
      date: "AUGUST 23, 2026",
      title: "Golden Smile",
      caption: "Showing me my favrouite outfit",
      backStory: "I remember you were getting late, but still agreed to me to show me your outtfit"
    },
    {
      id: 3,
      image: "images/3.png",
      fallbackTitle: "Our Favorite Date",
      date: "MARCH 29, 2026",
      title: "Our most unplanned and beautiful date",
      caption: "Most unforgettable day for me, which can be never recreated.",
      backStory: "It wasn't fancy, but being with you made it feel like the most luxurious date in the world. Your presence made it more peaceful and memorable."
    },
    {
      id: 4,
      image: "images/4.jpeg",
      fallbackTitle: "Sunset By The Beach",
      date: "JUNE 19, 2026",
      title: "Golden Hour Glow",
      caption: "Golden hour hit your eyes, and I remember thinking nobody could ever be prettier.",
      backStory: "The only photoshoot we were successful at , You were looking incredibely beautiful and hot, I was not able to control my self"
    },
    {
      id: 5,
      image: "images/5.jpeg",
      fallbackTitle: "",
      date: "JUNE 06, 2026",
      title: "Cutest in the world",
      caption: "Those big round and tasty cheeks at their peak",
      backStory: "I think no word can express how cute you were looking and that Bindi is cheery on top"
    },
    {
      id: 6,
      image: "images/6.jpeg",
      fallbackTitle: "Today & Forever",
      date: "TODAY & ALWAYS",
      title: "Happy Birthday, Gotlu!",
      caption: "Celebrating another year of the person who owns my heart.",
      backStory: "Here is to you, my love. May this year bring you endless joy, success, and love. I will always be cheering for you in the front row."
    }
  ],

  // 5. Reasons Why I Love You (reasons.html)
  reasons: [
    {
      number: "01",
      icon: "✨",
      title: "Your Contagious Smile",
      description: "The way your entire face lights up and flashing those monkey teeths when you're genuinely happy. It has the superpower to fix even my worst days in a split second."
    },
    {
      number: "02",
      icon: "💖",
      title: "Your Kind & Caring Heart",
      description: "You have so much warmth in you. The way you care for people, how considerate you are, and how you check in on me when you know I'm stressed."
    },
    {
      number: "03",
      icon: "😂",
      title: "Our Goofy Shenanigans",
      description: "From our weird jokes to making weired faces like maniacs when no one is watching. I can be 100% my weird self with you."
    },
    {
      number: "04",
      icon: "☕",
      title: "The Little Ordinary Moments",
      description: "Sharing snacks, watching your brainrot reels, bickering over food, and just sitting next to you doing nothing at all. That is my definition of peace."
    },
    {
      number: "05",
      icon: "🌟",
      title: "How Hard You Work",
      description: "Seeing your determination, your ambition, and how passionately you chase your goals. I am constantly in awe of you."
    },
    {
      number: "06",
      icon: "🫂",
      title: "Your Hugs Are My Safe Harbor",
      description: "Whenever you hug me, the chaotic world outside goes quiet. There is literally no place on Earth I would rather be."
    },
    {
      number: "07",
      icon: "👀",
      title: "The Way You Look At Me",
      description: "During our video calls sometimes I catch you looking at me with that cute smile and you start kissing me ,my heart genuinely skips a beat every single time."
    },
    {
      number: "08",
      icon: "👑",
      title: "You Make Me A Better Man",
      description: "Your belief in me inspires me to grow, to be kinder, and to work harder. You make me want to be the best version of myself for us."
    }
  ],

  // 6. The Birthday Love Letter (letter.html)
  letter: {
    waxSealEmblem: "❤️",
    envelopePrompt: "A Birthday Letter For Vidhu 💌",
    salutation: "My Dearest Vidhu aka Gotlya,",
    date: "November 28 • Written With All My Love",
    paragraphs: [
      "Happy, happy birthday, my love!",
      "I was thinking about what to give you on your birthday, and while gifts and flowers are sweet, I wanted to create something permanent that you can revisit whenever you want—a little digital monument to celebrate you.",
      "Looking back at the time we've spent together, I am constantly amazed by how lucky I got. You are not just my girlfriend; you are my best friend, my favorite secret-keeper, my biggest laugh, and the sweetest part of my everyday life.",
      "I love the way you get excited about little things. I love your kindness, your voice when you're half-asleep, and the comfort of your hand in mine. You've brought so much warmth, color, and happiness into my world that I can't imagine my life before you.",
      "On this birthday, my only wish for you is boundless joy. I want you to chase every dream fearlessly, knowing that whatever happens, you have someone in your corner who loves you unconditionally and will always believe in you.",
      "Thank you for being born, for choosing me, and for being the incredible woman you are. May this year be your happiest and most magical chapter yet."
    ],
    signoff: "Forever & always yours,",
    signatureName: "Harsh 💕"
  }
};
