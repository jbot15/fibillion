// Fibillion prompt packs. Each prompt: p (prompt), deep (real, lesser-known answers),
// known (common real answers, used to block lies and for easy daily options),
// fakes (house lies for the Daily Case), facts (answer -> "Wait, that's REAL?!" fact).
// gentle: a friendlier fake (with a little tell) used for the first five questions of a case.
// batch: prompts added later are tagged batch 1, 2... so the Daily schedule never changes for past cases (see public/cases.js).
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
    },
    "gentle": "Burpwell Cola"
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
    },
    "gentle": "Noodlettes"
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
    },
    "gentle": "Old Grumbley"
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
    },
    "gentle": "Badger Swirl"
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
    },
    "gentle": "Choco-Toot"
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
    },
    "gentle": "Captain Kelp Crunch"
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
    },
    "gentle": "The Triple Pickle Tower"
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
    },
    "gentle": "Wobbleberry"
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
    },
    "gentle": "Mellow Fellow Tea"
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
    },
    "gentle": "Crunchy McNut"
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
    },
    "gentle": "Spud Pudding Puffs"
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
    },
    "gentle": "Crispy Cheddar Clouds"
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
    },
    "gentle": "Taco Tumbler"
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
    },
    "gentle": "Pitchfork Loaf"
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
    },
    "gentle": "Dragon Dust"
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
    },
    "gentle": "Crunchmaster Red"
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
    },
    "gentle": "Molly Tumbles"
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
    },
    "gentle": "Fudge Bonnets"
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
    },
    "gentle": "Sauce Pomodorable"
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
    },
    "gentle": "Silver Snapperdoodle"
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
    },
    "gentle": "Skillet Moss"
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
    },
    "gentle": "Pudding Avalanche"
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
    },
    "gentle": "Mouth Lava pepper"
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
    },
    "gentle": "Soup of the Day Soup"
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
    },
    "gentle": "Corn Dog Cobbler"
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
    },
    "gentle": "Triple Tumble Cake"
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
    },
    "gentle": "Pie-in-the-Sky Pie"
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
    },
    "gentle": "Puffy Pockets"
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
    },
    "gentle": "Señor Spicypants"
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
    },
    "gentle": "Glimmerfish"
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
    },
    "gentle": "Wiener Supreme"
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
    },
    "gentle": "Noodly Noodles"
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
    },
    "gentle": "Lettuce Lasagna"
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
    },
    "gentle": "Cloud Hole"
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
    },
    "gentle": "Choco Hammocks"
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
    },
    "gentle": "Beef Ribbons"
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
    },
    "gentle": "Pickled Pickles"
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
    },
    "gentle": "Rice-a-Mountain"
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
    },
    "gentle": "Sugarcloud Swirl"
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
    },
    "gentle": "Puffington Roll"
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
    },
    "gentle": "Cheesy Cheese Bake"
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
    },
    "gentle": "Blue Lightning Grape"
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
    },
    "gentle": "Turbo Juice Max"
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
    },
    "gentle": "Minty Fresh Chompers"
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
    },
    "gentle": "Bubbly Goop syrup"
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
    },
    "gentle": "Squashmelon"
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
    },
    "gentle": "Wobble bean"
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
    },
    "gentle": "Fuzzy Umbrella mushroom"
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
    },
    "gentle": "Marshmallow Mayo"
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
    },
    "gentle": "Crunchington Crisps"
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
    },
    "gentle": "Denver Drizzle Dog"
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
    },
    "gentle": "Frozen Frostcicle"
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
    },
    "gentle": "Gravy Jell-O"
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
    },
    "gentle": "Triple Foam Froth-a-ccino"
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
    },
    "gentle": "The Breakfast Brick"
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
    },
    "gentle": "Brain Freeze Creamery"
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
    },
    "gentle": "Salsa Supremo Grande"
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
    },
    "gentle": "Pretzel Pebbles"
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
    },
    "gentle": "Chocobonk"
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
    },
    "gentle": "Bacon Bit Oil"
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
    },
    "gentle": "Dunkalot Biscuit"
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
    },
    "gentle": "Maple Smokehouse Fizz"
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
    },
    "gentle": "Flapperoo"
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
    },
    "gentle": "Sippingdale Rouge"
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
    },
    "gentle": "Sideways Pizza"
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
    },
    "gentle": "Creme-o-Rama Wafers"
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
    },
    "gentle": "Señor Sizzle Sauce"
   },
   {
    "p": "Name a type of olive",
    "deep": [
     "Castelvetrano",
     "Niçoise",
     "Picholine",
     "Gaeta",
     "Manzanilla",
     "Arbequina",
     "Cerignola",
     "Lucques"
    ],
    "fakes": [
     "Bellasco",
     "Tormina"
    ],
    "known": [
     "Kalamata",
     "Black olive",
     "Green olive",
     "Spanish olive",
     "Greek olive",
     "Stuffed olive",
     "Pimento olive"
    ],
    "facts": {
     "Castelvetrano": "Castelvetrano olives are bright green Sicilian olives known for a buttery, mild taste.",
     "Arbequina": "Arbequina is a tiny olive from Catalonia, one of the most planted olives for olive oil."
    },
    "batch": 1,
    "gentle": "Sunbutter olive"
   },
   {
    "p": "Name a type of mustard",
    "deep": [
     "Creole mustard",
     "Düsseldorf mustard",
     "Bavarian sweet mustard",
     "Tewkesbury mustard",
     "Karashi",
     "Mostarda"
    ],
    "fakes": [
     "Brevard mustard",
     "Halloway mustard"
    ],
    "known": [
     "Yellow mustard",
     "Dijon",
     "Honey mustard",
     "Spicy brown",
     "Whole grain mustard",
     "English mustard",
     "Brown mustard",
     "French's",
     "Grey Poupon",
     "Stone-ground mustard"
    ],
    "facts": {
     "Tewkesbury mustard": "Tewkesbury mustard is mixed with horseradish, and Shakespeare mentions it in Henry IV.",
     "Mostarda": "Mostarda is an Italian condiment of candied fruit in a mustard-spiked syrup."
    },
    "batch": 1,
    "gentle": "Hot Dog Gold mustard"
   },
   {
    "p": "Name a deli meat",
    "deep": [
     "Mortadella",
     "Soppressata",
     "Capicola",
     "Bresaola",
     "Lebanon bologna",
     "Head cheese",
     "Braunschweiger"
    ],
    "fakes": [
     "Valtorna",
     "Marbury loaf"
    ],
    "known": [
     "Ham",
     "Turkey",
     "Roast beef",
     "Salami",
     "Bologna",
     "Pastrami",
     "Corned beef",
     "Pepperoni",
     "Prosciutto",
     "Chicken breast",
     "Pimento loaf",
     "Liverwurst"
    ],
    "facts": {
     "Lebanon bologna": "Lebanon bologna is a tangy smoked beef sausage from Lebanon, Pennsylvania.",
     "Bresaola": "Bresaola is salted, air-dried beef from the Alps of northern Italy."
    },
    "batch": 1,
    "gentle": "Baloney Supreme"
   },
   {
    "p": "Name a stone fruit",
    "deep": [
     "Damson",
     "Greengage",
     "Mirabelle",
     "Pluot",
     "Aprium",
     "Sloe",
     "Santa Rosa plum"
    ],
    "fakes": [
     "Cranbury plum",
     "Velluto"
    ],
    "known": [
     "Peach",
     "Plum",
     "Cherry",
     "Apricot",
     "Nectarine",
     "Prune",
     "Mango",
     "Lychee",
     "Date"
    ],
    "facts": {
     "Pluot": "A pluot is a plum-apricot hybrid that's mostly plum.",
     "Greengage": "The greengage is a green plum named after the Gage family, who brought it to England in the 1700s."
    },
    "batch": 1,
    "gentle": "Sugar Pit peach"
   },
   {
    "p": "Name a citrus fruit",
    "deep": [
     "Yuzu",
     "Kumquat",
     "Calamansi",
     "Pomelo",
     "Bergamot",
     "Buddha's hand",
     "Ugli fruit",
     "Sudachi",
     "Finger lime"
    ],
    "fakes": [
     "Tamarelle",
     "Pink sabine"
    ],
    "known": [
     "Orange",
     "Lemon",
     "Lime",
     "Grapefruit",
     "Tangerine",
     "Clementine",
     "Mandarin",
     "Blood orange",
     "Key lime",
     "Satsuma",
     "Navel orange",
     "Meyer lemon"
    ],
    "facts": {
     "Buddha's hand": "Buddha's hand is a citrus split into finger-like segments, with almost no pulp or juice.",
     "Bergamot": "Bergamot is the citrus that gives Earl Grey tea its flavor."
    },
    "batch": 1,
    "gentle": "Lemonberry"
   },
   {
    "p": "Name a type of berry",
    "deep": [
     "Lingonberry",
     "Cloudberry",
     "Huckleberry",
     "Gooseberry",
     "Elderberry",
     "Boysenberry",
     "Marionberry",
     "Salmonberry",
     "Aronia"
    ],
    "fakes": [
     "Fennerberry",
     "Dappleberry"
    ],
    "known": [
     "Strawberry",
     "Blueberry",
     "Raspberry",
     "Blackberry",
     "Cranberry",
     "Acai",
     "Goji",
     "Mulberry"
    ],
    "facts": {
     "Marionberry": "The marionberry is a blackberry bred in Oregon and named after Marion County.",
     "Cloudberry": "Cloudberries grow in Arctic bogs, and one shows up on Finland's 2-euro coin."
    },
    "batch": 1,
    "gentle": "Jellybellyberry"
   },
   {
    "p": "Name a cut of steak",
    "deep": [
     "Hanger steak",
     "Flat iron",
     "Picanha",
     "Tri-tip",
     "Denver steak",
     "Bavette",
     "Spider steak",
     "Zabuton",
     "Coulotte"
    ],
    "fakes": [
     "Larkin cut",
     "Mercer steak"
    ],
    "known": [
     "Ribeye",
     "Sirloin",
     "T-bone",
     "Filet mignon",
     "New York strip",
     "Porterhouse",
     "Skirt steak",
     "Flank steak",
     "Tenderloin",
     "Strip steak",
     "Prime rib",
     "Tomahawk",
     "Cube steak",
     "Chuck steak"
    ],
    "facts": {
     "Hanger steak": "There's only one hanger steak per cow, and butchers used to keep it for themselves.",
     "Picanha": "Picanha is the top sirloin cap, Brazil's favorite cut for grilling with its fat on."
    },
    "batch": 1,
    "gentle": "Ranch Hand slab"
   },
   {
    "p": "Name a fish or seafood stew",
    "deep": [
     "Cioppino",
     "Bouillabaisse",
     "Cullen skink",
     "Moqueca",
     "Cacciucco",
     "Caldeirada",
     "Zarzuela"
    ],
    "fakes": [
     "Morrovan",
     "Brisket de mer"
    ],
    "known": [
     "Clam chowder",
     "Gumbo",
     "Lobster bisque",
     "Fish chowder",
     "Seafood stew",
     "Manhattan clam chowder",
     "New England clam chowder",
     "Crab bisque"
    ],
    "facts": {
     "Cioppino": "Cioppino was created by Italian fishermen in San Francisco.",
     "Cullen skink": "Cullen skink is a Scottish soup of smoked haddock, potatoes and onions."
    },
    "batch": 1,
    "gentle": "Brisket de mer"
   },
   {
    "p": "Name a flatbread",
    "deep": [
     "Lavash",
     "Injera",
     "Piadina",
     "Lefse",
     "Msemen",
     "Sangak",
     "Bannock"
    ],
    "fakes": [
     "Kolvash",
     "Tamberin"
    ],
    "known": [
     "Pita",
     "Naan",
     "Tortilla",
     "Focaccia",
     "Matzo",
     "Chapati",
     "Paratha",
     "Roti"
    ],
    "facts": {
     "Injera": "Injera is a spongy, sour Ethiopian flatbread made from teff that doubles as your plate and spoon.",
     "Lefse": "Lefse is a soft Norwegian flatbread made with potatoes."
    },
    "batch": 1,
    "gentle": "Puffy Pita Pancake"
   },
   {
    "p": "Name a sauce",
    "deep": [
     "Béarnaise",
     "Chimichurri",
     "Romesco",
     "Velouté",
     "Espagnole",
     "Soubise",
     "Bordelaise",
     "Gremolata"
    ],
    "fakes": [
     "Montcourt sauce",
     "Bellouse"
    ],
    "known": [
     "Ketchup",
     "Barbecue sauce",
     "Gravy",
     "Hollandaise",
     "Teriyaki",
     "Soy sauce",
     "Hot sauce",
     "Ranch",
     "Tartar sauce",
     "Cocktail sauce",
     "Pesto",
     "Alfredo",
     "Marinara",
     "Salsa",
     "Aioli",
     "Worcestershire"
    ],
    "facts": {
     "Soubise": "Soubise is a French onion sauce named after the Prince of Soubise.",
     "Espagnole": "Espagnole is one of the five French 'mother sauces', a rich brown sauce."
    },
    "batch": 1,
    "gentle": "Sauce Magnifique"
   },
   {
    "p": "Name a candy that isn't chocolate",
    "deep": [
     "Divinity",
     "Horehound drops",
     "Bit-O-Honey",
     "Mary Janes",
     "Necco Wafers",
     "Sea foam candy",
     "Turkish delight",
     "Squirrel Nut Zippers"
    ],
    "fakes": [
     "Tallow drops",
     "Pemberton chews"
    ],
    "known": [
     "Gummy bears",
     "Jelly beans",
     "Lollipop",
     "Taffy",
     "Licorice",
     "Cotton candy",
     "Candy cane",
     "Skittles",
     "Starburst",
     "Sour Patch Kids",
     "Twizzlers",
     "Nerds",
     "Gumdrops",
     "Jolly Rancher",
     "Swedish Fish",
     "Lemonheads",
     "Airheads",
     "Laffy Taffy",
     "Peeps",
     "Candy corn"
    ],
    "facts": {
     "Divinity": "Divinity is a fluffy Southern candy made from whipped egg whites and sugar, often with pecans.",
     "Squirrel Nut Zippers": "Squirrel Nut Zippers are vanilla-nut taffy from the 1920s, and a band named itself after them."
    },
    "batch": 1,
    "gentle": "Tallow drops"
   },
   {
    "p": "Name a jam, jelly or fruit spread",
    "deep": [
     "Lemon curd",
     "Apple butter",
     "Membrillo",
     "Guava paste",
     "Pepper jelly",
     "Mint jelly",
     "Lingonberry jam",
     "Fig jam"
    ],
    "fakes": [
     "Brisbury preserve",
     "Calloway jam"
    ],
    "known": [
     "Strawberry jam",
     "Grape jelly",
     "Raspberry jam",
     "Marmalade",
     "Apricot jam",
     "Blackberry jam",
     "Peach preserves",
     "Orange marmalade",
     "Cherry jam"
    ],
    "facts": {
     "Membrillo": "Membrillo is Spanish quince paste, usually served with Manchego cheese.",
     "Pepper jelly": "Pepper jelly is a sweet-hot Southern jelly that's classic poured over cream cheese."
    },
    "batch": 1,
    "gentle": "Toast Gloss"
   },
   {
    "p": "Name a type of coffee bean or coffee origin",
    "deep": [
     "Geisha",
     "Blue Mountain",
     "Kona",
     "Yirgacheffe",
     "Sumatra Mandheling",
     "Typica",
     "Kopi luwak",
     "Liberica"
    ],
    "fakes": [
     "Torrance Highland",
     "Malvara"
    ],
    "known": [
     "Arabica",
     "Robusta",
     "Colombian",
     "Espresso roast",
     "French roast",
     "Dark roast",
     "Light roast",
     "Breakfast blend",
     "Decaf",
     "House blend",
     "Ethiopian",
     "Brazilian"
    ],
    "facts": {
     "Kopi luwak": "Kopi luwak is made from coffee cherries that were eaten and passed by civets.",
     "Geisha": "Geisha beans from Panama have sold for over $1,000 a pound at auction."
    },
    "batch": 1,
    "gentle": "Morning Thunder Roast"
   },
   {
    "p": "Name an egg dish",
    "deep": [
     "Shakshuka",
     "Huevos rancheros",
     "Tamagoyaki",
     "Scotch egg",
     "Shirred eggs",
     "Eggs Sardou",
     "Menemen",
     "Eggs in purgatory"
    ],
    "fakes": [
     "Eggs Montclair",
     "Ovenspun eggs"
    ],
    "known": [
     "Scrambled eggs",
     "Omelet",
     "Fried egg",
     "Poached egg",
     "Deviled eggs",
     "Hard-boiled egg",
     "Eggs Benedict",
     "Sunny side up",
     "Over easy",
     "Quiche",
     "Egg salad",
     "Soft-boiled egg"
    ],
    "facts": {
     "Eggs Sardou": "Eggs Sardou is a New Orleans dish from Antoine's, with artichokes and creamed spinach.",
     "Tamagoyaki": "Tamagoyaki is a Japanese rolled omelet made in a rectangular pan."
    },
    "batch": 1,
    "gentle": "Eggs à la Egg"
   },
   {
    "p": "Name a pudding",
    "deep": [
     "Sticky toffee pudding",
     "Spotted dick",
     "Malva pudding",
     "Haupia",
     "Kheer",
     "Figgy pudding",
     "Panna cotta",
     "Sussex pond pudding"
    ],
    "fakes": [
     "Brambling pudding",
     "Tollhurst pudding"
    ],
    "known": [
     "Chocolate pudding",
     "Vanilla pudding",
     "Rice pudding",
     "Bread pudding",
     "Banana pudding",
     "Tapioca",
     "Butterscotch pudding",
     "Pistachio pudding",
     "Chia pudding"
    ],
    "facts": {
     "Malva pudding": "Malva pudding is a spongy South African apricot pudding soaked in a cream sauce.",
     "Sussex pond pudding": "Sussex pond pudding is a suet pudding baked with a whole lemon inside."
    },
    "batch": 1,
    "gentle": "Wobbly Bob pudding"
   },
   {
    "p": "Name a type of curry",
    "deep": [
     "Massaman",
     "Rendang",
     "Phaal",
     "Dhansak",
     "Rogan josh",
     "Jalfrezi",
     "Laksa",
     "Khao soi"
    ],
    "fakes": [
     "Kenchari",
     "Bhalwar"
    ],
    "known": [
     "Chicken curry",
     "Tikka masala",
     "Red curry",
     "Green curry",
     "Yellow curry",
     "Butter chicken",
     "Vindaloo",
     "Korma",
     "Madras",
     "Panang",
     "Japanese curry"
    ],
    "facts": {
     "Phaal": "Phaal is often called the hottest curry there is, and it was invented in British curry houses.",
     "Massaman": "Massaman is a Thai curry with peanuts and potatoes, influenced by Persian traders."
    },
    "batch": 1,
    "gentle": "Curry Royale Supreme"
   },
   {
    "p": "Name a regional American sandwich",
    "deep": [
     "Muffuletta",
     "Hot Brown",
     "Beef on weck",
     "Spiedie",
     "Horseshoe sandwich",
     "Loose meat sandwich",
     "Chow mein sandwich",
     "Primanti sandwich"
    ],
    "fakes": [
     "Duluth dip",
     "Saginaw stack"
    ],
    "known": [
     "Philly cheesesteak",
     "Reuben",
     "Lobster roll",
     "Sloppy joe",
     "Club sandwich",
     "Monte Cristo",
     "French dip",
     "Italian beef",
     "Po' boy",
     "Cuban sandwich"
    ],
    "facts": {
     "Horseshoe sandwich": "The horseshoe is an open-faced sandwich from Springfield, Illinois, buried in fries and cheese sauce.",
     "Chow mein sandwich": "The chow mein sandwich, from Fall River, Massachusetts, is chow mein on a hamburger bun."
    },
    "batch": 1,
    "gentle": "The Rust Belt Brick"
   },
   {
    "p": "Name a sweetener",
    "deep": [
     "Manuka honey",
     "Jaggery",
     "Muscovado",
     "Golden syrup",
     "Sorghum syrup",
     "Date syrup",
     "Monk fruit",
     "Panela"
    ],
    "fakes": [
     "Brindle sugar",
     "Calvary syrup"
    ],
    "known": [
     "Sugar",
     "Honey",
     "Maple syrup",
     "Brown sugar",
     "Stevia",
     "Splenda",
     "Corn syrup",
     "Molasses",
     "Agave",
     "Powdered sugar",
     "Aspartame",
     "Sweet'N Low",
     "Equal",
     "Cane sugar"
    ],
    "facts": {
     "Jaggery": "Jaggery is unrefined cane or palm sugar, common in South Asian cooking.",
     "Golden syrup": "Lyle's Golden Syrup has used the same lion-and-bees tin design for well over a century."
    },
    "batch": 1,
    "gentle": "Sugarcloud crystals"
   },
   {
    "p": "Name a fried snack from around the world",
    "deep": [
     "Pakora",
     "Arancini",
     "Croquetas",
     "Tostones",
     "Bitterballen",
     "Coxinha",
     "Kroket",
     "Pastel"
    ],
    "fakes": [
     "Fennimores",
     "Bracciotti"
    ],
    "known": [
     "French fries",
     "Onion rings",
     "Mozzarella sticks",
     "Chicken nuggets",
     "Egg rolls",
     "Samosa",
     "Falafel",
     "Hush puppies",
     "Corn dog",
     "Tempura",
     "Spring rolls",
     "Fried pickles"
    ],
    "facts": {
     "Bitterballen": "Bitterballen are crispy Dutch balls of meat ragout, served in bars with mustard.",
     "Coxinha": "Coxinha is a Brazilian chicken croquette shaped like a teardrop."
    },
    "batch": 1,
    "gentle": "Crunchy Puffballs"
   },
   {
    "p": "Name a kitchen herb",
    "deep": [
     "Lovage",
     "Chervil",
     "Sorrel",
     "Epazote",
     "Shiso",
     "Borage",
     "Culantro",
     "Summer savory"
    ],
    "fakes": [
     "Thessaly mint",
     "Pellamint"
    ],
    "known": [
     "Basil",
     "Parsley",
     "Cilantro",
     "Mint",
     "Rosemary",
     "Thyme",
     "Oregano",
     "Dill",
     "Sage",
     "Chives",
     "Bay leaf",
     "Tarragon",
     "Marjoram",
     "Lemongrass"
    ],
    "facts": {
     "Epazote": "Epazote is a Mexican herb traditionally cooked with beans, said to make them less gassy.",
     "Lovage": "Lovage tastes like intense celery, and its hollow stems can be used as straws."
    },
    "batch": 1,
    "gentle": "Minty McMint"
   },
   {
    "p": "Name a brand of chips",
    "deep": [
     "Utz",
     "Zapp's",
     "Herr's",
     "Wise",
     "Route 11",
     "Golden Flake",
     "Walkers",
     "Middleswarth"
    ],
    "fakes": [
     "Crispwell",
     "Hartman's Kettle"
    ],
    "known": [
     "Lay's",
     "Pringles",
     "Doritos",
     "Ruffles",
     "Cheetos",
     "Fritos",
     "Tostitos",
     "Sun Chips",
     "Kettle Brand",
     "Cape Cod",
     "Funyuns",
     "Takis",
     "Popchips",
     "Pirate's Booty",
     "Smartfood"
    ],
    "facts": {
     "Zapp's": "Zapp's is a Louisiana chip company famous for its Voodoo flavor.",
     "Walkers": "Walkers is the UK's version of Lay's, with the same smiling logo."
    },
    "batch": 1,
    "gentle": "Crunch-O's"
   },
   {
    "p": "Name a meatball from around the world",
    "deep": [
     "Kofta",
     "Albóndigas",
     "Polpette",
     "Frikadeller",
     "Lion's head",
     "Keftedes",
     "Ćevapi",
     "Kibbeh"
    ],
    "fakes": [
     "Brodettini",
     "Hallgren balls"
    ],
    "known": [
     "Swedish meatballs",
     "Italian meatballs",
     "Spaghetti and meatballs",
     "Meatball sub",
     "Turkey meatballs",
     "BBQ meatballs",
     "Cocktail meatballs"
    ],
    "facts": {
     "Lion's head": "Lion's head meatballs are huge Chinese pork meatballs, with cabbage as the lion's mane.",
     "Ćevapi": "Ćevapi are little grilled minced-meat fingers from the Balkans, served in flatbread."
    },
    "batch": 1,
    "gentle": "Meatball Bombs"
   },
   {
    "p": "Name a fermented food",
    "deep": [
     "Natto",
     "Tempeh",
     "Kvass",
     "Surströmming",
     "Doenjang",
     "Hákarl",
     "Amazake",
     "Fish sauce"
    ],
    "fakes": [
     "Velkraut",
     "Sorvanni"
    ],
    "known": [
     "Yogurt",
     "Kimchi",
     "Sauerkraut",
     "Kombucha",
     "Pickles",
     "Miso",
     "Sourdough",
     "Cheese",
     "Soy sauce",
     "Kefir",
     "Vinegar"
    ],
    "facts": {
     "Surströmming": "Surströmming is Swedish fermented herring so smelly it's usually opened outdoors.",
     "Hákarl": "Hákarl is Icelandic fermented shark, cured and hung to dry for months."
    },
    "batch": 1,
    "gentle": "Stinky Cabbage Surprise"
   },
   {
    "p": "Name a Mexican dish",
    "deep": [
     "Pozole",
     "Mole poblano",
     "Chilaquiles",
     "Cochinita pibil",
     "Tlayuda",
     "Sopes",
     "Huaraches",
     "Chiles en nogada"
    ],
    "fakes": [
     "Tolvadas",
     "Pambrilla"
    ],
    "known": [
     "Tacos",
     "Burritos",
     "Enchiladas",
     "Quesadillas",
     "Nachos",
     "Tamales",
     "Fajitas",
     "Guacamole",
     "Chimichanga",
     "Tostadas",
     "Taquitos",
     "Carne asada",
     "Churros",
     "Elote",
     "Birria"
    ],
    "facts": {
     "Chiles en nogada": "Chiles en nogada show the colors of the Mexican flag: green chile, white walnut sauce, red pomegranate.",
     "Tlayuda": "A tlayuda is a giant crispy Oaxacan tortilla, often called Mexican pizza."
    },
    "batch": 1,
    "gentle": "Burrito Grande Supremo"
   },
   {
    "p": "Name a Japanese food",
    "deep": [
     "Okonomiyaki",
     "Onigiri",
     "Karaage",
     "Oden",
     "Chawanmushi",
     "Takoyaki",
     "Omurice",
     "Natto"
    ],
    "fakes": [
     "Tsukemaki",
     "Hanorobe"
    ],
    "known": [
     "Sushi",
     "Ramen",
     "Tempura",
     "Teriyaki",
     "Miso soup",
     "Udon",
     "Edamame",
     "Gyoza",
     "Sashimi",
     "Mochi",
     "Bento",
     "Soba",
     "Yakitori",
     "Katsu",
     "Wagyu",
     "Matcha"
    ],
    "facts": {
     "Chawanmushi": "Chawanmushi is a savory steamed egg custard served in a little cup.",
     "Omurice": "Omurice is an omelet over ketchup fried rice, often with a ketchup drawing on top."
    },
    "batch": 1,
    "gentle": "Teriyaki Toast"
   },
   {
    "p": "Name an Italian dessert",
    "deep": [
     "Zabaglione",
     "Sfogliatella",
     "Semifreddo",
     "Zeppole",
     "Cassata",
     "Bombolone",
     "Pignoli cookies",
     "Struffoli"
    ],
    "fakes": [
     "Brunelline",
     "Torta Vanzetti"
    ],
    "known": [
     "Tiramisu",
     "Cannoli",
     "Gelato",
     "Panna cotta",
     "Biscotti",
     "Spumoni",
     "Affogato",
     "Italian ice"
    ],
    "facts": {
     "Struffoli": "Struffoli is a Neapolitan Christmas pile of tiny fried dough balls coated in honey.",
     "Sfogliatella": "Sfogliatella is a shell-shaped pastry from Naples with dozens of crisp layers."
    },
    "batch": 1,
    "gentle": "Cannoli Clouds"
   },
   {
    "p": "Name a French food",
    "deep": [
     "Cassoulet",
     "Tartiflette",
     "Gougères",
     "Pissaladière",
     "Clafoutis",
     "Blanquette de veau",
     "Aligot",
     "Pithivier"
    ],
    "fakes": [
     "Tarte Morvelle",
     "Gratin Sablonne"
    ],
    "known": [
     "Croissant",
     "Crêpes",
     "Baguette",
     "Quiche",
     "Ratatouille",
     "French onion soup",
     "Crème brûlée",
     "Macarons",
     "Escargot",
     "Coq au vin",
     "Beef bourguignon",
     "Soufflé",
     "Éclair",
     "Croque monsieur",
     "Madeleines"
    ],
    "facts": {
     "Aligot": "Aligot is cheesy mashed potatoes so stretchy they're pulled like taffy.",
     "Clafoutis": "Clafoutis is a baked custard dessert, traditionally made with unpitted cherries."
    },
    "batch": 1,
    "gentle": "Baguette Soufflé"
   },
   {
    "p": "Name a root vegetable",
    "deep": [
     "Rutabaga",
     "Celeriac",
     "Jicama",
     "Salsify",
     "Taro",
     "Burdock",
     "Daikon",
     "Jerusalem artichoke"
    ],
    "fakes": [
     "Fenwick root",
     "Marrowroot"
    ],
    "known": [
     "Carrot",
     "Potato",
     "Beet",
     "Radish",
     "Turnip",
     "Sweet potato",
     "Onion",
     "Garlic",
     "Ginger",
     "Parsnip",
     "Yam"
    ],
    "facts": {
     "Jerusalem artichoke": "The Jerusalem artichoke isn't from Jerusalem and isn't an artichoke. It's the root of a sunflower.",
     "Salsify": "Salsify is nicknamed the oyster plant because some say it tastes like oysters."
    },
    "batch": 1,
    "gentle": "Turniptato"
   },
   {
    "p": "Name a noodle soup",
    "deep": [
     "Bun bo Hue",
     "Jjamppong",
     "Saimin",
     "Mohinga",
     "Lagman",
     "Laksa",
     "Hu tieu",
     "Naengmyeon"
    ],
    "fakes": [
     "Taeng-ki",
     "Sombon noodles"
    ],
    "known": [
     "Ramen",
     "Pho",
     "Chicken noodle soup",
     "Udon",
     "Miso ramen",
     "Wonton noodle soup",
     "Beef noodle soup",
     "Soba",
     "Tonkotsu"
    ],
    "facts": {
     "Saimin": "Saimin is a Hawaiian noodle soup mixing Japanese, Chinese and Filipino influences. McDonald's in Hawaii has sold it.",
     "Mohinga": "Mohinga is a fish noodle soup often called Myanmar's national dish."
    },
    "batch": 1,
    "gentle": "Slurpy Bowl Noodles"
   },
   {
    "p": "Name a British teatime bake",
    "deep": [
     "Battenberg",
     "Bakewell tart",
     "Eccles cake",
     "Welsh cakes",
     "Parkin",
     "Lardy cake",
     "Victoria sponge",
     "Chelsea bun"
    ],
    "fakes": [
     "Dorrington slice",
     "Halsey bun"
    ],
    "known": [
     "Scones",
     "Shortbread",
     "Crumpets",
     "Fruitcake",
     "Lemon drizzle",
     "Carrot cake",
     "Teacake"
    ],
    "facts": {
     "Battenberg": "Battenberg is a pink-and-yellow checkerboard sponge wrapped in marzipan.",
     "Parkin": "Parkin is a sticky oat-and-treacle gingerbread eaten on Bonfire Night in northern England."
    },
    "batch": 1,
    "gentle": "Crumpety Crunch Bun"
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
    },
    "gentle": "Fluffington Retriever"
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
    },
    "gentle": "Glass Walrus"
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
    },
    "gentle": "Puffycumulus"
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
    },
    "gentle": "Snackasaurus"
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
    },
    "gentle": "Woolly Hamster"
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
    },
    "gentle": "Moonbert"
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
    },
    "gentle": "Pillow Shark"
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
    },
    "gentle": "Crested Mumblewing"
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
    },
    "gentle": "Birthday Cake Tree"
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
    },
    "gentle": "Sunnysnap"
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
    },
    "gentle": "Mustangador"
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
    },
    "gentle": "Velvet Fluffshire"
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
    },
    "gentle": "Grumpy Pillowfish"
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
    },
    "gentle": "A muddle of moose"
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
    },
    "gentle": "The Big Spoon"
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
    },
    "gentle": "Rockity Rock"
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
    },
    "gentle": "Sparkle-ite"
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
    },
    "gentle": "Burping Toad"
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
    },
    "gentle": "Spaghetti Snake"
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
    },
    "gentle": "Macaw-Tailed Monkey"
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
    },
    "gentle": "Giggling Whale"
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
    },
    "gentle": "Tickle Bug"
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
    },
    "gentle": "Fuzzy Wuzzy Spider"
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
    },
    "gentle": "Pinecone Owl"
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
    },
    "gentle": "Grumpy Gecko"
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
    },
    "gentle": "Pomkinese"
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
    },
    "gentle": "Pinchy McClaw Crab"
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
    },
    "gentle": "Wiggle Jelly"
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
    },
    "gentle": "Lantern-Eared Bat"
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
    },
    "gentle": "Fuzzbottom Mouse"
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
    },
    "gentle": "Antlered Moose-Goat"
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
    },
    "gentle": "Rainbow Bubble Fish"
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
    },
    "gentle": "Pokey McPrickle"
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
    },
    "gentle": "Leafy Lou"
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
    },
    "gentle": "Mirror Rain"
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
    },
    "gentle": "Lava Puddle"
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
    },
    "gentle": "Splashy Falls"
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
    },
    "gentle": "The Dustbowl Dunes"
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
    },
    "gentle": "Mount Snowpeak"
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
    },
    "gentle": "The Wiggly River"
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
    },
    "gentle": "Coconut Cove Island"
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
    },
    "gentle": "Glitter Moth"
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
    },
    "gentle": "Thunderbeak Hawk"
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
    },
    "gentle": "Tuxedo Penguin"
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
    },
    "gentle": "Floppity Bunny"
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
    },
    "gentle": "Fuzzy Green Goo"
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
    },
    "gentle": "Planet Zorbo"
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
    },
    "gentle": "Comet Sparkletail"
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
    },
    "gentle": "Grumpy Puffball Fish"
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
    },
    "gentle": "Fluffy Swamp Tiger"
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
    },
    "gentle": "Moa-Duck"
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
    },
    "gentle": "Speedy Turtle"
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
    },
    "gentle": "Kangaroo-Bear"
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
    },
    "gentle": "Swirly Snailshell"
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
    },
    "gentle": "Rainbow Sparkle Orchid"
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
    },
    "gentle": "Crunchy Seedball"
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
    },
    "gentle": "Fluffy Highland Sheepcow"
   },
   {
    "p": "Name a type of eagle",
    "deep": [
     "Harpy eagle",
     "Philippine eagle",
     "Steller's sea eagle",
     "Martial eagle",
     "Crowned eagle",
     "Verreaux's eagle",
     "Wedge-tailed eagle",
     "Booted eagle"
    ],
    "fakes": [
     "Ridgeback eagle",
     "Ember eagle"
    ],
    "known": [
     "Bald eagle",
     "Golden eagle",
     "White-tailed eagle",
     "African fish eagle",
     "Tawny eagle",
     "Spotted eagle"
    ],
    "facts": {
     "Philippine eagle": "The Philippine eagle is the national bird of the Philippines and one of the biggest eagles alive.",
     "Steller's sea eagle": "Steller's sea eagle, from Russia's Far East, is often called the heaviest eagle in the world."
    },
    "batch": 1,
    "gentle": "Thunderclaw eagle"
   },
   {
    "p": "Name a type of parrot",
    "deep": [
     "Kakapo",
     "Kea",
     "Caique",
     "Eclectus",
     "Galah",
     "Hyacinth macaw",
     "Rosella",
     "Kaka"
    ],
    "fakes": [
     "Bandit parrot",
     "Corvina parakeet"
    ],
    "known": [
     "Macaw",
     "Cockatoo",
     "Parakeet",
     "Budgie",
     "African grey",
     "Cockatiel",
     "Lovebird",
     "Amazon parrot",
     "Conure",
     "Lorikeet"
    ],
    "facts": {
     "Kakapo": "The kakapo is a flightless, nocturnal parrot from New Zealand and the heaviest parrot in the world.",
     "Kea": "Kea are alpine parrots from New Zealand known for pulling the rubber off parked cars."
    },
    "batch": 1,
    "gentle": "Rainbow chatterbird"
   },
   {
    "p": "Name a salamander or newt",
    "deep": [
     "Hellbender",
     "Mudpuppy",
     "Olm",
     "Siren",
     "Amphiuma",
     "Japanese giant salamander",
     "Chinese giant salamander",
     "Ensatina"
    ],
    "fakes": [
     "Brookback newt",
     "Ozark slider"
    ],
    "known": [
     "Axolotl",
     "Newt",
     "Fire salamander",
     "Tiger salamander",
     "Spotted salamander",
     "Red eft"
    ],
    "facts": {
     "Olm": "The olm is a blind European cave salamander that can live more than 100 years.",
     "Hellbender": "The hellbender is North America's biggest salamander, nicknamed the snot otter."
    },
    "batch": 1,
    "gentle": "Squishy newt"
   },
   {
    "p": "Name a seabird",
    "deep": [
     "Gannet",
     "Blue-footed booby",
     "Frigatebird",
     "Shearwater",
     "Skua",
     "Kittiwake",
     "Petrel",
     "Auklet"
    ],
    "fakes": [
     "Driftwing",
     "Saltmarsh gilly"
    ],
    "known": [
     "Seagull",
     "Pelican",
     "Puffin",
     "Albatross",
     "Cormorant",
     "Sandpiper",
     "Tern",
     "Penguin",
     "Gull"
    ],
    "facts": {
     "Frigatebird": "Male frigatebirds puff up a giant red throat pouch like a balloon.",
     "Blue-footed booby": "Male blue-footed boobies show off their bright blue feet in a strutting dance."
    },
    "batch": 1,
    "gentle": "Puffinwing gull"
   },
   {
    "p": "Name a squid, octopus or relative",
    "deep": [
     "Vampire squid",
     "Dumbo octopus",
     "Mimic octopus",
     "Blue-ringed octopus",
     "Colossal squid",
     "Humboldt squid",
     "Bobtail squid",
     "Glass squid"
    ],
    "fakes": [
     "Thimble octopus",
     "Ribbonfin squid"
    ],
    "known": [
     "Octopus",
     "Squid",
     "Cuttlefish",
     "Giant squid",
     "Giant Pacific octopus",
     "Nautilus",
     "Calamari"
    ],
    "facts": {
     "Mimic octopus": "The mimic octopus impersonates lionfish, sea snakes and flatfish.",
     "Humboldt squid": "Humboldt squid are nicknamed red devils because they flash red and white."
    },
    "batch": 1,
    "gentle": "Wobbly octopus"
   },
   {
    "p": "Name a type of beetle",
    "deep": [
     "Hercules beetle",
     "Bombardier beetle",
     "Goliath beetle",
     "Click beetle",
     "Tiger beetle",
     "Rhinoceros beetle",
     "Jewel beetle",
     "Diving beetle"
    ],
    "fakes": [
     "Copperback beetle",
     "Lantern weevil"
    ],
    "known": [
     "Ladybug",
     "Firefly",
     "June bug",
     "Dung beetle",
     "Stag beetle",
     "Japanese beetle",
     "Scarab",
     "Weevil"
    ],
    "facts": {
     "Bombardier beetle": "The bombardier beetle sprays a boiling chemical blast from its rear when threatened.",
     "Click beetle": "A click beetle on its back can flip itself into the air with a loud click."
    },
    "batch": 1,
    "gentle": "Rumble beetle"
   },
   {
    "p": "Name a bee or wasp",
    "deep": [
     "Mason bee",
     "Leafcutter bee",
     "Cicada killer",
     "Tarantula hawk",
     "Mud dauber",
     "Sweat bee",
     "Orchid bee",
     "Velvet ant"
    ],
    "fakes": [
     "Ember wasp",
     "Sorrel bee"
    ],
    "known": [
     "Honeybee",
     "Bumblebee",
     "Wasp",
     "Hornet",
     "Yellowjacket",
     "Killer bee",
     "Paper wasp",
     "Murder hornet",
     "Carpenter bee"
    ],
    "facts": {
     "Velvet ant": "The velvet ant is actually a wingless wasp, nicknamed cow killer for its painful sting.",
     "Tarantula hawk": "The tarantula hawk is a wasp that hunts tarantulas. It's New Mexico's state insect."
    },
    "batch": 1,
    "gentle": "Bumbleflap bee"
   },
   {
    "p": "Name a starfish or sea urchin relative",
    "deep": [
     "Brittle star",
     "Crown-of-thorns starfish",
     "Basket star",
     "Feather star",
     "Sea lily",
     "Sunflower sea star",
     "Pincushion star",
     "Heart urchin"
    ],
    "fakes": [
     "Velvet sea plum",
     "Glass star"
    ],
    "known": [
     "Starfish",
     "Sea star",
     "Sea urchin",
     "Sand dollar",
     "Sea cucumber"
    ],
    "facts": {
     "Sunflower sea star": "The sunflower sea star can have up to 24 arms and is fast for a starfish.",
     "Feather star": "Feather stars can swim by waving their feathery arms."
    },
    "batch": 1,
    "gentle": "Squishy sea star"
   },
   {
    "p": "Name a grass or grain plant",
    "deep": [
     "Sorghum",
     "Teff",
     "Millet",
     "Spelt",
     "Fonio",
     "Triticale",
     "Timothy grass",
     "Lemongrass"
    ],
    "fakes": [
     "Velvetfoot grass",
     "Merrow wheat"
    ],
    "known": [
     "Wheat",
     "Corn",
     "Rice",
     "Oats",
     "Barley",
     "Rye",
     "Bamboo",
     "Sugarcane",
     "Bermuda grass",
     "Kentucky bluegrass",
     "Pampas grass"
    ],
    "facts": {
     "Triticale": "Triticale is a cross between wheat and rye.",
     "Teff": "Teff is a tiny Ethiopian grain used to make injera."
    },
    "batch": 1,
    "gentle": "Fluffy fieldgrass"
   },
   {
    "p": "Name a fern or moss",
    "deep": [
     "Horsetail",
     "Maidenhair fern",
     "Staghorn fern",
     "Sphagnum moss",
     "Clubmoss",
     "Bracken",
     "Tree fern",
     "Resurrection fern"
    ],
    "fakes": [
     "Lantern moss",
     "Copperleaf fern"
    ],
    "known": [
     "Boston fern",
     "Moss",
     "Fern",
     "Bird's nest fern",
     "Spanish moss"
    ],
    "facts": {
     "Resurrection fern": "The resurrection fern can dry up and look dead, then turn green again after it rains.",
     "Horsetail": "Horsetails are survivors of a plant family that grew as big as trees hundreds of millions of years ago."
    },
    "batch": 1,
    "gentle": "Featherfluff fern"
   },
   {
    "p": "Name a type of bear",
    "deep": [
     "Sun bear",
     "Sloth bear",
     "Spectacled bear",
     "Spirit bear",
     "Moon bear",
     "Cave bear",
     "Short-faced bear",
     "Gobi bear"
    ],
    "fakes": [
     "Highland ash bear",
     "Tundra dwarf bear"
    ],
    "known": [
     "Grizzly bear",
     "Polar bear",
     "Black bear",
     "Brown bear",
     "Giant panda",
     "Kodiak bear"
    ],
    "facts": {
     "Spirit bear": "The spirit bear is a white-coated black bear from the rainforests of British Columbia.",
     "Sloth bear": "Sloth bears vacuum up termites through a gap in their front teeth."
    },
    "batch": 1,
    "gentle": "Cuddlepaw bear"
   },
   {
    "p": "Name a seal, sea lion or walrus",
    "deep": [
     "Leopard seal",
     "Weddell seal",
     "Monk seal",
     "Ribbon seal",
     "Crabeater seal",
     "Steller sea lion",
     "Hooded seal",
     "Bearded seal"
    ],
    "fakes": [
     "Banded fur seal",
     "Kelp seal"
    ],
    "known": [
     "Walrus",
     "Harbor seal",
     "Sea lion",
     "California sea lion",
     "Elephant seal",
     "Harp seal",
     "Fur seal",
     "Gray seal"
    ],
    "facts": {
     "Hooded seal": "Male hooded seals inflate a red balloon-like membrane out of one nostril.",
     "Crabeater seal": "Crabeater seals don't eat crabs. They strain krill through their lobed teeth."
    },
    "batch": 1,
    "gentle": "Blubberbelly seal"
   },
   {
    "p": "Name a snail or slug",
    "deep": [
     "Banana slug",
     "Giant African land snail",
     "Cone snail",
     "Nudibranch",
     "Apple snail",
     "Leopard slug",
     "Sea hare",
     "Mystery snail"
    ],
    "fakes": [
     "Sapphire slug",
     "Thimble snail"
    ],
    "known": [
     "Garden snail",
     "Slug",
     "Sea snail",
     "Escargot",
     "Conch"
    ],
    "facts": {
     "Banana slug": "The banana slug is a bright yellow slug and the mascot of UC Santa Cruz.",
     "Cone snail": "Cone snails harpoon fish with a venomous tooth."
    },
    "batch": 1,
    "gentle": "Zoomy snail"
   },
   {
    "p": "Name a duck or goose",
    "deep": [
     "Mandarin duck",
     "Bufflehead",
     "Canvasback",
     "Merganser",
     "Eider",
     "Barnacle goose",
     "Harlequin duck",
     "Shoveler"
    ],
    "fakes": [
     "Copperhead teal",
     "Lantern duck"
    ],
    "known": [
     "Mallard",
     "Canada goose",
     "Wood duck",
     "Pekin duck",
     "Snow goose",
     "Muscovy duck",
     "Teal"
    ],
    "facts": {
     "Eider": "Eider down is collected from their nests to stuff eiderdown comforters.",
     "Barnacle goose": "In the Middle Ages people believed barnacle geese hatched from barnacles."
    },
    "batch": 1,
    "gentle": "Puddle-hopper duck"
   },
   {
    "p": "Name a poisonous plant",
    "deep": [
     "Monkshood",
     "Castor bean",
     "Manchineel",
     "Rosary pea",
     "Water hemlock",
     "Giant hogweed",
     "Lily of the valley",
     "White snakeroot"
    ],
    "fakes": [
     "Black lantern vine",
     "Widow's bell"
    ],
    "known": [
     "Poison ivy",
     "Poison oak",
     "Poison sumac",
     "Hemlock",
     "Foxglove",
     "Oleander",
     "Nightshade"
    ],
    "facts": {
     "Manchineel": "The manchineel tree is so toxic that standing under it in the rain can blister your skin.",
     "White snakeroot": "Cows that ate white snakeroot passed the poison into their milk. 'Milk sickness' killed Abraham Lincoln's mother."
    },
    "batch": 1,
    "gentle": "Deathberry bush"
   },
   {
    "p": "Name a tropical fruit",
    "deep": [
     "Durian",
     "Rambutan",
     "Mangosteen",
     "Cherimoya",
     "Soursop",
     "Salak",
     "Jabuticaba",
     "Longan"
    ],
    "fakes": [
     "Kalamango",
     "Tamburu"
    ],
    "known": [
     "Mango",
     "Pineapple",
     "Papaya",
     "Banana",
     "Coconut",
     "Guava",
     "Passion fruit",
     "Kiwi",
     "Lychee",
     "Dragon fruit",
     "Star fruit",
     "Jackfruit"
    ],
    "facts": {
     "Jabuticaba": "Jabuticaba is a Brazilian fruit that grows straight out of the tree trunk.",
     "Salak": "Salak is called snake fruit because of its scaly reddish-brown skin."
    },
    "batch": 1,
    "gentle": "Banana-mango-melon"
   },
   {
    "p": "Name a crocodile or alligator relative",
    "deep": [
     "Gharial",
     "Mugger crocodile",
     "False gharial",
     "Dwarf crocodile",
     "Black caiman",
     "Chinese alligator",
     "Orinoco crocodile",
     "Cuban crocodile"
    ],
    "fakes": [
     "Ridge-snout caiman",
     "Gulf mugger"
    ],
    "known": [
     "Alligator",
     "Crocodile",
     "American alligator",
     "Caiman",
     "Nile crocodile",
     "Saltwater crocodile"
    ],
    "facts": {
     "Gharial": "Male gharials grow a bulbous knob on their snout called a ghara, after an Indian pot.",
     "Chinese alligator": "The Chinese alligator is one of only two alligator species in the world."
    },
    "batch": 1,
    "gentle": "Grinning river croc"
   },
   {
    "p": "Name a desert animal",
    "deep": [
     "Thorny devil",
     "Jerboa",
     "Addax",
     "Gila monster",
     "Kangaroo rat",
     "Sandgrouse",
     "Desert tortoise",
     "Chuckwalla"
    ],
    "fakes": [
     "Dune possum",
     "Sahara mole-hare"
    ],
    "known": [
     "Camel",
     "Scorpion",
     "Rattlesnake",
     "Roadrunner",
     "Coyote",
     "Lizard",
     "Tarantula",
     "Meerkat",
     "Fennec fox",
     "Vulture"
    ],
    "facts": {
     "Kangaroo rat": "Kangaroo rats can live their whole lives without drinking water, getting it from seeds.",
     "Sandgrouse": "Male sandgrouse soak their belly feathers in water and fly it back to their chicks."
    },
    "batch": 1,
    "gentle": "Dune possum"
   },
   {
    "p": "Name a rainforest animal",
    "deep": [
     "Okapi",
     "Tapir",
     "Kinkajou",
     "Binturong",
     "Cassowary",
     "Tarsier",
     "Coati",
     "Hoatzin"
    ],
    "fakes": [
     "Velvet tapirling",
     "Spotted kinkaroo"
    ],
    "known": [
     "Sloth",
     "Jaguar",
     "Toucan",
     "Monkey",
     "Tree frog",
     "Gorilla",
     "Orangutan",
     "Parrot",
     "Anaconda",
     "Macaw",
     "Chimpanzee",
     "Poison dart frog"
    ],
    "facts": {
     "Binturong": "The binturong smells like buttered popcorn.",
     "Hoatzin": "Hoatzin chicks have claws on their wings for climbing."
    },
    "batch": 1,
    "gentle": "Spotted kinkaroo"
   },
   {
    "p": "Name a US national park",
    "deep": [
     "Gates of the Arctic",
     "Dry Tortugas",
     "Great Basin",
     "Congaree",
     "Isle Royale",
     "Kobuk Valley",
     "Black Canyon of the Gunnison",
     "Theodore Roosevelt"
    ],
    "fakes": [
     "Cedar Hollow National Park",
     "Painted Bluffs National Park"
    ],
    "known": [
     "Yellowstone",
     "Yosemite",
     "Grand Canyon",
     "Zion",
     "Glacier",
     "Everglades",
     "Acadia",
     "Rocky Mountain",
     "Great Smoky Mountains",
     "Arches",
     "Grand Teton",
     "Olympic",
     "Joshua Tree",
     "Bryce Canyon",
     "Death Valley",
     "Sequoia"
    ],
    "facts": {
     "Gates of the Arctic": "Gates of the Arctic National Park has no roads or trails at all.",
     "Dry Tortugas": "Dry Tortugas is almost all ocean, with a huge brick fort on a tiny island."
    },
    "batch": 1,
    "gentle": "Bigfoot Woods National Park"
   },
   {
    "p": "Name a sea",
    "deep": [
     "Sargasso Sea",
     "Bering Sea",
     "Coral Sea",
     "Sea of Okhotsk",
     "Weddell Sea",
     "Tasman Sea",
     "Barents Sea",
     "Sea of Azov"
    ],
    "fakes": [
     "Sea of Tarvos",
     "Meridian Sea"
    ],
    "known": [
     "Mediterranean Sea",
     "Caribbean Sea",
     "Red Sea",
     "Dead Sea",
     "Black Sea",
     "Caspian Sea",
     "Baltic Sea",
     "North Sea",
     "South China Sea",
     "Arabian Sea",
     "Atlantic Ocean",
     "Pacific Ocean"
    ],
    "facts": {
     "Sargasso Sea": "The Sargasso Sea is the only sea with no coastline. Ocean currents form its edges.",
     "Sea of Azov": "The Sea of Azov is the shallowest sea in the world, about 14 meters at its deepest."
    },
    "batch": 1,
    "gentle": "Sea of Whispers"
   },
   {
    "p": "Name a famous lake",
    "deep": [
     "Lake Baikal",
     "Lake Titicaca",
     "Lake Natron",
     "Lake Hillier",
     "Crater Lake",
     "Lake Tanganyika",
     "Lake Bled",
     "Lake Retba"
    ],
    "fakes": [
     "Lake Varlow",
     "Lake Mirrin"
    ],
    "known": [
     "Lake Superior",
     "Lake Michigan",
     "Lake Huron",
     "Lake Erie",
     "Lake Ontario",
     "Lake Tahoe",
     "Loch Ness",
     "Great Salt Lake",
     "Lake Victoria",
     "Lake Geneva",
     "Lake Como",
     "Lake Placid"
    ],
    "facts": {
     "Lake Hillier": "Lake Hillier in Western Australia is bright bubblegum pink.",
     "Lake Baikal": "Lake Baikal in Siberia holds about a fifth of all the unfrozen fresh water on Earth."
    },
    "batch": 1,
    "gentle": "Lake Sparkle"
   },
   {
    "p": "Name a famous canyon or cave",
    "deep": [
     "Son Doong",
     "Waitomo Glowworm Caves",
     "Fish River Canyon",
     "Copper Canyon",
     "Cave of the Crystals",
     "Fingal's Cave",
     "Eisriesenwelt",
     "Colca Canyon"
    ],
    "fakes": [
     "Kessling Caverns",
     "Duskwater Canyon"
    ],
    "known": [
     "Grand Canyon",
     "Bryce Canyon",
     "Antelope Canyon",
     "Mammoth Cave",
     "Carlsbad Caverns",
     "Luray Caverns",
     "Blue Grotto"
    ],
    "facts": {
     "Son Doong": "Son Doong in Vietnam is the world's largest cave, with its own jungle and clouds inside.",
     "Fingal's Cave": "Fingal's Cave is a Scottish sea cave of six-sided basalt columns that inspired a Mendelssohn overture."
    },
    "batch": 1,
    "gentle": "Echo Echo Canyon"
   },
   {
    "p": "Name a songbird",
    "deep": [
     "Wood thrush",
     "Lyrebird",
     "Meadowlark",
     "Bobolink",
     "Skylark",
     "Hermit thrush",
     "Veery",
     "Pied butcherbird"
    ],
    "fakes": [
     "Silver warbler",
     "Amber lark"
    ],
    "known": [
     "Robin",
     "Cardinal",
     "Blue jay",
     "Mockingbird",
     "Canary",
     "Sparrow",
     "Finch",
     "Warbler",
     "Nightingale",
     "Bluebird",
     "Wren",
     "Oriole",
     "Goldfinch",
     "Chickadee"
    ],
    "facts": {
     "Lyrebird": "Lyrebirds can mimic chainsaws and camera shutters.",
     "Wood thrush": "The wood thrush can sing two notes at once and harmonize with itself."
    },
    "batch": 1,
    "gentle": "Melody finch"
   },
   {
    "p": "Name a pig or wild pig",
    "deep": [
     "Babirusa",
     "Bearded pig",
     "Red river hog",
     "Pygmy hog",
     "Kunekune",
     "Mangalica",
     "Visayan warty pig",
     "Giant forest hog"
    ],
    "fakes": [
     "Highland tusker",
     "Moss hog"
    ],
    "known": [
     "Pig",
     "Wild boar",
     "Warthog",
     "Potbellied pig",
     "Hog",
     "Javelina",
     "Guinea hog"
    ],
    "facts": {
     "Babirusa": "A male babirusa's upper tusks grow up through its snout and curl back toward its face.",
     "Mangalica": "The Mangalica is a Hungarian pig with a curly woolly coat, like a sheep."
    },
    "batch": 1,
    "gentle": "Truffle snout hog"
   },
   {
    "p": "Name a spiky or armored animal",
    "deep": [
     "Tenrec",
     "Pink fairy armadillo",
     "Three-banded armadillo",
     "Crested porcupine",
     "Tree porcupine",
     "Long-eared hedgehog",
     "Giant armadillo",
     "Long-beaked echidna"
    ],
    "fakes": [
     "Thistle shrew",
     "Brushback armadillo"
    ],
    "known": [
     "Hedgehog",
     "Porcupine",
     "Armadillo",
     "Pangolin",
     "Echidna",
     "Nine-banded armadillo"
    ],
    "facts": {
     "Three-banded armadillo": "The three-banded armadillo is the only armadillo that can roll into a complete ball.",
     "Pink fairy armadillo": "The pink fairy armadillo is the smallest armadillo and fits in the palm of your hand."
    },
    "batch": 1,
    "gentle": "Spiky ball mouse"
   },
   {
    "p": "Name a type of hummingbird",
    "deep": [
     "Bee hummingbird",
     "Sword-billed hummingbird",
     "Rufous hummingbird",
     "Calliope hummingbird",
     "Costa's hummingbird",
     "Giant hummingbird",
     "Broad-tailed hummingbird",
     "Black-chinned hummingbird"
    ],
    "fakes": [
     "Ashfeather hummingbird",
     "Glacier hummingbird"
    ],
    "known": [
     "Ruby-throated hummingbird",
     "Anna's hummingbird"
    ],
    "facts": {
     "Bee hummingbird": "The bee hummingbird from Cuba is the smallest bird in the world.",
     "Sword-billed hummingbird": "The sword-billed hummingbird's bill is longer than the rest of its body."
    },
    "batch": 1,
    "gentle": "Speedy buzzwing hummingbird"
   },
   {
    "p": "Name a pine or other evergreen",
    "deep": [
     "Bristlecone pine",
     "Monkey puzzle tree",
     "Norfolk Island pine",
     "Larch",
     "Wollemi pine",
     "Dawn redwood",
     "Lodgepole pine",
     "Ponderosa pine"
    ],
    "fakes": [
     "Silverhorn pine",
     "Cascade ash-fir"
    ],
    "known": [
     "Pine",
     "Spruce",
     "Fir",
     "Cedar",
     "Redwood",
     "Sequoia",
     "Douglas fir",
     "Hemlock",
     "Juniper",
     "Cypress",
     "Blue spruce",
     "Yew"
    ],
    "facts": {
     "Bristlecone pine": "Some bristlecone pines are nearly 5,000 years old.",
     "Wollemi pine": "The Wollemi pine was known only from fossils until it was found alive in Australia in 1994."
    },
    "batch": 1,
    "gentle": "Christmas spruce pine"
   },
   {
    "p": "Name a fox or wild dog",
    "deep": [
     "Dhole",
     "Bat-eared fox",
     "African wild dog",
     "Maned wolf",
     "Bush dog",
     "Raccoon dog",
     "Ethiopian wolf",
     "Kit fox"
    ],
    "fakes": [
     "Ridge jackal",
     "Salt fox"
    ],
    "known": [
     "Red fox",
     "Arctic fox",
     "Gray fox",
     "Fennec fox",
     "Coyote",
     "Wolf",
     "Gray wolf",
     "Dingo",
     "Jackal"
    ],
    "facts": {
     "Maned wolf": "The maned wolf is a long-legged South American canid that isn't actually a wolf.",
     "Raccoon dog": "The raccoon dog is the only member of the dog family that hibernates."
    },
    "batch": 1,
    "gentle": "Snowball fox"
   },
   {
    "p": "Name a freshwater fish",
    "deep": [
     "Muskellunge",
     "Gar",
     "Paddlefish",
     "Bowfin",
     "Sturgeon",
     "Burbot",
     "Sauger",
     "Arapaima"
    ],
    "fakes": [
     "Ridge bass",
     "Silverfin pike"
    ],
    "known": [
     "Trout",
     "Bass",
     "Catfish",
     "Salmon",
     "Carp",
     "Perch",
     "Bluegill",
     "Crappie",
     "Pike",
     "Walleye",
     "Largemouth bass",
     "Rainbow trout",
     "Sunfish"
    ],
    "facts": {
     "Paddlefish": "The paddlefish has a long paddle-shaped snout covered in sensors for finding plankton.",
     "Arapaima": "The arapaima, an Amazon giant, has to come up and gulp air."
    },
    "batch": 1,
    "gentle": "Rainbow bass"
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
    },
    "gentle": "Mona Lisa's Cousin"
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
    },
    "gentle": "Rufus McGrumble"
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
    },
    "gentle": "Elbow Lad"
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
    },
    "gentle": "The Wardell Dentist"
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
    },
    "gentle": "Mall Monster Mayhem"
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
    },
    "gentle": "Gizmatron 3000"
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
    },
    "gentle": "Sneezing Cat"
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
    },
    "gentle": "Peanut Butter & Jelly Jones"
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
    },
    "gentle": "Grumbleflump"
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
    },
    "gentle": "Mumbles McGee"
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
    },
    "gentle": "Professor Pudding"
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
    },
    "gentle": "Captain Purrsnip"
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
    },
    "gentle": "Detective Clue McSnoop"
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
    },
    "gentle": "Turbo Tock"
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
    },
    "gentle": "Sir Fluffington"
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
    },
    "gentle": "The Thimble Rook"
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
    },
    "gentle": "Thunder Kettle"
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
    },
    "gentle": "The Spacey McSpaceface"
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
    },
    "gentle": "The Laughingtons"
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
    },
    "gentle": "Smarty Pants Academy"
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
    },
    "gentle": "Sir Pokesalot's Sword"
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
    },
    "gentle": "Laser Badger"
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
    },
    "gentle": "Wigglesworth the Hamster"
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
    },
    "gentle": "Doctor Meanypants"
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
    },
    "gentle": "The Amazing Presto Pete"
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
    },
    "gentle": "Cartoonville"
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
    },
    "gentle": "Sir Wiggles"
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
    },
    "gentle": "Twirl-a-Tron"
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
    },
    "gentle": "Barnaby Bran"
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
    },
    "gentle": "Rumbles the Ram-Bear"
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
    },
    "gentle": "The Swamp Sneezer"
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
    },
    "gentle": "Strumbone"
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
    },
    "gentle": "The Groovy Grandpas"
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
    },
    "gentle": "Confused Moose"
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
    },
    "gentle": "Lakeside Muskrats"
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
    },
    "gentle": "Professor Talksalot the Parrot"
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
    },
    "gentle": "Captain Peg-Leg McGee"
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
    },
    "gentle": "Sparkleflame the Dragon"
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
    },
    "gentle": "The Toaster Twist"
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
    },
    "gentle": "Chuckles McGee"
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
    },
    "gentle": "Mystery Mansion Dash"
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
    },
    "gentle": "Bleepo"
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
    },
    "gentle": "The Burger Palace of Doom"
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
    },
    "gentle": "The Zoom-Zoom Mobile"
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
    },
    "gentle": "Moonmallow Clusters"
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
    },
    "gentle": "Pinner Pickles"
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
    },
    "gentle": "Turbo Tortuga"
   },
   {
    "p": "Name a Pokémon",
    "deep": [
     "Mimikyu",
     "Wooper",
     "Klefki",
     "Sudowoodo",
     "Spheal",
     "Bidoof",
     "Trubbish",
     "Wobbuffet"
    ],
    "fakes": [
     "Grumbulb",
     "Fizzlet"
    ],
    "known": [
     "Pikachu",
     "Charizard",
     "Bulbasaur",
     "Squirtle",
     "Charmander",
     "Eevee",
     "Jigglypuff",
     "Mewtwo",
     "Snorlax",
     "Meowth",
     "Gengar",
     "Psyduck",
     "Lucario",
     "Mew",
     "Magikarp",
     "Ditto",
     "Greninja"
    ],
    "facts": {
     "Klefki": "Klefki is a Pokémon that's a living key ring and collects keys.",
     "Trubbish": "Trubbish is a Pokémon based on a bag of garbage."
    },
    "batch": 1,
    "gentle": "Grumbulb"
   },
   {
    "p": "Name a Star Wars character",
    "deep": [
     "Wedge Antilles",
     "Admiral Ackbar",
     "Bossk",
     "Greedo",
     "Mon Mothma",
     "Nien Nunb",
     "Salacious Crumb",
     "Max Rebo"
    ],
    "fakes": [
     "Tolan Brask",
     "Admiral Kessin"
    ],
    "known": [
     "Luke Skywalker",
     "Darth Vader",
     "Han Solo",
     "Princess Leia",
     "Yoda",
     "Chewbacca",
     "R2-D2",
     "C-3PO",
     "Obi-Wan Kenobi",
     "Boba Fett",
     "Lando Calrissian",
     "Jabba the Hutt",
     "Emperor Palpatine",
     "Kylo Ren",
     "Rey",
     "Anakin Skywalker",
     "Padmé",
     "Grogu",
     "Ahsoka"
    ],
    "facts": {
     "Salacious Crumb": "Salacious Crumb is Jabba the Hutt's cackling pet, kept around to make Jabba laugh.",
     "Nien Nunb": "Nien Nunb, Lando's co-pilot, speaks lines recorded in the Kenyan language Haya."
    },
    "batch": 1,
    "gentle": "Captain Zoomtrooper"
   },
   {
    "p": "Name a Harry Potter character",
    "deep": [
     "Mundungus Fletcher",
     "Kingsley Shacklebolt",
     "Gilderoy Lockhart",
     "Nymphadora Tonks",
     "Peeves",
     "Arabella Figg",
     "Dedalus Diggle",
     "Xenophilius Lovegood"
    ],
    "fakes": [
     "Thaddeus Wormwell",
     "Ophelia Grimsby"
    ],
    "known": [
     "Harry Potter",
     "Hermione Granger",
     "Ron Weasley",
     "Dumbledore",
     "Snape",
     "Voldemort",
     "Hagrid",
     "Draco Malfoy",
     "Sirius Black",
     "Dobby",
     "Neville Longbottom",
     "Luna Lovegood",
     "Ginny Weasley",
     "McGonagall",
     "Bellatrix Lestrange",
     "Fred Weasley",
     "George Weasley",
     "Lupin",
     "Hedwig",
     "Dudley"
    ],
    "facts": {
     "Arabella Figg": "Arabella Figg is Harry's cat-loving neighbor who's secretly a Squib.",
     "Dedalus Diggle": "Dedalus Diggle is the excitable wizard who bows to Harry in a shop in the first book."
    },
    "batch": 1,
    "gentle": "Professor Wandsworth"
   },
   {
    "p": "Name a Simpsons character",
    "deep": [
     "Hans Moleman",
     "Disco Stu",
     "Gil",
     "Sideshow Mel",
     "Cletus",
     "Dr. Nick",
     "Professor Frink",
     "Kirk Van Houten"
    ],
    "fakes": [
     "Officer Dunwoody",
     "Gus Pemberton"
    ],
    "known": [
     "Homer",
     "Marge",
     "Bart",
     "Lisa",
     "Maggie",
     "Mr. Burns",
     "Smithers",
     "Ned Flanders",
     "Moe",
     "Krusty",
     "Apu",
     "Milhouse",
     "Sideshow Bob",
     "Ralph Wiggum",
     "Chief Wiggum",
     "Barney",
     "Nelson",
     "Lenny",
     "Carl",
     "Principal Skinner",
     "Grampa",
     "Comic Book Guy",
     "Otto",
     "Patty",
     "Selma"
    ],
    "facts": {
     "Disco Stu": "Disco Stu's jacket was supposed to say 'Disco Stud' but he ran out of room.",
     "Hans Moleman": "Hans Moleman suffers so much bad luck he has 'died' many times on the show."
    },
    "batch": 1,
    "gentle": "Uncle Donut"
   },
   {
    "p": "Name a Marvel movie",
    "deep": [
     "Eternals",
     "Shang-Chi",
     "Ant-Man and the Wasp",
     "The Incredible Hulk",
     "Thor: The Dark World",
     "Black Widow",
     "The Marvels",
     "Iron Man 2"
    ],
    "fakes": [
     "Thor: Twilight of Asgard",
     "Doctor Strange in the Mirror Realm"
    ],
    "known": [
     "Iron Man",
     "The Avengers",
     "Black Panther",
     "Thor",
     "Captain America",
     "Spider-Man",
     "Guardians of the Galaxy",
     "Doctor Strange",
     "Avengers: Endgame",
     "Avengers: Infinity War",
     "Ant-Man",
     "Captain Marvel",
     "Deadpool",
     "Thor: Ragnarok",
     "Captain America: Civil War"
    ],
    "facts": {
     "The Incredible Hulk": "The Incredible Hulk (2008) is the only MCU movie where Edward Norton played Bruce Banner.",
     "Eternals": "Eternals was directed by Chloé Zhao, who had just won the Oscar for Best Director."
    },
    "batch": 1,
    "gentle": "Thor: Hammer Time"
   },
   {
    "p": "Name a Nintendo character",
    "deep": [
     "Rosalina",
     "Captain Falcon",
     "Ness",
     "Isabelle",
     "King Dedede",
     "Shy Guy",
     "Toadsworth",
     "Dixie Kong"
    ],
    "fakes": [
     "Captain Brinkley",
     "Pipwick"
    ],
    "known": [
     "Mario",
     "Luigi",
     "Princess Peach",
     "Bowser",
     "Yoshi",
     "Donkey Kong",
     "Link",
     "Zelda",
     "Kirby",
     "Pikachu",
     "Samus",
     "Toad",
     "Wario",
     "Waluigi",
     "Diddy Kong",
     "Fox McCloud",
     "Ganondorf"
    ],
    "facts": {
     "Isabelle": "Isabelle is the cheerful shih tzu assistant from Animal Crossing.",
     "Ness": "Ness is the baseball-bat-swinging kid hero of EarthBound."
    },
    "batch": 1,
    "gentle": "Pipwick"
   },
   {
    "p": "Name a Taylor Swift song",
    "deep": [
     "Getaway Car",
     "The Last Great American Dynasty",
     "Betty",
     "Mr. Perfectly Fine",
     "Clean",
     "Dear John",
     "Seven",
     "Long Live"
    ],
    "fakes": [
     "Paper Lanterns",
     "Northern Lights"
    ],
    "known": [
     "Shake It Off",
     "Love Story",
     "Blank Space",
     "Anti-Hero",
     "Cruel Summer",
     "Bad Blood",
     "You Belong with Me",
     "Style",
     "Wildest Dreams",
     "All Too Well",
     "We Are Never Ever Getting Back Together",
     "Cardigan",
     "Delicate",
     "Lover",
     "Look What You Made Me Do",
     "22",
     "Our Song",
     "Fearless",
     "Mine",
     "Enchanted",
     "Karma",
     "Willow",
     "Teardrops on My Guitar",
     "Paper Rings"
    ],
    "facts": {
     "The Last Great American Dynasty": "The Last Great American Dynasty is about Rebekah Harkness, who once owned Taylor's Rhode Island mansion.",
     "Betty": "Betty was co-written under the secret pen name William Bowery."
    },
    "batch": 1,
    "gentle": "Glitter Heartbreak"
   },
   {
    "p": "Name a Beatles song",
    "deep": [
     "Rocky Raccoon",
     "Octopus's Garden",
     "Savoy Truffle",
     "The Continuing Story of Bungalow Bill",
     "Doctor Robert",
     "Mean Mr. Mustard",
     "Polythene Pam",
     "Martha My Dear"
    ],
    "fakes": [
     "Mrs. Pemberton's Garden",
     "Marmalade Morning"
    ],
    "known": [
     "Hey Jude",
     "Let It Be",
     "Yesterday",
     "Here Comes the Sun",
     "Come Together",
     "Yellow Submarine",
     "Help!",
     "I Want to Hold Your Hand",
     "All You Need Is Love",
     "Twist and Shout",
     "A Hard Day's Night",
     "Eleanor Rigby",
     "Strawberry Fields Forever",
     "Penny Lane",
     "Something",
     "Blackbird",
     "In My Life",
     "Love Me Do",
     "She Loves You",
     "Get Back",
     "Hello, Goodbye",
     "Ob-La-Di, Ob-La-Da"
    ],
    "facts": {
     "Savoy Truffle": "George Harrison wrote Savoy Truffle about Eric Clapton's love of chocolates.",
     "Martha My Dear": "Martha My Dear is named after Paul McCartney's Old English Sheepdog."
    },
    "batch": 1,
    "gentle": "Hello Pizza"
   },
   {
    "p": "Name a Mario Kart track",
    "deep": [
     "Maple Treeway",
     "Toad's Turnpike",
     "Sherbet Land",
     "Wario Stadium",
     "Dry Dry Desert",
     "Mushroom Gorge",
     "Shy Guy Falls",
     "Cheese Land"
    ],
    "fakes": [
     "Penguin Pier",
     "Lava Lagoon Loop"
    ],
    "known": [
     "Rainbow Road",
     "Bowser's Castle",
     "Luigi Circuit",
     "Mario Circuit",
     "Koopa Troopa Beach",
     "Moo Moo Meadows",
     "Coconut Mall",
     "Toad's Factory",
     "Baby Park",
     "Yoshi Circuit",
     "DK Mountain",
     "Choco Mountain"
    ],
    "facts": {
     "Cheese Land": "Cheese Land, from Mario Kart: Super Circuit, is a track on a giant slab of cheese.",
     "Mushroom Gorge": "Mushroom Gorge has you bouncing across giant mushrooms over a canyon."
    },
    "batch": 1,
    "gentle": "Lava Lagoon Loop"
   },
   {
    "p": "Name a cartoon from the 1990s",
    "deep": [
     "The Angry Beavers",
     "Freakazoid!",
     "Cow and Chicken",
     "Aaahh!!! Real Monsters",
     "Darkwing Duck",
     "TaleSpin",
     "Gargoyles",
     "KaBlam!"
    ],
    "fakes": [
     "Gopher Gang",
     "The Moose Patrol"
    ],
    "known": [
     "Rugrats",
     "Hey Arnold!",
     "Doug",
     "Animaniacs",
     "Dexter's Laboratory",
     "The Powerpuff Girls",
     "Rocko's Modern Life",
     "CatDog",
     "Recess",
     "Pinky and the Brain",
     "Johnny Bravo",
     "Arthur",
     "Courage the Cowardly Dog",
     "Ed, Edd n Eddy",
     "The Magic School Bus",
     "Batman: The Animated Series",
     "X-Men"
    ],
    "facts": {
     "TaleSpin": "TaleSpin turned Baloo from The Jungle Book into a cargo pilot.",
     "KaBlam!": "KaBlam! was a Nickelodeon cartoon show presented as a comic book, home of Action League Now!"
    },
    "batch": 1,
    "gentle": "The Moose Patrol"
   },
   {
    "p": "Name a Disney animated movie",
    "deep": [
     "The Black Cauldron",
     "Oliver & Company",
     "Treasure Planet",
     "Atlantis: The Lost Empire",
     "Home on the Range",
     "Chicken Little",
     "Brother Bear",
     "The Great Mouse Detective"
    ],
    "fakes": [
     "The Lighthouse Mouse",
     "Pirates of Coral Bay"
    ],
    "known": [
     "The Lion King",
     "Frozen",
     "Aladdin",
     "Moana",
     "Beauty and the Beast",
     "The Little Mermaid",
     "Mulan",
     "Tangled",
     "Cinderella",
     "Snow White",
     "Pinocchio",
     "Bambi",
     "Dumbo",
     "Peter Pan",
     "Lilo & Stitch",
     "Encanto",
     "Zootopia",
     "Hercules",
     "Pocahontas",
     "Tarzan",
     "The Emperor's New Groove",
     "Robin Hood"
    ],
    "facts": {
     "The Black Cauldron": "The Black Cauldron (1985) was the first Disney animated movie rated PG.",
     "Home on the Range": "Home on the Range is about three cows trying to save their farm."
    },
    "batch": 1,
    "gentle": "The Lighthouse Mouse"
   },
   {
    "p": "Name a Netflix original series",
    "deep": [
     "Russian Doll",
     "Mindhunter",
     "The OA",
     "BoJack Horseman",
     "Sense8",
     "Dark",
     "Lupin",
     "Love, Death & Robots"
    ],
    "fakes": [
     "The Harrow House",
     "Lighthouse Keepers"
    ],
    "known": [
     "Stranger Things",
     "Squid Game",
     "Wednesday",
     "The Crown",
     "Bridgerton",
     "Ozark",
     "Orange Is the New Black",
     "House of Cards",
     "Money Heist",
     "The Witcher",
     "Cobra Kai",
     "Black Mirror",
     "You",
     "Narcos",
     "Outer Banks",
     "Emily in Paris",
     "13 Reasons Why"
    ],
    "facts": {
     "Dark": "Dark, a time-travel mystery, was Netflix's first German original series.",
     "Lupin": "Lupin is a French series inspired by the gentleman thief Arsène Lupin."
    },
    "batch": 1,
    "gentle": "Stranger Kings"
   },
   {
    "p": "Name a famous rapper",
    "deep": [
     "MF DOOM",
     "Rakim",
     "Big Daddy Kane",
     "Slick Rick",
     "KRS-One",
     "Ghostface Killah",
     "Biz Markie",
     "Mos Def"
    ],
    "fakes": [
     "Kid Mercury",
     "Young Halcyon"
    ],
    "known": [
     "Eminem",
     "Drake",
     "Jay-Z",
     "Kanye West",
     "Kendrick Lamar",
     "Tupac",
     "Biggie",
     "Snoop Dogg",
     "Nicki Minaj",
     "Lil Wayne",
     "50 Cent",
     "Travis Scott",
     "Cardi B",
     "Dr. Dre",
     "Ice Cube",
     "Nas",
     "Missy Elliott",
     "Post Malone",
     "J. Cole",
     "Megan Thee Stallion",
     "Busta Rhymes",
     "Pitbull",
     "Ludacris",
     "Lil Nas X"
    ],
    "facts": {
     "MF DOOM": "MF DOOM performed in a metal mask modeled on Marvel's Doctor Doom.",
     "Biz Markie": "Biz Markie, known for 'Just a Friend', was nicknamed the Clown Prince of Hip Hop."
    },
    "batch": 1,
    "gentle": "Lil Toaster"
   },
   {
    "p": "Name a rock band from the 1970s",
    "deep": [
     "Thin Lizzy",
     "Steely Dan",
     "Big Star",
     "Bad Company",
     "Supertramp",
     "Blue Öyster Cult",
     "Foghat",
     "Wishbone Ash"
    ],
    "fakes": [
     "Silver Harbor",
     "The Velvet Pilots"
    ],
    "known": [
     "Led Zeppelin",
     "Queen",
     "Pink Floyd",
     "Fleetwood Mac",
     "The Eagles",
     "Aerosmith",
     "KISS",
     "AC/DC",
     "Black Sabbath",
     "Lynyrd Skynyrd",
     "Boston",
     "Journey",
     "Van Halen",
     "Ramones",
     "Heart",
     "Kansas",
     "Styx",
     "Rush",
     "Deep Purple",
     "Cheap Trick",
     "ZZ Top",
     "The Clash"
    ],
    "facts": {
     "Blue Öyster Cult": "Blue Öyster Cult added the umlaut just to look heavy, one of the first 'metal umlauts'.",
     "Thin Lizzy": "Thin Lizzy, from Ireland, is the band behind 'The Boys Are Back in Town'."
    },
    "batch": 1,
    "gentle": "Thunder Moustache"
   },
   {
    "p": "Name a fictional TV doctor",
    "deep": [
     "Dr. Leo Spaceman",
     "Dr. Hibbert",
     "Dr. Shaun Murphy",
     "Dr. Doug Ross",
     "Dr. Mark Greene",
     "Dr. Bob Hartley",
     "Dr. Bob Kelso",
     "Dr. Cristina Yang"
    ],
    "fakes": [
     "Dr. Marcus Halloway",
     "Dr. Jenna Corbett"
    ],
    "known": [
     "Dr. House",
     "Meredith Grey",
     "Derek Shepherd",
     "J.D.",
     "Dr. Cox",
     "Doogie Howser",
     "Hawkeye Pierce",
     "Dr. Quinn",
     "Frasier Crane",
     "The Doctor"
    ],
    "facts": {
     "Dr. Leo Spaceman": "30 Rock's sketchy Dr. Leo Spaceman pronounces his name 'Spa-chem-in'.",
     "Dr. Bob Hartley": "Dr. Bob Hartley was Bob Newhart's psychologist on The Bob Newhart Show."
    },
    "batch": 1,
    "gentle": "Dr. Feelgood McHeal"
   },
   {
    "p": "Name a horror movie",
    "deep": [
     "The Babadook",
     "Hereditary",
     "It Follows",
     "The Descent",
     "Session 9",
     "Audition",
     "Suspiria",
     "The Wicker Man"
    ],
    "fakes": [
     "The Marrow Room",
     "Saint Agnes Hollow"
    ],
    "known": [
     "Halloween",
     "Scream",
     "The Exorcist",
     "The Shining",
     "A Nightmare on Elm Street",
     "Friday the 13th",
     "It",
     "Saw",
     "The Conjuring",
     "Psycho",
     "Get Out",
     "Paranormal Activity",
     "The Ring",
     "Insidious",
     "Jaws",
     "Alien",
     "Annabelle",
     "The Texas Chain Saw Massacre"
    ],
    "facts": {
     "Session 9": "Session 9 was filmed in the real abandoned Danvers State Hospital.",
     "The Babadook": "The Babadook is an Australian film whose top-hatted monster became an internet meme."
    },
    "batch": 1,
    "gentle": "The Haunting of Spooky Manor"
   },
   {
    "p": "Name a famous movie director",
    "deep": [
     "Agnès Varda",
     "Akira Kurosawa",
     "Werner Herzog",
     "Bong Joon-ho",
     "Sergio Leone",
     "Jacques Tati",
     "Satyajit Ray",
     "Ida Lupino"
    ],
    "fakes": [
     "Marcel Devereaux",
     "Lars Vindahl"
    ],
    "known": [
     "Steven Spielberg",
     "Martin Scorsese",
     "Quentin Tarantino",
     "Christopher Nolan",
     "Alfred Hitchcock",
     "Stanley Kubrick",
     "Tim Burton",
     "James Cameron",
     "George Lucas",
     "Wes Anderson",
     "Greta Gerwig",
     "Ridley Scott",
     "Francis Ford Coppola",
     "Peter Jackson",
     "Guillermo del Toro",
     "Spike Lee",
     "Jordan Peele",
     "Denis Villeneuve",
     "Hayao Miyazaki"
    ],
    "facts": {
     "Werner Herzog": "Werner Herzog once cooked and ate his own shoe after losing a bet.",
     "Ida Lupino": "Ida Lupino was one of the only women directing Hollywood movies in the 1950s."
    },
    "batch": 1,
    "gentle": "Steven Spielsworth"
   },
   {
    "p": "Name a Looney Tunes character",
    "deep": [
     "Gossamer",
     "Michigan J. Frog",
     "Witch Hazel",
     "Charlie Dog",
     "Henery Hawk",
     "Beaky Buzzard",
     "Cecil Turtle",
     "Claude Cat"
    ],
    "fakes": [
     "Barnaby Badger",
     "Professor Wallaby"
    ],
    "known": [
     "Bugs Bunny",
     "Daffy Duck",
     "Porky Pig",
     "Elmer Fudd",
     "Tweety",
     "Sylvester",
     "Road Runner",
     "Wile E. Coyote",
     "Tasmanian Devil",
     "Yosemite Sam",
     "Foghorn Leghorn",
     "Pepé Le Pew",
     "Speedy Gonzales",
     "Marvin the Martian",
     "Lola Bunny",
     "Granny"
    ],
    "facts": {
     "Michigan J. Frog": "Michigan J. Frog sings and dances only for his owner, then just croaks for everyone else.",
     "Cecil Turtle": "Cecil Turtle is one of the few characters to beat Bugs Bunny in a race."
    },
    "batch": 1,
    "gentle": "Barnaby Badger"
   },
   {
    "p": "Name a famous fictional wizard",
    "deep": [
     "Radagast",
     "Elminster",
     "Rincewind",
     "Howl",
     "Prospero",
     "Ged",
     "Allanon",
     "Raistlin"
    ],
    "fakes": [
     "Thessaly the Grey",
     "Morvane"
    ],
    "known": [
     "Gandalf",
     "Merlin",
     "Dumbledore",
     "Harry Potter",
     "Saruman",
     "Doctor Strange",
     "Voldemort",
     "Jafar",
     "Hermione Granger"
    ],
    "facts": {
     "Rincewind": "Rincewind is the hopeless wizard of Terry Pratchett's Discworld books.",
     "Prospero": "Prospero is the magician at the center of Shakespeare's The Tempest."
    },
    "batch": 1,
    "gentle": "Wizzle the Wise"
   },
   {
    "p": "Name a James Bond movie",
    "deep": [
     "The Living Daylights",
     "Licence to Kill",
     "A View to a Kill",
     "The Man with the Golden Gun",
     "On Her Majesty's Secret Service",
     "You Only Live Twice",
     "For Your Eyes Only",
     "Diamonds Are Forever"
    ],
    "fakes": [
     "The Silver Horizon",
     "Tomorrow's Ashes"
    ],
    "known": [
     "Goldfinger",
     "Dr. No",
     "Skyfall",
     "Casino Royale",
     "GoldenEye",
     "Spectre",
     "No Time to Die",
     "From Russia with Love",
     "Thunderball",
     "Moonraker",
     "The Spy Who Loved Me",
     "Live and Let Die",
     "Die Another Day",
     "Tomorrow Never Dies",
     "The World Is Not Enough",
     "Quantum of Solace",
     "Octopussy"
    ],
    "facts": {
     "On Her Majesty's Secret Service": "On Her Majesty's Secret Service was George Lazenby's only Bond movie.",
     "Licence to Kill": "Licence to Kill was originally going to be called Licence Revoked."
    },
    "batch": 1,
    "gentle": "Licence to Chill"
   },
   {
    "p": "Name a movie set in space",
    "deep": [
     "Moon",
     "Sunshine",
     "Silent Running",
     "Event Horizon",
     "Solaris",
     "Dark Star",
     "Outland",
     "Galaxy Quest"
    ],
    "fakes": [
     "Far Orbit",
     "The Kessler Run"
    ],
    "known": [
     "Star Wars",
     "Interstellar",
     "Gravity",
     "The Martian",
     "Alien",
     "2001: A Space Odyssey",
     "Apollo 13",
     "Armageddon",
     "Star Trek",
     "Guardians of the Galaxy",
     "Avatar",
     "Passengers",
     "WALL-E",
     "Ad Astra"
    ],
    "facts": {
     "Moon": "In Moon (2009), Sam Rockwell is almost the only actor on screen.",
     "Galaxy Quest": "Galaxy Quest is a spoof of Star Trek that many Star Trek fans love."
    },
    "batch": 1,
    "gentle": "Galaxy Boys"
   },
   {
    "p": "Name a classic sitcom",
    "deep": [
     "Newhart",
     "Taxi",
     "Barney Miller",
     "Night Court",
     "Spaced",
     "NewsRadio",
     "Police Squad!",
     "The Larry Sanders Show"
    ],
    "fakes": [
     "Maple Street",
     "Dinner for Six"
    ],
    "known": [
     "Friends",
     "Seinfeld",
     "The Office",
     "Parks and Recreation",
     "How I Met Your Mother",
     "The Big Bang Theory",
     "Brooklyn Nine-Nine",
     "Modern Family",
     "Cheers",
     "Frasier",
     "I Love Lucy",
     "Full House",
     "Everybody Loves Raymond",
     "Scrubs",
     "30 Rock",
     "Family Matters",
     "Happy Days",
     "Schitt's Creek",
     "The Fresh Prince of Bel-Air",
     "That '70s Show",
     "Arrested Development",
     "Community"
    ],
    "facts": {
     "Newhart": "Newhart's final episode revealed the whole series had been a dream.",
     "Police Squad!": "Police Squad! was canceled after six episodes, then became The Naked Gun movies."
    },
    "batch": 1,
    "gentle": "Dinner for Six"
   },
   {
    "p": "Name an anime series",
    "deep": [
     "Neon Genesis Evangelion",
     "Mob Psycho 100",
     "Haikyu!!",
     "Trigun",
     "Mushishi",
     "FLCL",
     "Samurai Champloo",
     "Space Dandy"
    ],
    "fakes": [
     "Phantom Rail Hikari",
     "Steel Petal"
    ],
    "known": [
     "Naruto",
     "Dragon Ball Z",
     "One Piece",
     "Pokémon",
     "Sailor Moon",
     "Attack on Titan",
     "Death Note",
     "My Hero Academia",
     "Demon Slayer",
     "Jujutsu Kaisen",
     "Fullmetal Alchemist",
     "Bleach",
     "Spy x Family",
     "One-Punch Man",
     "Cowboy Bebop"
    ],
    "facts": {
     "FLCL": "FLCL is a six-episode anime pronounced 'Fooly Cooly'.",
     "Samurai Champloo": "Samurai Champloo mixes samurai-era Japan with hip-hop music."
    },
    "batch": 1,
    "gentle": "Ninja Noodle Academy"
   },
   {
    "p": "Name a Batman villain",
    "deep": [
     "Clayface",
     "Mad Hatter",
     "Calendar Man",
     "The Ventriloquist",
     "Firefly",
     "Man-Bat",
     "Killer Moth",
     "Kite Man"
    ],
    "fakes": [
     "The Chandelier",
     "Captain Brine"
    ],
    "known": [
     "Joker",
     "Penguin",
     "Riddler",
     "Catwoman",
     "Two-Face",
     "Bane",
     "Poison Ivy",
     "Mr. Freeze",
     "Scarecrow",
     "Harley Quinn",
     "Ra's al Ghul",
     "Killer Croc"
    ],
    "facts": {
     "Kite Man": "Kite Man commits crimes using kites and has become a cult favorite.",
     "Calendar Man": "Calendar Man commits crimes themed around dates and holidays."
    },
    "batch": 1,
    "gentle": "The Chandelier"
   },
   {
    "p": "Name a famous fictional spy",
    "deep": [
     "George Smiley",
     "Harry Palmer",
     "Napoleon Solo",
     "Emma Peel",
     "Boris Badenov",
     "Modesty Blaise",
     "Harry Tasker",
     "Jack Bauer"
    ],
    "fakes": [
     "Victor Halloway",
     "Agent Nina Volkova"
    ],
    "known": [
     "James Bond",
     "Jason Bourne",
     "Ethan Hunt",
     "Austin Powers",
     "Sterling Archer",
     "Maxwell Smart",
     "Black Widow",
     "Jack Ryan",
     "Kim Possible",
     "Perry the Platypus"
    ],
    "facts": {
     "George Smiley": "George Smiley is John le Carré's quiet spy, played by Gary Oldman in Tinker Tailor Soldier Spy.",
     "Harry Palmer": "Harry Palmer is Michael Caine's glasses-wearing spy who likes to cook."
    },
    "batch": 1,
    "gentle": "Agent Sneakers"
   },
   {
    "p": "Name a boy band",
    "deep": [
     "New Edition",
     "Menudo",
     "O-Town",
     "LFO",
     "Big Time Rush",
     "Dream Street",
     "2gether",
     "Boyzone"
    ],
    "fakes": [
     "Northbound",
     "Boulevard Five"
    ],
    "known": [
     "NSYNC",
     "Backstreet Boys",
     "One Direction",
     "Jonas Brothers",
     "New Kids on the Block",
     "BTS",
     "Boyz II Men",
     "The Jackson 5",
     "98 Degrees",
     "Hanson",
     "Westlife"
    ],
    "facts": {
     "Menudo": "Menudo replaced members as they got too old. Ricky Martin was one of them.",
     "2gether": "2gether was an MTV parody boy band that ended up with real hit songs."
    },
    "batch": 1,
    "gentle": "Heartthrob Five"
   },
   {
    "p": "Name a children's book character",
    "deep": [
     "Amelia Bedelia",
     "Lyle the Crocodile",
     "Strega Nona",
     "Frog and Toad",
     "Eloise",
     "Corduroy",
     "Harold and the Purple Crayon",
     "Mrs. Piggle-Wiggle"
    ],
    "fakes": [
     "Barnaby Button",
     "Wendell the Walrus"
    ],
    "known": [
     "Curious George",
     "Clifford",
     "Winnie the Pooh",
     "Peter Rabbit",
     "The Cat in the Hat",
     "Paddington",
     "Arthur",
     "Junie B. Jones",
     "Pete the Cat",
     "Max",
     "The Very Hungry Caterpillar",
     "Fancy Nancy",
     "Madeline",
     "Pippi Longstocking",
     "Ramona"
    ],
    "facts": {
     "Eloise": "Eloise is a little girl who lives at the Plaza Hotel in New York.",
     "Mrs. Piggle-Wiggle": "Mrs. Piggle-Wiggle lives in an upside-down house and cures kids of bad habits."
    },
    "batch": 1,
    "gentle": "Wendell the Walrus"
   },
   {
    "p": "Name a famous video game weapon or item",
    "deep": [
     "Gravity Gun",
     "BFG 9000",
     "Energy Sword",
     "Lancer",
     "Hylian Shield",
     "Chaos Emerald",
     "Varia Suit",
     "Ray Gun"
    ],
    "fakes": [
     "Ember Lance",
     "Phantom Pulse Rifle"
    ],
    "known": [
     "Master Sword",
     "Portal gun",
     "Blue shell",
     "Keyblade",
     "Buster Sword",
     "Super Mushroom",
     "Fire Flower",
     "Poké Ball",
     "Diamond sword",
     "Super Star"
    ],
    "facts": {
     "Lancer": "The Lancer is the Gears of War rifle with a chainsaw bayonet.",
     "Gravity Gun": "Half-Life 2's Gravity Gun picks up objects and launches them."
    },
    "batch": 1,
    "gentle": "The Banana Blaster"
   },
   {
    "p": "Name a Shakespeare play",
    "deep": [
     "Coriolanus",
     "Cymbeline",
     "Timon of Athens",
     "Pericles",
     "Titus Andronicus",
     "Troilus and Cressida",
     "The Two Gentlemen of Verona",
     "The Winter's Tale"
    ],
    "fakes": [
     "The Duke of Verona",
     "Lucretia of Padua"
    ],
    "known": [
     "Romeo and Juliet",
     "Hamlet",
     "Macbeth",
     "Othello",
     "King Lear",
     "A Midsummer Night's Dream",
     "Much Ado About Nothing",
     "The Tempest",
     "Julius Caesar",
     "Twelfth Night",
     "The Taming of the Shrew",
     "The Merchant of Venice",
     "As You Like It",
     "Richard III",
     "Henry V"
    ],
    "facts": {
     "The Winter's Tale": "The Winter's Tale has the famous stage direction 'Exit, pursued by a bear.'",
     "Titus Andronicus": "Titus Andronicus is Shakespeare's bloodiest play."
    },
    "batch": 1,
    "gentle": "The Merry Lads of Mantua"
   },
   {
    "p": "Name a famous painter",
    "deep": [
     "Artemisia Gentileschi",
     "Hieronymus Bosch",
     "Caravaggio",
     "El Greco",
     "Hilma af Klint",
     "Paul Klee",
     "Egon Schiele",
     "Edward Hopper"
    ],
    "fakes": [
     "Anton Vellacourt",
     "Marguerite Delisle"
    ],
    "known": [
     "Leonardo da Vinci",
     "Pablo Picasso",
     "Vincent van Gogh",
     "Claude Monet",
     "Michelangelo",
     "Rembrandt",
     "Frida Kahlo",
     "Salvador Dalí",
     "Andy Warhol",
     "Georgia O'Keeffe",
     "Bob Ross",
     "Jackson Pollock",
     "Raphael",
     "Henri Matisse",
     "Edvard Munch",
     "Johannes Vermeer"
    ],
    "facts": {
     "Hilma af Klint": "Hilma af Klint painted abstract art before Kandinsky and asked that it stay hidden for 20 years after her death.",
     "Hieronymus Bosch": "Hieronymus Bosch filled The Garden of Earthly Delights with bizarre hybrid creatures."
    },
    "batch": 1,
    "gentle": "Vincent van Gogo"
   },
   {
    "p": "Name a famous drummer",
    "deep": [
     "Neil Peart",
     "Buddy Rich",
     "Ginger Baker",
     "Gene Krupa",
     "Stewart Copeland",
     "Sheila E.",
     "Karen Carpenter",
     "Danny Carey"
    ],
    "fakes": [
     "Rick Halvorsen",
     "Benny Malone"
    ],
    "known": [
     "Ringo Starr",
     "Dave Grohl",
     "Travis Barker",
     "Phil Collins",
     "John Bonham",
     "Keith Moon",
     "Lars Ulrich",
     "Animal",
     "Tommy Lee",
     "Questlove"
    ],
    "facts": {
     "Karen Carpenter": "Karen Carpenter was the Carpenters' drummer as well as their lead singer.",
     "Gene Krupa": "Gene Krupa was the big band drummer who made the drum solo famous."
    },
    "batch": 1,
    "gentle": "Thumpy Malone"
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
    },
    "gentle": "Sack Racing"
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
    },
    "gentle": "Ostrich Fencing"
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
    },
    "gentle": "Spindleball"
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
    },
    "gentle": "Snowpeak, Colorado"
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
    },
    "gentle": "Fighting Turnips"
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
    },
    "gentle": "Sheep Tycoon Deluxe"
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
    },
    "gentle": "Moon Hopper"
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
    },
    "gentle": "PlayBox 64"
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
    },
    "gentle": "Grandma's Revenge"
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
    },
    "gentle": "Sleeping Otter"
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
    },
    "gentle": "Backside Tumbleroll"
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
    },
    "gentle": "Deep Rover-Guard"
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
    },
    "gentle": "Hay Is For Horses"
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
    },
    "gentle": "Dicey McDiceface"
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
    },
    "gentle": "Corkscrew Pike-Out"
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
    },
    "gentle": "The Pretzel Twister"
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
    },
    "gentle": "Whispering Par"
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
    },
    "gentle": "Super Smash Lob"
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
    },
    "gentle": "The Sock Hop 5K"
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
    },
    "gentle": "Stadium McStadiumface"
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
    },
    "gentle": "Gopher Grab"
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
    },
    "gentle": "Tickle Kick"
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
    },
    "gentle": "Pass the Pickle"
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
    },
    "gentle": "The Sneaky Knight Gambit"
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
    },
    "gentle": "Snow Polo Relay"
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
    },
    "gentle": "Raft Tennis"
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
    },
    "gentle": "The Golden Gravy Boat"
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
    },
    "gentle": "Sega Wristlink"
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
    },
    "gentle": "Rocket Raccoon Rally"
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
    },
    "gentle": "Bucket Kickball"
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
    },
    "gentle": "Cliff Kiting"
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
    },
    "gentle": "The Grand Prix of Pancakes"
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
    },
    "gentle": "Sheep Count"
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
    },
    "gentle": "Thunderfoot"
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
    },
    "gentle": "Rocket Roller"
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
    },
    "gentle": "The Wiggle Waltz"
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
    },
    "gentle": "The Copper Kettle Classic"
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
    },
    "gentle": "The Fish Magnet"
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
    },
    "gentle": "Wobbleball"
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
    },
    "gentle": "Gnarly Gnarls Point"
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
    },
    "gentle": "The Flying Pancake"
   },
   {
    "p": "Name a minor league baseball team",
    "deep": [
     "Rocket City Trash Pandas",
     "Montgomery Biscuits",
     "Albuquerque Isotopes",
     "Hartford Yard Goats",
     "Lehigh Valley IronPigs",
     "Akron RubberDucks",
     "Jacksonville Jumbo Shrimp",
     "Amarillo Sod Poodles"
    ],
    "fakes": [
     "Tulsa Tornado Pigs",
     "Boise Spud Kings"
    ],
    "known": [
     "Durham Bulls",
     "Toledo Mud Hens",
     "Buffalo Bisons",
     "Rochester Red Wings",
     "Iowa Cubs",
     "Savannah Bananas"
    ],
    "facts": {
     "Albuquerque Isotopes": "The Albuquerque Isotopes are named after a Simpsons episode.",
     "Amarillo Sod Poodles": "'Sod poodle' is old Texas slang for a prairie dog."
    },
    "batch": 1,
    "gentle": "Tulsa Tornado Pigs"
   },
   {
    "p": "Name a sports team that moved or no longer exists",
    "deep": [
     "Frankford Yellow Jackets",
     "Spirits of St. Louis",
     "Kansas City Scouts",
     "Providence Steam Roller",
     "Duluth Eskimos",
     "Cleveland Barons",
     "Seattle Pilots",
     "Tri-Cities Blackhawks"
    ],
    "fakes": [
     "Toledo Tigersharks",
     "Hartford Hornets"
    ],
    "known": [
     "Seattle SuperSonics",
     "Hartford Whalers",
     "Montreal Expos",
     "Brooklyn Dodgers",
     "Vancouver Grizzlies",
     "Quebec Nordiques",
     "Houston Oilers",
     "St. Louis Rams",
     "San Diego Chargers",
     "Oakland Raiders"
    ],
    "facts": {
     "Seattle Pilots": "The Seattle Pilots lasted one season (1969) before moving and becoming the Milwaukee Brewers.",
     "Spirits of St. Louis": "The Spirits of St. Louis' owners got a share of NBA TV money for decades after the team folded."
    },
    "batch": 1,
    "gentle": "Omaha Cornhuskers FC"
   },
   {
    "p": "Name a famous basketball player",
    "deep": [
     "Pete Maravich",
     "George Mikan",
     "Bob Cousy",
     "Dominique Wilkins",
     "Manute Bol",
     "Spud Webb",
     "Muggsy Bogues",
     "Earl Monroe"
    ],
    "fakes": [
     "Marcus Delancey",
     "Tyrell Hanford"
    ],
    "known": [
     "Michael Jordan",
     "LeBron James",
     "Kobe Bryant",
     "Stephen Curry",
     "Shaquille O'Neal",
     "Magic Johnson",
     "Larry Bird",
     "Kareem Abdul-Jabbar",
     "Kevin Durant",
     "Tim Duncan",
     "Dennis Rodman",
     "Allen Iverson",
     "Giannis Antetokounmpo",
     "Wilt Chamberlain",
     "Bill Russell",
     "Dirk Nowitzki"
    ],
    "facts": {
     "Muggsy Bogues": "Muggsy Bogues is the shortest player in NBA history at 5'3\".",
     "Spud Webb": "Spud Webb was 5'7\" and won the 1986 Slam Dunk Contest."
    },
    "batch": 1,
    "gentle": "Slam McDunkerson"
   },
   {
    "p": "Name a famous soccer player",
    "deep": [
     "Garrincha",
     "Eusébio",
     "Ferenc Puskás",
     "Lev Yashin",
     "George Best",
     "Alfredo Di Stéfano",
     "Bobby Charlton",
     "Marta"
    ],
    "fakes": [
     "Luis Castellano",
     "Henrik Dahlberg"
    ],
    "known": [
     "Lionel Messi",
     "Cristiano Ronaldo",
     "Pelé",
     "Diego Maradona",
     "Neymar",
     "Kylian Mbappé",
     "David Beckham",
     "Zinedine Zidane",
     "Ronaldinho",
     "Thierry Henry",
     "Mia Hamm",
     "Megan Rapinoe",
     "Erling Haaland",
     "Wayne Rooney",
     "Johan Cruyff"
    ],
    "facts": {
     "Lev Yashin": "Lev Yashin is the only goalkeeper ever to win the Ballon d'Or.",
     "Ferenc Puskás": "FIFA's award for the best goal of the year is named after Ferenc Puskás."
    },
    "batch": 1,
    "gentle": "Goalinho"
   },
   {
    "p": "Name a famous tennis player",
    "deep": [
     "Rod Laver",
     "Björn Borg",
     "Martina Navratilova",
     "Ivan Lendl",
     "Monica Seles",
     "Althea Gibson",
     "Ken Rosewall",
     "Suzanne Lenglen"
    ],
    "fakes": [
     "Viktor Halmström",
     "Claire Beaumont"
    ],
    "known": [
     "Serena Williams",
     "Venus Williams",
     "Roger Federer",
     "Rafael Nadal",
     "Novak Djokovic",
     "Andre Agassi",
     "Pete Sampras",
     "John McEnroe",
     "Steffi Graf",
     "Billie Jean King",
     "Arthur Ashe",
     "Maria Sharapova",
     "Naomi Osaka",
     "Coco Gauff",
     "Andy Murray",
     "Carlos Alcaraz"
    ],
    "facts": {
     "Althea Gibson": "Althea Gibson was the first Black player to win a Grand Slam title, in 1956.",
     "Rod Laver": "Rod Laver is the only player to win all four Grand Slams in one year twice."
    },
    "batch": 1,
    "gentle": "Ace Volleyson"
   },
   {
    "p": "Name a pool or billiards term",
    "deep": [
     "Massé",
     "English",
     "Kitchen",
     "Kiss shot",
     "Draw shot",
     "Safety",
     "Lag",
     "Frozen ball"
    ],
    "fakes": [
     "Feather rack",
     "Double tuck"
    ],
    "known": [
     "Break",
     "Scratch",
     "Bank shot",
     "Cue ball",
     "8-ball",
     "Rack",
     "Corner pocket",
     "Side pocket",
     "Chalk",
     "Cue",
     "Stripes",
     "Solids",
     "Combo",
     "Bridge"
    ],
    "facts": {
     "Massé": "A massé is a shot with the cue held almost straight up, making the ball curve.",
     "Kitchen": "The 'kitchen' is the area where you place the cue ball after a scratch in many pool games."
    },
    "batch": 1,
    "gentle": "Pocket-pocket"
   },
   {
    "p": "Name a bowling term",
    "deep": [
     "Brooklyn",
     "Hambone",
     "Sour apple",
     "Big Four",
     "Dutch 200",
     "Baby split",
     "Bed posts",
     "Greek church"
    ],
    "fakes": [
     "Pinwheel",
     "Lantern split"
    ],
    "known": [
     "Strike",
     "Spare",
     "Turkey",
     "Gutter ball",
     "Split",
     "7-10 split",
     "Perfect game",
     "Frame",
     "Lane",
     "Pins",
     "Hook"
    ],
    "facts": {
     "Dutch 200": "A Dutch 200 is a game of exactly 200 made by alternating strikes and spares.",
     "Greek church": "A Greek church is a split with three pins on one side and two on the other."
    },
    "batch": 1,
    "gentle": "Gutter Monster"
   },
   {
    "p": "Name a famous NFL quarterback",
    "deep": [
     "Johnny Unitas",
     "Bart Starr",
     "Fran Tarkenton",
     "Sammy Baugh",
     "Doug Flutie",
     "Kurt Warner",
     "Randall Cunningham",
     "Ken Stabler"
    ],
    "fakes": [
     "Dale Pritchard",
     "Rusty Callahan"
    ],
    "known": [
     "Tom Brady",
     "Peyton Manning",
     "Patrick Mahomes",
     "Joe Montana",
     "Aaron Rodgers",
     "Brett Favre",
     "Dan Marino",
     "John Elway",
     "Drew Brees",
     "Joe Burrow",
     "Josh Allen",
     "Eli Manning",
     "Russell Wilson",
     "Lamar Jackson",
     "Terry Bradshaw",
     "Troy Aikman",
     "Steve Young"
    ],
    "facts": {
     "Kurt Warner": "Kurt Warner stocked grocery store shelves before becoming a Super Bowl MVP.",
     "Doug Flutie": "Doug Flutie threw a famous Hail Mary to beat Miami for Boston College in 1984."
    },
    "batch": 1,
    "gentle": "Rocket Armstrong"
   },
   {
    "p": "Name a famous racecar driver",
    "deep": [
     "Juan Manuel Fangio",
     "Jim Clark",
     "Janet Guthrie",
     "Niki Lauda",
     "A.J. Foyt",
     "Shirley Muldowney",
     "Stirling Moss",
     "Wendell Scott"
    ],
    "fakes": [
     "Buddy Ralston",
     "Marco Valtieri"
    ],
    "known": [
     "Dale Earnhardt",
     "Jeff Gordon",
     "Lewis Hamilton",
     "Michael Schumacher",
     "Ayrton Senna",
     "Mario Andretti",
     "Richard Petty",
     "Danica Patrick",
     "Jimmie Johnson",
     "Max Verstappen",
     "Dale Earnhardt Jr.",
     "Kyle Busch"
    ],
    "facts": {
     "Janet Guthrie": "Janet Guthrie was the first woman to race in the Indianapolis 500, in 1977.",
     "Wendell Scott": "Wendell Scott was the first Black driver to win a NASCAR Cup race, in 1963."
    },
    "batch": 1,
    "gentle": "Buzz Throttleman"
   },
   {
    "p": "Name a famous golfer",
    "deep": [
     "Bobby Jones",
     "Ben Hogan",
     "Babe Didrikson Zaharias",
     "Seve Ballesteros",
     "Walter Hagen",
     "Gene Sarazen",
     "Lee Trevino",
     "Payne Stewart"
    ],
    "fakes": [
     "Clint Haverford",
     "Monty Rhodes"
    ],
    "known": [
     "Tiger Woods",
     "Jack Nicklaus",
     "Arnold Palmer",
     "Phil Mickelson",
     "Rory McIlroy",
     "Gary Player",
     "Annika Sörenstam",
     "Scottie Scheffler",
     "Jordan Spieth"
    ],
    "facts": {
     "Babe Didrikson Zaharias": "Babe Didrikson Zaharias won Olympic gold in track before becoming a golf star.",
     "Bobby Jones": "Bobby Jones co-founded Augusta National and the Masters."
    },
    "batch": 1,
    "gentle": "Chip Puttsworth"
   },
   {
    "p": "Name a yo-yo trick",
    "deep": [
     "Brain twister",
     "Eiffel Tower",
     "Man on the flying trapeze",
     "Skin the cat",
     "Shoot the moon",
     "Breakaway",
     "Split the atom",
     "Elevator"
    ],
    "fakes": [
     "Dog's dinner",
     "Comet catcher"
    ],
    "known": [
     "Walk the dog",
     "Around the world",
     "Rock the baby",
     "Sleeper",
     "Loop the loop",
     "Forward pass"
    ],
    "facts": {
     "Man on the flying trapeze": "In 'man on the flying trapeze', the yo-yo lands on the string like an acrobat on a bar.",
     "Eiffel Tower": "The 'Eiffel Tower' yo-yo trick shapes the string into a little tower."
    },
    "batch": 1,
    "gentle": "Dog's dinner"
   },
   {
    "p": "Name a poker term",
    "deep": [
     "Dead man's hand",
     "Wheel",
     "Broadway",
     "Gutshot",
     "Bad beat",
     "Kicker",
     "The nuts",
     "Donkey"
    ],
    "fakes": [
     "Ladder draw",
     "Crown hand"
    ],
    "known": [
     "Royal flush",
     "Straight flush",
     "Four of a kind",
     "Full house",
     "Flush",
     "Straight",
     "Three of a kind",
     "Two pair",
     "Pair",
     "High card",
     "Bluff",
     "All in",
     "Flop",
     "River",
     "Blinds",
     "Ante",
     "Check",
     "Fold",
     "Raise"
    ],
    "facts": {
     "Dead man's hand": "The dead man's hand, aces and eights, is what Wild Bill Hickok supposedly held when he was shot.",
     "Wheel": "A 'wheel' is the lowest straight: ace, two, three, four, five."
    },
    "batch": 1,
    "gentle": "Super Duper Flush"
   },
   {
    "p": "Name a famous hockey player",
    "deep": [
     "Maurice Richard",
     "Jacques Plante",
     "Guy Lafleur",
     "Dominik Hašek",
     "Bobby Hull",
     "Hayley Wickenheiser",
     "Terry Sawchuk",
     "Tiger Williams"
    ],
    "fakes": [
     "Pierre Lavallée",
     "Rusty Mackinnon"
    ],
    "known": [
     "Wayne Gretzky",
     "Sidney Crosby",
     "Alex Ovechkin",
     "Mario Lemieux",
     "Bobby Orr",
     "Gordie Howe",
     "Connor McDavid",
     "Patrick Roy",
     "Mark Messier",
     "Martin Brodeur",
     "Jaromír Jágr",
     "Steve Yzerman"
    ],
    "facts": {
     "Jacques Plante": "Jacques Plante was the first NHL goalie to wear a mask regularly.",
     "Maurice Richard": "Maurice 'The Rocket' Richard has the NHL's goal-scoring trophy named after him."
    },
    "batch": 1,
    "gentle": "Puck Slapshotski"
   },
   {
    "p": "Name a famous Olympic athlete",
    "deep": [
     "Paavo Nurmi",
     "Bob Beamon",
     "Fanny Blankers-Koen",
     "Larisa Latynina",
     "Abebe Bikila",
     "Jim Thorpe",
     "Greg Louganis",
     "Florence Griffith-Joyner"
    ],
    "fakes": [
     "Ingrid Solveig",
     "Tomas Harrald"
    ],
    "known": [
     "Michael Phelps",
     "Usain Bolt",
     "Simone Biles",
     "Jesse Owens",
     "Carl Lewis",
     "Nadia Comăneci",
     "Mark Spitz",
     "Shaun White",
     "Katie Ledecky",
     "Mary Lou Retton",
     "Jackie Joyner-Kersee",
     "Apolo Ohno"
    ],
    "facts": {
     "Abebe Bikila": "Abebe Bikila won the 1960 Olympic marathon running barefoot.",
     "Larisa Latynina": "Soviet gymnast Larisa Latynina won 18 Olympic medals."
    },
    "batch": 1,
    "gentle": "Goldie Medalsworth"
   },
   {
    "p": "Name a football trick play or famous play",
    "deep": [
     "Statue of Liberty",
     "Fumblerooski",
     "Philly Special",
     "Hook and ladder",
     "Annexation of Puerto Rico",
     "Music City Miracle",
     "Immaculate Reception"
    ],
    "fakes": [
     "Thunder sneak",
     "Lantern sweep"
    ],
    "known": [
     "Hail Mary",
     "Flea flicker",
     "Quarterback sneak",
     "Screen pass",
     "Play action",
     "Reverse",
     "Onside kick",
     "Fake punt",
     "Bootleg",
     "Option",
     "Wildcat"
    ],
    "facts": {
     "Annexation of Puerto Rico": "The Annexation of Puerto Rico is a trick play from the movie Little Giants.",
     "Philly Special": "The Philly Special was the Eagles' trick touchdown pass to their quarterback in Super Bowl LII."
    },
    "batch": 1,
    "gentle": "Thunder sneak"
   },
   {
    "p": "Name a chess term",
    "deep": [
     "En passant",
     "Zugzwang",
     "Fianchetto",
     "Zwischenzug",
     "Smothered mate",
     "Skewer",
     "Discovered attack",
     "Windmill"
    ],
    "fakes": [
     "Corridor lock",
     "Dutch pin"
    ],
    "known": [
     "Checkmate",
     "Check",
     "Stalemate",
     "Castling",
     "Pawn",
     "Knight",
     "Bishop",
     "Rook",
     "Queen",
     "King",
     "Gambit",
     "Fork",
     "Pin",
     "Promotion"
    ],
    "facts": {
     "Zugzwang": "Zugzwang is German for 'compulsion to move', when any move you make hurts you.",
     "Fianchetto": "A fianchetto puts a bishop on the long diagonal after moving a pawn out of the way."
    },
    "batch": 1,
    "gentle": "The Royal Wiggle"
   },
   {
    "p": "Name a famous sports announcer",
    "deep": [
     "Marv Albert",
     "Chick Hearn",
     "Keith Jackson",
     "Pat Summerall",
     "Jack Buck",
     "Ernie Harwell",
     "Mel Allen",
     "Red Barber"
    ],
    "fakes": [
     "Bud Callaway",
     "Hal Brenner"
    ],
    "known": [
     "John Madden",
     "Al Michaels",
     "Joe Buck",
     "Jim Nantz",
     "Tony Romo",
     "Dick Vitale",
     "Bob Costas",
     "Stephen A. Smith",
     "Bob Uecker",
     "Vin Scully",
     "Harry Caray",
     "Howard Cosell"
    ],
    "facts": {
     "Chick Hearn": "Lakers announcer Chick Hearn is credited with coining 'slam dunk' and 'air ball'.",
     "Keith Jackson": "Keith Jackson was famous for saying 'Whoa, Nellie!' on college football broadcasts."
    },
    "batch": 1,
    "gentle": "Booming Bob Boomer"
   },
   {
    "p": "Name a famous boxer",
    "deep": [
     "Jack Johnson",
     "Joe Louis",
     "Rocky Marciano",
     "Sugar Ray Robinson",
     "Roberto Durán",
     "Marvelous Marvin Hagler",
     "Jack Dempsey",
     "Willie Pep"
    ],
    "fakes": [
     "Tommy Bannister",
     "Kid Delgado"
    ],
    "known": [
     "Muhammad Ali",
     "Mike Tyson",
     "Floyd Mayweather",
     "Manny Pacquiao",
     "George Foreman",
     "Joe Frazier",
     "Evander Holyfield",
     "Sugar Ray Leonard",
     "Canelo Álvarez",
     "Laila Ali"
    ],
    "facts": {
     "Rocky Marciano": "Rocky Marciano retired as heavyweight champion with a perfect 49-0 record.",
     "Marvelous Marvin Hagler": "Marvin Hagler legally changed his name to include 'Marvelous'."
    },
    "batch": 1,
    "gentle": "Knuckles McPunch"
   },
   {
    "p": "Name a video game company",
    "deep": [
     "Bungie",
     "Naughty Dog",
     "Rare",
     "FromSoftware",
     "Atlus",
     "HAL Laboratory",
     "Insomniac",
     "Treasure"
    ],
    "fakes": [
     "Brightforge Studios",
     "Lumen Arcade"
    ],
    "known": [
     "Nintendo",
     "Sony",
     "Microsoft",
     "Sega",
     "EA",
     "Ubisoft",
     "Activision",
     "Rockstar",
     "Blizzard",
     "Epic Games",
     "Valve",
     "Bethesda",
     "Capcom",
     "Konami",
     "Square Enix",
     "Bandai Namco",
     "Mojang"
    ],
    "facts": {
     "HAL Laboratory": "HAL Laboratory makes the Kirby games, and its name is one letter off from IBM.",
     "Rare": "Rare is the British studio behind GoldenEye 007 and Banjo-Kazooie."
    },
    "batch": 1,
    "gentle": "PixelPop Games"
   },
   {
    "p": "Name a cycling or Tour de France term",
    "deep": [
     "Domestique",
     "Lanterne rouge",
     "Echelon",
     "Bonk",
     "Polka dot jersey",
     "Musette",
     "Soigneur",
     "Directeur sportif"
    ],
    "fakes": [
     "Cuvette",
     "Maillot vert-noir"
    ],
    "known": [
     "Yellow jersey",
     "Peloton",
     "Sprint",
     "Time trial",
     "Breakaway",
     "Stage",
     "Climb",
     "Drafting"
    ],
    "facts": {
     "Lanterne rouge": "The lanterne rouge is the last-place rider, named after the red lamp on a train's last car.",
     "Musette": "A musette is a cloth bag of food handed to riders as they race past."
    },
    "batch": 1,
    "gentle": "Pedalpushing"
   },
   {
    "p": "Name a martial art",
    "deep": [
     "Capoeira",
     "Hapkido",
     "Savate",
     "Eskrima",
     "Sambo",
     "Silat",
     "Bartitsu",
     "Kendo"
    ],
    "fakes": [
     "Vellanri",
     "Volkara"
    ],
    "known": [
     "Karate",
     "Kung fu",
     "Taekwondo",
     "Judo",
     "Jiu-jitsu",
     "Boxing",
     "Kickboxing",
     "Aikido",
     "Muay Thai",
     "Krav Maga",
     "Wrestling",
     "Tai chi",
     "MMA"
    ],
    "facts": {
     "Bartitsu": "Bartitsu is a Victorian martial art, and Sherlock Holmes uses it (as 'baritsu') in the stories.",
     "Capoeira": "Capoeira is a Brazilian art that mixes fighting, dance and music."
    },
    "batch": 1,
    "gentle": "Kung Fun"
   },
   {
    "p": "Name a gym exercise",
    "deep": [
     "Turkish get-up",
     "Farmer's carry",
     "Good morning",
     "Skull crusher",
     "Bird dog",
     "Dead bug",
     "Pallof press",
     "Jefferson curl"
    ],
    "fakes": [
     "Kessler row",
     "Dutch press"
    ],
    "known": [
     "Push-up",
     "Sit-up",
     "Squat",
     "Lunge",
     "Plank",
     "Burpee",
     "Jumping jack",
     "Pull-up",
     "Deadlift",
     "Bench press",
     "Crunch",
     "Mountain climber",
     "Bicep curl"
    ],
    "facts": {
     "Good morning": "The good morning exercise is named because bending forward with the bar looks like a polite bow.",
     "Turkish get-up": "A Turkish get-up takes you from lying down to standing while holding a kettlebell overhead."
    },
    "batch": 1,
    "gentle": "Noodle arm curl"
   },
   {
    "p": "Name a sports movie",
    "deep": [
     "Bull Durham",
     "Eight Men Out",
     "Hoop Dreams",
     "Breaking Away",
     "Slap Shot",
     "Major League",
     "Tin Cup",
     "Varsity Blues"
    ],
    "fakes": [
     "Ninth Inning Heroes",
     "Ice Kings"
    ],
    "known": [
     "Rocky",
     "Space Jam",
     "The Sandlot",
     "Remember the Titans",
     "The Mighty Ducks",
     "Moneyball",
     "Creed",
     "Happy Gilmore",
     "Caddyshack",
     "Field of Dreams",
     "A League of Their Own",
     "Cool Runnings",
     "Rudy",
     "Hoosiers",
     "The Blind Side",
     "Coach Carter",
     "Invincible",
     "Miracle"
    ],
    "facts": {
     "Breaking Away": "Breaking Away is about an Indiana teen obsessed with Italian bike racing.",
     "Hoop Dreams": "Hoop Dreams is a documentary that followed two Chicago teens for about five years."
    },
    "batch": 1,
    "gentle": "The Mighty Muskrats"
   },
   {
    "p": "Name a Monopoly space",
    "deep": [
     "Marvin Gardens",
     "Mediterranean Avenue",
     "Baltic Avenue",
     "St. Charles Place",
     "Ventnor Avenue",
     "Short Line",
     "Vermont Avenue",
     "Oriental Avenue"
    ],
    "fakes": [
     "Harbor Lane",
     "Seaside Place"
    ],
    "known": [
     "Boardwalk",
     "Park Place",
     "Go",
     "Jail",
     "Free Parking",
     "Chance",
     "Community Chest",
     "Go to Jail",
     "Reading Railroad",
     "Electric Company",
     "Water Works",
     "Income Tax",
     "Luxury Tax",
     "Illinois Avenue"
    ],
    "facts": {
     "Marvin Gardens": "Marvin Gardens is a misspelling. The real Atlantic City neighborhood is Marven Gardens.",
     "Short Line": "The Short Line railroad was probably named after the Shore Fast Line trolley in New Jersey."
    },
    "batch": 1,
    "gentle": "Candy Cane Lane"
   },
   {
    "p": "Name a sport in Wii Sports or Wii Sports Resort",
    "deep": [
     "Swordplay",
     "Wakeboarding",
     "Frisbee",
     "Archery",
     "Table tennis",
     "Canoeing",
     "Air Sports",
     "Power Cruising"
    ],
    "fakes": [
     "Skeet shooting",
     "Curling"
    ],
    "known": [
     "Bowling",
     "Tennis",
     "Baseball",
     "Golf",
     "Boxing",
     "Basketball",
     "Cycling"
    ],
    "facts": {
     "Power Cruising": "Power Cruising is Wii Sports Resort's jet-ski racing through rings.",
     "Air Sports": "Air Sports in Wii Sports Resort lets you skydive and fly a plane over Wuhu Island."
    },
    "batch": 1,
    "gentle": "Pillow fighting"
   },
   {
    "p": "Name a Super Bowl halftime show performer",
    "deep": [
     "Up with People",
     "New Kids on the Block",
     "Gloria Estefan",
     "Diana Ross",
     "Phil Collins",
     "Shania Twain",
     "Aerosmith",
     "Toni Braxton"
    ],
    "fakes": [
     "Whitney Houston",
     "Elton John"
    ],
    "known": [
     "Beyoncé",
     "Rihanna",
     "Prince",
     "Michael Jackson",
     "Shakira",
     "Jennifer Lopez",
     "Katy Perry",
     "Lady Gaga",
     "Bruno Mars",
     "The Weeknd",
     "Usher",
     "Madonna",
     "Justin Timberlake",
     "Kendrick Lamar",
     "Dr. Dre",
     "Snoop Dogg",
     "Eminem",
     "Coldplay",
     "The Who",
     "The Rolling Stones",
     "Paul McCartney",
     "U2",
     "Bruce Springsteen",
     "Janet Jackson",
     "Tom Petty"
    ],
    "facts": {
     "Up with People": "Up with People performed at four Super Bowl halftime shows, more than anyone else.",
     "New Kids on the Block": "New Kids on the Block's 1991 halftime show was pushed off live TV by Gulf War news."
    },
    "batch": 1,
    "gentle": "The Chipmunks"
   },
   {
    "p": "Name a famous racetrack",
    "deep": [
     "Darlington",
     "Martinsville",
     "Spa-Francorchamps",
     "Suzuka",
     "Laguna Seca",
     "Mount Panorama",
     "Imola",
     "Interlagos"
    ],
    "fakes": [
     "Lake Tahoe Motor Speedway",
     "Hollins Ring"
    ],
    "known": [
     "Daytona",
     "Indianapolis Motor Speedway",
     "Talladega",
     "Monaco",
     "Le Mans",
     "Silverstone",
     "Monza",
     "Bristol",
     "Nürburgring",
     "Watkins Glen"
    ],
    "facts": {
     "Darlington": "Darlington Raceway is nicknamed 'The Track Too Tough to Tame' and is shaped like an egg.",
     "Laguna Seca": "Laguna Seca is famous for the Corkscrew, a steep twisting drop."
    },
    "batch": 1,
    "gentle": "Zoom Zoom Raceway"
   },
   {
    "p": "Name a skiing or snowboarding term",
    "deep": [
     "Après-ski",
     "Schuss",
     "Telemark",
     "Gaper",
     "Yard sale",
     "Jerry",
     "Death cookies",
     "Sidecountry"
    ],
    "fakes": [
     "Lantern turn",
     "Crust dive"
    ],
    "known": [
     "Black diamond",
     "Bunny hill",
     "Chairlift",
     "Moguls",
     "Powder",
     "Halfpipe",
     "Slalom",
     "Snowplow",
     "Pizza",
     "French fries",
     "Gondola",
     "Ski lift",
     "Off-piste"
    ],
    "facts": {
     "Yard sale": "A 'yard sale' is a crash that scatters your skis, poles and gear across the slope.",
     "Death cookies": "'Death cookies' are hard chunks of ice left behind by snow groomers."
    },
    "batch": 1,
    "gentle": "Snowball Shuffle"
   },
   {
    "p": "Name a college football bowl game",
    "deep": [
     "Duke's Mayo Bowl",
     "Famous Idaho Potato Bowl",
     "Pop-Tarts Bowl",
     "Bahamas Bowl",
     "Frisco Bowl",
     "Armed Forces Bowl",
     "Boca Raton Bowl",
     "Cheez-It Bowl"
    ],
    "fakes": [
     "Tater Tot Bowl",
     "Pancake Bowl"
    ],
    "known": [
     "Rose Bowl",
     "Sugar Bowl",
     "Orange Bowl",
     "Cotton Bowl",
     "Fiesta Bowl",
     "Peach Bowl",
     "Citrus Bowl",
     "Gator Bowl",
     "Sun Bowl",
     "Holiday Bowl",
     "Liberty Bowl",
     "Alamo Bowl"
    ],
    "facts": {
     "Famous Idaho Potato Bowl": "The Famous Idaho Potato Bowl is played on Boise State's blue turf.",
     "Duke's Mayo Bowl": "The winning coach of the Duke's Mayo Bowl gets a bucket of mayonnaise dumped on them."
    },
    "batch": 1,
    "gentle": "Tater Tot Bowl"
   },
   {
    "p": "Name a famous pro wrestler",
    "deep": [
     "Rowdy Roddy Piper",
     "Jake the Snake",
     "Lou Thesz",
     "Gorgeous George",
     "Bobo Brazil",
     "Mil Máscaras",
     "The Iron Sheik",
     "Junkyard Dog"
    ],
    "fakes": [
     "Thunder Dawson",
     "The Hollow Man"
    ],
    "known": [
     "Hulk Hogan",
     "The Rock",
     "John Cena",
     "Stone Cold Steve Austin",
     "The Undertaker",
     "Ric Flair",
     "Randy Savage",
     "Andre the Giant",
     "Triple H",
     "Shawn Michaels",
     "Rey Mysterio",
     "Ultimate Warrior",
     "Roman Reigns",
     "Bret Hart",
     "Mick Foley",
     "Dwayne Johnson"
    ],
    "facts": {
     "Gorgeous George": "Gorgeous George's flamboyant act helped inspire Muhammad Ali's trash talk.",
     "Mil Máscaras": "Mil Máscaras is a Mexican luchador whose name means 'a thousand masks'."
    },
    "batch": 1,
    "gentle": "Macho Nacho"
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
    },
    "gentle": "Grumpy Bottom, Ohio"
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
    },
    "gentle": "The Wobbly Bridge of Splinterton"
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
    },
    "gentle": "SS Unsinkable Duck"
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
    },
    "gentle": "Gibberishian"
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
    },
    "gentle": "Shinybuck"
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
    },
    "gentle": "National Nap Day"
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
    },
    "gentle": "Zoomwagon"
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
    },
    "gentle": "Paddle-o-Matic"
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
    },
    "gentle": "Tootle-horn"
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
    },
    "gentle": "The Wiggly Noodle"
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
    },
    "gentle": "Hat Warmer"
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
    },
    "gentle": "Capitalville"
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
    },
    "gentle": "The Kingdom of Snackland"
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
    },
    "gentle": "The Pretty Good State"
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
    },
    "gentle": "The Great Pyramid of Ohio"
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
    },
    "gentle": "The Museum of Really Old Stuff"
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
    },
    "gentle": "Pancake House style"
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
    },
    "gentle": "Wigglebucks"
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
    },
    "gentle": "Spaghetti Volcano"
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
    },
    "gentle": "Hellooo-ya"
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
    },
    "gentle": "Castle McCastleface"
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
    },
    "gentle": "Zoom tube"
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
    },
    "gentle": "Main Street of Mainville"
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
    },
    "gentle": "The Great Sock Festival"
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
    },
    "gentle": "Smartypants University"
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
    },
    "gentle": "The Choo-Choo Express"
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
    },
    "gentle": "The Statue of Liberty's Little Sister"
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
    },
    "gentle": "Captain Teapot"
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
    },
    "gentle": "Doodleism"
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
    },
    "gentle": "Turkey Pudding Pie"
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
    },
    "gentle": "The Grand Mole Tunnel"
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
    },
    "gentle": "Sir Wanders-a-Lot"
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
    },
    "gentle": "Fancypants Paris"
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
    },
    "gentle": "Chef Boy-oh-Boy"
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
    },
    "gentle": "SS Glug Glug"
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
    },
    "gentle": "Queen Fancybottom"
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
    },
    "gentle": "Crumbleton"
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
    },
    "gentle": "Jingle-bit"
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
    },
    "gentle": "The Great Big Book Barn"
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
    },
    "gentle": "Zooper Zoo"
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
    },
    "gentle": "Cabbage Toss Sunday"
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
    },
    "gentle": "The Tall Tower of Talltown"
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
    },
    "gentle": "Belgian Waffle Tacos"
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
    },
    "gentle": "The Big Ding Dong Bell"
   },
   {
    "p": "Name a capital city in Africa",
    "deep": [
     "Ouagadougou",
     "Antananarivo",
     "N'Djamena",
     "Bamako",
     "Lilongwe",
     "Windhoek",
     "Gaborone",
     "Asmara"
    ],
    "fakes": [
     "Port Maribel",
     "Mbandou"
    ],
    "known": [
     "Cairo",
     "Nairobi",
     "Abuja",
     "Addis Ababa",
     "Pretoria",
     "Cape Town",
     "Accra",
     "Dakar",
     "Kinshasa",
     "Kampala",
     "Rabat",
     "Algiers",
     "Tunis",
     "Khartoum",
     "Luanda",
     "Harare"
    ],
    "facts": {
     "Asmara": "Asmara, Eritrea's capital, is famous for its Italian modernist buildings and is a UNESCO site.",
     "Antananarivo": "Antananarivo, Madagascar's capital, is usually just called Tana."
    },
    "batch": 1,
    "gentle": "Lionsville"
   },
   {
    "p": "Name a US state capital",
    "deep": [
     "Pierre",
     "Montpelier",
     "Juneau",
     "Olympia",
     "Bismarck",
     "Augusta",
     "Dover",
     "Frankfort",
     "Jefferson City",
     "Carson City"
    ],
    "fakes": [
     "Bellingham",
     "Rapid City"
    ],
    "known": [
     "Sacramento",
     "Austin",
     "Boston",
     "Atlanta",
     "Denver",
     "Phoenix",
     "Nashville",
     "Honolulu",
     "Albany",
     "Tallahassee",
     "Boise",
     "Salt Lake City",
     "Columbus",
     "Indianapolis",
     "Richmond",
     "Raleigh",
     "Springfield",
     "Lansing",
     "Madison",
     "Santa Fe"
    ],
    "facts": {
     "Montpelier": "Montpelier, Vermont is the only US state capital without a McDonald's.",
     "Juneau": "You can't drive to Juneau, Alaska. No road connects it to the rest of North America."
    },
    "batch": 1,
    "gentle": "Capitol City"
   },
   {
    "p": "Name a country in Europe",
    "deep": [
     "Liechtenstein",
     "Andorra",
     "San Marino",
     "Moldova",
     "Montenegro",
     "North Macedonia",
     "Luxembourg",
     "Latvia"
    ],
    "fakes": [
     "Valdovia",
     "Ostravia"
    ],
    "known": [
     "France",
     "Germany",
     "Italy",
     "Spain",
     "United Kingdom",
     "Ireland",
     "Portugal",
     "Netherlands",
     "Belgium",
     "Switzerland",
     "Austria",
     "Poland",
     "Greece",
     "Sweden",
     "Norway",
     "Denmark",
     "Finland",
     "Iceland",
     "Ukraine",
     "Czech Republic",
     "Hungary",
     "Croatia"
    ],
    "facts": {
     "Liechtenstein": "Liechtenstein is one of only two countries surrounded entirely by other landlocked countries.",
     "San Marino": "San Marino claims to be the oldest republic in the world, founded in 301 AD."
    },
    "batch": 1,
    "gentle": "Grand Duchy of Snowberg"
   },
   {
    "p": "Name a Roman emperor",
    "deep": [
     "Trajan",
     "Vespasian",
     "Diocletian",
     "Elagabalus",
     "Septimius Severus",
     "Galba",
     "Antoninus Pius",
     "Aurelian"
    ],
    "fakes": [
     "Severinus Magnus",
     "Tiberinus"
    ],
    "known": [
     "Augustus",
     "Nero",
     "Caligula",
     "Marcus Aurelius",
     "Constantine",
     "Hadrian",
     "Commodus",
     "Claudius",
     "Tiberius",
     "Julius Caesar"
    ],
    "facts": {
     "Vespasian": "Vespasian taxed public urine, which was collected for tanning leather.",
     "Elagabalus": "Elagabalus, a teenage emperor, supposedly smothered dinner guests under rose petals."
    },
    "batch": 1,
    "gentle": "Emperor Maximus Grandius"
   },
   {
    "p": "Name an ancient Egyptian pharaoh",
    "deep": [
     "Hatshepsut",
     "Thutmose III",
     "Djoser",
     "Seti I",
     "Narmer",
     "Amenhotep III",
     "Menkaure",
     "Pepi II"
    ],
    "fakes": [
     "Amenkhet",
     "Sethor II"
    ],
    "known": [
     "Tutankhamun",
     "King Tut",
     "Cleopatra",
     "Ramesses II",
     "Nefertiti",
     "Khufu",
     "Akhenaten"
    ],
    "facts": {
     "Pepi II": "Pepi II may have reigned for over 90 years, one of the longest reigns in history.",
     "Hatshepsut": "Hatshepsut was a female pharaoh often shown wearing a false beard."
    },
    "batch": 1,
    "gentle": "Tutankhamoon"
   },
   {
    "p": "Name a US president's nickname",
    "deep": [
     "Old Rough and Ready",
     "The Little Magician",
     "Old Man Eloquent",
     "His Accidency",
     "Old Kinderhook",
     "Old Tippecanoe",
     "The Rail-Splitter",
     "Young Hickory"
    ],
    "fakes": [
     "Old Thunder",
     "The Iron Farmer"
    ],
    "known": [
     "Honest Abe",
     "Ike",
     "JFK",
     "FDR",
     "Teddy",
     "The Gipper",
     "Dubya",
     "Tricky Dick",
     "Slick Willie",
     "Old Hickory",
     "Silent Cal"
    ],
    "facts": {
     "Old Kinderhook": "Martin Van Buren's nickname 'Old Kinderhook' is one theory for where 'OK' comes from.",
     "His Accidency": "Critics called John Tyler 'His Accidency' after he became president when William Henry Harrison died."
    },
    "batch": 1,
    "gentle": "The Big Cheese"
   },
   {
    "p": "Name a famous inventor",
    "deep": [
     "Hedy Lamarr",
     "Garrett Morgan",
     "Elisha Otis",
     "Mary Anderson",
     "Philo Farnsworth",
     "Stephanie Kwolek",
     "Willis Carrier",
     "Earl Dickson"
    ],
    "fakes": [
     "Harold Venmore",
     "Eliza Thorncastle"
    ],
    "known": [
     "Thomas Edison",
     "Nikola Tesla",
     "Alexander Graham Bell",
     "Benjamin Franklin",
     "The Wright brothers",
     "Henry Ford",
     "Steve Jobs",
     "Eli Whitney",
     "James Watt",
     "Leonardo da Vinci",
     "Johannes Gutenberg",
     "Samuel Morse",
     "George Washington Carver"
    ],
    "facts": {
     "Mary Anderson": "Mary Anderson invented the windshield wiper in 1903.",
     "Earl Dickson": "Earl Dickson invented the Band-Aid for his wife, who kept cutting herself in the kitchen."
    },
    "batch": 1,
    "gentle": "Thomas Gizmoson"
   },
   {
    "p": "Name a capital city in Asia",
    "deep": [
     "Ulaanbaatar",
     "Thimphu",
     "Vientiane",
     "Dushanbe",
     "Bishkek",
     "Naypyidaw",
     "Ashgabat",
     "Tashkent"
    ],
    "fakes": [
     "Karamandu",
     "Phnom Sarat"
    ],
    "known": [
     "Tokyo",
     "Beijing",
     "Seoul",
     "Bangkok",
     "New Delhi",
     "Hanoi",
     "Manila",
     "Jakarta",
     "Kuala Lumpur",
     "Singapore",
     "Taipei",
     "Kabul",
     "Tehran",
     "Baghdad",
     "Islamabad",
     "Kathmandu",
     "Dhaka",
     "Riyadh"
    ],
    "facts": {
     "Naypyidaw": "Naypyidaw, Myanmar's purpose-built capital, has huge highways that are almost empty.",
     "Thimphu": "Thimphu, Bhutan's capital, famously has no traffic lights."
    },
    "batch": 1,
    "gentle": "Dragon City"
   },
   {
    "p": "Name a type of traditional clothing",
    "deep": [
     "Dirndl",
     "Hanbok",
     "Ao dai",
     "Cheongsam",
     "Kente cloth",
     "Thobe",
     "Gákti",
     "Barong Tagalog"
    ],
    "fakes": [
     "Vellani",
     "Kurtaro"
    ],
    "known": [
     "Kimono",
     "Sari",
     "Kilt",
     "Lederhosen",
     "Poncho",
     "Sombrero",
     "Dashiki",
     "Turban",
     "Toga",
     "Kaftan",
     "Sarong"
    ],
    "facts": {
     "Barong Tagalog": "The barong Tagalog is the embroidered, see-through formal shirt of the Philippines.",
     "Gákti": "The gákti is a traditional Sámi garment whose colors can show where you're from."
    },
    "batch": 1,
    "gentle": "Snuggle robe"
   },
   {
    "p": "Name a language spoken in Africa",
    "deep": [
     "Igbo",
     "Xhosa",
     "Wolof",
     "Tigrinya",
     "Kinyarwanda",
     "Shona",
     "Lingala",
     "Twi"
    ],
    "fakes": [
     "Mbandara",
     "Tolonga"
    ],
    "known": [
     "Swahili",
     "Arabic",
     "French",
     "English",
     "Zulu",
     "Afrikaans",
     "Yoruba",
     "Amharic",
     "Somali",
     "Hausa",
     "Portuguese"
    ],
    "facts": {
     "Xhosa": "Xhosa uses click sounds, and it was Nelson Mandela's first language.",
     "Lingala": "Lingala is the language of Congolese rumba music."
    },
    "batch": 1,
    "gentle": "Bongobonga"
   },
   {
    "p": "Name a famous wall",
    "deep": [
     "Antonine Wall",
     "Lennon Wall",
     "Theodosian Walls",
     "Walls of Ston",
     "Great Wall of Gorgan",
     "Aurelian Walls",
     "Walls of Dubrovnik",
     "Peace Lines"
    ],
    "fakes": [
     "Kestrel Wall",
     "Wall of Saint Aubrey"
    ],
    "known": [
     "Great Wall of China",
     "Berlin Wall",
     "Western Wall",
     "Hadrian's Wall"
    ],
    "facts": {
     "Lennon Wall": "Prague's Lennon Wall has been covered in John Lennon-inspired graffiti since the 1980s.",
     "Walls of Ston": "The Walls of Ston in Croatia run about 5 km and were built to protect valuable salt pans."
    },
    "batch": 1,
    "gentle": "The Great Wall of Pebbles"
   },
   {
    "p": "Name a type of sword or blade",
    "deep": [
     "Claymore",
     "Kukri",
     "Gladius",
     "Falchion",
     "Khopesh",
     "Wakizashi",
     "Kris",
     "Zweihänder"
    ],
    "fakes": [
     "Tessarine",
     "Brenner blade"
    ],
    "known": [
     "Katana",
     "Sword",
     "Scimitar",
     "Rapier",
     "Broadsword",
     "Machete",
     "Saber",
     "Dagger",
     "Cutlass",
     "Bowie knife",
     "Longsword"
    ],
    "facts": {
     "Khopesh": "The khopesh is a sickle-shaped sword from ancient Egypt.",
     "Kris": "The kris is an Indonesian dagger, often with a wavy blade."
    },
    "batch": 1,
    "gentle": "Pointy Pete sword"
   },
   {
    "p": "Name a famous philosopher",
    "deep": [
     "Diogenes",
     "Hypatia",
     "Spinoza",
     "Kierkegaard",
     "Zeno",
     "Epicurus",
     "Wittgenstein",
     "Avicenna"
    ],
    "fakes": [
     "Theodric of Ulm",
     "Lysander Crane"
    ],
    "known": [
     "Socrates",
     "Plato",
     "Aristotle",
     "Confucius",
     "Nietzsche",
     "Descartes",
     "Kant",
     "Karl Marx",
     "John Locke",
     "Machiavelli",
     "Sun Tzu",
     "Voltaire",
     "Rousseau",
     "Thomas Hobbes",
     "Lao Tzu"
    ],
    "facts": {
     "Diogenes": "Diogenes lived in a big ceramic jar in the middle of Athens.",
     "Hypatia": "Hypatia was a mathematician and philosopher in ancient Alexandria."
    },
    "batch": 1,
    "gentle": "Thinkus Maximus"
   },
   {
    "p": "Name a writing system or alphabet",
    "deep": [
     "Hangul",
     "Devanagari",
     "Cuneiform",
     "Runes",
     "Ogham",
     "Georgian",
     "Cherokee syllabary",
     "Linear B"
    ],
    "fakes": [
     "Velthic script",
     "Tarvic alphabet"
    ],
    "known": [
     "Latin alphabet",
     "Greek alphabet",
     "Cyrillic",
     "Arabic",
     "Hebrew",
     "Chinese characters",
     "Hieroglyphics",
     "Braille",
     "Morse code",
     "Hiragana",
     "Katakana"
    ],
    "facts": {
     "Hangul": "Korea's Hangul alphabet was invented on purpose in the 1440s so ordinary people could learn to read.",
     "Cherokee syllabary": "The Cherokee syllabary was created by Sequoyah in the 1820s."
    },
    "batch": 1,
    "gentle": "Squiggle script"
   },
   {
    "p": "Name a type of aircraft",
    "deep": [
     "Zeppelin",
     "Autogyro",
     "Tiltrotor",
     "Flying boat",
     "Ekranoplan",
     "Ornithopter",
     "Paramotor",
     "Gyrodyne"
    ],
    "fakes": [
     "Thermopter",
     "Vectaplane"
    ],
    "known": [
     "Airplane",
     "Helicopter",
     "Jet",
     "Blimp",
     "Hot air balloon",
     "Glider",
     "Biplane",
     "Seaplane",
     "Drone",
     "Fighter jet",
     "Space shuttle",
     "Hang glider"
    ],
    "facts": {
     "Ekranoplan": "The Soviet ekranoplan, nicknamed the Caspian Sea Monster, flew just above the water.",
     "Ornithopter": "An ornithopter flies by flapping its wings like a bird."
    },
    "batch": 1,
    "gentle": "Flappy Jet"
   },
   {
    "p": "Name an airline (current or gone)",
    "deep": [
     "TWA",
     "Eastern Air Lines",
     "People Express",
     "Braniff",
     "Aloha Airlines",
     "Virgin America",
     "Hooters Air",
     "Air Koryo"
    ],
    "fakes": [
     "Atlantic Starline",
     "Sundial Air"
    ],
    "known": [
     "Delta",
     "United",
     "American Airlines",
     "Southwest",
     "JetBlue",
     "Alaska Airlines",
     "Spirit",
     "Frontier",
     "British Airways",
     "Emirates",
     "Lufthansa",
     "Air France",
     "Qantas",
     "Air Canada",
     "Ryanair",
     "Pan Am"
    ],
    "facts": {
     "Hooters Air": "Hooters Air was a real airline from 2003 to 2006.",
     "Braniff": "In the 1960s Braniff painted its planes in bold solid colors, calling it the end of the plain plane."
    },
    "batch": 1,
    "gentle": "Wing It Airlines"
   },
   {
    "p": "Name a musical instrument from around the world",
    "deep": [
     "Kalimba",
     "Koto",
     "Erhu",
     "Oud",
     "Balalaika",
     "Hurdy-gurdy",
     "Kora",
     "Duduk"
    ],
    "fakes": [
     "Tesselka",
     "Marimbello"
    ],
    "known": [
     "Sitar",
     "Didgeridoo",
     "Bagpipes",
     "Ukulele",
     "Steel drum",
     "Accordion",
     "Banjo",
     "Pan flute",
     "Bongos",
     "Maracas",
     "Castanets",
     "Tabla"
    ],
    "facts": {
     "Hurdy-gurdy": "The hurdy-gurdy is a string instrument you play by turning a crank.",
     "Kora": "The kora is a 21-string West African harp-lute."
    },
    "batch": 1,
    "gentle": "Bonkophone"
   },
   {
    "p": "Name a car model (any era)",
    "deep": [
     "AMC Gremlin",
     "AMC Pacer",
     "Edsel",
     "Corvair",
     "Tucker 48",
     "Studebaker Avanti",
     "Pontiac Aztek",
     "Chevy Chevette"
    ],
    "fakes": [
     "Plymouth Stardust",
     "Oldsmobile Vortex"
    ],
    "known": [
     "Mustang",
     "Corvette",
     "Camaro",
     "Civic",
     "Corolla",
     "Camry",
     "F-150",
     "Model T",
     "Beetle",
     "Jeep Wrangler",
     "Prius",
     "Accord",
     "Charger",
     "Model 3",
     "Thunderbird",
     "Impala"
    ],
    "facts": {
     "Edsel": "Ford's 1958 Edsel flopped so badly its name became slang for failure.",
     "Tucker 48": "Only 51 Tucker 48s were ever built."
    },
    "batch": 1,
    "gentle": "Ford Zoomster"
   },
   {
    "p": "Name a Paris landmark",
    "deep": [
     "Sainte-Chapelle",
     "Panthéon",
     "Pont Neuf",
     "Les Invalides",
     "Palais Garnier",
     "Père Lachaise",
     "Catacombs",
     "Centre Pompidou"
    ],
    "fakes": [
     "Tour Montclair",
     "Pont des Lumières"
    ],
    "known": [
     "Eiffel Tower",
     "Louvre",
     "Notre-Dame",
     "Arc de Triomphe",
     "Champs-Élysées",
     "Sacré-Cœur",
     "Moulin Rouge",
     "Montmartre",
     "Musée d'Orsay",
     "Seine"
    ],
    "facts": {
     "Catacombs": "The Paris Catacombs hold the bones of millions of people.",
     "Palais Garnier": "The Palais Garnier opera house inspired The Phantom of the Opera and really has a water tank beneath it."
    },
    "batch": 1,
    "gentle": "Le Grand Croissant Tower"
   },
   {
    "p": "Name a London landmark",
    "deep": [
     "The Gherkin",
     "Kew Gardens",
     "Leadenhall Market",
     "Highgate Cemetery",
     "Borough Market",
     "Abbey Road crossing",
     "Cleopatra's Needle",
     "The Monument"
    ],
    "fakes": [
     "Ashcombe Spire",
     "Bellgate Hall"
    ],
    "known": [
     "Big Ben",
     "Tower of London",
     "Tower Bridge",
     "London Eye",
     "Buckingham Palace",
     "Westminster Abbey",
     "St Paul's Cathedral",
     "Trafalgar Square",
     "Piccadilly Circus",
     "British Museum",
     "Hyde Park",
     "The Shard"
    ],
    "facts": {
     "Cleopatra's Needle": "Cleopatra's Needle is an ancient Egyptian obelisk that's about 1,000 years older than Cleopatra.",
     "The Monument": "The Monument to the Great Fire is as tall as its distance from where the fire started."
    },
    "batch": 1,
    "gentle": "Big Bertha Clock Tower"
   },
   {
    "p": "Name a New York City landmark",
    "deep": [
     "The High Line",
     "Flatiron Building",
     "The Cloisters",
     "Whispering Gallery",
     "Little Island",
     "The Dakota",
     "Roosevelt Island Tramway",
     "Bethesda Fountain"
    ],
    "fakes": [
     "Harrow Tower",
     "Sterling Arcade"
    ],
    "known": [
     "Statue of Liberty",
     "Empire State Building",
     "Times Square",
     "Central Park",
     "Brooklyn Bridge",
     "Rockefeller Center",
     "Chrysler Building",
     "One World Trade Center",
     "Grand Central",
     "Wall Street",
     "Broadway",
     "Madison Square Garden",
     "The Met",
     "9/11 Memorial"
    ],
    "facts": {
     "Whispering Gallery": "In Grand Central's Whispering Gallery, a whisper into one corner carries to the opposite one.",
     "The High Line": "The High Line is a park built on an old elevated freight railroad."
    },
    "batch": 1,
    "gentle": "The Big Apple Tower"
   },
   {
    "p": "Name a US roadside attraction",
    "deep": [
     "Carhenge",
     "The Corn Palace",
     "Prada Marfa",
     "The Mystery Spot",
     "Salvation Mountain",
     "Lucy the Elephant",
     "Hole N\" The Rock",
     "Foamhenge"
    ],
    "fakes": [
     "Giant Teapot of Tulsa",
     "Rocket Barn"
    ],
    "known": [
     "Mount Rushmore",
     "Route 66",
     "Wall Drug",
     "Cadillac Ranch",
     "Graceland",
     "Hoover Dam",
     "World's Largest Ball of Twine"
    ],
    "facts": {
     "Carhenge": "Carhenge in Nebraska is a Stonehenge replica made of gray-painted cars.",
     "Lucy the Elephant": "Lucy the Elephant is a six-story elephant-shaped building in New Jersey, built in 1881."
    },
    "batch": 1,
    "gentle": "Giant Teapot of Tulsa"
   },
   {
    "p": "Name a title for a ruler",
    "deep": [
     "Doge",
     "Shogun",
     "Kaiser",
     "Emir",
     "Khan",
     "Maharaja",
     "Negus",
     "Satrap"
    ],
    "fakes": [
     "Varkhan",
     "Grand Tessar"
    ],
    "known": [
     "King",
     "Queen",
     "President",
     "Prime Minister",
     "Emperor",
     "Pharaoh",
     "Sultan",
     "Tsar",
     "Chancellor",
     "Governor",
     "Dictator",
     "Prince",
     "Duke",
     "Pope"
    ],
    "facts": {
     "Doge": "The Doge was the elected leader of Venice for about a thousand years.",
     "Satrap": "A satrap was a provincial governor in the ancient Persian Empire."
    },
    "batch": 1,
    "gentle": "High Supreme Bossman"
   },
   {
    "p": "Name a famous market or bazaar",
    "deep": [
     "Chatuchak",
     "La Boqueria",
     "Khan el-Khalili",
     "Jemaa el-Fnaa",
     "Damnoen Saduak",
     "Mercado de San Miguel",
     "Temple Street Night Market",
     "Naschmarkt"
    ],
    "fakes": [
     "Velluto Market",
     "Saint Ambrose Souk"
    ],
    "known": [
     "Pike Place Market",
     "Grand Bazaar",
     "Borough Market",
     "Tsukiji",
     "Camden Market",
     "Chelsea Market",
     "Reading Terminal Market"
    ],
    "facts": {
     "Jemaa el-Fnaa": "Jemaa el-Fnaa in Marrakesh fills with snake charmers, storytellers and food stalls at night.",
     "Damnoen Saduak": "Damnoen Saduak near Bangkok is a floating market where vendors sell from boats."
    },
    "batch": 1,
    "gentle": "The Mega Mall Bazaar"
   },
   {
    "p": "Name a famous lighthouse",
    "deep": [
     "Tower of Hercules",
     "Hook Head",
     "Bell Rock",
     "Eddystone",
     "Fastnet",
     "Boston Light",
     "Kõpu",
     "Jeddah Light"
    ],
    "fakes": [
     "Gannet Point Light",
     "Saint Orrin Light"
    ],
    "known": [
     "Cape Hatteras",
     "Portland Head Light",
     "Lighthouse of Alexandria",
     "Peggy's Cove",
     "Point Reyes",
     "Split Rock"
    ],
    "facts": {
     "Tower of Hercules": "Spain's Tower of Hercules is a Roman lighthouse, the oldest one still working.",
     "Hook Head": "Hook Head in Ireland has guided ships for about 800 years."
    },
    "batch": 1,
    "gentle": "Blinky Point Lighthouse"
   },
   {
    "p": "Name a famous gem or jewel",
    "deep": [
     "Star of India",
     "Regent Diamond",
     "Dresden Green",
     "Orlov",
     "Black Prince's Ruby",
     "Tiffany Yellow Diamond",
     "Great Star of Africa",
     "Logan Sapphire"
    ],
    "fakes": [
     "Sultan's Ember",
     "Varenne Blue"
    ],
    "known": [
     "Hope Diamond",
     "Koh-i-Noor",
     "Crown Jewels",
     "Cullinan",
     "Heart of the Ocean"
    ],
    "facts": {
     "Black Prince's Ruby": "The Black Prince's Ruby in the British crown isn't a ruby at all. It's a spinel.",
     "Dresden Green": "The Dresden Green is the largest natural green diamond known."
    },
    "batch": 1,
    "gentle": "The Big Shiny Rock"
   },
   {
    "p": "Name a famous treaty or historic document",
    "deep": [
     "Treaty of Westphalia",
     "Domesday Book",
     "Treaty of Tordesillas",
     "Articles of Confederation",
     "Treaty of Ghent",
     "Edict of Nantes",
     "Peace of Augsburg",
     "Treaty of Kanagawa"
    ],
    "fakes": [
     "Treaty of Lindenhall",
     "Edict of Valmont"
    ],
    "known": [
     "Declaration of Independence",
     "Constitution",
     "Bill of Rights",
     "Magna Carta",
     "Treaty of Versailles",
     "Emancipation Proclamation",
     "Gettysburg Address",
     "Mayflower Compact",
     "Louisiana Purchase"
    ],
    "facts": {
     "Treaty of Tordesillas": "In 1494 the Treaty of Tordesillas split newly found lands between Spain and Portugal.",
     "Domesday Book": "The Domesday Book was William the Conqueror's survey of England in 1086."
    },
    "batch": 1,
    "gentle": "The Pinky Promise of 1803"
   },
   {
    "p": "Name a famous archaeological find",
    "deep": [
     "Sutton Hoo",
     "Lascaux caves",
     "Antikythera mechanism",
     "Ötzi the Iceman",
     "Staffordshire Hoard",
     "Nebra sky disc",
     "Venus of Willendorf",
     "Göbekli Tepe"
    ],
    "fakes": [
     "The Harrowgate Crown",
     "Thessaly Codex"
    ],
    "known": [
     "King Tut's tomb",
     "Rosetta Stone",
     "Terracotta Army",
     "Pompeii",
     "Stonehenge",
     "Machu Picchu",
     "Dead Sea Scrolls",
     "Lucy"
    ],
    "facts": {
     "Antikythera mechanism": "The Antikythera mechanism is an ancient Greek gear device often called the first computer.",
     "Ötzi the Iceman": "Ötzi is a 5,300-year-old man found frozen in the Alps, with 61 tattoos."
    },
    "batch": 1,
    "gentle": "King Arthur's Lunchbox"
   },
   {
    "p": "Name a lost or sunken city",
    "deep": [
     "Helike",
     "Pavlopetri",
     "Ciudad Perdida",
     "Great Zimbabwe",
     "Mohenjo-daro",
     "Thonis-Heracleion",
     "Port Royal",
     "Herculaneum"
    ],
    "fakes": [
     "Velmara",
     "Port Calden"
    ],
    "known": [
     "Atlantis",
     "El Dorado",
     "Pompeii",
     "Machu Picchu",
     "Troy",
     "Petra",
     "Angkor Wat",
     "Chichen Itza"
    ],
    "facts": {
     "Port Royal": "Port Royal, Jamaica was a pirate haven that sank in a 1692 earthquake.",
     "Pavlopetri": "Pavlopetri, off Greece, is a 5,000-year-old town and one of the oldest known underwater cities."
    },
    "batch": 1,
    "gentle": "Sunkenburg"
   },
   {
    "p": "Name a famous train station",
    "deep": [
     "St Pancras",
     "Chhatrapati Shivaji Terminus",
     "Antwerp Centraal",
     "Kanazawa Station",
     "Atocha",
     "Helsinki Central",
     "Kuala Lumpur railway station",
     "São Bento"
    ],
    "fakes": [
     "Gare Saint-Amand",
     "Crestwood Central"
    ],
    "known": [
     "Grand Central",
     "Union Station",
     "Penn Station",
     "King's Cross",
     "Gare du Nord",
     "Shinjuku",
     "Victoria Station",
     "Paddington",
     "Waterloo"
    ],
    "facts": {
     "Atocha": "Madrid's Atocha station has a tropical garden indoors.",
     "São Bento": "Porto's São Bento station is covered in about 20,000 blue painted tiles."
    },
    "batch": 1,
    "gentle": "Choo-Choo Central"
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
    },
    "gentle": "Gobblewash"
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
    },
    "gentle": "Doofusbucket"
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
    },
    "gentle": "Gloomgiggle"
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
    },
    "gentle": "Bunderload"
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
    },
    "gentle": "Velcrophobia"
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
    },
    "gentle": "Gramblo"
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
    },
    "gentle": "Noggin Bonnet"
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
    },
    "gentle": "Sailor's Pretzel"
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
    },
    "gentle": "Duckbill Sweep"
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
    },
    "gentle": "Sneakerz R Us"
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
    },
    "gentle": "Comic Sans Deluxe"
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
    },
    "gentle": "Bananium"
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
    },
    "gentle": "Professor Beakerson"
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
    },
    "gentle": "Codezilla"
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
    },
    "gentle": "Brumble"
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
    },
    "gentle": "Flumbuster"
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
    },
    "gentle": "Smidgeous"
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
    },
    "gentle": "Glamboree"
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
    },
    "gentle": "Fumerosity"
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
    },
    "gentle": "Gimbleton"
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
    },
    "gentle": "Snorkelbunt"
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
    },
    "gentle": "Shimbly"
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
    },
    "gentle": "Gobwaddle"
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
    },
    "gentle": "Platterfest"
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
    },
    "gentle": "Hapsodic"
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
    },
    "gentle": "Entrepetit"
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
    },
    "gentle": "Teeny-weeny-bit"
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
    },
    "gentle": "Flumbling"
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
    },
    "gentle": "Babbulous"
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
    },
    "gentle": "Snaggerdash"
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
    },
    "gentle": "Rambunctium"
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
    },
    "gentle": "Sandwichology"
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
    },
    "gentle": "Elbowpit"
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
    },
    "gentle": "Twimorrow"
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
    },
    "gentle": "Drabulous"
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
    },
    "gentle": "Schmerzling"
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
    },
    "gentle": "Plaughter"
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
    },
    "gentle": "Flanderloo"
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
    },
    "gentle": "Glossopun"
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
    },
    "gentle": "Spiffable"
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
    },
    "gentle": "Rhymey-dimey"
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
    },
    "gentle": "Spatulaphobia"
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
    },
    "gentle": "A ruckus of sparrows"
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
    },
    "gentle": "Whumpus"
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
    },
    "gentle": "Big Town City"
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
    },
    "gentle": "Zoom-a-Rama"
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
    },
    "gentle": "Lumamul"
   },
   {
    "p": "Name a word for 'very tired'",
    "deep": [
     "Knackered",
     "Bushed",
     "Tuckered out",
     "Zonked",
     "Enervated",
     "Bone-weary",
     "Done in",
     "Jiggered"
    ],
    "fakes": [
     "Flummered",
     "Brackled"
    ],
    "known": [
     "Exhausted",
     "Sleepy",
     "Tired",
     "Drowsy",
     "Worn out",
     "Pooped",
     "Beat",
     "Wiped out",
     "Drained",
     "Fatigued",
     "Weary",
     "Spent"
    ],
    "facts": {
     "Knackered": "'Knackered' is British slang for completely exhausted.",
     "Enervated": "'Enervated' means drained of energy, even though it sounds like 'energized'."
    },
    "batch": 1,
    "gentle": "Flummered"
   },
   {
    "p": "Name a word for a mistake",
    "deep": [
     "Gaffe",
     "Faux pas",
     "Snafu",
     "Flub",
     "Erratum",
     "Bloomer",
     "Howler",
     "Clanger"
    ],
    "fakes": [
     "Fumbrel",
     "Blotch-up"
    ],
    "known": [
     "Mistake",
     "Error",
     "Oops",
     "Blunder",
     "Slip-up",
     "Goof",
     "Boo-boo",
     "Mess-up",
     "Screw-up",
     "Typo",
     "Fumble"
    ],
    "facts": {
     "Clanger": "'Dropping a clanger' is British for making an embarrassing mistake.",
     "Erratum": "'Erratum' is Latin for error. A list of printed corrections is called errata."
    },
    "batch": 1,
    "gentle": "Blotch-up"
   },
   {
    "p": "Name a word for a house or home",
    "deep": [
     "Abode",
     "Domicile",
     "Digs",
     "Dwelling",
     "Hovel",
     "Manse",
     "Pied-à-terre",
     "Bothy"
    ],
    "fakes": [
     "Hallowstead",
     "Domerie"
    ],
    "known": [
     "House",
     "Home",
     "Apartment",
     "Pad",
     "Crib",
     "Place",
     "Condo",
     "Cabin",
     "Cottage",
     "Mansion",
     "Shack"
    ],
    "facts": {
     "Bothy": "A bothy is a basic Scottish mountain shelter that anyone can stay in for free.",
     "Manse": "A manse is a house provided for a minister."
    },
    "batch": 1,
    "gentle": "Housey-house"
   },
   {
    "p": "Name a word for a thief",
    "deep": [
     "Pilferer",
     "Brigand",
     "Footpad",
     "Cutpurse",
     "Highwayman",
     "Larcenist",
     "Purloiner",
     "Second-story man"
    ],
    "fakes": [
     "Snatchwright",
     "Pursecutter"
    ],
    "known": [
     "Robber",
     "Burglar",
     "Crook",
     "Pickpocket",
     "Bandit",
     "Shoplifter",
     "Mugger",
     "Pirate",
     "Outlaw",
     "Con artist"
    ],
    "facts": {
     "Cutpurse": "A cutpurse cut purses off people's belts, back when money hung on strings.",
     "Footpad": "A footpad was a robber who worked on foot, unlike a highwayman on horseback."
    },
    "batch": 1,
    "gentle": "Snatchwright"
   },
   {
    "p": "Name a word ending in -phile (a lover of something)",
    "deep": [
     "Oenophile",
     "Logophile",
     "Pluviophile",
     "Turophile",
     "Ailurophile",
     "Arctophile",
     "Selenophile",
     "Chionophile"
    ],
    "fakes": [
     "Quillophile",
     "Marmophile"
    ],
    "known": [
     "Bibliophile",
     "Audiophile",
     "Cinephile",
     "Francophile",
     "Anglophile",
     "Technophile"
    ],
    "facts": {
     "Turophile": "A turophile is a cheese lover.",
     "Arctophile": "An arctophile is someone who collects teddy bears."
    },
    "batch": 1,
    "gentle": "Marmophile"
   },
   {
    "p": "Name a fancy word for 'beautiful'",
    "deep": [
     "Pulchritudinous",
     "Resplendent",
     "Comely",
     "Bonny",
     "Fetching",
     "Ravishing",
     "Winsome",
     "Beauteous"
    ],
    "fakes": [
     "Lumbrous",
     "Fairsome"
    ],
    "known": [
     "Pretty",
     "Gorgeous",
     "Stunning",
     "Lovely",
     "Attractive",
     "Handsome",
     "Cute",
     "Exquisite",
     "Elegant",
     "Breathtaking",
     "Radiant",
     "Dazzling"
    ],
    "facts": {
     "Pulchritudinous": "'Pulchritudinous' means beautiful, even though it sounds kind of ugly.",
     "Winsome": "'Winsome' means charming in a sweet, innocent way."
    },
    "batch": 1,
    "gentle": "Fairsome"
   },
   {
    "p": "Name a word for a dog",
    "deep": [
     "Cur",
     "Tyke",
     "Mongrel",
     "Bowwow",
     "Floof",
     "Fur baby",
     "Bitzer",
     "Hound dog"
    ],
    "fakes": [
     "Barkling",
     "Hounder"
    ],
    "known": [
     "Puppy",
     "Pooch",
     "Mutt",
     "Hound",
     "Doggy",
     "Pup",
     "Canine",
     "Pupper",
     "Doggo"
    ],
    "facts": {
     "Bitzer": "'Bitzer' is Australian slang for a mixed-breed dog, made of bits of this and bits of that.",
     "Cur": "'Cur' is an old word for a scruffy or mean dog."
    },
    "batch": 1,
    "gentle": "Barkling"
   },
   {
    "p": "Name a word meaning 'to eat'",
    "deep": [
     "Nosh",
     "Gormandize",
     "Masticate",
     "Ingest",
     "Graze",
     "Tuck in",
     "Scoff",
     "Victual"
    ],
    "fakes": [
     "Gubble",
     "Snorvel"
    ],
    "known": [
     "Munch",
     "Chew",
     "Devour",
     "Snack",
     "Gobble",
     "Feast",
     "Dine",
     "Consume",
     "Nibble",
     "Chow down",
     "Scarf",
     "Wolf"
    ],
    "facts": {
     "Nosh": "'Nosh' comes from Yiddish and means to snack.",
     "Victual": "'Victual' is pronounced 'vittle'."
    },
    "batch": 1,
    "gentle": "Gubble"
   },
   {
    "p": "Name a word for a coward",
    "deep": [
     "Poltroon",
     "Craven",
     "Milksop",
     "Recreant",
     "Yellowbelly",
     "Lily-liver",
     "Dastard",
     "Caitiff"
    ],
    "fakes": [
     "Quiverling",
     "Paleheart"
    ],
    "known": [
     "Chicken",
     "Scaredy-cat",
     "Wimp",
     "Wuss",
     "Baby",
     "Sissy",
     "Coward",
     "Fraidy-cat"
    ],
    "facts": {
     "Dastard": "A 'dastard' is a coward. That's where 'dastardly' comes from.",
     "Milksop": "A 'milksop', a weak timid person, literally means bread soaked in milk."
    },
    "batch": 1,
    "gentle": "Quiverling"
   },
   {
    "p": "Name a word for lazy",
    "deep": [
     "Indolent",
     "Slothful",
     "Shiftless",
     "Otiose",
     "Torpid",
     "Lackadaisical",
     "Bone-idle",
     "Fainéant"
    ],
    "fakes": [
     "Drowsome",
     "Lollocky"
    ],
    "known": [
     "Lazy",
     "Idle",
     "Sluggish",
     "Slacker",
     "Couch potato",
     "Unmotivated",
     "Lethargic",
     "Listless"
    ],
    "facts": {
     "Fainéant": "'Fainéant' is French for 'do-nothing'.",
     "Otiose": "'Otiose' means pointless, and also lazy."
    },
    "batch": 1,
    "gentle": "Couch-loafing"
   },
   {
    "p": "Name a word for a toilet",
    "deep": [
     "Privy",
     "Commode",
     "Latrine",
     "Water closet",
     "Head",
     "Jakes",
     "Dunny",
     "Garderobe"
    ],
    "fakes": [
     "Wickhouse",
     "Flushery"
    ],
    "known": [
     "Bathroom",
     "Restroom",
     "Toilet",
     "Potty",
     "John",
     "Can",
     "Loo",
     "Throne",
     "Outhouse",
     "Porta-potty",
     "Lavatory"
    ],
    "facts": {
     "Head": "Sailors call a ship's toilet the head because it used to be at the head (front) of the ship.",
     "Garderobe": "A garderobe was a medieval castle toilet, often a hole that dropped into the moat."
    },
    "batch": 1,
    "gentle": "Flushery"
   },
   {
    "p": "Name a word for gossip",
    "deep": [
     "Scuttlebutt",
     "Tittle-tattle",
     "Chinwag",
     "Natter",
     "Blether",
     "Clishmaclaver",
     "Hearsay",
     "Bush telegraph"
    ],
    "fakes": [
     "Tattlebit",
     "Whisperwind"
    ],
    "known": [
     "Gossip",
     "Rumor",
     "Tea",
     "Dirt",
     "Chatter",
     "Buzz",
     "Talk",
     "Scandal",
     "Whispers",
     "Grapevine"
    ],
    "facts": {
     "Scuttlebutt": "'Scuttlebutt' was the ship's water barrel where sailors gathered and gossiped.",
     "Clishmaclaver": "'Clishmaclaver' is a Scottish word for idle gossip."
    },
    "batch": 1,
    "gentle": "Tattlebit"
   },
   {
    "p": "Name a word for angry",
    "deep": [
     "Incensed",
     "Apoplectic",
     "Choleric",
     "Wrathful",
     "Splenetic",
     "Wroth",
     "Vexed",
     "Ireful"
    ],
    "fakes": [
     "Fumbrious",
     "Scaldish"
    ],
    "known": [
     "Mad",
     "Furious",
     "Angry",
     "Upset",
     "Fuming",
     "Annoyed",
     "Irritated",
     "Enraged",
     "Steamed",
     "Ticked off",
     "Heated",
     "Livid",
     "Irate"
    ],
    "facts": {
     "Splenetic": "'Splenetic' means bad-tempered. The spleen was once thought to cause anger.",
     "Choleric": "'Choleric' comes from choler, the yellow bile once thought to make people angry."
    },
    "batch": 1,
    "gentle": "Fumbrious"
   },
   {
    "p": "Name a type of horse-drawn carriage",
    "deep": [
     "Phaeton",
     "Landau",
     "Barouche",
     "Hansom cab",
     "Brougham",
     "Surrey",
     "Curricle",
     "Gig"
    ],
    "fakes": [
     "Calbrette",
     "Tremont coach"
    ],
    "known": [
     "Carriage",
     "Stagecoach",
     "Buggy",
     "Wagon",
     "Chariot",
     "Cart",
     "Coach",
     "Sleigh",
     "Rickshaw"
    ],
    "facts": {
     "Hansom cab": "A hansom cab was a two-wheeled London cab with the driver perched high up behind.",
     "Surrey": "The surrey is the carriage from the Oklahoma! song 'The Surrey with the Fringe on Top'."
    },
    "batch": 1,
    "gentle": "Clip-clop wagon"
   },
   {
    "p": "Name a word for a genius",
    "deep": [
     "Savant",
     "Polymath",
     "Boffin",
     "Maven",
     "Wunderkind",
     "Sage",
     "Pundit",
     "Luminary"
    ],
    "fakes": [
     "Brainwright",
     "Cleverick"
    ],
    "known": [
     "Genius",
     "Smarty-pants",
     "Brainiac",
     "Egghead",
     "Nerd",
     "Brain",
     "Whiz",
     "Prodigy",
     "Know-it-all",
     "Einstein",
     "Mastermind"
    ],
    "facts": {
     "Boffin": "'Boffin' is British slang for a scientist or tech expert.",
     "Polymath": "A polymath is an expert in many subjects, like Leonardo da Vinci."
    },
    "batch": 1,
    "gentle": "Brainwright"
   },
   {
    "p": "Name a word for a rich person",
    "deep": [
     "Plutocrat",
     "Magnate",
     "Nabob",
     "Croesus",
     "Nouveau riche",
     "Richie Rich",
     "Robber baron",
     "Oligarch"
    ],
    "fakes": [
     "Coinlord",
     "Gildmonger"
    ],
    "known": [
     "Millionaire",
     "Billionaire",
     "Tycoon",
     "Fat cat",
     "Moneybags",
     "High roller",
     "Mogul",
     "Baller",
     "One-percenter"
    ],
    "facts": {
     "Croesus": "Croesus was a famously rich ancient king, as in 'rich as Croesus'.",
     "Nabob": "'Nabob' comes from a title for Mughal governors and came to mean a very rich person."
    },
    "batch": 1,
    "gentle": "Coinlord"
   },
   {
    "p": "Name a word named after a person",
    "deep": [
     "Silhouette",
     "Nicotine",
     "Bloomers",
     "Sideburns",
     "Mesmerize",
     "Shrapnel",
     "Maverick",
     "Dunce"
    ],
    "fakes": [
     "Quimby",
     "Thorntonize"
    ],
    "known": [
     "Sandwich",
     "Cardigan",
     "Leotard",
     "Boycott",
     "Guillotine",
     "Saxophone",
     "Ferris wheel",
     "Teddy bear",
     "Braille",
     "Diesel"
    ],
    "facts": {
     "Sideburns": "Sideburns are named after Civil War general Ambrose Burnside and his huge whiskers.",
     "Maverick": "'Maverick' comes from Texas rancher Samuel Maverick, who didn't brand his cattle."
    },
    "batch": 1,
    "gentle": "Thorntonize"
   },
   {
    "p": "Name a punctuation mark or symbol",
    "deep": [
     "Interrobang",
     "Pilcrow",
     "Guillemets",
     "Section sign",
     "Em dash",
     "Octothorpe",
     "Manicule",
     "Dagger"
    ],
    "fakes": [
     "Snibbet",
     "Coronet mark"
    ],
    "known": [
     "Period",
     "Comma",
     "Question mark",
     "Exclamation point",
     "Apostrophe",
     "Colon",
     "Semicolon",
     "Hyphen",
     "Dash",
     "Quotation marks",
     "Parentheses",
     "Ellipsis",
     "Asterisk",
     "Slash",
     "Ampersand",
     "Hashtag"
    ],
    "facts": {
     "Interrobang": "The interrobang (‽) combines a question mark and an exclamation point. It was invented in 1962.",
     "Manicule": "A manicule is a little pointing-hand symbol used in old books."
    },
    "batch": 1,
    "gentle": "Snibbet"
   },
   {
    "p": "Name a word for gloomy, wet weather",
    "deep": [
     "Mizzle",
     "Haar",
     "Dreich",
     "Smirr",
     "Scotch mist",
     "Graupel",
     "Squall",
     "Deluge"
    ],
    "fakes": [
     "Drabbit",
     "Flannelfog"
    ],
    "known": [
     "Rain",
     "Drizzle",
     "Downpour",
     "Fog",
     "Sleet",
     "Mist",
     "Storm",
     "Overcast",
     "Gray",
     "Damp"
    ],
    "facts": {
     "Dreich": "'Dreich' is a Scottish word for dull, wet, gloomy weather, and was voted Scotland's favorite word.",
     "Haar": "A haar is a cold sea fog on the east coast of Scotland and England."
    },
    "batch": 1,
    "gentle": "Drabbit"
   },
   {
    "p": "Name a word for fake or phony",
    "deep": [
     "Ersatz",
     "Spurious",
     "Faux",
     "Specious",
     "Pinchbeck",
     "Pseudo",
     "Apocryphal",
     "Brummagem"
    ],
    "fakes": [
     "Fudgeous",
     "Pretensic"
    ],
    "known": [
     "Fake",
     "Phony",
     "Bogus",
     "Counterfeit",
     "Knockoff",
     "Imitation",
     "Fraud",
     "False",
     "Sham",
     "Mock",
     "Fugazi"
    ],
    "facts": {
     "Pinchbeck": "Pinchbeck was a cheap gold-colored alloy, so the word came to mean fake or cheap.",
     "Brummagem": "'Brummagem', meaning cheap and showy, comes from an old nickname for Birmingham."
    },
    "batch": 1,
    "gentle": "Fudgeous"
   },
   {
    "p": "Name a word for a small child",
    "deep": [
     "Sprog",
     "Bairn",
     "Moppet",
     "Nipper",
     "Urchin",
     "Wean",
     "Whippersnapper",
     "Squirt"
    ],
    "fakes": [
     "Snibling",
     "Tottle"
    ],
    "known": [
     "Kid",
     "Baby",
     "Toddler",
     "Tot",
     "Rugrat",
     "Munchkin",
     "Little one",
     "Youngster",
     "Infant",
     "Kiddo",
     "Ankle-biter"
    ],
    "facts": {
     "Bairn": "'Bairn' is a Scottish and Northern English word for a child.",
     "Whippersnapper": "A whippersnapper is a young person who's a little too sure of themselves."
    },
    "batch": 1,
    "gentle": "Tiny Tot-tot"
   },
   {
    "p": "Name a word for a punch",
    "deep": [
     "Wallop",
     "Clout",
     "Thwack",
     "Biff",
     "Knuckle sandwich",
     "Fourpenny one",
     "Bunch of fives",
     "Roundhouse"
    ],
    "fakes": [
     "Thwomper",
     "Clobberine"
    ],
    "known": [
     "Punch",
     "Hit",
     "Slap",
     "Smack",
     "Jab",
     "Hook",
     "Uppercut",
     "Haymaker",
     "Knockout",
     "Sock",
     "Whack"
    ],
    "facts": {
     "Bunch of fives": "'Bunch of fives' is British slang for a punch, five fingers curled into a fist.",
     "Fourpenny one": "A 'fourpenny one' is Cockney slang for a punch."
    },
    "batch": 1,
    "gentle": "Clobberine"
   },
   {
    "p": "Name a valid two-letter Scrabble word",
    "deep": [
     "Qi",
     "Za",
     "Xu",
     "Jo",
     "Ka",
     "Oe",
     "Aa",
     "Xi"
    ],
    "fakes": [
     "Qa",
     "Vu"
    ],
    "known": [
     "Am",
     "An",
     "At",
     "Be",
     "By",
     "Do",
     "Go",
     "He",
     "If",
     "In",
     "Is",
     "It",
     "Me",
     "My",
     "No",
     "Of",
     "On",
     "Or",
     "So",
     "To",
     "Up",
     "Us",
     "We"
    ],
    "facts": {
     "Qi": "Qi, the life energy in Chinese philosophy, is one of the most useful Scrabble words.",
     "Za": "'Za' is slang for pizza, and it's legal in Scrabble."
    },
    "batch": 1,
    "gentle": "Vu"
   },
   {
    "p": "Name a word for a nap",
    "deep": [
     "Forty winks",
     "Kip",
     "Zizz",
     "Lie-down",
     "Microsleep",
     "Nod off",
     "Drowse",
     "Doss"
    ],
    "fakes": [
     "Dozelet",
     "Slumberkin"
    ],
    "known": [
     "Nap",
     "Siesta",
     "Catnap",
     "Snooze",
     "Power nap",
     "Doze",
     "Shut-eye",
     "Rest"
    ],
    "facts": {
     "Kip": "'Kip' is British slang for a sleep or a nap.",
     "Zizz": "'Zizz' is British slang for a nap, from the 'zzz' of snoring."
    },
    "batch": 1,
    "gentle": "Dozelet"
   },
   {
    "p": "Name a word for a pair",
    "deep": [
     "Brace",
     "Dyad",
     "Twain",
     "Doublet",
     "Yoke",
     "Deuce",
     "Duad",
     "Span"
    ],
    "fakes": [
     "Bivary",
     "Twindle"
    ],
    "known": [
     "Pair",
     "Couple",
     "Duo",
     "Twins",
     "Double",
     "Twosome",
     "Duet",
     "Both"
    ],
    "facts": {
     "Brace": "A 'brace' is a pair, especially of game birds, like a brace of pheasants.",
     "Twain": "'Twain' means two. Mark Twain's name came from a riverboat call for two fathoms deep."
    },
    "batch": 1,
    "gentle": "Twindle"
   },
   {
    "p": "Name a way to say goodbye",
    "deep": [
     "Adieu",
     "Cheerio",
     "Toodle-oo",
     "Ta-ta",
     "Godspeed",
     "Auf Wiedersehen",
     "Ta-ra",
     "Bon voyage"
    ],
    "fakes": [
     "Fare-ye",
     "Toodle-wing"
    ],
    "known": [
     "Bye",
     "Goodbye",
     "See ya",
     "Later",
     "Farewell",
     "Adios",
     "Ciao",
     "Peace out",
     "Sayonara",
     "Bye-bye",
     "Take care",
     "So long",
     "Cheers"
    ],
    "facts": {
     "Toodle-oo": "'Toodle-oo' may come from the French 'à tout à l'heure', meaning see you soon.",
     "Ta-ra": "'Ta-ra' is a goodbye in northern England and Australia."
    },
    "batch": 1,
    "gentle": "Toodle-wing"
   },
   {
    "p": "Name a word for a boss",
    "deep": [
     "Gaffer",
     "Skipper",
     "Guvnor",
     "Big kahuna",
     "Pooh-Bah",
     "Panjandrum",
     "Major-domo",
     "Supremo"
    ],
    "fakes": [
     "Chieftop",
     "Bossmonger"
    ],
    "known": [
     "Boss",
     "Chief",
     "Leader",
     "Captain",
     "Manager",
     "Head honcho",
     "Top dog",
     "Big cheese",
     "Kingpin",
     "Bigwig",
     "CEO",
     "Supervisor"
    ],
    "facts": {
     "Pooh-Bah": "Pooh-Bah is a self-important official with many titles in Gilbert and Sullivan's The Mikado.",
     "Panjandrum": "'Panjandrum' was invented in a 1755 nonsense passage and now means a pompous bigwig."
    },
    "batch": 1,
    "gentle": "Bossmonger"
   },
   {
    "p": "Name a word for a hiding place",
    "deep": [
     "Cubbyhole",
     "Priest hole",
     "Bolt-hole",
     "Cache",
     "Sanctum",
     "Inglenook",
     "Snuggery",
     "Oubliette"
    ],
    "fakes": [
     "Hidey-nook",
     "Burrowcove"
    ],
    "known": [
     "Hideout",
     "Hideaway",
     "Lair",
     "Den",
     "Secret room",
     "Bunker",
     "Safe house",
     "Fort",
     "Stash"
    ],
    "facts": {
     "Priest hole": "Priest holes were secret hiding spots for Catholic priests in English houses in the 1500s.",
     "Oubliette": "An oubliette is a dungeon with only a trapdoor in the ceiling, from the French for 'to forget'."
    },
    "batch": 1,
    "gentle": "Hidey-nook"
   },
   {
    "p": "Name a word for messy hair",
    "deep": [
     "Mop",
     "Rat's nest",
     "Tousle",
     "Shock of hair",
     "Thatch",
     "Elflock",
     "Barnet"
    ],
    "fakes": [
     "Fluffwhorl",
     "Tumblehead"
    ],
    "known": [
     "Bedhead",
     "Messy hair",
     "Frizz",
     "Tangle",
     "Cowlick",
     "Bird's nest"
    ],
    "facts": {
     "Elflock": "An elflock is a tangled lock of hair, once blamed on mischievous elves.",
     "Barnet": "'Barnet' is Cockney rhyming slang for hair, from 'Barnet Fair'."
    },
    "batch": 1,
    "gentle": "Tumblehead"
   },
   {
    "p": "Name a word for luck or chance",
    "deep": [
     "Serendipity",
     "Kismet",
     "Providence",
     "Happenstance",
     "Windfall",
     "Godsend",
     "Fortuity",
     "Mazel"
    ],
    "fakes": [
     "Lucksome",
     "Fortunade"
    ],
    "known": [
     "Luck",
     "Fortune",
     "Chance",
     "Fate",
     "Destiny",
     "Fluke",
     "Lucky break",
     "Karma",
     "Jackpot"
    ],
    "facts": {
     "Serendipity": "'Serendipity' was coined in 1754 by Horace Walpole, from a fairy tale about the princes of Serendip.",
     "Kismet": "'Kismet' comes from Turkish and Arabic words for fate."
    },
    "batch": 1,
    "gentle": "Lucksome"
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
    },
    "gentle": "Kissing a Reindeer at Midnight"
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
    },
    "gentle": "Snowmanuary"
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
    },
    "gentle": "Frosted Pinecone Cookies"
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
    },
    "gentle": "Snowball Jousting"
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
    },
    "gentle": "Hanging a Turnip on the Door"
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
    },
    "gentle": "Sparkle slush"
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
    },
    "gentle": "Figgy Jiggle Cake"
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
    },
    "gentle": "Uncle Snowflake"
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
    },
    "gentle": "Candy Cane Fern"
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
    },
    "gentle": "Hot Cocoa Soda"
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
    },
    "gentle": "Snowball Penguin-Mouse"
   }
  ]
 }
];
