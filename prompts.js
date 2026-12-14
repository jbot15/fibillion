// Fibillion prompt packs. Each prompt: p (prompt), deep (real, lesser-known answers),
// known (common real answers, used to block lies and for easy daily options),
// fakes (house lies for the Daily Case), facts (answer -> "Wait, that's REAL?!" fact).
module.exports = [
 {
  "id": "food",
  "name": "Food & Drink",
  "desc": "Snacks, sodas, cheeses, soups and sweets",
  "prompts": [
   {
    "p": "Name a soda brand",
    "deep": [
     "Moxie",
     "Cheerwine",
     "Ale-8-One",
     "Inca Kola",
     "Big Red",
     "Irn-Bru"
    ],
    "fakes": [
     "Cragmoor Cola",
     "Pippin's Root Tonic"
    ],
    "known": [
     "Coca-Cola",
     "Coke",
     "Pepsi",
     "Sprite",
     "Fanta",
     "Dr Pepper",
     "Mountain Dew",
     "7 Up",
     "Sierra Mist",
     "A&W",
     "Mug",
     "Barq's",
     "Sunkist",
     "Crush",
     "Canada Dry",
     "Schweppes",
     "RC Cola",
     "Fresca",
     "Squirt",
     "Mello Yello",
     "Surge",
     "Tab",
     "Vernors",
     "Jarritos",
     "Starry",
     "Pibb",
     "Faygo",
     "Shasta",
     "Polar",
     "Olipop",
     "Poppi",
     "Sun Drop",
     "Ski",
     "Crystal Pepsi",
     "Pepsi Blue",
     "Dr. Thunder",
     "Mr. Pibb",
     "Sprecher",
     "Bubly",
     "La Croix",
     "Jones Soda",
     "Stewart's",
     "IBC",
     "Sioux City",
     "Kickapoo Joy Juice",
     "Blue Sky",
     "Hansen's",
     "Reed's",
     "Zevia",
     "Sunkist"
    ],
    "facts": {
     "Moxie": "Moxie started in the 1880s as a 'nerve food' medicine and is Maine's official state soft drink.",
     "Cheerwine": "Cheerwine is a cherry soda from North Carolina, made since 1917. There's no wine in it."
    }
   },
   {
    "p": "Name a pasta shape",
    "deep": [
     "Radiatori",
     "Campanelle",
     "Strozzapreti",
     "Casarecce",
     "Gigli",
     "Trofie"
    ],
    "fakes": [
     "Spirandelle",
     "Cappellozzi"
    ],
    "known": [
     "Spaghetti",
     "Penne",
     "Macaroni",
     "Fusilli",
     "Rigatoni",
     "Farfalle",
     "Bowtie",
     "Linguine",
     "Fettuccine",
     "Lasagna",
     "Ravioli",
     "Tortellini",
     "Orzo",
     "Rotini",
     "Ziti",
     "Angel Hair",
     "Gnocchi",
     "Shells",
     "Orecchiette",
     "Pappardelle"
    ],
    "facts": {
     "Strozzapreti": "Strozzapreti means 'priest stranglers' in Italian.",
     "Radiatori": "Radiatori are shaped like little radiators, with ridges that grab sauce."
    }
   },
   {
    "p": "Name a cheese",
    "deep": [
     "Époisses",
     "Taleggio",
     "Mimolette",
     "Casu Marzu",
     "Stinking Bishop",
     "Leerdammer"
    ],
    "fakes": [
     "Old Grumbley",
     "Varnholt Blue"
    ],
    "known": [
     "Cheddar",
     "Mozzarella",
     "Parmesan",
     "Brie",
     "Gouda",
     "Swiss",
     "Feta",
     "Provolone",
     "American",
     "Colby",
     "Pepper Jack",
     "Monterey Jack",
     "Ricotta",
     "Blue Cheese",
     "Gruyere",
     "Camembert",
     "Havarti",
     "Muenster",
     "Halloumi",
     "Manchego",
     "String Cheese",
     "Cream Cheese"
    ],
    "facts": {
     "Casu Marzu": "Casu marzu is a Sardinian cheese ripened on purpose with live insect larvae inside.",
     "Stinking Bishop": "Stinking Bishop is a real English cheese, washed in pear cider, and famous for its smell."
    }
   },
   {
    "p": "Name an ice cream flavor",
    "deep": [
     "Grape-Nuts",
     "Superman",
     "Blue Moon",
     "Tiger Tail",
     "Spumoni",
     "Moose Tracks"
    ],
    "fakes": [
     "Badger Swirl",
     "Copperpot Crunch"
    ],
    "known": [
     "Vanilla",
     "Chocolate",
     "Strawberry",
     "Mint Chocolate Chip",
     "Cookies and Cream",
     "Rocky Road",
     "Butter Pecan",
     "Cookie Dough",
     "Neapolitan",
     "Pistachio",
     "Coffee",
     "Rainbow Sherbet",
     "Birthday Cake",
     "Salted Caramel",
     "Chocolate Chip"
    ],
    "facts": {
     "Blue Moon": "Blue Moon is a bright blue Midwest ice cream flavor, and nobody can agree on what it tastes like.",
     "Superman": "Superman ice cream mixes red, yellow and blue flavors, and it's a classic in Michigan."
    }
   },
   {
    "p": "Name a candy bar",
    "deep": [
     "Charleston Chew",
     "Abba-Zaba",
     "Big Hunk",
     "Valomilk",
     "Goo Goo Cluster",
     "Chick-O-Stick"
    ],
    "fakes": [
     "Gibbly Bar",
     "Choco-Toot"
    ],
    "known": [
     "Snickers",
     "Kit Kat",
     "Twix",
     "Milky Way",
     "Three Musketeers",
     "3 Musketeers",
     "Reese's",
     "Hershey's",
     "Butterfinger",
     "Baby Ruth",
     "Mounds",
     "Almond Joy",
     "Crunch",
     "100 Grand",
     "Payday",
     "Heath",
     "Take 5",
     "Whatchamacallit",
     "Mr. Goodbar",
     "Skor",
     "Toblerone",
     "Clark Bar",
     "Idaho Spud"
    ],
    "facts": {
     "Abba-Zaba": "Abba-Zaba is a taffy bar with peanut butter in the middle, made since the 1920s.",
     "Goo Goo Cluster": "The Goo Goo Cluster, from Nashville in 1912, is often called America's first combination candy bar."
    }
   },
   {
    "p": "Name a breakfast cereal",
    "deep": [
     "Quisp",
     "Kaboom",
     "Urkel-Os",
     "Mr. T Cereal",
     "Waffle Crisp",
     "Nerds Cereal"
    ],
    "fakes": [
     "Captain Kelp Crunch",
     "Fudge Rockets"
    ],
    "known": [
     "Cheerios",
     "Frosted Flakes",
     "Lucky Charms",
     "Froot Loops",
     "Cinnamon Toast Crunch",
     "Cap'n Crunch",
     "Rice Krispies",
     "Special K",
     "Corn Flakes",
     "Raisin Bran",
     "Cocoa Puffs",
     "Trix",
     "Honey Nut Cheerios",
     "Fruity Pebbles",
     "Cocoa Pebbles",
     "Apple Jacks",
     "Golden Grahams",
     "Reese's Puffs",
     "Chex",
     "Life",
     "Kix",
     "Grape-Nuts",
     "Honey Bunches of Oats",
     "Mini Wheats",
     "Count Chocula"
    ],
    "facts": {
     "Urkel-Os": "Urkel-Os was a real 1990s cereal based on Steve Urkel from Family Matters.",
     "Mr. T Cereal": "Mr. T Cereal was a real 1980s cereal shaped like the letter T."
    }
   },
   {
    "p": "Name a sandwich",
    "deep": [
     "Spiedie",
     "Horseshoe",
     "Francesinha",
     "Chow Mein Sandwich",
     "Pambazo",
     "Fool's Gold Loaf"
    ],
    "fakes": [
     "The Dockhand Stack",
     "Sunday Hollow Melt"
    ],
    "known": [
     "BLT",
     "Grilled Cheese",
     "Club",
     "Reuben",
     "Philly Cheesesteak",
     "Cheesesteak",
     "Cuban",
     "PB&J",
     "Peanut Butter and Jelly",
     "Sub",
     "Hoagie",
     "Po Boy",
     "Banh Mi",
     "Panini",
     "Gyro",
     "French Dip",
     "Sloppy Joe",
     "Monte Cristo",
     "Tuna Melt",
     "Patty Melt",
     "Muffuletta",
     "Meatball Sub",
     "Egg Salad",
     "Ham and Cheese",
     "Fluffernutter",
     "Hamburger",
     "Burger"
    ],
    "facts": {
     "Fool's Gold Loaf": "The Fool's Gold Loaf was a whole hollowed-out loaf stuffed with peanut butter, jelly and a pound of bacon. Elvis once flew to Denver just to eat one.",
     "Chow Mein Sandwich": "The chow mein sandwich is a real thing from Fall River, Massachusetts: chow mein on a burger bun."
    }
   },
   {
    "p": "Name a fruit",
    "deep": [
     "Rambutan",
     "Mangosteen",
     "Jabuticaba",
     "Salak",
     "Cherimoya",
     "Feijoa",
     "Pawpaw",
     "Ackee"
    ],
    "fakes": [
     "Tamarelle",
     "Brindleberry"
    ],
    "known": [
     "Apple",
     "Banana",
     "Orange",
     "Grape",
     "Strawberry",
     "Mango",
     "Pineapple",
     "Watermelon",
     "Peach",
     "Pear",
     "Cherry",
     "Blueberry",
     "Kiwi",
     "Lemon",
     "Lime",
     "Raspberry",
     "Blackberry",
     "Pomegranate",
     "Papaya",
     "Coconut",
     "Plum",
     "Apricot",
     "Cantaloupe",
     "Honeydew",
     "Grapefruit",
     "Dragon Fruit",
     "Lychee",
     "Passion Fruit",
     "Fig",
     "Date",
     "Avocado",
     "Tomato",
     "Durian",
     "Guava",
     "Starfruit",
     "Jackfruit"
    ],
    "facts": {
     "Jabuticaba": "Jabuticaba fruit grows directly on the trunk of the tree, like grapes stuck to the bark.",
     "Ackee": "Ackee is Jamaica's national fruit, but it's toxic if you eat it before it's ripe."
    }
   },
   {
    "p": "Name a type of tea",
    "deep": [
     "Lapsang Souchong",
     "Pu-erh",
     "Genmaicha",
     "Gunpowder",
     "Hojicha",
     "Gyokuro"
    ],
    "fakes": [
     "Tsuruki Gold",
     "Silver Tansy"
    ],
    "known": [
     "Green Tea",
     "Black Tea",
     "Chai",
     "Earl Grey",
     "Chamomile",
     "Peppermint",
     "Matcha",
     "Oolong",
     "Jasmine",
     "English Breakfast",
     "White Tea",
     "Hibiscus",
     "Sweet Tea",
     "Iced Tea",
     "Boba",
     "Bubble Tea",
     "Rooibos",
     "Darjeeling",
     "Yerba Mate",
     "Herbal Tea"
    ],
    "facts": {
     "Lapsang Souchong": "Lapsang souchong is dried over pine fires, so it tastes smoky, almost like a campfire.",
     "Pu-erh": "Pu-erh tea is aged for years like wine, and old cakes of it can sell for thousands of dollars."
    }
   },
   {
    "p": "Name a type of nut",
    "deep": [
     "Pili Nut",
     "Kola Nut",
     "Candlenut",
     "Tiger Nut",
     "Sacha Inchi",
     "Kukui Nut"
    ],
    "fakes": [
     "Marrow Nut",
     "Bramble Nut"
    ],
    "known": [
     "Peanut",
     "Almond",
     "Cashew",
     "Walnut",
     "Pecan",
     "Pistachio",
     "Hazelnut",
     "Macadamia",
     "Brazil Nut",
     "Chestnut",
     "Pine Nut",
     "Coconut",
     "Acorn",
     "Filbert"
    ],
    "facts": {
     "Kola Nut": "Kola nuts are full of caffeine, and they were an original flavoring in cola drinks.",
     "Candlenut": "Candlenuts are so oily that people used to burn them as candles."
    }
   },
   {
    "p": "Name a potato dish",
    "deep": [
     "Colcannon",
     "Rösti",
     "Aligot",
     "Boxty",
     "Pommes Anna",
     "Tartiflette"
    ],
    "fakes": [
     "Pommes Duvall",
     "Keswick Cakes"
    ],
    "known": [
     "Mashed Potatoes",
     "French Fries",
     "Fries",
     "Baked Potato",
     "Hash Browns",
     "Tater Tots",
     "Potato Salad",
     "Scalloped Potatoes",
     "Au Gratin",
     "Chips",
     "Potato Chips",
     "Latkes",
     "Gnocchi",
     "Poutine",
     "Home Fries",
     "Potato Skins",
     "Twice Baked Potato",
     "Curly Fries",
     "Wedges",
     "Hasselback Potatoes",
     "Shepherd's Pie"
    ],
    "facts": {
     "Aligot": "Aligot is French mashed potatoes loaded with so much cheese it stretches like taffy.",
     "Boxty": "Boxty is an Irish potato pancake, and there's an old rhyme: 'boxty on the griddle, boxty in the pan.'"
    }
   },
   {
    "p": "Name a pizza topping",
    "deep": [
     "Nduja",
     "Soppressata",
     "Speck",
     "Capicola",
     "Broccoli Rabe",
     "Taleggio"
    ],
    "fakes": [
     "Morvella",
     "Smoked Tallegra"
    ],
    "known": [
     "Pepperoni",
     "Sausage",
     "Mushrooms",
     "Onions",
     "Olives",
     "Black Olives",
     "Green Peppers",
     "Peppers",
     "Bacon",
     "Ham",
     "Pineapple",
     "Extra Cheese",
     "Cheese",
     "Jalapenos",
     "Chicken",
     "Spinach",
     "Anchovies",
     "Tomatoes",
     "Garlic",
     "Basil",
     "Salami",
     "Meatball",
     "Banana Peppers",
     "BBQ Chicken",
     "Prosciutto",
     "Arugula",
     "Hot Honey",
     "Ricotta",
     "Feta"
    ],
    "facts": {
     "Nduja": "Nduja is a spicy, spreadable pork sausage from Calabria in southern Italy."
    }
   },
   {
    "p": "Name a fast food chain",
    "deep": [
     "Runza",
     "Lion's Choice",
     "Roy Rogers",
     "Cook Out",
     "Krystal",
     "Dick's Drive-In"
    ],
    "fakes": [
     "Gilby's Grill",
     "Taco Tumbler"
    ],
    "known": [
     "McDonald's",
     "Burger King",
     "Wendy's",
     "Taco Bell",
     "KFC",
     "Subway",
     "Chick-fil-A",
     "Arby's",
     "Sonic",
     "Jack in the Box",
     "Carl's Jr",
     "Hardee's",
     "Popeyes",
     "In-N-Out",
     "Five Guys",
     "Chipotle",
     "Panda Express",
     "Dairy Queen",
     "Whataburger",
     "Del Taco",
     "Culver's",
     "Raising Cane's",
     "Wingstop",
     "Domino's",
     "Pizza Hut",
     "Little Caesars",
     "Papa John's",
     "Shake Shack",
     "White Castle",
     "Checkers",
     "Rally's",
     "Zaxby's",
     "Bojangles",
     "Jimmy John's",
     "Panera",
     "Dutch Bros",
     "Starbucks",
     "Wienerschnitzel",
     "Freddy's",
     "Crumbl",
     "Qdoba",
     "Moe's",
     "Long John Silver's",
     "A&W",
     "Steak 'n Shake"
    ],
    "facts": {
     "Runza": "Runza is a Nebraska chain named after its bread pocket stuffed with beef, cabbage and onions.",
     "Krystal": "Krystal has served small square burgers in the South since 1932."
    }
   },
   {
    "p": "Name a type of bread",
    "deep": [
     "Injera",
     "Lavash",
     "Fougasse",
     "Barmbrack",
     "Bialy",
     "Pandoro",
     "Pane Carasau"
    ],
    "fakes": [
     "Pitchfork Loaf",
     "Pane Vittore"
    ],
    "known": [
     "White",
     "Wheat",
     "Whole Wheat",
     "Sourdough",
     "Rye",
     "Pumpernickel",
     "Baguette",
     "Ciabatta",
     "Focaccia",
     "Brioche",
     "Challah",
     "Naan",
     "Pita",
     "Bagel",
     "Croissant",
     "Cornbread",
     "Banana Bread",
     "Tortilla",
     "English Muffin",
     "Biscuit",
     "Multigrain",
     "Flatbread",
     "Garlic Bread",
     "Texas Toast",
     "Roll",
     "Dinner Roll",
     "Potato Bread",
     "French Bread",
     "Italian Bread",
     "Soda Bread",
     "Zucchini Bread",
     "Monkey Bread",
     "Pretzel"
    ],
    "facts": {
     "Injera": "Injera is a spongy Ethiopian flatbread that doubles as your plate and your fork.",
     "Barmbrack": "Barmbrack is an Irish Halloween bread with a ring baked inside. Whoever finds it supposedly gets married soon."
    }
   },
   {
    "p": "Name a spice",
    "deep": [
     "Sumac",
     "Asafoetida",
     "Grains of Paradise",
     "Mahleb",
     "Amchur",
     "Fenugreek",
     "Long Pepper"
    ],
    "fakes": [
     "Marrowseed",
     "Kesha Bark"
    ],
    "known": [
     "Salt",
     "Pepper",
     "Black Pepper",
     "Cinnamon",
     "Paprika",
     "Cumin",
     "Oregano",
     "Basil",
     "Garlic Powder",
     "Onion Powder",
     "Chili Powder",
     "Cayenne",
     "Turmeric",
     "Ginger",
     "Nutmeg",
     "Cloves",
     "Thyme",
     "Rosemary",
     "Sage",
     "Parsley",
     "Dill",
     "Curry",
     "Curry Powder",
     "Bay Leaf",
     "Cardamom",
     "Allspice",
     "Coriander",
     "Saffron",
     "Star Anise",
     "Mustard",
     "Italian Seasoning",
     "Red Pepper Flakes",
     "Garam Masala",
     "Smoked Paprika",
     "Vanilla",
     "Anise",
     "Fennel",
     "Za'atar",
     "Old Bay",
     "Cajun Seasoning",
     "Lemon Pepper"
    ],
    "facts": {
     "Asafoetida": "Asafoetida smells so strong it's nicknamed 'devil's dung,' but cooked into food it tastes like garlic and onion.",
     "Grains of Paradise": "Grains of paradise are peppery seeds from West Africa that were once sold in Europe as a pepper substitute."
    }
   },
   {
    "p": "Name an apple variety",
    "deep": [
     "Arkansas Black",
     "Northern Spy",
     "Cox's Orange Pippin",
     "Winesap",
     "Ambrosia",
     "SweeTango",
     "Pink Pearl"
    ],
    "fakes": [
     "Vermont Abernay",
     "Golden Hollis"
    ],
    "known": [
     "Granny Smith",
     "Honeycrisp",
     "Gala",
     "Fuji",
     "Red Delicious",
     "Golden Delicious",
     "Pink Lady",
     "Braeburn",
     "McIntosh",
     "Jazz",
     "Envy",
     "Cosmic Crisp",
     "Jonagold",
     "Cripps Pink",
     "Crab Apple",
     "Empire",
     "Macoun",
     "Opal",
     "Rome"
    ],
    "facts": {
     "Arkansas Black": "Arkansas Black apples are so dark red they look almost black, and they get sweeter after months in storage."
    }
   },
   {
    "p": "Name a type of cookie",
    "deep": [
     "Joe Froggers",
     "Pizzelle",
     "Lebkuchen",
     "Alfajor",
     "Florentine",
     "Hermits"
    ],
    "fakes": [
     "Molly Tumbles",
     "Pocket Wafers"
    ],
    "known": [
     "Chocolate Chip",
     "Sugar",
     "Oatmeal Raisin",
     "Oatmeal",
     "Peanut Butter",
     "Snickerdoodle",
     "Oreo",
     "Macaron",
     "Macaroon",
     "Shortbread",
     "Gingerbread",
     "Gingersnap",
     "Biscotti",
     "Fortune Cookie",
     "Thumbprint",
     "Black and White",
     "White Chocolate Macadamia",
     "Double Chocolate",
     "Molasses",
     "Butter Cookie",
     "Fig Newton",
     "Nutter Butter",
     "Chips Ahoy",
     "Thin Mints",
     "Samoas",
     "Madeleine",
     "Linzer",
     "Rugelach",
     "Speculoos",
     "Snowball",
     "Russian Tea Cake",
     "Spritz",
     "Crinkle",
     "Monster Cookie",
     "No Bake"
    ],
    "facts": {
     "Joe Froggers": "Joe Froggers are big molasses cookies from Marblehead, Massachusetts, named after a tavern owner called Black Joe.",
     "Pizzelle": "Pizzelle are thin Italian waffle cookies, often called one of the oldest cookies in the world."
    }
   },
   {
    "p": "Name a Halloween candy",
    "deep": [
     "Mary Janes",
     "Bit-O-Honey",
     "Squirrel Nut Zippers",
     "Necco Wafers",
     "Good & Plenty"
    ],
    "fakes": [
     "Licorice Larks",
     "Fudge Bonnets"
    ],
    "known": [
     "Candy Corn",
     "Snickers",
     "Kit Kat",
     "Reese's",
     "Reese's Cups",
     "M&Ms",
     "Skittles",
     "Twix",
     "Milky Way",
     "Three Musketeers",
     "Butterfinger",
     "Smarties",
     "Tootsie Rolls",
     "Tootsie Pops",
     "Starburst",
     "Nerds",
     "Sour Patch Kids",
     "Swedish Fish",
     "Twizzlers",
     "Laffy Taffy",
     "Milk Duds",
     "Whoppers",
     "Airheads",
     "Dum Dums",
     "Lollipops",
     "Jolly Ranchers",
     "Hershey's",
     "Almond Joy",
     "Mounds",
     "Nestle Crunch",
     "Baby Ruth",
     "Payday",
     "SweeTarts",
     "Runts",
     "Hot Tamales",
     "Mike and Ike",
     "Dots",
     "Gummy Bears",
     "Pop Rocks",
     "Peeps",
     "Candy Apples",
     "Candy Apple",
     "Raisins",
     "Pixy Stix",
     "Fun Dip",
     "Ring Pop",
     "Blow Pop",
     "Junior Mints",
     "York Peppermint Pattie",
     "100 Grand",
     "Heath",
     "Rolo",
     "Whatchamacallit"
    ],
    "facts": {
     "Mary Janes": "Mary Janes are peanut butter and molasses chews that have been around since 1914.",
     "Squirrel Nut Zippers": "Squirrel Nut Zippers are caramel nut chews, and a 1990s swing band named itself after them."
    }
   },
   {
    "p": "Name a pasta sauce",
    "deep": [
     "Gricia",
     "Genovese",
     "alla Norma",
     "Puttanesca",
     "Amatriciana",
     "Aglio e Olio"
    ],
    "fakes": [
     "alla Varenna",
     "Brunetta"
    ],
    "known": [
     "Marinara",
     "Alfredo",
     "Pesto",
     "Bolognese",
     "Vodka",
     "Vodka Sauce",
     "Carbonara",
     "Meat Sauce",
     "Tomato",
     "Tomato Sauce",
     "Arrabbiata",
     "Cacio e Pepe",
     "Ragu",
     "Garlic Butter",
     "Butter",
     "Cheese",
     "Pink Sauce",
     "Rose",
     "White Sauce",
     "Clam Sauce",
     "Bechamel",
     "Pomodoro",
     "Primavera",
     "Brown Butter"
    ],
    "facts": {
     "Puttanesca": "Puttanesca is a punchy Italian sauce of olives, capers and anchovies.",
     "Genovese": "Neapolitan Genovese sauce is mostly slow-cooked onions, despite the name meaning 'from Genoa.'"
    }
   },
   {
    "p": "Name a fish people eat",
    "deep": [
     "Sablefish",
     "Wahoo",
     "John Dory",
     "Escolar",
     "Skate",
     "Branzino",
     "Barramundi"
    ],
    "fakes": [
     "Ardley Cod",
     "Bluebarrow"
    ],
    "known": [
     "Salmon",
     "Tuna",
     "Cod",
     "Tilapia",
     "Halibut",
     "Trout",
     "Catfish",
     "Mahi Mahi",
     "Swordfish",
     "Sea Bass",
     "Snapper",
     "Red Snapper",
     "Flounder",
     "Haddock",
     "Pollock",
     "Sardines",
     "Anchovies",
     "Mackerel",
     "Herring",
     "Perch",
     "Walleye",
     "Bass",
     "Carp",
     "Grouper",
     "Sole",
     "Monkfish",
     "Yellowtail",
     "Eel",
     "Ahi",
     "Sturgeon",
     "Steelhead",
     "Crappie",
     "Bluegill"
    ],
    "facts": {
     "Escolar": "Escolar is so oily it's nicknamed 'the ex-lax fish,' and some countries restrict selling it."
    }
   },
   {
    "p": "Name a breakfast food",
    "deep": [
     "Scrapple",
     "Kedgeree",
     "Congee",
     "Kaya Toast",
     "Bubble and Squeak",
     "Chilaquiles",
     "Dutch Baby"
    ],
    "fakes": [
     "Fenwick Toast",
     "Skillet Moss"
    ],
    "known": [
     "Pancakes",
     "Waffles",
     "French Toast",
     "Eggs",
     "Bacon",
     "Sausage",
     "Cereal",
     "Oatmeal",
     "Toast",
     "Bagel",
     "Muffin",
     "Hash Browns",
     "Omelet",
     "Omelette",
     "Breakfast Burrito",
     "Biscuits and Gravy",
     "Grits",
     "Yogurt",
     "Granola",
     "Smoothie",
     "Eggs Benedict",
     "Crepes",
     "Avocado Toast",
     "Donut",
     "Croissant",
     "Scrambled Eggs",
     "Cinnamon Roll",
     "Huevos Rancheros",
     "Shakshuka",
     "Quiche",
     "Breakfast Sandwich",
     "Fried Eggs",
     "Pop-Tarts",
     "Toaster Strudel",
     "Eggo",
     "Frittata",
     "Chicken and Waffles"
    ],
    "facts": {
     "Scrapple": "Scrapple is a Pennsylvania Dutch loaf of pork scraps and cornmeal, sliced and fried.",
     "Dutch Baby": "A Dutch baby is a giant puffy pancake baked in a skillet, and it was invented in Seattle, not the Netherlands."
    }
   },
   {
    "p": "Name a dessert",
    "deep": [
     "Eton Mess",
     "Clafoutis",
     "Kouign-Amann",
     "Spotted Dick",
     "Semifreddo",
     "Baked Alaska",
     "Sticky Toffee Pudding"
    ],
    "fakes": [
     "Chelsea Muddle",
     "Bramley Crumbletart"
    ],
    "known": [
     "Cake",
     "Ice Cream",
     "Pie",
     "Brownies",
     "Cookies",
     "Cheesecake",
     "Tiramisu",
     "Creme Brulee",
     "Apple Pie",
     "Pumpkin Pie",
     "Cupcakes",
     "Pudding",
     "Banana Split",
     "Sundae",
     "Donuts",
     "Churros",
     "Cannoli",
     "Baklava",
     "Flan",
     "Tres Leches",
     "Mochi",
     "Macarons",
     "Eclair",
     "Cobbler",
     "Crisp",
     "Mousse",
     "Chocolate Mousse",
     "Panna Cotta",
     "Pavlova",
     "Key Lime Pie",
     "Red Velvet",
     "Lava Cake",
     "S'mores",
     "Fudge",
     "Gelato",
     "Sorbet",
     "Bread Pudding",
     "Funnel Cake",
     "Strawberry Shortcake",
     "Banana Pudding",
     "Carrot Cake",
     "Cream Puff",
     "Pecan Pie",
     "Blondies",
     "Trifle"
    ],
    "facts": {
     "Baked Alaska": "Baked Alaska is ice cream inside a meringue that goes in a hot oven, and the ice cream doesn't melt.",
     "Spotted Dick": "Spotted dick is a British steamed pudding with currants."
    }
   },
   {
    "p": "Name a chili pepper",
    "deep": [
     "Aji Amarillo",
     "Piquillo",
     "Fresno",
     "Pasilla",
     "Guajillo",
     "Datil"
    ],
    "fakes": [
     "Cobra Bell",
     "Sonoran Ember"
    ],
    "known": [
     "Jalapeno",
     "Habanero",
     "Ghost Pepper",
     "Carolina Reaper",
     "Serrano",
     "Poblano",
     "Cayenne",
     "Chipotle",
     "Anaheim",
     "Banana Pepper",
     "Thai Chili",
     "Scotch Bonnet",
     "Pepperoncini",
     "Ancho",
     "Cherry Pepper",
     "Tabasco",
     "Shishito",
     "Hatch Chile",
     "Hatch",
     "Pepper X",
     "Trinidad Scorpion",
     "Bhut Jolokia",
     "Arbol",
     "Chile de Arbol",
     "Hungarian Wax",
     "Padron"
    ],
    "facts": {
     "Datil": "Datil peppers grow almost only in St. Augustine, Florida, and they're about as hot as a habanero."
    }
   },
   {
    "p": "Name a soup",
    "deep": [
     "Avgolemono",
     "Cullen Skink",
     "Callaloo",
     "Caldo Verde",
     "Ajiaco",
     "Mulligatawny"
    ],
    "fakes": [
     "Brennan Broth",
     "Caldo Rojillo"
    ],
    "known": [
     "Tomato",
     "Chicken Noodle",
     "Chicken Soup",
     "Minestrone",
     "Clam Chowder",
     "Chowder",
     "French Onion",
     "Broccoli Cheddar",
     "Split Pea",
     "Lentil",
     "Potato",
     "Potato Leek",
     "Vegetable",
     "Beef Stew",
     "Chili",
     "Pho",
     "Ramen",
     "Miso",
     "Egg Drop",
     "Wonton",
     "Hot and Sour",
     "Tortilla Soup",
     "Gazpacho",
     "Borscht",
     "Bisque",
     "Lobster Bisque",
     "Gumbo",
     "Matzo Ball",
     "Butternut Squash",
     "Pozole",
     "Menudo",
     "Tom Yum",
     "Tom Kha",
     "Mushroom",
     "Corn Chowder",
     "Cream of Mushroom",
     "Chicken Tortilla",
     "Italian Wedding",
     "Wedding Soup",
     "Zuppa Toscana",
     "Chicken and Dumplings",
     "Bean Soup",
     "Black Bean",
     "Albondigas"
    ],
    "facts": {
     "Cullen Skink": "Cullen skink is a Scottish soup of smoked haddock, potatoes and onions, named after the town of Cullen.",
     "Callaloo": "Callaloo is a Caribbean stew of leafy greens, and every island makes it differently."
    }
   },
   {
    "p": "Name a county fair food",
    "deep": [
     "Pronto Pup",
     "Deep-Fried Butter",
     "Deep-Fried Kool-Aid",
     "Chocolate-Covered Bacon",
     "Navajo Taco"
    ],
    "fakes": [
     "Fried Lemonade Cubes",
     "Corn Dog Cobbler"
    ],
    "known": [
     "Funnel Cake",
     "Corn Dog",
     "Cotton Candy",
     "Candy Apple",
     "Caramel Apple",
     "Elephant Ears",
     "Elephant Ear",
     "Kettle Corn",
     "Popcorn",
     "Turkey Leg",
     "Fried Oreos",
     "Deep-Fried Oreos",
     "Lemonade",
     "Nachos",
     "Pretzel",
     "Giant Pretzel",
     "Snow Cone",
     "Shaved Ice",
     "Churros",
     "Mini Donuts",
     "Walking Taco",
     "Fried Twinkies",
     "Dippin' Dots",
     "Hot Dog",
     "Hamburger",
     "French Fries",
     "Curly Fries",
     "Corn on the Cob",
     "Fried Pickles",
     "Cheese Curds",
     "Onion Rings",
     "Blooming Onion",
     "Scones",
     "Fry Bread",
     "Ice Cream",
     "Fried Chicken",
     "Gyro",
     "Teriyaki"
    ],
    "facts": {
     "Deep-Fried Butter": "Deep-fried butter is a real state fair food. It debuted at the Texas State Fair in 2009.",
     "Pronto Pup": "The Pronto Pup is a Minnesota State Fair favorite, and fans insist it's not a corn dog."
    }
   },
   {
    "p": "Name a type of cake",
    "deep": [
     "Hummingbird Cake",
     "Lady Baltimore Cake",
     "Dobos Torte",
     "Smith Island Cake",
     "Battenberg",
     "Doberge Cake"
    ],
    "known": [
     "Chocolate",
     "Vanilla",
     "Red Velvet",
     "Carrot",
     "Cheesecake",
     "Pound Cake",
     "Angel Food",
     "Funfetti",
     "Black Forest",
     "German Chocolate",
     "Tres Leches",
     "Coconut",
     "Lemon",
     "Ice Cream Cake",
     "Bundt",
     "Coffee Cake",
     "Fruitcake",
     "Marble",
     "Strawberry Shortcake",
     "Pineapple Upside-Down",
     "Boston Cream Pie",
     "Tiramisu",
     "Sponge Cake",
     "Lava Cake",
     "Opera Cake"
    ],
    "fakes": [
     "Wrexham Crumb Cake",
     "Velvet Hollow Torte"
    ],
    "facts": {
     "Smith Island Cake": "Smith Island Cake is Maryland's official state dessert, stacked 8 to 15 thin layers high.",
     "Battenberg": "Battenberg cake has a pink-and-yellow checkerboard inside, wrapped in marzipan."
    }
   },
   {
    "p": "Name a type of pie",
    "deep": [
     "Shoofly Pie",
     "Chess Pie",
     "Sugar Cream Pie",
     "Grasshopper Pie",
     "Vinegar Pie",
     "Stargazy Pie"
    ],
    "known": [
     "Apple",
     "Pumpkin",
     "Pecan",
     "Cherry",
     "Blueberry",
     "Key Lime",
     "Lemon Meringue",
     "Banana Cream",
     "Coconut Cream",
     "Sweet Potato",
     "Chocolate Cream",
     "Strawberry Rhubarb",
     "Peach",
     "Blackberry",
     "Mud Pie",
     "Pot Pie",
     "Shepherd's Pie",
     "French Silk",
     "Mince Pie",
     "Boston Cream"
    ],
    "fakes": [
     "Bascombe Custard Pie",
     "Bramblewick Pie"
    ],
    "facts": {
     "Stargazy Pie": "Stargazy pie is a Cornish dish with whole fish heads poking up through the crust, staring at the sky.",
     "Shoofly Pie": "Shoofly pie is a Pennsylvania Dutch molasses pie, supposedly named for the flies you had to shoo away from it."
    }
   },
   {
    "p": "Name a type of dumpling",
    "deep": [
     "Pierogi",
     "Momo",
     "Manti",
     "Khinkali",
     "Pelmeni",
     "Har Gow",
     "Mandu"
    ],
    "known": [
     "Potsticker",
     "Gyoza",
     "Wonton",
     "Dim Sum",
     "Ravioli",
     "Xiao Long Bao",
     "Soup Dumpling",
     "Bao",
     "Empanada",
     "Samosa",
     "Chicken and Dumplings",
     "Gnocchi",
     "Tortellini",
     "Siu Mai",
     "Shumai",
     "Matzo Ball",
     "Jiaozi",
     "Knish"
    ],
    "fakes": [
     "Volkhov Rolls",
     "Tsimbari"
    ],
    "facts": {
     "Khinkali": "Khinkali are Georgian dumplings you hold by the twisted top knot, which you're not supposed to eat.",
     "Manti": "Manti are tiny Turkish dumplings. Tradition says a good cook fits 40 in one spoon."
    }
   },
   {
    "p": "Name a hot sauce brand",
    "deep": [
     "Valentina",
     "Crystal",
     "Louisiana Gold",
     "Marie Sharp's",
     "Tapatío",
     "Yellowbird"
    ],
    "known": [
     "Tabasco",
     "Frank's RedHot",
     "Sriracha",
     "Cholula",
     "Huy Fong",
     "Texas Pete",
     "Louisiana",
     "Secret Aardvark",
     "Truff",
     "El Yucateco",
     "Melinda's",
     "Da Bomb",
     "Hot Ones",
     "Last Dab",
     "Taco Bell Fire"
    ],
    "fakes": [
     "Copperhead Reserve",
     "Señor Ruiz"
    ],
    "facts": {
     "Marie Sharp's": "Marie Sharp's hot sauce comes from Belize and is made with habaneros and carrots."
    }
   },
   {
    "p": "Name a type of sushi or sashimi fish",
    "deep": [
     "Kanpachi",
     "Kohada",
     "Aji",
     "Shima Aji",
     "Nodoguro",
     "Saba"
    ],
    "known": [
     "Salmon",
     "Tuna",
     "Yellowtail",
     "Hamachi",
     "Eel",
     "Unagi",
     "Shrimp",
     "Ebi",
     "Octopus",
     "Tako",
     "Squid",
     "Ika",
     "Mackerel",
     "Albacore",
     "Toro",
     "Fatty Tuna",
     "Maguro",
     "Sea Urchin",
     "Uni",
     "Scallop",
     "Salmon Roe",
     "Ikura",
     "Snapper",
     "Tai",
     "Halibut",
     "Flounder"
    ],
    "fakes": [
     "Kurotobi",
     "Hanegaki"
    ],
    "facts": {
     "Kohada": "Kohada is gizzard shad, and many sushi chefs say it's the true test of their skill."
    }
   },
   {
    "p": "Name a type of sausage",
    "deep": [
     "Boudin",
     "Andouille",
     "Morcilla",
     "Weisswurst",
     "Cumberland",
     "Loukaniko",
     "Sujuk"
    ],
    "known": [
     "Bratwurst",
     "Italian Sausage",
     "Chorizo",
     "Kielbasa",
     "Hot Dog",
     "Pepperoni",
     "Salami",
     "Breakfast Sausage",
     "Polish Sausage",
     "Bologna",
     "Summer Sausage",
     "Linguica",
     "Blood Sausage",
     "Knackwurst",
     "Frankfurter",
     "Vienna Sausage",
     "Lil Smokies",
     "Bangers"
    ],
    "fakes": [
     "Holstwurst",
     "Marrakech Link"
    ],
    "facts": {
     "Weisswurst": "Bavarian tradition says Weisswurst should be eaten before the noon church bells ring."
    }
   },
   {
    "p": "Name a type of noodle",
    "deep": [
     "Biang Biang",
     "Hand-Pulled Lamian",
     "Soba",
     "Bucatini",
     "Sōmen",
     "Kalguksu",
     "Glass Noodles"
    ],
    "known": [
     "Ramen",
     "Udon",
     "Rice Noodles",
     "Spaghetti",
     "Egg Noodles",
     "Lo Mein",
     "Chow Mein",
     "Pad Thai",
     "Pho",
     "Vermicelli",
     "Instant Noodles",
     "Cup Noodles",
     "Linguine",
     "Fettuccine",
     "Lasagna",
     "Macaroni",
     "Penne"
    ],
    "fakes": [
     "Tsukuro Noodles",
     "Ridge Lo"
    ],
    "facts": {
     "Biang Biang": "The Chinese character for 'biang' in biang biang noodles takes around 58 strokes to write, one of the most complex characters in use."
    }
   },
   {
    "p": "Name a type of salad",
    "deep": [
     "Waldorf",
     "Ambrosia",
     "Watergate Salad",
     "Panzanella",
     "Fattoush",
     "Salade Niçoise",
     "Snickers Salad"
    ],
    "known": [
     "Caesar",
     "Garden",
     "Greek",
     "Cobb",
     "Chef",
     "Wedge",
     "Potato",
     "Pasta",
     "Fruit",
     "Chicken",
     "Egg",
     "Tuna",
     "Caprese",
     "Coleslaw",
     "Taco",
     "Spinach",
     "Macaroni",
     "House",
     "Kale",
     "Chopped"
    ],
    "fakes": [
     "Halverson Salad",
     "Harbor Bay Salad"
    ],
    "facts": {
     "Snickers Salad": "Snickers salad is a real Midwest potluck dish: chopped Snickers bars and apples in whipped topping.",
     "Watergate Salad": "Watergate salad is pistachio pudding, pineapple and marshmallows, and nobody is sure how it got its name."
    }
   },
   {
    "p": "Name a donut or doughnut style",
    "deep": [
     "Paczki",
     "Malasada",
     "Cronut",
     "Fasnacht",
     "Sufganiyah",
     "Beignet",
     "Crueller"
    ],
    "known": [
     "Glazed",
     "Chocolate Frosted",
     "Boston Cream",
     "Jelly",
     "Powdered",
     "Sprinkle",
     "Old Fashioned",
     "Maple Bar",
     "Bear Claw",
     "Apple Fritter",
     "Cake Donut",
     "Long John",
     "Donut Holes",
     "Munchkins",
     "Cinnamon Sugar",
     "Bavarian Cream",
     "Coconut",
     "Honey Dip"
    ],
    "fakes": [
     "Brandel Twist",
     "Kolbrook Ring"
    ],
    "facts": {
     "Paczki": "Pączki are Polish doughnuts, and lines wrap around bakeries on Pączki Day, the Tuesday before Lent."
    }
   },
   {
    "p": "Name a sandwich cookie or snack cake",
    "deep": [
     "Zebra Cakes",
     "Swiss Rolls",
     "Star Crunch",
     "Choco Pie",
     "Moon Pie",
     "Tastykake Kandy Kakes"
    ],
    "known": [
     "Oreo",
     "Twinkie",
     "Ho Hos",
     "Ding Dongs",
     "Ding Dong",
     "Little Debbie",
     "Oatmeal Creme Pie",
     "Cosmic Brownies",
     "Honey Bun",
     "Cupcakes",
     "Hostess Cupcakes",
     "Suzy Q",
     "Zingers",
     "Nutty Buddy",
     "Fudge Rounds",
     "Nutter Butter",
     "Pop-Tarts",
     "Snowball",
     "Christmas Tree Cakes"
    ],
    "fakes": [
     "Choco Hammocks",
     "Marble Bumpers"
    ],
    "facts": {
     "Moon Pie": "In Mobile, Alabama, people throw MoonPies from Mardi Gras floats, and the city drops a giant lit-up one on New Year's Eve."
    }
   },
   {
    "p": "Name a type of jerky or dried meat",
    "deep": [
     "Biltong",
     "Pemmican",
     "Bresaola",
     "Bakkwa",
     "Charqui",
     "Cecina"
    ],
    "known": [
     "Beef Jerky",
     "Turkey Jerky",
     "Slim Jim",
     "Teriyaki Jerky",
     "Pork Jerky",
     "Jack Link's",
     "Venison Jerky",
     "Elk Jerky",
     "Salmon Jerky",
     "Bacon Jerky",
     "Prosciutto",
     "Pepperoni",
     "Meat Stick"
    ],
    "fakes": [
     "Kostrel",
     "Drover's Strip"
    ],
    "facts": {
     "Charqui": "The word 'jerky' comes from charqui, a Quechua word for dried meat used by the Inca."
    }
   },
   {
    "p": "Name a pickled food",
    "deep": [
     "Kimchi",
     "Giardiniera",
     "Chowchow",
     "Pickled Herring",
     "Achar",
     "Tsukemono",
     "Curtido"
    ],
    "known": [
     "Pickles",
     "Dill Pickles",
     "Sauerkraut",
     "Pickled Onions",
     "Pickled Eggs",
     "Jalapenos",
     "Olives",
     "Capers",
     "Pickled Beets",
     "Relish",
     "Bread and Butter Pickles",
     "Pickled Ginger",
     "Pepperoncini",
     "Gherkins",
     "Cornichons"
    ],
    "fakes": [
     "Glendower Relish",
     "Marrowmint Pickles"
    ],
    "facts": {
     "Curtido": "Curtido is a tangy Salvadoran cabbage slaw that's always served on top of pupusas."
    }
   },
   {
    "p": "Name a type of rice dish",
    "deep": [
     "Jollof",
     "Biryani",
     "Arancini",
     "Bibimbap",
     "Jambalaya",
     "Hoppin' John",
     "Pilaf"
    ],
    "known": [
     "Fried Rice",
     "Risotto",
     "Paella",
     "Rice and Beans",
     "Spanish Rice",
     "Rice Pudding",
     "Sushi",
     "Burrito Bowl",
     "Chicken and Rice",
     "Rice Krispie Treats",
     "Congee",
     "Dirty Rice",
     "Gumbo",
     "Onigiri",
     "Mexican Rice",
     "Stuffed Peppers"
    ],
    "fakes": [
     "Tavoli Rice",
     "Marrakesh Mound"
    ],
    "facts": {
     "Jollof": "West African countries, especially Nigeria and Ghana, have a long-running friendly rivalry over who makes the best jollof rice."
    }
   },
   {
    "p": "Name a breakfast pastry",
    "deep": [
     "Kolache",
     "Kouign-Amann",
     "Cruffin",
     "Pain aux Raisins",
     "Morning Bun",
     "Rugelach"
    ],
    "known": [
     "Croissant",
     "Danish",
     "Muffin",
     "Scone",
     "Cinnamon Roll",
     "Bear Claw",
     "Pain au Chocolat",
     "Chocolate Croissant",
     "Turnover",
     "Coffee Cake",
     "Strudel",
     "Toaster Strudel",
     "Pop-Tart",
     "Sticky Bun",
     "Biscuit",
     "Bagel",
     "Donut",
     "Honey Bun"
    ],
    "fakes": [
     "Bramblecroft Roll",
     "Pain Marseille"
    ],
    "facts": {
     "Kolache": "Kolaches came to Texas with Czech immigrants, and Texas towns still hold kolache festivals."
    }
   },
   {
    "p": "Name a type of sandwich bread roll",
    "deep": [
     "Bolillo",
     "Telera",
     "Kaiser Roll",
     "Bap",
     "Bánh Mì Baguette",
     "Pistolet"
    ],
    "known": [
     "Hoagie Roll",
     "Sub Roll",
     "Hamburger Bun",
     "Hot Dog Bun",
     "Brioche Bun",
     "Pretzel Bun",
     "Ciabatta",
     "Croissant",
     "Sourdough",
     "Dinner Roll",
     "Hawaiian Roll",
     "Potato Roll",
     "Sesame Bun",
     "Slider Bun",
     "Bagel",
     "English Muffin",
     "Pita"
    ],
    "fakes": [
     "Halcomb Roll",
     "Torneo"
    ],
    "facts": {
     "Telera": "Teleras are the flat, three-section rolls used for Mexican tortas."
    }
   },
   {
    "p": "Name a type of cheese dish",
    "deep": [
     "Raclette",
     "Aligot",
     "Khachapuri",
     "Saganaki",
     "Welsh Rarebit",
     "Halloumi Fries"
    ],
    "known": [
     "Mac and Cheese",
     "Grilled Cheese",
     "Fondue",
     "Quesadilla",
     "Nachos",
     "Cheese Fries",
     "Mozzarella Sticks",
     "Cheese Pizza",
     "Queso",
     "Cheese Curds",
     "Cheesecake",
     "Poutine",
     "Cheese Plate",
     "Charcuterie",
     "Cheese Ball",
     "Broccoli Cheddar Soup",
     "Lasagna"
    ],
    "fakes": [
     "Velbrook Melt",
     "Gruyère Tumble"
    ],
    "facts": {
     "Saganaki": "Saganaki is fried Greek cheese, and in some restaurants it's set on fire at the table while everyone yells 'Opa!'"
    }
   },
   {
    "p": "Name a soda flavor",
    "deep": [
     "Sarsaparilla",
     "Birch Beer",
     "Cream Soda",
     "Tamarind",
     "Guava",
     "Cel-Ray"
    ],
    "known": [
     "Orange",
     "Grape",
     "Cherry",
     "Lemon Lime",
     "Root Beer",
     "Strawberry",
     "Pineapple",
     "Black Cherry",
     "Ginger Ale",
     "Fruit Punch",
     "Watermelon",
     "Peach",
     "Mango",
     "Blue Raspberry",
     "Lime",
     "Cola",
     "Vanilla"
    ],
    "fakes": [
     "Moonberry",
     "Starfruit Fizz"
    ],
    "facts": {
     "Cel-Ray": "Dr. Brown's Cel-Ray is a celery-flavored soda that's been sold since the 1800s."
    }
   },
   {
    "p": "Name an energy drink or sports drink",
    "deep": [
     "Bang",
     "Reign",
     "C4",
     "Prime",
     "Celsius",
     "Ghost",
     "Alani Nu"
    ],
    "known": [
     "Red Bull",
     "Monster",
     "Rockstar",
     "Gatorade",
     "Powerade",
     "5-hour Energy",
     "NOS",
     "Full Throttle",
     "Body Armor",
     "BodyArmor",
     "Vitamin Water",
     "Liquid IV",
     "Propel",
     "G Fuel",
     "Mountain Dew Kickstart",
     "Amp",
     "Starbucks Doubleshot"
    ],
    "fakes": [
     "Voltage Prime",
     "Raptor Rush"
    ],
    "facts": {
     "Celsius": "Celsius started way back in 2004, long before it took over gas station coolers."
    }
   },
   {
    "p": "Name a gum or mint brand",
    "deep": [
     "Bazooka",
     "Black Jack",
     "Clove Gum",
     "Teaberry",
     "Big Red",
     "Fruit Stripe"
    ],
    "known": [
     "Trident",
     "Orbit",
     "Extra",
     "Doublemint",
     "Juicy Fruit",
     "Wrigley's",
     "Hubba Bubba",
     "Bubble Yum",
     "Big League Chew",
     "5 Gum",
     "Ice Breakers",
     "Altoids",
     "Tic Tac",
     "Mentos",
     "Eclipse",
     "Dentyne",
     "Stride",
     "Bubblicious",
     "Life Savers"
    ],
    "fakes": [
     "Chew Royale",
     "Frostbite Mint"
    ],
    "facts": {
     "Black Jack": "Black Jack gum, first sold in 1871, is licorice-flavored and one of the oldest flavored gums in America."
    }
   },
   {
    "p": "Name a cocktail mixer or bar syrup",
    "deep": [
     "Orgeat",
     "Falernum",
     "Grenadine",
     "Bitters",
     "Shrub",
     "Demerara Syrup"
    ],
    "known": [
     "Simple Syrup",
     "Tonic",
     "Club Soda",
     "Ginger Beer",
     "Sour Mix",
     "Lime Juice",
     "Lemon Juice",
     "Cranberry Juice",
     "Orange Juice",
     "Bloody Mary Mix",
     "Margarita Mix",
     "Coke",
     "Sprite",
     "Ginger Ale",
     "Pineapple Juice",
     "Tomato Juice"
    ],
    "fakes": [
     "Bellweather Syrup",
     "Corvane"
    ],
    "facts": {
     "Orgeat": "Orgeat is an almond syrup, and it's the secret ingredient in a real Mai Tai."
    }
   },
   {
    "p": "Name a type of melon or squash",
    "deep": [
     "Kabocha",
     "Delicata",
     "Canary Melon",
     "Crenshaw",
     "Bitter Melon",
     "Casaba"
    ],
    "known": [
     "Watermelon",
     "Cantaloupe",
     "Honeydew",
     "Pumpkin",
     "Butternut Squash",
     "Acorn Squash",
     "Spaghetti Squash",
     "Zucchini",
     "Yellow Squash",
     "Cucumber",
     "Galia",
     "Muskmelon",
     "Gourd"
    ],
    "fakes": [
     "Brantley Gourd",
     "Marrowmelon"
    ],
    "facts": {
     "Bitter Melon": "Bitter melon is exactly what it sounds like, and it's one of the most bitter vegetables people eat."
    }
   },
   {
    "p": "Name a type of bean or legume",
    "deep": [
     "Adzuki",
     "Lupini",
     "Cranberry Bean",
     "Mung Bean",
     "Fava",
     "Cannellini",
     "Tepary"
    ],
    "known": [
     "Black Bean",
     "Pinto",
     "Kidney",
     "Navy",
     "Garbanzo",
     "Chickpea",
     "Lima",
     "Green Bean",
     "Lentil",
     "Pea",
     "Soybean",
     "Edamame",
     "Great Northern",
     "Black-Eyed Pea",
     "Refried Beans",
     "Baked Beans",
     "Peanut",
     "String Bean"
    ],
    "fakes": [
     "Corvallis Bean",
     "Silverpod"
    ],
    "facts": {
     "Lupini": "Lupini beans are so bitter raw that they have to be soaked in brine for days before you can eat them."
    }
   },
   {
    "p": "Name a type of mushroom",
    "deep": [
     "Lion's Mane",
     "Hen of the Woods",
     "Chanterelle",
     "Morel",
     "Enoki",
     "Chicken of the Woods",
     "Black Trumpet"
    ],
    "known": [
     "Button",
     "White Button",
     "Portobello",
     "Cremini",
     "Shiitake",
     "Oyster",
     "Truffle",
     "Porcini",
     "Maitake",
     "Wood Ear",
     "Baby Bella",
     "Magic Mushroom",
     "Toadstool",
     "Puffball",
     "Death Cap"
    ],
    "fakes": [
     "Moss Bonnet",
     "Callow Cap"
    ],
    "facts": {
     "Chicken of the Woods": "Chicken of the woods is a bright orange mushroom that really does taste a lot like chicken."
    }
   },
   {
    "p": "Name a type of nut butter or spread",
    "deep": [
     "Biscoff",
     "Tahini",
     "Marmite",
     "Vegemite",
     "Dulce de Leche",
     "Kaya",
     "Lemon Curd"
    ],
    "known": [
     "Peanut Butter",
     "Nutella",
     "Almond Butter",
     "Jelly",
     "Jam",
     "Butter",
     "Cream Cheese",
     "Honey",
     "Marshmallow Fluff",
     "Fluff",
     "Cashew Butter",
     "Sunflower Butter",
     "Apple Butter",
     "Hummus",
     "Mayo",
     "Margarine",
     "Cookie Butter"
    ],
    "fakes": [
     "Bramble Curd",
     "Hazelmint"
    ],
    "facts": {
     "Kaya": "Kaya is a coconut and egg jam from Singapore and Malaysia, often eaten on toast with soft-boiled eggs."
    }
   },
   {
    "p": "Name a type of cracker",
    "deep": [
     "Hardtack",
     "Water Crackers",
     "Club Crackers",
     "Matzo",
     "Crispbread",
     "Oyster Crackers"
    ],
    "known": [
     "Ritz",
     "Saltines",
     "Cheez-Its",
     "Goldfish",
     "Triscuit",
     "Wheat Thins",
     "Graham Crackers",
     "Animal Crackers",
     "Townhouse",
     "Club",
     "Pretzels",
     "Rice Cakes",
     "Premium",
     "Cheese Nips",
     "Better Cheddars",
     "Teddy Grahams",
     "Zesta"
    ],
    "fakes": [
     "Hearthstone Thins",
     "Marston Crisps"
    ],
    "facts": {
     "Hardtack": "Hardtack was a cracker so hard that Civil War soldiers nicknamed it 'tooth duller' and 'sheet iron.'"
    }
   },
   {
    "p": "Name a kind of hot dog topping or style",
    "deep": [
     "Chicago Dog",
     "Sonoran Dog",
     "Michigan Coney",
     "Seattle Dog",
     "Half-Smoke",
     "Ripper"
    ],
    "known": [
     "Ketchup",
     "Mustard",
     "Relish",
     "Onions",
     "Sauerkraut",
     "Chili",
     "Cheese",
     "Chili Dog",
     "Corn Dog",
     "Coney",
     "Jalapenos",
     "Bacon",
     "Pickles",
     "Coleslaw",
     "Corn Dogs",
     "Footlong"
    ],
    "fakes": [
     "Denver Drizzle Dog",
     "Portland Dog"
    ],
    "facts": {
     "Seattle Dog": "A Seattle Dog is topped with cream cheese and grilled onions.",
     "Ripper": "A 'ripper' is a New Jersey hot dog deep-fried until the skin bursts open."
    }
   },
   {
    "p": "Name a frozen dessert",
    "deep": [
     "Kulfi",
     "Granita",
     "Spumoni",
     "Paleta",
     "Bingsu",
     "Halo-Halo",
     "Dippin' Dots"
    ],
    "known": [
     "Ice Cream",
     "Popsicle",
     "Gelato",
     "Sorbet",
     "Sherbet",
     "Frozen Yogurt",
     "Froyo",
     "Snow Cone",
     "Shaved Ice",
     "Italian Ice",
     "Ice Cream Sandwich",
     "Drumstick",
     "Fudgsicle",
     "Push Pop",
     "Milkshake",
     "Slushie",
     "Ice Cream Cake",
     "Mochi Ice Cream",
     "Soft Serve"
    ],
    "fakes": [
     "Frost Brûlée",
     "Glacé Tumble"
    ],
    "facts": {
     "Halo-Halo": "Halo-halo means 'mix-mix' in Tagalog, and it piles shaved ice with beans, jelly, fruit, flan and ube ice cream."
    }
   },
   {
    "p": "Name a Thanksgiving side dish",
    "deep": [
     "Succotash",
     "Oyster Dressing",
     "Ambrosia",
     "Creamed Onions",
     "Jell-O Salad",
     "Corn Pudding"
    ],
    "known": [
     "Mashed Potatoes",
     "Stuffing",
     "Dressing",
     "Cranberry Sauce",
     "Green Bean Casserole",
     "Sweet Potatoes",
     "Sweet Potato Casserole",
     "Mac and Cheese",
     "Rolls",
     "Gravy",
     "Corn",
     "Deviled Eggs",
     "Brussels Sprouts",
     "Yams",
     "Candied Yams",
     "Cornbread",
     "Salad",
     "Collard Greens"
    ],
    "fakes": [
     "Harvest Mallow Bake",
     "Pilgrim's Mash"
    ],
    "facts": {
     "Succotash": "Succotash comes from a Narragansett word, and corn-and-bean dishes like it may have been at early harvest feasts."
    }
   },
   {
    "p": "Name a fancy coffee drink",
    "deep": [
     "Cortado",
     "Affogato",
     "Café de Olla",
     "Red Eye",
     "Ristretto",
     "Café Bombón",
     "Flat White"
    ],
    "known": [
     "Latte",
     "Cappuccino",
     "Espresso",
     "Americano",
     "Mocha",
     "Macchiato",
     "Frappuccino",
     "Cold Brew",
     "Iced Coffee",
     "Pumpkin Spice Latte",
     "Caramel Macchiato",
     "Drip Coffee",
     "Black Coffee",
     "Nitro Cold Brew",
     "Chai Latte",
     "Irish Coffee",
     "Dirty Chai"
    ],
    "fakes": [
     "Café Lumière",
     "Brindisi Shot"
    ],
    "facts": {
     "Café Bombón": "A café bombón from Valencia, Spain, layers espresso over sweetened condensed milk."
    }
   },
   {
    "p": "Name a classic diner dish",
    "deep": [
     "Patty Melt",
     "Chicken-Fried Steak",
     "Hot Brown",
     "Loco Moco",
     "Slinger",
     "Garbage Plate"
    ],
    "known": [
     "Burger",
     "Cheeseburger",
     "Pancakes",
     "Waffles",
     "Eggs and Bacon",
     "Club Sandwich",
     "BLT",
     "Grilled Cheese",
     "Meatloaf",
     "Milkshake",
     "French Fries",
     "Hash Browns",
     "Omelet",
     "Reuben",
     "Tuna Melt",
     "Pie",
     "Chili",
     "Biscuits and Gravy",
     "Corned Beef Hash"
    ],
    "fakes": [
     "Monte Royale",
     "Skillet Hash Royale"
    ],
    "facts": {
     "Garbage Plate": "The Garbage Plate from Rochester, New York, piles meat, mac salad, home fries, onions and hot sauce on one plate."
    }
   },
   {
    "p": "Name an ice cream brand",
    "deep": [
     "Graeter's",
     "Tillamook",
     "Blue Bell",
     "Jeni's",
     "Salt & Straw",
     "Halo Top",
     "Van Leeuwen"
    ],
    "known": [
     "Ben & Jerry's",
     "Häagen-Dazs",
     "Breyers",
     "Dreyer's",
     "Edy's",
     "Blue Bunny",
     "Baskin-Robbins",
     "Cold Stone",
     "Dairy Queen",
     "Turkey Hill",
     "Talenti",
     "Magnum",
     "Good Humor",
     "Klondike",
     "Friendly's",
     "Carvel"
    ],
    "fakes": [
     "Northcliff Creamery",
     "Glacier Pantry"
    ],
    "facts": {
     "Graeter's": "Graeter's in Cincinnati still makes ice cream in small French pots, about two gallons at a time."
    }
   },
   {
    "p": "Name a type of tortilla chip or salsa",
    "deep": [
     "Salsa Macha",
     "Pico de Gallo",
     "Salsa Verde",
     "Chamoy",
     "Pipián",
     "Salsa Roja"
    ],
    "known": [
     "Tostitos",
     "Doritos",
     "Mild",
     "Medium",
     "Hot",
     "Chunky",
     "Restaurant Style",
     "Queso",
     "Guacamole",
     "Mango Salsa",
     "Corn Salsa",
     "Black Bean Salsa",
     "Tomatillo",
     "Hint of Lime",
     "Takis",
     "Fritos"
    ],
    "fakes": [
     "Salsa Ventana",
     "Chirimoja"
    ],
    "facts": {
     "Chamoy": "Chamoy is a Mexican sauce made from pickled fruit, chili and lime: salty, sweet, sour and spicy all at once."
    }
   },
   {
    "p": "Name a kind of pretzel or popcorn snack",
    "deep": [
     "Bavarian Pretzel",
     "Cracker Jack",
     "Kettle Corn",
     "Furikake Popcorn",
     "Moose Munch",
     "Garrett Mix"
    ],
    "known": [
     "Butter Popcorn",
     "Caramel Corn",
     "Cheddar Popcorn",
     "Pretzel Rods",
     "Pretzel Twists",
     "Pretzel Bites",
     "Soft Pretzel",
     "Snyder's",
     "Rold Gold",
     "Auntie Anne's",
     "Smartfood",
     "Orville Redenbacher",
     "Act II",
     "Pop Secret",
     "SkinnyPop",
     "Chocolate Pretzels",
     "Pretzel Crisps"
    ],
    "fakes": [
     "Cheswick Creek Crunch",
     "Bavarian Knotlets"
    ],
    "facts": {
     "Garrett Mix": "The Garrett Mix from Chicago mixes cheese popcorn and caramel corn in the same bag."
    }
   },
   {
    "p": "Name a classic candy from another country",
    "deep": [
     "Pocky",
     "Hi-Chew",
     "Kinder Bueno",
     "Haribo Starmix",
     "Mentos",
     "Tim Tam",
     "Pulparindo"
    ],
    "known": [
     "Toblerone",
     "Kinder Egg",
     "Ferrero Rocher",
     "Cadbury",
     "Lindt",
     "Milka",
     "Aero",
     "Smarties",
     "Maltesers",
     "Kit Kat",
     "Haribo",
     "Ritter Sport",
     "Lion Bar",
     "Flake",
     "Dairy Milk",
     "Galaxy"
    ],
    "fakes": [
     "Yumikko",
     "Choco Corliss"
    ],
    "facts": {
     "Tim Tam": "Australians use Tim Tams as a straw for hot drinks. It's called a 'Tim Tam Slam.'"
    }
   },
   {
    "p": "Name a type of cooking oil or fat",
    "deep": [
     "Ghee",
     "Schmaltz",
     "Tallow",
     "Rice Bran Oil",
     "Perilla Oil",
     "Duck Fat"
    ],
    "known": [
     "Olive Oil",
     "Vegetable Oil",
     "Canola Oil",
     "Coconut Oil",
     "Butter",
     "Lard",
     "Avocado Oil",
     "Sesame Oil",
     "Peanut Oil",
     "Sunflower Oil",
     "Corn Oil",
     "Crisco",
     "Shortening",
     "Extra Virgin Olive Oil",
     "Bacon Grease",
     "Margarine",
     "Grapeseed Oil"
    ],
    "fakes": [
     "Kelpseed Oil",
     "Marrowfat"
    ],
    "facts": {
     "Schmaltz": "Schmaltz is rendered chicken fat, a staple of Jewish cooking, and it's where the word 'schmaltzy' comes from."
    }
   },
   {
    "p": "Name a type of tea snack or biscuit",
    "deep": [
     "Digestive",
     "Hobnob",
     "Bourbon",
     "Custard Cream",
     "Jammie Dodger",
     "Rich Tea",
     "Garibaldi"
    ],
    "known": [
     "Shortbread",
     "Scone",
     "Biscotti",
     "Oreo",
     "Graham Cracker",
     "Butter Cookie",
     "Ginger Snap",
     "Fig Newton",
     "Animal Cracker",
     "Vanilla Wafer",
     "Teddy Graham",
     "Lorna Doone"
    ],
    "fakes": [
     "Whitby Crumble",
     "Penrose Biscuit"
    ],
    "facts": {
     "Garibaldi": "Garibaldi biscuits are packed with currants, and British kids nicknamed them 'squashed fly biscuits.'"
    }
   },
   {
    "p": "Name a type of potato chip flavor",
    "deep": [
     "Ketchup",
     "Dill Pickle",
     "Old Bay",
     "Prawn Cocktail",
     "Pickled Onion",
     "All Dressed"
    ],
    "known": [
     "Original",
     "Salted",
     "Sour Cream and Onion",
     "Barbecue",
     "BBQ",
     "Salt and Vinegar",
     "Cheddar",
     "Jalapeno",
     "Honey BBQ",
     "Flamin' Hot",
     "Kettle Cooked",
     "Ranch",
     "Cheddar and Sour Cream",
     "Sea Salt",
     "Lime",
     "Chili"
    ],
    "fakes": [
     "Maple Smokehouse Fizz",
     "Toasted Marshmallow"
    ],
    "facts": {
     "All Dressed": "All Dressed chips, a Canadian favorite, mix ketchup, barbecue, salt and vinegar, and sour cream and onion in one."
    }
   },
   {
    "p": "Name a type of pancake from around the world",
    "deep": [
     "Okonomiyaki",
     "Dosa",
     "Injera",
     "Blini",
     "Pajeon",
     "Æbleskiver",
     "Poffertjes"
    ],
    "known": [
     "Buttermilk Pancakes",
     "Crepe",
     "Crêpe",
     "Dutch Baby",
     "Potato Pancake",
     "Latke",
     "Flapjack",
     "Hotcake",
     "Johnnycake",
     "Blueberry Pancakes",
     "Chocolate Chip Pancakes",
     "Silver Dollar",
     "Pannekoek",
     "Scallion Pancake",
     "Hoecake"
    ],
    "fakes": [
     "Tavalke",
     "Brindisi Cake"
    ],
    "facts": {
     "Æbleskiver": "Danish æbleskiver are round pancake balls cooked in a special pan with half-sphere holes."
    }
   },
   {
    "p": "Name a type of grape or wine grape",
    "deep": [
     "Nebbiolo",
     "Grüner Veltliner",
     "Tempranillo",
     "Gewürztraminer",
     "Zinfandel",
     "Carménère",
     "Concord"
    ],
    "known": [
     "Red Grape",
     "Green Grape",
     "Cotton Candy Grape",
     "Seedless",
     "Cabernet",
     "Merlot",
     "Pinot Noir",
     "Chardonnay",
     "Sauvignon Blanc",
     "Riesling",
     "Muscat",
     "Moon Drop",
     "Thompson Seedless",
     "Champagne Grape"
    ],
    "fakes": [
     "Velarosso",
     "Dalby Blanc"
    ],
    "facts": {
     "Carménère": "Carménère was thought extinct after a vine disease in the 1800s, then rediscovered in Chile in 1994, mislabeled as Merlot."
    }
   },
   {
    "p": "Name a regional pizza style",
    "deep": [
     "Detroit-Style",
     "Grandma Pie",
     "Tomato Pie",
     "Bar Pizza",
     "Quad City",
     "St. Louis-Style",
     "Old Forge"
    ],
    "known": [
     "New York",
     "Chicago Deep Dish",
     "Deep Dish",
     "Neapolitan",
     "Thin Crust",
     "Sicilian",
     "Stuffed Crust",
     "Pan Pizza",
     "California",
     "New Haven",
     "Roman",
     "Flatbread",
     "Hawaiian",
     "Margherita",
     "Brick Oven",
     "Wood-Fired"
    ],
    "fakes": [
     "Denver Fold",
     "Boston Slab"
    ],
    "facts": {
     "St. Louis-Style": "St. Louis-style pizza uses Provel, a processed cheese invented for it, and gets cut into squares."
    }
   },
   {
    "p": "Name a type of sandwich cookie or wafer brand",
    "deep": [
     "Hydrox",
     "Vienna Fingers",
     "Pirouline",
     "Loacker",
     "Lotus Biscoff",
     "Grandma's Cookies",
     "Keebler Fudge Stripes"
    ],
    "known": [
     "Oreo",
     "Chips Ahoy",
     "Nutter Butter",
     "Nilla Wafers",
     "Fig Newtons",
     "Pepperidge Farm",
     "Milano",
     "Famous Amos",
     "Keebler",
     "Lorna Doone",
     "Teddy Grahams",
     "Girl Scout Cookies",
     "Thin Mints",
     "Samoas",
     "Tagalongs",
     "Mother's Circus Animals"
    ],
    "fakes": [
     "Hollins Creme Wafers",
     "Darrow Crowns"
    ],
    "facts": {
     "Hydrox": "Hydrox came out in 1908, four years before Oreo, though many people assume it's the knockoff."
    }
   },
   {
    "p": "Name a type of pepper sauce or condiment",
    "deep": [
     "Harissa",
     "Gochujang",
     "Sambal Oelek",
     "Chimichurri",
     "Zhug",
     "Toum",
     "Ajvar"
    ],
    "known": [
     "Ketchup",
     "Mustard",
     "Mayo",
     "Mayonnaise",
     "Ranch",
     "BBQ Sauce",
     "Hot Sauce",
     "Sriracha",
     "Soy Sauce",
     "Salsa",
     "Relish",
     "Tartar Sauce",
     "Honey Mustard",
     "Buffalo Sauce",
     "Teriyaki",
     "Pesto",
     "Tzatziki",
     "Hummus",
     "Chili Crisp",
     "Aioli",
     "Worcestershire"
    ],
    "fakes": [
     "Morrocash",
     "Pimenta Dorada"
    ],
    "facts": {
     "Toum": "Toum is a fluffy Lebanese garlic sauce, basically garlic whipped into an airy cream."
    }
   }
  ]
 },
 {
  "id": "nature",
  "name": "Animals & Nature",
  "desc": "Creatures, plants, rocks and the night sky",
  "prompts": [
   {
    "p": "Name a dog breed",
    "deep": [
     "Xoloitzcuintli",
     "Lagotto Romagnolo",
     "Azawakh",
     "Mudi",
     "Bergamasco",
     "Kooikerhondje"
    ],
    "fakes": [
     "Vasilian Hound",
     "Treviso Terrier"
    ],
    "known": [
     "Labrador",
     "Lab",
     "Golden Retriever",
     "Poodle",
     "Beagle",
     "Bulldog",
     "Pug",
     "Husky",
     "Chihuahua",
     "Dachshund",
     "German Shepherd",
     "Corgi",
     "Rottweiler",
     "Boxer",
     "Shih Tzu",
     "Great Dane",
     "Pomeranian",
     "Doberman",
     "Border Collie",
     "Australian Shepherd",
     "Pit Bull",
     "Yorkie",
     "Maltese",
     "Dalmatian",
     "Greyhound"
    ],
    "facts": {
     "Xoloitzcuintli": "The Xoloitzcuintli is a hairless dog from Mexico that's thousands of years old, and the dog in Pixar's Coco is one.",
     "Azawakh": "The Azawakh is a super skinny sighthound from the Sahara, bred to chase gazelles."
    }
   },
   {
    "p": "Name a deep-sea creature",
    "deep": [
     "Sea Pig",
     "Yeti Crab",
     "Barreleye",
     "Vampire Squid",
     "Gulper Eel",
     "Frilled Shark",
     "Dumbo Octopus"
    ],
    "fakes": [
     "Gloomfin Lobsterfish",
     "Glass Walrus"
    ],
    "known": [
     "Shark",
     "Whale",
     "Octopus",
     "Squid",
     "Giant Squid",
     "Jellyfish",
     "Anglerfish",
     "Blobfish",
     "Krill",
     "Lanternfish",
     "Viperfish",
     "Eel",
     "Crab",
     "Shrimp",
     "Starfish"
    ],
    "facts": {
     "Barreleye": "The barreleye fish has a see-through head, so you can see its eyes inside.",
     "Vampire Squid": "The vampire squid can turn itself inside out to hide behind its spiky webbing."
    }
   },
   {
    "p": "Name a type of cloud",
    "deep": [
     "Mammatus",
     "Lenticular",
     "Asperitas",
     "Noctilucent",
     "Pileus",
     "Kelvin-Helmholtz"
    ],
    "fakes": [
     "Cirrocrescent",
     "Altolumen"
    ],
    "known": [
     "Cumulus",
     "Cirrus",
     "Stratus",
     "Nimbus",
     "Cumulonimbus",
     "Cirrostratus",
     "Altostratus",
     "Altocumulus",
     "Stratocumulus",
     "Nimbostratus",
     "Cirrocumulus",
     "Rain Cloud",
     "Storm Cloud",
     "Fog",
     "Funnel Cloud",
     "Shelf Cloud"
    ],
    "facts": {
     "Asperitas": "Asperitas clouds look like a rough ocean seen from underneath. They were officially recognized in 2017.",
     "Mammatus": "Mammatus clouds hang down in round pouches, like bubble wrap in the sky."
    }
   },
   {
    "p": "Name a dinosaur",
    "deep": [
     "Therizinosaurus",
     "Pachycephalosaurus",
     "Micropachycephalosaurus",
     "Mamenchisaurus",
     "Carnotaurus",
     "Amargasaurus",
     "Nigersaurus"
    ],
    "fakes": [
     "Spinacornus",
     "Draconyxia"
    ],
    "known": [
     "T. rex",
     "T rex",
     "Tyrannosaurus Rex",
     "Tyrannosaurus",
     "Triceratops",
     "Velociraptor",
     "Raptor",
     "Stegosaurus",
     "Brachiosaurus",
     "Brontosaurus",
     "Spinosaurus",
     "Pterodactyl",
     "Ankylosaurus",
     "Diplodocus",
     "Allosaurus",
     "Apatosaurus",
     "Parasaurolophus",
     "Iguanodon",
     "Dilophosaurus",
     "Indominus Rex"
    ],
    "facts": {
     "Therizinosaurus": "Therizinosaurus had claws about three feet long, but it probably ate plants.",
     "Micropachycephalosaurus": "Micropachycephalosaurus is one of the longest dinosaur names, for a dinosaur about the size of a cat."
    }
   },
   {
    "p": "Name an extinct animal",
    "deep": [
     "Quagga",
     "Aurochs",
     "Moa",
     "Great Auk",
     "Steller's Sea Cow",
     "Glyptodon",
     "Haast's Eagle"
    ],
    "fakes": [
     "Woolly Tapir",
     "Siberian Glacier Hare"
    ],
    "known": [
     "Dodo",
     "Woolly Mammoth",
     "Mammoth",
     "Saber-Tooth Tiger",
     "Sabertooth",
     "Dinosaur",
     "T rex",
     "Passenger Pigeon",
     "Tasmanian Tiger",
     "Thylacine",
     "Mastodon",
     "Megalodon",
     "Irish Elk"
    ],
    "facts": {
     "Steller's Sea Cow": "Steller's sea cow was a giant relative of the manatee, wiped out about 27 years after Europeans found it.",
     "Haast's Eagle": "Haast's eagle, from New Zealand, was big enough to hunt moa birds that stood over ten feet tall."
    }
   },
   {
    "p": "Name a moon in our solar system",
    "deep": [
     "Miranda",
     "Iapetus",
     "Hyperion",
     "Mimas",
     "Oberon",
     "Despina",
     "Thebe"
    ],
    "fakes": [
     "Corvina",
     "Seraphis"
    ],
    "known": [
     "The Moon",
     "Moon",
     "Luna",
     "Europa",
     "Titan",
     "Io",
     "Ganymede",
     "Callisto",
     "Phobos",
     "Deimos",
     "Triton",
     "Enceladus",
     "Charon"
    ],
    "facts": {
     "Mimas": "Saturn's moon Mimas has one giant crater that makes it look like the Death Star.",
     "Hyperion": "Saturn's moon Hyperion looks like a giant sponge and tumbles chaotically as it orbits."
    }
   },
   {
    "p": "Name a type of shark",
    "deep": [
     "Wobbegong",
     "Goblin Shark",
     "Cookiecutter Shark",
     "Megamouth",
     "Angel Shark",
     "Sleeper Shark",
     "Epaulette Shark"
    ],
    "fakes": [
     "Ribbon Shark",
     "Pewter Shark"
    ],
    "known": [
     "Great White",
     "Hammerhead",
     "Tiger Shark",
     "Bull Shark",
     "Whale Shark",
     "Mako",
     "Nurse Shark",
     "Blue Shark",
     "Basking Shark",
     "Lemon Shark",
     "Megalodon",
     "Greenland Shark",
     "Blacktip",
     "Reef Shark",
     "Thresher",
     "Frilled Shark",
     "Sand Tiger"
    ],
    "facts": {
     "Cookiecutter Shark": "Cookiecutter sharks bite perfectly round chunks out of whales, and once even out of submarines."
    }
   },
   {
    "p": "Name a bird",
    "deep": [
     "Shoebill",
     "Potoo",
     "Hoatzin",
     "Kakapo",
     "Tawny Frogmouth",
     "Secretary Bird",
     "Bushtit"
    ],
    "fakes": [
     "Spoonwhistle",
     "Crested Mumblewing"
    ],
    "known": [
     "Robin",
     "Blue Jay",
     "Cardinal",
     "Eagle",
     "Bald Eagle",
     "Hawk",
     "Owl",
     "Crow",
     "Raven",
     "Pigeon",
     "Dove",
     "Sparrow",
     "Hummingbird",
     "Flamingo",
     "Penguin",
     "Ostrich",
     "Emu",
     "Parrot",
     "Toucan",
     "Peacock",
     "Pelican",
     "Seagull",
     "Duck",
     "Goose",
     "Swan",
     "Turkey",
     "Chicken",
     "Woodpecker",
     "Falcon",
     "Peregrine Falcon",
     "Vulture",
     "Heron",
     "Crane",
     "Stork",
     "Kiwi",
     "Puffin",
     "Cockatoo",
     "Finch",
     "Canary",
     "Bluebird",
     "Oriole",
     "Magpie",
     "Kingfisher",
     "Roadrunner",
     "Albatross",
     "Blue-Footed Booby",
     "Macaw",
     "Cassowary",
     "Condor",
     "Quail",
     "Pheasant",
     "Starling",
     "Wren",
     "Mockingbird",
     "Chickadee"
    ],
    "facts": {
     "Shoebill": "The shoebill stork looks like a dinosaur and claps its huge bill to communicate.",
     "Hoatzin": "Baby hoatzins have claws on their wings, which they use to climb trees."
    }
   },
   {
    "p": "Name a type of tree",
    "deep": [
     "Dragon Blood Tree",
     "Monkey Puzzle",
     "Osage Orange",
     "Bristlecone Pine",
     "Rainbow Eucalyptus",
     "Ginkgo"
    ],
    "fakes": [
     "Whistling Larch",
     "Candle Oak"
    ],
    "known": [
     "Oak",
     "Maple",
     "Pine",
     "Birch",
     "Willow",
     "Palm",
     "Cedar",
     "Spruce",
     "Fir",
     "Redwood",
     "Sequoia",
     "Aspen",
     "Elm",
     "Ash",
     "Cherry",
     "Apple",
     "Cottonwood",
     "Dogwood",
     "Magnolia",
     "Cypress",
     "Sycamore",
     "Walnut",
     "Hickory",
     "Poplar",
     "Beech",
     "Juniper",
     "Larch",
     "Tamarack",
     "Eucalyptus",
     "Banyan",
     "Baobab",
     "Bamboo",
     "Christmas Tree",
     "Olive",
     "Joshua Tree",
     "Weeping Willow",
     "Douglas Fir",
     "Ponderosa Pine",
     "Chestnut",
     "Mahogany",
     "Teak"
    ],
    "facts": {
     "Bristlecone Pine": "Some bristlecone pines are nearly 5,000 years old, among the oldest living things on Earth.",
     "Rainbow Eucalyptus": "Rainbow eucalyptus bark peels in strips that show green, orange, purple and red underneath."
    }
   },
   {
    "p": "Name a flower",
    "deep": [
     "Hellebore",
     "Protea",
     "Ranunculus",
     "Fritillaria",
     "Gaillardia",
     "Scabiosa"
    ],
    "fakes": [
     "Velorine",
     "Marrowbell"
    ],
    "known": [
     "Rose",
     "Tulip",
     "Daisy",
     "Sunflower",
     "Lily",
     "Orchid",
     "Daffodil",
     "Carnation",
     "Lavender",
     "Peony",
     "Marigold",
     "Violet",
     "Dandelion",
     "Poppy",
     "Hibiscus",
     "Lotus",
     "Iris",
     "Chrysanthemum",
     "Hydrangea",
     "Jasmine",
     "Magnolia",
     "Gardenia",
     "Petunia",
     "Zinnia",
     "Pansy",
     "Begonia",
     "Azalea",
     "Lilac",
     "Dahlia",
     "Geranium",
     "Bluebell",
     "Snapdragon",
     "Cherry Blossom",
     "Buttercup",
     "Forget-Me-Not",
     "Foxglove",
     "Columbine",
     "Bird of Paradise",
     "Morning Glory",
     "Lily of the Valley",
     "Daylily",
     "Cosmos",
     "Aster",
     "Gladiolus",
     "Camellia",
     "Plumeria",
     "Black-Eyed Susan",
     "Wisteria",
     "Syringa"
    ],
    "facts": {
     "Protea": "The king protea's flower can be as big as a dinner plate, and it's South Africa's national flower."
    }
   },
   {
    "p": "Name a horse breed",
    "deep": [
     "Akhal-Teke",
     "Falabella",
     "Haflinger",
     "Marwari",
     "Norwegian Fjord",
     "Lipizzaner"
    ],
    "fakes": [
     "Danubian Courser",
     "Ostrava Draft"
    ],
    "known": [
     "Arabian",
     "Mustang",
     "Thoroughbred",
     "Quarter Horse",
     "Clydesdale",
     "Appaloosa",
     "Paint",
     "Pinto",
     "Palomino",
     "Shetland Pony",
     "Pony",
     "Morgan",
     "Tennessee Walker",
     "Friesian",
     "Percheron",
     "Shire",
     "Belgian",
     "Andalusian",
     "Mule",
     "Donkey",
     "Zebra",
     "Miniature Horse",
     "Standardbred",
     "Saddlebred",
     "Welsh Pony",
     "Icelandic Horse",
     "Gypsy Vanner",
     "Draft Horse",
     "Lusitano",
     "Hanoverian",
     "Warmblood"
    ],
    "facts": {
     "Falabella": "Falabella horses are tiny, some only about 30 inches tall, but they're horses, not ponies.",
     "Akhal-Teke": "Akhal-Teke horses have a natural metallic shine to their coats, like gold."
    }
   },
   {
    "p": "Name a cat breed",
    "deep": [
     "Sokoke",
     "LaPerm",
     "Kurilian Bobtail",
     "Singapura",
     "Turkish Van",
     "Korat",
     "Chartreux"
    ],
    "fakes": [
     "Andean Shorthair",
     "Baltic Curl"
    ],
    "known": [
     "Persian",
     "Siamese",
     "Maine Coon",
     "Ragdoll",
     "Bengal",
     "Sphynx",
     "British Shorthair",
     "Scottish Fold",
     "Abyssinian",
     "Russian Blue",
     "Burmese",
     "Birman",
     "Tabby",
     "Calico",
     "Tuxedo",
     "Orange Cat",
     "American Shorthair",
     "Himalayan",
     "Savannah",
     "Norwegian Forest Cat",
     "Devon Rex",
     "Cornish Rex",
     "Munchkin",
     "Exotic Shorthair",
     "Siberian",
     "Manx",
     "Bombay",
     "Ocicat",
     "Tonkinese",
     "Turkish Angora",
     "Egyptian Mau",
     "Ragamuffin",
     "Domestic Shorthair",
     "Tortoiseshell"
    ],
    "facts": {
     "LaPerm": "LaPerm cats have naturally curly fur, like a perm."
    }
   },
   {
    "p": "Name an animal with a weird name",
    "deep": [
     "Sarcastic Fringehead",
     "Pink Fairy Armadillo",
     "Spiny Lumpsucker",
     "Pleasing Fungus Beetle",
     "Wunderpus",
     "Gerenuk",
     "Aye-aye"
    ],
    "fakes": [
     "Grumpy Pillowfish",
     "Snorkel-Nosed Mole"
    ],
    "known": [
     "Axolotl",
     "Blobfish",
     "Platypus",
     "Narwhal",
     "Quokka",
     "Capybara",
     "Okapi",
     "Dik-dik",
     "Tapir",
     "Pangolin",
     "Wombat",
     "Numbat",
     "Kinkajou",
     "Sloth",
     "Naked Mole Rat",
     "Star-Nosed Mole",
     "Blue-Footed Booby",
     "Tufted Puffin",
     "Fossa",
     "Zorse",
     "Liger",
     "Mantis Shrimp",
     "Sea Pig",
     "Dumbo Octopus",
     "Wobbegong",
     "Bushbaby",
     "Slow Loris",
     "Tarsier",
     "Echidna",
     "Coati",
     "Binturong",
     "Jerboa",
     "Saiga",
     "Shoebill",
     "Potoo",
     "Hellbender",
     "Mudpuppy",
     "Wolverine",
     "Honey Badger"
    ],
    "facts": {
     "Sarcastic Fringehead": "The sarcastic fringehead is a fish that fights by opening its huge mouth and slamming it against a rival's.",
     "Pink Fairy Armadillo": "The pink fairy armadillo is about 4 inches long and has a pink shell."
    }
   },
   {
    "p": "Name a group name for animals (\"a ___ of crows\")",
    "deep": [
     "A crash of rhinos",
     "A bloat of hippos",
     "A business of ferrets",
     "A dazzle of zebras",
     "A prickle of porcupines",
     "A shrewdness of apes",
     "A tower of giraffes"
    ],
    "fakes": [
     "A muddle of moose",
     "A clatter of koalas"
    ],
    "known": [
     "A murder of crows",
     "A parliament of owls",
     "A pride of lions",
     "A pack of wolves",
     "A school of fish",
     "A flock of birds",
     "A flock of sheep",
     "A herd of cows",
     "A herd of elephants",
     "A swarm of bees",
     "A gaggle of geese",
     "A pod of whales",
     "A pod of dolphins",
     "A colony of ants",
     "A litter of puppies",
     "A troop of monkeys",
     "A murmuration of starlings",
     "A flamboyance of flamingos",
     "A gang of turkeys",
     "A skulk of foxes",
     "A clowder of cats",
     "A sleuth of bears",
     "A congress of crows",
     "A unkindness of ravens",
     "A shiver of sharks",
     "A bed of clams",
     "A tribe of monkeys",
     "A mob of kangaroos",
     "A herd of horses",
     "A nest of snakes",
     "A hive of bees"
    ],
    "facts": {
     "A crash of rhinos": "A group of rhinos is called a crash.",
     "A dazzle of zebras": "A group of zebras is called a dazzle."
    }
   },
   {
    "p": "Name a constellation",
    "deep": [
     "Camelopardalis",
     "Fornax",
     "Musca",
     "Vulpecula",
     "Pyxis",
     "Coma Berenices",
     "Monoceros"
    ],
    "fakes": [
     "Ursa Minima",
     "Cancrella"
    ],
    "known": [
     "Orion",
     "Big Dipper",
     "Little Dipper",
     "Ursa Major",
     "Ursa Minor",
     "Cassiopeia",
     "Scorpius",
     "Scorpio",
     "Leo",
     "Gemini",
     "Taurus",
     "Aries",
     "Cancer",
     "Virgo",
     "Libra",
     "Sagittarius",
     "Capricorn",
     "Capricornus",
     "Aquarius",
     "Pisces",
     "Cygnus",
     "Draco",
     "Pegasus",
     "Andromeda",
     "Perseus",
     "Lyra",
     "Hercules",
     "Canis Major",
     "Southern Cross",
     "Crux"
    ],
    "facts": {
     "Camelopardalis": "Camelopardalis means giraffe, from an old idea that giraffes were part camel, part leopard."
    }
   },
   {
    "p": "Name a rock or mineral",
    "deep": [
     "Kimberlite",
     "Lepidolite",
     "Labradorite",
     "Gabbro",
     "Serpentinite",
     "Rhyolite"
    ],
    "fakes": [
     "Thornelite",
     "Basaltine"
    ],
    "known": [
     "Granite",
     "Marble",
     "Basalt",
     "Obsidian",
     "Quartz",
     "Sandstone",
     "Limestone",
     "Slate",
     "Shale",
     "Pumice",
     "Diamond",
     "Pyrite",
     "Fool's Gold",
     "Mica",
     "Feldspar",
     "Coal",
     "Amethyst",
     "Jade",
     "Gypsum",
     "Talc",
     "Flint",
     "Chalk",
     "Gneiss",
     "Schist",
     "Malachite",
     "Opal",
     "Ruby",
     "Emerald",
     "Sapphire",
     "Topaz",
     "Turquoise",
     "Geode",
     "Lava Rock",
     "Salt",
     "Halite",
     "Calcite",
     "Graphite",
     "Hematite",
     "Magnetite"
    ],
    "facts": {
     "Kimberlite": "Kimberlite is the volcanic rock where most diamonds are mined, named after Kimberley, South Africa."
    }
   },
   {
    "p": "Name a gemstone",
    "deep": [
     "Alexandrite",
     "Tsavorite",
     "Benitoite",
     "Spinel",
     "Kunzite",
     "Chrysoberyl",
     "Tanzanite"
    ],
    "fakes": [
     "Morvelite",
     "Solarnite"
    ],
    "known": [
     "Diamond",
     "Ruby",
     "Emerald",
     "Sapphire",
     "Amethyst",
     "Topaz",
     "Opal",
     "Pearl",
     "Jade",
     "Garnet",
     "Turquoise",
     "Aquamarine",
     "Peridot",
     "Citrine",
     "Onyx",
     "Quartz",
     "Moonstone",
     "Tourmaline",
     "Lapis Lazuli",
     "Amber",
     "Jasper",
     "Rose Quartz",
     "Obsidian",
     "Star Garnet",
     "Agate",
     "Tiger's Eye",
     "Bloodstone",
     "Zircon"
    ],
    "facts": {
     "Benitoite": "Benitoite is California's state gem, and big gem-quality pieces have been found at basically one mine.",
     "Alexandrite": "Alexandrite looks green in daylight and red under lamplight."
    }
   },
   {
    "p": "Name a type of frog or toad",
    "deep": [
     "Glass Frog",
     "Surinam Toad",
     "Goliath Frog",
     "Hairy Frog",
     "Budgett's Frog",
     "Purple Frog"
    ],
    "known": [
     "Bullfrog",
     "Tree Frog",
     "Poison Dart Frog",
     "Toad",
     "Cane Toad",
     "Leopard Frog",
     "Green Frog",
     "Pacman Frog",
     "Red-Eyed Tree Frog",
     "Spring Peeper",
     "Horned Frog",
     "Wood Frog",
     "Pickerel Frog",
     "African Clawed Frog"
    ],
    "fakes": [
     "Marsh Bellows Toad",
     "Whistling Reed Frog"
    ],
    "facts": {
     "Glass Frog": "Glass frogs have see-through bellies, so you can watch their heart beat.",
     "Surinam Toad": "Surinam toad babies grow inside pockets in their mother's back skin, then pop out as tiny toads."
    }
   },
   {
    "p": "Name a type of snake",
    "deep": [
     "Boomslang",
     "Gaboon Viper",
     "Flying Snake",
     "Sunbeam Snake",
     "Hognose",
     "Taipan",
     "Mamba"
    ],
    "known": [
     "Rattlesnake",
     "Cobra",
     "King Cobra",
     "Python",
     "Boa",
     "Anaconda",
     "Garter Snake",
     "Black Mamba",
     "Copperhead",
     "Cottonmouth",
     "Water Moccasin",
     "Corn Snake",
     "King Snake",
     "Milk Snake",
     "Viper",
     "Coral Snake",
     "Ball Python",
     "Rat Snake",
     "Sea Snake",
     "Bull Snake",
     "Gopher Snake"
    ],
    "fakes": [
     "Ribbon Adder",
     "Cinder Viper"
    ],
    "facts": {
     "Flying Snake": "Flying snakes flatten their bodies and glide from tree to tree, sometimes over 100 feet.",
     "Hognose": "Hognose snakes play dead when threatened, rolling over with their tongue hanging out."
    }
   },
   {
    "p": "Name a type of monkey or ape",
    "deep": [
     "Proboscis Monkey",
     "Gelada",
     "Mandrill",
     "Tamarin",
     "Uakari",
     "Snub-Nosed Monkey",
     "Siamang"
    ],
    "known": [
     "Chimpanzee",
     "Gorilla",
     "Orangutan",
     "Bonobo",
     "Baboon",
     "Capuchin",
     "Spider Monkey",
     "Howler Monkey",
     "Macaque",
     "Gibbon",
     "Marmoset",
     "Squirrel Monkey",
     "Lemur",
     "Rhesus Monkey",
     "Golden Monkey",
     "Snow Monkey"
    ],
    "fakes": [
     "Hooded Langrel",
     "Macaw-Tailed Monkey"
    ],
    "facts": {
     "Proboscis Monkey": "Male proboscis monkeys have huge, droopy noses, and females seem to prefer the bigger ones."
    }
   },
   {
    "p": "Name a type of whale or dolphin",
    "deep": [
     "Vaquita",
     "Beluga",
     "Narwhal",
     "Bowhead",
     "Pilot Whale",
     "Beaked Whale",
     "Pink River Dolphin"
    ],
    "known": [
     "Blue Whale",
     "Humpback",
     "Orca",
     "Killer Whale",
     "Sperm Whale",
     "Gray Whale",
     "Bottlenose Dolphin",
     "Dolphin",
     "Porpoise",
     "Right Whale",
     "Minke",
     "Fin Whale",
     "Spinner Dolphin"
    ],
    "fakes": [
     "Silverback Porpoise",
     "Lamplight Whale"
    ],
    "facts": {
     "Bowhead": "Bowhead whales can live over 200 years, which makes them among the longest-lived mammals on Earth.",
     "Vaquita": "The vaquita is the world's rarest marine mammal, with only around 10 left."
    }
   },
   {
    "p": "Name a type of bug or insect",
    "deep": [
     "Bombardier Beetle",
     "Assassin Bug",
     "Walking Stick",
     "Hercules Beetle",
     "Treehopper",
     "Orchid Mantis",
     "Dobsonfly"
    ],
    "known": [
     "Ant",
     "Bee",
     "Wasp",
     "Fly",
     "Mosquito",
     "Butterfly",
     "Moth",
     "Beetle",
     "Ladybug",
     "Grasshopper",
     "Cricket",
     "Cockroach",
     "Dragonfly",
     "Firefly",
     "Praying Mantis",
     "Termite",
     "Flea",
     "Tick",
     "Stink Bug",
     "Cicada",
     "Hornet",
     "Lightning Bug",
     "Gnat"
    ],
    "fakes": [
     "Gooseneck Weevil",
     "Copper Stiltfly"
    ],
    "facts": {
     "Bombardier Beetle": "Bombardier beetles spray boiling-hot chemicals out of their back end with a popping sound.",
     "Orchid Mantis": "The orchid mantis looks so much like a pink flower that insects land right on it."
    }
   },
   {
    "p": "Name a type of spider",
    "deep": [
     "Peacock Spider",
     "Trapdoor Spider",
     "Bolas Spider",
     "Goliath Birdeater",
     "Diving Bell Spider",
     "Jumping Spider"
    ],
    "known": [
     "Tarantula",
     "Black Widow",
     "Brown Recluse",
     "Wolf Spider",
     "Daddy Long Legs",
     "Garden Spider",
     "Orb Weaver",
     "House Spider",
     "Hobo Spider",
     "Funnel Web",
     "Huntsman",
     "Camel Spider",
     "Banana Spider",
     "Crab Spider"
    ],
    "fakes": [
     "Pebble-Back Spider",
     "Ribbonback Spider"
    ],
    "facts": {
     "Peacock Spider": "Male peacock spiders dance and flash colorful flaps on their backs to impress females.",
     "Diving Bell Spider": "The diving bell spider lives underwater in a bubble of air it builds and refills."
    }
   },
   {
    "p": "Name a type of owl",
    "deep": [
     "Elf Owl",
     "Burrowing Owl",
     "Spectacled Owl",
     "Blakiston's Fish Owl",
     "Boreal Owl",
     "Flammulated Owl"
    ],
    "known": [
     "Barn Owl",
     "Snowy Owl",
     "Great Horned Owl",
     "Screech Owl",
     "Barred Owl",
     "Spotted Owl",
     "Horned Owl",
     "Great Gray Owl",
     "Eagle Owl",
     "Pygmy Owl",
     "Long-Eared Owl",
     "Short-Eared Owl",
     "Saw-Whet Owl",
     "Tawny Owl"
    ],
    "fakes": [
     "Pinecone Owl",
     "Cinder Owl"
    ],
    "facts": {
     "Burrowing Owl": "Burrowing owls live underground and can hiss like a rattlesnake to scare off predators.",
     "Elf Owl": "The elf owl is about the size of a sparrow and often nests in old woodpecker holes in cactuses."
    }
   },
   {
    "p": "Name a type of lizard",
    "deep": [
     "Thorny Devil",
     "Tuatara",
     "Gila Monster",
     "Basilisk",
     "Frilled Lizard",
     "Horned Lizard",
     "Skink"
    ],
    "known": [
     "Iguana",
     "Gecko",
     "Chameleon",
     "Komodo Dragon",
     "Bearded Dragon",
     "Monitor Lizard",
     "Anole",
     "Leopard Gecko",
     "Water Dragon",
     "Tegu",
     "Blue-Tongued Skink"
    ],
    "fakes": [
     "Saddle-Tail Gecko",
     "Saltmarsh Monitor"
    ],
    "facts": {
     "Basilisk": "The basilisk lizard can run across water, which earned it the nickname 'Jesus Christ lizard.'",
     "Horned Lizard": "Some horned lizards defend themselves by squirting blood from their eyes."
    }
   },
   {
    "p": "Name a dog breed with a funny name",
    "deep": [
     "Schipperke",
     "Puli",
     "Dandie Dinmont Terrier",
     "Otterhound",
     "Shih Tzu",
     "Lagotto Romagnolo",
     "Bichon Frise"
    ],
    "known": [
     "Labradoodle",
     "Goldendoodle",
     "Cockapoo",
     "Pug",
     "Corgi",
     "Dachshund",
     "Shiba Inu",
     "Chihuahua",
     "Pomeranian",
     "Weimaraner",
     "Schnauzer",
     "Bulldog",
     "Beagle"
    ],
    "fakes": [
     "Brindleweather Terrier",
     "Pomkinese"
    ],
    "facts": {
     "Puli": "The Puli's coat naturally forms long cords, so it looks like a walking mop."
    }
   },
   {
    "p": "Name a type of crab, lobster or shellfish",
    "deep": [
     "Coconut Crab",
     "Geoduck",
     "Langoustine",
     "Japanese Spider Crab",
     "Abalone",
     "Cockle",
     "Horseshoe Crab"
    ],
    "known": [
     "Blue Crab",
     "King Crab",
     "Snow Crab",
     "Dungeness",
     "Lobster",
     "Shrimp",
     "Crawfish",
     "Crayfish",
     "Oyster",
     "Clam",
     "Mussel",
     "Scallop",
     "Hermit Crab",
     "Stone Crab",
     "Soft-Shell Crab",
     "Prawn",
     "Fiddler Crab"
    ],
    "fakes": [
     "Ribbed Pearl Clam",
     "Pacific Thimble Crab"
    ],
    "facts": {
     "Coconut Crab": "Coconut crabs are the world's largest land crabs and can crack open coconuts with their claws.",
     "Horseshoe Crab": "Horseshoe crabs have blue blood, which is used to test vaccines and medical gear for bacteria."
    }
   },
   {
    "p": "Name a type of jellyfish or coral reef creature",
    "deep": [
     "Portuguese Man o' War",
     "Box Jellyfish",
     "Immortal Jellyfish",
     "Sea Butterfly",
     "Sea Cucumber",
     "Nudibranch"
    ],
    "known": [
     "Jellyfish",
     "Coral",
     "Sea Anemone",
     "Anemone",
     "Starfish",
     "Sea Star",
     "Sea Urchin",
     "Clownfish",
     "Sea Turtle",
     "Moon Jelly",
     "Sea Sponge",
     "Seahorse",
     "Octopus",
     "Brain Coral",
     "Lion's Mane Jellyfish"
    ],
    "fakes": [
     "Lacewing Jelly",
     "Coral Snapjaw"
    ],
    "facts": {
     "Immortal Jellyfish": "The 'immortal jellyfish' can turn itself back into a young polyp and start its life over."
    }
   },
   {
    "p": "Name a type of bat",
    "deep": [
     "Vampire Bat",
     "Hammer-Headed Bat",
     "Flying Fox",
     "Bumblebee Bat",
     "Ghost Bat",
     "Honduran White Bat"
    ],
    "known": [
     "Fruit Bat",
     "Brown Bat",
     "Little Brown Bat",
     "Big Brown Bat",
     "Mexican Free-Tailed Bat",
     "Free-Tailed Bat",
     "Horseshoe Bat",
     "Pipistrelle",
     "Long-Eared Bat"
    ],
    "fakes": [
     "Silverwing Bat",
     "Lantern-Eared Bat"
    ],
    "facts": {
     "Bumblebee Bat": "The bumblebee bat weighs about as much as a dime, one of the smallest mammals in the world.",
     "Honduran White Bat": "Honduran white bats are fluffy and white, and they cut leaves into little tents to sleep under."
    }
   },
   {
    "p": "Name a type of rodent",
    "deep": [
     "Capybara",
     "Agouti",
     "Naked Mole Rat",
     "Jerboa",
     "Mara",
     "Paca",
     "Degu"
    ],
    "known": [
     "Mouse",
     "Rat",
     "Squirrel",
     "Chipmunk",
     "Hamster",
     "Gerbil",
     "Guinea Pig",
     "Beaver",
     "Porcupine",
     "Gopher",
     "Groundhog",
     "Woodchuck",
     "Prairie Dog",
     "Chinchilla",
     "Vole",
     "Lemming",
     "Marmot",
     "Muskrat"
    ],
    "fakes": [
     "Dusky Tree Dormouse",
     "Pocket Burrow Gopher"
    ],
    "facts": {
     "Naked Mole Rat": "Naked mole rats can live over 30 years, which is wild for a rodent."
    }
   },
   {
    "p": "Name a type of deer, antelope or goat",
    "deep": [
     "Okapi",
     "Saiga",
     "Gerenuk",
     "Muntjac",
     "Markhor",
     "Dik-Dik",
     "Takin"
    ],
    "known": [
     "Elk",
     "Moose",
     "Caribou",
     "Reindeer",
     "White-Tailed Deer",
     "Mule Deer",
     "Gazelle",
     "Impala",
     "Wildebeest",
     "Antelope",
     "Pronghorn",
     "Mountain Goat",
     "Ibex",
     "Bighorn Sheep",
     "Kudu",
     "Springbok",
     "Oryx",
     "Red Deer"
    ],
    "fakes": [
     "Twin-Crowned Kudu",
     "Silver Ibexa"
    ],
    "facts": {
     "Muntjac": "Muntjac deer bark like dogs, which is why they're nicknamed 'barking deer.'",
     "Okapi": "The okapi has zebra-striped legs, but its closest living relative is the giraffe."
    }
   },
   {
    "p": "Name a type of fish you'd see in an aquarium",
    "deep": [
     "Axolotl",
     "Arowana",
     "Discus",
     "Pleco",
     "Kuhli Loach",
     "Oscar",
     "Archerfish"
    ],
    "known": [
     "Goldfish",
     "Betta",
     "Guppy",
     "Tetra",
     "Neon Tetra",
     "Angelfish",
     "Clownfish",
     "Molly",
     "Platy",
     "Swordtail",
     "Cichlid",
     "Koi",
     "Zebrafish",
     "Catfish",
     "Corydoras",
     "Gourami",
     "Barb",
     "Danio"
    ],
    "fakes": [
     "Glasswing Tetrafin",
     "Ringtail Glass Loach"
    ],
    "facts": {
     "Archerfish": "Archerfish shoot jets of water to knock bugs off branches above the water."
    }
   },
   {
    "p": "Name a cactus or succulent",
    "deep": [
     "Saguaro",
     "Lithops",
     "String of Pearls",
     "Peyote",
     "Old Man Cactus",
     "Ocotillo",
     "Bunny Ear Cactus"
    ],
    "known": [
     "Aloe",
     "Aloe Vera",
     "Jade Plant",
     "Prickly Pear",
     "Barrel Cactus",
     "Christmas Cactus",
     "Agave",
     "Echeveria",
     "Hens and Chicks",
     "Snake Plant",
     "Yucca",
     "Cholla",
     "Sedum",
     "Haworthia",
     "Joshua Tree"
    ],
    "fakes": [
     "Lampwick Agave",
     "Desert Bramble"
    ],
    "facts": {
     "Lithops": "Lithops are called 'living stones' because they look exactly like little pebbles."
    }
   },
   {
    "p": "Name a type of houseplant",
    "deep": [
     "Fiddle-Leaf Fig",
     "ZZ Plant",
     "Calathea",
     "Pothos",
     "Monstera",
     "Peperomia",
     "String of Hearts"
    ],
    "known": [
     "Snake Plant",
     "Spider Plant",
     "Aloe",
     "Jade Plant",
     "Peace Lily",
     "Rubber Plant",
     "Philodendron",
     "Fern",
     "Boston Fern",
     "Ivy",
     "English Ivy",
     "Orchid",
     "Cactus",
     "Succulent",
     "Bamboo",
     "Lucky Bamboo",
     "Money Tree",
     "Dracaena",
     "Bird of Paradise",
     "Prayer Plant"
    ],
    "fakes": [
     "Lanternleaf",
     "Feathered Hollyfern"
    ],
    "facts": {
     "ZZ Plant": "The ZZ plant is so tough it can survive months of neglect in low light."
    }
   },
   {
    "p": "Name a type of weather event",
    "deep": [
     "Haboob",
     "Derecho",
     "Graupel",
     "Virga",
     "Thundersnow",
     "Microburst",
     "Sundog"
    ],
    "known": [
     "Tornado",
     "Hurricane",
     "Blizzard",
     "Hail",
     "Thunderstorm",
     "Lightning",
     "Fog",
     "Drought",
     "Flood",
     "Heat Wave",
     "Monsoon",
     "Typhoon",
     "Cyclone",
     "Sleet",
     "Freezing Rain",
     "Dust Storm",
     "Rainbow",
     "Snow",
     "Ice Storm",
     "Waterspout"
    ],
    "fakes": [
     "Pinwheel Squall",
     "Mirror Rain"
    ],
    "facts": {
     "Virga": "Virga is rain that falls from a cloud but evaporates before it ever reaches the ground.",
     "Haboob": "A haboob is a giant wall of dust pushed by a storm, sometimes thousands of feet tall."
    }
   },
   {
    "p": "Name a type of volcano or volcanic thing",
    "deep": [
     "Pele's Hair",
     "Lahar",
     "Pyroclastic Flow",
     "Fumarole",
     "Caldera",
     "Tuff",
     "Lava Tube"
    ],
    "known": [
     "Lava",
     "Magma",
     "Ash",
     "Crater",
     "Eruption",
     "Geyser",
     "Hot Spring",
     "Pumice",
     "Obsidian",
     "Basalt",
     "Shield Volcano",
     "Stratovolcano",
     "Cinder Cone",
     "Supervolcano",
     "Volcanic Rock",
     "Vent"
    ],
    "fakes": [
     "Pumice Shelf",
     "Glass Tufa"
    ],
    "facts": {
     "Pele's Hair": "Pele's hair is lava stretched by the wind into thin golden glass threads, named after the Hawaiian volcano goddess."
    }
   },
   {
    "p": "Name a famous waterfall",
    "deep": [
     "Kaieteur Falls",
     "Gullfoss",
     "Plitvice",
     "Sutherland Falls",
     "Tugela Falls",
     "Havasu Falls",
     "Multnomah Falls"
    ],
    "known": [
     "Niagara Falls",
     "Victoria Falls",
     "Angel Falls",
     "Iguazu Falls",
     "Yosemite Falls",
     "Horseshoe Falls",
     "Bridalveil Fall",
     "Shoshone Falls",
     "Snoqualmie Falls",
     "Skógafoss"
    ],
    "fakes": [
     "Corvalla Falls",
     "Bridal Ribbon Falls"
    ],
    "facts": {
     "Kaieteur Falls": "Kaieteur Falls in Guyana drops about 741 feet in a single plunge, more than four times the height of Niagara."
    }
   },
   {
    "p": "Name a desert",
    "deep": [
     "Atacama",
     "Namib",
     "Taklamakan",
     "Danakil",
     "Karakum",
     "Simpson Desert"
    ],
    "known": [
     "Sahara",
     "Mojave",
     "Gobi",
     "Sonoran",
     "Kalahari",
     "Antarctica",
     "Arabian",
     "Chihuahuan",
     "Great Basin",
     "Death Valley",
     "Thar",
     "Great Victoria",
     "Painted Desert",
     "Patagonian",
     "Arctic"
    ],
    "fakes": [
     "Velmara Desert",
     "Kuzhan Desert"
    ],
    "facts": {
     "Atacama": "Parts of the Atacama Desert in Chile have gone years without recorded rain, making it one of the driest places on Earth.",
     "Danakil": "The Danakil Depression in Ethiopia is one of the hottest places on Earth, with neon-yellow acid pools."
    }
   },
   {
    "p": "Name a mountain",
    "deep": [
     "Annapurna",
     "Aconcagua",
     "Denali",
     "Kangchenjunga",
     "Mount Elbrus",
     "Nanga Parbat",
     "Mount Vinson"
    ],
    "known": [
     "Everest",
     "Mount Everest",
     "K2",
     "Kilimanjaro",
     "Mount Fuji",
     "Matterhorn",
     "Mont Blanc",
     "Mount Rainier",
     "Pikes Peak",
     "Mount Rushmore",
     "Mount Whitney",
     "Mount St. Helens",
     "Mount Hood",
     "Mount Kilimanjaro",
     "Rocky Mountains",
     "Mount Olympus",
     "Table Mountain",
     "Ben Nevis"
    ],
    "fakes": [
     "Mount Verakai",
     "Torvald Peak"
    ],
    "facts": {
     "Aconcagua": "Aconcagua in Argentina is the tallest mountain outside of Asia, at almost 23,000 feet."
    }
   },
   {
    "p": "Name a river",
    "deep": [
     "Mekong",
     "Orinoco",
     "Yenisei",
     "Zambezi",
     "Irrawaddy",
     "Darling",
     "Paraná"
    ],
    "known": [
     "Nile",
     "Amazon",
     "Mississippi",
     "Yangtze",
     "Missouri",
     "Colorado",
     "Thames",
     "Danube",
     "Rhine",
     "Seine",
     "Ganges",
     "Volga",
     "Hudson",
     "Rio Grande",
     "Ohio",
     "Columbia",
     "Snake",
     "Tigris",
     "Euphrates",
     "Jordan",
     "Congo",
     "Yellow River"
    ],
    "fakes": [
     "Velasca",
     "Kurrumba"
    ],
    "facts": {
     "Zambezi": "The Zambezi River is home to Victoria Falls, which locals call 'the smoke that thunders.'"
    }
   },
   {
    "p": "Name an island",
    "deep": [
     "Socotra",
     "Tristan da Cunha",
     "Svalbard",
     "Pitcairn",
     "Easter Island",
     "Lord Howe Island",
     "Tasmania"
    ],
    "known": [
     "Hawaii",
     "Maui",
     "Oahu",
     "Greenland",
     "Iceland",
     "Madagascar",
     "Japan",
     "Australia",
     "Jamaica",
     "Cuba",
     "Puerto Rico",
     "Bali",
     "Ireland",
     "Sicily",
     "Sardinia",
     "Crete",
     "Long Island",
     "Manhattan",
     "Staten Island",
     "Galapagos",
     "Borneo",
     "Sri Lanka",
     "Fiji",
     "Bermuda",
     "Bahamas",
     "New Zealand"
    ],
    "fakes": [
     "Isla Varenna",
     "Corwick Island"
    ],
    "facts": {
     "Socotra": "Socotra, off Yemen, is home to dragon blood trees that look like giant upside-down umbrellas.",
     "Tristan da Cunha": "Tristan da Cunha is often called the most remote inhabited island on Earth, over 1,500 miles from anywhere else people live."
    }
   },
   {
    "p": "Name a type of butterfly or moth",
    "deep": [
     "Atlas Moth",
     "Luna Moth",
     "Glasswing",
     "Morpho",
     "Hummingbird Hawk-Moth",
     "Death's-Head Hawkmoth"
    ],
    "known": [
     "Monarch",
     "Swallowtail",
     "Painted Lady",
     "Cabbage White",
     "Red Admiral",
     "Mourning Cloak",
     "Viceroy",
     "Buckeye",
     "Blue Morpho",
     "Gypsy Moth",
     "Spongy Moth",
     "Silk Moth",
     "Moth",
     "Clothes Moth",
     "Tiger Moth"
    ],
    "fakes": [
     "Moonglass Moth",
     "Copperwing"
    ],
    "facts": {
     "Glasswing": "Glasswing butterflies have clear, see-through wings."
    }
   },
   {
    "p": "Name a bird of prey",
    "deep": [
     "Harpy Eagle",
     "Lammergeier",
     "Kestrel",
     "Caracara",
     "Secretary Bird",
     "Kite",
     "Merlin"
    ],
    "known": [
     "Bald Eagle",
     "Golden Eagle",
     "Hawk",
     "Red-Tailed Hawk",
     "Falcon",
     "Peregrine Falcon",
     "Owl",
     "Osprey",
     "Vulture",
     "Condor",
     "California Condor",
     "Buzzard",
     "Harrier",
     "Goshawk",
     "Eagle",
     "Snowy Owl",
     "Turkey Vulture"
    ],
    "fakes": [
     "Thornback Hawk",
     "Silverback Kite"
    ],
    "facts": {
     "Lammergeier": "The lammergeier, or bearded vulture, eats bones. It drops them from high up to crack them open."
    }
   },
   {
    "p": "Name a type of penguin",
    "deep": [
     "Macaroni",
     "Chinstrap",
     "Rockhopper",
     "Fiordland",
     "Snares",
     "Yellow-Eyed",
     "Little Blue"
    ],
    "known": [
     "Emperor",
     "King",
     "Adelie",
     "Gentoo",
     "African",
     "Humboldt",
     "Galapagos",
     "Magellanic",
     "Little Penguin",
     "Fairy Penguin",
     "Jackass Penguin"
    ],
    "fakes": [
     "Crested Snow Penguin",
     "Southern Velvet"
    ],
    "facts": {
     "Macaroni": "Macaroni penguins are named after a 1700s English fashion trend for flashy feathered hats."
    }
   },
   {
    "p": "Name a type of rabbit or hare",
    "deep": [
     "Flemish Giant",
     "Lionhead",
     "Angora",
     "Snowshoe Hare",
     "Volcano Rabbit",
     "Rex"
    ],
    "known": [
     "Cottontail",
     "Jackrabbit",
     "Dutch",
     "Mini Lop",
     "Holland Lop",
     "Netherland Dwarf",
     "Lop",
     "Bunny",
     "Arctic Hare",
     "Hare",
     "Easter Bunny",
     "Lop-Eared"
    ],
    "fakes": [
     "Ridgeback Hare",
     "Feather-Eared Lop"
    ],
    "facts": {
     "Flemish Giant": "Flemish Giant rabbits can weigh over 20 pounds, bigger than a lot of dogs.",
     "Volcano Rabbit": "The volcano rabbit is a tiny, round-eared rabbit that lives on the slopes of volcanoes near Mexico City."
    }
   },
   {
    "p": "Name a type of fungus or mold",
    "deep": [
     "Cordyceps",
     "Slime Mold",
     "Bioluminescent Fungus",
     "Stinkhorn",
     "Penicillium",
     "Earthstar"
    ],
    "known": [
     "Mushroom",
     "Mold",
     "Yeast",
     "Mildew",
     "Truffle",
     "Black Mold",
     "Athlete's Foot",
     "Ringworm",
     "Bread Mold",
     "Toadstool",
     "Lichen",
     "Puffball"
    ],
    "fakes": [
     "Dappled Rot",
     "Silken Mildew"
    ],
    "facts": {
     "Cordyceps": "Cordyceps fungi take over insects' bodies, then sprout out of them. The Last of Us zombies were based on them."
    }
   },
   {
    "p": "Name a planet or dwarf planet",
    "deep": [
     "Eris",
     "Makemake",
     "Haumea",
     "Ceres",
     "Sedna",
     "Gonggong"
    ],
    "known": [
     "Mercury",
     "Venus",
     "Earth",
     "Mars",
     "Jupiter",
     "Saturn",
     "Uranus",
     "Neptune",
     "Pluto"
    ],
    "fakes": [
     "Velora",
     "Thessaly"
    ],
    "facts": {
     "Haumea": "Haumea spins so fast, once every four hours, that it's stretched into an egg shape."
    }
   },
   {
    "p": "Name a famous comet, asteroid or space rock",
    "deep": [
     "Oumuamua",
     "Hale-Bopp",
     "Apophis",
     "Bennu",
     "Shoemaker-Levy 9",
     "Vesta"
    ],
    "known": [
     "Halley's Comet",
     "Halley",
     "Ceres",
     "Meteor",
     "Chicxulub",
     "Hyakutake",
     "Tunguska",
     "Comet NEOWISE",
     "Neowise"
    ],
    "fakes": [
     "Corvana",
     "Hollis-Teague"
    ],
    "facts": {
     "Oumuamua": "ʻOumuamua was the first object ever spotted passing through our solar system from another star."
    }
   },
   {
    "p": "Name a weird-looking fish",
    "deep": [
     "Mola Mola",
     "Sarcastic Fringehead",
     "Frogfish",
     "Hatchetfish",
     "Stargazer",
     "Leafy Seadragon",
     "Sea Robin"
    ],
    "known": [
     "Blobfish",
     "Anglerfish",
     "Pufferfish",
     "Lionfish",
     "Stonefish",
     "Hammerhead",
     "Swordfish",
     "Sawfish",
     "Goblin Shark",
     "Seahorse",
     "Flounder",
     "Monkfish",
     "Eel",
     "Viperfish"
    ],
    "fakes": [
     "Trumpet Snoutfish",
     "Gulper Puffer"
    ],
    "facts": {
     "Mola Mola": "The ocean sunfish, or mola mola, is the world's heaviest bony fish and can weigh over 2 tons.",
     "Sea Robin": "Sea robins have little leg-like fins that let them 'walk' along the seafloor."
    }
   },
   {
    "p": "Name a type of wild cat",
    "deep": [
     "Caracal",
     "Serval",
     "Margay",
     "Sand Cat",
     "Pallas's Cat",
     "Fishing Cat",
     "Clouded Leopard"
    ],
    "known": [
     "Lion",
     "Tiger",
     "Leopard",
     "Cheetah",
     "Jaguar",
     "Cougar",
     "Mountain Lion",
     "Puma",
     "Panther",
     "Black Panther",
     "Lynx",
     "Bobcat",
     "Ocelot",
     "Snow Leopard",
     "Wildcat"
    ],
    "fakes": [
     "Plains Lynx",
     "Marsh Ghost Cat"
    ],
    "facts": {
     "Pallas's Cat": "Pallas's cats have such fluffy fur and grumpy faces that they've become a meme."
    }
   },
   {
    "p": "Name a type of bird that can't fly",
    "deep": [
     "Cassowary",
     "Rhea",
     "Takahe",
     "Kakapo",
     "Weka",
     "Steamer Duck"
    ],
    "known": [
     "Penguin",
     "Ostrich",
     "Emu",
     "Kiwi",
     "Dodo",
     "Chicken",
     "Turkey"
    ],
    "fakes": [
     "Tussock Rail",
     "Moa-Duck"
    ],
    "facts": {
     "Cassowary": "Cassowaries have a dagger-like claw on each foot and are often called the world's most dangerous bird."
    }
   },
   {
    "p": "Name a type of turtle or tortoise",
    "deep": [
     "Alligator Snapping Turtle",
     "Mata Mata",
     "Leatherback",
     "Pig-Nosed Turtle",
     "Aldabra Giant Tortoise",
     "Softshell Turtle"
    ],
    "known": [
     "Sea Turtle",
     "Box Turtle",
     "Snapping Turtle",
     "Painted Turtle",
     "Red-Eared Slider",
     "Galapagos Tortoise",
     "Desert Tortoise",
     "Green Sea Turtle",
     "Loggerhead",
     "Hawksbill",
     "Musk Turtle",
     "Map Turtle",
     "Tortoise"
    ],
    "fakes": [
     "Soft-Shell Box Turtle",
     "Copperback Tortoise"
    ],
    "facts": {
     "Alligator Snapping Turtle": "Alligator snapping turtles have a pink, worm-shaped lure on their tongue to trick fish into swimming in."
    }
   },
   {
    "p": "Name a type of marsupial",
    "deep": [
     "Quoll",
     "Bilby",
     "Sugar Glider",
     "Quokka",
     "Tasmanian Devil",
     "Numbat",
     "Wallaroo"
    ],
    "known": [
     "Kangaroo",
     "Koala",
     "Wombat",
     "Opossum",
     "Possum",
     "Wallaby",
     "Joey",
     "Tree Kangaroo"
    ],
    "fakes": [
     "Striped Bandicoot",
     "Rock Wallaroon"
    ],
    "facts": {
     "Quokka": "Quokkas look like they're always smiling, so they're called the happiest animal in the world."
    }
   },
   {
    "p": "Name a type of seashell or sea snail",
    "deep": [
     "Nautilus",
     "Cowrie",
     "Conch",
     "Abalone",
     "Murex",
     "Whelk",
     "Cone Snail"
    ],
    "known": [
     "Clam",
     "Scallop",
     "Oyster",
     "Mussel",
     "Sand Dollar",
     "Snail",
     "Hermit Crab Shell",
     "Periwinkle",
     "Moon Snail",
     "Limpet",
     "Cockle",
     "Starfish",
     "Sea Urchin"
    ],
    "fakes": [
     "Lamp Whelk",
     "Spindle Turret"
    ],
    "facts": {
     "Murex": "Royal purple dye was made from murex sea snails, and it took thousands of them for a single robe."
    }
   },
   {
    "p": "Name a type of lily, orchid or exotic flower",
    "deep": [
     "Corpse Flower",
     "Ghost Orchid",
     "Bird of Paradise",
     "Rafflesia",
     "Lady's Slipper",
     "Kadupul",
     "Moth Orchid"
    ],
    "known": [
     "Tiger Lily",
     "Easter Lily",
     "Calla Lily",
     "Lotus",
     "Hibiscus",
     "Orchid",
     "Water Lily",
     "Stargazer Lily",
     "Daylily",
     "Plumeria",
     "Jasmine",
     "Gardenia",
     "Venus Flytrap"
    ],
    "fakes": [
     "Moonlace Orchid",
     "Dawnbell Lily"
    ],
    "facts": {
     "Corpse Flower": "The corpse flower smells like rotting meat when it blooms, which can take years to happen."
    }
   },
   {
    "p": "Name a type of tree nut or seed you can eat",
    "deep": [
     "Pili",
     "Baru",
     "Ginkgo Nut",
     "Lotus Seed",
     "Watermelon Seed",
     "Breadnut",
     "Chufa"
    ],
    "known": [
     "Almond",
     "Walnut",
     "Cashew",
     "Pecan",
     "Pistachio",
     "Peanut",
     "Hazelnut",
     "Macadamia",
     "Pine Nut",
     "Brazil Nut",
     "Chestnut",
     "Sunflower Seed",
     "Pumpkin Seed",
     "Chia Seed",
     "Flax Seed",
     "Sesame Seed",
     "Coconut",
     "Acorn"
    ],
    "fakes": [
     "Marrowseed",
     "Kestrel Nut"
    ],
    "facts": {
     "Chufa": "Chufa, or tiger nut, isn't a nut at all. It's a small tuber used to make the Spanish drink horchata de chufa."
    }
   },
   {
    "p": "Name a farm animal breed",
    "deep": [
     "Highland",
     "Belted Galloway",
     "Jacob Sheep",
     "Valais Blacknose",
     "Ankole-Watusi",
     "Nigerian Dwarf",
     "Kunekune"
    ],
    "known": [
     "Holstein",
     "Angus",
     "Jersey",
     "Hereford",
     "Longhorn",
     "Texas Longhorn",
     "Guernsey",
     "Brahman",
     "Merino",
     "Suffolk",
     "Dorset",
     "Boer",
     "Nubian",
     "Pygmy Goat",
     "Alpine",
     "LaMancha",
     "Wagyu",
     "Charolais",
     "Shorthorn"
    ],
    "fakes": [
     "Moorland Shortwool",
     "Moorland Polled"
    ],
    "facts": {
     "Valais Blacknose": "Valais Blacknose sheep, from Switzerland, have black faces and fluffy white curls, and get called the cutest sheep in the world.",
     "Kunekune": "Kunekune is actually a pig breed from New Zealand, and its name means 'fat and round' in Māori."
    }
   }
  ]
 },
 {
  "id": "pop",
  "name": "Pop Culture",
  "desc": "Movies, cartoons, heroes, musicals and art",
  "prompts": [
   {
    "p": "Name a famous painting",
    "deep": [
     "The Garden of Earthly Delights",
     "Las Meninas",
     "The Raft of the Medusa",
     "Liberty Leading the People",
     "The Arnolfini Portrait",
     "Saturn Devouring His Son"
    ],
    "fakes": [
     "The Lamp Bearers of Delft",
     "Portrait of a Weeping Admiral"
    ],
    "known": [
     "Mona Lisa",
     "The Starry Night",
     "Starry Night",
     "The Scream",
     "The Last Supper",
     "Girl with a Pearl Earring",
     "American Gothic",
     "The Persistence of Memory",
     "The Birth of Venus",
     "The Creation of Adam",
     "Water Lilies",
     "Guernica",
     "The Kiss",
     "Sunflowers",
     "The Night Watch",
     "Nighthawks",
     "The Great Wave"
    ],
    "facts": {
     "Saturn Devouring His Son": "Goya painted Saturn Devouring His Son straight onto the wall of his house."
    }
   },
   {
    "p": "Name a cartoon dog",
    "deep": [
     "Droopy",
     "Huckleberry Hound",
     "Muttley",
     "Santa's Little Helper",
     "Dynomutt",
     "Precious Pupp"
    ],
    "fakes": [
     "Biscuit Barkley",
     "Rufus McGrumble"
    ],
    "known": [
     "Scooby-Doo",
     "Scooby",
     "Snoopy",
     "Pluto",
     "Goofy",
     "Odie",
     "Brian",
     "Brian Griffin",
     "Clifford",
     "Blue",
     "Bluey",
     "Bingo",
     "Gromit",
     "Dug",
     "Spike",
     "Astro",
     "Marmaduke",
     "Courage",
     "Chase",
     "Marshall",
     "Skye",
     "Rubble",
     "Lady",
     "Tramp",
     "Bolt",
     "Slinky",
     "Jake",
     "Jake the Dog",
     "Porkchop",
     "Sparky",
     "Pongo",
     "Perdita",
     "Max",
     "Krypto",
     "Rex"
    ],
    "facts": {
     "Muttley": "Muttley is famous for his wheezing snicker in Wacky Races."
    }
   },
   {
    "p": "Name a superhero (any publisher)",
    "deep": [
     "Arm-Fall-Off-Boy",
     "Matter-Eater Lad",
     "Squirrel Girl",
     "Ambush Bug",
     "Booster Gold",
     "Dazzler"
    ],
    "fakes": [
     "Captain Carpool",
     "Elbow Lad"
    ],
    "known": [
     "Superman",
     "Batman",
     "Spider-Man",
     "Spiderman",
     "Wonder Woman",
     "Iron Man",
     "Captain America",
     "Thor",
     "Hulk",
     "Black Widow",
     "The Flash",
     "Flash",
     "Aquaman",
     "Green Lantern",
     "Wolverine",
     "Deadpool",
     "Black Panther",
     "Captain Marvel",
     "Ant-Man",
     "Doctor Strange",
     "Hawkeye",
     "Cyclops",
     "Storm",
     "Robin",
     "Batgirl",
     "Supergirl",
     "Green Arrow",
     "Cyborg",
     "Shazam",
     "Daredevil",
     "Punisher",
     "Venom",
     "Moon Knight",
     "Ms. Marvel",
     "The Thing",
     "Human Torch",
     "Mister Fantastic",
     "Invisible Woman",
     "Scarlet Witch",
     "Vision",
     "Falcon",
     "War Machine",
     "Star-Lord",
     "Groot",
     "Rocket",
     "Gamora",
     "Drax",
     "Nightwing",
     "Raven",
     "Starfire",
     "Beast Boy",
     "Blue Beetle",
     "Plastic Man",
     "Miles Morales",
     "Spider-Gwen",
     "She-Hulk",
     "Silver Surfer",
     "Gambit",
     "Rogue",
     "Jean Grey",
     "Nightcrawler",
     "Hellboy",
     "Invincible",
     "Omni-Man",
     "Homelander",
     "Atom Eve"
    ],
    "facts": {
     "Arm-Fall-Off-Boy": "Arm-Fall-Off-Boy is a real DC hero from 1989. His power is pulling off his own arm to hit people.",
     "Matter-Eater Lad": "Matter-Eater Lad is a real DC hero who can eat anything."
    }
   },
   {
    "p": "Name a Broadway musical",
    "deep": [
     "Urinetown",
     "Bat Boy",
     "Grey Gardens",
     "Starlight Express",
     "Falsettos",
     "Pippin"
    ],
    "fakes": [
     "Moonshine Avenue",
     "The Wardell Dentist"
    ],
    "known": [
     "Hamilton",
     "Wicked",
     "Les Miserables",
     "Les Mis",
     "The Phantom of the Opera",
     "Phantom of the Opera",
     "Cats",
     "The Lion King",
     "Lion King",
     "Rent",
     "Chicago",
     "Mamma Mia",
     "Grease",
     "Hairspray",
     "Dear Evan Hansen",
     "Book of Mormon",
     "The Book of Mormon",
     "Frozen",
     "Aladdin",
     "Annie",
     "Oklahoma",
     "The Sound of Music",
     "Sound of Music",
     "West Side Story",
     "Into the Woods",
     "Sweeney Todd",
     "Cabaret",
     "Mean Girls",
     "Beetlejuice",
     "Hadestown",
     "Six",
     "Matilda",
     "Waitress",
     "Jersey Boys",
     "Fiddler on the Roof",
     "A Chorus Line",
     "Little Shop of Horrors",
     "Heathers",
     "Newsies",
     "The Music Man",
     "Music Man",
     "Guys and Dolls",
     "My Fair Lady",
     "South Pacific",
     "Evita",
     "Jesus Christ Superstar",
     "Joseph and the Amazing Technicolor Dreamcoat",
     "Legally Blonde",
     "Spring Awakening",
     "Avenue Q",
     "Kinky Boots",
     "Come From Away",
     "The Producers",
     "Spamalot",
     "Anastasia",
     "Mary Poppins",
     "The Wiz",
     "Hair",
     "Godspell",
     "Company",
     "School of Rock",
     "Moulin Rouge",
     "Shrek the Musical",
     "Beauty and the Beast",
     "Miss Saigon",
     "Annie Get Your Gun"
    ],
    "facts": {
     "Urinetown": "Urinetown is a real Tony-winning musical about a town where people have to pay to pee."
    }
   },
   {
    "p": "Name a Disney Channel Original Movie",
    "deep": [
     "Johnny Tsunami",
     "Smart House",
     "Brink!",
     "Motocrossed",
     "Pixel Perfect",
     "Zenon: Girl of the 21st Century",
     "Gotta Kick It Up!"
    ],
    "fakes": [
     "Skate Dad",
     "Mall Monster Mayhem"
    ],
    "known": [
     "High School Musical",
     "High School Musical 2",
     "Camp Rock",
     "Camp Rock 2",
     "Descendants",
     "Descendants 2",
     "Descendants 3",
     "Halloweentown",
     "Twitches",
     "The Cheetah Girls",
     "Cheetah Girls",
     "Zombies",
     "Teen Beach Movie",
     "Cadet Kelly",
     "Lemonade Mouth",
     "StarStruck",
     "Princess Protection Program",
     "The Luck of the Irish",
     "Luck of the Irish",
     "Jump In!",
     "Minutemen",
     "Wizards of Waverly Place: The Movie",
     "16 Wishes",
     "Geek Charming",
     "Life-Size",
     "Stuck in the Suburbs",
     "The Thirteenth Year",
     "Return to Halloweentown",
     "Halloweentown High",
     "Halloweentown II",
     "Read It and Weep",
     "Cow Belles",
     "Go Figure",
     "Under Wraps",
     "Den Brother",
     "Frenemies",
     "Let It Shine",
     "Radio Rebel",
     "Phineas and Ferb the Movie",
     "Upside-Down Magic",
     "Zapped",
     "Kim Possible",
     "Cloud 9",
     "Adventures in Babysitting",
     "Freaky Friday",
     "Quints",
     "Up, Up, and Away",
     "Wendy Wu",
     "The Color of Friendship",
     "Hatching Pete",
     "Rip Girls",
     "The Ultimate Christmas Present"
    ],
    "facts": {
     "Smart House": "Smart House was a 1999 Disney Channel movie about a computerized house that gets way too protective."
    }
   },
   {
    "p": "Name a famous robot (real or fictional)",
    "deep": [
     "Robby the Robot",
     "Gort",
     "Twiki",
     "Marvin",
     "ASIMO",
     "Kismet"
    ],
    "fakes": [
     "Bolto",
     "Gizmatron 3000"
    ],
    "known": [
     "R2-D2",
     "C-3PO",
     "WALL-E",
     "EVE",
     "BB-8",
     "Terminator",
     "T-800",
     "Optimus Prime",
     "Bumblebee",
     "Megatron",
     "Data",
     "Bender",
     "Rosie",
     "Baymax",
     "Iron Giant",
     "Johnny 5",
     "K-2SO",
     "RoboCop",
     "HAL 9000",
     "HAL",
     "Ultron",
     "Vision",
     "Roomba",
     "Sophia",
     "Atlas",
     "Spot",
     "Chappie",
     "Mega Man",
     "Astro Boy",
     "Voltron",
     "Gundam",
     "Sonny",
     "David",
     "Ava",
     "GLaDOS",
     "Claptrap",
     "Bastion",
     "Dalek",
     "Cyberman",
     "Mr. Roboto",
     "Mechagodzilla",
     "M3GAN"
    ],
    "facts": {
     "Kismet": "Kismet was a real MIT robot head from the late 1990s that made facial expressions to talk with people."
    }
   },
   {
    "p": "Name an emoji that really exists",
    "deep": [
     "Nazar Amulet",
     "Abacus",
     "Mate",
     "Hamsa",
     "Japanese Goblin",
     "Shaking Face",
     "Moai"
    ],
    "fakes": [
     "Melting Clock",
     "Sneezing Cat"
    ],
    "known": [
     "Smiley Face",
     "Heart",
     "Thumbs Up",
     "Crying Laughing",
     "Laughing Crying",
     "Skull",
     "Fire",
     "Eggplant",
     "Peach",
     "Poop",
     "Poop Emoji",
     "100",
     "Eyes",
     "Clown",
     "Goat",
     "Rocket",
     "Sparkles",
     "Thinking Face",
     "Upside Down Face",
     "Crying",
     "Sob",
     "Heart Eyes",
     "Wink",
     "Sunglasses",
     "Sweat Smile",
     "Pleading Face",
     "Prayer Hands",
     "Clapping",
     "Muscle",
     "Flexed Biceps",
     "Nail Polish",
     "Money Bag",
     "Ghost",
     "Alien",
     "Robot",
     "Unicorn",
     "Rainbow",
     "Star",
     "Moon",
     "Sun",
     "Pizza",
     "Taco",
     "Chair",
     "Salute",
     "Melting Face",
     "Side Eye",
     "Shrug",
     "Face Palm",
     "Hundred Points",
     "Party Popper",
     "Party Face",
     "Cowboy",
     "Nerd Face",
     "Zany Face",
     "Angry Face",
     "Red Heart",
     "Broken Heart",
     "Check Mark",
     "Cap",
     "Billed Cap",
     "Crown",
     "Cat",
     "Dog",
     "Snake",
     "Turtle"
    ],
    "facts": {
     "Moai": "The 🗿 Moai emoji is a real emoji, based on the Easter Island statues."
    }
   },
   {
    "p": "Name a famous duo",
    "deep": [
     "Siskel & Ebert",
     "Statler & Waldorf",
     "Mutt & Jeff",
     "Penn & Teller",
     "Hall & Oates",
     "Rosencrantz & Guildenstern"
    ],
    "fakes": [
     "Hobbs & Kettleman",
     "Pip & Barnaby"
    ],
    "known": [
     "Batman and Robin",
     "Peanut Butter and Jelly",
     "Salt and Pepper",
     "Tom and Jerry",
     "Mario and Luigi",
     "Sonny and Cher",
     "Simon and Garfunkel",
     "Lewis and Clark",
     "Bonnie and Clyde",
     "Romeo and Juliet",
     "Ben and Jerry",
     "Key and Peele",
     "Cheech and Chong",
     "Laurel and Hardy",
     "Abbott and Costello",
     "Timon and Pumbaa",
     "Phineas and Ferb",
     "Rick and Morty",
     "Beavis and Butthead",
     "Bert and Ernie",
     "Sherlock and Watson",
     "Holmes and Watson",
     "Frodo and Sam",
     "Woody and Buzz",
     "Mike and Sully",
     "Lilo and Stitch",
     "Thelma and Louise",
     "Jay and Silent Bob",
     "Kenan and Kel",
     "Drake and Josh",
     "The White Stripes",
     "Daft Punk",
     "OutKast",
     "Tegan and Sara",
     "Chip and Dale",
     "Pinky and the Brain",
     "Ren and Stimpy",
     "Shaq and Kobe",
     "Stockton and Malone",
     "Jordan and Pippen",
     "Mulder and Scully",
     "Rhett and Link",
     "Wallace and Gromit",
     "Sam and Cat",
     "SpongeBob and Patrick",
     "Jake and Finn",
     "Shaggy and Scooby",
     "Marty and Doc",
     "Tango and Cash",
     "Starsky and Hutch",
     "Ant and Dec",
     "Jack and Jill",
     "Hansel and Gretel",
     "Adam and Eve"
    ],
    "facts": {
     "Statler & Waldorf": "Statler and Waldorf are the two old Muppets who heckle the show from their balcony."
    }
   },
   {
    "p": "Name a mythological or folklore creature",
    "deep": [
     "Bunyip",
     "Kappa",
     "Nuckelavee",
     "Selkie",
     "Manticore",
     "Wendigo",
     "Jackalope"
    ],
    "fakes": [
     "Grimmock",
     "Vallowisp"
    ],
    "known": [
     "Dragon",
     "Unicorn",
     "Phoenix",
     "Griffin",
     "Gryphon",
     "Mermaid",
     "Centaur",
     "Minotaur",
     "Pegasus",
     "Kraken",
     "Hydra",
     "Cyclops",
     "Medusa",
     "Gorgon",
     "Sphinx",
     "Werewolf",
     "Vampire",
     "Bigfoot",
     "Sasquatch",
     "Yeti",
     "Loch Ness Monster",
     "Nessie",
     "Chupacabra",
     "Banshee",
     "Fairy",
     "Troll",
     "Goblin",
     "Ogre",
     "Leprechaun",
     "Cerberus",
     "Basilisk",
     "Siren",
     "Harpy",
     "Chimera",
     "Golem",
     "Kitsune",
     "Mothman",
     "Thunderbird",
     "Djinn",
     "Genie",
     "Elf",
     "Dwarf",
     "Gnome",
     "Satyr",
     "Faun",
     "Krampus",
     "Skinwalker"
    ],
    "facts": {
     "Nuckelavee": "The Nuckelavee is an Orkney sea demon, described as a skinless rider fused to a horse.",
     "Bunyip": "The bunyip is a swamp creature from Aboriginal Australian folklore."
    }
   },
   {
    "p": "Name a Muppet",
    "deep": [
     "Sweetums",
     "Beauregard",
     "Lew Zealand",
     "Crazy Harry",
     "Uncle Deadly",
     "Marvin Suggs",
     "Wayne and Wanda"
    ],
    "known": [
     "Kermit",
     "Miss Piggy",
     "Fozzie",
     "Gonzo",
     "Animal",
     "Rowlf",
     "Beaker",
     "Bunsen",
     "Swedish Chef",
     "Statler",
     "Waldorf",
     "Scooter",
     "Rizzo",
     "Sam Eagle",
     "Pepe",
     "Janice",
     "Dr. Teeth",
     "Camilla",
     "Walter",
     "Big Bird",
     "Elmo",
     "Cookie Monster",
     "Oscar"
    ],
    "fakes": [
     "Professor Fizzwick",
     "Mumbles McGee"
    ],
    "facts": {
     "Lew Zealand": "Lew Zealand is a Muppet whose whole act is throwing boomerang fish.",
     "Uncle Deadly": "Uncle Deadly is a Muppet phantom from The Muppet Show who haunts the theater."
    }
   },
   {
    "p": "Name a Sesame Street character",
    "deep": [
     "Mr. Snuffleupagus",
     "Count von Count",
     "Rosita",
     "Barkley",
     "Guy Smiley",
     "Herry Monster",
     "Prairie Dawn"
    ],
    "known": [
     "Big Bird",
     "Elmo",
     "Cookie Monster",
     "Oscar the Grouch",
     "Oscar",
     "Bert",
     "Ernie",
     "Grover",
     "Abby Cadabby",
     "Zoe",
     "Telly",
     "Baby Bear",
     "The Count",
     "Snuffy",
     "Kermit",
     "Julia",
     "Gordon",
     "Maria",
     "Bob"
    ],
    "fakes": [
     "Professor Pudding",
     "Lulu Lamplighter"
    ],
    "facts": {
     "Mr. Snuffleupagus": "For years, the adults on Sesame Street thought Mr. Snuffleupagus was Big Bird's imaginary friend."
    }
   },
   {
    "p": "Name a cartoon cat",
    "deep": [
     "Hello Kitty",
     "Top Cat",
     "Felix",
     "Snagglepuss",
     "Heathcliff",
     "Sylvester",
     "Mr. Jinks"
    ],
    "known": [
     "Garfield",
     "Tom",
     "Puss in Boots",
     "Cheshire Cat",
     "Scratchy",
     "Snowball",
     "Figaro",
     "Lucifer",
     "Salem",
     "Meowth",
     "Gumball",
     "Duchess",
     "Marie",
     "Simba",
     "Catbus",
     "Jiji",
     "Grumpy Cat",
     "Luna",
     "Artemis"
    ],
    "fakes": [
     "Whiskerton",
     "Captain Purrsnip"
    ],
    "facts": {
     "Hello Kitty": "Sanrio says Hello Kitty isn't actually a cat. She's a little girl named Kitty White who lives outside London.",
     "Mr. Jinks": "Mr. Jinks is the cat from Pixie and Dixie, famous for saying \"I hate meeces to pieces!\""
    }
   },
   {
    "p": "Name a famous fictional detective",
    "deep": [
     "Hercule Poirot",
     "Miss Marple",
     "Columbo",
     "Encyclopedia Brown",
     "Philip Marlowe",
     "Nero Wolfe",
     "Sam Spade"
    ],
    "known": [
     "Sherlock Holmes",
     "Sherlock",
     "Watson",
     "Scooby-Doo",
     "Nancy Drew",
     "Hardy Boys",
     "Inspector Gadget",
     "Batman",
     "Detective Pikachu",
     "Monk",
     "Magnum",
     "Benoit Blanc",
     "Dick Tracy",
     "Velma",
     "Jessica Fletcher",
     "Shawn Spencer",
     "Ace Ventura",
     "Inspector Clouseau",
     "Conan"
    ],
    "fakes": [
     "Inspector Halloway",
     "Detective Penrose Vane"
    ],
    "facts": {
     "Columbo": "Columbo always seemed to be leaving, then turned back with 'just one more thing.'"
    }
   },
   {
    "p": "Name a classic video game character",
    "deep": [
     "Q*bert",
     "Dig Dug",
     "Bubsy",
     "Earthworm Jim",
     "Rayman",
     "Toejam & Earl",
     "Bomberman"
    ],
    "known": [
     "Mario",
     "Luigi",
     "Link",
     "Zelda",
     "Pac-Man",
     "Sonic",
     "Donkey Kong",
     "Kirby",
     "Samus",
     "Mega Man",
     "Crash Bandicoot",
     "Spyro",
     "Master Chief",
     "Lara Croft",
     "Pikachu",
     "Yoshi",
     "Bowser",
     "Peach",
     "Wario",
     "Fox McCloud",
     "Steve",
     "Frogger"
    ],
    "fakes": [
     "Turbo Tock",
     "Alcott Zippo"
    ],
    "facts": {
     "Q*bert": "Q*bert's swearing was shown in the game as a word balloon full of random symbols."
    }
   },
   {
    "p": "Name a Pixar or DreamWorks character",
    "deep": [
     "Bomb Voyage",
     "Edna Mode",
     "Roz",
     "Dug",
     "Bing Bong",
     "Heimlich",
     "Mr. Ray"
    ],
    "known": [
     "Woody",
     "Buzz Lightyear",
     "Nemo",
     "Dory",
     "Marlin",
     "Shrek",
     "Donkey",
     "Fiona",
     "Lightning McQueen",
     "Mater",
     "Sulley",
     "Mike Wazowski",
     "Boo",
     "WALL-E",
     "Remy",
     "Carl",
     "Russell",
     "Joy",
     "Sadness",
     "Po",
     "Toothless",
     "Hiccup",
     "Alex the Lion",
     "Gru",
     "Puss in Boots"
    ],
    "fakes": [
     "Birtle Fennwick",
     "Lulu Cobham"
    ],
    "facts": {
     "Bomb Voyage": "Bomb Voyage is the mime villain at the very start of The Incredibles.",
     "Mr. Ray": "Mr. Ray is the singing manta ray teacher in Finding Nemo."
    }
   },
   {
    "p": "Name a classic board game piece or token",
    "deep": [
     "Thimble",
     "Wheelbarrow",
     "Iron",
     "Boot",
     "Battleship",
     "Penguin",
     "Rubber Duck"
    ],
    "known": [
     "Dog",
     "Top Hat",
     "Race Car",
     "Car",
     "Cat",
     "Dinosaur",
     "T-Rex",
     "Pawn",
     "Knight",
     "Rook",
     "Bishop",
     "Queen",
     "King",
     "Checker",
     "Dice",
     "Meeple"
    ],
    "fakes": [
     "The Thimble Rook",
     "Pocket Watch"
    ],
    "facts": {
     "Thimble": "Monopoly retired the thimble token in 2017 after a fan vote."
    }
   },
   {
    "p": "Name a famous horse (real or fictional)",
    "deep": [
     "Seabiscuit",
     "Phar Lap",
     "Bucephalus",
     "Trigger",
     "Silver",
     "Shadowfax",
     "Black Beauty"
    ],
    "known": [
     "Secretariat",
     "American Pharoah",
     "Mr. Ed",
     "Spirit",
     "Maximus",
     "Bullseye",
     "Pegasus",
     "Seattle Slew",
     "Man o' War",
     "War Admiral",
     "Justify",
     "Rich Strike",
     "Epona",
     "Roach",
     "Applejack",
     "Rainbow Dash",
     "Twilight Sparkle"
    ],
    "fakes": [
     "Thunder Kettle",
     "Gallant Brigadier"
    ],
    "facts": {
     "Bucephalus": "Bucephalus was Alexander the Great's horse, and Alexander named a city after him."
    }
   },
   {
    "p": "Name a famous fictional ship or spaceship",
    "deep": [
     "Nostromo",
     "Serenity",
     "Pequod",
     "Nautilus",
     "Event Horizon",
     "Hispaniola",
     "Discovery One"
    ],
    "known": [
     "Millennium Falcon",
     "Enterprise",
     "USS Enterprise",
     "Black Pearl",
     "Flying Dutchman",
     "Death Star",
     "TARDIS",
     "Titanic",
     "Planet Express Ship",
     "Normandy",
     "Galactica",
     "Going Merry",
     "Thousand Sunny",
     "Jolly Roger",
     "Star Destroyer",
     "Bebop",
     "Rocinante",
     "Orca",
     "Andromeda"
    ],
    "fakes": [
     "The Starling Vale",
     "HMS Wraithmore"
    ],
    "facts": {
     "Pequod": "The Pequod is Captain Ahab's whaling ship in Moby-Dick."
    }
   },
   {
    "p": "Name a TV sitcom family",
    "deep": [
     "The Bundys",
     "The Conners",
     "The Bluths",
     "The Huxtables",
     "The Tanners",
     "The Bradys",
     "The Heffernans"
    ],
    "known": [
     "The Simpsons",
     "The Griffins",
     "The Belchers",
     "The Dunphys",
     "The Pritchetts",
     "The Goldbergs",
     "The Hecks",
     "The Bankses",
     "The Winslows",
     "The Keatons",
     "The Seavers",
     "The Cleavers",
     "The Partridges",
     "The Munsters",
     "The Addams Family",
     "The Flintstones",
     "The Jetsons",
     "The Johnsons"
    ],
    "fakes": [
     "The Pembertons",
     "The Hollisters"
    ],
    "facts": {
     "The Bluths": "The Bluths of Arrested Development lived in a model home and kept a staircase car at the airport."
    }
   },
   {
    "p": "Name a famous fictional school",
    "deep": [
     "Bayside High",
     "Sunnydale High",
     "Ridgemont High",
     "Shermer High",
     "Xavier's School",
     "Rydell High",
     "Degrassi"
    ],
    "known": [
     "Hogwarts",
     "East High",
     "Springfield Elementary",
     "Monsters University",
     "North Shore High",
     "Greendale",
     "Hill Valley High",
     "West Beverly",
     "Sweet Valley High",
     "Hawkins High",
     "Wayside School",
     "Nevermore Academy",
     "Rushmore",
     "UA High",
     "Beacon Hills High"
    ],
    "fakes": [
     "Cedar Eskdale Prep",
     "Westbrook Academy"
    ],
    "facts": {
     "Shermer High": "Shermer High is the school from several John Hughes movies, including The Breakfast Club."
    }
   },
   {
    "p": "Name a famous fictional sword",
    "deep": [
     "Glamdring",
     "Narsil",
     "Longclaw",
     "Needle",
     "Ice",
     "Durendal",
     "Sting"
    ],
    "known": [
     "Excalibur",
     "Master Sword",
     "Lightsaber",
     "Buster Sword",
     "Andúril",
     "Gryffindor's Sword",
     "Sword of Gryffindor",
     "Kusanagi",
     "Zangetsu",
     "Oathkeeper",
     "Dragonslayer",
     "Soul Edge",
     "Keyblade"
    ],
    "fakes": [
     "Morrowbane",
     "Thessalyn"
    ],
    "facts": {
     "Durendal": "Durendal was the legendary sword of Roland in medieval French poems, and a sword stuck in a cliff in Rocamadour is said to be it."
    }
   },
   {
    "p": "Name a classic arcade game",
    "deep": [
     "Tempest",
     "Joust",
     "Robotron 2084",
     "Defender",
     "Gauntlet",
     "BurgerTime",
     "Rampage"
    ],
    "known": [
     "Pac-Man",
     "Ms. Pac-Man",
     "Space Invaders",
     "Galaga",
     "Donkey Kong",
     "Asteroids",
     "Frogger",
     "Centipede",
     "Street Fighter",
     "Mortal Kombat",
     "Pong",
     "Tetris",
     "Dig Dug",
     "Q*bert",
     "Tron",
     "NBA Jam",
     "Dance Dance Revolution",
     "Skee-Ball",
     "Whac-A-Mole",
     "Teenage Mutant Ninja Turtles"
    ],
    "fakes": [
     "Laser Badger",
     "Moon Patrol Rush"
    ],
    "facts": {
     "BurgerTime": "In BurgerTime you play a chef named Peter Pepper running from killer hot dogs and pickles."
    }
   },
   {
    "p": "Name a famous fictional pet or animal sidekick",
    "deep": [
     "K-9",
     "Goddard",
     "Muffit",
     "Appa",
     "Momo",
     "Hei Hei"
    ],
    "known": [
     "Hedwig",
     "Scabbers",
     "Abu",
     "Pascal",
     "Flounder",
     "Meeko",
     "Rajah",
     "Nibbler",
     "Santa's Little Helper",
     "Snowball",
     "Odie",
     "Toothless",
     "Dogmatix",
     "Slinky Dog",
     "Buster",
     "Dug",
     "Gromit",
     "Snoopy",
     "Sven",
     "Olaf"
    ],
    "fakes": [
     "Sprocket",
     "Bolto"
    ],
    "facts": {
     "Goddard": "Goddard is Jimmy Neutron's robot dog, who can turn into a plane."
    }
   },
   {
    "p": "Name a famous fictional villain",
    "deep": [
     "Hans Gruber",
     "Nurse Ratched",
     "Judge Doom",
     "Hannibal Lecter",
     "Annie Wilkes",
     "The Grand High Witch",
     "Agent Smith"
    ],
    "known": [
     "Darth Vader",
     "Joker",
     "Voldemort",
     "Thanos",
     "Bowser",
     "Scar",
     "Ursula",
     "Maleficent",
     "Jafar",
     "Gaston",
     "Cruella",
     "Lex Luthor",
     "Magneto",
     "Loki",
     "Green Goblin",
     "Sauron",
     "Freddy Krueger",
     "Jason",
     "Michael Myers",
     "Darth Maul",
     "The Emperor",
     "Palpatine",
     "Hades",
     "Captain Hook",
     "Dracula"
    ],
    "fakes": [
     "Baron Vexmoor",
     "Lady Corvina Ash"
    ],
    "facts": {
     "Judge Doom": "Judge Doom is the villain of Who Framed Roger Rabbit, and his weapon is a toon-melting goo called 'the Dip.'"
    }
   },
   {
    "p": "Name a famous magician or illusionist",
    "deep": [
     "Harry Blackstone",
     "Doug Henning",
     "Ricky Jay",
     "Siegfried & Roy",
     "Penn & Teller",
     "Dai Vernon",
     "Jean Eugène Robert-Houdin"
    ],
    "known": [
     "Houdini",
     "Harry Houdini",
     "David Copperfield",
     "David Blaine",
     "Criss Angel",
     "Dynamo",
     "Shin Lim",
     "Lance Burton",
     "The Amazing Randi",
     "Gandalf",
     "Merlin",
     "Zach King",
     "Justin Willman"
    ],
    "fakes": [
     "Lorenzo Vale",
     "The Great Hollister"
    ],
    "facts": {
     "Jean Eugène Robert-Houdin": "Harry Houdini named himself after the French magician Jean Eugène Robert-Houdin."
    }
   },
   {
    "p": "Name a famous fictional city or town",
    "deep": [
     "Twin Peaks",
     "Pawnee",
     "Stars Hollow",
     "Derry",
     "Castle Rock",
     "Bikini Bottom",
     "South Park"
    ],
    "known": [
     "Gotham",
     "Gotham City",
     "Metropolis",
     "Springfield",
     "Hogsmeade",
     "Hill Valley",
     "Hawkins",
     "Bedrock",
     "Quahog",
     "Townsville",
     "Zootopia",
     "Emerald City",
     "Atlantis",
     "Wakanda",
     "Rivendell",
     "Hogwarts",
     "Narnia",
     "Neverland",
     "Whoville",
     "Smallville",
     "Riverdale",
     "Sunnydale",
     "Mayberry",
     "Scranton"
    ],
    "fakes": [
     "Willow Bend",
     "Port Hollister"
    ],
    "facts": {
     "Pawnee": "Pawnee, Indiana, from Parks and Recreation, has a famous miniature horse named Li'l Sebastian."
    }
   },
   {
    "p": "Name a famous puppet",
    "deep": [
     "Lamb Chop",
     "Howdy Doody",
     "Madame",
     "Topo Gigio",
     "Emu"
    ],
    "known": [
     "Kermit",
     "Elmo",
     "Big Bird",
     "Pinocchio",
     "Miss Piggy",
     "Fozzie",
     "Cookie Monster",
     "Oscar",
     "Grover",
     "Alf",
     "Yoda",
     "Mr. Snuffleupagus",
     "Daniel Tiger",
     "King Friday",
     "Triumph the Insult Comic Dog",
     "Chucky",
     "Slappy",
     "Gonzo",
     "Animal",
     "Rowlf"
    ],
    "fakes": [
     "Sir Wiggles",
     "Patches McGee"
    ],
    "facts": {
     "Lamb Chop": "Lamb Chop was a sock puppet run by Shari Lewis, and she even testified before Congress with her."
    }
   },
   {
    "p": "Name a classic toy",
    "deep": [
     "Lite-Brite",
     "Spirograph",
     "Stretch Armstrong",
     "Lincoln Logs",
     "View-Master",
     "Tinkertoys",
     "Shrinky Dinks"
    ],
    "known": [
     "Barbie",
     "LEGO",
     "Slinky",
     "Etch A Sketch",
     "Hot Wheels",
     "Rubik's Cube",
     "Yo-Yo",
     "Play-Doh",
     "Furby",
     "Tamagotchi",
     "Beanie Babies",
     "Teddy Bear",
     "Mr. Potato Head",
     "Easy-Bake Oven",
     "G.I. Joe",
     "Silly Putty",
     "Hula Hoop",
     "Frisbee",
     "Nerf",
     "Cabbage Patch Kids",
     "Bop It",
     "Tickle Me Elmo",
     "Jenga",
     "Lego"
    ],
    "fakes": [
     "Twirl-a-Tron",
     "Bounce Bonnet"
    ],
    "facts": {
     "Shrinky Dinks": "Shrinky Dinks were invented in 1973 by two moms in Wisconsin, using plastic that shrinks in the oven.",
     "Stretch Armstrong": "Stretch Armstrong was filled with corn syrup gel, which is why he stretched and slowly went back to shape."
    }
   },
   {
    "p": "Name a famous cereal mascot",
    "deep": [
     "Quisp",
     "King Vitaman",
     "Sir Grapefellow",
     "Dig 'Em",
     "Chip the Wolf",
     "Sonny the Cuckoo Bird"
    ],
    "known": [
     "Tony the Tiger",
     "Toucan Sam",
     "Lucky the Leprechaun",
     "Cap'n Crunch",
     "Trix Rabbit",
     "Snap Crackle Pop",
     "Count Chocula",
     "Franken Berry",
     "Boo Berry",
     "Honey Nut Cheerios Bee",
     "Buzz the Bee",
     "Cookie Crisp Wolf",
     "Fred and Barney",
     "Sonny",
     "Snap"
    ],
    "fakes": [
     "Fawley Crunchley",
     "Barnaby Bran"
    ],
    "facts": {
     "Sir Grapefellow": "Sir Grapefellow was a 1970s cereal mascot, a grape-flavored WWI flying ace."
    }
   },
   {
    "p": "Name a famous mascot of a sports team",
    "deep": [
     "Gritty",
     "Youppi!",
     "Mr. Met",
     "The Phillie Phanatic",
     "Stanford Tree",
     "Bernie Brewer",
     "Rocky the Mountain Lion"
    ],
    "known": [
     "Benny the Bull",
     "Clutch",
     "Rocky",
     "Wally the Green Monster",
     "The Famous Chicken",
     "San Diego Chicken",
     "Rameses",
     "Bucky Badger",
     "Sparty",
     "Brutus Buckeye",
     "Mike the Tiger",
     "Smokey",
     "Uga",
     "Aubie",
     "Hairy Dawg",
     "Big Red",
     "Otto the Orange",
     "Herbie Husker"
    ],
    "fakes": [
     "Rumbles the Ram-Bear",
     "Glenroy Clatter"
    ],
    "facts": {
     "Gritty": "Gritty, the Philadelphia Flyers' fuzzy orange mascot, debuted in 2018 and instantly became an internet legend.",
     "Stanford Tree": "Stanford's mascot is a tree, and students redesign the costume every year."
    }
   },
   {
    "p": "Name a classic movie monster",
    "deep": [
     "The Creature from the Black Lagoon",
     "The Blob",
     "Them!",
     "Mothra",
     "The Fly",
     "Gamera"
    ],
    "known": [
     "Godzilla",
     "King Kong",
     "Frankenstein",
     "Dracula",
     "The Wolfman",
     "The Mummy",
     "The Invisible Man",
     "Bigfoot",
     "The Thing",
     "Alien",
     "Predator",
     "Jaws",
     "Chucky",
     "Pennywise",
     "Gremlins",
     "Rodan",
     "Swamp Thing",
     "Cloverfield"
    ],
    "fakes": [
     "The Marsh Wraith",
     "The Ice Colossus"
    ],
    "facts": {
     "Gamera": "Gamera is a giant flying turtle who started as Godzilla's rival and became a friend to children."
    }
   },
   {
    "p": "Name an instrument in a rock or jazz band",
    "deep": [
     "Hammond Organ",
     "Upright Bass",
     "Vibraphone",
     "Pedal Steel",
     "Melodica",
     "Talk Box",
     "Clavinet"
    ],
    "known": [
     "Guitar",
     "Electric Guitar",
     "Bass",
     "Drums",
     "Piano",
     "Keyboard",
     "Saxophone",
     "Trumpet",
     "Trombone",
     "Synth",
     "Synthesizer",
     "Harmonica",
     "Tambourine",
     "Cowbell",
     "Organ",
     "Clarinet",
     "Acoustic Guitar"
    ],
    "fakes": [
     "Strumbone",
     "Bellowharp"
    ],
    "facts": {
     "Talk Box": "A talk box sends a guitar's sound through a tube into the player's mouth, so the guitar seems to talk."
    }
   },
   {
    "p": "Name a famous band from the 1960s",
    "deep": [
     "The Zombies",
     "Love",
     "The Byrds",
     "Buffalo Springfield",
     "The Kinks",
     "The Animals",
     "Moby Grape"
    ],
    "known": [
     "The Beatles",
     "The Rolling Stones",
     "The Beach Boys",
     "The Doors",
     "The Who",
     "Led Zeppelin",
     "The Monkees",
     "The Supremes",
     "Jefferson Airplane",
     "Grateful Dead",
     "Creedence Clearwater Revival",
     "The Mamas & the Papas",
     "Simon & Garfunkel",
     "The Temptations",
     "Pink Floyd",
     "Cream",
     "The Jackson 5",
     "The Velvet Underground",
     "The Four Seasons"
    ],
    "fakes": [
     "The Hurlock Hours",
     "Velvet Harbor"
    ],
    "facts": {
     "Love": "Love was a real 1960s Los Angeles band, and their album Forever Changes is considered a classic.",
     "Moby Grape": "Moby Grape's label released five singles from their first album on the same day, which backfired."
    }
   },
   {
    "p": "Name a famous meme",
    "deep": [
     "Doge",
     "Bad Luck Brian",
     "Trollface",
     "Nyan Cat",
     "Ermahgerd",
     "Dramatic Chipmunk",
     "Keyboard Cat"
    ],
    "known": [
     "Rickroll",
     "Distracted Boyfriend",
     "Grumpy Cat",
     "This Is Fine",
     "Woman Yelling at Cat",
     "Harambe",
     "Pepe",
     "Success Kid",
     "Shrek",
     "Stonks",
     "Drake Hotline Bling",
     "Galaxy Brain",
     "Surprised Pikachu",
     "Chad",
     "Big Chungus",
     "Sigma",
     "Skibidi Toilet",
     "Hide the Pain Harold",
     "Bernie Mittens"
    ],
    "fakes": [
     "Angry Pancake",
     "Confused Moose"
    ],
    "facts": {
     "Keyboard Cat": "Keyboard Cat was filmed in 1984, decades before it became a meme."
    }
   },
   {
    "p": "Name a famous fictional sports team",
    "deep": [
     "Hickory Huskers",
     "Monstars",
     "Tune Squad",
     "Mighty Ducks",
     "Bad News Bears",
     "AFC Richmond",
     "Charlestown Chiefs"
    ],
    "known": [
     "Shelbyville Shelbyvillians",
     "Springfield Isotopes",
     "East High Wildcats",
     "Rockford Peaches",
     "Dillon Panthers",
     "SCLSU Mud Dogs",
     "Gryffindor Quidditch Team",
     "Average Joe's",
     "Globo Gym Purple Cobras",
     "Smallville Crows"
    ],
    "fakes": [
     "Brookfield Thunderhawks",
     "Lakeside Muskrats"
    ],
    "facts": {
     "Charlestown Chiefs": "The Charlestown Chiefs are the brawling minor-league hockey team from the 1977 movie Slap Shot."
    }
   },
   {
    "p": "Name a famous talking animal in a movie or show",
    "deep": [
     "Babe",
     "Mr. Ed",
     "Francis the Talking Mule",
     "Salem",
     "Brian Griffin",
     "Gloria",
     "Wilbur"
    ],
    "known": [
     "Donkey",
     "Puss in Boots",
     "Garfield",
     "Scooby-Doo",
     "Dory",
     "Nemo",
     "Simba",
     "Timon",
     "Pumbaa",
     "Sebastian",
     "Mushu",
     "Zazu",
     "Stuart Little",
     "Ted",
     "Rocket",
     "Paddington",
     "Bugs Bunny",
     "Mickey Mouse",
     "Dug",
     "Remy",
     "Po",
     "Marty",
     "Alex"
    ],
    "fakes": [
     "Ilsley Hoot",
     "Kentmere Wiggles"
    ],
    "facts": {
     "Francis the Talking Mule": "Francis the Talking Mule starred in seven movies in the 1950s."
    }
   },
   {
    "p": "Name a famous fictional pirate",
    "deep": [
     "Long John Silver",
     "Captain Flint",
     "Dread Pirate Roberts",
     "Monkey D. Luffy",
     "Captain Barbossa",
     "Guybrush Threepwood",
     "Redbeard"
    ],
    "known": [
     "Captain Hook",
     "Jack Sparrow",
     "Captain Jack Sparrow",
     "Blackbeard",
     "Davy Jones",
     "Smee",
     "Pirate Captain",
     "Captain Crunch",
     "Hook",
     "Luffy",
     "Zoro",
     "Elizabeth Swann",
     "Captain Morgan"
    ],
    "fakes": [
     "Captain Saltbarrow",
     "Iron Meg Thistle"
    ],
    "facts": {
     "Guybrush Threepwood": "Guybrush Threepwood, hero of The Secret of Monkey Island, got his name from the art file called 'guy.brush.'"
    }
   },
   {
    "p": "Name a famous fictional dragon",
    "deep": [
     "Smaug",
     "Falkor",
     "Norbert",
     "Elliott",
     "Puff",
     "Drogon",
     "Haku"
    ],
    "known": [
     "Toothless",
     "Mushu",
     "Spyro",
     "Charizard",
     "Shenron",
     "Maleficent",
     "Dragonite",
     "Viserion",
     "Rhaegal",
     "Saphira",
     "Elliot",
     "Dragon",
     "Godzilla",
     "Ridley",
     "Alduin",
     "Bahamut",
     "Fafnir"
    ],
    "fakes": [
     "Loxley Thornwick",
     "Vasharak"
    ],
    "facts": {
     "Falkor": "Falkor is the 'luckdragon' from The NeverEnding Story, who looks more like a giant flying dog."
    }
   },
   {
    "p": "Name a type of dance from a music video craze",
    "deep": [
     "The Running Man",
     "The Roger Rabbit",
     "The Carlton",
     "The Stanky Leg",
     "The Soulja Boy",
     "The Harlem Shake"
    ],
    "known": [
     "The Macarena",
     "The Floss",
     "The Dab",
     "Gangnam Style",
     "The Whip",
     "Nae Nae",
     "The Dougie",
     "The Cupid Shuffle",
     "The Electric Slide",
     "Cha Cha Slide",
     "The Moonwalk",
     "The Worm",
     "The Robot",
     "The Sprinkler",
     "Thriller",
     "Single Ladies",
     "Renegade",
     "The Griddy",
     "Hit the Quan",
     "The Wobble"
    ],
    "fakes": [
     "The Toaster Twist",
     "The Kangaroo Kick"
    ],
    "facts": {
     "The Carlton": "The Carlton comes from Carlton Banks on The Fresh Prince of Bel-Air, dancing to Tom Jones."
    }
   },
   {
    "p": "Name a famous comedian (stand-up)",
    "deep": [
     "Steven Wright",
     "Mitch Hedberg",
     "Andy Kaufman",
     "Phyllis Diller",
     "Moms Mabley",
     "Richard Pryor",
     "Lenny Bruce"
    ],
    "known": [
     "Kevin Hart",
     "Dave Chappelle",
     "Chris Rock",
     "Jerry Seinfeld",
     "Eddie Murphy",
     "Robin Williams",
     "George Carlin",
     "Ali Wong",
     "John Mulaney",
     "Bill Burr",
     "Jim Gaffigan",
     "Sebastian Maniscalco",
     "Nate Bargatze",
     "Matt Rife",
     "Amy Schumer",
     "Louis CK",
     "Steve Martin",
     "Ellen DeGeneres",
     "Adam Sandler",
     "Tom Segura",
     "Bert Kreischer",
     "Gabriel Iglesias",
     "Larry the Cable Guy",
     "Jeff Foxworthy"
    ],
    "fakes": [
     "Danny Pelligrew",
     "Marla Vance"
    ],
    "facts": {
     "Steven Wright": "Steven Wright is known for his dead-pan one-liners, like 'I have a large seashell collection, which I keep scattered on beaches all over the world.'"
    }
   },
   {
    "p": "Name a classic TV game show",
    "deep": [
     "Supermarket Sweep",
     "Press Your Luck",
     "Double Dare",
     "Legends of the Hidden Temple",
     "Card Sharks",
     "Match Game",
     "Lingo"
    ],
    "known": [
     "Jeopardy",
     "Wheel of Fortune",
     "The Price Is Right",
     "Family Feud",
     "Who Wants to Be a Millionaire",
     "Deal or No Deal",
     "Let's Make a Deal",
     "Hollywood Squares",
     "Password",
     "Pyramid",
     "Survivor",
     "Minute to Win It",
     "Wipeout",
     "The Weakest Link",
     "Are You Smarter Than a 5th Grader",
     "Name That Tune",
     "The Newlywed Game"
    ],
    "fakes": [
     "Spin or Stop",
     "Mystery Mansion Dash"
    ],
    "facts": {
     "Press Your Luck": "In 1984, Michael Larson memorized the 'random' board on Press Your Luck and won over $110,000."
    }
   },
   {
    "p": "Name a famous sci-fi alien",
    "deep": [
     "Kang and Kodos",
     "Marvin the Martian",
     "The Thing",
     "Klaatu",
     "Gort",
     "Mork",
     "Twiki"
    ],
    "known": [
     "E.T.",
     "Yoda",
     "Chewbacca",
     "Spock",
     "Stitch",
     "Predator",
     "Xenomorph",
     "Alien",
     "ALF",
     "Groot",
     "Jabba",
     "Kodos",
     "Zim",
     "Invader Zim",
     "Doctor Who",
     "Grogu",
     "Baby Yoda",
     "Little Green Men"
    ],
    "fakes": [
     "Zorvak",
     "Bleepo"
    ],
    "facts": {
     "Kang and Kodos": "Kang and Kodos are the drooling one-eyed aliens who show up in nearly every Simpsons Halloween episode."
    }
   },
   {
    "p": "Name a famous fictional hotel or restaurant",
    "deep": [
     "The Overlook",
     "Fawlty Towers",
     "The Bates Motel",
     "The Grand Budapest",
     "Los Pollos Hermanos",
     "Monk's Café",
     "The Max"
    ],
    "known": [
     "The Krusty Krab",
     "Krusty Krab",
     "Central Perk",
     "Bob's Burgers",
     "The Leaky Cauldron",
     "Moe's Tavern",
     "Cheers",
     "Paddy's Pub",
     "Hotel Transylvania",
     "The Continental",
     "Chum Bucket",
     "MacLaren's",
     "Pizza Planet",
     "Luke's Diner",
     "The Peach Pit",
     "The Three Broomsticks",
     "Gusteau's"
    ],
    "fakes": [
     "The Mabry Inn",
     "Netherby Diner"
    ],
    "facts": {
     "The Overlook": "The Overlook Hotel in The Shining was inspired by the Stanley Hotel in Colorado, where Stephen King stayed in room 217."
    }
   },
   {
    "p": "Name a famous movie car",
    "deep": [
     "Eleanor",
     "Christine",
     "The Mystery Machine",
     "Ecto-1",
     "General Lee",
     "KITT",
     "Bluesmobile"
    ],
    "known": [
     "DeLorean",
     "Batmobile",
     "Herbie",
     "Lightning McQueen",
     "Mater",
     "Bumblebee",
     "Optimus Prime",
     "Mach 5",
     "The Love Bug",
     "Mr. Bean's Mini",
     "James Bond's Aston Martin",
     "Wagon Queen Family Truckster",
     "Fast and Furious Charger"
    ],
    "fakes": [
     "The Midnight Comet",
     "Oldfield Kestrel"
    ],
    "facts": {
     "Eleanor": "Eleanor is the 1967 Shelby Mustang from Gone in 60 Seconds, and car owners even won a legal fight over who controls the name."
    }
   },
   {
    "p": "Name a famous fictional candy or food",
    "deep": [
     "Everlasting Gobstopper",
     "Bertie Bott's Every Flavour Beans",
     "Lembas",
     "Scooby Snacks",
     "Soylent Green",
     "Krabby Patty",
     "Lickable Wallpaper"
    ],
    "known": [
     "Wonka Bar",
     "Butterbeer",
     "Chocolate Frogs",
     "Krabby Patties",
     "Duff Beer",
     "Squishee",
     "Big Kahuna Burger",
     "Tasty Wheat",
     "Snozzberries"
    ],
    "fakes": [
     "Moonmallow Clusters",
     "Glowberry Gum"
    ],
    "facts": {
     "Lembas": "Lembas is the elvish travel bread in The Lord of the Rings, and one bite could fill a grown man for a day."
    }
   },
   {
    "p": "Name a famous animated TV show",
    "deep": [
     "Daria",
     "Doug",
     "Rocko's Modern Life",
     "Ed, Edd n Eddy",
     "Courage the Cowardly Dog",
     "Animaniacs",
     "Gargoyles"
    ],
    "known": [
     "The Simpsons",
     "Family Guy",
     "SpongeBob",
     "SpongeBob SquarePants",
     "South Park",
     "Rick and Morty",
     "Futurama",
     "Bob's Burgers",
     "Avatar",
     "Adventure Time",
     "Phineas and Ferb",
     "Scooby-Doo",
     "Looney Tunes",
     "Tom and Jerry",
     "Rugrats",
     "Hey Arnold",
     "Dexter's Laboratory",
     "Powerpuff Girls",
     "Fairly OddParents",
     "Bluey",
     "Pokémon",
     "Teen Titans",
     "King of the Hill",
     "Arthur",
     "Gravity Falls"
    ],
    "fakes": [
     "Pinner Pickles",
     "The Mudlarks"
    ],
    "facts": {
     "Gargoyles": "Disney's Gargoyles was a surprisingly dark 1990s cartoon with several Star Trek actors in the voice cast."
    }
   },
   {
    "p": "Name a classic arcade or game mascot that's not a human",
    "deep": [
     "Bubsy",
     "Sparkster",
     "Gex",
     "Glover",
     "Conker",
     "Klonoa",
     "Croc"
    ],
    "known": [
     "Sonic",
     "Pac-Man",
     "Kirby",
     "Yoshi",
     "Pikachu",
     "Donkey Kong",
     "Crash Bandicoot",
     "Spyro",
     "Banjo",
     "Kazooie",
     "Sly Cooper",
     "Ratchet",
     "Knuckles",
     "Tails",
     "Bowser",
     "Toad",
     "Frogger",
     "Q*bert",
     "Diddy Kong",
     "Jak",
     "Daxter"
    ],
    "fakes": [
     "Zippo the Possum",
     "Turbo Tortuga"
    ],
    "facts": {
     "Glover": "Glover was a 1998 game where you play as a magic glove trying to save a kingdom by rolling a ball."
    }
   }
  ]
 },
 {
  "id": "games",
  "name": "Sports & Games",
  "desc": "Odd sports, Olympic history and game night",
  "prompts": [
   {
    "p": "Name an Olympic event (past or present)",
    "deep": [
     "Tug of War",
     "Live Pigeon Shooting",
     "Solo Synchronized Swimming",
     "Rope Climbing",
     "Motorboating",
     "Jeu de Paume",
     "Croquet"
    ],
    "fakes": [
     "Team Pole Vault",
     "Sack Racing"
    ],
    "known": [
     "Swimming",
     "Track",
     "Gymnastics",
     "Basketball",
     "Soccer",
     "Volleyball",
     "Tennis",
     "Boxing",
     "Wrestling",
     "Diving",
     "Rowing",
     "Cycling",
     "Fencing",
     "Archery",
     "Judo",
     "Taekwondo",
     "Skiing",
     "Snowboarding",
     "Curling",
     "Hockey",
     "Figure Skating",
     "Bobsled",
     "Luge",
     "Skeleton",
     "Biathlon",
     "Surfing",
     "Skateboarding",
     "Golf",
     "Rugby",
     "Handball",
     "Water Polo",
     "Weightlifting",
     "Sailing",
     "Triathlon",
     "Marathon",
     "Badminton",
     "Table Tennis",
     "Breaking",
     "100m"
    ],
    "facts": {
     "Tug of War": "Tug of war was an Olympic sport from 1900 to 1920.",
     "Live Pigeon Shooting": "Live pigeon shooting was held at the 1900 Paris Olympics, the only time it was ever an event."
    }
   },
   {
    "p": "Name a weird sport",
    "deep": [
     "Chess Boxing",
     "Sepak Takraw",
     "Bossaball",
     "Toe Wrestling",
     "Wife Carrying",
     "Bog Snorkelling",
     "Underwater Hockey"
    ],
    "fakes": [
     "Ladder Tennis",
     "Ostrich Fencing"
    ],
    "known": [
     "Quidditch",
     "Curling",
     "Pickleball",
     "Cornhole",
     "Dodgeball",
     "Kickball",
     "Lacrosse",
     "Cricket",
     "Jai Alai",
     "Ultimate Frisbee",
     "Disc Golf",
     "Spikeball",
     "Cheese Rolling",
     "Kabaddi",
     "Hurling"
    ],
    "facts": {
     "Chess Boxing": "Chess boxing alternates rounds of chess and boxing. You can win by checkmate or knockout.",
     "Wife Carrying": "Wife carrying started in Finland, and the winner gets the wife's weight in beer."
    }
   },
   {
    "p": "Name a sport played on a court",
    "deep": [
     "Korfball",
     "Sepak Takraw",
     "Fives",
     "Real Tennis",
     "Padel",
     "Jai Alai"
    ],
    "fakes": [
     "Spindleball",
     "Flintball"
    ],
    "known": [
     "Basketball",
     "Tennis",
     "Volleyball",
     "Badminton",
     "Pickleball",
     "Squash",
     "Racquetball",
     "Handball",
     "Dodgeball",
     "Netball",
     "Futsal",
     "Four Square"
    ],
    "facts": {
     "Korfball": "Korfball is a Dutch sport like basketball, played with mixed teams of men and women.",
     "Real Tennis": "Real tennis is the original indoor version of tennis that kings like Henry VIII played."
    }
   },
   {
    "p": "Name an Olympic host city",
    "deep": [
     "Chamonix",
     "Antwerp",
     "St. Moritz",
     "Squaw Valley",
     "Garmisch-Partenkirchen",
     "Cortina d'Ampezzo"
    ],
    "fakes": [
     "Lucerne",
     "Davos"
    ],
    "known": [
     "Los Angeles",
     "LA",
     "Paris",
     "London",
     "Tokyo",
     "Beijing",
     "Rio",
     "Rio de Janeiro",
     "Athens",
     "Sydney",
     "Atlanta",
     "Barcelona",
     "Seoul",
     "Moscow",
     "Montreal",
     "Munich",
     "Mexico City",
     "Rome",
     "Berlin",
     "Stockholm",
     "Amsterdam",
     "Helsinki",
     "Melbourne",
     "Salt Lake City",
     "Vancouver",
     "Sochi",
     "PyeongChang",
     "Turin",
     "Torino",
     "Nagano",
     "Lillehammer",
     "Calgary",
     "Sarajevo",
     "Sapporo",
     "Innsbruck",
     "Grenoble",
     "Milan",
     "Brisbane",
     "Lake Placid",
     "St. Louis",
     "Albertville",
     "Oslo"
    ],
    "facts": {
     "Squaw Valley": "Squaw Valley in California hosted the 1960 Winter Olympics. It's now called Palisades Tahoe."
    }
   },
   {
    "p": "Name a college mascot",
    "deep": [
     "Banana Slugs",
     "Anteaters",
     "Boll Weevils",
     "Fighting Artichokes",
     "Stormy Petrels",
     "Poets",
     "Geoducks",
     "Purple Cows"
    ],
    "fakes": [
     "Fighting Turnips",
     "Raging Pelicans"
    ],
    "known": [
     "Bulldogs",
     "Tigers",
     "Wildcats",
     "Eagles",
     "Bears",
     "Lions",
     "Broncos",
     "Ducks",
     "Beavers",
     "Gators",
     "Longhorns",
     "Buckeyes",
     "Wolverines",
     "Spartans",
     "Trojans",
     "Huskies",
     "Cougars",
     "Aggies",
     "Crimson Tide",
     "Sooners",
     "Jayhawks",
     "Tar Heels",
     "Blue Devils",
     "Hoosiers",
     "Badgers",
     "Hawkeyes",
     "Seminoles",
     "Hurricanes",
     "Volunteers",
     "Vandals",
     "Bengals"
    ],
    "facts": {
     "Banana Slugs": "UC Santa Cruz's mascot is the banana slug, a bright yellow slug from the redwood forests.",
     "Fighting Artichokes": "Scottsdale Community College's students voted for the Fighting Artichokes as a protest, and it stuck."
    }
   },
   {
    "p": "Name a board game",
    "deep": [
     "Twilight Imperium",
     "Agricola",
     "Crokinole",
     "Tigris & Euphrates",
     "Brass: Birmingham",
     "Wingspan"
    ],
    "fakes": [
     "Sheep Tycoon Deluxe",
     "Merchants of Quill"
    ],
    "known": [
     "Monopoly",
     "Chess",
     "Checkers",
     "Scrabble",
     "Clue",
     "Risk",
     "Sorry",
     "Candy Land",
     "Life",
     "The Game of Life",
     "Chutes and Ladders",
     "Catan",
     "Settlers of Catan",
     "Battleship",
     "Trouble",
     "Operation",
     "Guess Who",
     "Connect Four",
     "Ticket to Ride",
     "Pandemic",
     "Carcassonne",
     "Azul",
     "Mancala",
     "Backgammon",
     "Go",
     "Stratego"
    ],
    "facts": {
     "Crokinole": "Crokinole is a Canadian flicking game played on a round wooden board."
    }
   },
   {
    "p": "Name a playground game",
    "deep": [
     "Butts Up",
     "Ghost in the Graveyard",
     "Kick the Can",
     "What Time Is It Mr. Fox",
     "Spud",
     "Sharks and Minnows"
    ],
    "fakes": [
     "Gopher Ball",
     "Moon Hopper"
    ],
    "known": [
     "Tag",
     "Freeze Tag",
     "Hide and Seek",
     "Hopscotch",
     "Four Square",
     "Red Rover",
     "Dodgeball",
     "Kickball",
     "Tetherball",
     "Jump Rope",
     "Double Dutch",
     "Duck Duck Goose",
     "Red Light Green Light",
     "Simon Says",
     "Capture the Flag",
     "Wall Ball",
     "Marbles",
     "Jacks",
     "Hot Lava",
     "Floor is Lava",
     "Cops and Robbers",
     "Monkey Bars",
     "Mother May I",
     "Tug of War",
     "Chain Tag",
     "Sardines",
     "Hand Clap Games",
     "Ring Around the Rosie",
     "London Bridge",
     "Lava Monster",
     "Gaga Ball",
     "Tic Tac Toe"
    ],
    "facts": {
     "Butts Up": "In butts up, whoever messes up has to stand against a wall while others throw a ball at them."
    }
   },
   {
    "p": "Name a video game console",
    "deep": [
     "Virtual Boy",
     "Atari Jaguar",
     "3DO",
     "TurboGrafx-16",
     "N-Gage",
     "Ouya",
     "Vectrex",
     "Apple Pippin"
    ],
    "fakes": [
     "Atari Comet",
     "Nintendo Pulse"
    ],
    "known": [
     "PlayStation",
     "PS1",
     "PS2",
     "PS3",
     "PS4",
     "PS5",
     "Xbox",
     "Xbox 360",
     "Xbox One",
     "Xbox Series X",
     "Nintendo Switch",
     "Switch",
     "Switch 2",
     "Wii",
     "Wii U",
     "GameCube",
     "Nintendo 64",
     "N64",
     "NES",
     "SNES",
     "Game Boy",
     "Game Boy Advance",
     "DS",
     "3DS",
     "Sega Genesis",
     "Dreamcast",
     "Sega Saturn",
     "Atari 2600",
     "PSP",
     "PS Vita",
     "Steam Deck",
     "Neo Geo"
    ],
    "facts": {
     "Virtual Boy": "Nintendo's Virtual Boy only showed red and black, and it was discontinued within a year."
    }
   },
   {
    "p": "Name a card game",
    "deep": [
     "Cribbage",
     "Euchre",
     "Pinochle",
     "Canasta",
     "Skat",
     "Bezique",
     "Sheepshead"
    ],
    "known": [
     "Poker",
     "Blackjack",
     "Uno",
     "Go Fish",
     "War",
     "Solitaire",
     "Spades",
     "Hearts",
     "Rummy",
     "Gin Rummy",
     "Crazy Eights",
     "Old Maid",
     "Bridge",
     "Spit",
     "Speed",
     "Slapjack",
     "Egyptian Ratscrew",
     "Texas Hold'em",
     "Baccarat",
     "Cheat",
     "President",
     "Exploding Kittens",
     "Phase 10",
     "Skip-Bo"
    ],
    "fakes": [
     "Kettlebridge",
     "Three-Card Wexford"
    ],
    "facts": {
     "Sheepshead": "Sheepshead is a card game so popular in Wisconsin that it's played in tournaments there."
    }
   },
   {
    "p": "Name a type of yoga pose",
    "deep": [
     "Firefly",
     "Crow",
     "Eagle",
     "Pigeon",
     "Happy Baby",
     "Fish",
     "Plow"
    ],
    "known": [
     "Downward Dog",
     "Child's Pose",
     "Warrior",
     "Warrior One",
     "Warrior Two",
     "Tree",
     "Cobra",
     "Mountain",
     "Corpse",
     "Savasana",
     "Cat Cow",
     "Bridge",
     "Triangle",
     "Boat",
     "Chair",
     "Plank",
     "Lotus",
     "Upward Dog",
     "Camel",
     "Half Moon",
     "Headstand",
     "Wheel"
    ],
    "fakes": [
     "Sleeping Otter",
     "Rowntree Fold"
    ],
    "facts": {
     "Happy Baby": "Happy Baby pose really is named for how babies grab their feet while lying on their backs."
    }
   },
   {
    "p": "Name a skateboarding or snowboarding trick",
    "deep": [
     "Impossible",
     "Hardflip",
     "Benihana",
     "Casper",
     "Method",
     "Japan Air",
     "Rodeo"
    ],
    "known": [
     "Ollie",
     "Kickflip",
     "Heelflip",
     "Shuvit",
     "Pop Shove-It",
     "Grind",
     "50-50",
     "Boardslide",
     "Manual",
     "Nollie",
     "Tre Flip",
     "360 Flip",
     "900",
     "Indy",
     "McTwist",
     "Backside Air",
     "Frontside 180",
     "Rail Slide",
     "Drop In",
     "Fakie"
    ],
    "fakes": [
     "Stanwick Flip",
     "Backside Tumbleroll"
    ],
    "facts": {
     "Benihana": "The Benihana skate trick is named after the Japanese steakhouse chain."
    }
   },
   {
    "p": "Name a position in a sport",
    "deep": [
     "Libero",
     "Silly Point",
     "Sweeper",
     "Tight Head Prop",
     "Rover",
     "Nose Tackle",
     "Hooker"
    ],
    "known": [
     "Quarterback",
     "Pitcher",
     "Catcher",
     "Shortstop",
     "Goalie",
     "Goalkeeper",
     "Point Guard",
     "Center",
     "Forward",
     "Defense",
     "Wide Receiver",
     "Running Back",
     "Linebacker",
     "Striker",
     "Midfielder",
     "Left Wing",
     "Right Wing",
     "First Base",
     "Outfield",
     "Setter",
     "Kicker",
     "Punter",
     "Shooting Guard",
     "Small Forward",
     "Power Forward",
     "Tight End",
     "Safety",
     "Cornerback"
    ],
    "fakes": [
     "Back Sentry",
     "Deep Rover-Guard"
    ],
    "facts": {
     "Silly Point": "In cricket, 'silly point' is a real fielding position, called silly because it's dangerously close to the batter."
    }
   },
   {
    "p": "Name a famous racehorse or Triple Crown winner",
    "deep": [
     "Sir Barton",
     "Gallant Fox",
     "Omaha",
     "Whirlaway",
     "Count Fleet",
     "Assault",
     "Citation"
    ],
    "known": [
     "Secretariat",
     "Seabiscuit",
     "American Pharoah",
     "Justify",
     "Seattle Slew",
     "Affirmed",
     "War Admiral",
     "Man o' War",
     "Rich Strike",
     "California Chrome",
     "Funny Cide",
     "Smarty Jones",
     "Barbaro",
     "Zenyatta"
    ],
    "fakes": [
     "Varden Crown",
     "Sir Gallowmere"
    ],
    "facts": {
     "Sir Barton": "Sir Barton won the first Triple Crown in 1919, before it was even called the Triple Crown."
    }
   },
   {
    "p": "Name a game you play with dice",
    "deep": [
     "Farkle",
     "Liar's Dice",
     "Bunco",
     "Ship Captain and Crew",
     "Pig",
     "Craps",
     "Shut the Box"
    ],
    "known": [
     "Yahtzee",
     "Monopoly",
     "Backgammon",
     "Sorry",
     "Trouble",
     "Parcheesi",
     "Boggle",
     "Risk",
     "Catan",
     "Dungeons & Dragons",
     "Chutes and Ladders",
     "Candy Land",
     "Left Right Center",
     "Qwixx",
     "Tenzi",
     "Snakes and Ladders",
     "Ludo",
     "Can't Stop"
    ],
    "fakes": [
     "Wickham Sixes",
     "Brass Knucklebones"
    ],
    "facts": {
     "Bunco": "Bunco is a dice game that became a hugely popular party night for groups of moms in the 1980s and '90s."
    }
   },
   {
    "p": "Name a gymnastics or diving move",
    "deep": [
     "Tsukahara",
     "Yurchenko",
     "Thomas Flair",
     "Biles II",
     "Kip",
     "Gainer",
     "Inward Dive"
    ],
    "known": [
     "Cartwheel",
     "Back Handspring",
     "Front Flip",
     "Back Flip",
     "Backflip",
     "Round-Off",
     "Handstand",
     "Split",
     "Somersault",
     "Aerial",
     "Twist",
     "Back Tuck",
     "Layout",
     "Cannonball",
     "Swan Dive",
     "Belly Flop",
     "Pike",
     "Walkover",
     "Front Handspring",
     "Bridge"
    ],
    "fakes": [
     "Halverson Twist",
     "Corkscrew Pike-Out"
    ],
    "facts": {
     "Yurchenko": "The Yurchenko vault is named after Soviet gymnast Natalia Yurchenko, who first did it in the early 1980s."
    }
   },
   {
    "p": "Name a wrestling or MMA move",
    "deep": [
     "Gogoplata",
     "Twister",
     "Kimura",
     "Anaconda Choke",
     "Peruvian Necktie",
     "Shooting Star Press",
     "Hurricanrana"
    ],
    "known": [
     "Suplex",
     "Piledriver",
     "Chokeslam",
     "DDT",
     "Clothesline",
     "Headlock",
     "Rear Naked Choke",
     "Armbar",
     "Triangle Choke",
     "Guillotine",
     "Body Slam",
     "Stone Cold Stunner",
     "RKO",
     "People's Elbow",
     "Sharpshooter",
     "Spear",
     "Superman Punch",
     "Leg Drop",
     "Figure Four"
    ],
    "fakes": [
     "Danube Crossface",
     "Reverse Aldous Lock"
    ],
    "facts": {
     "Kimura": "The kimura armlock is named after judoka Masahiko Kimura, who beat Hélio Gracie with it in 1951."
    }
   },
   {
    "p": "Name a golf term",
    "deep": [
     "Albatross",
     "Condor",
     "Mulligan",
     "Shank",
     "Snowman",
     "Gimme",
     "Sandbagger"
    ],
    "known": [
     "Birdie",
     "Eagle",
     "Bogey",
     "Par",
     "Hole in One",
     "Ace",
     "Fore",
     "Tee",
     "Fairway",
     "Green",
     "Bunker",
     "Sand Trap",
     "Rough",
     "Putt",
     "Drive",
     "Chip",
     "Caddie",
     "Divot",
     "Slice",
     "Hook",
     "Double Bogey",
     "Handicap",
     "Fringe",
     "Pin",
     "Flagstick",
     "Dogleg",
     "Lay Up"
    ],
    "fakes": [
     "Pelican",
     "Whispering Par"
    ],
    "facts": {
     "Condor": "A 'condor' is four under par on a hole, and only a handful have ever been recorded."
    }
   },
   {
    "p": "Name a tennis, badminton or pickleball term",
    "deep": [
     "Bagel",
     "Golden Set",
     "Dink",
     "Kitchen",
     "Let",
     "Erne",
     "Shuttlecock"
    ],
    "known": [
     "Ace",
     "Deuce",
     "Love",
     "Advantage",
     "Fault",
     "Double Fault",
     "Volley",
     "Lob",
     "Serve",
     "Smash",
     "Backhand",
     "Forehand",
     "Drop Shot",
     "Tiebreak",
     "Match Point",
     "Set Point",
     "Rally",
     "Grand Slam",
     "Overhead"
    ],
    "fakes": [
     "Bellamy Volley",
     "Coniston Lob"
    ],
    "facts": {
     "Golden Set": "A 'golden set' is winning a tennis set without losing a single point. It's happened only a few times in pro tennis."
    }
   },
   {
    "p": "Name a type of race or running event",
    "deep": [
     "Steeplechase",
     "Fell Running",
     "Ultramarathon",
     "Skyrunning",
     "Cheese Rolling",
     "Backyard Ultra",
     "Orienteering"
    ],
    "known": [
     "Marathon",
     "Half Marathon",
     "5K",
     "10K",
     "Sprint",
     "Relay",
     "Hurdles",
     "Cross Country",
     "Triathlon",
     "Mile",
     "100 Meter Dash",
     "Fun Run",
     "Color Run",
     "Mud Run",
     "Spartan Race",
     "Tough Mudder",
     "Turkey Trot",
     "Ironman",
     "Trail Run"
    ],
    "fakes": [
     "Dryden Dash",
     "Ridge Relay Sprint"
    ],
    "facts": {
     "Backyard Ultra": "In a backyard ultra, runners do a 4.167-mile loop every hour until only one person is left. Races have gone over 100 hours."
    }
   },
   {
    "p": "Name a famous stadium or arena",
    "deep": [
     "Lambeau Field",
     "Azteca",
     "Maracanã",
     "Camp Nou",
     "Wrigley Field",
     "Allianz Arena",
     "Rose Bowl"
    ],
    "known": [
     "Madison Square Garden",
     "Yankee Stadium",
     "Fenway Park",
     "Dodger Stadium",
     "Wembley",
     "SoFi Stadium",
     "AT&T Stadium",
     "Mercedes-Benz Stadium",
     "Arrowhead",
     "Staples Center",
     "Crypto.com Arena",
     "Superdome",
     "Soldier Field",
     "Old Trafford",
     "Anfield",
     "Santiago Bernabéu",
     "Bernabéu",
     "Colosseum",
     "Lambeau",
     "Wrigley"
    ],
    "fakes": [
     "Halvorsen Field",
     "Estadio Corvana"
    ],
    "facts": {
     "Wrigley Field": "Wrigley Field didn't get lights for night games until 1988."
    }
   },
   {
    "p": "Name a game played at a carnival or arcade",
    "deep": [
     "Skee-Ball",
     "Ring Toss",
     "Milk Bottle Toss",
     "Duck Pond",
     "High Striker",
     "Pachinko",
     "Pusher"
    ],
    "known": [
     "Whac-A-Mole",
     "Claw Machine",
     "Basketball Shootout",
     "Water Gun Race",
     "Balloon Darts",
     "Bumper Cars",
     "Air Hockey",
     "Pinball",
     "Dance Dance Revolution",
     "Ticket Games",
     "Coin Pusher",
     "Crane Game",
     "Dunk Tank",
     "Ferris Wheel",
     "Strongman"
    ],
    "fakes": [
     "Elbury Toss",
     "Gopher Grab"
    ],
    "facts": {
     "Pachinko": "Pachinko parlors in Japan are a huge business, taking in more money each year than Las Vegas casinos."
    }
   },
   {
    "p": "Name a type of kick or punch in martial arts",
    "deep": [
     "Axe Kick",
     "Hook Kick",
     "Spinning Back Fist",
     "Superman Punch",
     "Tornado Kick",
     "Crescent Kick",
     "Teep"
    ],
    "known": [
     "Jab",
     "Cross",
     "Hook",
     "Uppercut",
     "Roundhouse",
     "Roundhouse Kick",
     "Front Kick",
     "Side Kick",
     "Back Kick",
     "Spinning Kick",
     "Knee",
     "Elbow",
     "Haymaker",
     "Overhand",
     "Straight",
     "Body Shot",
     "Flying Kick",
     "Karate Chop",
     "Leg Kick"
    ],
    "fakes": [
     "Willow Strike",
     "Farrant Heel"
    ],
    "facts": {
     "Teep": "A 'teep' is a Muay Thai push kick used like a jab, to keep opponents away."
    }
   },
   {
    "p": "Name a classic party game",
    "deep": [
     "Sardines",
     "Wink Murder",
     "Mafia",
     "Pass the Parcel",
     "Ninja",
     "Murder in the Dark",
     "Telephone Pictionary"
    ],
    "known": [
     "Charades",
     "Pictionary",
     "Twister",
     "Musical Chairs",
     "Spin the Bottle",
     "Truth or Dare",
     "Never Have I Ever",
     "Hot Potato",
     "Simon Says",
     "Heads Up",
     "Cards Against Humanity",
     "Apples to Apples",
     "Catchphrase",
     "Taboo",
     "Werewolf",
     "Two Truths and a Lie",
     "Would You Rather",
     "Telephone",
     "Pin the Tail on the Donkey",
     "Limbo",
     "Jenga",
     "Beer Pong"
    ],
    "fakes": [
     "Gresley Tag",
     "Pass the Pickle"
    ],
    "facts": {
     "Sardines": "Sardines is reverse hide-and-seek: one person hides and everyone who finds them squeezes into the hiding spot too."
    }
   },
   {
    "p": "Name a famous chess opening",
    "deep": [
     "Sicilian Dragon",
     "Grob",
     "Bongcloud",
     "King's Indian",
     "Nimzo-Indian",
     "Fried Liver",
     "Caro-Kann"
    ],
    "known": [
     "Queen's Gambit",
     "Sicilian",
     "Ruy Lopez",
     "Italian Game",
     "French Defense",
     "London System",
     "King's Gambit",
     "English",
     "Scotch",
     "Scholar's Mate",
     "Fool's Mate",
     "Slav",
     "Dutch",
     "Pirc",
     "Alekhine",
     "Vienna",
     "Danish Gambit"
    ],
    "fakes": [
     "Hollander's Gambit",
     "Moscow Hambly"
    ],
    "facts": {
     "Bongcloud": "The Bongcloud is a joke opening where you walk your king forward on move one, and world champion Magnus Carlsen has played it in online pro events."
    }
   },
   {
    "p": "Name a winter sport",
    "deep": [
     "Skeleton",
     "Ski Jumping",
     "Nordic Combined",
     "Bandy",
     "Skijoring",
     "Speed Skiing",
     "Ski Mountaineering"
    ],
    "known": [
     "Skiing",
     "Snowboarding",
     "Ice Skating",
     "Figure Skating",
     "Hockey",
     "Ice Hockey",
     "Curling",
     "Bobsled",
     "Luge",
     "Biathlon",
     "Speed Skating",
     "Cross-Country Skiing",
     "Snowmobiling",
     "Sledding",
     "Ice Fishing",
     "Snowshoeing",
     "Freestyle Skiing",
     "Moguls",
     "Short Track"
    ],
    "fakes": [
     "Snow Polo Relay",
     "Iddon Slalom Sprint"
    ],
    "facts": {
     "Skijoring": "In skijoring, a skier gets pulled by a horse, a dog or even a snowmobile."
    }
   },
   {
    "p": "Name a water sport",
    "deep": [
     "Canoe Polo",
     "Underwater Rugby",
     "Flowboarding",
     "Hydrofoiling",
     "Finswimming",
     "Bog Snorkelling"
    ],
    "known": [
     "Swimming",
     "Diving",
     "Water Polo",
     "Surfing",
     "Kayaking",
     "Canoeing",
     "Rowing",
     "Sailing",
     "Water Skiing",
     "Wakeboarding",
     "Jet Skiing",
     "Paddleboarding",
     "Snorkeling",
     "Scuba Diving",
     "Rafting",
     "White Water Rafting",
     "Kitesurfing",
     "Windsurfing",
     "Synchronized Swimming",
     "Artistic Swimming",
     "Bodyboarding",
     "Cliff Diving",
     "Fishing"
    ],
    "fakes": [
     "Raft Tennis",
     "Jolliffe Paddling"
    ],
    "facts": {
     "Underwater Rugby": "Underwater rugby is played at the bottom of a deep pool, with a saltwater-filled ball that sinks."
    }
   },
   {
    "p": "Name a famous sports trophy",
    "deep": [
     "Claret Jug",
     "Calcutta Cup",
     "Webb Ellis Cup",
     "Borg-Warner Trophy",
     "Ryder Cup",
     "Larry O'Brien Trophy",
     "Little Brown Jug"
    ],
    "known": [
     "Stanley Cup",
     "Lombardi Trophy",
     "Vince Lombardi Trophy",
     "World Cup",
     "Heisman",
     "Heisman Trophy",
     "Commissioner's Trophy",
     "Green Jacket",
     "Champions League Trophy",
     "Davis Cup",
     "America's Cup",
     "Grey Cup",
     "Larry O'Brien",
     "Wimbledon Trophy",
     "Olympic Gold Medal",
     "Gold Medal",
     "Belt"
    ],
    "fakes": [
     "Halvorsen Cup",
     "Kimber Cup"
    ],
    "facts": {
     "Borg-Warner Trophy": "The Indy 500 winner's face is sculpted onto the Borg-Warner Trophy.",
     "Little Brown Jug": "Michigan and Minnesota football play for the Little Brown Jug, an actual jug from 1903."
    }
   },
   {
    "p": "Name a classic video game console accessory",
    "deep": [
     "Power Glove",
     "R.O.B.",
     "Super Scope",
     "Zapper",
     "Rumble Pak",
     "Game Genie",
     "Power Pad"
    ],
    "known": [
     "Controller",
     "Joystick",
     "Wii Remote",
     "Nunchuk",
     "Kinect",
     "Memory Card",
     "Steering Wheel",
     "Light Gun",
     "Headset",
     "Balance Board",
     "Wii Fit Board",
     "Joy-Con",
     "Guitar Hero Guitar",
     "Dance Pad",
     "Rock Band Drums",
     "Camera",
     "PlayStation Move",
     "Arcade Stick"
    ],
    "fakes": [
     "Langdale Visor",
     "Sega Wristlink"
    ],
    "facts": {
     "Power Glove": "The Nintendo Power Glove famously barely worked, but it became a pop-culture icon after the movie The Wizard."
    }
   },
   {
    "p": "Name a famous video game franchise",
    "deep": [
     "Katamari",
     "Ecco the Dolphin",
     "Shenmue",
     "Sly Cooper",
     "Banjo-Kazooie",
     "Okami",
     "Psychonauts"
    ],
    "known": [
     "Mario",
     "Zelda",
     "Pokémon",
     "Call of Duty",
     "Halo",
     "Minecraft",
     "Fortnite",
     "Grand Theft Auto",
     "GTA",
     "Sonic",
     "Tetris",
     "Madden",
     "FIFA",
     "NBA 2K",
     "Assassin's Creed",
     "Final Fantasy",
     "Metroid",
     "Kirby",
     "Animal Crossing",
     "Resident Evil",
     "The Sims",
     "Street Fighter",
     "Mortal Kombat",
     "Fallout",
     "Elder Scrolls",
     "Roblox",
     "Overwatch"
    ],
    "fakes": [
     "Rocket Raccoon Rally",
     "Neon Drift Saga"
    ],
    "facts": {
     "Katamari": "In Katamari Damacy you roll up everything you see into a giant ball, starting with thumbtacks and ending with whole buildings."
    }
   },
   {
    "p": "Name a classic outdoor or backyard game",
    "deep": [
     "Kubb",
     "Bocce",
     "Ladder Golf",
     "Molkky",
     "Lawn Darts",
     "Croquet",
     "Horseshoes"
    ],
    "known": [
     "Cornhole",
     "Spikeball",
     "Frisbee",
     "Kickball",
     "Tag",
     "Badminton",
     "Volleyball",
     "Wiffle Ball",
     "Capture the Flag",
     "Tetherball",
     "Hide and Seek",
     "Water Balloon Fight",
     "Giant Jenga",
     "Beer Pong",
     "Washers",
     "Four Square",
     "Hopscotch",
     "Jump Rope",
     "Sack Race"
    ],
    "fakes": [
     "Mossop Ball",
     "Stake Toss"
    ],
    "facts": {
     "Lawn Darts": "Lawn darts were banned in the US in 1988 because the heavy metal tips were dangerous."
    }
   },
   {
    "p": "Name an extreme sport",
    "deep": [
     "Wingsuit Flying",
     "Ice Climbing",
     "Volcano Boarding",
     "Highlining",
     "Zorbing",
     "Cave Diving",
     "Street Luge"
    ],
    "known": [
     "Skydiving",
     "Bungee Jumping",
     "BASE Jumping",
     "Rock Climbing",
     "Surfing",
     "Snowboarding",
     "Skateboarding",
     "BMX",
     "Motocross",
     "Paragliding",
     "Hang Gliding",
     "Parkour",
     "Big Wave Surfing",
     "Free Solo",
     "White Water Rafting",
     "Mountain Biking",
     "Cliff Diving",
     "Kitesurfing"
    ],
    "fakes": [
     "Nantwich Sledging",
     "Cliff Kiting"
    ],
    "facts": {
     "Volcano Boarding": "Volcano boarding means sliding down the side of an active volcano on a board, mostly at Cerro Negro in Nicaragua."
    }
   },
   {
    "p": "Name a famous horse race or motor race",
    "deep": [
     "Preakness",
     "Belmont Stakes",
     "Melbourne Cup",
     "Isle of Man TT",
     "24 Hours of Le Mans",
     "Paris-Dakar",
     "Pikes Peak Hill Climb"
    ],
    "known": [
     "Kentucky Derby",
     "Indy 500",
     "Indianapolis 500",
     "Daytona 500",
     "Monaco Grand Prix",
     "Grand National",
     "Tour de France",
     "Breeders' Cup",
     "Triple Crown",
     "Formula 1",
     "NASCAR",
     "Baja 1000",
     "Le Mans"
    ],
    "fakes": [
     "Orrell Stakes",
     "Dover Ironclad 400"
    ],
    "facts": {
     "Isle of Man TT": "The Isle of Man TT motorcycle race runs on public roads, at speeds over 130 mph through villages."
    }
   },
   {
    "p": "Name a classic board game from before 1950",
    "deep": [
     "Senet",
     "Pachisi",
     "Nine Men's Morris",
     "Mehen",
     "Hnefatafl",
     "Fox and Geese",
     "Halma"
    ],
    "known": [
     "Chess",
     "Checkers",
     "Backgammon",
     "Monopoly",
     "Go",
     "Mancala",
     "Scrabble",
     "Sorry",
     "Parcheesi",
     "Chinese Checkers",
     "Snakes and Ladders",
     "Chutes and Ladders",
     "Clue",
     "Ouija",
     "Dominoes",
     "Mahjong",
     "Royal Game of Ur",
     "Tic-Tac-Toe"
    ],
    "fakes": [
     "Pickering and Crown",
     "Shepherd's Gate"
    ],
    "facts": {
     "Senet": "Senet is an ancient Egyptian board game. One set was found in King Tut's tomb."
    }
   },
   {
    "p": "Name a famous athlete nickname",
    "deep": [
     "The Refrigerator",
     "Penny",
     "The Bus",
     "Sweetness",
     "Bo",
     "Pistol Pete",
     "The Mailman"
    ],
    "known": [
     "Air Jordan",
     "King James",
     "Black Mamba",
     "The Great One",
     "The Greatest",
     "Babe",
     "Iron Mike",
     "Tiger",
     "Magic",
     "Shaq",
     "The Rock",
     "Prime Time",
     "Megatron",
     "Beast Mode",
     "The Answer",
     "Big Papi",
     "Greek Freak",
     "Mr. October",
     "The Bambino",
     "GOAT",
     "Broadway Joe"
    ],
    "fakes": [
     "The Lamplighter",
     "Thunderfoot"
    ],
    "facts": {
     "The Refrigerator": "William 'The Refrigerator' Perry was a 335-pound lineman who also scored a touchdown in Super Bowl XX."
    }
   },
   {
    "p": "Name a classic playground equipment",
    "deep": [
     "Merry-Go-Round",
     "Witch's Hat",
     "Tire Swing",
     "Seesaw",
     "Spring Rider",
     "Giant Stride",
     "Tunnel Slide"
    ],
    "known": [
     "Slide",
     "Swings",
     "Swing",
     "Monkey Bars",
     "Jungle Gym",
     "Sandbox",
     "Teeter-Totter",
     "Climbing Wall",
     "Zip Line",
     "Tetherball",
     "Fireman's Pole",
     "Rope Ladder",
     "Spinner",
     "Balance Beam",
     "Rock Wall"
    ],
    "fakes": [
     "Rocket Roller",
     "Spinning Ladder"
    ],
    "facts": {
     "Giant Stride": "The giant stride was an old playground pole with dangling ropes that kids swung around in circles, and most were removed for being too dangerous."
    }
   },
   {
    "p": "Name a type of dance competition style",
    "deep": [
     "Paso Doble",
     "Viennese Waltz",
     "Quickstep",
     "Krumping",
     "Popping",
     "Locking",
     "West Coast Swing"
    ],
    "known": [
     "Salsa",
     "Tango",
     "Waltz",
     "Foxtrot",
     "Cha Cha",
     "Samba",
     "Rumba",
     "Jive",
     "Ballet",
     "Hip Hop",
     "Jazz",
     "Contemporary",
     "Tap",
     "Lyrical",
     "Breaking",
     "Ballroom",
     "Swing",
     "Line Dancing",
     "Clogging",
     "Irish Step Dance"
    ],
    "fakes": [
     "Danube Glide",
     "Sedley Shuffle"
    ],
    "facts": {
     "Locking": "Locking is a funk dance style built around freezing in place mid-move, made famous by The Lockers in the 1970s."
    }
   },
   {
    "p": "Name a famous sports rivalry game",
    "deep": [
     "The Iron Bowl",
     "The Egg Bowl",
     "The Red River Showdown",
     "Bedlam",
     "The Apple Cup",
     "El Clásico",
     "The Old Firm"
    ],
    "known": [
     "Yankees vs Red Sox",
     "Lakers vs Celtics",
     "Ohio State vs Michigan",
     "The Game",
     "Army vs Navy",
     "Duke vs North Carolina",
     "Bears vs Packers",
     "Cowboys vs Eagles",
     "Barcelona vs Real Madrid",
     "Manchester Derby",
     "Dodgers vs Giants",
     "Alabama vs Auburn",
     "Harvard vs Yale"
    ],
    "fakes": [
     "The Copper Kettle Classic",
     "The Venning Bowl"
    ],
    "facts": {
     "The Egg Bowl": "The Egg Bowl, Ole Miss vs. Mississippi State, is named for its egg-shaped football trophy."
    }
   },
   {
    "p": "Name a type of fishing or hunting gear",
    "deep": [
     "Spoon Lure",
     "Spinnerbait",
     "Downrigger",
     "Gaff",
     "Tip-Up",
     "Bobber Stop",
     "Waders"
    ],
    "known": [
     "Rod",
     "Reel",
     "Fishing Pole",
     "Hook",
     "Line",
     "Bait",
     "Worm",
     "Lure",
     "Bobber",
     "Sinker",
     "Net",
     "Tackle Box",
     "Fly",
     "Jig",
     "Crankbait",
     "Rifle",
     "Shotgun",
     "Bow",
     "Decoy",
     "Duck Call",
     "Tree Stand",
     "Camo",
     "Trail Camera"
    ],
    "fakes": [
     "Wraxall Jig",
     "Ashby Drifter"
    ],
    "facts": {
     "Tip-Up": "A tip-up is an ice-fishing gadget that pops up a little flag when a fish bites."
    }
   },
   {
    "p": "Name a type of throw or pitch in sports",
    "deep": [
     "Knuckleball",
     "Eephus",
     "Gyroball",
     "Forkball",
     "Screwball",
     "Hail Mary",
     "Shovel Pass"
    ],
    "known": [
     "Fastball",
     "Curveball",
     "Slider",
     "Changeup",
     "Sinker",
     "Cutter",
     "Splitter",
     "Four-Seam",
     "Two-Seam",
     "Spiral",
     "Lob",
     "Underhand",
     "Overhand",
     "Free Throw",
     "Chest Pass",
     "Bounce Pass",
     "Alley-Oop",
     "Lateral"
    ],
    "fakes": [
     "Drop-Kick Riser",
     "Wobbleball"
    ],
    "facts": {
     "Eephus": "The eephus is a super slow, high-arcing baseball pitch that floats in so lazily that batters often freeze."
    }
   },
   {
    "p": "Name a famous surfing or skateboarding spot",
    "deep": [
     "Pipeline",
     "Jaws",
     "Mavericks",
     "Nazaré",
     "Teahupo'o",
     "Venice Skatepark",
     "Burnside"
    ],
    "known": [
     "Malibu",
     "Huntington Beach",
     "Waikiki",
     "North Shore",
     "Bondi",
     "Santa Cruz",
     "Trestles",
     "Rincon",
     "Bells Beach",
     "Venice Beach",
     "Ocean Beach",
     "Cocoa Beach",
     "J-Bay",
     "Uluwatu"
    ],
    "fakes": [
     "Ashford Point",
     "The Glassbox"
    ],
    "facts": {
     "Nazaré": "Nazaré, Portugal, has some of the biggest surfed waves ever, near 80 feet tall."
    }
   },
   {
    "p": "Name a type of cheerleading or gymnastics stunt",
    "deep": [
     "Liberty",
     "Scorpion",
     "Basket Toss",
     "Heel Stretch",
     "Toe Touch",
     "Herkie",
     "Arabesque"
    ],
    "known": [
     "Pyramid",
     "Cartwheel",
     "Back Handspring",
     "Round-Off",
     "Split",
     "Toss",
     "Flip",
     "Handstand",
     "Back Tuck",
     "High V",
     "Pike",
     "Elevator",
     "Extension",
     "Full Twist"
    ],
    "fakes": [
     "Swan Thrust",
     "Ashwick Leap"
    ],
    "facts": {
     "Herkie": "The Herkie jump is named after Lawrence Herkimer, who basically invented modern cheerleading camps and the pom-pom."
    }
   }
  ]
 },
 {
  "id": "world",
  "name": "Around the World",
  "desc": "Places, languages, money, holidays and getting around",
  "prompts": [
   {
    "p": "Name a real US town with a weird name",
    "deep": [
     "Boring, Oregon",
     "Truth or Consequences, New Mexico",
     "Why, Arizona",
     "Accident, Maryland",
     "Toad Suck, Arkansas",
     "Embarrass, Minnesota",
     "Hell, Michigan"
    ],
    "fakes": [
     "Nowhere Special, Kansas",
     "Grumpy Bottom, Ohio"
    ],
    "known": [
     "Santa Claus",
     "Boring",
     "Truth or Consequences",
     "Why",
     "Accident",
     "Toad Suck",
     "Embarrass"
    ],
    "facts": {
     "Truth or Consequences, New Mexico": "Truth or Consequences, New Mexico, renamed itself in 1950 after a radio game show.",
     "Why, Arizona": "Why, Arizona, got its name because two highways met in a Y shape."
    }
   },
   {
    "p": "Name a famous bridge",
    "deep": [
     "Millau Viaduct",
     "Charles Bridge",
     "Akashi Kaikyo",
     "Pont du Gard",
     "Rialto Bridge",
     "Mackinac Bridge"
    ],
    "fakes": [
     "Ashmore Gate Bridge",
     "Pont des Lanternes"
    ],
    "known": [
     "Golden Gate",
     "Golden Gate Bridge",
     "Brooklyn Bridge",
     "Tower Bridge",
     "London Bridge",
     "Sydney Harbour Bridge",
     "Ponte Vecchio",
     "Bay Bridge",
     "George Washington Bridge",
     "Verrazzano",
     "Chesapeake Bay Bridge",
     "Tacoma Narrows",
     "Galloping Gertie",
     "Bridge of Sighs",
     "Seven Mile Bridge",
     "Sunshine Skyway",
     "Royal Gorge Bridge",
     "Hoover Dam Bridge",
     "Key Bridge",
     "Francis Scott Key Bridge",
     "Bixby Bridge",
     "Rainbow Bridge",
     "Pont Neuf",
     "Brooklyn"
    ],
    "facts": {
     "Millau Viaduct": "France's Millau Viaduct has a mast taller than the Eiffel Tower."
    }
   },
   {
    "p": "Name a famous ship",
    "deep": [
     "Mary Celeste",
     "HMS Beagle",
     "Endurance",
     "Vasa",
     "Edmund Fitzgerald",
     "Cutty Sark"
    ],
    "fakes": [
     "SS Marigold Star",
     "HMS Thistledown"
    ],
    "known": [
     "Titanic",
     "Mayflower",
     "Santa Maria",
     "Nina",
     "Pinta",
     "USS Constitution",
     "Queen Mary",
     "Black Pearl",
     "Lusitania",
     "USS Arizona",
     "Bismarck",
     "Enterprise",
     "Bounty",
     "Queen Anne's Revenge"
    ],
    "facts": {
     "Mary Celeste": "The Mary Celeste was found drifting in 1872 with no one aboard, and nobody knows what happened to the crew.",
     "Vasa": "The Swedish warship Vasa sank less than a mile into its first voyage in 1628."
    }
   },
   {
    "p": "Name a language",
    "deep": [
     "Breton",
     "Romansh",
     "Faroese",
     "Wolof",
     "Quechua",
     "Tok Pisin"
    ],
    "fakes": [
     "Velsic",
     "Northern Taluan"
    ],
    "known": [
     "English",
     "Spanish",
     "French",
     "German",
     "Chinese",
     "Mandarin",
     "Cantonese",
     "Japanese",
     "Korean",
     "Italian",
     "Portuguese",
     "Russian",
     "Arabic",
     "Hindi",
     "Urdu",
     "Bengali",
     "Punjabi",
     "Swahili",
     "Dutch",
     "Greek",
     "Latin",
     "Hebrew",
     "Turkish",
     "Polish",
     "Swedish",
     "Norwegian",
     "Danish",
     "Finnish",
     "Vietnamese",
     "Thai",
     "Tagalog",
     "Filipino",
     "Indonesian",
     "Persian",
     "Farsi",
     "Irish",
     "Gaelic",
     "Welsh",
     "Icelandic",
     "Ukrainian",
     "Czech",
     "Hungarian",
     "Romanian",
     "Sign Language",
     "ASL",
     "Esperanto",
     "Klingon",
     "Navajo",
     "Cherokee",
     "Hawaiian",
     "Yoruba",
     "Zulu",
     "Afrikaans",
     "Tamil",
     "Telugu",
     "Pig Latin",
     "Basque"
    ],
    "facts": {
     "Romansh": "Romansh is one of Switzerland's four national languages, spoken by under 1% of people there.",
     "Tok Pisin": "Tok Pisin, a language of Papua New Guinea, grew out of English. Its name comes from 'talk pidgin.'"
    }
   },
   {
    "p": "Name a currency",
    "deep": [
     "Lempira",
     "Kwacha",
     "Tugrik",
     "Ngultrum",
     "Lilangeni",
     "Pula",
     "Dram"
    ],
    "fakes": [
     "Pesk",
     "Marovan"
    ],
    "known": [
     "Dollar",
     "Euro",
     "Pound",
     "Yen",
     "Peso",
     "Rupee",
     "Yuan",
     "Renminbi",
     "Franc",
     "Ruble",
     "Won",
     "Real",
     "Krona",
     "Krone",
     "Rand",
     "Lira",
     "Shekel",
     "Dinar",
     "Dirham",
     "Riyal",
     "Baht",
     "Dong",
     "Bitcoin",
     "Zloty",
     "Forint",
     "Rupiah",
     "Ringgit",
     "Naira",
     "Shilling",
     "Kopek",
     "Doubloon",
     "Dogecoin",
     "Ethereum",
     "Peseta",
     "Drachma",
     "Deutsche Mark",
     "Mark"
    ],
    "facts": {
     "Ngultrum": "The ngultrum is the currency of Bhutan.",
     "Tugrik": "The tugrik is the currency of Mongolia."
    }
   },
   {
    "p": "Name a holiday (any country)",
    "deep": [
     "Up Helly Aa",
     "Setsubun",
     "Hogmanay",
     "Loy Krathong",
     "Saint Lucy's Day",
     "Nowruz"
    ],
    "fakes": [
     "Ashton Monday",
     "Feast of Kettles"
    ],
    "known": [
     "Christmas",
     "Thanksgiving",
     "Halloween",
     "Easter",
     "New Year's",
     "New Year's Eve",
     "Valentine's Day",
     "Independence Day",
     "Fourth of July",
     "July 4th",
     "Memorial Day",
     "Labor Day",
     "Veterans Day",
     "Presidents Day",
     "MLK Day",
     "Martin Luther King Day",
     "St. Patrick's Day",
     "Hanukkah",
     "Kwanzaa",
     "Diwali",
     "Ramadan",
     "Eid",
     "Passover",
     "Cinco de Mayo",
     "Day of the Dead",
     "Dia de los Muertos",
     "Chinese New Year",
     "Lunar New Year",
     "Boxing Day",
     "Groundhog Day",
     "Mother's Day",
     "Father's Day",
     "Juneteenth",
     "Columbus Day",
     "Earth Day",
     "April Fools",
     "Mardi Gras",
     "Holi",
     "Rosh Hashanah",
     "Yom Kippur",
     "Canada Day",
     "Bastille Day",
     "Guy Fawkes Night",
     "Oktoberfest",
     "Festivus",
     "Pi Day",
     "Arbor Day",
     "Flag Day",
     "Black Friday"
    ],
    "facts": {
     "Up Helly Aa": "Up Helly Aa is a Shetland fire festival where people dress as Vikings and burn a full-size Viking ship."
    }
   },
   {
    "p": "Name a car brand (current or defunct)",
    "deep": [
     "Studebaker",
     "Packard",
     "Hudson",
     "Tucker",
     "Lancia",
     "Rambler",
     "AMC"
    ],
    "fakes": [
     "Carrow",
     "Dunmore Motor Car"
    ],
    "known": [
     "Ford",
     "Chevy",
     "Chevrolet",
     "Toyota",
     "Honda",
     "Nissan",
     "BMW",
     "Mercedes",
     "Audi",
     "Volkswagen",
     "VW",
     "Tesla",
     "Subaru",
     "Mazda",
     "Kia",
     "Hyundai",
     "Jeep",
     "Dodge",
     "Ram",
     "GMC",
     "Cadillac",
     "Lexus",
     "Acura",
     "Infiniti",
     "Buick",
     "Lincoln",
     "Chrysler",
     "Porsche",
     "Ferrari",
     "Lamborghini",
     "Volvo",
     "Mitsubishi",
     "Jaguar",
     "Land Rover",
     "Mini",
     "Fiat",
     "Alfa Romeo",
     "Maserati",
     "Bentley",
     "Rolls Royce",
     "Aston Martin",
     "McLaren",
     "Bugatti",
     "Pontiac",
     "Saturn",
     "Oldsmobile",
     "Hummer",
     "Plymouth",
     "Mercury",
     "Saab",
     "DeLorean",
     "Rivian",
     "Lucid",
     "Genesis",
     "Polestar",
     "Suzuki",
     "Scion",
     "Edsel",
     "Koenigsegg",
     "Pagani",
     "Lotus"
    ],
    "facts": {
     "Tucker": "Only 51 Tucker 48 cars were ever made, and they're now worth millions."
    }
   },
   {
    "p": "Name a type of boat",
    "deep": [
     "Dhow",
     "Coracle",
     "Pirogue",
     "Sampan",
     "Umiak",
     "Felucca"
    ],
    "fakes": [
     "Kellock",
     "Marrowboat"
    ],
    "known": [
     "Canoe",
     "Kayak",
     "Sailboat",
     "Yacht",
     "Speedboat",
     "Rowboat",
     "Ferry",
     "Cruise Ship",
     "Submarine",
     "Tugboat",
     "Fishing Boat",
     "Pontoon",
     "Raft",
     "Gondola",
     "Catamaran",
     "Jet Ski",
     "Paddle Boat",
     "Steamboat",
     "Aircraft Carrier",
     "Battleship",
     "Barge",
     "Dinghy",
     "Houseboat",
     "Schooner",
     "Galleon",
     "Frigate",
     "Destroyer",
     "Lifeboat",
     "Trawler",
     "Junk",
     "Outrigger",
     "Paddleboard",
     "Hovercraft",
     "Airboat",
     "Bass Boat",
     "Drift Boat",
     "Wakeboard Boat",
     "Longboat",
     "Viking Ship",
     "Tanker",
     "Container Ship"
    ],
    "facts": {
     "Coracle": "A coracle is a round, bowl-shaped boat that's been used in Wales for centuries."
    }
   },
   {
    "p": "Name a musical instrument",
    "deep": [
     "Hurdy-Gurdy",
     "Nyckelharpa",
     "Theremin",
     "Bandoneon",
     "Glass Harmonica",
     "Erhu"
    ],
    "fakes": [
     "Bellowphone",
     "Stringlute"
    ],
    "known": [
     "Guitar",
     "Piano",
     "Drums",
     "Violin",
     "Trumpet",
     "Flute",
     "Saxophone",
     "Clarinet",
     "Cello",
     "Bass",
     "Trombone",
     "Tuba",
     "Harp",
     "Ukulele",
     "Banjo",
     "Harmonica",
     "Oboe",
     "Bassoon",
     "Xylophone",
     "Accordion",
     "Keyboard",
     "French Horn",
     "Viola",
     "Triangle",
     "Tambourine",
     "Recorder",
     "Kazoo",
     "Didgeridoo",
     "Bagpipes",
     "Ocarina",
     "Sitar",
     "Mandolin"
    ],
    "facts": {
     "Theremin": "You play a theremin without touching it, just by moving your hands in the air near it.",
     "Nyckelharpa": "The nyckelharpa is a Swedish fiddle with keys, played with a bow."
    }
   },
   {
    "p": "Name a dance",
    "deep": [
     "Schottische",
     "Tarantella",
     "Jarabe Tapatío",
     "Morris Dance",
     "Lindy Hop",
     "Jitterbug"
    ],
    "fakes": [
     "Flemish Hop",
     "Corsican Twirl"
    ],
    "known": [
     "Salsa",
     "Tango",
     "Waltz",
     "Hip Hop",
     "Ballet",
     "Tap",
     "Swing",
     "Foxtrot",
     "Cha Cha",
     "Samba",
     "Rumba",
     "Macarena",
     "Electric Slide",
     "Cupid Shuffle",
     "Twerk",
     "Floss",
     "Breakdance",
     "Breaking",
     "Jazz",
     "Contemporary",
     "Line Dance",
     "Square Dance",
     "Polka",
     "Moonwalk",
     "The Worm",
     "Disco",
     "Flamenco",
     "Irish Dance",
     "Belly Dance",
     "Charleston",
     "Bachata",
     "Merengue",
     "Cumbia",
     "Hula",
     "Haka",
     "Conga",
     "Limbo",
     "Twist",
     "The Twist",
     "Dougie",
     "Whip",
     "Nae Nae",
     "Cotton Eye Joe",
     "Hokey Pokey",
     "Chicken Dance",
     "YMCA",
     "Quickstep",
     "Paso Doble",
     "Jive",
     "Krump",
     "Voguing"
    ],
    "facts": {
     "Tarantella": "The tarantella was once said to cure a tarantula bite by dancing the poison out."
    }
   },
   {
    "p": "Name an old-timey job that barely exists anymore",
    "deep": [
     "Knocker-Upper",
     "Lamplighter",
     "Pinsetter",
     "Gong Farmer",
     "Lector",
     "Ice Cutter",
     "Mudlark"
    ],
    "fakes": [
     "Candle Whistler",
     "Hat Warmer"
    ],
    "known": [
     "Blacksmith",
     "Milkman",
     "Chimney Sweep",
     "Telegraph Operator",
     "Switchboard Operator",
     "Elevator Operator",
     "Town Crier",
     "Cooper",
     "Tanner",
     "Scribe",
     "Court Jester",
     "Jester",
     "Squire",
     "Alchemist",
     "Paperboy",
     "Ice Man",
     "Iceman",
     "Typist",
     "Telephone Operator",
     "Bowling Alley Pinsetter",
     "Wheelwright",
     "Fletcher",
     "Chandler",
     "Gas Station Attendant",
     "Projectionist",
     "Rat Catcher",
     "Encyclopedia Salesman",
     "Door-to-Door Salesman"
    ],
    "facts": {
     "Knocker-Upper": "Knocker-uppers were paid to tap on windows with long poles to wake people up for work before alarm clocks.",
     "Gong Farmer": "A gong farmer's job in Tudor England was digging out toilets and cesspits by night."
    }
   },
   {
    "p": "Name a country's capital city",
    "deep": [
     "Ouagadougou",
     "Thimphu",
     "Ulaanbaatar",
     "Ashgabat",
     "Nuku'alofa",
     "Paramaribo",
     "Bishkek"
    ],
    "known": [
     "Paris",
     "London",
     "Rome",
     "Madrid",
     "Berlin",
     "Tokyo",
     "Beijing",
     "Moscow",
     "Washington DC",
     "Ottawa",
     "Mexico City",
     "Cairo",
     "Canberra",
     "Lima",
     "Bogota",
     "Buenos Aires",
     "Brasilia",
     "Seoul",
     "Bangkok",
     "Athens",
     "Dublin",
     "Oslo",
     "Stockholm",
     "Nairobi",
     "Lisbon",
     "Vienna",
     "Havana",
     "New Delhi",
     "Ankara"
    ],
    "fakes": [
     "Velmora",
     "Port Haskell"
    ],
    "facts": {
     "Thimphu": "Thimphu, Bhutan's capital, is one of the only capitals in the world without a single traffic light."
    }
   },
   {
    "p": "Name a country",
    "deep": [
     "Eswatini",
     "Nauru",
     "Tuvalu",
     "Kiribati",
     "Djibouti",
     "Comoros",
     "Palau"
    ],
    "known": [
     "United States",
     "USA",
     "Canada",
     "Mexico",
     "Brazil",
     "France",
     "Germany",
     "Italy",
     "Spain",
     "China",
     "Japan",
     "India",
     "Russia",
     "Australia",
     "England",
     "UK",
     "Egypt",
     "Nigeria",
     "Kenya",
     "South Africa",
     "Argentina",
     "Peru",
     "Chile",
     "Ireland",
     "Greece",
     "Turkey",
     "Sweden",
     "Norway",
     "Iceland",
     "Vietnam",
     "Thailand",
     "Korea",
     "South Korea"
    ],
    "fakes": [
     "Valdoria",
     "Saint Corvin"
    ],
    "facts": {
     "Nauru": "Nauru is the world's smallest island country, only about 8 square miles, and has no official capital."
    }
   },
   {
    "p": "Name a US state nickname",
    "deep": [
     "The Pelican State",
     "The Treasure State",
     "The Hoosier State",
     "The Old Line State",
     "The Nutmeg State",
     "The Beehive State",
     "The Palmetto State"
    ],
    "known": [
     "The Sunshine State",
     "The Golden State",
     "The Lone Star State",
     "The Empire State",
     "The Garden State",
     "The Big Sky State",
     "The Aloha State",
     "The Grand Canyon State",
     "The Show-Me State",
     "The Bluegrass State",
     "The Evergreen State",
     "The Last Frontier",
     "Land of Lincoln",
     "The Peach State",
     "The Buckeye State",
     "The Volunteer State",
     "The Keystone State",
     "The Granite State",
     "The Silver State",
     "The Gem State",
     "The Centennial State"
    ],
    "fakes": [
     "The Copperleaf State",
     "The Lighthouse State"
    ],
    "facts": {
     "The Nutmeg State": "Connecticut is 'the Nutmeg State,' maybe because peddlers were rumored to sell fake wooden nutmegs."
    }
   },
   {
    "p": "Name a world landmark",
    "deep": [
     "Petra",
     "Angkor Wat",
     "Great Zimbabwe",
     "Mont-Saint-Michel",
     "Borobudur",
     "Chichén Itzá",
     "Neuschwanstein"
    ],
    "known": [
     "Eiffel Tower",
     "Statue of Liberty",
     "Great Wall of China",
     "Taj Mahal",
     "Colosseum",
     "Pyramids",
     "Great Pyramid",
     "Stonehenge",
     "Big Ben",
     "Machu Picchu",
     "Leaning Tower of Pisa",
     "Christ the Redeemer",
     "Sydney Opera House",
     "Golden Gate Bridge",
     "Mount Rushmore",
     "Burj Khalifa",
     "Sphinx",
     "Acropolis",
     "Parthenon",
     "Grand Canyon",
     "Niagara Falls",
     "Space Needle",
     "Empire State Building"
    ],
    "fakes": [
     "Temple of Valoria",
     "Tower of Kessandre"
    ],
    "facts": {
     "Neuschwanstein": "Neuschwanstein Castle in Germany helped inspire Disney's Sleeping Beauty Castle."
    }
   },
   {
    "p": "Name a famous museum",
    "deep": [
     "The Hermitage",
     "The Uffizi",
     "Rijksmuseum",
     "The Prado",
     "Museo Soumaya",
     "Mütter Museum",
     "Kunsthistorisches Museum"
    ],
    "known": [
     "The Louvre",
     "Louvre",
     "The Met",
     "Metropolitan Museum of Art",
     "MoMA",
     "Smithsonian",
     "British Museum",
     "Guggenheim",
     "Natural History Museum",
     "Getty",
     "Vatican Museums",
     "Art Institute of Chicago",
     "Field Museum",
     "Tate Modern",
     "Musée d'Orsay",
     "Air and Space Museum",
     "Museum of Science and Industry",
     "Rock and Roll Hall of Fame",
     "Baseball Hall of Fame"
    ],
    "fakes": [
     "Museo Ashdale",
     "Halloway Collection"
    ],
    "facts": {
     "Mütter Museum": "The Mütter Museum in Philadelphia shows medical oddities, including slides of Albert Einstein's brain."
    }
   },
   {
    "p": "Name a type of house or building style",
    "deep": [
     "Yurt",
     "Igloo",
     "Rondavel",
     "Trullo",
     "Earthship",
     "Hogan",
     "Pagoda"
    ],
    "known": [
     "Ranch",
     "Cabin",
     "Log Cabin",
     "Cottage",
     "Bungalow",
     "Mansion",
     "Townhouse",
     "Apartment",
     "Condo",
     "Victorian",
     "Colonial",
     "Craftsman",
     "Tiny House",
     "Mobile Home",
     "Duplex",
     "Farmhouse",
     "Castle",
     "Treehouse",
     "Tent",
     "Teepee",
     "Split-Level",
     "Cape Cod",
     "A-Frame"
    ],
    "fakes": [
     "Velorian Longhouse",
     "Ashham Cottage"
    ],
    "facts": {
     "Trullo": "Trulli are cone-roofed stone houses from Puglia, Italy, built without any mortar."
    }
   },
   {
    "p": "Name a slang word for money",
    "deep": [
     "Clams",
     "Simoleons",
     "Sawbuck",
     "Lettuce",
     "Cheddar",
     "Scrilla",
     "Wonga"
    ],
    "known": [
     "Bucks",
     "Dough",
     "Bread",
     "Cash",
     "Moolah",
     "Bones",
     "Benjamins",
     "Grand",
     "Stacks",
     "Racks",
     "Bands",
     "Greenbacks",
     "Dollars",
     "Quid",
     "Loot",
     "Paper",
     "Cheese",
     "Coin",
     "Scratch",
     "Bank",
     "Big Ones",
     "C-Note"
    ],
    "fakes": [
     "Marbles",
     "Copperbacks"
    ],
    "facts": {
     "Sawbuck": "A 'sawbuck' is slang for a $10 bill, because the Roman numeral X looks like a sawhorse."
    }
   },
   {
    "p": "Name a national dish",
    "deep": [
     "Khachapuri",
     "Ceviche",
     "Feijoada",
     "Bigos",
     "Haggis",
     "Plov",
     "Kottu Roti"
    ],
    "known": [
     "Pizza",
     "Pasta",
     "Sushi",
     "Tacos",
     "Paella",
     "Fish and Chips",
     "Hamburger",
     "Pad Thai",
     "Pho",
     "Kimchi",
     "Poutine",
     "Goulash",
     "Moussaka",
     "Curry",
     "Couscous",
     "Peking Duck",
     "Schnitzel",
     "Croissant",
     "Bratwurst",
     "Bibimbap",
     "Ramen",
     "Jollof Rice",
     "Borscht"
    ],
    "fakes": [
     "Kasvarna",
     "Trellano"
    ],
    "facts": {
     "Plov": "Plov is so central in Uzbekistan that some cities have giant kazans cooking it for thousands of people at once."
    }
   },
   {
    "p": "Name a world language's word for 'hello'",
    "deep": [
     "Sawubona",
     "Mingalaba",
     "Kia Ora",
     "Jambo",
     "Sain Baina Uu",
     "Talofa",
     "Halo"
    ],
    "known": [
     "Hola",
     "Bonjour",
     "Ciao",
     "Hallo",
     "Konnichiwa",
     "Ni Hao",
     "Namaste",
     "Aloha",
     "Shalom",
     "Salaam",
     "Olá",
     "Ola",
     "Annyeonghaseyo",
     "Privet",
     "Zdravstvuyte",
     "Hej",
     "Merhaba",
     "Sawasdee",
     "Xin Chao",
     "Guten Tag",
     "Hi",
     "Hey",
     "Howdy",
     "G'day",
     "Yo"
    ],
    "fakes": [
     "Velaré",
     "Tashmi"
    ],
    "facts": {
     "Sawubona": "Sawubona, the Zulu greeting, roughly means 'I see you.'"
    }
   },
   {
    "p": "Name a famous palace or castle",
    "deep": [
     "Alhambra",
     "Potala Palace",
     "Château de Chambord",
     "Peterhof",
     "Bran Castle",
     "Hohenzollern Castle",
     "Topkapı Palace"
    ],
    "known": [
     "Buckingham Palace",
     "Versailles",
     "Windsor Castle",
     "Neuschwanstein",
     "Edinburgh Castle",
     "Forbidden City",
     "Kremlin",
     "Hogwarts",
     "Cinderella Castle",
     "Tower of London",
     "Kensington Palace",
     "Hearst Castle",
     "Biltmore",
     "Himeji Castle",
     "Prague Castle",
     "Dracula's Castle",
     "White House"
    ],
    "fakes": [
     "Castle Varendahl",
     "Palazzo Ashstead"
    ],
    "facts": {
     "Bran Castle": "Bran Castle in Romania is sold to tourists as 'Dracula's Castle,' though Bram Stoker never visited it."
    }
   },
   {
    "p": "Name a type of transportation",
    "deep": [
     "Funicular",
     "Tuk-Tuk",
     "Gondola Lift",
     "Hovercraft",
     "Monorail",
     "Jeepney",
     "Rickshaw"
    ],
    "known": [
     "Car",
     "Bus",
     "Train",
     "Plane",
     "Airplane",
     "Bike",
     "Bicycle",
     "Boat",
     "Subway",
     "Taxi",
     "Uber",
     "Truck",
     "Motorcycle",
     "Scooter",
     "Helicopter",
     "Skateboard",
     "Ferry",
     "Trolley",
     "Tram",
     "Cable Car",
     "Horse",
     "Walking",
     "Van",
     "RV",
     "Golf Cart",
     "Segway"
    ],
    "fakes": [
     "Rail Glider",
     "Skyfoil"
    ],
    "facts": {
     "Jeepney": "Jeepneys in the Philippines started as leftover US military jeeps after World War II, decked out with chrome and paint."
    }
   },
   {
    "p": "Name a famous street or road",
    "deep": [
     "Lombard Street",
     "Abbey Road",
     "Champs-Élysées",
     "Bourbon Street",
     "Haight Street",
     "Las Ramblas",
     "Lake Shore Drive"
    ],
    "known": [
     "Broadway",
     "Wall Street",
     "Route 66",
     "Hollywood Boulevard",
     "Sunset Boulevard",
     "Fifth Avenue",
     "Pennsylvania Avenue",
     "Las Vegas Strip",
     "Rodeo Drive",
     "Sesame Street",
     "Main Street",
     "Beale Street",
     "Times Square",
     "Downing Street",
     "Baker Street",
     "Elm Street",
     "Pacific Coast Highway",
     "Michigan Avenue"
    ],
    "fakes": [
     "Ashworth Row",
     "Avenida Corvalla"
    ],
    "facts": {
     "Lombard Street": "Lombard Street in San Francisco has eight hairpin turns packed into one block."
    }
   },
   {
    "p": "Name a famous festival or celebration",
    "deep": [
     "La Tomatina",
     "Up Helly Aa",
     "Holi",
     "Songkran",
     "Inti Raymi",
     "Monkey Buffet Festival",
     "Cooper's Hill Cheese-Rolling"
    ],
    "known": [
     "Mardi Gras",
     "Carnival",
     "Oktoberfest",
     "Burning Man",
     "Coachella",
     "Day of the Dead",
     "Diwali",
     "Chinese New Year",
     "Running of the Bulls",
     "Glastonbury",
     "Lollapalooza",
     "SXSW",
     "Comic-Con",
     "Rio Carnival",
     "St. Patrick's Day",
     "Thanksgiving",
     "Christmas",
     "Halloween",
     "Lunar New Year"
    ],
    "fakes": [
     "Feast of Floating Lamps",
     "Velmarra Week"
    ],
    "facts": {
     "La Tomatina": "At La Tomatina in Buñol, Spain, thousands of people throw over 100 tons of tomatoes at each other.",
     "Monkey Buffet Festival": "Thailand's Monkey Buffet Festival lays out a giant feast of fruit for thousands of monkeys."
    }
   },
   {
    "p": "Name a famous university",
    "deep": [
     "Bologna",
     "Al-Qarawiyyin",
     "Salamanca",
     "Sorbonne",
     "Heidelberg",
     "Uppsala",
     "St Andrews"
    ],
    "known": [
     "Harvard",
     "Yale",
     "Stanford",
     "MIT",
     "Princeton",
     "Oxford",
     "Cambridge",
     "Columbia",
     "UCLA",
     "Berkeley",
     "Duke",
     "Notre Dame",
     "Michigan",
     "NYU",
     "Ohio State",
     "USC",
     "Penn",
     "Brown",
     "Cornell",
     "Dartmouth",
     "Georgetown",
     "Caltech",
     "University of Texas",
     "Alabama",
     "Florida"
    ],
    "fakes": [
     "University of Brackwick",
     "Halverston College"
    ],
    "facts": {
     "Al-Qarawiyyin": "Al-Qarawiyyin in Morocco, founded in 859, is often called the world's oldest existing university."
    }
   },
   {
    "p": "Name a famous train or railway",
    "deep": [
     "Orient Express",
     "Trans-Siberian",
     "Glacier Express",
     "Shinkansen",
     "Flying Scotsman",
     "Darjeeling Himalayan Railway",
     "The Ghan"
    ],
    "known": [
     "Hogwarts Express",
     "Polar Express",
     "Amtrak",
     "Acela",
     "Bullet Train",
     "Thomas the Tank Engine",
     "Eurostar",
     "TGV",
     "Union Pacific",
     "Subway",
     "Metro",
     "The Tube",
     "Underground",
     "Coast Starlight",
     "California Zephyr",
     "Durango Silverton"
    ],
    "fakes": [
     "Brackmore Line Express",
     "Northern Corvalis"
    ],
    "facts": {
     "The Ghan": "The Ghan crosses the middle of Australia, nearly 1,850 miles from Adelaide to Darwin."
    }
   },
   {
    "p": "Name a famous fountain, statue or monument",
    "deep": [
     "Manneken Pis",
     "Little Mermaid",
     "Trevi Fountain",
     "The Motherland Calls",
     "Leshan Giant Buddha",
     "Spring Temple Buddha",
     "Atomium"
    ],
    "known": [
     "Statue of Liberty",
     "Mount Rushmore",
     "Christ the Redeemer",
     "Lincoln Memorial",
     "Washington Monument",
     "The Thinker",
     "David",
     "Venus de Milo",
     "Sphinx",
     "Bellagio Fountains",
     "Easter Island Heads",
     "Moai",
     "Arc de Triomphe",
     "Charging Bull",
     "Gateway Arch",
     "Angel of the North",
     "Cloud Gate",
     "The Bean"
    ],
    "fakes": [
     "Fountain of Saint Corvin",
     "The Bronze Shepherd"
    ],
    "facts": {
     "Manneken Pis": "Manneken Pis, a tiny statue of a boy peeing in Brussels, has a wardrobe of over 1,000 costumes."
    }
   },
   {
    "p": "Name a famous company logo mascot",
    "deep": [
     "Mr. Peanut",
     "Elsie the Cow",
     "Sunny Jim",
     "Speedy Alka-Seltzer",
     "Reddy Kilowatt",
     "Bibendum",
     "Chiquita Banana"
    ],
    "known": [
     "Ronald McDonald",
     "Colonel Sanders",
     "Tony the Tiger",
     "Geico Gecko",
     "The Gecko",
     "Pillsbury Doughboy",
     "Mr. Clean",
     "Michelin Man",
     "Kool-Aid Man",
     "Wendy",
     "Jolly Green Giant",
     "Energizer Bunny",
     "Duolingo Owl",
     "Duo",
     "Flo",
     "Aflac Duck",
     "Chester Cheetah",
     "Snuggle Bear",
     "M&M's",
     "Mr. Monopoly",
     "Burger King",
     "Taco Bell Chihuahua",
     "Charmin Bears"
    ],
    "fakes": [
     "Captain Teapot",
     "Biscuit Benny"
    ],
    "facts": {
     "Bibendum": "Bibendum is the official name of the Michelin Man, created in 1898."
    }
   },
   {
    "p": "Name a type of art or painting style",
    "deep": [
     "Pointillism",
     "Fauvism",
     "Dadaism",
     "Trompe-l'œil",
     "Ukiyo-e",
     "Chiaroscuro",
     "Sgraffito"
    ],
    "known": [
     "Impressionism",
     "Surrealism",
     "Cubism",
     "Pop Art",
     "Abstract",
     "Realism",
     "Watercolor",
     "Oil Painting",
     "Renaissance",
     "Baroque",
     "Graffiti",
     "Street Art",
     "Expressionism",
     "Modern Art",
     "Minimalism",
     "Art Deco",
     "Art Nouveau",
     "Romanticism",
     "Gothic",
     "Anime",
     "Pixel Art"
    ],
    "fakes": [
     "Lanternism",
     "Velorism"
    ],
    "facts": {
     "Trompe-l'œil": "Trompe-l'œil means 'fool the eye' in French, art painted so realistically it looks 3D."
    }
   },
   {
    "p": "Name a holiday food from around the world",
    "deep": [
     "Tamales",
     "Bûche de Noël",
     "Panettone",
     "Stollen",
     "Mince Pies",
     "Tourtière",
     "Kutia"
    ],
    "known": [
     "Turkey",
     "Ham",
     "Gingerbread",
     "Candy Canes",
     "Fruitcake",
     "Eggnog",
     "Latkes",
     "Sufganiyot",
     "Christmas Cookies",
     "Pumpkin Pie",
     "Hot Chocolate",
     "Roast Beef",
     "Prime Rib",
     "King Cake",
     "Mooncakes",
     "Hot Cross Buns",
     "Pan de Muerto",
     "Dumplings"
    ],
    "fakes": [
     "Brindleloaf",
     "Brackdale Cake"
    ],
    "facts": {
     "Tourtière": "Tourtière is a French-Canadian meat pie traditionally eaten on Christmas Eve after midnight mass."
    }
   },
   {
    "p": "Name a famous bridge, tunnel or canal",
    "deep": [
     "Kiel Canal",
     "Seikan Tunnel",
     "Gotthard Base Tunnel",
     "Erie Canal",
     "Øresund Bridge",
     "Corinth Canal"
    ],
    "known": [
     "Panama Canal",
     "Suez Canal",
     "Channel Tunnel",
     "Chunnel",
     "Golden Gate Bridge",
     "Brooklyn Bridge",
     "Lincoln Tunnel",
     "Holland Tunnel",
     "Tower Bridge",
     "London Bridge",
     "Bay Bridge",
     "Chesapeake Bay Bridge-Tunnel",
     "Big Dig"
    ],
    "fakes": [
     "Valcourt Tunnel",
     "Thessaly Canal"
    ],
    "facts": {
     "Gotthard Base Tunnel": "The Gotthard Base Tunnel under the Swiss Alps is about 35 miles long, the longest railway tunnel in the world."
    }
   },
   {
    "p": "Name a famous explorer",
    "deep": [
     "Ibn Battuta",
     "Zheng He",
     "Ernest Shackleton",
     "Matthew Henson",
     "Roald Amundsen",
     "Leif Erikson",
     "Isabella Bird"
    ],
    "known": [
     "Christopher Columbus",
     "Columbus",
     "Magellan",
     "Marco Polo",
     "Lewis and Clark",
     "Lewis",
     "Clark",
     "Sacagawea",
     "Vasco da Gama",
     "Neil Armstrong",
     "Amelia Earhart",
     "Captain Cook",
     "James Cook",
     "Hernan Cortes",
     "Ponce de Leon",
     "Francis Drake",
     "Edmund Hillary",
     "Daniel Boone",
     "Jacques Cousteau",
     "Henry Hudson",
     "Balboa"
    ],
    "fakes": [
     "Anton Velasquier",
     "Margarethe Holm"
    ],
    "facts": {
     "Ibn Battuta": "Ibn Battuta traveled about 75,000 miles in the 1300s, more than almost anyone before modern times."
    }
   },
   {
    "p": "Name a famous fashion brand",
    "deep": [
     "Balmain",
     "Givenchy",
     "Loewe",
     "Balenciaga",
     "Moncler",
     "Maison Margiela",
     "Celine"
    ],
    "known": [
     "Gucci",
     "Prada",
     "Louis Vuitton",
     "Chanel",
     "Dior",
     "Versace",
     "Armani",
     "Ralph Lauren",
     "Calvin Klein",
     "Tommy Hilfiger",
     "Nike",
     "Adidas",
     "Supreme",
     "Hermès",
     "Burberry",
     "Coach",
     "Michael Kors",
     "Kate Spade",
     "Fendi",
     "Off-White",
     "Yeezy",
     "Zara",
     "H&M",
     "Gap",
     "Lululemon",
     "Patagonia"
    ],
    "fakes": [
     "Maison Varette",
     "Corvallo"
    ],
    "facts": {
     "Moncler": "Moncler is named after Monestier-de-Clermont, the French mountain town where it started making sleeping bags and tents.",
     "Loewe": "Loewe started in Madrid in 1846 as a leather workshop."
    }
   },
   {
    "p": "Name a world-famous chef or food personality",
    "deep": [
     "Julia Child",
     "Auguste Escoffier",
     "Ferran Adrià",
     "Jacques Pépin",
     "Nobu Matsuhisa",
     "Paula Deen",
     "Alton Brown"
    ],
    "known": [
     "Gordon Ramsay",
     "Guy Fieri",
     "Bobby Flay",
     "Emeril",
     "Emeril Lagasse",
     "Rachael Ray",
     "Anthony Bourdain",
     "Ina Garten",
     "Martha Stewart",
     "Jamie Oliver",
     "Wolfgang Puck",
     "Chef Boyardee",
     "Salt Bae",
     "Ree Drummond",
     "Giada",
     "Nigella Lawson",
     "Joshua Weissman",
     "Andrew Zimmern"
    ],
    "fakes": [
     "Chef Andre Valcourt",
     "Marisol Quint"
    ],
    "facts": {
     "Julia Child": "Julia Child worked for the OSS spy agency during World War II, including on shark repellent research."
    }
   },
   {
    "p": "Name a famous historical ship or shipwreck",
    "deep": [
     "Vasa",
     "Mary Rose",
     "Whydah",
     "Batavia",
     "Andrea Doria",
     "SS Central America",
     "La Belle"
    ],
    "known": [
     "Titanic",
     "Lusitania",
     "Mayflower",
     "Santa Maria",
     "USS Arizona",
     "Edmund Fitzgerald",
     "Bismarck",
     "Queen Anne's Revenge",
     "Endurance",
     "HMS Bounty",
     "Bounty",
     "Britannic",
     "Carpathia",
     "USS Constitution",
     "Old Ironsides",
     "Mary Celeste",
     "HMS Victory"
    ],
    "fakes": [
     "SS Halverston",
     "HMS Corvaine"
    ],
    "facts": {
     "Whydah": "The Whydah is the only pirate shipwreck ever verified, found off Cape Cod in 1984."
    }
   },
   {
    "p": "Name a famous queen or empress",
    "deep": [
     "Hatshepsut",
     "Nzinga",
     "Empress Wu",
     "Liliuokalani",
     "Tamar of Georgia",
     "Zenobia",
     "Catherine the Great"
    ],
    "known": [
     "Queen Elizabeth",
     "Elizabeth I",
     "Elizabeth II",
     "Cleopatra",
     "Queen Victoria",
     "Marie Antoinette",
     "Nefertiti",
     "Isabella",
     "Mary Queen of Scots",
     "Anne Boleyn",
     "Bloody Mary",
     "Queen Charlotte",
     "Eleanor of Aquitaine"
    ],
    "fakes": [
     "Queen Velmira",
     "Empress Kasandre"
    ],
    "facts": {
     "Hatshepsut": "Hatshepsut ruled Egypt as pharaoh and was sometimes shown wearing the ceremonial false beard."
    }
   },
   {
    "p": "Name a famous castle ruin or ancient city",
    "deep": [
     "Pompeii",
     "Herculaneum",
     "Ephesus",
     "Carthage",
     "Mohenjo-daro",
     "Teotihuacan",
     "Persepolis"
    ],
    "known": [
     "Rome",
     "Athens",
     "Troy",
     "Babylon",
     "Machu Picchu",
     "Petra",
     "Atlantis",
     "Sparta",
     "Jerusalem",
     "Constantinople",
     "Angkor Wat",
     "Stonehenge",
     "Chichen Itza",
     "Giza",
     "Memphis",
     "Thebes",
     "Tenochtitlan"
    ],
    "fakes": [
     "Velarium",
     "Kessaros"
    ],
    "facts": {
     "Mohenjo-daro": "Mohenjo-daro, built about 4,500 years ago in what's now Pakistan, had planned streets and covered drains."
    }
   },
   {
    "p": "Name a type of currency coin or bill nickname",
    "deep": [
     "Loonie",
     "Toonie",
     "Two-Bits",
     "Ha'penny",
     "Doubloon",
     "Piece of Eight"
    ],
    "known": [
     "Penny",
     "Nickel",
     "Dime",
     "Quarter",
     "Half Dollar",
     "Silver Dollar",
     "Buck",
     "Fiver",
     "Tenner",
     "Benjamin",
     "Sawbuck",
     "C-Note",
     "Quid",
     "Shilling",
     "Guinea",
     "Euro Coin",
     "Sacagawea Dollar"
    ],
    "fakes": [
     "Shilly",
     "Brackham Crown Bit"
    ],
    "facts": {
     "Loonie": "Canada's $1 coin is called the loonie because it has a loon on it, so the $2 coin became the toonie."
    }
   },
   {
    "p": "Name a famous library",
    "deep": [
     "Library of Alexandria",
     "Bodleian",
     "Trinity College Long Room",
     "Admont Abbey Library",
     "Bibliotheca Alexandrina",
     "Morgan Library"
    ],
    "known": [
     "Library of Congress",
     "New York Public Library",
     "British Library",
     "Boston Public Library",
     "Hogwarts Library",
     "Vatican Library",
     "Strahov Library",
     "Beast's Library",
     "Seattle Central Library"
    ],
    "fakes": [
     "Brackstead Athenaeum",
     "Brackworth Library"
    ],
    "facts": {
     "Trinity College Long Room": "Trinity College Dublin's Long Room holds the Book of Kells and over 200,000 old books."
    }
   },
   {
    "p": "Name a famous zoo or aquarium",
    "deep": [
     "Monterey Bay Aquarium",
     "Georgia Aquarium",
     "Henry Doorly Zoo",
     "Singapore Zoo",
     "Tiergarten Schönbrunn",
     "Shedd Aquarium"
    ],
    "known": [
     "San Diego Zoo",
     "Bronx Zoo",
     "National Zoo",
     "Smithsonian Zoo",
     "Central Park Zoo",
     "SeaWorld",
     "Lincoln Park Zoo",
     "Columbus Zoo",
     "Cincinnati Zoo",
     "Houston Zoo",
     "Saint Louis Zoo",
     "Australia Zoo",
     "London Zoo",
     "Animal Kingdom",
     "Zoo Atlanta",
     "Phoenix Zoo",
     "Denver Zoo"
    ],
    "fakes": [
     "Culby Wildlife Park",
     "Corvallis Marine World"
    ],
    "facts": {
     "Tiergarten Schönbrunn": "Tiergarten Schönbrunn in Vienna, opened in 1752, is the oldest zoo still running."
    }
   },
   {
    "p": "Name a strange real competition or tradition",
    "deep": [
     "Pancake Race",
     "Night of the Radishes",
     "Air Guitar World Championship",
     "Pumpkin Regatta",
     "Coal Carrying Championship",
     "Hair Freezing Contest"
    ],
    "known": [
     "Running of the Bulls",
     "Cheese Rolling",
     "La Tomatina",
     "Groundhog Day",
     "Hot Dog Eating Contest",
     "Polar Plunge",
     "Pie Eating Contest",
     "Spelling Bee",
     "Chili Cook-Off",
     "Rubber Duck Race",
     "Wife Carrying",
     "Bog Snorkelling",
     "Toe Wrestling"
    ],
    "fakes": [
     "Culford Sweep Day",
     "Cabbage Toss Sunday"
    ],
    "facts": {
     "Night of the Radishes": "On December 23, Oaxaca, Mexico, holds the Night of the Radishes, a contest of sculptures carved from giant radishes.",
     "Pancake Race": "In Olney, England, women have raced through town flipping pancakes in frying pans on Shrove Tuesday for centuries.",
     "Air Guitar World Championship": "The Air Guitar World Championships have been held every year in Oulu, Finland, since 1996."
    }
   },
   {
    "p": "Name a famous skyscraper or tower",
    "deep": [
     "Taipei 101",
     "Shanghai Tower",
     "Petronas Towers",
     "Chrysler Building",
     "Flatiron Building",
     "Willis Tower",
     "Lotte World Tower"
    ],
    "known": [
     "Empire State Building",
     "Burj Khalifa",
     "Eiffel Tower",
     "Space Needle",
     "CN Tower",
     "One World Trade Center",
     "Freedom Tower",
     "Sears Tower",
     "Leaning Tower of Pisa",
     "Big Ben",
     "Seattle Space Needle",
     "Stratosphere",
     "Shard",
     "The Shard",
     "Tokyo Tower",
     "Tokyo Skytree",
     "Transamerica Pyramid"
    ],
    "fakes": [
     "Culwick Spire",
     "Culmore Tower"
    ],
    "facts": {
     "Taipei 101": "Taipei 101 has a giant 660-ton steel ball hanging inside to keep the building steady during typhoons and earthquakes."
    }
   },
   {
    "p": "Name a breakfast food from another country",
    "deep": [
     "Natto",
     "Shakshuka",
     "Ful Medames",
     "Pão de Queijo",
     "Gallo Pinto",
     "Kaya Toast",
     "Menemen"
    ],
    "known": [
     "Full English",
     "English Breakfast",
     "Croissant",
     "Crepes",
     "Churros",
     "Chilaquiles",
     "Huevos Rancheros",
     "Congee",
     "Dim Sum",
     "Pastel de Nata",
     "Baguette",
     "Muesli",
     "Rice and Fish",
     "Miso Soup",
     "Beans on Toast",
     "Black Pudding",
     "Breakfast Tacos"
    ],
    "fakes": [
     "Velcroute",
     "Tortilla Brava"
    ],
    "facts": {
     "Natto": "Natto is fermented soybeans so stringy and sticky that they stretch like spider webs when you lift them."
    }
   },
   {
    "p": "Name a famous bell, clock or clocktower",
    "deep": [
     "Liberty Bell",
     "Prague Astronomical Clock",
     "Tsar Bell",
     "Zytglogge",
     "Shepherd Gate Clock",
     "Great Paul"
    ],
    "known": [
     "Big Ben",
     "Elizabeth Tower",
     "Cuckoo Clock",
     "Grandfather Clock",
     "Atomic Clock",
     "Doomsday Clock",
     "Union Station Clock",
     "Grand Central Clock",
     "Sundial",
     "Clock Tower"
    ],
    "fakes": [
     "The Culton Chime",
     "Bell of Saint Aldric"
    ],
    "facts": {
     "Tsar Bell": "The Tsar Bell in Moscow weighs over 200 tons and has never been rung. A huge piece cracked off during a fire."
    }
   }
  ]
 },
 {
  "id": "words",
  "name": "Words & Oddities",
  "desc": "Weird words, old insults, phobias and fancy stuff",
  "prompts": [
   {
    "p": "Name a word that means \"nonsense\"",
    "deep": [
     "Codswallop",
     "Flapdoodle",
     "Folderol",
     "Bunkum",
     "Taradiddle",
     "Piffle"
    ],
    "fakes": [
     "Blatherwick",
     "Gobblewash"
    ],
    "known": [
     "Nonsense",
     "Rubbish",
     "Garbage",
     "Baloney",
     "Bull",
     "BS",
     "Hogwash",
     "Malarkey",
     "Gibberish",
     "Poppycock",
     "Balderdash",
     "Bunk",
     "Hooey",
     "Drivel",
     "Twaddle",
     "Hokum",
     "Claptrap",
     "Jibber Jabber"
    ],
    "facts": {
     "Taradiddle": "Taradiddle means a petty lie or pretentious nonsense."
    }
   },
   {
    "p": "Name an old-timey insult",
    "deep": [
     "Lickspittle",
     "Mumpsimus",
     "Fopdoodle",
     "Snollygoster",
     "Cumberworld",
     "Gobermouch"
    ],
    "fakes": [
     "Muckwhistle",
     "Dunderplume"
    ],
    "known": [
     "Scoundrel",
     "Rapscallion",
     "Scallywag",
     "Knave",
     "Cad",
     "Rogue",
     "Villain",
     "Varlet",
     "Nincompoop",
     "Numbskull",
     "Ninny",
     "Dunce",
     "Buffoon",
     "Wretch",
     "Blackguard",
     "Lout",
     "Ruffian",
     "Ne'er-do-well",
     "Dastard"
    ],
    "facts": {
     "Snollygoster": "A snollygoster is a shrewd, unprincipled person, especially a politician.",
     "Mumpsimus": "A mumpsimus is someone who keeps doing something wrong even after being shown the right way."
    }
   },
   {
    "p": "Name a fancy word for a feeling",
    "deep": [
     "Saudade",
     "Hiraeth",
     "Weltschmerz",
     "Mudita",
     "Litost",
     "Ennui"
    ],
    "fakes": [
     "Velmira",
     "Sorgendrift"
    ],
    "known": [
     "Happy",
     "Sad",
     "Angry",
     "Scared",
     "Jealous",
     "Anxious",
     "Excited",
     "Nostalgia",
     "Schadenfreude",
     "Melancholy",
     "Euphoria",
     "Wanderlust",
     "Hygge",
     "Joy",
     "Envy"
    ],
    "facts": {
     "Hiraeth": "Hiraeth is a Welsh word for a deep homesickness for a place you can't return to."
    }
   },
   {
    "p": "Name a word that means \"a lot\"",
    "deep": [
     "Scads",
     "Gobs",
     "Oodles",
     "Shedload",
     "Slew",
     "Passel",
     "Bevy"
    ],
    "fakes": [
     "Flumps",
     "Bunderload"
    ],
    "known": [
     "A Lot",
     "Lots",
     "Tons",
     "Ton",
     "Many",
     "Plenty",
     "Bunch",
     "Heaps",
     "Loads",
     "Mountain",
     "Plethora",
     "Myriad",
     "Abundance",
     "Multitude",
     "Boatload",
     "Bazillion",
     "Gazillion",
     "Zillion",
     "Million",
     "Billion",
     "Truckload",
     "Swarm",
     "Horde",
     "Flock",
     "Pile",
     "Stack",
     "Ocean",
     "Sea",
     "Bunches",
     "Mass",
     "Masses",
     "Galore",
     "Umpteen",
     "Copious",
     "Ample",
     "Infinite",
     "Countless",
     "Numerous",
     "Shipload",
     "Wealth",
     "Host"
    ],
    "facts": {
     "Passel": "Passel is a folksy American word for a large group, like 'a passel of kids.'"
    }
   },
   {
    "p": "Name a phobia",
    "deep": [
     "Omphalophobia",
     "Pogonophobia",
     "Xanthophobia",
     "Nomophobia",
     "Arachibutyrophobia",
     "Ergophobia"
    ],
    "fakes": [
     "Velcrophobia",
     "Lamplinophobia"
    ],
    "known": [
     "Arachnophobia",
     "Claustrophobia",
     "Acrophobia",
     "Agoraphobia",
     "Hydrophobia",
     "Aquaphobia",
     "Trypophobia",
     "Coulrophobia",
     "Thanatophobia",
     "Nyctophobia",
     "Glossophobia",
     "Ophidiophobia",
     "Emetophobia",
     "Mysophobia",
     "Germophobia",
     "Triskaidekaphobia",
     "Hippopotomonstrosesquippedaliophobia",
     "Aerophobia"
    ],
    "facts": {
     "Arachibutyrophobia": "Arachibutyrophobia is the fear of peanut butter sticking to the roof of your mouth.",
     "Nomophobia": "Nomophobia is the fear of being without your phone."
    }
   },
   {
    "p": "Name a nickname for a grandparent",
    "deep": [
     "Yiayia",
     "Bubbe",
     "Babcia",
     "Lola",
     "Halmoni",
     "Tutu"
    ],
    "fakes": [
     "Mormi",
     "Gramblo"
    ],
    "known": [
     "Grandma",
     "Grandpa",
     "Granny",
     "Gramps",
     "Nana",
     "Papa",
     "Pop Pop",
     "Poppy",
     "Mimi",
     "Gigi",
     "Meemaw",
     "Memaw",
     "Mamaw",
     "Papaw",
     "Pawpaw",
     "Grammy",
     "Nonna",
     "Nonno",
     "Abuela",
     "Abuelo",
     "Oma",
     "Opa",
     "Bubby",
     "G-ma",
     "G-pa",
     "Granddad",
     "Grandad",
     "Gran",
     "Grandmother",
     "Grandfather",
     "Nan",
     "Pops",
     "Mema",
     "Lolo",
     "Grams",
     "Big Mama",
     "Paw Paw",
     "Gammy",
     "Pop",
     "Grandpappy"
    ],
    "facts": {
     "Tutu": "In Hawaiian, 'tūtū' is a word for grandma or grandpa."
    }
   },
   {
    "p": "Name a type of hat",
    "deep": [
     "Fascinator",
     "Tam o' Shanter",
     "Deerstalker",
     "Ushanka",
     "Bicorne",
     "Trilby",
     "Pork Pie"
    ],
    "fakes": [
     "Bellingham Cap",
     "Dorset Topper"
    ],
    "known": [
     "Baseball Cap",
     "Beanie",
     "Cowboy Hat",
     "Top Hat",
     "Fedora",
     "Bucket Hat",
     "Sombrero",
     "Beret",
     "Visor",
     "Snapback",
     "Trucker Hat",
     "Sun Hat",
     "Bowler Hat",
     "Panama Hat",
     "Hard Hat",
     "Crown",
     "Helmet",
     "Fez",
     "Beanie"
    ],
    "facts": {
     "Deerstalker": "The deerstalker cap is linked to Sherlock Holmes, but the stories never actually say he wore one."
    }
   },
   {
    "p": "Name a knot",
    "deep": [
     "Sheepshank",
     "Monkey's Fist",
     "Trucker's Hitch",
     "Alpine Butterfly",
     "Turk's Head",
     "Clove Hitch"
    ],
    "fakes": [
     "Sailor's Pretzel",
     "Fisherman's Bowtie"
    ],
    "known": [
     "Square Knot",
     "Granny Knot",
     "Slip Knot",
     "Bow",
     "Overhand Knot",
     "Figure Eight",
     "Half Hitch",
     "Windsor",
     "Tie Knot",
     "Noose",
     "Double Knot",
     "Bowline",
     "Reef Knot"
    ],
    "facts": {
     "Monkey's Fist": "A monkey's fist knot is a ball of rope tied at the end of a line to make it easier to throw."
    }
   },
   {
    "p": "Name a hairstyle",
    "deep": [
     "Chignon",
     "Quiff",
     "Jheri Curl",
     "Caesar Cut",
     "Finger Waves",
     "Rattail"
    ],
    "fakes": [
     "Duckbill Sweep",
     "The Tuscan Roll"
    ],
    "known": [
     "Ponytail",
     "Bun",
     "Braids",
     "Mohawk",
     "Mullet",
     "Buzz Cut",
     "Crew Cut",
     "Fade",
     "Bob",
     "Pixie Cut",
     "Afro",
     "Dreadlocks",
     "Dreads",
     "Cornrows",
     "Man Bun",
     "Pigtails",
     "Bangs",
     "Perm",
     "Faux Hawk",
     "Pompadour",
     "Undercut",
     "Wolf Cut",
     "Shag",
     "Top Knot",
     "French Braid",
     "Fishtail Braid",
     "Space Buns",
     "Curtain Bangs",
     "Flat Top",
     "Comb Over",
     "Bowl Cut",
     "High Top",
     "Taper",
     "Low Taper",
     "Edgar",
     "Box Braids",
     "Twists",
     "Lob",
     "Beehive"
    ],
    "facts": {
     "Quiff": "A quiff is a hairstyle swept up and back at the front, made famous by 1950s rock and rollers."
    }
   },
   {
    "p": "Name a shoe brand",
    "deep": [
     "Karhu",
     "Etonic",
     "L.A. Gear",
     "British Knights",
     "Diadora",
     "K-Swiss"
    ],
    "fakes": [
     "Stridewell",
     "Culdale Athletics"
    ],
    "known": [
     "Nike",
     "Adidas",
     "Puma",
     "Reebok",
     "New Balance",
     "Vans",
     "Converse",
     "Under Armour",
     "Asics",
     "Skechers",
     "Jordan",
     "Brooks",
     "Hoka",
     "On",
     "Crocs",
     "Timberland",
     "Ugg",
     "Dr. Martens",
     "Fila",
     "Saucony",
     "Mizuno",
     "Allbirds",
     "Birkenstock",
     "Steve Madden"
    ],
    "facts": {
     "L.A. Gear": "L.A. Gear made light-up sneakers famous in the early 1990s."
    }
   },
   {
    "p": "Name a font",
    "deep": [
     "Futura",
     "Gill Sans",
     "Didot",
     "Rockwell",
     "Bodoni",
     "Copperplate"
    ],
    "fakes": [
     "Culham Grotesk",
     "Bramwell"
    ],
    "known": [
     "Times New Roman",
     "Arial",
     "Comic Sans",
     "Helvetica",
     "Calibri",
     "Verdana",
     "Georgia",
     "Courier",
     "Courier New",
     "Papyrus",
     "Impact",
     "Wingdings",
     "Cambria",
     "Roboto",
     "Garamond",
     "Open Sans",
     "Tahoma"
    ],
    "facts": {
     "Futura": "Futura is the font on the plaque the Apollo 11 astronauts left on the Moon."
    }
   },
   {
    "p": "Name an element on the periodic table",
    "deep": [
     "Hafnium",
     "Praseodymium",
     "Rhenium",
     "Ytterbium",
     "Tellurium",
     "Protactinium",
     "Dysprosium"
    ],
    "fakes": [
     "Corvidium",
     "Brontium"
    ],
    "known": [
     "Hydrogen",
     "Helium",
     "Carbon",
     "Oxygen",
     "Nitrogen",
     "Gold",
     "Silver",
     "Iron",
     "Copper",
     "Lead",
     "Sodium",
     "Potassium",
     "Calcium",
     "Uranium",
     "Plutonium",
     "Neon",
     "Argon",
     "Chlorine",
     "Fluorine",
     "Mercury",
     "Zinc",
     "Aluminum",
     "Tin",
     "Platinum",
     "Lithium",
     "Magnesium",
     "Sulfur",
     "Phosphorus",
     "Silicon",
     "Titanium",
     "Nickel",
     "Cobalt",
     "Radon",
     "Iodine",
     "Boron",
     "Krypton",
     "Xenon",
     "Tungsten",
     "Chromium",
     "Radium",
     "Bromine"
    ],
    "facts": {
     "Ytterbium": "Ytterbium is one of four elements named after the same tiny Swedish village, Ytterby."
    }
   },
   {
    "p": "Name a famous scientist",
    "deep": [
     "Lise Meitner",
     "Ignaz Semmelweis",
     "Alfred Wegener",
     "Barbara McClintock",
     "Emmy Noether",
     "Chien-Shiung Wu"
    ],
    "fakes": [
     "Elsbeth Varga",
     "Konrad Hallström"
    ],
    "known": [
     "Einstein",
     "Albert Einstein",
     "Newton",
     "Isaac Newton",
     "Darwin",
     "Charles Darwin",
     "Marie Curie",
     "Curie",
     "Galileo",
     "Tesla",
     "Nikola Tesla",
     "Edison",
     "Thomas Edison",
     "Stephen Hawking",
     "Hawking",
     "Copernicus",
     "Kepler",
     "Pasteur",
     "Louis Pasteur",
     "Mendel",
     "Gregor Mendel",
     "Rosalind Franklin",
     "Carl Sagan",
     "Neil deGrasse Tyson",
     "Bill Nye",
     "Richard Feynman",
     "Feynman",
     "Niels Bohr",
     "Bohr",
     "Oppenheimer",
     "Ada Lovelace",
     "Alan Turing",
     "Aristotle",
     "Archimedes",
     "Pythagoras",
     "Faraday",
     "Michael Faraday",
     "Maxwell",
     "Schrodinger",
     "Heisenberg",
     "Fermi",
     "Jane Goodall",
     "Watson",
     "Crick",
     "Mendeleev",
     "Hubble",
     "Edwin Hubble"
    ],
    "facts": {
     "Ignaz Semmelweis": "Ignaz Semmelweis figured out in the 1840s that doctors washing their hands saved lives, and other doctors mocked him for it."
    }
   },
   {
    "p": "Name a programming language",
    "deep": [
     "COBOL",
     "Erlang",
     "OCaml",
     "Prolog",
     "Smalltalk",
     "Fortran"
    ],
    "fakes": [
     "Glyphon",
     "Brindle"
    ],
    "known": [
     "Python",
     "Java",
     "JavaScript",
     "C",
     "C++",
     "C#",
     "HTML",
     "CSS",
     "SQL",
     "Swift",
     "Kotlin",
     "Ruby",
     "PHP",
     "Go",
     "Golang",
     "Rust",
     "TypeScript",
     "R",
     "Scala",
     "Perl",
     "MATLAB",
     "Lua",
     "Luau",
     "GDScript",
     "Dart",
     "Assembly",
     "BASIC",
     "Visual Basic",
     "Scratch",
     "Bash",
     "Haskell",
     "Lisp",
     "Julia",
     "Elixir",
     "Objective-C",
     "Zig",
     "Pascal",
     "Clojure",
     "F#",
     "Groovy",
     "Shell",
     "PowerShell",
     "Solidity",
     "Mojo"
    ],
    "facts": {
     "COBOL": "COBOL is from 1959, and huge amounts of banking software still run on it today."
    }
   },
   {
    "p": "Name a word for a group of people",
    "deep": [
     "Cabal",
     "Coterie",
     "Posse",
     "Junta",
     "Cohort",
     "Phalanx",
     "Throng"
    ],
    "known": [
     "Team",
     "Crew",
     "Squad",
     "Gang",
     "Band",
     "Crowd",
     "Group",
     "Club",
     "Party",
     "Tribe",
     "Family",
     "Mob",
     "Army",
     "Class",
     "Troop",
     "Pack",
     "Bunch",
     "Committee",
     "Council",
     "Audience",
     "Choir",
     "Cast",
     "Staff",
     "League"
    ],
    "fakes": [
     "Klavern",
     "Brumble"
    ],
    "facts": {
     "Cabal": "People often claim 'cabal' came from the initials of five ministers of King Charles II, but the word is actually older."
    }
   },
   {
    "p": "Name a word for a fight or argument",
    "deep": [
     "Donnybrook",
     "Fracas",
     "Imbroglio",
     "Kerfuffle",
     "Brouhaha",
     "Fisticuffs",
     "Melee"
    ],
    "known": [
     "Fight",
     "Argument",
     "Brawl",
     "Scuffle",
     "Quarrel",
     "Squabble",
     "Dispute",
     "Feud",
     "Clash",
     "Tussle",
     "Spat",
     "Row",
     "Beef",
     "Fistfight",
     "Riot",
     "Battle",
     "Bicker",
     "Debate",
     "Showdown",
     "Rumble",
     "Smackdown"
    ],
    "fakes": [
     "Flumbuster",
     "Gorrimont"
    ],
    "facts": {
     "Donnybrook": "'Donnybrook' comes from a rowdy fair held in Donnybrook, Dublin, for centuries."
    }
   },
   {
    "p": "Name a word for something small",
    "deep": [
     "Lilliputian",
     "Diminutive",
     "Wee",
     "Teensy",
     "Minuscule",
     "Bitsy",
     "Picayune"
    ],
    "known": [
     "Tiny",
     "Small",
     "Little",
     "Mini",
     "Miniature",
     "Petite",
     "Itty-Bitty",
     "Teeny",
     "Microscopic",
     "Pocket-Sized",
     "Compact",
     "Baby",
     "Dinky",
     "Puny",
     "Minute",
     "Slight"
    ],
    "fakes": [
     "Smidgeous",
     "Wimbly"
    ],
    "facts": {
     "Lilliputian": "'Lilliputian' comes from Lilliput, the land of tiny people in Gulliver's Travels."
    }
   },
   {
    "p": "Name a word for a fancy party",
    "deep": [
     "Soirée",
     "Shindig",
     "Hootenanny",
     "Fête",
     "Wingding",
     "Bacchanal",
     "Jamboree"
    ],
    "known": [
     "Party",
     "Gala",
     "Ball",
     "Bash",
     "Celebration",
     "Banquet",
     "Reception",
     "Festival",
     "Rager",
     "Fiesta",
     "Get-Together",
     "Hangout",
     "Cocktail Party",
     "Dinner Party",
     "Prom",
     "Rave",
     "Mixer",
     "Kegger",
     "Blowout"
    ],
    "fakes": [
     "Glamboree",
     "Frappery"
    ],
    "facts": {
     "Hootenanny": "A hootenanny is an informal folk music party where anyone can join in."
    }
   },
   {
    "p": "Name a fancy word for 'smell'",
    "deep": [
     "Olfaction",
     "Effluvium",
     "Miasma",
     "Redolence",
     "Petrichor",
     "Sillage"
    ],
    "known": [
     "Scent",
     "Odor",
     "Aroma",
     "Fragrance",
     "Stench",
     "Stink",
     "Whiff",
     "Perfume",
     "Reek",
     "Funk",
     "Musk",
     "Bouquet",
     "Pong",
     "Smell",
     "Essence",
     "Cologne"
    ],
    "fakes": [
     "Fumerosity",
     "Nasalis"
    ],
    "facts": {
     "Petrichor": "Petrichor is the earthy smell of rain on dry ground. The word was coined by two Australian scientists in 1964.",
     "Sillage": "Sillage is the trail of perfume someone leaves behind when they walk past."
    }
   },
   {
    "p": "Name a word for a ridiculous or useless thing",
    "deep": [
     "Bric-a-brac",
     "Gewgaw",
     "Bauble",
     "Tchotchke",
     "Doodad",
     "Whatchamacallit",
     "Thingamajig"
    ],
    "known": [
     "Junk",
     "Trinket",
     "Knick-Knack",
     "Gadget",
     "Gizmo",
     "Thing",
     "Thingy",
     "Stuff",
     "Doohickey",
     "Widget",
     "Clutter",
     "Odds and Ends",
     "Novelty",
     "Whatsit",
     "Trash"
    ],
    "fakes": [
     "Flummet",
     "Gimbleton"
    ],
    "facts": {
     "Tchotchke": "'Tchotchke' comes from Yiddish and means a little trinket or knick-knack."
    }
   },
   {
    "p": "Name a real word that sounds made up",
    "deep": [
     "Bumfuzzle",
     "Cattywampus",
     "Snollygoster",
     "Lollygag",
     "Gardyloo",
     "Collywobbles",
     "Taradiddle"
    ],
    "known": [
     "Gobbledygook",
     "Discombobulate",
     "Kerfuffle",
     "Flabbergast",
     "Shenanigans",
     "Hullabaloo",
     "Brouhaha",
     "Hodgepodge",
     "Willy-nilly",
     "Skedaddle",
     "Hoity-toity",
     "Bamboozle",
     "Hornswoggle",
     "Lackadaisical",
     "Rambunctious",
     "Cahoots",
     "Wishy-washy",
     "Higgledy-piggledy",
     "Nincompoop"
    ],
    "fakes": [
     "Flibberwonk",
     "Snorkelbunt"
    ],
    "facts": {
     "Gardyloo": "'Gardyloo!' is what people in old Edinburgh shouted before throwing dirty water out the window onto the street.",
     "Bumfuzzle": "To bumfuzzle someone means to confuse or fluster them."
    }
   },
   {
    "p": "Name a word for nervous or scared",
    "deep": [
     "Skittish",
     "Jittery",
     "Collywobbles",
     "Pusillanimous",
     "Lily-livered",
     "Trepidatious",
     "Yellow-bellied"
    ],
    "known": [
     "Scared",
     "Afraid",
     "Nervous",
     "Anxious",
     "Frightened",
     "Terrified",
     "Jumpy",
     "Spooked",
     "Uneasy",
     "Worried",
     "Fearful",
     "Petrified",
     "Chicken",
     "Wimpy",
     "Timid",
     "Shaky",
     "Edgy",
     "Tense",
     "Freaked Out",
     "Panicked",
     "On Edge"
    ],
    "fakes": [
     "Quavertous",
     "Shimbly"
    ],
    "facts": {
     "Lily-livered": "'Lily-livered' meant cowardly because people once thought courage lived in the liver, and a pale liver meant fear."
    }
   },
   {
    "p": "Name a word for a fool or silly person",
    "deep": [
     "Ninnyhammer",
     "Mooncalf",
     "Clodpole",
     "Lummox",
     "Dunderhead",
     "Nitwit",
     "Galoot"
    ],
    "known": [
     "Idiot",
     "Fool",
     "Dummy",
     "Dork",
     "Dope",
     "Doofus",
     "Goofball",
     "Knucklehead",
     "Numbskull",
     "Nincompoop",
     "Bozo",
     "Clown",
     "Dingbat",
     "Moron",
     "Dimwit",
     "Buffoon",
     "Goober",
     "Simpleton",
     "Ding-dong",
     "Bonehead",
     "Airhead",
     "Blockhead"
    ],
    "fakes": [
     "Dunderwhistle",
     "Gobwaddle"
    ],
    "facts": {
     "Mooncalf": "A 'mooncalf' was an old word for a foolish person, once blamed on the moon's influence at birth."
    }
   },
   {
    "p": "Name a word for a big meal or feast",
    "deep": [
     "Smorgasbord",
     "Repast",
     "Collation",
     "Luau",
     "Clambake",
     "Potlatch",
     "Groaning Board"
    ],
    "known": [
     "Feast",
     "Banquet",
     "Buffet",
     "Dinner",
     "Supper",
     "Brunch",
     "Potluck",
     "Barbecue",
     "Cookout",
     "Picnic",
     "Thanksgiving",
     "Spread",
     "Bash",
     "All-You-Can-Eat",
     "Tailgate",
     "Fish Fry"
    ],
    "fakes": [
     "Gorgemont",
     "Platterfest"
    ],
    "facts": {
     "Potlatch": "A potlatch is a feast held by Indigenous peoples of the Pacific Northwest where hosts give away gifts to show their wealth."
    }
   },
   {
    "p": "Name a word for 'very happy'",
    "deep": [
     "Euphoric",
     "Elated",
     "Jubilant",
     "Rapturous",
     "Tickled Pink",
     "Gruntled",
     "Chuffed"
    ],
    "known": [
     "Happy",
     "Glad",
     "Joyful",
     "Excited",
     "Thrilled",
     "Ecstatic",
     "Delighted",
     "Overjoyed",
     "Cheerful",
     "Pumped",
     "Stoked",
     "Psyched",
     "Giddy",
     "Content",
     "Pleased",
     "Over the Moon",
     "On Cloud Nine",
     "Blissful",
     "Merry",
     "Jolly"
    ],
    "fakes": [
     "Glimsome",
     "Hapsodic"
    ],
    "facts": {
     "Gruntled": "'Gruntled' was coined as a joke opposite of 'disgruntled,' meaning pleased. It's now in dictionaries."
    }
   },
   {
    "p": "Name a word for a fancy dinner course or dish",
    "deep": [
     "Amuse-Bouche",
     "Entremets",
     "Intermezzo",
     "Hors d'Oeuvre",
     "Mignardise",
     "Antipasto",
     "Digestif"
    ],
    "known": [
     "Appetizer",
     "Starter",
     "Entrée",
     "Main Course",
     "Dessert",
     "Salad",
     "Soup",
     "Side Dish",
     "Palate Cleanser",
     "Sorbet",
     "Cheese Course",
     "Canapé",
     "Tapas",
     "Charcuterie"
    ],
    "fakes": [
     "Bouchelle",
     "Entrepetit"
    ],
    "facts": {
     "Mignardise": "Mignardises are the tiny sweets served at the very end of a fancy meal, after dessert."
    }
   },
   {
    "p": "Name a word for a tiny amount",
    "deep": [
     "Smidgen",
     "Scintilla",
     "Iota",
     "Modicum",
     "Soupçon",
     "Jot",
     "Tittle"
    ],
    "known": [
     "Bit",
     "Little",
     "Pinch",
     "Dash",
     "Drop",
     "Speck",
     "Tad",
     "Touch",
     "Hint",
     "Trace",
     "Sliver",
     "Crumb",
     "Morsel",
     "Shred",
     "Ounce",
     "Dab",
     "Sprinkle",
     "Whisker",
     "Hair"
    ],
    "fakes": [
     "Flinch",
     "Smurch"
    ],
    "facts": {
     "Tittle": "A tittle is the dot over a lowercase i or j."
    }
   },
   {
    "p": "Name a word for walking slowly or aimlessly",
    "deep": [
     "Perambulate",
     "Dawdle",
     "Mosey",
     "Meander",
     "Saunter",
     "Amble",
     "Peregrinate"
    ],
    "known": [
     "Stroll",
     "Wander",
     "Walk",
     "Roam",
     "Ramble",
     "Shuffle",
     "Trudge",
     "Plod",
     "Drift",
     "Hike",
     "Pace",
     "Lollygag",
     "Linger",
     "Loaf",
     "Toddle",
     "Mill About",
     "Waddle",
     "Strut"
    ],
    "fakes": [
     "Flumbling",
     "Ambitrate"
    ],
    "facts": {
     "Meander": "'Meander' comes from the Maeander River in Turkey, famous for its twisting, winding path."
    }
   },
   {
    "p": "Name a fancy word for 'talkative'",
    "deep": [
     "Loquacious",
     "Garrulous",
     "Voluble",
     "Prolix",
     "Logorrheic",
     "Effusive",
     "Bloviating"
    ],
    "known": [
     "Chatty",
     "Talkative",
     "Wordy",
     "Gabby",
     "Long-winded",
     "Rambling",
     "Verbose",
     "Mouthy",
     "Outgoing",
     "Blabbermouth",
     "Motormouth",
     "Windbag",
     "Social",
     "Gossipy",
     "Vocal"
    ],
    "fakes": [
     "Babbulous",
     "Verbanious"
    ],
    "facts": {
     "Bloviating": "'Bloviate' was a favorite word of President Warren G. Harding, who used it for long-winded talking."
    }
   },
   {
    "p": "Name a word for a sneaky trick or scam",
    "deep": [
     "Flimflam",
     "Chicanery",
     "Skulduggery",
     "Hornswoggle",
     "Bamboozle",
     "Hoodwink",
     "Subterfuge"
    ],
    "known": [
     "Scam",
     "Trick",
     "Con",
     "Hustle",
     "Swindle",
     "Fraud",
     "Hoax",
     "Prank",
     "Ruse",
     "Scheme",
     "Grift",
     "Racket",
     "Rip-off",
     "Bait and Switch",
     "Sham",
     "Fake",
     "Catfish",
     "Shenanigans",
     "Sleight of Hand"
    ],
    "fakes": [
     "Snaggerdash",
     "Flummoxery"
    ],
    "facts": {
     "Skulduggery": "'Skulduggery' comes from an old Scottish word, 'sculduddery,' meaning scandalous behavior."
    }
   },
   {
    "p": "Name a word for a crazy noisy mess",
    "deep": [
     "Pandemonium",
     "Bedlam",
     "Hubbub",
     "Maelstrom",
     "Tumult",
     "Cacophony",
     "Rumpus"
    ],
    "known": [
     "Chaos",
     "Mess",
     "Madness",
     "Mayhem",
     "Ruckus",
     "Uproar",
     "Commotion",
     "Racket",
     "Riot",
     "Havoc",
     "Circus",
     "Zoo",
     "Frenzy",
     "Hullabaloo",
     "Clamor",
     "Fuss",
     "Disorder",
     "Turmoil",
     "Free-for-all"
    ],
    "fakes": [
     "Clangery",
     "Rambunctium"
    ],
    "facts": {
     "Bedlam": "'Bedlam' comes from Bethlem Royal Hospital in London, a famously chaotic asylum.",
     "Pandemonium": "'Pandemonium' was invented by John Milton in Paradise Lost as the name of the capital of Hell."
    }
   },
   {
    "p": "Name an oddly specific -ology (a real field of study)",
    "deep": [
     "Oology",
     "Vexillology",
     "Dendrochronology",
     "Speleology",
     "Myrmecology",
     "Mycology",
     "Campanology"
    ],
    "known": [
     "Biology",
     "Psychology",
     "Geology",
     "Zoology",
     "Sociology",
     "Anthropology",
     "Archaeology",
     "Astrology",
     "Ecology",
     "Theology",
     "Neurology",
     "Cardiology",
     "Dermatology",
     "Oncology",
     "Technology",
     "Meteorology",
     "Paleontology",
     "Entomology",
     "Criminology",
     "Mythology",
     "Seismology",
     "Radiology",
     "Physiology",
     "Kinesiology",
     "Ornithology"
    ],
    "fakes": [
     "Cloacology",
     "Vellumology"
    ],
    "facts": {
     "Campanology": "Campanology is the study of bells and bell-ringing.",
     "Vexillology": "Vexillology is the study of flags."
    }
   },
   {
    "p": "Name a weird real word for a body part",
    "deep": [
     "Philtrum",
     "Glabella",
     "Lunula",
     "Purlicue",
     "Uvula",
     "Canthus",
     "Hallux"
    ],
    "known": [
     "Elbow",
     "Knee",
     "Ankle",
     "Wrist",
     "Earlobe",
     "Nostril",
     "Eyebrow",
     "Eyelid",
     "Belly Button",
     "Navel",
     "Knuckle",
     "Armpit",
     "Pinky",
     "Thumb",
     "Big Toe",
     "Heel",
     "Chin",
     "Cheek",
     "Temple",
     "Forehead",
     "Shin",
     "Funny Bone",
     "Adam's Apple"
    ],
    "fakes": [
     "Nubbet",
     "Thimbrel"
    ],
    "facts": {
     "Philtrum": "The philtrum is the little groove between your nose and upper lip.",
     "Purlicue": "The purlicue is the skin between your thumb and pointer finger when you spread them apart."
    }
   },
   {
    "p": "Name an old or unusual word for a time of day or week",
    "deep": [
     "Ereyesterday",
     "Overmorrow",
     "Fortnight",
     "Sennight",
     "Crepuscule",
     "Vespertine",
     "Gloaming"
    ],
    "known": [
     "Yesterday",
     "Tomorrow",
     "Tonight",
     "Today",
     "Midnight",
     "Noon",
     "Dawn",
     "Dusk",
     "Twilight",
     "Sunrise",
     "Sunset",
     "Weekend",
     "Week",
     "Month",
     "Morning",
     "Afternoon",
     "Evening",
     "Daybreak",
     "Nightfall"
    ],
    "fakes": [
     "Twimorrow",
     "Nightling"
    ],
    "facts": {
     "Ereyesterday": "'Ereyesterday' is an old English word for the day before yesterday.",
     "Sennight": "A 'sennight' is an old word for a week, short for 'seven nights.'"
    }
   },
   {
    "p": "Name a fancy word for 'boring'",
    "deep": [
     "Soporific",
     "Humdrum",
     "Pedestrian",
     "Prosaic",
     "Jejune",
     "Insipid",
     "Banal"
    ],
    "known": [
     "Boring",
     "Dull",
     "Tedious",
     "Bland",
     "Lame",
     "Mundane",
     "Monotonous",
     "Dry",
     "Plain",
     "Stale",
     "Snooze",
     "Snoozefest",
     "Repetitive",
     "Uninspired",
     "Vanilla",
     "Flat",
     "Tiresome",
     "Tired",
     "Basic"
    ],
    "fakes": [
     "Drabulous",
     "Somnolate"
    ],
    "facts": {
     "Soporific": "Soporific means so boring it makes you sleepy, and it comes from 'sopor,' Latin for deep sleep."
    }
   },
   {
    "p": "Name a word for a feeling there's no English word for (borrowed)",
    "deep": [
     "Hygge",
     "Schadenfreude",
     "Wabi-sabi",
     "Fernweh",
     "Gezellig",
     "Sobremesa",
     "Tsundoku"
    ],
    "known": [
     "Déjà Vu",
     "Ennui",
     "Zeitgeist",
     "Wanderlust",
     "Angst",
     "Joie de Vivre",
     "Karma",
     "Nirvana",
     "Saudade",
     "Hiraeth",
     "Weltschmerz",
     "Mudita",
     "Litost",
     "Kawaii",
     "Ikigai",
     "Lagom"
    ],
    "fakes": [
     "Velunde",
     "Schmerzling"
    ],
    "facts": {
     "Tsundoku": "Tsundoku is Japanese for buying books and letting them pile up without reading them.",
     "Sobremesa": "Sobremesa is Spanish for the time spent chatting at the table after a meal is finished."
    }
   },
   {
    "p": "Name a word with a silent letter",
    "deep": [
     "Gnome",
     "Psalm",
     "Mnemonic",
     "Pneumonia",
     "Isthmus",
     "Rhythm",
     "Colonel"
    ],
    "known": [
     "Knife",
     "Knee",
     "Know",
     "Knight",
     "Write",
     "Wrong",
     "Wrist",
     "Lamb",
     "Thumb",
     "Climb",
     "Comb",
     "Hour",
     "Honest",
     "Island",
     "Listen",
     "Castle",
     "Doubt",
     "Debt",
     "Answer",
     "Sword",
     "Ghost",
     "Half",
     "Talk",
     "Walk",
     "Calf",
     "Wednesday",
     "Salmon"
    ],
    "fakes": [
     "Plaughter",
     "Ghnarl"
    ],
    "facts": {
     "Colonel": "Colonel is said like \"kernel\" because English borrowed two versions of the word and mashed them together.",
     "Isthmus": "Isthmus has a silent th, so it sounds like \"iss-muss.\""
    }
   },
   {
    "p": "Name an English word borrowed from another language",
    "deep": [
     "Juggernaut",
     "Ketchup",
     "Shampoo",
     "Ombudsman",
     "Smorgasbord",
     "Bungalow",
     "Kowtow"
    ],
    "known": [
     "Taco",
     "Burrito",
     "Pizza",
     "Sushi",
     "Croissant",
     "Ballet",
     "Karate",
     "Kindergarten",
     "Pretzel",
     "Safari",
     "Tsunami",
     "Emoji",
     "Avocado",
     "Tomato",
     "Chocolate",
     "Coyote",
     "Hurricane",
     "Barbecue",
     "Canoe",
     "Algebra",
     "Robot",
     "Bagel",
     "Patio",
     "Plaza",
     "Fiesta",
     "Siesta",
     "Delicatessen"
    ],
    "fakes": [
     "Flanderloo",
     "Marchetta"
    ],
    "facts": {
     "Ketchup": "'Ketchup' likely comes from 'kê-tsiap,' a fermented fish sauce from southern China.",
     "Juggernaut": "'Juggernaut' comes from Jagannath, a Hindu deity whose giant temple chariots are pulled through the streets."
    }
   },
   {
    "p": "Name a fancy word for a word game or wordplay",
    "deep": [
     "Palindrome",
     "Spoonerism",
     "Malapropism",
     "Anagram",
     "Portmanteau",
     "Mondegreen",
     "Tmesis"
    ],
    "known": [
     "Pun",
     "Rhyme",
     "Riddle",
     "Joke",
     "Crossword",
     "Scrabble",
     "Word Search",
     "Tongue Twister",
     "Acronym",
     "Alliteration",
     "Hangman",
     "Wordle",
     "Boggle",
     "Charades",
     "Homophone",
     "Onomatopoeia",
     "Haiku",
     "Limerick"
    ],
    "fakes": [
     "Glossopun",
     "Verbiflex"
    ],
    "facts": {
     "Mondegreen": "A mondegreen is a misheard lyric, like 'hold me closer, Tony Danza.'",
     "Spoonerism": "Spoonerisms are named after Reverend William Spooner, who supposedly swapped sounds like 'a well-boiled icicle.'"
    }
   },
   {
    "p": "Name an old-timey slang word for 'cool' or 'great'",
    "deep": [
     "The Bee's Knees",
     "The Cat's Pajamas",
     "Ducky",
     "Swell",
     "Copacetic",
     "Bodacious",
     "Keen"
    ],
    "known": [
     "Cool",
     "Awesome",
     "Rad",
     "Groovy",
     "Fly",
     "Dope",
     "Sick",
     "Tight",
     "Gnarly",
     "Far Out",
     "Fresh",
     "Fetch",
     "Bomb",
     "Lit",
     "Fire",
     "Bussin",
     "Neat",
     "Nifty",
     "Boss",
     "Hip",
     "Peachy",
     "Jake"
    ],
    "fakes": [
     "The Cat's Galoshes",
     "Spiffable"
    ],
    "facts": {
     "The Bee's Knees": "'The bee's knees' and 'the cat's pajamas' were both 1920s slang for something excellent."
    }
   },
   {
    "p": "Name a type of rhyme or poem form",
    "deep": [
     "Villanelle",
     "Sestina",
     "Ghazal",
     "Clerihew",
     "Pantoum",
     "Rondeau",
     "Tanka"
    ],
    "known": [
     "Haiku",
     "Sonnet",
     "Limerick",
     "Ode",
     "Free Verse",
     "Ballad",
     "Epic",
     "Acrostic",
     "Couplet",
     "Elegy",
     "Cinquain",
     "Rap",
     "Nursery Rhyme",
     "Blank Verse",
     "Spoken Word"
    ],
    "fakes": [
     "Varenza",
     "Quatrill"
    ],
    "facts": {
     "Clerihew": "A clerihew is a silly four-line poem about a famous person, invented by a 16-year-old named Edmund Clerihew Bentley."
    }
   },
   {
    "p": "Name a phobia of something ordinary",
    "deep": [
     "Anatidaephobia",
     "Phobophobia",
     "Chronophobia",
     "Pteronophobia",
     "Bibliophobia",
     "Turophobia"
    ],
    "known": [
     "Fear of Heights",
     "Fear of Spiders",
     "Fear of Clowns",
     "Fear of the Dark",
     "Arachnophobia",
     "Claustrophobia",
     "Acrophobia",
     "Agoraphobia",
     "Coulrophobia",
     "Nyctophobia",
     "Trypophobia",
     "Glossophobia"
    ],
    "fakes": [
     "Fenestraphobia",
     "Spatulaphobia"
    ],
    "facts": {
     "Turophobia": "Turophobia is the fear of cheese.",
     "Pteronophobia": "Pteronophobia is the fear of being tickled by feathers."
    }
   },
   {
    "p": "Name a strange collective noun for birds",
    "deep": [
     "A murmuration of starlings",
     "A parliament of owls",
     "An unkindness of ravens",
     "A charm of finches",
     "A siege of herons",
     "A murder of crows",
     "A pandemonium of parrots"
    ],
    "known": [
     "A flock of birds",
     "A flock of seagulls",
     "A gaggle of geese",
     "A flock of pigeons",
     "A team of ducks",
     "A brood of chickens",
     "A flight of birds",
     "A colony of penguins",
     "A nest of birds",
     "A cast of hawks"
    ],
    "fakes": [
     "A tumble of robins",
     "A ruckus of sparrows"
    ],
    "facts": {
     "A siege of herons": "A group of herons is called a siege."
    }
   },
   {
    "p": "Name a word for a sound",
    "deep": [
     "Susurrus",
     "Cachinnation",
     "Borborygmus",
     "Sibilance",
     "Plangent",
     "Clangor",
     "Stridulation"
    ],
    "known": [
     "Buzz",
     "Hum",
     "Whisper",
     "Bang",
     "Crash",
     "Boom",
     "Click",
     "Ring",
     "Whistle",
     "Rumble",
     "Thud",
     "Hiss",
     "Roar",
     "Squeak",
     "Pop",
     "Splash",
     "Murmur",
     "Echo",
     "Chime",
     "Screech",
     "Sizzle",
     "Crackle",
     "Drip"
    ],
    "fakes": [
     "Clamberance",
     "Whumpus"
    ],
    "facts": {
     "Borborygmus": "Borborygmus is the rumbling sound your stomach makes.",
     "Susurrus": "A susurrus is a soft whispering or rustling sound, like wind through leaves."
    }
   },
   {
    "p": "Name a nickname for a city",
    "deep": [
     "The Big Easy",
     "Motown",
     "The Windy City",
     "Beantown",
     "Rip City",
     "The Mile High City",
     "Sin City"
    ],
    "known": [
     "The Big Apple",
     "City of Angels",
     "LA",
     "NYC",
     "Chi-Town",
     "Philly",
     "The City of Brotherly Love",
     "Vegas",
     "Frisco",
     "The Bay",
     "Music City",
     "H-Town",
     "ATL",
     "The Emerald City",
     "The Magic City",
     "Steel City",
     "The Queen City",
     "The Twin Cities",
     "The City of Lights",
     "The Eternal City",
     "Hotlanta"
    ],
    "fakes": [
     "The Gateway City of the Plains",
     "Copperport"
    ],
    "facts": {
     "Rip City": "'Rip City' is Portland's nickname, from a broadcaster yelling it after a Trail Blazers shot in 1971."
    }
   },
   {
    "p": "Name a slang word from the 1990s",
    "deep": [
     "Da Bomb",
     "All That and a Bag of Chips",
     "Talk to the Hand",
     "As If",
     "Phat",
     "Wassup",
     "Booyah"
    ],
    "known": [
     "Whatever",
     "Not!",
     "Psych",
     "Cool",
     "Rad",
     "Tubular",
     "Gnarly",
     "Dope",
     "Fly",
     "Fresh",
     "Word",
     "My Bad",
     "Boo-ya",
     "Duh",
     "Sweet",
     "Totally",
     "Wicked",
     "Bling"
    ],
    "fakes": [
     "Zoom-a-Rama",
     "Crispy Fresh"
    ],
    "facts": {
     "As If": "'As if!' became huge thanks to Cher in the 1995 movie Clueless."
    }
   },
   {
    "p": "Name a palindrome word",
    "deep": [
     "Rotator",
     "Tattarrattat",
     "Detartrated",
     "Redivider",
     "Malayalam",
     "Deified",
     "Reviver"
    ],
    "known": [
     "Racecar",
     "Mom",
     "Dad",
     "Level",
     "Kayak",
     "Radar",
     "Noon",
     "Civic",
     "Refer",
     "Wow",
     "Madam",
     "Stats",
     "Rotor",
     "Tenet",
     "Bob",
     "Pop",
     "Eye",
     "Peep",
     "Sees",
     "Solos",
     "Anna",
     "Hannah"
    ],
    "fakes": [
     "Senenes",
     "Lumamul"
    ],
    "facts": {
     "Tattarrattat": "'Tattarrattat' is James Joyce's word for a knock on the door, and it's one of the longest palindromes in English."
    }
   }
  ]
 },
 {
  "id": "holiday",
  "name": "Holiday & Winter",
  "desc": "Festive traditions, winter treats and snowy oddities",
  "daily": false,
  "prompts": [
   {
    "p": "Name a Christmas tradition from another country",
    "deep": [
     "Caga Tió",
     "Mari Lwyd",
     "Yule Lads",
     "KFC Christmas Dinner",
     "Las Posadas",
     "Krampusnacht",
     "Jólabókaflóð"
    ],
    "known": [
     "Christmas Tree",
     "Advent Calendar",
     "Stockings",
     "Caroling",
     "Santa Claus",
     "Gingerbread House",
     "Mistletoe",
     "Elf on the Shelf",
     "Yule Log",
     "Boxing Day",
     "St. Nicholas Day",
     "Secret Santa",
     "Midnight Mass",
     "Nativity Scene"
    ],
    "fakes": [
     "Saint Odric's Supper",
     "The Juniper Knock"
    ],
    "facts": {
     "Caga Tió": "In Catalonia, kids feed a smiling log with legs for weeks, then hit it with sticks on Christmas so it 'poops' out presents.",
     "Mari Lwyd": "In Wales, people carry a horse skull on a pole door to door and challenge each house to a battle of rhyming insults.",
     "Yule Lads": "Iceland has 13 mischievous Yule Lads who visit one by one on the 13 nights before Christmas.",
     "KFC Christmas Dinner": "Millions of families in Japan eat KFC for Christmas, thanks to a 1974 ad campaign. People order it weeks ahead.",
     "Jólabókaflóð": "Iceland's 'Christmas Book Flood': people give books on Christmas Eve and spend the night reading."
    }
   },
   {
    "p": "Name a winter holiday or festival",
    "deep": [
     "Yalda Night",
     "Dongzhi Festival",
     "Saturnalia",
     "Hogmanay",
     "Sankta Lucia",
     "Soyal"
    ],
    "known": [
     "Christmas",
     "Hanukkah",
     "Kwanzaa",
     "New Year's Eve",
     "New Year's Day",
     "Winter Solstice",
     "Boxing Day",
     "Lunar New Year",
     "Epiphany",
     "Three Kings Day",
     "Festivus",
     "St. Nicholas Day",
     "Yule",
     "Valentine's Day",
     "Groundhog Day"
    ],
    "fakes": [
     "Kalvenmas",
     "Wintermoot"
    ],
    "facts": {
     "Yalda Night": "On Iran's Yalda Night, the longest night of the year, families stay up eating pomegranates and reading poetry by Hafez.",
     "Dongzhi Festival": "China's Dongzhi Festival marks the winter solstice, and families eat sweet rice balls called tangyuan.",
     "Saturnalia": "During ancient Rome's Saturnalia, masters sometimes served dinner to the people they enslaved, and gift-giving was everywhere.",
     "Sankta Lucia": "On December 13 in Sweden, a girl dressed as Lucia wears a crown of candles and leads a procession of singers."
    }
   },
   {
    "p": "Name a Christmas cookie or holiday sweet",
    "deep": [
     "Pfeffernüsse",
     "Springerle",
     "Krumkake",
     "Kourabiedes",
     "Polvorones",
     "Speculaas",
     "Lebkuchen",
     "Rosettes"
    ],
    "known": [
     "Sugar Cookies",
     "Gingerbread",
     "Snickerdoodles",
     "Peanut Butter Blossoms",
     "Candy Canes",
     "Fudge",
     "Peppermint Bark",
     "Shortbread",
     "Thumbprint Cookies",
     "Snowball Cookies",
     "Russian Tea Cakes",
     "Fruitcake",
     "Spritz Cookies",
     "Chocolate Chip",
     "Linzer Cookies",
     "Rugelach"
    ],
    "fakes": [
     "Brindlecakes",
     "Vossenbrood"
    ],
    "facts": {
     "Springerle": "Springerle are anise cookies pressed with carved wooden molds, so each one comes out like a little picture.",
     "Krumkake": "Krumkake is a thin Norwegian waffle cookie, rolled into a cone while it's still hot.",
     "Speculaas": "Speculaas is a spiced Dutch cookie for St. Nicholas Day, and it's the same style of cookie as Lotus Biscoff."
    }
   },
   {
    "p": "Name a winter sport or snow activity",
    "deep": [
     "Skijoring",
     "Bandy",
     "Kicksledding",
     "Snow Kiting",
     "Ski Ballet",
     "Snow Polo",
     "Ice Speedway"
    ],
    "known": [
     "Skiing",
     "Snowboarding",
     "Sledding",
     "Ice Skating",
     "Hockey",
     "Ice Hockey",
     "Curling",
     "Snowball Fight",
     "Building a Snowman",
     "Bobsled",
     "Luge",
     "Skeleton",
     "Figure Skating",
     "Cross-Country Skiing",
     "Ice Fishing",
     "Snowmobiling",
     "Biathlon",
     "Speed Skating",
     "Tubing",
     "Snowshoeing",
     "Ski Jumping"
    ],
    "fakes": [
     "Glacier Skiff",
     "Snowcrest Relay"
    ],
    "facts": {
     "Skijoring": "In skijoring, a skier holds a rope and gets pulled by a galloping horse or a team of dogs.",
     "Bandy": "Bandy is like ice hockey with a ball instead of a puck, played on an ice rink the size of a soccer field.",
     "Ski Ballet": "Ski ballet, with spins and flips on skis to music, was a demonstration sport at the 1988 and 1992 Winter Olympics.",
     "Ice Speedway": "Ice speedway is motorcycle racing on frozen tracks, using tires with long metal spikes."
    }
   },
   {
    "p": "Name a New Year's Eve custom from around the world",
    "deep": [
     "Twelve Grapes at Midnight",
     "First-Footing",
     "Smashing Plates",
     "Red Underwear",
     "Burning Año Viejo Dolls",
     "Dinner for One",
     "Lead Pouring"
    ],
    "known": [
     "Ball Drop",
     "Fireworks",
     "Countdown",
     "Champagne",
     "Kiss at Midnight",
     "Resolutions",
     "Auld Lang Syne",
     "Party Hats",
     "Noisemakers",
     "Confetti",
     "Times Square",
     "Black-Eyed Peas",
     "Staying Up Late",
     "Sparklers"
    ],
    "fakes": [
     "Hanging a Turnip on the Door",
     "Freezing a Wish in an Ice Cube"
    ],
    "facts": {
     "Twelve Grapes at Midnight": "In Spain, people eat one grape at each of the 12 chimes of midnight, for luck in each month.",
     "Dinner for One": "Germans watch 'Dinner for One', a short 1963 British comedy sketch, every New Year's Eve, though most Brits have never heard of it.",
     "Smashing Plates": "In Denmark, people throw old plates at friends' front doors on New Year's Eve, and a big pile means lots of friends.",
     "First-Footing": "In Scotland, the first person through your door after midnight sets your luck for the year. A tall, dark-haired visitor is the luckiest."
    }
   },
   {
    "p": "Name a type of snow or ice",
    "deep": [
     "Graupel",
     "Firn",
     "Sastrugi",
     "Penitentes",
     "Rime",
     "Frazil",
     "Needle Ice",
     "Pancake Ice"
    ],
    "known": [
     "Powder",
     "Slush",
     "Sleet",
     "Hail",
     "Black Ice",
     "Frost",
     "Icicle",
     "Snowflake",
     "Packed Snow",
     "Crust",
     "Glacier",
     "Iceberg",
     "Blizzard",
     "Hoarfrost",
     "Corn Snow",
     "Ice Cube",
     "Freezing Rain"
    ],
    "fakes": [
     "Brindle Ice",
     "Glassweed Ice"
    ],
    "facts": {
     "Penitentes": "Penitentes are tall blades of snow, sometimes taller than a person, that form in the high Andes.",
     "Sastrugi": "Sastrugi are sharp ridges carved into snow by the wind, common in Antarctica.",
     "Graupel": "Graupel looks like soft hail. It forms when supercooled water droplets freeze onto falling snowflakes.",
     "Pancake Ice": "Pancake ice forms as round plates of ice with raised edges, bumping into each other on cold seas."
    }
   },
   {
    "p": "Name a holiday dessert from around the world",
    "deep": [
     "Bûche de Noël",
     "Stollen",
     "Bibingka",
     "Kutia",
     "Turrón",
     "Melomakarona",
     "Rosca de Reyes",
     "Bolo Rei"
    ],
    "known": [
     "Fruitcake",
     "Pumpkin Pie",
     "Gingerbread",
     "Yule Log",
     "Panettone",
     "Christmas Pudding",
     "Pecan Pie",
     "Eggnog",
     "Candy Canes",
     "Sugar Cookies",
     "Mince Pie",
     "Peppermint Bark",
     "Fudge",
     "Cheesecake",
     "Apple Pie",
     "Pavlova"
    ],
    "fakes": [
     "Pellerine Cake",
     "Vossenkoek"
    ],
    "facts": {
     "Kutia": "Kutia, a sweet dish of wheat berries, poppy seeds and honey, is the first of 12 dishes at a Ukrainian Christmas Eve dinner.",
     "Bibingka": "Bibingka is a Filipino rice cake cooked between hot coals, eaten after early-morning Christmas masses.",
     "Rosca de Reyes": "Rosca de Reyes is a Mexican ring bread with a tiny baby figure hidden inside. Whoever finds it hosts a tamale party in February."
    }
   },
   {
    "p": "Name a holiday gift-bringer from around the world",
    "deep": [
     "Ded Moroz",
     "La Befana",
     "Joulupukki",
     "Christkind",
     "Olentzero",
     "Tomte",
     "Sinterklaas"
    ],
    "known": [
     "Santa Claus",
     "Father Christmas",
     "St. Nicholas",
     "Kris Kringle",
     "Père Noël",
     "Papa Noel",
     "Babbo Natale",
     "The Three Kings",
     "The Wise Men"
    ],
    "fakes": [
     "Old Man Tinder",
     "Grandmother Sleet"
    ],
    "facts": {
     "La Befana": "In Italy, La Befana is a kind witch who flies on a broomstick and delivers gifts on the night of January 5.",
     "Joulupukki": "Finland's Joulupukki means 'Yule Goat', and long ago he really was pictured as a goat.",
     "Olentzero": "Olentzero is a Basque charcoal maker who comes down from the mountains to bring gifts.",
     "Ded Moroz": "Ded Moroz, 'Grandfather Frost', brings gifts on New Year's Eve with his granddaughter Snegurochka, the Snow Maiden."
    }
   },
   {
    "p": "Name a winter holiday plant",
    "deep": [
     "Hellebore",
     "Paperwhites",
     "Winterberry",
     "Cyclamen",
     "Glastonbury Thorn",
     "Norfolk Island Pine"
    ],
    "known": [
     "Poinsettia",
     "Mistletoe",
     "Holly",
     "Christmas Tree",
     "Pine",
     "Fir",
     "Ivy",
     "Amaryllis",
     "Christmas Cactus",
     "Rosemary",
     "Spruce",
     "Cedar",
     "Evergreen"
    ],
    "fakes": [
     "Tannenbell",
     "Kingsfrost"
    ],
    "facts": {
     "Glastonbury Thorn": "A hawthorn in Glastonbury, England, is said to bloom at Christmas, and a sprig is sent to the British monarch every year.",
     "Norfolk Island Pine": "The Norfolk Island pine isn't a true pine, but it's sold everywhere as a tiny living Christmas tree.",
     "Winterberry": "Winterberry is a holly that drops its leaves in winter, leaving bare branches covered in bright red berries."
    }
   },
   {
    "p": "Name a warm or festive holiday drink",
    "deep": [
     "Glögg",
     "Coquito",
     "Ponche Navideño",
     "Sbiten",
     "Tom and Jerry",
     "Bombardino",
     "Sorrel"
    ],
    "known": [
     "Eggnog",
     "Hot Chocolate",
     "Hot Cocoa",
     "Hot Cider",
     "Apple Cider",
     "Mulled Wine",
     "Peppermint Mocha",
     "Wassail",
     "Hot Toddy",
     "Champagne",
     "Gingerbread Latte",
     "Glühwein",
     "Spiced Cider"
    ],
    "fakes": [
     "Cinderberry Punch",
     "Brandied Figgy Cup"
    ],
    "facts": {
     "Tom and Jerry": "The Tom and Jerry is a warm, eggnog-like drink popular in the Midwest, and it's much older than the cartoon.",
     "Sorrel": "In the Caribbean, sorrel is a Christmas drink made from deep red hibiscus flowers, ginger and spices.",
     "Sbiten": "Sbiten is a hot Russian honey-and-spice drink that people were drinking long before tea reached Russia.",
     "Coquito": "Coquito is Puerto Rico's coconut eggnog, and families compete over whose recipe is best."
    }
   },
   {
    "p": "Name an animal that lives in snowy places",
    "deep": [
     "Ptarmigan",
     "Muskox",
     "Ermine",
     "Snowshoe Hare",
     "Snow Bunting",
     "Wolverine",
     "Pika",
     "Snow Flea"
    ],
    "known": [
     "Polar Bear",
     "Penguin",
     "Arctic Fox",
     "Reindeer",
     "Caribou",
     "Moose",
     "Snowy Owl",
     "Seal",
     "Walrus",
     "Husky",
     "Snow Leopard",
     "Orca",
     "Narwhal",
     "Beluga",
     "Arctic Hare",
     "Lynx",
     "Yak",
     "Mountain Goat"
    ],
    "fakes": [
     "Tundra Marten",
     "Snowcap Shrew"
    ],
    "facts": {
     "Ermine": "An ermine is a stoat in its white winter coat, and its fur once trimmed royal robes.",
     "Snow Flea": "Snow fleas aren't fleas at all. They're tiny springtails that hop across the snow even in winter.",
     "Muskox": "When danger comes, muskoxen form a tight circle, facing out, with their calves safe in the middle.",
     "Ptarmigan": "Ptarmigans turn white in winter and grow feathery feet that work like snowshoes."
    }
   }
  ]
 }
];
