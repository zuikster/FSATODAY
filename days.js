// Written by daily/build.py from days/*.json.
const DAYS={
 "2026-12-20": {
  "signals": {
   "market": {
    "line": "Today, Sunday, December 20, 2026, the stock market is closed.",
    "src": "Sunday; Dow history, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "weather": {
    "line": "Today, Sunday, December 20, 2026, a storm cut power to nearly 500,000 customers in Washington State.",
    "src": "WSLS News",
    "url": "https://www.wsls.com/news/national/2026/12/23/blizzard-conditions-snarl-midwest-holiday-travel-while-a-texas-tornado-leaves-1-person-dead/"
   },
   "drought": {
    "line": "Today, Sunday, December 20, 2026, almost a third of the lower 48 states is still in drought.",
    "src": "U.S. Drought Monitor, map of December 15",
    "url": "https://droughtmonitor.unl.edu/"
   },
   "food": {
    "line": "Today, Sunday, December 20, 2026, a gallon of milk averaged $4.19 at last count, in November. It has hardly moved in two years.",
    "src": "Whole milk, US city average, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/APU0000709112"
   }
  },
  "sets": [
   [
    {
     "s": "market",
     "id": "2017845017",
     "when": "February 1943",
     "cap": "Girls in the dormitory. Each calls the other “Roomy.” Bethune-Cookman College, Daytona Beach, Florida.",
     "alt": "Two young women lean together on a bed, reading one book, with a college pennant on the wall.",
     "where": "Bethune-Cookman College, Daytona Beach, Florida",
     "who": "Unidentified. The archive gives only the name they used for each other, Roomy.",
     "story": "Two roommates share one book and one pillow’s worth of space under a Bethune-Cookman pennant. The college had been approved to give four-year degrees only two years earlier, and its first graduates would receive theirs in 1943.",
     "mood": "ease",
     "why": "a Sunday feeling. Nothing is due.",
     "photographer": "Gordon Parks",
     "bio": "Gordon Parks (1912–2006), born in Fort Scott, Kansas, came to the FSA on a fellowship. He went on to more than two decades at Life and directed The Learning Tree and Shaft.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-016868-C",
     "w": 1024,
     "h": 818
    },
    {
     "s": "weather",
     "id": "2017748392",
     "when": "November 1940",
     "cap": "Tapping a furnace in the foundry of the Farrel-Birmingham Company, Ansonia, Connecticut.",
     "alt": "Silhouettes of foundry workers in front of a burst of white-hot light.",
     "where": "Ansonia, Connecticut",
     "who": "Unidentified. The archive names the company, not the workers.",
     "story": "The only light comes from the metal. Tapping a furnace means opening it to let the molten metal run, and for that moment the men are shapes cut out of the glare. One wears a brimmed hat, as if he had just walked in from the street.",
     "mood": "awe",
     "why": "another that touches its subject, from the far side: darkness, and one fierce source of light.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020691-M4",
     "w": 1024,
     "h": 715
    },
    {
     "s": "drought",
     "id": "2017721502",
     "when": "October 1935",
     "cap": "Russ Nicholson, grandfather of all the Nicholsons in Nicholson Hollow, Virginia.",
     "alt": "An old man with a white beard and straw hat stands with one hand on his hip.",
     "where": "Nicholson Hollow, in what became Shenandoah National Park, Virginia",
     "who": "Russ Nicholson.",
     "story": "One hand on his hip, he looks straight back. The hollow carried his family’s name. It was being cleared for Shenandoah National Park, and the Civilian Conservation Corps later took down most of its buildings. A fire in 2000 destroyed nearly all that were left.",
     "mood": "stubbornness",
     "why": "the drought is not leaving, and neither, by the look of him, is he.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002190-M1",
     "w": 744,
     "h": 1024
    }
   ],
   [
    {
     "s": "market",
     "id": "2017749424",
     "when": "May 1941",
     "cap": "Birdhouse and landscape at an old plantation home near Eutaw, Alabama.",
     "alt": "A birdhouse built like a mansion sits on a tall ivy-covered trunk; empty benches stand under a tree.",
     "where": "Near Eutaw, Alabama",
     "who": "No one.",
     "story": "Someone built a mansion for birds and set it on top of a dead, ivy-covered trunk. Below it the benches face the view and nobody is sitting on them. The caption says this was an old plantation home, but says nothing about the people who were made to work there.",
     "mood": "emptiness",
     "why": "a closed day. It is quiet, but not entirely a comfortable quiet.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020914-M4",
     "w": 1024,
     "h": 719
    },
    {
     "s": "weather",
     "id": "2017748461",
     "when": "November 1940",
     "cap": "Street scene on a rainy day in Norwich, Connecticut.",
     "alt": "A man in a uniform cap and long raincoat stands alone on a small platform in a wet, shining street.",
     "where": "Norwich, Connecticut",
     "who": "Unidentified. The archive does not mention the man in the street.",
     "story": "The rain has turned the street black and shining. A man in a uniform cap and a long raincoat stands on a small platform in the middle of it, where an officer directing traffic would stand, with his own reflection underneath him. Everyone else keeps to the sidewalk under umbrellas. This is the same rainy day on which Delano photographed people waiting for the bus.",
     "mood": "solitude",
     "why": "everyone else has taken cover, and one person has to stay out in it.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020706-M2",
     "w": 1024,
     "h": 712
    },
    {
     "s": "food",
     "id": "2017764588",
     "when": "December 1937",
     "cap": "Bulls in the yoke in front of a refinery. Puerto Rico.",
     "alt": "Two yoked bulls stand still in front of tanks and a corrugated metal building.",
     "where": "Puerto Rico. The archive gives no town.",
     "who": "No one.",
     "story": "Two bulls stand joined at the head in front of a building made for machines. They are not pulling anything at the moment. They look able to stand there all day.",
     "mood": "obstinacy",
     "why": "something heavy that stays exactly where it is.",
     "photographer": "Edwin Rosskam",
     "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-012526-E",
     "w": 975,
     "h": 1024
    }
   ]
  ],
  "thisday": {
   "id": "2017868727",
   "exact": true,
   "when": "December 20, 1944",
   "cap": "Justice Reed administering oath of office to Archibald MacLeish, Assistant Secretary in charge of Public and Cultural Relations.",
   "alt": "A man in a pinstriped suit raises his right hand while an older man holds a book out to him; others stand close around them.",
   "where": "U.S. State Department, Washington, D.C.",
   "who": "Supreme Court Justice Stanley Reed, left, and Archibald MacLeish, right. MacLeish was a poet and had been Librarian of Congress. His 1938 book Land of the Free set a poem beside photographs mostly from the Farm Security Administration.",
   "photographer": "J. Sherrel Lakey",
   "bio": "J. Sherrel Lakey is credited with these pictures of the ceremony. We have not found a biography.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-056448-C",
   "w": 1024,
   "h": 816
  }
 },
 "2026-12-21": {
  "signals": {
   "market": {
    "line": "Today, Monday, December 21, 2026, the Dow rose 225 points.",
    "src": "Dow Jones average, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "weather": {
    "line": "Today, Monday, December 21, 2026, travelers waited in long lines at the Seattle-Tacoma airport.",
    "src": "WSLS News",
    "url": "https://www.wsls.com/news/national/2026/12/23/blizzard-conditions-snarl-midwest-holiday-travel-while-a-texas-tornado-leaves-1-person-dead/"
   },
   "news": {
    "line": "Today, Monday, December 21, 2026, the news is evenly split. In a sample of 7,305 stories, half leaned negative.",
    "src": "Tone of a sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "crops": {
    "line": "Today, Monday, December 21, 2026, the last monthly wheat price is $196 a metric ton, a fifth lower than in September.",
    "src": "World wheat price for November, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/PWHEAMTUSDM"
   }
  },
  "sets": [
   [
    {
     "s": "market",
     "id": "2017736714",
     "when": "May 1938",
     "cap": "House erection. Fastening gable end in place. Southeast Missouri Farms Project.",
     "alt": "A carpenter squats on the top edge of a house frame, against the sky.",
     "where": "Southeast Missouri Farms, New Madrid County, Missouri",
     "who": "Unidentified. The archive describes only the work.",
     "story": "He squats on the edge of a wall with nothing behind him but clouds, driving a fastening into a gable. The houses here were put up from panels made in advance; other pictures in the series show the gables being hoisted with a pole. They replaced sharecroppers’ shacks.",
     "mood": "confidence",
     "why": "being up high and not thinking about it.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011488-M1",
     "w": 1024,
     "h": 731
    },
    {
     "s": "weather",
     "id": "2017748454",
     "when": "November 1940",
     "cap": "Young school girl waiting for a bus on a rainy day in Norwich, Connecticut.",
     "alt": "A girl with an armful of books and a folded umbrella leans in a doorway, looking down the street.",
     "where": "Norwich, Connecticut",
     "who": "Unidentified. The archive calls her a young school girl.",
     "story": "She has backed into a doorway with her books in one arm and a wet umbrella hanging from her hand. She is looking up the street for the bus. Delano spent the rainy day around these corners and photographed several people waiting for the same thing.",
     "mood": "impatience",
     "why": "a picture that touches its subject: a wait, though not an airport.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020704-M5",
     "w": 722,
     "h": 1024
    },
    {
     "s": "news",
     "id": "2017716252",
     "when": "September 1936",
     "cap": "Things saved for many a day are confided at the fair, Albany, Vermont.",
     "alt": "Two older women sit on the grass, heads together, one with a hand to her mouth.",
     "where": "Albany, Vermont",
     "who": "Unidentified. The archive does not name the two women.",
     "story": "They have found a patch of grass away from the fair. One talks with her hand up to her mouth and the other leans in with her hands folded. Whoever wrote the caption understood it exactly: these were things that had waited a long time to be said.",
     "mood": "secrecy",
     "why": "thousands of stories are told out loud today. This one is not meant for us.",
     "photographer": "Carl Mydans",
     "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000760-M3",
     "w": 1024,
     "h": 762
    }
   ],
   [
    {
     "s": "market",
     "id": "2017749416",
     "when": "May 1941",
     "cap": "Soldier playing “sweet potato.” Camp Shelby, near Hattiesburg, Mississippi.",
     "alt": "A shirtless young man plays a small round wind instrument under an open sky.",
     "where": "Camp Shelby, near Hattiesburg, Mississippi",
     "who": "Unidentified. The archive calls him a soldier.",
     "story": "A sweet potato is an ocarina, a small wind instrument that fits in two hands. He has taken his shirt off and closed himself around the tune. It was May 1941, and the United States would be at war in seven months.",
     "mood": "lightness",
     "why": "a good day, enjoyed without looking too far ahead.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020913-M1",
     "w": 1024,
     "h": 715
    },
    {
     "s": "weather",
     "id": "2017716250",
     "when": "September 1936",
     "cap": "Fair at Albany, Vermont. The old timers take to the steps of the general store.",
     "alt": "Four older men in hats sit along the wooden steps of a store.",
     "where": "The general store, Albany, Vermont",
     "who": "Unidentified. The archive calls them old timers.",
     "story": "There is a fair going on, and four men have found the best seats for not attending it. One leans on a cane. One holds his head. They are spaced along the steps as if each had claimed his place years ago.",
     "mood": "resignation",
     "why": "nobody here expects anything to move soon.",
     "photographer": "Carl Mydans",
     "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000760-M1",
     "w": 1024,
     "h": 760
    },
    {
     "s": "crops",
     "id": "2017763192",
     "when": "August 1936",
     "cap": "Cotton picking in south Texas.",
     "alt": "A young cotton picker in a wide hat, a long sack over the shoulder, looks off to the side.",
     "where": "South Texas. The archive gives no town.",
     "who": "Unidentified. The archive names only the work.",
     "story": "The empty sack hangs over the shoulder like a cape. Lange has the picker turn away from the row and look at something we cannot see. The face is hard to read, and she left it that way.",
     "mood": "doubt",
     "why": "a sideways look at what the work will be worth. This one touches its subject, but the crop is cotton.",
     "photographer": "Dorothea Lange",
     "bio": "Dorothea Lange (1895–1965) ran a San Francisco portrait studio before turning to the streets in the Depression. She made this in the same year as “Migrant Mother.”",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-009828-E",
     "w": 983,
     "h": 1024
    }
   ]
  ],
  "thisday": {
   "id": "2017811561",
   "exact": true,
   "when": "December 21, 1940",
   "cap": "Christmas shopping crowds on main street of Gadsden, Alabama.",
   "alt": "A crowd crosses a wide street hung with garlands and bells, past parked cars and a sign for a toy department.",
   "where": "Main street, Gadsden, Alabama",
   "who": "Shoppers. None is named.",
   "photographer": "John Vachon",
   "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-062085-D",
   "w": 1024,
   "h": 780
  },
  "rejected": {
   "id": "2017735408",
   "rejected": true,
   "when": "January 1937",
   "cap": "Untitled. Possibly related to “Woman flood refugee in schoolhouse at Sikeston, Missouri.”",
   "alt": "A young woman seen from the side holds a small child who has moved and blurred; other women and children sit behind them, and the punched hole falls on her arm.",
   "where": "Probably a schoolhouse in Sikeston, Missouri",
   "who": "Unidentified. The negative reached the Library with no caption. The date, place and photographer come from a related negative.",
   "photographer": "Russell Lee",
   "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011153-M5",
   "w": 1024,
   "h": 719
  }
 },
 "2026-12-22": {
  "signals": {
   "market": {
    "line": "Today, Tuesday, December 22, 2026, the Dow slipped 19 points.",
    "src": "Dow Jones average, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "weather": {
    "line": "Today, Tuesday, December 22, 2026, a tornado killed at least one person in Jasper County, Texas.",
    "src": "WSLS News",
    "url": "https://www.wsls.com/news/national/2026/12/23/blizzard-conditions-snarl-midwest-holiday-travel-while-a-texas-tornado-leaves-1-person-dead/"
   },
   "displacement": {
    "line": "Today, Tuesday, December 22, 2026, the UN refugee agency counts 28.5 million refugees in the world.",
    "src": "UNHCR refugee statistics, provisional 2026 figure",
    "url": "https://www.unhcr.org/refugee-statistics"
   },
   "gas": {
    "line": "Today, Tuesday, December 22, 2026, a gallon of regular gasoline costs $3.32 on average, the least since early March.",
    "src": "US average for the week of December 21, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/GASREGW"
   }
  },
  "sets": [
   [
    {
     "s": "market",
     "id": "2017728697",
     "when": "September 1937",
     "cap": "Fat man dozing in the shade of a tree, New Hampshire.",
     "alt": "A heavy man in work clothes sleeps sitting up under a tree beside a field.",
     "where": "New Hampshire. The archive does not say where.",
     "who": "Unidentified. The archive’s blunt caption is all there is.",
     "story": "He has fallen asleep sitting up, hands on his stomach, with a cornfield behind him and hills beyond it. A few loose boards lie in the grass. Locke did not write down his name or the town.",
     "mood": "drowsiness",
     "why": "19 points out of nearly 50,000 is not worth waking up for.",
     "photographer": "Edwin Locke",
     "bio": "Edwin Locke worked from 1935 to 1937 as an assistant to Roy Stryker, who ran the photography program. Little else about him is easy to find.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-004297-M3",
     "w": 1024,
     "h": 721
    },
    {
     "s": "weather",
     "id": "2017749413",
     "when": "May 1941",
     "cap": "At a funeral of a member of an old Greene County family, the Boswells. Georgia.",
     "alt": "Older men in dark suits stand with their hats in their hands beside a woman in a print dress.",
     "where": "Greene County, Georgia",
     "who": "Mourners at a Boswell family funeral. None is named.",
     "story": "Some of the men have taken their hats off and do not seem to know what to do with them. One has lowered his head. Delano kept his distance and photographed the people standing around the grief, not the grave. The archive gives the family’s name but not the name of the person who died.",
     "mood": "grief",
     "why": "someone died in Texas. This stays with the people left standing there, and shows nothing of the storm.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020912-M1",
     "w": 1024,
     "h": 727
    },
    {
     "s": "displacement",
     "id": "2017717705",
     "when": "November 1938",
     "cap": "Leaving house from which he failed to get something to eat. Omaha, Nebraska.",
     "alt": "A man with a bundle under his arm walks away from the front door of a large brick house.",
     "where": "Omaha, Nebraska",
     "who": "Unidentified. The archive does not name him.",
     "story": "The house is large, the path is long and he is coming back down it with a cloth bundle under his arm and something close to a smile. Another of Vachon’s Omaha pictures from that month is captioned “Going to back door to ask for handout.” The record keeps the original caption, which called him a bum. The agency took the word out.",
     "mood": "rejection",
     "why": "being turned away, and keeping your face about it.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001298-M2",
     "w": 1024,
     "h": 750
    }
   ],
   [
    {
     "s": "market",
     "id": "2017749423",
     "when": "May 1941",
     "cap": "Milk cans along the road near Greensboro, Alabama.",
     "alt": "Seven milk cans in a row on a rough wooden stand under big clouds.",
     "where": "Near Greensboro, Alabama",
     "who": "No one.",
     "story": "Seven cans stand on a roadside platform at different heights, like a family lined up for a portrait. Behind them is a field, one small barn and a great deal of sky. The picture has no people in it and no hurry.",
     "mood": "patience",
     "why": "the market did almost nothing today. So does this picture, and it is content with that.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020914-M3",
     "w": 1024,
     "h": 713
    },
    {
     "s": "weather",
     "id": "2017736732",
     "when": "May 1938",
     "cap": "Wife of FSA client, Southeast Missouri Farms.",
     "alt": "A woman in a white headscarf sits in a doorway, one hand at her collar, looking away.",
     "where": "Southeast Missouri Farms, New Madrid County, Missouri",
     "who": "Unidentified. The archive identifies her only as the wife of a client.",
     "story": "She sits in a dark doorway with one hand near her throat and looks at something outside the frame. The government had bought 6,700 acres here and asked the 100 sharecropper families on the land to stay and farm it. A survey put everything an average family owned at about $28.",
     "mood": "dread",
     "why": "the look of someone watching the weather, or waiting for news. The archive does not say what she saw.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011491-M5",
     "w": 734,
     "h": 1024
    },
    {
     "s": "gas",
     "id": "2017717699",
     "when": "November 1938",
     "cap": "Work Projects Administration, Omaha, Nebraska.",
     "alt": "A handful of small figures spread along the foot of a very long blank wall.",
     "where": "Omaha, Nebraska",
     "who": "Unidentified. The archive names only the agency.",
     "story": "A long blank wall fills the picture, and the men are tiny at the bottom of it. Several are down in a trench. One stands with his back to the boards. Someone has hung a coat on the wall, and it looks nearly as large as they do. The agency was the New Deal’s giant jobs program.",
     "mood": "distance",
     "why": "gasoline is bought to cross empty space. This picture is made of it, with a few people along the bottom.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001296-M3",
     "w": 1024,
     "h": 743
    }
   ]
  ],
  "thisday": {
   "id": "2017764581",
   "exact": false,
   "when": "December 1937",
   "cap": "Christmas raffle in the streets of Cidra. The kid and chicken are the prizes. Puerto Rico.",
   "alt": "A man in a cap calls out through a horn and holds up a paper while two boys carry a young goat and a chicken.",
   "where": "Cidra, Puerto Rico",
   "who": "Unidentified. The archive does not name the man or the boys. The kid is the young goat.",
   "photographer": "Edwin Rosskam",
   "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-012518-E",
   "w": 1024,
   "h": 936
  }
 },
 "2026-12-23": {
  "signals": {
   "market": {
    "line": "Today, Wednesday, December 23, 2026, the Dow closed above 50,000.",
    "src": "The Company Chronicle",
    "url": "https://thecompanychronicle.com/story/stocks-close-nvidia-rebound-dow-50000-december-23-2026"
   },
   "weather": {
    "line": "Today, Wednesday, December 23, 2026, a blizzard closed two interstates in Iowa.",
    "src": "WSLS News",
    "url": "https://www.wsls.com/news/national/2026/12/23/blizzard-conditions-snarl-midwest-holiday-travel-while-a-texas-tornado-leaves-1-person-dead/"
   },
   "uncertainty": {
    "line": "Today, Wednesday, December 23, 2026, the index of economic policy uncertainty jumped to 704, from 269 the day before.",
    "src": "Economic Policy Uncertainty Index, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/USEPUINDXD"
   },
   "fear": {
    "line": "Today, Wednesday, December 23, 2026, Wall Street’s fear index fell to 15.7, its lowest close in more than two months.",
    "src": "Cboe Volatility Index (VIX), from FRED, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/VIXCLS"
   }
  },
  "sets": [
   [
    {
     "s": "market",
     "id": "2017759992",
     "when": "April 1936",
     "cap": "Sneaking under the circus tent. Roswell, New Mexico.",
     "alt": "Two boys crouch at the lifted edge of a tent while a third has his head and shoulders inside.",
     "where": "Roswell, Chaves County, New Mexico",
     "who": "Unidentified. The archive says only what they are doing.",
     "story": "Two boys crouch at the edge of the canvas. A third is already halfway in, and all that is left of him is his legs and one hand. Rothstein was photographing the carnival in Roswell that month, and this is the view from the side nobody paid for.",
     "mood": "mischief",
     "why": "the thrill of slipping past a barrier. A big round number does the same thing to people.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-002942-E",
     "w": 1024,
     "h": 955
    },
    {
     "s": "weather",
     "id": "2017749428",
     "when": "May 1941",
     "cap": "On a road near Eutaw, Alabama.",
     "alt": "Two women walk away down the shoulder of an empty, perfectly straight road.",
     "where": "Near Eutaw, Alabama",
     "who": "Unidentified. The archive does not mention the two people walking.",
     "story": "The road runs dead straight to the horizon and there is nothing on it. Two women are walking along the shoulder with their backs to the camera, and nothing in the picture shows how far they have to go.",
     "mood": "stillness",
     "why": "no snow here, and no storm. What matches is the silence of a road with no traffic.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020915-M3",
     "w": 1024,
     "h": 718
    },
    {
     "s": "uncertainty",
     "id": "2017721490",
     "when": "October 1935",
     "cap": "Fennel Corbin, who is being resettled on new land. Virginia.",
     "alt": "An old man with a white beard looks slightly past the camera.",
     "where": "The Blue Ridge, in what became Shenandoah National Park, Virginia",
     "who": "Fennel Corbin. The National Park Service spells his first name Finnell.",
     "story": "Corbin had bought land in the hollow in 1894. By 1932, 29 of his children and grandchildren lived around him there. Virginia was buying or condemning more than 3,000 tracts to make Shenandoah National Park, and at least 500 families had to leave. Rothstein photographed him on the way out.",
     "mood": "wariness",
     "why": "it is the look of someone waiting to see what will be decided about him.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002187-M4",
     "w": 1024,
     "h": 718
    }
   ],
   [
    {
     "s": "market",
     "id": "2017845029",
     "when": "February 1943",
     "cap": "Student cafeteria helper with a large tray of cornbread she has prepared for luncheon. Bethune-Cookman College, Daytona Beach, Florida.",
     "alt": "A young woman smiles behind an enormous heap of cornbread.",
     "where": "Bethune-Cookman College, Daytona Beach, Florida",
     "who": "Unidentified. The archive calls her a student cafeteria helper.",
     "story": "Parks put the camera low, so the cornbread rises like a hill and she beams over the top of it. She was a student at the college that Mary McLeod Bethune began as a school for Black girls in 1904. Other captions in the series explain that students worked in the kitchen and laundry to pay their tuition.",
     "mood": "pride",
     "why": "plenty, and pleasure in it. The number on the board has no face, so this lends it one.",
     "photographer": "Gordon Parks",
     "bio": "Gordon Parks (1912–2006), born in Fort Scott, Kansas, came to the FSA on a fellowship. He went on to more than two decades at Life and directed The Learning Tree and Shaft.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-016880-C",
     "w": 1024,
     "h": 819
    },
    {
     "s": "weather",
     "id": "2017728688",
     "when": "September 1937",
     "cap": "Chair and dummy, near Concord, New Hampshire.",
     "alt": "A dummy in a long dress and shawl leans, head tilted, beside an empty Windsor chair.",
     "where": "Near Concord, New Hampshire",
     "who": "No one. The figure is a dummy.",
     "story": "She has a shawl, a bonnet and a painted face, and her head has slipped to one side. The chair next to her is empty. Another picture Locke made there explains it: she stood in the yard of an antique shop.",
     "mood": "eeriness",
     "why": "everything has stopped and someone seems to have been left outside.",
     "photographer": "Edwin Locke",
     "bio": "Edwin Locke worked from 1935 to 1937 as an assistant to Roy Stryker, who ran the photography program. Little else about him is easy to find.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-004295-M4",
     "w": 721,
     "h": 1024
    },
    {
     "s": "fear",
     "id": "2017764571",
     "when": "December 1937",
     "cap": "Head of a fighting cock in fighting trim. Puerto Rico.",
     "alt": "A rooster in profile against bare boards, a hand just visible holding it.",
     "where": "San Juan area, Puerto Rico",
     "who": "A fighting cock. The person holding it is unidentified.",
     "story": "The bird is posed like a senator, in profile against plain boards. At the bottom right a hand is holding it still. In the same series Rosskam photographed trainers sharpening spurs, squeezing lemon juice into a bird’s throat, and the betting between fights.",
     "mood": "defiance",
     "why": "fear went down today, and this bird has none to show. It gives nothing away and backs down from nothing.",
     "photographer": "Edwin Rosskam",
     "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-012505-E",
     "w": 1024,
     "h": 951
    }
   ]
  ],
  "thisday": {
   "id": "2017723077",
   "exact": false,
   "when": "December 1937",
   "cap": "Employment agency on Sixth Avenue, New York, New York.",
   "alt": "A crowd of men in hats, seen from behind, read job slips posted at a doorway beside a board of lunch prices.",
   "where": "Sixth Avenue, New York, New York",
   "who": "Unidentified. The archive names only the place. Signs in the picture name the Pierce and Sherman agencies.",
   "photographer": "Arthur Rothstein",
   "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002680-M3",
   "w": 1024,
   "h": 743
  }
 },
 "2026-12-24": {
  "signals": {
   "sky": {
    "line": "Today, Thursday, December 24, 2026, the moon is just past full, and a minor solar storm is reaching the Earth.",
    "src": "NOAA Space Weather Prediction Center; moon phase calculated",
    "url": "https://www.swpc.noaa.gov/products/planetary-k-index"
   },
   "weather": {
    "line": "Today, Thursday, December 24, 2026, heavy rain and snow are crossing the eastern United States after more than 10,000 flights were delayed on Wednesday.",
    "src": "Associated Press, via News4JAX",
    "url": "https://www.news4jax.com/news/2026/12/24/christmas-eve-travelers-can-expect-heavy-rain-and-snow-across-the-eastern-us/"
   },
   "jobless": {
    "line": "Today, Thursday, December 24, 2026, new unemployment claims stand at 181,000 a week. They were last lower in May 1969.",
    "src": "Claims for the week ending December 19, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/ICSA"
   },
   "market": {
    "line": "Today, Thursday, December 24, 2026, the Dow starts the day at 50,106, after rising 325 points on Wednesday.",
    "src": "Dow Jones average, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "news": {
    "line": "Today, Thursday, December 24, 2026, the news is almost evenly split. In a sample of 7,950 stories from Wednesday, 51% leaned negative.",
    "src": "Tone of a sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "drought": {
    "line": "Today, Thursday, December 24, 2026, 32% of the lower 48 states is in drought, down from 38% at the start of the month.",
    "src": "U.S. Drought Monitor, map of December 22",
    "url": "https://droughtmonitor.unl.edu/"
   }
  },
  "sets": [
   [
    {
     "s": "sky",
     "id": "2017764602",
     "when": "December 1937",
     "cap": "Little girl on her way home after acting the part of Madonna in a pageant. San Juan, Puerto Rico.",
     "alt": "A girl in a long pale satin robe and veil stands in an unpaved street holding a doll; a car is parked behind her.",
     "where": "San Juan, Puerto Rico",
     "who": "Unidentified. The archive tells us her part in the play, not her name.",
     "story": "The pageant is over and she is walking home as the Madonna. She still has the veil on and still holds the doll that played the child, on her arm and facing us, as she must have been told to. Behind her there is a parked car and an ordinary street. It was December, and the sun was strong enough to give her a hard shadow.",
     "mood": "tenderness",
     "why": "something bright and slightly unreal, crossing an ordinary place.",
     "photographer": "Edwin Rosskam",
     "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-012541-E",
     "w": 1024,
     "h": 937
    },
    {
     "s": "weather",
     "id": "2017723781",
     "when": "July 1938",
     "cap": "Steelworker who also does part-time farming, Midland, Pennsylvania.",
     "alt": "A young man in a wide straw hat leans on a long wooden handle and looks up; a small boy frowns behind him.",
     "where": "Midland, Pennsylvania",
     "who": "Unidentified. The archive gives the man’s two jobs. It does not mention the boy.",
     "story": "He made steel for a living and farmed in the hours left over. He has stopped with both hands on the handle of a tool and is looking up at something outside the picture. The boy behind him is looking at the camera instead, and does not seem to trust it. Rothstein photographed several steel towns along this part of the Ohio River that July.",
     "mood": "watchfulness",
     "why": "the pause when you look up and try to decide how long you have.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002834-M2",
     "w": 736,
     "h": 1024
    },
    {
     "s": "jobless",
     "id": "2017845027",
     "when": "February 1943",
     "cap": "Chef in the cafeteria kitchens. Bethune-Cookman College, Daytona Beach, Florida.",
     "alt": "A smiling cook in a tall white hat and apron, lit by the sun, in front of a wall of metal panels.",
     "where": "Bethune-Cookman College, Daytona Beach, Florida",
     "who": "Unidentified. The archive gives only his job.",
     "story": "Parks stood a little below him and let the sun do the rest, so that the hat looks like a crown. He is smiling at someone to the side of the camera. This was the kitchen where students worked off their tuition, peeling potatoes and carrying trays, and their captions explain how it worked. His says only that he was the chef.",
     "mood": "contentment",
     "why": "a person entirely at home in his work.",
     "photographer": "Gordon Parks",
     "bio": "Gordon Parks (1912–2006), born in Fort Scott, Kansas, came to the FSA on a fellowship. He went on to more than two decades at Life and directed The Learning Tree and Shaft.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-016878-C",
     "w": 821,
     "h": 1024
    }
   ],
   [
    {
     "s": "market",
     "id": "2017717717",
     "when": "November 1938",
     "cap": "Schoolboys, Omaha, Nebraska.",
     "alt": "Two boys in sweaters lean together in a brick street, one squinting, the other with a hand on his hip and a sly smile.",
     "where": "Omaha, Nebraska",
     "who": "Unidentified. The archive calls them schoolboys.",
     "story": "One squints into the light. The other has his hand on his hip and a smile that suggests he knows something. They had stopped in the middle of a brick street to have this taken. Vachon was 24, in Omaha for the government, and most of what he brought back from there was poorer and colder than this.",
     "mood": "swagger",
     "why": "up again, and very pleased about it.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001301-M1",
     "w": 1024,
     "h": 731
    },
    {
     "s": "news",
     "id": "2017723773",
     "when": "July 1938",
     "cap": "Swimming pool built by children of town, Ambridge, Pennsylvania.",
     "alt": "Children swim and crowd along a homemade dam under a railroad bridge painted with the words Dead-End-Pool.",
     "where": "Ambridge, Pennsylvania",
     "who": "The children of Ambridge. Helen Sokolosky, then 11, later said she had helped fill a hundred sandbags for it.",
     "story": "The children of this steel town dammed a creek with sandbags to make their own pool, and the name went up in big letters across the bridge. The name is said to come from the 1937 film “Dead End.” Within weeks a test found the water “wholly unfit for bathing purposes,” and the borough drained it. More than 50 children went to the council to complain. A real pool opened in 1942.",
     "mood": "gallows humor",
     "why": "half bad news and half not, and someone has painted a joke across the top.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002832-M4",
     "w": 1024,
     "h": 724
    },
    {
     "s": "drought",
     "id": "2017724220",
     "when": "January 1939",
     "cap": "Evicted sharecroppers along Highway 60, New Madrid County, Missouri.",
     "alt": "A man in overalls and a cap faces the camera with his hand on a sewing machine; a woman in a flowered scarf looks across at him.",
     "where": "Beside U.S. Highway 60, New Madrid County, Missouri",
     "who": "Unidentified. The archive says only that they were evicted.",
     "story": "His hand is resting on a sewing machine, standing outdoors in a field in January. More than 1,500 evicted people, most of them Black and some white, set up camp along two Missouri highways that month so that the country would have to see them. State police broke up the camps within days. New housing for some of the families followed, finished in 1941.",
     "mood": "endurance",
     "why": "a slow disaster has eased a little. They are still standing in it.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002929-M3",
     "w": 817,
     "h": 1024
    }
   ]
  ],
  "thisday": {
   "id": "2017813708",
   "exact": true,
   "when": "December 24, 1941",
   "cap": "Greyhound bus terminal on the day before Christmas. Little girl waiting. Washington, D.C.",
   "alt": "A girl in a winter coat, scarf and knitted hood stands against a post between two buses, looking to the side; someone in a hat is half hidden behind her.",
   "where": "Greyhound bus terminal, Washington, D.C.",
   "who": "Unidentified. The archive calls her a little girl. It does not mention the person behind her.",
   "photographer": "John Vachon",
   "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-064191-D",
   "w": 794,
   "h": 1024
  },
  "rejected": {
   "id": "2017716367",
   "rejected": true,
   "when": "August 1936",
   "cap": "Untitled. Possibly related to “Vermont farmer and sheep near North Troy.”",
   "alt": "A man with a white mustache, straw hat and suspenders stands in a stony pasture holding a shallow tin; the punched hole hangs in the air above it.",
   "where": "Probably near North Troy, Vermont",
   "who": "Unidentified. The negative reached the Library with no caption. The date, place and photographer come from a related negative.",
   "photographer": "Carl Mydans",
   "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000783-M5",
   "w": 756,
   "h": 1024
  }
 },
 "2026-12-25": {
  "signals": {
   "weather": {
    "line": "Today, Friday, December 25, 2026, Buffalo is under a lake-effect snow warning, with 8 to 14 inches expected and winds up to 50 miles an hour.",
    "src": "National Weather Service, Buffalo, warning of 4:32 AM",
    "url": "https://www.weather.gov/buf/"
   },
   "market": {
    "line": "Today, Friday, December 25, 2026, the stock market is closed. The Dow stopped at 50,539 on Thursday, up 433 points.",
    "src": "Dow Jones average, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "sky": {
    "line": "Today, Friday, December 25, 2026, New York has 9 hours and 16 minutes of daylight, 14 seconds more than yesterday.",
    "src": "Calculated for New York City",
    "url": "https://aa.usno.navy.mil/data/RS_OneYear"
   },
   "crops": {
    "line": "Today, Friday, December 25, 2026, the last monthly corn price is $210 a metric ton, down from $237 in September.",
    "src": "World price for November, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/PMAIZMTUSDM"
   },
   "news": {
    "line": "Today, Friday, December 25, 2026, the news leans slightly dark. In a sample of 6,538 stories from Thursday, 53% were negative.",
    "src": "Tone of a sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "food": {
    "line": "Today, Friday, December 25, 2026, a pound of white bread costs about $1.88. It last cost more in May 2025.",
    "src": "US city average for November, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/APU0000702111"
   }
  },
  "sets": [
   [
    {
     "s": "weather",
     "id": "2017760364",
     "when": "April 1936",
     "cap": "Sand dunes on a farm in Cimarron County, Oklahoma.",
     "alt": "A smooth rippled dune covers a farmyard, with bare trees along its crest and a metal drum half sunk in the sand.",
     "where": "Cimarron County, Oklahoma",
     "who": "Nobody is in the picture. The archive does not name the farm.",
     "story": "This was a farm. The drum still stands where someone left it, and the wind has drawn even ripples around it, right up to the foot of the trees. In the same county, in the same month, he photographed a farmer and his two sons running for shelter through blowing dust, which became one of the best-known pictures of the Dust Bowl.",
     "mood": "hush",
     "why": "a place slowly covered over, until even the edges are soft.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-004099-E",
     "w": 1024,
     "h": 1015
    },
    {
     "s": "market",
     "id": "2017743540",
     "when": "April 1941",
     "cap": "Children, South Side of Chicago, Illinois.",
     "alt": "Three girls hang in midair over a turning jump rope on a wide sidewalk, beside a mailbox and a street of brick buildings.",
     "where": "South Side, Chicago, Illinois",
     "who": "Unidentified. The archive calls them only children.",
     "story": "All three are off the ground at once. A small child in overalls has one end of the rope, and two girls by the mailbox have turned to look at the photographer. Lee spent part of that April on the South Side with another FSA photographer, Edwin Rosskam. Their guide was Richard Wright, the author of “Native Son.”",
     "mood": "elation",
     "why": "up in the air, and nobody has to come down until tomorrow.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-012980-B-M3",
     "w": 1024,
     "h": 717
    },
    {
     "s": "sky",
     "id": "2017842488",
     "when": "January 1943",
     "cap": "Train crew going to work early in the morning. Clinton, Iowa.",
     "alt": "Three railroad men in work clothes walk toward the camera over icy ground in the dark, past a lit gasoline pump.",
     "where": "Clinton, Iowa",
     "who": "Unidentified. The archive calls them a train crew.",
     "story": "It is still night, and the ground is ice. The three men walk past a gasoline pump and straight into the photographer’s flash. One carries a bag, another a lantern, and a breath hangs in the air behind them. Delano was riding the railroads for the Office of War Information that winter. Another of his pictures shows a crew in this town at breakfast before taking a train to Chicago.",
     "mood": "resolve",
     "why": "the dark has only just begun to give way, and they are already up.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-014102-D",
     "w": 1024,
     "h": 788
    }
   ],
   [
    {
     "s": "crops",
     "id": "2017769836",
     "when": "March 1937",
     "cap": "Ex-tenant farmer on relief grant in the Imperial Valley, California.",
     "alt": "A lean man in a torn felt hat and worn jacket looks hard at the camera, between two other men in hats.",
     "where": "Imperial Valley, California",
     "who": "Unidentified. The archive says he had been a tenant farmer and was living on relief. It does not mention the men beside him.",
     "story": "His hat has come apart at the crown, and he does not look away. Lange wrote from the valley that February that a freeze had nearly wiped out the crop, and that people kept arriving to find no work. In June, Life cut the two other men out, ran his face across a full page and called him a “new pioneer.” The magazine did not credit Lange.",
     "mood": "defiance",
     "why": "marked down, and not about to agree with it.",
     "photographer": "Dorothea Lange",
     "bio": "Dorothea Lange (1895–1965) ran a San Francisco portrait studio before turning to the streets in the Depression. She had made “Migrant Mother” the year before this.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF347-016336-C",
     "w": 1024,
     "h": 804
    },
    {
     "s": "news",
     "id": "2017868506",
     "when": "Summer 1937",
     "cap": "On board S.S. Athenia. Passengers’ deck chairs.",
     "alt": "Rows of empty wooden deck chairs on a wet ship’s deck in low sun; a strip of another frame shows above.",
     "where": "On board the S.S. Athenia",
     "who": "Nobody is in the picture.",
     "story": "The deck is wet, the sun is out and the chairs are empty. The strip along the top belongs to another picture on the same film. Two years later, on September 3, 1939, a German submarine torpedoed the Athenia hours after Britain declared war. She was the first British ship Germany sank in that war. Of the 1,418 people aboard, 117 died.",
     "mood": "unease",
     "why": "an ordinary view that will not stay ordinary.",
     "photographer": "Paul Vanderbilt",
     "bio": "Paul Vanderbilt (1905–1992) was a librarian. In the 1940s he put more than 200,000 of the project’s photographs in order, and then became the first head of prints and photographs at the Library of Congress.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-056186-E",
     "w": 1024,
     "h": 969
    },
    {
     "s": "food",
     "id": "2017755106",
     "when": "Probably October 1939",
     "cap": "Pawn shop, Beale Street, Memphis, Tennessee.",
     "alt": "Two men in flat caps, seen from behind, study rows of small goods in the window of a loan office.",
     "where": "174 Beale Street, Memphis, Tennessee",
     "who": "The two men are unidentified. The painted window calls the shop Lippman’s Loan Office and its proprietor Lerner.",
     "story": "They stand shoulder to shoulder with their hands in their pockets and study the window. A pawn shop lends money on what people own, and sells what they cannot come back for. Beale Street was the center of Black Memphis, and Wolcott photographed its pawn shops, its movie house and its billiard hall. Near a bridge in the same city, before dawn, she photographed day laborers being hired to pick cotton, for fifty cents to a dollar a day.",
     "mood": "calculation",
     "why": "the long look before deciding what you can do without.",
     "photographer": "Marion Post Wolcott",
     "bio": "Marion Post Wolcott (1910–1990) was a teacher, then a newspaper photographer in Philadelphia who was kept on “ladies’ stories.” She left the FSA in 1942, soon after she married.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-030639-M2",
     "w": 1024,
     "h": 703
    }
   ]
  ],
  "thisday": {
   "id": "2017800044",
   "exact": true,
   "when": "December 25, 1938",
   "cap": "Christmas Day at the docks, Charleston, South Carolina. These are fishermen.",
   "alt": "Two fishermen sit on a wooden dock on either side of a post, in front of a large pale sail.",
   "where": "The docks, Charleston, South Carolina",
   "who": "Unidentified. The archive calls them fishermen.",
   "photographer": "Marion Post Wolcott",
   "bio": "Marion Post Wolcott (1910–1990) was a teacher, then a newspaper photographer in Philadelphia who was kept on “ladies’ stories.” She left the FSA in 1942, soon after she married.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-050820-E",
   "w": 996,
   "h": 1024
  }
 },
 "2026-12-26": {
  "signals": {
   "news": {
    "line": "Today, Saturday, December 26, 2026, the news is quieter. Our sample holds 4,224 stories from Christmas Day, against 7,950 from Wednesday.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "uncertainty": {
    "line": "Today, Saturday, December 26, 2026, the index of economic policy uncertainty stands at 400, four times its long-run average.",
    "src": "Reading for December 24, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/USEPUINDXD"
   },
   "gas": {
    "line": "Today, Saturday, December 26, 2026, a gallon of regular gasoline costs $3.32 on average, almost a dollar less than in mid-October.",
    "src": "Weekly average of December 21, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/GASREGW"
   },
   "food": {
    "line": "Today, Saturday, December 26, 2026, a dozen eggs costs $2.30 on average, two cents less than the month before.",
    "src": "US city average for November, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/APU0000708111"
   },
   "weather": {
    "line": "Today, Saturday, December 26, 2026, nearly 49,000 customers in Maine are still without power after the Christmas storm.",
    "src": "PowerOutage.us, via The Watchers, 4 AM",
    "url": "https://watchers.news/2026/12/26/new-storm-threatens-maine-as-crews-work-to-restore-power-after-christmas-flooding/"
   },
   "sky": {
    "line": "Today, Saturday, December 26, 2026, the solar storm has passed. The index of magnetic activity reads 1.3 so far, down from 5.7 on Thursday.",
    "src": "Planetary K index, NOAA Space Weather Prediction Center",
    "url": "https://www.swpc.noaa.gov/products/planetary-k-index"
   }
  },
  "sets": [
   [
    {
     "s": "news",
     "id": "2017748462",
     "when": "November 1940",
     "cap": "People in bus on rainy day in Norwich, Connecticut.",
     "alt": "Dark shapes of passengers in hats behind the fogged windows of a bus with Connecticut painted along its side.",
     "where": "Norwich, Connecticut",
     "who": "Unidentified. The archive says only that they are people in a bus.",
     "story": "The windows have fogged over and turned the passengers into hats and shoulders. Someone on the right seems to be leaning across to talk, and we cannot tell what is being said. Delano photographed the rain in Norwich all over town: the umbrellas, the wet sidewalks, a woman waiting for a bus.",
     "mood": "seclusion",
     "why": "people talking behind glass, with the sound turned down.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020706-M3",
     "w": 1024,
     "h": 720
    },
    {
     "s": "uncertainty",
     "id": "2017717704",
     "when": "November 1938",
     "cap": "Going to back door to ask for handout, Omaha, Nebraska.",
     "alt": "A man in a hat walks away up a wide driveway beside a large stone house, toward a small back entrance.",
     "where": "Omaha, Nebraska",
     "who": "Unidentified. The archive tells us what he was about to ask for, not his name.",
     "story": "The house is stone, the driveway is wide, and he is going around the back. We do not learn who opened the door. The first caption used a harsher word for him, and the agency took it out. Vachon was 24 and said later that he spent a cold week in Omaha and walked a hundred miles.",
     "mood": "apprehension",
     "why": "the last few steps before you find out.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001298-M1",
     "w": 1024,
     "h": 755
    },
    {
     "s": "gas",
     "id": "2017754177",
     "when": "Probably March 1939",
     "cap": "June in January, Miami Beach, Florida.",
     "alt": "Two sunbathers lie on the sand with newspapers over their heads, among shoes, towels and scattered pages.",
     "where": "Miami Beach, Florida",
     "who": "Unidentified. The archive does not mention the people, and their faces are covered.",
     "story": "Two people have put the newspaper to its best use. One page has a boxing notice on it, another a comic strip. Their shoes are off and nobody is reading. Wolcott photographed the winter visitors of Miami Beach in the same season that she photographed fruit pickers elsewhere in Florida, and the two sets of pictures sit in one archive.",
     "mood": "ease",
     "why": "a small weight gone, and nothing to do about it but lie down.",
     "photographer": "Marion Post Wolcott",
     "bio": "Marion Post Wolcott (1910–1990) was a teacher, then a newspaper photographer in Philadelphia who was kept on “ladies’ stories.” She left the FSA in 1942, soon after she married.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-030438-M4",
     "w": 1024,
     "h": 731
    }
   ],
   [
    {
     "s": "food",
     "id": "2017763190",
     "when": "August 1936",
     "cap": "Migrant cotton pickers at lunchtime. Near Radstown, Texas.",
     "alt": "Three women sit on a porch step with metal lunch pails and a cotton sack; five children and teenagers stand and sit around the doorway behind them.",
     "where": "South Texas. The archive writes “Radstown,” probably Robstown",
     "who": "Unidentified. The archive calls them migrant cotton pickers.",
     "story": "Three women have stopped to eat, with tin pails on the stone in front of them and a long white cotton sack folded over one knee. Most of the young people behind them are watching something we cannot see. Lange spent that August among the cotton fields of South Texas, where she also photographed the weighing of the sacks and the shacks the pickers slept in.",
     "mood": "steadiness",
     "why": "little has changed, and they have sat down together anyway.",
     "photographer": "Dorothea Lange",
     "bio": "Dorothea Lange (1895–1965) ran a San Francisco portrait studio before turning to the streets in the Depression. She made this in the same year as “Migrant Mother.”",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-009819-E",
     "w": 968,
     "h": 1024
    },
    {
     "s": "weather",
     "id": "2017721497",
     "when": "October 1935",
     "cap": "Drying apples, one of the few sources of income for the mountain folk, Shenandoah National Park, Virginia.",
     "alt": "A man in a dark suit and hat crouches on a shingled roof, working among sliced apples laid out to dry, beside a metal tub.",
     "where": "Shenandoah National Park, Virginia",
     "who": "Unidentified. The archive calls the people here “mountain folk.”",
     "story": "He is working his way up the roof on his hands and feet, bent over hundreds of slices of apple, with a metal tub behind him. The shingles hold them up to the sun and the wind. The land around him was becoming a national park. At least 500 families were moved off these mountains in the 1930s to make it.",
     "mood": "patience",
     "why": "a slow job on a roof, done by hand until it is finished.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002189-M1",
     "w": 1024,
     "h": 746
    },
    {
     "s": "sky",
     "id": "2017748368",
     "when": "November 1940",
     "cap": "A giant seaplane under construction at the Vought-Sikorsky Aircraft Corporation, Stratford, Connecticut.",
     "alt": "The dark unfinished hull of a seaplane rises in front of a factory’s wall of windows, with a wing and work platforms behind.",
     "where": "Vought-Sikorsky Aircraft Corporation, Stratford, Connecticut",
     "who": "No one is named. A worker stands half hidden on the platform to the right.",
     "story": "From the front it looks more like a creature than a machine. It has not touched water yet. The archive does not say which seaplane it is. On the same visit Delano photographed Navy planes on the assembly floor. The United States was still at peace, for another 13 months.",
     "mood": "awe",
     "why": "something enormous, and for now completely still.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020686-M3",
     "w": 1024,
     "h": 709
    }
   ]
  ],
  "thisday": {
   "id": "2017723072",
   "exact": false,
   "when": "December 1937",
   "cap": "Bootblack, corner Fourteenth Street and Eighth Avenue, New York, New York.",
   "alt": "A shoeshine man in a cap sits with folded arms behind his box, under a savings bank’s sign quoting Disraeli on being ready for opportunity.",
   "where": "The New York Savings Bank, Fourteenth Street and Eighth Avenue, New York",
   "who": "Unidentified. The archive gives only his trade.",
   "photographer": "Arthur Rothstein",
   "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002679-M4",
   "w": 738,
   "h": 1024
  }
 },
 "2026-12-27": {
  "signals": {
   "weather": {
    "line": "Today, Sunday, December 27, 2026, a nor’easter is moving up the East Coast, with up to four inches of rain forecast for parts of coastal New England.",
    "src": "National Weather Service forecasts, via The Watchers",
    "url": "https://watchers.news/2026/12/27/major-noreaster-forecast-to-bring-heavy-rain-from-washington-to-boston-and-heavy-snow-inland-u-s/"
   },
   "food": {
    "line": "Today, Sunday, December 27, 2026, a gallon of milk averaged $4.19 at last count, in November, nine cents more than in October.",
    "src": "US city average for November, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/APU0000709112"
   },
   "drought": {
    "line": "Today, Sunday, December 27, 2026, 32% of the lower 48 states is in drought, against 41% a year ago.",
    "src": "Map of December 22, US Drought Monitor",
    "url": "https://droughtmonitor.unl.edu/"
   },
   "news": {
    "line": "Today, Sunday, December 27, 2026, the news still leans slightly dark. In a sample of 3,882 stories from Saturday, 53% were negative.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "sky": {
    "line": "Today, Sunday, December 27, 2026, New York has 9 hours and 17 minutes of daylight, 22 seconds more than yesterday.",
    "src": "Calculated for New York City",
    "url": "https://aa.usno.navy.mil/data/RS_OneYear"
   },
   "market": {
    "line": "Today, Sunday, December 27, 2026, the stock market is closed until Monday. The Dow gained 965 points last week and stopped at 50,539.",
    "src": "Closes of December 18 and 24, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   }
  },
  "sets": [
   [
    {
     "s": "weather",
     "id": "2017763182",
     "when": "August 1936",
     "cap": "Cotton picking in south Texas.",
     "alt": "A metal hook with a knotted rope hangs in the foreground; behind it two people bend low in a cotton field under a blank sky.",
     "where": "South Texas",
     "who": "Unidentified. The archive does not mention the two pickers, whose faces are turned to the plants.",
     "story": "The hook and rope hang so close to the camera that they cut the picture in two. The hook looks like the end of a cotton scale. Lange photographed sacks being weighed in these fields the same month. Nothing is on it yet. Behind it two pickers go on working, bent under their sacks, and the sky takes up half the frame.",
     "mood": "suspense",
     "why": "an empty hook, and everyone behind it still at work.",
     "photographer": "Dorothea Lange",
     "bio": "Dorothea Lange (1895–1965) ran a San Francisco portrait studio before turning to the streets in the Depression. She made this in the same year as “Migrant Mother.”",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-009798-E",
     "w": 963,
     "h": 1024
    },
    {
     "s": "food",
     "id": "2017716354",
     "when": "September 1936",
     "cap": "Horse judging at the fair, Albany, Vermont.",
     "alt": "A man in a hat and jacket opens a horse’s mouth with both hands while a man with a cigarette leans in to look.",
     "where": "The fair in Albany, Vermont",
     "who": "Unidentified. The archive does not name the judge, the man with the cigarette or the horse.",
     "story": "A horse’s teeth give away its age, and the man with his hands in its mouth seems to like what he finds. The man behind him wants to see too. The horse has its head up and one eye on the pair of them. At the same fair Mydans photographed two women trading confidences on the grass and old men sitting out the afternoon on some steps.",
     "mood": "scrutiny",
     "why": "a long, close look before anyone agrees on what a thing is worth.",
     "photographer": "Carl Mydans",
     "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000781-M2",
     "w": 1024,
     "h": 774
    },
    {
     "s": "drought",
     "id": "2017845019",
     "when": "February 1943",
     "cap": "Students leaving the school laundry with clean shirts and linen. Bethune-Cookman College, Daytona Beach, Florida.",
     "alt": "A smiling young man steps out of a brick doorway with a tall stack of folded laundry; behind him women iron in a bright room.",
     "where": "Bethune-Cookman College, Daytona Beach, Florida",
     "who": "Unidentified. The archive calls them students and gives no names.",
     "story": "He comes out into the light with his arms full, and his smile is wider than laundry usually earns. Behind him the work goes on at the ironing boards. Another caption from this visit explains that students worked in the laundry to pay their tuition, so the shirts he carries may have been somebody’s school fees.",
     "mood": "relief",
     "why": "walking out of a door with the job done.",
     "photographer": "Gordon Parks",
     "bio": "Gordon Parks (1912–2006), born in Fort Scott, Kansas, came to the FSA on a fellowship. He went on to more than two decades at Life and directed The Learning Tree and Shaft.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-016870-C",
     "w": 820,
     "h": 1024
    }
   ],
   [
    {
     "s": "news",
     "id": "2017764615",
     "when": "December 1937",
     "cap": "The jury during the trial of Nationalists. Note three empty chairs. Ponce, Puerto Rico.",
     "alt": "Men in pale suits sit in two rows of a jury box beside three empty chairs, under framed portraits and an American flag.",
     "where": "A courtroom in Ponce, Puerto Rico",
     "who": "Unidentified. The archive calls them only the jury.",
     "story": "In March 1937 police in Ponce had opened fire on a march by the Nationalist Party, and 19 people died. That December Rosskam photographed a trial of Nationalists in the city: the judge, the audience, and this jury. The caption asks us to notice the three empty chairs and does not say why they are empty. Another records that everyone who entered the court was searched for arms.",
     "mood": "reserve",
     "why": "people hearing bad news and giving nothing away.",
     "photographer": "Edwin Rosskam",
     "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-012569-E",
     "w": 1024,
     "h": 875
    },
    {
     "s": "sky",
     "id": "2017763183",
     "when": "August 1936",
     "cap": "Tally. Cotton field in South Texas.",
     "alt": "A man in a hat crouches with a folded cloth over his shoulder, writing in a tiny notebook on his torn knee; another man stands beside him, cut off at the chest.",
     "where": "South Texas",
     "who": "Unidentified. The archive names neither the man writing nor the man standing over him.",
     "story": "He has made a desk of his knee, where the cloth has worn through. The notebook is smaller than his hand. Lange lets the hat hide his face and cuts the other man off at the chest, so that what is left is the pencil and the page. The caption gives it one word: “Tally.”",
     "mood": "concentration",
     "why": "small amounts, written down one at a time.",
     "photographer": "Dorothea Lange",
     "bio": "Dorothea Lange (1895–1965) ran a San Francisco portrait studio before turning to the streets in the Depression. She made this in the same year as “Migrant Mother.”",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-009805-E",
     "w": 990,
     "h": 1024
    },
    {
     "s": "market",
     "id": "2017723126",
     "when": "September 1937",
     "cap": "Barbershop, Québec, Canada.",
     "alt": "A closed dark door at the top of a few steps, between two striped barber poles, under a sign that reads Barbier, Lt. Drolet, Barber.",
     "where": "Québec, Canada",
     "who": "No one is in the picture. The sign over the door gives a name, Lt. Drolet.",
     "story": "The door is shut and nobody is on the steps. The sign says barber twice, once in French and once in English, with the owner’s name in larger letters between them. Rothstein was 22 and a long way from the farms he usually photographed. He walked around Québec that September taking pictures of shopfronts, street corners and alleys.",
     "mood": "composure",
     "why": "a neat front, closed for now, and in no hurry.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002690-M2",
     "w": 726,
     "h": 1024
    }
   ]
  ],
  "thisday": {
   "id": "2017781858",
   "exact": false,
   "when": "December 1938",
   "cap": "Supervised sleep in nursery school. Lakeview Project, Arkansas.",
   "alt": "Small children asleep in a row of cots under quilts and striped blankets, against a wall of pine boards.",
   "where": "The nursery school of the Lakeview Project, Arkansas",
   "who": "Unidentified. The archive does not name the children.",
   "photographer": "Russell Lee",
   "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-031851-D",
   "w": 786,
   "h": 1024
  }
 },
 "2026-12-28": {
  "signals": {
   "news": {
    "line": "Today, Monday, December 28, 2026, the news has turned darker. In a sample of 3,976 stories from Sunday, 59% were negative, the most in the twelve days we have counted.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "weather": {
    "line": "Today, Monday, December 28, 2026, more than 300,000 customers from North Carolina to Maine are without power as a nor’easter hits the East Coast.",
    "src": "The Weather Channel, 6:20 AM",
    "url": "https://weather.com/2026/12/28/sports-recreation/ski/noreaster-bomb-cyclone-winds-flooding-northeast"
   },
   "fear": {
    "line": "Today, Monday, December 28, 2026, Wall Street’s fear index stands at 15.7 at its last reading. In mid-December it was above 25.",
    "src": "VIX closes of December 23 and 15, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/VIXCLS"
   },
   "sky": {
    "line": "Today, Monday, December 28, 2026, the moon is 72% lit and shrinking. The new moon comes on January 7.",
    "src": "Moon phases, US Naval Observatory",
    "url": "https://aa.usno.navy.mil/data/MoonPhases"
   },
   "market": {
    "line": "Today, Monday, December 28, 2026, the stock market opens again after three days closed. The Dow starts at 50,539.",
    "src": "Close of December 24, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "crops": {
    "line": "Today, Monday, December 28, 2026, the last monthly wheat price is $196 a metric ton, $21 less than the month before.",
    "src": "World price for November, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/PWHEAMTUSDM"
   }
  },
  "sets": [
   [
    {
     "s": "news",
     "id": "2017724282",
     "when": "January 1939",
     "cap": "Wife of evicted sharecropper, New Madrid County, Missouri.",
     "alt": "A woman in a felt hat and a heavy coat with a torn fur collar looks into the camera, holding a worn box under her arm; people stand behind her.",
     "where": "New Madrid County, Missouri",
     "who": "Unidentified. The archive calls her only the wife of an evicted sharecropper.",
     "story": "The fur on her collar is coming away and one side of her coat is patched, but the hat is set just so. She holds a worn box against her side with both hands closed in front of it, and we are not told what is in it. More than 1,500 evicted people camped along two Missouri highways that month so that the country would have to see them. She looks straight at the man with the camera.",
     "mood": "gravity",
     "why": "a face that has heard worse and does not look away.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002943-M1",
     "w": 739,
     "h": 1024
    },
    {
     "s": "weather",
     "id": "2017846608",
     "when": "February 1943",
     "cap": "Evening at home on George Mutz’s ranch. Moreno Valley, Colfax County, New Mexico.",
     "alt": "In a dim papered room a person in a rocking chair is hidden behind a magazine, boots up on a bench, while a small child stands beside an older one near the window.",
     "where": "George Mutz’s ranch, Moreno Valley, New Mexico",
     "who": "Not named. The caption gives only the owner of the ranch, George Mutz. Other captions call him a second-generation cattleman and mention a daughter.",
     "story": "All we get of the person in the rocking chair is the soles of two boots and a magazine with a woman’s face on the cover. A lamp stands on the desk, books line it, and the window behind the children is black. The long shadow and the wire across the floor suggest that Collier brought his own light. By day he had followed the same family saddling horses and feeding cattle.",
     "mood": "shelter",
     "why": "a dark window, and everyone on the right side of it.",
     "photographer": "John Collier Jr.",
     "bio": "John Collier Jr. (1913–1992) was left with hearing loss by a car accident at the age of eight. He grew up partly in Taos, New Mexico, and later wrote one of the first textbooks on using photography in anthropology.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-018653-C",
     "w": 1024,
     "h": 817
    },
    {
     "s": "fear",
     "id": "2017743978",
     "when": "July 1941",
     "cap": "Picnic on the Fourth of July, Vale, Oregon.",
     "alt": "A child with braided hair lies on a plaid blanket on the grass, head on a cushion, holding up a page of comic strips.",
     "where": "The picnic grounds in Vale, Oregon",
     "who": "Unidentified. The archive describes the picnic, not the child.",
     "story": "The parade is over and the comics are open. The child has found a cushion and the edge of the blanket, and has left the picnic without going anywhere. Lee stayed all day in Vale: the floats, the crowd, the water fountain, a baby asleep. It was the last Fourth of July before the United States entered the war.",
     "mood": "absorption",
     "why": "too deep in the page to worry about anything.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-013088-M4",
     "w": 1024,
     "h": 719
    }
   ],
   [
    {
     "s": "sky",
     "id": "2017848675",
     "when": "April 1943",
     "cap": "Little boy riding on a streetcar. Washington, D.C.",
     "alt": "A small boy in a cap looks back over a streetcar seat, stripes of sun and shadow on his face, beside a row of barred windows.",
     "where": "A streetcar in Washington, D.C.",
     "who": "Unidentified. The archive calls him a little boy.",
     "story": "He has turned away from the window to look at Bubley, holding on to the bar with one hand. The sun comes through and lays lines across his forehead. The man in the hat behind him has no idea that a picture is being made. Bubley was 22 and photographed the city’s public places that spring: streetcars, bars, the bus terminal, the cherry blossoms.",
     "mood": "pensiveness",
     "why": "a face half in the light, and thinking it over.",
     "photographer": "Esther Bubley",
     "bio": "Esther Bubley (1921–1998), born in Phillips, Wisconsin, was hired as a darkroom assistant in 1942 and began photographing wartime Washington. She later worked for Life, UNICEF and the Ladies’ Home Journal.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-021027-E",
     "w": 979,
     "h": 1024
    },
    {
     "s": "market",
     "id": "2017752255",
     "when": "September 1938",
     "cap": "Children at Greenbelt, Maryland.",
     "alt": "Children ride two crossed seesaws under a wide clear sky, some high in the air and some near the ground.",
     "where": "A playground in Greenbelt, Maryland",
     "who": "Unidentified. The archive calls them children.",
     "story": "Two seesaws share one frame, so there is always somebody up and somebody coming down. Wolcott crouched low and gave most of the picture to the sky. Greenbelt was a new town, planned and built by the federal government, and its first families had moved in only the year before. She photographed its school, its clinic and its footpaths on the same visit.",
     "mood": "buoyancy",
     "why": "up again, for now, with the ground still in sight.",
     "photographer": "Marion Post Wolcott",
     "bio": "Marion Post Wolcott (1910–1990) was a teacher, then a newspaper photographer in Philadelphia who was kept on “ladies’ stories.” She left the FSA in 1942, soon after she married.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-030031-M1",
     "w": 1024,
     "h": 713
    },
    {
     "s": "crops",
     "id": "2017868561",
     "when": "Spring 1936",
     "cap": "File of oil drums near Grays Ferry Road. Philadelphia, Pennsylvania.",
     "alt": "Rows of scuffed metal drums lie stacked on their sides, filling the frame.",
     "where": "Near Grays Ferry Road, Philadelphia, Pennsylvania",
     "who": "No one is in the picture.",
     "story": "Dents, drips and flaking paint are all that tell one drum from the next. The record does not say whose they were, or whether they were full. Vanderbilt made several frames of the pile, and in this one there is almost nothing else in view. He was a librarian, and later he would put this whole archive in order.",
     "mood": "indifference",
     "why": "so much of one thing that no single piece seems to matter.",
     "photographer": "Paul Vanderbilt",
     "bio": "Paul Vanderbilt (1905–1992) was a librarian. In the 1940s he put more than 200,000 of the project’s photographs in order, and then became the first head of prints and photographs at the Library of Congress.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-056241-E",
     "w": 1024,
     "h": 995
    }
   ]
  ],
  "thisday": {
   "id": "2017864257",
   "exact": false,
   "when": "December 1943",
   "cap": "Joey Massman, infant son of a petty officer who is studying in Washington, sleeping in a bureau drawer. Washington, D.C.",
   "alt": "A baby in a white gown lies in an open wooden drawer with one arm raised, under a chair that holds an alarm clock and a small bottle.",
   "where": "Washington, D.C.",
   "who": "Joey Massman. Other captions name his parents, Hugh and Lynn Massman.",
   "photographer": "Esther Bubley",
   "bio": "Esther Bubley (1921–1998), born in Phillips, Wisconsin, was hired as a darkroom assistant in 1942 and began photographing wartime Washington. She later worked for Life, UNICEF and the Ladies’ Home Journal.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-040617-D",
   "w": 1024,
   "h": 788
  },
  "rejected": {
   "id": "2017735644",
   "rejected": true,
   "when": "August 1937",
   "cap": "Untitled. Possibly related to “Corner of general store, Ericsburg, Minnesota.”",
   "alt": "Two girls stand with their hands behind their backs at a shop counter, between a large scale and shelves of cans; the punched hole falls between their heads.",
   "where": "Probably a general store in Ericsburg, Minnesota",
   "who": "Unidentified. The negative reached the Library with no caption. The date, place and photographer come from a related negative.",
   "photographer": "Russell Lee",
   "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011252-M4",
   "w": 1024,
   "h": 728
  }
 },
 "2026-12-29": {
  "signals": {
   "fear": {
    "line": "Today, Tuesday, December 29, 2026, Wall Street’s fear index stands at 14.8 at its last reading, its lowest close since September.",
    "src": "VIX close of December 24, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/VIXCLS"
   },
   "weather": {
    "line": "Today, Tuesday, December 29, 2026, the East Coast is digging out of a nor’easter. More than 750,000 customers were without power on Monday.",
    "src": "PowerOutage.us, via The Hawk",
    "url": "https://www.thehawk.in/news/world/america/us-storm-leaves-750000-without-power"
   },
   "uncertainty": {
    "line": "Today, Tuesday, December 29, 2026, the index of economic policy uncertainty has jumped to 559, from 328 the day before.",
    "src": "Readings for December 27 and 26, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/USEPUINDXD"
   },
   "news": {
    "line": "Today, Tuesday, December 29, 2026, the news is still dark. In a sample of 6,203 stories from Monday, 60% were negative.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "market": {
    "line": "Today, Tuesday, December 29, 2026, the Dow starts the day at 50,482, after slipping 57 points on Monday.",
    "src": "Close of December 28, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "sky": {
    "line": "Today, Tuesday, December 29, 2026, the Earth’s magnetic field is restless. The index of activity has reached 4, and a solar storm begins at 5.",
    "src": "Planetary K index, NOAA Space Weather Prediction Center",
    "url": "https://www.swpc.noaa.gov/products/planetary-k-index"
   }
  },
  "sets": [
   [
    {
     "s": "fear",
     "id": "2017788735",
     "when": "April 1941",
     "cap": "Swinging his girl on roller skates. Savoy Ballroom, Chicago, Illinois.",
     "alt": "A man on roller skates swings a laughing woman off her feet while a crowd of skaters stands watching along the wall.",
     "where": "The Savoy Ballroom, Chicago, Illinois",
     "who": "Unidentified. The archive calls them a man and “his girl.”",
     "story": "Her skates have left the floor and blurred, and he has both arms locked around her waist. Behind them the regulars have cleared a space. One raises a hand and several are grinning at the camera. Lee worked in Black neighborhoods of Chicago that April, and he also photographed the instructors, a couple talking by the rink and the bar down on 47th Street.",
     "mood": "exhilaration",
     "why": "swung off the floor, and not worried about landing.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-038538-D",
     "w": 1024,
     "h": 796
    },
    {
     "s": "weather",
     "id": "2017729090",
     "when": "Summer 1937",
     "cap": "Aboard a trap fishing boat. Fishermen in the dory which is towed out behind the motor driven boat disengage net supports in preparation for pulling the net into the boat. Provincetown, Massachusetts.",
     "alt": "A lone figure in oilskins stands in a dory inside a ring of nets and poles, hauling on a line; the low shore is far behind.",
     "where": "The water off Provincetown, Massachusetts",
     "who": "Unidentified. The archive speaks of fishermen in the dory; we can see one.",
     "story": "The horizon tips, because Rosskam was standing on a boat too. The dory is inside the trap, a huge net hung from poles, and it has to be loosened by hand before the catch can come up. Another caption in the series explains the money: the men worked on shares, and the company took half.",
     "mood": "isolation",
     "why": "a small figure on a lot of water, working a line.",
     "photographer": "Edwin Rosskam",
     "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-005065-M2",
     "w": 1024,
     "h": 727
    },
    {
     "s": "uncertainty",
     "id": "2017760756",
     "when": "July 1936",
     "cap": "Sign on highway near Madras, Oregon.",
     "alt": "A roadside sign on rough wooden posts in empty rangeland reads Ethiopia 11,000 miles, Joe’s Service two miles.",
     "where": "A highway near Madras, Oregon",
     "who": "No one is in the picture. The only name is Joe’s, on the sign.",
     "story": "Ethiopia had been in the headlines for months. Italy invaded it in October 1935 and took the capital in May 1936, two months before this picture. Somebody near Madras worked out the distance, or made it up, and added the way to Joe’s. Rothstein was in Oregon to photograph sheep, sawmills and government work camps. He stopped for this.",
     "mood": "bewilderment",
     "why": "a sign that tells you exactly how far you are from everything.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-004771-E",
     "w": 1024,
     "h": 894
    }
   ],
   [
    {
     "s": "news",
     "id": "2017744809",
     "when": "March 1942",
     "cap": "Cattleman at the Imperial County Fair. El Centro (vicinity), California.",
     "alt": "A man with a deeply lined face, in a pale cowboy hat and worn leather jacket, looks sideways past the camera with his arms folded on a rail.",
     "where": "The Imperial County Fair, near El Centro, California",
     "who": "Unidentified. The archive calls him a cattleman.",
     "story": "His eyes have gone to something on our right and he does not seem impressed by it. The creases in his face and the creases in his jacket could have been made by the same weather. Behind him the grandstand is out of focus. Lee took more than one frame of him, and the look barely changes between them.",
     "mood": "skepticism",
     "why": "someone who has listened to all of it before.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-013272-M1",
     "w": 712,
     "h": 1024
    },
    {
     "s": "market",
     "id": "2017848518",
     "when": "March 1943",
     "cap": "Rounding a curve along the Atchison, Topeka, and Santa Fe Railroad between Clovis and Vaughn, New Mexico. Yeso, New Mexico.",
     "alt": "Seen through a window over the roofs of tank cars, a long freight train bends across an empty plain toward a distant plume of smoke.",
     "where": "Yeso, New Mexico",
     "who": "No one is in view. In other captions from the trip Delano names men of the crew, among them fireman C. P. Fryer and head brakeman Thomas H. Knight.",
     "story": "The smoke on the horizon belongs to the front of the same train. Delano is riding far back, looking out along the roofs, and the curve is so long that the engine is almost out of sight. He photographed this stretch of the Santa Fe stop by stop: Melrose, Tolar, Fort Sumner, Ricardo, Yeso.",
     "mood": "drift",
     "why": "a slow bend, with the engine too far away to see.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-020659-E",
     "w": 987,
     "h": 1024
    },
    {
     "s": "sky",
     "id": "2017761455",
     "when": "April 1936",
     "cap": "Housing under Wisconsin Avenue viaduct. Milwaukee, Wisconsin.",
     "alt": "The huge concrete arch of a viaduct stretches over shingled roofs, bare trees and a line of washing.",
     "where": "Under the Wisconsin Avenue viaduct, Milwaukee, Wisconsin",
     "who": "No one is in the picture. The washing on the line says that somebody is home.",
     "story": "The arch is so wide that a whole neighborhood fits under it, with chimneys, trees and laundry. A second bridge crosses behind the first. Mydans photographed Milwaukee’s housing that April street by street, and his captions read like a list of addresses. From up here the people who lived with the traffic overhead are only roofs.",
     "mood": "smallness",
     "why": "something enormous overhead, and the washing out as usual.",
     "photographer": "Carl Mydans",
     "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-006029-D",
     "w": 1024,
     "h": 763
    }
   ]
  ],
  "thisday": {
   "id": "2017877001",
   "exact": true,
   "when": "December 29, 1890, the theatre opened, according to the note on the print",
   "cap": "Harrigan’s Theatre, 67 West 35th Street, New York. Theatre opened Dec 29, 1890 – “Reilly and the 400.”",
   "alt": "An ornate theatre front with HARRIGAN’S THEATRE carved over three arched windows, a painted sign for Reilly and the 400 on its side wall, and handwriting along the bottom edge.",
   "where": "67 West 35th Street, New York. The note on the print says 63, and the Library corrects it.",
   "who": "No one is named. The theatre was built for the playwright Edward Harrigan and opened with his own play. Some histories give December 22 as the opening day.",
   "photographer": "an unidentified photographer",
   "bio": "Not recorded. This is a copy of an older print, made by the Office of War Information between 1940 and 1943. The theatre was renamed the Garrick in 1895.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW331-054959-ZC",
   "w": 822,
   "h": 1024
  }
 },
 "2026-12-30": {
  "signals": {
   "weather": {
    "line": "Today, Wednesday, December 30, 2026, a storm is moving into California, and parts of the Sierra Nevada could get 6 to 12 feet of snow.",
    "src": "National Weather Service, via the Associated Press",
    "url": "https://www.clickorlando.com/news/2026/12/30/massive-storm-moves-into-california-with-blizzard-conditions-and-heavy-rain-likely/"
   },
   "market": {
    "line": "Today, Wednesday, December 30, 2026, the Dow starts the day at 50,456, after slipping 26 points on Tuesday.",
    "src": "Close of December 29, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "uncertainty": {
    "line": "Today, Wednesday, December 30, 2026, the index of economic policy uncertainty has risen to 780, from 508 the day before.",
    "src": "Readings for December 28 and 27, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/USEPUINDXD"
   },
   "gas": {
    "line": "Today, Wednesday, December 30, 2026, gasoline has almost stopped falling. A gallon of regular costs $3.32 on average, less than a cent below last week.",
    "src": "Weekly average of December 28, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/GASREGW"
   },
   "sky": {
    "line": "Today, Wednesday, December 30, 2026, the moon is half lit, on its way from full to new.",
    "src": "Moon phases, US Naval Observatory",
    "url": "https://aa.usno.navy.mil/data/MoonPhases"
   },
   "news": {
    "line": "Today, Wednesday, December 30, 2026, the news is a little less dark. In a sample of 6,849 stories from Tuesday, 56% were negative, against 60% on Monday.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   }
  },
  "sets": [
   [
    {
     "s": "weather",
     "id": "2017848462",
     "when": "March 1943",
     "cap": "Abbie Caldwell, employed in the Atchison, Topeka and Santa Fe Railroad yard to clean out potash cars. Clovis, New Mexico.",
     "alt": "A woman in a pale work coat, wire glasses and a striped railroad cap with goggles pushed up on it looks past the camera, beside the wooden door of a freight car.",
     "where": "The Santa Fe Railroad yard in Clovis, New Mexico",
     "who": "Abbie Caldwell. Another caption says that her husband worked in the roundhouse and that her son was in the Army.",
     "story": "Her goggles are pushed up and her collar is buttoned to the neck. The job was to clean out freight cars that had carried potash, and she did it with a crew of women: Delano also photographed her with Almeta Williams, Beatrice Davis and Liza Goss. He gave all four their names. Low sun comes across the yard and she looks straight into it.",
     "mood": "readiness",
     "why": "goggles on, coat buttoned, and eyes on whatever is coming.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-020604-E",
     "w": 1003,
     "h": 1024
    },
    {
     "s": "market",
     "id": "2017846933",
     "when": "February 1943",
     "cap": "A rancher’s daughter knitting during a poker party at George Turner’s ranch. Moreno Valley, Colfax County, New Mexico.",
     "alt": "A girl in a plaid shirt and jeans sits on a stool beside an iron stove, looking down at her knitting, with a shaggy dog at her feet.",
     "where": "George Turner’s ranch, Moreno Valley, New Mexico",
     "who": "Not named. The archive calls her a rancher’s daughter.",
     "story": "Somewhere outside the frame men are playing cards; Collier photographed them that evening too. She has the stove, the wool and the dog, and has counted herself out of the game. The knitting is only just started. The caption does not say which rancher was her father.",
     "mood": "unconcern",
     "why": "small sums change hands nearby, and she does not look up.",
     "photographer": "John Collier Jr.",
     "bio": "John Collier Jr. (1913–1992) was left with hearing loss by a car accident at the age of eight. He grew up partly in Taos, New Mexico, and later wrote one of the first textbooks on using photography in anthropology.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-018992-E",
     "w": 950,
     "h": 1024
    },
    {
     "s": "uncertainty",
     "id": "2017716554",
     "when": "October 1936",
     "cap": "Family wash is heavy in this tenement section of the French quarter, Manchester, New Hampshire.",
     "alt": "Seen from below, layer on layer of washing hangs from lines strung between tenements, covering most of the sky.",
     "where": "The French section of Manchester, New Hampshire",
     "who": "No one is in the picture. The archive speaks only of “family wash.”",
     "story": "Mydans pointed the camera straight up from the yard and let the sheets take the sky. It is hard to say which line belongs to whom. This was the part of Manchester where workers of the Amoskeag mills lived. The mills had closed, and in the same series he photographed tenement doors with padlocks on them.",
     "mood": "turbulence",
     "why": "everything flapping at once, and no way to see past it.",
     "photographer": "Carl Mydans",
     "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000842-M5",
     "w": 768,
     "h": 1024
    }
   ],
   [
    {
     "s": "gas",
     "id": "2017732091",
     "when": "August 1938",
     "cap": "Getting ready for dinner during wheat harvest, central Ohio.",
     "alt": "A man in overalls, his back to us, cleans up at a mirror hung on the outside wall of a house; a boy in overalls leans on a ladder and watches him.",
     "where": "A farm in central Ohio",
     "who": "Unidentified. The archive does not say who they are or whether they are related.",
     "story": "The mirror has been hung outdoors so that the men can wash before they come in to eat. We see the man’s face only in the glass. The boy has put his hands in his pockets and is studying how it is done. Shahn made at least three pictures of this and moved closer for one of them. He was sent to central Ohio that summer to photograph life in small farm towns.",
     "mood": "admiration",
     "why": "nothing much is happening, and he does not want to miss it.",
     "photographer": "Ben Shahn",
     "bio": "Ben Shahn (1898–1969) was born in Kaunas, Lithuania, and came to Brooklyn at the age of six. He was mainly a painter and muralist, and he used his own photographs for his paintings.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-006551-M4",
     "w": 1024,
     "h": 723
    },
    {
     "s": "sky",
     "id": "2017720273",
     "when": "July 1940",
     "cap": "Union Station, Chicago, Illinois.",
     "alt": "The bases of a long row of stone columns recede into the distance, with sharp slips of sunlight on a dark pavement.",
     "where": "Union Station, Chicago, Illinois",
     "who": "No one is identified. There is part of a figure beside a car on the left, and a pair of legs at the far end.",
     "story": "A railroad station is full of people, and Vachon has photographed the floor. Light falls between the columns in thin white blades, one after another, smaller each time. He was 26. In the same weeks he went around Chicago photographing its crowds, billboards, shop windows and streetcar stops.",
     "mood": "balance",
     "why": "half in the light, half in the dark, and evenly spaced.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001911-M1",
     "w": 1024,
     "h": 765
    },
    {
     "s": "news",
     "id": "2017729798",
     "when": "July 1941",
     "cap": "Looking out of their home, Washington, D.C.",
     "alt": "A man and a young girl lean side by side on the sill of an open window in a white wooden house, both looking off to the right.",
     "where": "Washington, D.C.",
     "who": "Unidentified. The archive notes only that they are Black and that this is their home.",
     "story": "They have the same pose: elbows on the sill, hands hanging, heads turned the same way. Whatever they are looking at is outside the picture. A tree is pushing up in front of the house. Rosskam photographed several Black neighborhoods in Washington that July, including the alley houses hidden behind the main streets.",
     "mood": "curiosity",
     "why": "leaning out to see whether it is getting any better.",
     "photographer": "Edwin Rosskam",
     "bio": "Edwin Rosskam (1903–1985) was born in Germany. He and his wife, the photographer Louise Rosskam, both worked for Roy Stryker, and they returned to Puerto Rico to work for its government.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-005221-M2",
     "w": 1024,
     "h": 723
    }
   ]
  ],
  "thisday": {
   "id": "2017776443",
   "exact": false,
   "when": "December 1937",
   "cap": "Mr. and Mrs. John Laberdee, a farm couple whose children have left the submarginal area. Jefferson County, New York.",
   "alt": "An old woman in a rocking chair and an old man on the edge of a bed sit side by side in a small dark room, beside a chest of drawers.",
   "where": "Jefferson County, New York",
   "who": "Mr. and Mrs. John Laberdee. “Submarginal” was the government’s word for land too poor to farm.",
   "photographer": "Arthur Rothstein",
   "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-026142-D",
   "w": 1024,
   "h": 742
  }
 },
 "2026-12-31": {
  "signals": {
   "weather": {
    "line": "Today, Thursday, December 31, 2026, a storm has reached Southern California. Up to 16 inches of rain could fall in the hills, and the Rose Parade is postponed.",
    "src": "Associated Press",
    "url": "https://www.clickorlando.com/news/2026/12/31/massive-winter-storm-slams-southern-california-after-bringing-blizzard-conditions-to-mountains/"
   },
   "market": {
    "line": "Today, Thursday, December 31, 2026, the Dow starts its last day of the year at 49,963, after losing 493 points on Wednesday.",
    "src": "Close of December 30, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "uncertainty": {
    "line": "Today, Thursday, December 31, 2026, the index of economic policy uncertainty stands at 979. It has not been higher since May.",
    "src": "Reading for December 29, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/USEPUINDXD"
   },
   "sky": {
    "line": "Today, Thursday, December 31, 2026, the year ends with 9 hours and 19 minutes of daylight in New York, 37 seconds more than yesterday.",
    "src": "Calculated for New York City",
    "url": "https://aa.usno.navy.mil/data/RS_OneYear"
   },
   "fear": {
    "line": "Today, Thursday, December 31, 2026, Wall Street’s fear gauge, the VIX, reads 15.55, barely changed from the day before.",
    "src": "Close of December 29, Chicago Board Options Exchange, via St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/VIXCLS"
   },
   "news": {
    "line": "Today, Thursday, December 31, 2026, the news is as dark as it was yesterday. In a sample of 7,635 stories from Wednesday, 56% were negative.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   }
  },
  "sets": [
   [
    {
     "s": "weather",
     "id": "2017762302",
     "when": "Summer 1936",
     "cap": "Lucille Burroughs, daughter of a cotton sharecropper. Hale County, Alabama.",
     "alt": "A girl in a wide straw hat and a pale dress with a large collar looks straight into the camera, in front of a wall of rough boards.",
     "where": "Hale County, Alabama",
     "who": "Lucille Burroughs, the daughter of Floyd and Allie Mae Burroughs. She was ten.",
     "story": "The Metropolitan Museum of Art writes that at ten she could pick 150 pounds of cotton in a day. Her parents owed a lifelong debt to the landlord, who owned their cabin, their tools and their mules. Evans and the writer James Agee spent several weeks with three families that summer. Their book, “Let Us Now Praise Famous Men,” calls her Maggie Louise Gudger.",
     "mood": "steadiness",
     "why": "a level look from under a wide brim, whatever the sky is doing.",
     "photographer": "Walker Evans",
     "bio": "Walker Evans (1903–1975), born in St. Louis, joined the project in 1935 and left in 1937. In the summer of 1936 he was on leave from it to work for Fortune magazine with the writer James Agee.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF342-008140-A",
     "w": 1024,
     "h": 827
    },
    {
     "s": "market",
     "id": "2017737409",
     "when": "September 1938",
     "cap": "Shoe repair shop, Jeanerette, Louisiana.",
     "alt": "A giant shoe with painted stitching hangs from a wooden beam against an empty sky, crossed by wires.",
     "where": "A shoe repair shop in Jeanerette, Louisiana",
     "who": "No one is in the picture. The archive does not name the shop’s owner.",
     "story": "It is a shop sign, a single shoe far too big for anyone, hung out over the street by hooks and wire. The stitches and the laces have been drawn in with care. Lee kept looking up at signs on this trip: he also photographed a painted whiskey bottle in Jeanerette, and in Rayne the board of a company that called itself the largest shipper of frogs in the world.",
     "mood": "precariousness",
     "why": "a great weight in the air, and a few thin wires holding it there.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011635-M4",
     "w": 1024,
     "h": 720
    },
    {
     "s": "uncertainty",
     "id": "2017722737",
     "when": "September 1937",
     "cap": "Anton Weber, resettled farmer, Tompkins County, New York.",
     "alt": "A man in a battered hat, a stained work shirt and suspenders holds one hand to his face and looks off to the side.",
     "where": "Tompkins County, New York",
     "who": "Anton Weber, a farmer.",
     "story": "“Resettled” means that the government had helped him move, a program meant for families on land too poor to farm. The caption does not say where he had come from. Rothstein also photographed his barn and silo, and his neighbor Duane Seely. In another picture from the same visit Weber stands in the same spot with both hands lowered.",
     "mood": "apprehension",
     "why": "a hand to the face, and his eyes on something we cannot see.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002609-M3",
     "w": 744,
     "h": 1024
    }
   ],
   [
    {
     "s": "sky",
     "id": "2017748051",
     "when": "July 1940",
     "cap": "Truckload of migratory agricultural workers leaving Belcross, North Carolina, for another job in Onley, Virginia.",
     "alt": "A loaded truck, small in the distance, drives away across a flat field under a wide cloudy sky; the corner of a barn is at the right.",
     "where": "Near Belcross, North Carolina",
     "who": "Farm workers from Florida, too far off to see. Other captions count thirty-five of them and name the driver, Sam Cooper, who led the crew.",
     "story": "They had finished picking potatoes, and Cooper had found them another job across the water in Virginia. Delano photographed them climbing aboard, then stayed behind and let the truck get small. He also photographed the farmhouse where all thirty-five had been living, now empty. Later he caught up with them at the ferry in Norfolk.",
     "mood": "departure",
     "why": "one season is finished, and the next is somewhere down the road.",
     "photographer": "Jack Delano",
     "bio": "Jack Delano (1914–1997) was born in what is now Ukraine and came to the United States at eight. The FSA hired him in 1940. An assignment took him to Puerto Rico in 1941, and he later settled there for good.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-020618-M1",
     "w": 1024,
     "h": 726
    },
    {
     "s": "fear",
     "id": "2017757807",
     "when": "May or June 1941",
     "cap": "Congestion outside the Pratt and Whitney United Aircraft plant at the afternoon change of shift. East Hartford, Connecticut.",
     "alt": "A man in a white shirt with rolled sleeves walks along the edge of a road packed with cars; a bare forearm sticks up from the window of the nearest one.",
     "where": "East Hartford, Connecticut",
     "who": "Unidentified. The archive does not say whether the man on foot worked at the plant.",
     "story": "The shift has just changed and every car is trying to leave at once. Someone has put an arm out of a car window, and a man has gone past on foot. The plant made aircraft engines. The United States was not yet at war, but the orders were coming: the company grew from about 3,000 workers to 40,000 by 1943.",
     "mood": "nonchalance",
     "why": "a jam on every side, and he strolls through it.",
     "photographer": "Marion Post Wolcott",
     "bio": "Marion Post Wolcott (1910–1990) was a teacher, then a newspaper photographer in Philadelphia who was kept on “ladies’ stories.” She left the FSA in 1942, soon after she married.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-031220-M2",
     "w": 1024,
     "h": 727
    },
    {
     "s": "news",
     "id": "2017717966",
     "when": "May 1939",
     "cap": "Coal miner and wife, Kempton, West Virginia.",
     "alt": "A woman with folded arms and a man with ruffled hair stand in a dark doorway; she looks away to the side and he looks at the camera.",
     "where": "Kempton, on the border of West Virginia and Maryland",
     "who": "Not named. The archive calls them only a coal miner and his wife.",
     "story": "Kempton was a coal company’s town, and that month its miners were on strike; Vachon photographed some of them sitting on the boardwalk. The state line ran through the place: the store and the post office were in West Virginia, most of the rest in Maryland. The mine closed for good in April 1950.",
     "mood": "wariness",
     "why": "she watches the road and he watches us.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001376-M1",
     "w": 1024,
     "h": 739
    }
   ]
  ],
  "thisday": {
   "id": "2017841453",
   "exact": true,
   "when": "December 31, 1942",
   "cap": "Mr. and Mrs. Di Costanzo at the bar of their restaurant on Mulberry Street on New Year’s Eve. New York, New York.",
   "alt": "A man in a pale jacket and a laughing woman in an apron touch glasses of wine behind a bar, under paper bells, tinsel and hanging bottles in straw.",
   "where": "Marconi’s Restaurant, Mulberry Street, New York City",
   "who": "Mr. and Mrs. Di Costanzo, the owners. Other captions say that the family held its yearly dinner there that night, that few customers came, and that a picture of their son, who was in the Army, hung by the flag.",
   "photographer": "Marjory Collins",
   "bio": "Marjory Collins (1912–1985), born in New York City, photographed for magazines before she joined the Office of War Information in 1942. She worked mostly on everyday life on the home front.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-013068-E",
   "w": 996,
   "h": 1024
  }
 },
 "2027-01-01": {
  "signals": {
   "weather": {
    "line": "Today, Friday, January 1, 2027, heavy rain is falling on Los Angeles, a tornado touched down in Altadena on Thursday, and the Rose Parade has to wait until Saturday.",
    "src": "Associated Press",
    "url": "https://www.clickorlando.com/news/2027/01/01/new-year-starts-in-california-with-more-drenching-rains-and-blizzard-conditions-in-the-mountains/"
   },
   "market": {
    "line": "Today, Friday, January 1, 2027, Wall Street is closed. The Dow ended the year at 49,521, after losing 442 points on its last day.",
    "src": "Close of December 31, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/DJIA"
   },
   "fear": {
    "line": "Today, Friday, January 1, 2027, Wall Street’s fear gauge, the VIX, has edged up to 16.8 from 15.6.",
    "src": "Closes of December 30 and 29, Chicago Board Options Exchange, via St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/VIXCLS"
   },
   "drought": {
    "line": "Today, Friday, January 1, 2027, drought is loosening its hold. It covers 30% of the lower 48 states, down from 32% a week earlier.",
    "src": "Maps of December 29 and 22, US Drought Monitor",
    "url": "https://droughtmonitor.unl.edu/"
   },
   "jobless": {
    "line": "Today, Friday, January 1, 2027, new unemployment claims stand at 188,000 a week, 6,000 more than the week before.",
    "src": "Claims for the week ending December 26, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/ICSA"
   },
   "news": {
    "line": "Today, Friday, January 1, 2027, the news begins the year a little lighter. In a sample of 6,532 stories from Thursday, 55% were negative, against 56% on Wednesday.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   }
  },
  "sets": [
   [
    {
     "s": "weather",
     "id": "2017718138",
     "when": "September 1939",
     "cap": "Boys watching parade, Letter Carriers Convention, Milwaukee, Wisconsin.",
     "alt": "Three boys in worn trousers stand with their backs to us at the edge of a brick street while a band in white uniforms marches past; the frame cuts off the tops of their heads.",
     "where": "Milwaukee, Wisconsin",
     "who": "Unidentified. The archive calls them only boys.",
     "story": "The parade is out of focus and the boys are sharp. Vachon stood behind them and let their backs tell it: a torn cuff, one trouser leg higher than the other, something white folded into a back pocket. The marchers were with the letter carriers’ union, which had been founded in Milwaukee in 1889 and came back for its convention fifty years later.",
     "mood": "anticipation",
     "why": "standing at the curb, waiting for the next thing to come down the street.",
     "photographer": "John Vachon",
     "bio": "John Vachon (1914–1975) joined the FSA in 1936 as an assistant messenger and learned photography while looking after its picture files. He was later a staff photographer for Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-001417-M5",
     "w": 1024,
     "h": 729
    },
    {
     "s": "market",
     "id": "2017737623",
     "when": "September 1938",
     "cap": "Farmer in store, Lake Dick Project, Arkansas.",
     "alt": "A young man in a work shirt leans far back in a chair, one arm stretched along a wire bin of fruit, his eyes lowered.",
     "where": "The store at Lake Dick, near Altheimer, Arkansas",
     "who": "Unidentified. The archive calls him a farmer.",
     "story": "Lake Dick was a government experiment: families ran one large cotton farm together, each household with an equal share. The general store belonged to the cooperative too, so the chair and the fruit beside him were partly his if he was a member. Lee was there in the cotton harvest. The cooperative was dissolved in 1945.",
     "mood": "weariness",
     "why": "leaning back at the end of it, with nothing left to add.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011682-M4",
     "w": 1024,
     "h": 728
    },
    {
     "s": "fear",
     "id": "2017844182",
     "when": "February 1943",
     "cap": "Industrial training for war work offered to women by New York University under United States Government sponsorship. Measuring the right angle of a part for a radio receiver with a T square. New York, New York.",
     "alt": "A young woman with painted nails, a large ring and a flowered blouse holds a steel measuring tool level with her chin and looks down along it.",
     "where": "New York University, New York City",
     "who": "Not named. The archive says that she had studied interior decorating.",
     "story": "She had been learning to decorate rooms, and now she is checking whether a radio part is square. Collins photographed others in the same course: a former housewife measuring to a thousandth of an inch, and a teacher and a private secretary learning to use an electric drill.",
     "mood": "exactness",
     "why": "the smallest change matters, and she is looking for it.",
     "photographer": "Marjory Collins",
     "bio": "Marjory Collins (1912–1985), born in New York City, photographed for magazines before she joined the Office of War Information in 1942. She worked mostly on everyday life on the home front.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-015976-D",
     "w": 785,
     "h": 1024
    }
   ],
   [
    {
     "s": "drought",
     "id": "2017722077",
     "when": "January 1937",
     "cap": "Orange picking, Polk County, Florida.",
     "alt": "A picker stands high in the top of an orange tree beside a ladder that points into the sky, with a large white cloud behind.",
     "where": "Polk County, Florida",
     "who": "One picker is easy to see and is not named. Other captions in the series say that many of the pickers were migrants.",
     "story": "The ladder goes up past the tree and ends in the air. From the ground Rothstein could fit in the whole grove and still give most of the picture to the sky. He followed the fruit that January from the trees to the canning plant, where he photographed the workers sitting outside at the change of shift.",
     "mood": "openness",
     "why": "green to the edges, and a great deal of sky.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002381-M1",
     "w": 1024,
     "h": 737
    },
    {
     "s": "jobless",
     "id": "2017716279",
     "when": "September 1936",
     "cap": "Some are content to just “set,” Albany Fair, Vermont.",
     "alt": "An old man with a white mustache and a cap sits in a patch of sun, elbow on his knee, in front of a torn circus poster; a horse stands in the shade behind him.",
     "where": "The fair at Albany, Vermont",
     "who": "Unidentified. The archive gives no name.",
     "story": "The quotation marks around “set” are in the original caption. Around him the fair was busy: Mydans also photographed a three-legged race, a wheelbarrow race and a good deal of talk about livestock. This man has found the sun and a place to put his back. The poster beside him is for a circus.",
     "mood": "contentment",
     "why": "doing nothing, and in no hurry to stop.",
     "photographer": "Carl Mydans",
     "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000765-M5",
     "w": 1024,
     "h": 753
    },
    {
     "s": "news",
     "id": "2017844284",
     "when": "Fall 1943",
     "cap": "Style show of clothes worn by better-dressed office workers, presented by the Chrysler Girls’ Club of the Chrysler Corporation at Saks Fifth Avenue store. Detroit, Michigan.",
     "alt": "A smiling woman in a belted dress and high-heeled white sandals poses against a granite wall, a bag over her shoulder, looking off to the side.",
     "where": "Detroit, Michigan",
     "who": "Not named. The caption does not say whether she worked at Chrysler or was a model.",
     "story": "The war was at its height and Detroit’s car factories were making weapons. The Office of War Information also wanted this: what a well-dressed secretary might wear to the office. She stands on the pavement as if on a stage, one foot forward, beside a long crack in the concrete.",
     "mood": "brightness",
     "why": "a smile over the shoulder, and a clean wall behind it.",
     "photographer": "Arthur S. Siegel",
     "bio": "Arthur S. Siegel (1913–1978), born in Detroit, photographed for the Office of War Information and the Army Air Corps during the war. He later headed the photography department at the Institute of Design in Chicago.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-016078-C",
     "w": 817,
     "h": 1024
    }
   ]
  ],
  "thisday": {
   "id": "2017724440",
   "exact": false,
   "when": "January 1939",
   "cap": "Union barbershop, Herrin, Illinois.",
   "alt": "Through a shop window painted “Union Hair Cuts 25¢,” a barber in a white jacket reaches for something while a customer sits under a striped cloth.",
   "where": "Herrin, Illinois",
   "who": "The barber and his customer are unidentified. Herrin was a coal town. Another caption says that only two of its mines were still working.",
   "photographer": "Arthur Rothstein",
   "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-002976-M3",
   "w": 736,
   "h": 1024
  },
  "rejected": {
   "id": "2017716088",
   "rejected": true,
   "when": "August 1936",
   "cap": "Untitled. Possibly related to “Threshing, Tygart Valley, West Virginia.”",
   "alt": "Straw flies from a machine beside a man in a hat, with hills behind him; the punched hole hangs in the pale sky like a black sun.",
   "where": "Probably Tygart Valley, West Virginia",
   "who": "Unidentified. The negative reached the Library with no caption. The date, place and photographer come from a related negative.",
   "photographer": "Carl Mydans",
   "bio": "Carl Mydans (1907–2004) joined the program in 1935 and left the next year to become one of Life’s first staff photographers. He was later held prisoner by the Japanese for nearly two years.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-000722-M3",
   "w": 1024,
   "h": 740
  }
 },
 "2027-01-02": {
  "signals": {
   "weather": {
    "line": "Today, Saturday, January 2, 2027, the rain is due to stop in Pasadena, and the Rose Parade, a day late, is to start at 8 in the morning.",
    "src": "ABC News forecast, January 1",
    "url": "https://abcnews.com/US/millions-extreme-flood-mudslide-threats-amid-west-coast/story?id=139296613"
   },
   "uncertainty": {
    "line": "Today, Saturday, January 2, 2027, the index of economic policy uncertainty has jumped to 982, from 685 the day before.",
    "src": "Readings for December 31 and 30, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/USEPUINDXD"
   },
   "food": {
    "line": "Today, Saturday, January 2, 2027, a pound of white bread costs $1.88 on average, five cents more than in August.",
    "src": "US city average for November, the latest published, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/APU0000702111"
   },
   "news": {
    "line": "Today, Saturday, January 2, 2027, less than half of the news is negative. In a sample of 5,378 stories from New Year’s Day it was 49%, against 55% the day before.",
    "src": "A sample of stories collected by GDELT",
    "url": "https://www.gdeltproject.org/"
   },
   "sky": {
    "line": "Today, Saturday, January 2, 2027, the moon is a thin crescent, 22% lit, and fading toward the new moon on Thursday.",
    "src": "Calculated; moon phases, US Naval Observatory",
    "url": "https://aa.usno.navy.mil/data/MoonPhases"
   },
   "crops": {
    "line": "Today, Saturday, January 2, 2027, corn stands at $210 a metric ton, its second monthly fall in a row.",
    "src": "World price for November, the latest published, St. Louis Fed",
    "url": "https://fred.stlouisfed.org/series/PMAIZMTUSDM"
   }
  },
  "sets": [
   [
    {
     "s": "weather",
     "id": "2017843209",
     "when": "January 1943",
     "cap": "Jewel Borders, a student. Bethune-Cookman College, Daytona Beach, Florida.",
     "alt": "A smiling young woman with a long string of beads leans beside the rough trunk of a palm tree and looks up into the sun.",
     "where": "Bethune-Cookman College, Daytona Beach, Florida",
     "who": "Jewel Borders, a student at the college. The archive says nothing more about her.",
     "story": "Parks photographed several students under these palms, and most of the captions say only “a student.” She is one of the few with a name. He had been sent to show a Black college in wartime, and he also followed its founder, Mary McLeod Bethune, who had just stepped down as president.",
     "mood": "radiance",
     "why": "the face of someone who has stepped out into the sun.",
     "photographer": "Gordon Parks",
     "bio": "Gordon Parks (1912–2006), born in Fort Scott, Kansas, came to the FSA on a fellowship. He went on to more than two decades at Life and directed The Learning Tree and Shaft.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-014842-C",
     "w": 821,
     "h": 1024
    },
    {
     "s": "uncertainty",
     "id": "2017774871",
     "when": "October 1941",
     "cap": "New York City.",
     "alt": "The Empire State Building and another tower stand pale in the haze above crowded rooftops, with the dark edge of a skyscraper close on the left.",
     "where": "Midtown Manhattan, New York City",
     "who": "No one is in the picture.",
     "story": "The caption is three words long. Rothstein was high up in a tower, looking out over the roofs, and the haze has taken the edges off everything more than a few blocks away. He turned the camera in several directions from up there. It was October 1941, two months before the attack on Pearl Harbor.",
     "mood": "haziness",
     "why": "the big shapes are still there, but nothing behind them is clear.",
     "photographer": "Arthur Rothstein",
     "bio": "Arthur Rothstein (1915–1985) was 20 and just out of Columbia University when Roy Stryker, his former professor, hired him in 1935. He was the first photographer Stryker sent into the field, and later ran photography at Look.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-024323-D",
     "w": 1024,
     "h": 783
    },
    {
     "s": "food",
     "id": "2017770194",
     "when": "June 1937",
     "cap": "Feet of a cotton hoer near Clarksdale, Mississippi.",
     "alt": "Seen from the knees down, a person in a checked skirt stands barefoot behind a pair of worn canvas shoes split at the toes.",
     "where": "Near Clarksdale, Mississippi",
     "who": "A Black cotton hoer, according to the archive. It gives no name.",
     "story": "The shoes have been taken off and set in front of her, side by side. They are torn at the toes and the lace is a scrap. Lange wrote beside another picture from that month that the cotton hoers of the Delta worked from six in the morning to seven in the evening for one dollar.",
     "mood": "endurance",
     "why": "every cent counted, and the day still to stand through.",
     "photographer": "Dorothea Lange",
     "bio": "Dorothea Lange (1895–1965) ran a San Francisco portrait studio before turning to the streets in the Depression. She made this in the same year as “Migrant Mother.”",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF34-017285-C",
     "w": 1024,
     "h": 819
    }
   ],
   [
    {
     "s": "news",
     "id": "2017846919",
     "when": "February 1943",
     "cap": "William Heck’s son. Moreno Valley, Colfax County, New Mexico.",
     "alt": "A small boy in a big felt hat and knitted gloves kneels on dry grass in front of a dog lying with its nose to the ground.",
     "where": "Moreno Valley, Colfax County, New Mexico",
     "who": "The son of the rancher William Heck. The archive does not give his first name or his age.",
     "story": "The hat is a grown man’s shape and the gloves are too big for his hands. Whatever he has on the ground, the dog is more interested in it than in Collier. The boy’s father was a second-generation cattleman; that same month Collier photographed him shoeing a horse and holding his herd on the winter range.",
     "mood": "tenderness",
     "why": "a small thing between two friends, and nobody in a hurry.",
     "photographer": "John Collier Jr.",
     "bio": "John Collier Jr. (1913–1992) was left with hearing loss by a car accident at the age of eight. He grew up partly in Taos, New Mexico, and later wrote one of the first textbooks on using photography in anthropology.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-018978-E",
     "w": 1024,
     "h": 969
    },
    {
     "s": "sky",
     "id": "2017745253",
     "when": "1939",
     "cap": "A government clerk’s room, showing a desk with books, telephone and directory, and a desk lamp on it. Washington, D.C.",
     "alt": "A bent desk lamp throws light on scattered papers, an open address book and a black telephone; the rest of the room is dark.",
     "where": "A clerk’s room in Washington, D.C.",
     "who": "No one is in the picture. The archive does not name the clerk.",
     "story": "It is a room someone lives in: there are country scenes on the wallpaper, and the telephone sits on top of the directory. The lamp is on, the papers are spread out, and the chair’s owner is missing. Myers also photographed Washington’s office workers going home in the afternoon, on foot and by streetcar.",
     "mood": "solitude",
     "why": "one small light, and darkness all around it.",
     "photographer": "David Myers",
     "bio": "David Myers (1914–2004), born in Auburn, New York, photographed for the FSA as a young man after seeing Walker Evans’s work. He became a cinematographer and filmed Woodstock and The Last Waltz.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-015598-M2",
     "w": 1024,
     "h": 720
    },
    {
     "s": "crops",
     "id": "2017736190",
     "when": "November 1937",
     "cap": "Pupil in rural school. Williams County, North Dakota.",
     "alt": "A boy in a dark wool jacket turns from his desk and looks straight into the camera; behind him, out of focus, a girl bites her finger and a boy rests his head on his hand.",
     "where": "A country school in Williams County, North Dakota",
     "who": "Unidentified. The archive calls him a pupil.",
     "story": "The lesson is going on behind him, with something chalked on the blackboard, and he has turned all the way round to face Lee. He is not smiling. Lee photographed his classmates one at a time in the same way. This was dust country: in Williston, the county seat, he photographed the sidewalks that month after a dust storm.",
     "mood": "seriousness",
     "why": "a child looking at the thing as if he will be asked about it later.",
     "photographer": "Russell Lee",
     "bio": "Russell Lee (1903–1986) trained as a chemical engineer, then turned to painting and photography. He joined the project in 1936 and was known for using direct flash indoors.",
     "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USF33-011374-M3",
     "w": 1024,
     "h": 721
    }
   ]
  ],
  "thisday": {
   "id": "2017845945",
   "exact": false,
   "when": "January 1943",
   "cap": "Father Cassidy, the Catholic priest of the parish of Peñasco, with his father, who is a rancher in Mora County. Taos County, New Mexico.",
   "alt": "A young priest in glasses and a dark overcoat and an older man in a work jacket and cap sit side by side, looking at each other, with a dog between them.",
   "where": "Taos County, New Mexico",
   "who": "Father Cassidy, the priest at Peñasco, and his father, a rancher. The archive does not name the father or the dog.",
   "photographer": "John Collier Jr.",
   "bio": "John Collier Jr. (1913–1992) was left with hearing loss by a car accident at the age of eight. He grew up partly in Taos, New Mexico, and later wrote one of the first textbooks on using photography in anthropology.",
   "credit": "Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division, LC-USW3-017929-C",
   "w": 1024,
   "h": 813
  }
 }
};
