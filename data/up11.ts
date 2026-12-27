/* UP 11. 24 X SEVEN
   Everything the site says or shows is in this file. To change it from a phone:

   1. Change only the words between the "quotes".
   2. An empty "" is a gap. The site shows a marked placeholder there until you fill it.
   3. Photos: add the file to the folder public/up11, then write its name here,
      like photo: "counter.jpg". Save it about 1600 pixels wide first, or the page is slow.
      A web address works too. The Unsplash ones below are samples, not photos of this shop.
   4. Products: copy a whole { ... }, line to add one. Delete a line to remove one.
      onHome: true puts it on the first page. Every product gets a page of its own. */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

const up11 = {
  /* ---------- the shop: facts ---------- */
  nameTop: "UP 11.",
  nameBottom: "24 X SEVEN",
  phone: "+91 93890 35699",
  /* line by line, the landmark first */
  address: ["Hasanpur Chungi", "Shiv Vihar Colony, Rohit Vihar", "Saharanpur, Uttar Pradesh 247001"],
  plusCode: "WGQQ+6Q Saharanpur",

  /* the four links at the top of every page */
  links: { shop: "Shop", hours: "24 hours", terrace: "Terrace", visit: "Visit" },

  /* ---------- home ---------- */
  home: {
    /* the headline is the time on the clock, then these words */
    headline: "We are open",
    line: "Confectionery, general store and terrace cafe in Saharanpur",
    hint: "Drag the dial to any hour",
    productsTitle: "On the shelves",
    shelvesTitle: "Pick a shelf",
    terraceTitle: "There is a cafe on the terrace",
    terraceLine: "Same address, same phone number",
    visitLine: "Open 24 hours. If you cannot find us, call.",
  },

  /* ---------- shop: one block per shelf, one line per product ---------- */
  shop: {
    title: "Shop",
    /* empty this line, note: "", once the shop's own products are in */
    note: "Sample products and photos. The shop's own list and prices go here.",
    ask: "Looking for something else? Call the shop",
    shelves: [
      {
        id: "sweets",
        name: "Sweets",
        photo: unsplash("1766997245402-e28a6021ff91"),
        products: [
          { name: "Boiled sweets", price: "", photo: unsplash("1766997245402-e28a6021ff91") },
          { name: "Lollipops", price: "", photo: unsplash("1575224300306-1b8da36134ec"), onHome: true },
          { name: "Toffee", price: "", photo: unsplash("1633964913707-0bed7de47021"), onHome: true },
          { name: "Chocolate", price: "", photo: unsplash("1606312619070-d48b4c652a52"), onHome: true },
          { name: "Cookies", price: "", photo: unsplash("1558961363-fa8fdf82db35") },
          { name: "Chocolate cake", price: "", photo: unsplash("1649513357320-62805d86d41e") },
          { name: "Ice cream", price: "", photo: unsplash("1580915411954-282cb1b0d780"), onHome: true },
        ],
      },
      {
        id: "snacks",
        name: "Snacks and drinks",
        photo: unsplash("1763178947953-ae2fdb2410f7"),
        products: [
          { name: "Cold drinks", price: "", photo: unsplash("1763178947953-ae2fdb2410f7") },
          { name: "Potato chips", price: "", photo: unsplash("1613919113640-25732ec5e61f"), onHome: true },
          { name: "Lemon drink", price: "", photo: unsplash("1616442046966-31409e29b7a7"), onHome: true },
          { name: "Popcorn", price: "", photo: unsplash("1512149177596-f817c7ef5d4c") },
          { name: "Salted crackers", price: "", photo: unsplash("1771759856684-0fff230191f4") },
        ],
      },
      {
        id: "kitchen",
        name: "Kitchen",
        photo: unsplash("1771541897176-44a3e01dc484"),
        products: [
          { name: "Spices", price: "", photo: unsplash("1771541897176-44a3e01dc484") },
          { name: "Milk", price: "", photo: unsplash("1550583724-b2692b85b150"), onHome: true },
          { name: "Bread", price: "", photo: unsplash("1598373182133-52452f7691ef"), onHome: true },
          { name: "Eggs", price: "", photo: unsplash("1506976785307-8732e854ad03") },
          { name: "Dal", price: "", photo: unsplash("1708436477916-f97964f3ccf1") },
          { name: "Rice", price: "", photo: unsplash("1643622357625-c013987d90e7") },
          { name: "Tea leaves", price: "", photo: unsplash("1433891248364-3ce993ff0e92") },
          { name: "Cooking oil", price: "", photo: unsplash("1474979266404-7eaacbcd87c5") },
        ],
      },
      {
        id: "home",
        name: "Household",
        photo: unsplash("1561212856-44e9bae482aa"),
        products: [
          { name: "Candles", price: "", photo: unsplash("1561212856-44e9bae482aa") },
          { name: "Matches", price: "", photo: unsplash("1590020015953-9110153f4b7d") },
          { name: "Soap", price: "", photo: unsplash("1584305574647-0cc949a2bb9f") },
          { name: "Incense", price: "", photo: unsplash("1639390167093-9c62311fe84d") },
        ],
      },
    ],
  },

  /* ---------- 24 hours: the page where scrolling runs the clock ----------
     hour is 0 to 23. The products are looked up by name in the shelves above, so spell them
     the same way; one that is not there is left out. */
  hours: {
    title: "24 hours",
    line: "Scroll, and a whole day goes by",
    homeTitle: "What do you need at 2 am?",
    see: "See all 24 hours",
    list: [
      { hour: 6, title: "No milk for the tea", products: ["Milk", "Tea leaves", "Bread"] },
      { hour: 11, title: "Dal and rice for lunch", products: ["Dal", "Rice", "Spices"] },
      { hour: 14, title: "Too hot to go far", products: ["Cold drinks", "Ice cream", "Lemon drink"] },
      { hour: 18, title: "Guests are on the way", products: ["Chocolate cake", "Boiled sweets", "Cookies"] },
      { hour: 22, title: "A film and nothing to eat", products: ["Popcorn", "Potato chips", "Salted crackers"] },
      { hour: 2, title: "The lights went out", products: ["Candles", "Matches"] },
    ],
    end: "And the shop is still open",
  },

  /* ---------- terrace ---------- */
  terrace: {
    title: "Terrace cafe",
    hoursTitle: "Cafe hours",
    hours: "",
    menuTitle: "Menu",
    menuNote: "A sample menu with sample photos. The cafe's own dishes and prices go here.",
    menu: [
      { name: "Chai", price: "", photo: unsplash("1683533699004-7f6b9e5a073f") },
      { name: "Samosa", price: "", photo: unsplash("1732519970445-8f2d6998961f") },
      { name: "Grilled sandwich", price: "", photo: unsplash("1528735602780-2552fd46c7af") },
      { name: "Noodles", price: "", photo: unsplash("1612929633738-8fe44f7ec841") },
      { name: "French fries", price: "", photo: unsplash("1630384060421-cb20d0e0649d") },
      { name: "Black coffee", price: "", photo: unsplash("1691775755067-a9807ac8939c") },
    ],
    /* The real terrace goes here. These three are samples, and the page says so; "show" is what
       to photograph. Put your own file name in place of a sample and its note goes away. */
    photos: [
      { show: "The whole terrace, tables out", photo: unsplash("1578195759404-deb08e9615a3") },
      { show: "One table from above", photo: unsplash("1673390456273-4bd8177ddb06") },
      { show: "After dark, lights on", photo: unsplash("1633734605314-ca42706d2e8c") },
    ],
    ask: "Questions about the cafe? Call the shop",
  },

  /* ---------- visit ---------- */
  visit: {
    title: "Visit",
    line: "Type the plus code into Google Maps and it takes you to the door.",
    /* a sample too, of another small shop */
    photo: { show: "The shop front from across the road", photo: unsplash("1587454333260-0e5a9df45293") },
  },

  /* ---------- small words used on every page ---------- */
  words: {
    call: "Call",
    directions: "Get Directions",
    open: "open",
    shopOpen: "The shop is open",
    backToNow: "Back to now",
    seeAll: "See all products",
    seeShelf: "See this shelf",
    sameShelf: "On the same shelf",
    next: "Next",
    nextShelf: "Next shelf",
    seeTerrace: "See the terrace",
    seeMap: "See the map",
    copyCode: "Copy the code",
    copied: "Copied",
    allShelves: "All",
    sample: "Sample",
    samplePhoto: "Sample photo",
    sampleNote: "A sample website, not the official one. Products, menu and photos are samples.",
    productName: "Product name",
    dishName: "Item name",
    price: "Price to add",
    photo: "Photo to add",
    cafeHours: "To confirm with the shop",
    /* these are only read aloud, for people who cannot see the clock */
    changeHour: "Change the hour",
    drawing: "A drawing of the shop at the hour on the clock: lit shelves, a counter and a terrace cafe on the roof",
  },

  /* ---------- the clock: the hour each part of the day starts, 0 to 23.
     Leave the ids as they are: the drawing is coloured by them. ---------- */
  day: [
    { id: "morning", name: "Morning", from: 5 },
    { id: "afternoon", name: "Afternoon", from: 12 },
    { id: "evening", name: "Evening", from: 17 },
    { id: "night", name: "Late night", from: 21 },
  ],
};

export default up11;
