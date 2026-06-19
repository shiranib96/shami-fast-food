export type MenuItem = {
  name: string;
  description: string;
  price: string;
  badge?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  art: "burger" | "wrap" | "bucket" | "fries" | "snack" | "drink" | "dessert";
  items: MenuItem[];
  deal?: {
    title: string;
    price: string;
  };
};

export const slogan = "Voor de grote trek, eten op de juiste plek!";
export const tagline = "Voor de grote trek, eten op de juiste plek!";

export type Highlight = {
  name: string;
  price: string;
  art: MenuCategory["art"];
  tag: string;
  desc: string;
};

export const highlights: Highlight[] = [
  { name: "Shami Chicken Burger", price: "3,50", art: "burger", tag: "Bestseller", desc: "Gegrilde kipfilet, sla, tomaat & saus" },
  { name: "BBQ Chicken Wrap", price: "3,50", art: "wrap", tag: "Smokey", desc: "BBQ kip, sla en tomaat, lekker opgerold" },
  { name: "Medium Bucket", price: "9,50", art: "bucket", tag: "Deelplezier", desc: "12 stukjes kip — klassiek, spicy of BBQ" },
  { name: "Friet Deluxe", price: "3,00", art: "fries", tag: "Deluxe", desc: "Knapperige friet met kaas & speciaal saus" },
  { name: "Popcorn Chicken", price: "3,00", art: "snack", tag: "Snackhit", desc: "Knapperige mini kip om van te smullen" },
  { name: "Choco Lava Cake", price: "4,50", art: "dessert", tag: "Zoet", desc: "Warme chocoladecake met vanille-ijs" },
];

export const menu: MenuCategory[] = [
  {
    id: "burgers",
    title: "Burgers",
    emoji: "🍔",
    tagline: "Sappige kip tussen een zacht broodje",
    art: "burger",
    items: [
      {
        name: "Shami Chicken Burger",
        description:
          "Gegrilde kipfilet met sla, tomaat en saus – extra kaas of bacon 🧀🥓",
        price: "3,50",
        badge: "Klassieker",
      },
      {
        name: "Spicy Shami Burger",
        description: "Pittige kip met sla en jalapeño – mild of super spicy 🌶️",
        price: "4,00",
        badge: "Pittig",
      },
      {
        name: "Double Chicken Burger",
        description: "Dubbele kipfilet met kaas – dubbel plezier! 🍔🍔",
        price: "5,00",
      },
    ],
    deal: { title: "Burger + Friet 🍟 + Drink 🥤", price: "6,50" },
  },
  {
    id: "wraps",
    title: "Wraps",
    emoji: "🌯",
    tagline: "Lekker oprollen en wegdromen",
    art: "wrap",
    items: [
      {
        name: "Shami Chicken Wrap",
        description:
          "Gegrilde kip met sla, tomaat en knoflooksaus – mild of spicy 🌯",
        price: "3,00",
      },
      {
        name: "Cheese Chicken Wrap",
        description: "Wrap met kip en gesmolten kaas 🧀",
        price: "3,50",
      },
      {
        name: "BBQ Chicken Wrap",
        description: "Wrap met BBQ kip, sla en tomaat 🔥",
        price: "3,50",
        badge: "Smokey",
      },
    ],
    deal: { title: "Wrap + Friet 🍟 + Drink 🥤", price: "5,50" },
  },
  {
    id: "buckets",
    title: "Kip Bucket",
    emoji: "🍗",
    tagline: "Knapperig kipfeest om te delen",
    art: "bucket",
    items: [
      {
        name: "Small Bucket",
        description: "6 stukjes kip – klassiek, spicy of BBQ 🍗",
        price: "5,50",
      },
      {
        name: "Medium Bucket",
        description: "12 stukjes kip – veel knapper plezier! 🍗🍗",
        price: "9,50",
        badge: "Populair",
      },
      {
        name: "Large Bucket",
        description: "18 stukjes kip – feest voor iedereen! 🍗🍗🍗",
        price: "13,50",
        badge: "Deelbucket",
      },
    ],
    deal: { title: "Bucket + Friet 🍟 + Drink 🥤", price: "7,50" },
  },
  {
    id: "fries",
    title: "Friet Specialiteiten",
    emoji: "🍟",
    tagline: "Goudbruin, knapperig en onweerstaanbaar",
    art: "fries",
    items: [
      {
        name: "Friet Klassiek",
        description: "Knapperige frietjes – klein of groot 🍟",
        price: "1,50 / 2,50",
      },
      {
        name: "Friet met Kaas",
        description: "Smeltende kaas over je frietjes 🧀🍟",
        price: "2,50",
      },
      {
        name: "Friet met Speciaal Saus",
        description: "Friet met mayo, ketchup & uitjes 🥫🍟",
        price: "2,50",
      },
      {
        name: "Friet Deluxe",
        description: "Kaas + speciaal saus, alles erop! 🧀🥫🍟",
        price: "3,00",
        badge: "Deluxe",
      },
      {
        name: "Curly / Sweet Potato Fries",
        description: "Voor iets extra leuks 🍠🍟",
        price: "3,00",
      },
    ],
    deal: { title: "Friet 🍟 + Snack 🥪 + Drink 🥤", price: "4,50" },
  },
  {
    id: "snacks",
    title: "Snacks",
    emoji: "🥪",
    tagline: "Kleine hapjes, groot plezier",
    art: "snack",
    items: [
      {
        name: "Kip Fingers",
        description: "Knapperige kipreepjes 🍗",
        price: "2,50",
      },
      {
        name: "Chicken Nuggets (6 st.)",
        description: "Mini kipstukjes om van te smullen 🍗",
        price: "2,50",
      },
      {
        name: "Popcorn Chicken",
        description: "Knapperige mini kip 🍗🍿",
        price: "3,00",
        badge: "Snackhit",
      },
      {
        name: "Chicken Wings (6 st.)",
        description: "Pittig, BBQ of mild 🌶️🍗",
        price: "3,00",
      },
      {
        name: "Snacks met Kaas",
        description: "Krokant en vol kaas 🧀",
        price: "3,00",
      },
      {
        name: "Jalapeño Bites / Cheese Balls",
        description: "Verrassende hapjes 🌶️🧀",
        price: "3,00",
      },
    ],
    deal: { title: "2 Snacks 🥪 + Friet 🍟 + Drink 🥤", price: "5,50" },
  },
  {
    id: "drinks",
    title: "Dranken",
    emoji: "🥤",
    tagline: "Fris, koel en verfrissend",
    art: "drink",
    items: [
      {
        name: "Frisdrank",
        description: "Cola 🥤, Fanta 🍊, Sprite 🍋 of Ice Tea 🍹",
        price: "1,50",
      },
      {
        name: "Water",
        description: "Plat of bruisend 💧",
        price: "1,00",
      },
      {
        name: "Sinaasappel- / Appelsap",
        description: "Vers en fruitig 🍊🍎",
        price: "1,50",
      },
      {
        name: "Milkshake",
        description: "Vanille 🍦, chocolade 🍫 of aardbei 🍓",
        price: "2,50",
        badge: "Romig",
      },
    ],
  },
  {
    id: "desserts",
    title: "Toetjes",
    emoji: "🍩",
    tagline: "Zoete afsluiter van je feestje",
    art: "dessert",
    items: [
      {
        name: "Choco Lava Cake",
        description:
          "Warme chocoladecake met smeltende kern en romig vanille-ijs 🍫",
        price: "4,50",
        badge: "Chefs choice",
      },
      {
        name: "Cheesecake Slice",
        description: "Romige cheesecake met fruit- of chocoladetopping 🍰",
        price: "3,95",
      },
      {
        name: "Tiramisu",
        description: "Fluweelachtige mascarpone en espresso ☕",
        price: "4,25",
      },
      {
        name: "Crème Brûlée",
        description: "Zacht vanillelaagje met knapperige karamel 🔥",
        price: "4,00",
      },
      {
        name: "Appeltaart à la Mode",
        description: "Huisgemaakt, kaneelachtig, met een bolletje ijs 🍎",
        price: "3,75",
      },
      {
        name: "Sorbet Trio",
        description: "Drie frisse, fruitige smaken 🍧",
        price: "3,50",
      },
      {
        name: "Brownie Supreme",
        description: "Rijke brownie met noten, slagroom en karamel 🍫",
        price: "4,00",
      },
      {
        name: "Panna Cotta",
        description: "Zachte vanillepudding met bosbessensaus 🍇",
        price: "3,90",
      },
    ],
  },
];
