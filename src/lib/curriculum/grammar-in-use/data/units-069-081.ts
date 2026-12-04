import type { GiuUnitContent } from '../types';

export const GIU_DATA_069_081: GiuUnitContent[] = [
  {
    "unit": 69,
    "summaryId": "English nouns are divided into **countable** (can be counted one by one, like *chair* or *mango*) and **uncountable** (cannot be counted directly as units, like *water*, *rice*, or *music*). Understanding this difference determines when we must use **a/an**, the plural ending **-s**, and the correct quantifiers.",
    "points": [
      {
        "label": "A",
        "headingId": "Countable nouns",
        "ruleId": "*Countable* nouns have singular forms (*a lamp*, *an orange*) and plural forms (*two lamps*, *some oranges*). Singular *countable* nouns **cannot stand alone** without determiners like **a/an**, **the**, or **my*.",
        "examples": [
          "Nadia peeled an orange and shared it with her daughter.",
          "There are three new cafés near the commuter station.",
          "I forgot to pack an umbrella, so my jacket got soaked."
        ]
      },
      {
        "label": "B",
        "headingId": "Uncountable nouns",
        "ruleId": "*Uncountable* nouns (such as **water**, **rice**, **sand**, **oil**, **music**, **money**, **electricity**) only have one form without **-s** and always take singular verbs. Do not use **a/an** directly in front of them; use measurements like **a ... of ...** if you want to mention a unit (*a bowl of rice*, *a bottle of water*).",
        "examples": [
          "Clean water is essential for every neighbourhood.",
          "Would you like a bowl of chicken soup for dinner?",
          "Electricity was cut off for two hours after the storm."
        ]
      },
      {
        "label": "C",
        "headingId": "some/any, many/much, and (a) few/(a) little",
        "ruleId": "**some** and **any** can be used with both plural countable and uncountable nouns. However, use **many** and **(a) few** specifically for plural countable nouns, while **much** and **(a) little** are used specifically for uncountable nouns.",
        "examples": [
          "We didn't take many photos, but we bought some wild honey.",
          "How much rice do we have left in the container?",
          "Only a few passengers were waiting, and there wasn't much traffic."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Countable (a song / songs)",
      "leftExample": "Dimas wrote three songs for the band's new album.",
      "rightLabel": "Uncountable (music)",
      "rightExample": "Dimas listens to jazz music while driving home.",
      "noteId": "*Song* is a countable unit that can be counted individually, whereas *music* is general art or sound, so it does not take **a** or the plural ending **-s*."
    },
    "pitfall": {
      "wrong": "I need to buy new wallet because mine is torn.",
      "right": "I need to buy a new wallet because mine is torn.",
      "whyId": "In Indonesian, we often say \"beli dompet baru\" without an article, but in English, singular *countable* nouns (*wallet*) must be preceded by a determiner like **a/an**, **the**, or **my*."
    },
    "gaps": [
      {
        "s": "Wait a second — you have ___ on your sandals from walking along the beach.",
        "a": "sand",
        "o": [
          "a sand",
          "sands",
          "many sands"
        ],
        "e": "*Sand* is an uncountable noun, so it does not take **a** or the plural ending **-s*."
      },
      {
        "s": "Arif doesn't carry ___ cash anymore; he pays with QR codes everywhere.",
        "a": "much",
        "o": [
          "many",
          "a few",
          "several"
        ],
        "e": "*Cash* is uncountable, so in negative sentences we use **much**, not *many* or *a few*."
      },
      {
        "s": "Could you pick up ___ of cooking oil at the minimarket on your way home?",
        "a": "a bottle",
        "o": [
          "a slice",
          "a loaf",
          "some"
        ],
        "e": "To measure uncountable liquids like *cooking oil* with the preposition *of*, use the container measure **a bottle (of)**."
      },
      {
        "s": "I can't sign the delivery receipt because I don't have ___ with me.",
        "a": "a pen",
        "o": [
          "pen",
          "some pen",
          "an pen"
        ],
        "e": "*Pen* is a singular countable noun starting with a consonant sound, so it must use **a** (*a pen*)."
      },
      {
        "s": "How ___ suitcases are you checking in for your flight to Makassar?",
        "a": "many",
        "o": [
          "much",
          "little",
          "a little"
        ],
        "e": "*Suitcases* is a plural countable noun, so asking about the quantity uses **How many*."
      },
      {
        "s": "Fresh ___ makes that corner bakery smell wonderful every morning.",
        "a": "bread",
        "o": [
          "a bread",
          "breads",
          "many breads"
        ],
        "e": "*Bread* in English is uncountable (for units, use *a loaf of bread* or *a slice of bread*)."
      },
      {
        "s": "We only have ___ salt left in the jar, so use it sparingly.",
        "a": "a little",
        "o": [
          "a few",
          "many",
          "several"
        ],
        "e": "Because *salt* cannot be counted (*uncountable*), the meaning of \"a little\" is expressed with **a little**, not *a few*."
      },
      {
        "s": "Maya peeled ___ and sliced it into her morning oatmeal.",
        "a": "a banana",
        "o": [
          "banana",
          "some bananas",
          "much banana"
        ],
        "e": "The singular pronoun *it* afterward refers to a single banana, which requires **a** (*a banana*)."
      },
      {
        "s": "There isn't ___ toothpaste left in the tube — I'll open a new one.",
        "a": "any",
        "o": [
          "many",
          "a",
          "few"
        ],
        "e": "In negative sentences with uncountable nouns (*toothpaste*), use **any*."
      },
      {
        "s": "Rendra listened to ___ interesting podcast about marine life during his commute.",
        "a": "an",
        "o": [
          "a",
          "some",
          "much"
        ],
        "e": "*Podcast* is a singular countable noun, and the adjective *interesting* starts with a vowel sound, so it uses **an*."
      },
      {
        "s": "All the ___ in this mountain village comes from small hydro turbines.",
        "a": "electricity",
        "o": [
          "electricities",
          "an electricity",
          "many electricity"
        ],
        "e": "*Electricity* is an uncountable noun that is never plural and is followed by a singular verb (*comes*)."
      },
      {
        "s": "Would you like ___ of cheddar cheese with your crackers?",
        "a": "a piece",
        "o": [
          "a drop",
          "a bottle",
          "a jar"
        ],
        "e": "The correct unit/part for *cheese* (*uncountable*) is **a piece (of)** or *a slice (of)*."
      },
      {
        "s": "Only ___ students solved the bonus question before time ran out.",
        "a": "a few",
        "o": [
          "a little",
          "much",
          "a bit"
        ],
        "e": "*Students* is a plural countable noun, so the correct pair for \"some\" is **a few*."
      },
      {
        "s": "My grandfather stirs ___ honey into his warm ginger tea every night.",
        "a": "some",
        "o": [
          "a",
          "an",
          "many"
        ],
        "e": "*Honey* is uncountable, so we use **some** to express an amount of honey, not *a/an* or *many*."
      },
      {
        "s": "Clean ___ is one of the biggest advantages of living near the forest.",
        "a": "air",
        "o": [
          "an air",
          "airs",
          "few air"
        ],
        "e": "*Air* is an uncountable noun and stands without **a/an** or the ending **-s*."
      }
    ],
    "fixes": [
      {
        "w": "My family eats a rice almost every day.",
        "r": "My family eats rice almost every day.",
        "e": "*Rice* cannot be counted (*uncountable*), so remove the article **a*."
      },
      {
        "w": "Sinta poured a glass of cold milk for her younger brother.",
        "r": "Sinta poured a glass of cold milk for her younger brother.",
        "e": "This sentence is correct: the measurement **a glass of** is used correctly for the liquid *milk*."
      },
      {
        "w": "Tono went to the bookshop to buy dictionary for his class.",
        "r": "Tono went to the bookshop to buy a dictionary for his class.",
        "e": "*Dictionary* is a singular countable noun, so it must use **a*."
      },
      {
        "w": "There wasn't much traffic on the toll road at six in the morning.",
        "r": "There wasn't much traffic on the toll road at six in the morning.",
        "e": "This sentence is correct because *traffic* is uncountable and pairs with **much** and *wasn't*."
      },
      {
        "w": "How many moneys did you spend on train tickets last month?",
        "r": "How much money did you spend on train tickets last month?",
        "e": "*Money* is uncountable (there is no form *moneys* in daily usage) and uses **How much*."
      },
      {
        "w": "We planted a few mango trees behind our house.",
        "r": "We planted a few mango trees behind our house.",
        "e": "This sentence is correct: **a few** is followed by a plural countable noun (*mango trees*)."
      },
      {
        "w": "Soft musics was playing in the hotel lobby when we arrived.",
        "r": "Soft music was playing in the hotel lobby when we arrived.",
        "e": "*Music* is always uncountable, so it must not have the ending **-s* added."
      },
      {
        "w": "Did you put any sugar in this lemon tea?",
        "r": "Did you put any sugar in this lemon tea?",
        "e": "This question is correct with **any** before the uncountable noun (*sugar*)."
      }
    ],
    "builds": [
      {
        "sit": "You are thirsty after jogging. Ask your friend politely for water in a glass. (can / I / have / glass of water)",
        "t": "Can I have a glass of water?"
      },
      {
        "sit": "You want to know the amount of petrol left in the car. Ask the driver. (how much / petrol / we / have)",
        "t": "How much petrol do we have?"
      },
      {
        "sit": "Bima went shopping and came home with one new jacket. Say what he bought. (Bima / buy / new jacket)",
        "t": "Bima bought a new jacket."
      },
      {
        "sit": "There is almost no milk in the carton, just a tiny amount. Describe this. (there / be / only / little milk / left)",
        "t": "There is only a little milk left.",
        "v": [
          "There's only a little milk left."
        ]
      },
      {
        "sit": "Lina loves instrumental melodies. State what she enjoys doing. (Lina / enjoy / listening to / music)",
        "t": "Lina enjoys listening to music."
      },
      {
        "sit": "Three or four colleagues joined you for lunch today. Mention this small number. (a few / colleagues / join / me / for lunch)",
        "t": "A few colleagues joined me for lunch."
      },
      {
        "sit": "It is pouring outside and your sister has no umbrella. State what she needs. (she / need / umbrella / right now)",
        "t": "She needs an umbrella right now."
      },
      {
        "sit": "Check whether the fridge contains any butter before you start baking. (be / there / any butter / in the fridge)",
        "t": "Is there any butter in the fridge?"
      }
    ]
  },
  {
    "unit": 70,
    "summaryId": "Many nouns can be both **countable** and **uncountable** with different meanings, for example, *paper* (paper material) vs *a paper* (newspaper), or *room* (space) vs *a room* (bedroom). Additionally, there are important words like **advice**, **information**, **furniture**, **luggage**, and **news** that are always **uncountable** in English.",
    "points": [
      {
        "label": "A",
        "headingId": "Words that can be countable or uncountable (with different meanings)",
        "ruleId": "When *uncountable*, these words refer to general materials or concepts; when *countable*, their meaning changes to a specific object or event: **paper** (paper) vs **a paper** (newspaper/essay), **glass** (glass material) vs **a glass** (drinking glass), **hair** (all hair in general) vs **a hair** (a single strand of hair), **room** (empty space) vs **a room** (a bedroom/room), **time** (time) vs **times** (occasions), and **experience** (general work experience) vs **an experience** (a specific event or occurrence).",
        "examples": [
          "Is there enough room in the boot for one more backpack?",
          "Our guesthouse has six rooms facing the rice fields.",
          "Camping near the crater was an unforgettable experience."
        ]
      },
      {
        "label": "B",
        "headingId": "Drink names: coffee, tea, juice",
        "ruleId": "Drink names like **coffee**, **tea**, and **juice** are generally *uncountable* (*I don't drink coffee at night*). However, when ordering at a café or referring to a serving/cup, we can use them as *countable*: **a coffee**, **two iced teas** (= two glasses of iced tea).",
        "examples": [
          "Too much sweet tea isn't good for your health.",
          "Excuse me, could we get two hot coffees and an orange juice?"
        ]
      },
      {
        "label": "C",
        "headingId": "Nouns that are always uncountable in English",
        "ruleId": "Never add **a/an** or the plural **-s** to these words: **advice**, **information**, **news**, **furniture**, **luggage / baggage**, **bread**, **permission**, **progress**, **traffic**, **weather**, **work**, **scenery**, **damage**. Use **a piece of ...** for a single item (*a piece of advice*), distinguish **work** (U) from **a job** (C), and remember that **news** always takes a singular verb!",
        "examples": [
          "The news about her recovery made everyone relieved.",
          "Dewi has found a great new job, though it involves a lot of hard work.",
          "Let me give you a piece of advice before you negotiate the price."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Uncountable (work / luggage / scenery)",
      "leftExample": "We didn't bring much luggage, and the mountain scenery was breathtaking.",
      "rightLabel": "Countable (a job / a suitcase / a view)",
      "rightExample": "We only packed one suitcase, and our hotel room had a breathtaking view.",
      "noteId": "These word pairs with similar meanings have different rules: **work**, **luggage**, and **scenery** are always *uncountable*, while **job**, **suitcase**, and **view** are *countable*."
    },
    "pitfall": {
      "wrong": "My mentor gave me several helpful advices before my presentation.",
      "right": "My mentor gave me some helpful advice before my presentation.",
      "whyId": "The word **advice** is always *uncountable* in English so it does not have the plural form *advices*; use **some advice** or **several pieces of advice**."
    },
    "gaps": [
      {
        "s": "For further ___ about ferry departures, please visit the harbour counter.",
        "a": "information",
        "o": [
          "informations",
          "an information",
          "many informations"
        ],
        "e": "*Information* is always *uncountable* in English; it never uses **an** or **-s**."
      },
      {
        "s": "Waiter, there is ___ in my noodle soup! Could I have another bowl?",
        "a": "a hair",
        "o": [
          "hair",
          "hairs",
          "much hair"
        ],
        "e": "To refer to a single fallen strand of hair, *hair* is used as *countable*: **a hair**.",
        "c": "You see a single strand floating in your bowl."
      },
      {
        "s": "Riko worked two part-time ___ while completing his engineering degree.",
        "a": "jobs",
        "o": [
          "works",
          "job",
          "piece of work"
        ],
        "e": "After the number *two*, use the plural countable noun **jobs** (*work* as a job is *uncountable*)."
      },
      {
        "s": "High waves caused severe ___ to the wooden pier last week.",
        "a": "damage",
        "o": [
          "damages",
          "a damage",
          "many damages"
        ],
        "e": "*Damage* (physical damage) is *uncountable*, so it does not use **a** or the **-s** ending."
      },
      {
        "s": "I can't fit this microwave on the counter because there isn't enough ___.",
        "a": "room",
        "o": [
          "a room",
          "rooms",
          "spaces"
        ],
        "e": "In the sense of \"room / empty space\", **room** is *uncountable* (*enough room*)."
      },
      {
        "s": "Shh! Listen — I just heard ___ outside the back window.",
        "a": "a noise",
        "o": [
          "noise",
          "much noise",
          "noises of"
        ],
        "e": "A single specific, sudden sound uses the *countable* form **a noise**.",
        "c": "There was one sudden sound in the quiet night."
      },
      {
        "s": "All the ___ in their living room was crafted by artisans in Jepara.",
        "a": "furniture",
        "o": [
          "furnitures",
          "a furniture",
          "pieces of furnitures"
        ],
        "e": "*Furniture* is always *uncountable* and is followed by a singular verb (*was crafted*)."
      },
      {
        "s": "The latest news from the flood-hit district ___ much more reassuring today.",
        "a": "is",
        "o": [
          "are",
          "were",
          "have been"
        ],
        "e": "Despite ending in *-s*, **news** is a singular uncountable noun, so it must use **is**."
      },
      {
        "s": "My father likes buying ___ from the corner kiosk on Sunday mornings.",
        "a": "a paper",
        "o": [
          "paper",
          "some paper",
          "much paper"
        ],
        "e": "When it means \"newspaper\", *paper* becomes *countable*: **a paper** (= *a newspaper*).",
        "c": "He wants to read the weekend news in print."
      },
      {
        "s": "Tenants must obtain written ___ from the owner before keeping pets.",
        "a": "permission",
        "o": [
          "a permission",
          "permissions",
          "many permission"
        ],
        "e": "*Permission* is an *uncountable noun* and does not use **a** or the **-s** ending."
      },
      {
        "s": "Excuse me, could we order ___ and a slice of banana cake, please?",
        "a": "two iced lattes",
        "o": [
          "two iced latte",
          "much iced lattes",
          "a two iced latte"
        ],
        "e": "When ordering drinks by the serving/glass, the plural *countable* form (**two iced lattes**) is commonly used."
      },
      {
        "s": "Nadia has made impressive ___ in Japanese since moving to Osaka.",
        "a": "progress",
        "o": [
          "a progress",
          "progresses",
          "many progress"
        ],
        "e": "*Progress* is always *uncountable*, so we say *make progress*, not *make a progress*."
      },
      {
        "s": "Don't walk barefoot in the garage — there's broken ___ near the workbench.",
        "a": "glass",
        "o": [
          "a glass",
          "glasses",
          "the glasses"
        ],
        "e": "A broken piece of glass material is called **glass** (*uncountable*), unlike *a glass* (a drinking glass) or *glasses* (eyeglasses).",
        "c": "A light bulb fell and shattered into fragments."
      },
      {
        "s": "Although Fajar is only twenty-six, he has plenty of ___ in handling exports.",
        "a": "experience",
        "o": [
          "experiences",
          "an experience",
          "many experience"
        ],
        "e": "Work experience or skills in general are *uncountable*: **experience**."
      },
      {
        "s": "We were lucky to get clear, sunny ___ throughout our hike in Lombok.",
        "a": "weather",
        "o": [
          "a weather",
          "weathers",
          "some weathers"
        ],
        "e": "*Weather* is always *uncountable*, so you cannot use **a** (*a sunny weather* is incorrect) or **-s**."
      }
    ],
    "fixes": [
      {
        "w": "How many luggages are we allowed to take onto the train?",
        "r": "How much luggage are we allowed to take onto the train?",
        "e": "*Luggage* is always *uncountable*, so use **How much luggage** (or *How many bags/suitcases*)."
      },
      {
        "w": "Getting stuck in the lift for forty minutes was a frightening experience.",
        "r": "Getting stuck in the lift for forty minutes was a frightening experience.",
        "e": "This sentence is correct: a specific event experienced uses the *countable* form **an/a ... experience**."
      },
      {
        "w": "We had a terrible weather during our boat trip last weekend.",
        "r": "We had terrible weather during our boat trip last weekend.",
        "e": "*Weather* is an *uncountable noun*, so it is never preceded by **a** even with the adjective *terrible*."
      },
      {
        "w": "My grandmother still has remarkably thick dark hair.",
        "r": "My grandmother still has remarkably thick dark hair.",
        "e": "This sentence is correct because all the hair on the head is called **hair** (*uncountable*)."
      },
      {
        "w": "I have a good news — our community library received a book grant!",
        "r": "I have good news — our community library received a book grant!",
        "e": "*News* is *uncountable*, so do not use **a** before it."
      },
      {
        "w": "We pushed the armchairs aside to make more room for the yoga mats.",
        "r": "We pushed the armchairs aside to make more room for the yoga mats.",
        "e": "This sentence is correct: *make room* means to provide space (*uncountable*)."
      },
      {
        "w": "Finding a permanent work can be challenging in a small town.",
        "r": "Finding permanent work can be challenging in a small town.",
        "e": "*Work* is *uncountable*, so delete **a** (or change *work* to *job*: *a permanent job*)."
      },
      {
        "w": "Could you hand me a sheet of paper so I can draw the directions?",
        "r": "Could you hand me a sheet of paper so I can draw the directions?",
        "e": "This sentence is correct: a single sheet of paper is expressed with **a sheet (or piece) of paper**."
      }
    ],
    "builds": [
      {
        "sit": "Your friend wants one helpful tip before her interview. Offer one tip. (let / me / give / you / piece of advice)",
        "t": "Let me give you a piece of advice."
      },
      {
        "sit": "The car is full of boxes and nobody else can fit inside. Explain this. (there / be / no room / in the car)",
        "t": "There is no room in the car.",
        "v": [
          "There's no room in the car."
        ]
      },
      {
        "sit": "You are at a café counter ordering two cups of hot coffee. Ask politely. (could / we / order / two hot coffees)",
        "t": "Could we order two hot coffees?"
      },
      {
        "sit": "Everyone waited anxiously, and the update turned out positive. Say this using \"news\". (the news / be / better than / we / expect)",
        "t": "The news was better than we expected."
      },
      {
        "sit": "Ask a receptionist for details about airport shuttle buses. (do / you / have / any information / about shuttle buses)",
        "t": "Do you have any information about shuttle buses?"
      },
      {
        "sit": "Tari has travelled to Kyoto on three separate occasions. State this fact. (Tari / have / visit / Kyoto / three times)",
        "t": "Tari has visited Kyoto three times.",
        "v": [
          "Tari's visited Kyoto three times."
        ]
      },
      {
        "sit": "Your cousin just got hired at a hospital. Share this update using \"job\". (my cousin / have / find / new job)",
        "t": "My cousin has found a new job."
      },
      {
        "sit": "You admire the wooden chairs and tables in a showroom. Comment on them using \"furniture\". (this wooden furniture / look / very sturdy)",
        "t": "This wooden furniture looks very sturdy."
      }
    ]
  },
  {
    "unit": 71,
    "summaryId": "The articles **a/an** are used with singular *countable* nouns to explain **the type of thing**, **a quality**, or **someone's job**. In the plural form, we drop **a/an** when speaking generally about an entire group, or use **some** when meaning \"some / a certain number.\"",
    "points": [
      {
        "label": "A",
        "headingId": "a vs an: follow the initial sound, not the spelling",
        "ruleId": "Use **a** before consonant sounds and **an** before vowel sounds. Watch out for words with a silent *h* that take **an** (**an hour**, **an honest answer**), as well as words starting with a vowel letter that sound like *y* or *w*, which take **a** (**a university**, **a European country**, **a one-way ticket**).",
        "examples": [
          "The ferry ride to the island takes less than an hour.",
          "Damar won a scholarship to study at a university in Adelaide.",
          "Be careful — that narrow lane is a one-way street."
        ]
      },
      {
        "label": "B",
        "headingId": "Mentioning types of objects and professions with a/an",
        "ruleId": "Use **a/an** to classify things (*A whale is a mammal*) or describe someone (*a kind neighbour*). Unlike in Indonesian, mentioning a single person's profession in English is **always mandatory** with **a/an** (*an architect*, *a nurse*).",
        "examples": [
          "My older sister is an anaesthetist at a hospital in Bandung.",
          "An angklung is a traditional musical instrument made of bamboo.",
          "Pak Hendra is a remarkably patient driving instructor."
        ]
      },
      {
        "label": "C",
        "headingId": "Plural form: no article (general) vs some (a number of/some)",
        "ruleId": "The plural form of **a/an** is **a plural noun with no article** when speaking generally about all members of that category. Use **some + plural noun** when meaning \"some / a number of\" (*a number of*) or \"only a portion, not all.\"",
        "examples": [
          "Ostriches are birds, even though they cannot fly.",
          "I bought some ripe mangoes from a stall near the station.",
          "Some pharmacies in this district stay open all night."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "General plural (without some)",
      "leftExample": "Orchids need humid air and filtered sunlight to thrive.",
      "rightLabel": "Some / a portion (some)",
      "rightExample": "My mother bought some orchids for our front veranda.",
      "noteId": "Without **some**, the sentence on the left talks about orchid plants in general. With **some**, the sentence on the right refers to specific orchid plants Mother bought."
    },
    "pitfall": {
      "wrong": "After graduating next June, Putri wants to become pharmacist.",
      "right": "After graduating next June, Putri wants to become a pharmacist.",
      "whyId": "Job titles for a single person in English never stand without an article; always add **a** or **an**."
    },
    "gaps": [
      {
        "s": "It took us almost ___ hour to clear customs because three flights landed together.",
        "a": "an",
        "o": [
          "a",
          "some",
          "the"
        ],
        "e": "The letter *h* in *hour* is not pronounced, so this word starts with a vowel sound and takes **an**.",
        "c": "You mean roughly sixty minutes."
      },
      {
        "s": "Bram's sister studied civil engineering, and now she works as ___.",
        "a": "a bridge inspector",
        "o": [
          "bridge inspector",
          "some bridge inspector",
          "an bridge inspector"
        ],
        "e": "Stating a singular profession must be preceded by **a/an**; the initial sound of *bridge* is a consonant, so it takes **a**."
      },
      {
        "s": "Every technician in the lab wears ___ uniform and safety goggles.",
        "a": "a",
        "o": [
          "an",
          "some",
          "many"
        ],
        "e": "*Uniform* starts with the consonant sound /juː/ (\"yu-\"), so it takes **a**, not *an*."
      },
      {
        "s": "___ have six legs, whereas spiders belong to a different class with eight.",
        "a": "Insects",
        "o": [
          "Some insects",
          "An insect",
          "The insect"
        ],
        "e": "Scientific statements that apply to all insects in general use a plural without an article (**Insects**) and the plural verb *have*."
      },
      {
        "s": "I'm stopping by the hardware shop to buy ___ light bulbs for the hallway.",
        "a": "some",
        "o": [
          "a",
          "an",
          "much"
        ],
        "e": "To mention a number of plural *countable* things (*light bulbs*) whose exact quantity is not specified, use **some**."
      },
      {
        "s": "Everyone trusts Ibu Ratna because she has always been ___ honest treasurer.",
        "a": "an",
        "o": [
          "a",
          "some",
          "very"
        ],
        "e": "*Honest* has a silent *h* (pronounced \"o-nist\"), so the correct article is **an**."
      },
      {
        "s": "___ on our street lost internet connection when a tree branch hit the cable.",
        "a": "Some houses",
        "o": [
          "Houses",
          "A house",
          "An house"
        ],
        "e": "Because only some houses on that street were affected (not houses in general), use **Some houses**.",
        "c": "Several houses lost connection, while others on the same street were fine."
      },
      {
        "s": "A dolphin is not a fish; scientifically, it is ___.",
        "a": "a mammal",
        "o": [
          "mammal",
          "some mammal",
          "an mammal"
        ],
        "e": "Classifying types of living things in the singular requires **a/an**: **a mammal**."
      },
      {
        "s": "Nita received ___ European research grant to study coastal mangroves.",
        "a": "a",
        "o": [
          "an",
          "some",
          "few"
        ],
        "e": "*European* starts with the consonant sound /j/ (\"yu-ro-pi-en\"), so the correct article is **a**."
      },
      {
        "s": "Both of my parents were ___ before they opened their catering business.",
        "a": "accountants",
        "o": [
          "an accountant",
          "some accountants",
          "the accountant"
        ],
        "e": "A plural subject (*Both of my parents*) is followed by a plural profession name without an article: **accountants**."
      },
      {
        "s": "What ___ thoughtful gift! Thank you so much for remembering my birthday.",
        "a": "a",
        "o": [
          "an",
          "some",
          "the"
        ],
        "e": "Exclamations of admiration with a singular *countable* noun (*gift*) use the pattern **What a/an ...!**."
      },
      {
        "s": "Most owls hunt at night, although ___ are active during the daytime.",
        "a": "some species",
        "o": [
          "species",
          "a species of",
          "every species"
        ],
        "e": "The contrast with *Most owls* indicates \"only some species,\" so it uses **some species** (+ *are*)."
      },
      {
        "s": "Is there ___ MRT station within walking distance of your new apartment?",
        "a": "an",
        "o": [
          "a",
          "some",
          "the"
        ],
        "e": "The abbreviation *MRT* is pronounced \"em-ar-ti\" (starting with the vowel sound /ɛ/), so it takes **an**.",
        "c": "You are asking if any station exists nearby; say \"M-R-T\" aloud."
      },
      {
        "s": "Wait — you can't turn right here because it's ___ one-way road.",
        "a": "a",
        "o": [
          "an",
          "some",
          "any"
        ],
        "e": "The word *one* starts with the consonant sound /w/ (\"wan\"), so it is preceded by **a**, not *an*."
      },
      {
        "s": "Galih peeled ___ avocado and mashed it on toasted sourdough bread.",
        "a": "an",
        "o": [
          "a",
          "some",
          "much"
        ],
        "e": "A single *avocado* is a *countable noun* starting with a vowel sound, so it takes **an**."
      }
    ],
    "fixes": [
      {
        "w": "My neighbour works as graphic designer for an advertising agency.",
        "r": "My neighbour works as a graphic designer for an advertising agency.",
        "e": "A singular profession after *works as* must take **a/an** (*a graphic designer*)."
      },
      {
        "w": "It is an honour to welcome our colleagues from Kuala Lumpur.",
        "r": "It is an honour to welcome our colleagues from Kuala Lumpur.",
        "e": "This sentence is already correct because *honour* has a silent *h*, so it takes **an**."
      },
      {
        "w": "Arik hopes to study robotics at an university in Munich.",
        "r": "Arik hopes to study robotics at a university in Munich.",
        "e": "*University* starts with the consonant sound /j/ (\"yu-\"), so change *an* to **a**."
      },
      {
        "w": "Some mangoes on that tree are already ripe enough to pick.",
        "r": "Some mangoes on that tree are already ripe enough to pick.",
        "e": "This sentence is already correct: **Some mangoes** refers to some of the mangoes on that tree."
      },
      {
        "w": "Bats are a mammals that navigate in the dark using sound.",
        "r": "Bats are mammals that navigate in the dark using sound.",
        "e": "Do not use **a** before plural nouns (*mammals*)."
      },
      {
        "w": "Would you like to be an architect when you finish high school?",
        "r": "Would you like to be an architect when you finish high school?",
        "e": "This sentence is already correct: the singular profession *architect* starts with a vowel sound and takes **an**."
      },
      {
        "w": "We waited for half a hour, but the shuttle bus never showed up.",
        "r": "We waited for half an hour, but the shuttle bus never showed up.",
        "e": "Because *hour* starts with a vowel sound (*h* is silent), the correct phrase is **half an hour**."
      },
      {
        "w": "Carrots and radishes are root vegetables.",
        "r": "Carrots and radishes are root vegetables.",
        "e": "This plural classification sentence is already correct without an article before *root vegetables*."
      }
    ],
    "builds": [
      {
        "sit": "Tell a new colleague what your father's profession is (civil engineer). (my father / be / civil engineer)",
        "t": "My father is a civil engineer."
      },
      {
        "sit": "Explain in class what kind of animal a komodo dragon is (giant lizard). (a komodo dragon / be / giant lizard)",
        "t": "A komodo dragon is a giant lizard."
      },
      {
        "sit": "Your train leaves in sixty minutes. State how much time remains. (we / still / have / hour / before departure)",
        "t": "We still have an hour before departure."
      },
      {
        "sit": "Not every museum here charges an entry fee; several are free. State this. (some / museums / in this city / be / free)",
        "t": "Some museums in this city are free."
      },
      {
        "sit": "Reza sent an application to a college in Europe. State what he did. (Reza / apply / to / European university)",
        "t": "Reza applied to a European university."
      },
      {
        "sit": "State the general fact that eagles belong to birds of prey. (eagles / be / birds of prey)",
        "t": "Eagles are birds of prey."
      },
      {
        "sit": "You bought several postcards at the souvenir stall. Say what you bought. (I / buy / some postcards / at the stall)",
        "t": "I bought some postcards at the stall."
      },
      {
        "sit": "Describe Pak Yusuf as a businessman who never cheats anyone. (Pak Yusuf / be / honest businessman)",
        "t": "Pak Yusuf is an honest businessman."
      }
    ]
  },
  {
    "unit": 72,
    "summaryId": "Use **a/an** when mentioning something for the first time or when it means \"one of many\" (the listener doesn't know exactly which one). Use **the** when both the speaker and the listener **already know** the specific object, place, or person being referred to.",
    "points": [
      {
        "label": "A",
        "headingId": "First mention (a/an) vs subsequent mention (the)",
        "ruleId": "When introducing a new object into the conversation, use **a/an**. When the same object is mentioned again, change it to **the** because the listener already understands which object is being referred to.",
        "examples": [
          "I bought a shirt and a belt yesterday. The shirt fits well, but the belt is too long.",
          "A courier left a parcel on the porch, so my sister brought the parcel inside."
        ]
      },
      {
        "label": "B",
        "headingId": "One of many (a/an) vs clear in the situation (the)",
        "ruleId": "Use **the** when the situational context immediately makes it clear which one is meant, such as parts of a room/house (**the door**, **the floor**, **the ceiling**, **the roof**, **the kitchen**, **the light**) or specific staff in a place (**the manager**, **the airport**, **the station**). Use **a/an** if there are many choices and it is not yet specific.",
        "examples": [
          "It's quite warm in here — could you turn on the ceiling fan?",
          "Let's look for a bench in the shade where we can rest.",
          "Our order was missing two dishes, so we politely told the waiter."
        ]
      },
      {
        "label": "C",
        "headingId": "Common daily services: the bank, the post office, the doctor",
        "ruleId": "We commonly use **the** with service institutions or medical professionals we usually go to (**the bank**, **the post office**, **the doctor**, **the dentist**) when referring to our regular/local service, and use **a/an** when asking about the existence of one nearby.",
        "examples": [
          "Siska has terrible toothache, so she's gone to the dentist.",
          "I need to go to the bank before lunch to replace my debit card.",
          "Excuse me, is there a bank or an ATM near this exit?"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "a / an (not specific / any one)",
      "leftExample": "Excuse me, is there a pharmacy near this hotel?",
      "rightLabel": "the (already clear which one)",
      "rightExample": "I'm walking to the pharmacy to pick up my mother's medicine.",
      "noteId": "The sentence on the left asks if there is a pharmacy (any pharmacy) near the hotel. The sentence on the right uses **the pharmacy** because it refers to the specific pharmacy where Mother's prescription was filled."
    },
    "pitfall": {
      "wrong": "Don't sit on a floor — your clean trousers will get dusty.",
      "right": "Don't sit on the floor — your clean trousers will get dusty.",
      "whyId": "In a room, there is only one floor that we clearly mean together, so always use **the floor** (the same goes for **the ceiling**, **the door**, **the roof**)."
    },
    "gaps": [
      {
        "s": "We stayed at a cosy homestay in Malang. ___ was run by a retired couple.",
        "a": "The homestay",
        "o": [
          "A homestay",
          "Homestay",
          "Some homestay"
        ],
        "e": "Because the homestay was already introduced in the first sentence, the second mention uses **The**."
      },
      {
        "s": "Could you please switch off ___ before you leave the meeting room?",
        "a": "the light",
        "o": [
          "a light",
          "light",
          "some light"
        ],
        "e": "The meeting room light is already clear in the situation, so it uses **the light**.",
        "c": "Everyone is leaving the room and one main switch controls its lamp."
      },
      {
        "s": "I just moved to Kemang last week. Is there ___ good laundry shop nearby?",
        "a": "a",
        "o": [
          "the",
          "an",
          "some"
        ],
        "e": "The asker doesn't know any store and is asking \"is there one\" → use **a**."
      },
      {
        "s": "Dito won't be in class this morning; his mother took him to ___ for his fever.",
        "a": "the doctor",
        "o": [
          "doctor",
          "some doctor",
          "doctors"
        ],
        "e": "The idiomatic expression for seeing a doctor is *go to / take somebody to* **the doctor**."
      },
      {
        "s": "Watch your step! Someone spilled iced coffee on ___ near the lift.",
        "a": "the floor",
        "o": [
          "a floor",
          "floor",
          "floors"
        ],
        "e": "The floor near the elevator is specific in the context of that building, so it requires **the floor**."
      },
      {
        "s": "My watch strap snapped, so I'm looking for ___ shop that repairs watches.",
        "a": "a",
        "o": [
          "the",
          "an",
          "any of"
        ],
        "e": "The speaker is looking for any shop that can repair their watch → **a shop**.",
        "c": "You do not have any particular shop in mind yet."
      },
      {
        "s": "What time should we leave for ___ if our flight to Medan boards at six?",
        "a": "the airport",
        "o": [
          "an airport",
          "airport",
          "some airport"
        ],
        "e": "The departure airport of a city is specific to both the speaker and the listener: **the airport**."
      },
      {
        "s": "Heavy rain made a loud drumming sound on ___ of our cabin all night.",
        "a": "the roof",
        "o": [
          "a roof",
          "roof",
          "an roof"
        ],
        "e": "A cabin has only one roof that is clearly meant, so we use **the roof**."
      },
      {
        "s": "Nadia ordered a chicken wrap and a mango smoothie, but ___ was far too sweet.",
        "a": "the smoothie",
        "o": [
          "a smoothie",
          "smoothie",
          "some smoothie"
        ],
        "e": "The drink was just mentioned (*a mango smoothie*), so the second mention uses **the smoothie**."
      },
      {
        "s": "If the air conditioner in your room is leaking, please inform ___ at reception.",
        "a": "the receptionist",
        "o": [
          "a receptionist of",
          "receptionist",
          "some receptionists"
        ],
        "e": "The receptionist at the hotel where you are staying is clear in that context → **the receptionist**."
      },
      {
        "s": "Would you like ___ cashew cookie with your afternoon tea?",
        "a": "a",
        "o": [
          "the",
          "an",
          "some"
        ],
        "e": "Offering a cookie from a jar of cookies to a guest uses **a** (*one of many*).",
        "c": "You are holding out a jar full of cookies to your guest."
      },
      {
        "s": "Where's Pak Hadi? — He's in ___ fixing the leaking tap.",
        "a": "the kitchen",
        "o": [
          "a kitchen",
          "kitchen",
          "some kitchen"
        ],
        "e": "The kitchen in the house being discussed is clear to both parties: **the kitchen**."
      },
      {
        "s": "I need to stop at ___ after lunch to mail these signed documents.",
        "a": "the post office",
        "o": [
          "post office",
          "a post office of",
          "some post office"
        ],
        "e": "The usual public post office uses **the post office**."
      },
      {
        "s": "We hired ___ local guide in Toraja so we could learn more about village traditions.",
        "a": "a",
        "o": [
          "the",
          "an",
          "some"
        ],
        "e": "Introducing someone for the first time to the listener uses **a** (*a local guide*).",
        "c": "This is the first time you mention the guide to your friend."
      },
      {
        "s": "I put my train ticket inside my notebook, and now I can't find ___!",
        "a": "the notebook",
        "o": [
          "a notebook",
          "notebook",
          "some notebook"
        ],
        "e": "The specific notebook mentioned at the beginning of the sentence is referred back to with **the notebook**."
      }
    ],
    "fixes": [
      {
        "w": "Please wipe your muddy shoes on a doormat before coming in.",
        "r": "Please wipe your muddy shoes on the doormat before coming in.",
        "e": "The doormat in front of the entrance is specific in the situation, so use **the doormat**."
      },
      {
        "w": "Excuse me, is there a cash machine near the north entrance?",
        "r": "Excuse me, is there a cash machine near the north entrance?",
        "e": "This sentence is correct: **a cash machine** asks for the existence of an ATM (any ATM) near the north entrance (**the north entrance**)."
      },
      {
        "w": "We watched a thriller last night, and a thriller kept us guessing until the end.",
        "r": "We watched a thriller last night, and the thriller kept us guessing until the end.",
        "e": "When the same movie is mentioned a second time, change *a thriller* to **the thriller**."
      },
      {
        "w": "Bagas took a taxi to the station because it was pouring with rain.",
        "r": "Bagas took a taxi to the station because it was pouring with rain.",
        "e": "This sentence is correct: **a taxi** (any taxi on the street) and **the station** (the clear departure station)."
      },
      {
        "w": "Look — there's a gecko right in the middle of a ceiling!",
        "r": "Look — there's a gecko right in the middle of the ceiling!",
        "e": "A room has only one clearly visible ceiling, so it requires **the ceiling**."
      },
      {
        "w": "Someday I'd love to rent a cottage with a view of the valley.",
        "r": "Someday I'd love to rent a cottage with a view of the valley.",
        "e": "This sentence is correct: *a cottage* refers to any dream cottage (not yet specific)."
      },
      {
        "w": "Our water heater broke down, so we had to call technician.",
        "r": "Our water heater broke down, so we had to call a technician.",
        "e": "*Technician* is a singular countable noun (one technician being called), so it requires **a**."
      },
      {
        "w": "Have you locked the back gate, or is it still open?",
        "r": "Have you locked the back gate, or is it still open?",
        "e": "This sentence is correct because the back gate of the house is clear to both the speaker and the listener (**the back gate**)."
      }
    ],
    "builds": [
      {
        "sit": "Cold wind is blowing into the office. Ask your colleague politely to shut the window. (could / you / please / close / window)",
        "t": "Could you please close the window?"
      },
      {
        "sit": "You are driving in an unfamiliar town and need fuel. Ask a local resident. (be / there / petrol station / near here)",
        "t": "Is there a petrol station near here?"
      },
      {
        "sit": "Tell a visitor that Mr Darmawan is currently behind the house in the garden. (he / be / out / in / garden)",
        "t": "He is out in the garden.",
        "v": [
          "He's out in the garden."
        ]
      },
      {
        "sit": "You chipped a tooth and have an appointment tomorrow. Tell your boss. (I / have to / go / to / dentist / tomorrow)",
        "t": "I have to go to the dentist tomorrow."
      },
      {
        "sit": "You mentioned a novel earlier; now add that that novel won an award. (the novel / win / national prize)",
        "t": "The novel won a national prize."
      },
      {
        "sit": "A guest wants to speak to the person running the restaurant. Offer to get them. (I / will / call / manager / for you)",
        "t": "I will call the manager for you.",
        "v": [
          "I'll call the manager for you."
        ]
      },
      {
        "sit": "The front of the café is noisy, so suggest finding any empty table at the back. (let's / look for / table / at the back)",
        "t": "Let's look for a table at the back.",
        "v": [
          "Let us look for a table at the back."
        ]
      },
      {
        "sit": "Your train departs soon. Tell your family it is time to head to the train station. (we / should / leave / for / station / now)",
        "t": "We should leave for the station now."
      }
    ]
  },
  {
    "unit": 73,
    "summaryId": "Use **the** for things that are **unique** in the world or in a specific context (such as **the sun**, **the internet**, **the capital**), as well as in fixed expressions like **the same** and **the cinema**. Conversely, general meal times (**breakfast**, **lunch**, **dinner**), **space** (outer space), and **noun + number** patterns (**Gate 14**, **Room 308**) do not use **the**.",
    "points": [
      {
        "label": "A",
        "headingId": "Only one: the sun, the earth, the capital, space vs the space",
        "ruleId": "We use **the** for something that is one of a kind: **the sun**, **the moon**, **the earth**, **the world**, **the sky**, **the sea**, **the ground**, **the environment**, **the internet**, **the equator**, **the capital of ...**, **the end of ...**. However, **space** meaning outer space does **not** take *the* (*satellites in space*), whereas **the space** means a specific area or gap.",
        "examples": [
          "Pontianak lies directly on the equator.",
          "Single-use plastics harm both the environment and the sea.",
          "Astronauts train for years before working in space."
        ]
      },
      {
        "label": "B",
        "headingId": "the same, the cinema/theatre, the radio vs TV",
        "ruleId": "The word **same** must be preceded by **the** (**the same**, *at the same time*). We also say **go to the cinema / the theatre** and **listen to the radio**. Conversely, **TV / television** does not take *the* for broadcasting (*watch TV*), and only takes **the TV** when referring to the physical device (*turn off the TV*).",
        "examples": [
          "Wulan and I were born on the same day in October.",
          "My uncle still listens to the radio while tending his orchids.",
          "We rarely watch television on weekday evenings."
        ]
      },
      {
        "label": "C",
        "headingId": "Meal times: breakfast, lunch, dinner",
        "ruleId": "Do not use *the* before **breakfast**, **lunch**, or **dinner** in general (*What did you have for lunch?*). Use **a/an** if there is an adjective (*a big breakfast*), and use **the** only when referring to a specific meal.",
        "examples": [
          "I usually have sliced papaya and eggs for breakfast.",
          "We stopped at a roadside stall for a quick lunch.",
          "The dinner hosted for the visiting delegates was outstanding."
        ]
      },
      {
        "label": "D",
        "headingId": "Noun + number: Gate 14, Platform 3, Room 308",
        "ruleId": "Do not use *the* before **Noun + Number** patterns such as **Gate 14**, **Platform 3**, **Room 308**, **page 42**, or **Size 41**.",
        "examples": [
          "Passengers flying to Balikpapan should board through Gate 9.",
          "Please check the chart at the bottom of page 64."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Without the (in space / watch TV / dinner)",
      "leftExample": "During dinner, we watched a documentary on TV about life in space.",
      "rightLabel": "With the (the space / the TV / the same)",
      "rightExample": "Please turn down the TV — we're sitting in the same small room.",
      "noteId": "**dinner** (general meal time), **TV** (broadcasting), and **space** (outer space) stand without *the*, while **the TV** (electronic device), **the space** (physical gap), and **the same** must take **the**."
    },
    "pitfall": {
      "wrong": "Dian and I graduated from university in same year.",
      "right": "Dian and I graduated from university in the same year.",
      "whyId": "In English, the word **same** cannot stand alone without **the**; always say **the same** (*the same year*, *the same idea*)."
    },
    "gaps": [
      {
        "s": "Nairobi is ___ of Kenya and an important economic hub in East Africa.",
        "a": "the capital",
        "o": [
          "a capital",
          "capital",
          "some capital"
        ],
        "e": "A country has one main capital, so we use **the capital (of ...)**."
      },
      {
        "s": "Both express trains pulled into Gambir at ___ moment.",
        "a": "the same",
        "o": [
          "same",
          "a same",
          "one same"
        ],
        "e": "The word *same* must always be preceded by **the**: **the same moment**."
      },
      {
        "s": "What did you have for ___ before heading to campus this morning?",
        "a": "breakfast",
        "o": [
          "the breakfast",
          "a breakfast",
          "some breakfasts"
        ],
        "e": "Everyday meal times (*breakfast*, *lunch*, *dinner*) are used without *the* or *a*."
      },
      {
        "s": "Excuse me, my boarding pass says ___ — is it down this corridor?",
        "a": "Gate 14",
        "o": [
          "the Gate 14",
          "a Gate 14",
          "Gate the 14"
        ],
        "e": "The **noun + number** pattern (*Gate 14*, *Platform 2*) never takes *the*."
      },
      {
        "s": "Engineers launched an infrared telescope to study distant stars in ___.",
        "a": "space",
        "o": [
          "the space",
          "a space",
          "spaces"
        ],
        "e": "When meaning \"outer space\", the word **space** stands alone without *the*."
      },
      {
        "s": "I tried to parallel park between two vans, but ___ was too tight.",
        "a": "the space",
        "o": [
          "space",
          "an space",
          "spaces"
        ],
        "e": "A specific empty space or parking gap uses **the space**."
      },
      {
        "s": "Look up at ___ — those dark purple clouds mean a storm is approaching.",
        "a": "the sky",
        "o": [
          "sky",
          "a sky",
          "some sky"
        ],
        "e": "*Sky* is a unique natural object in our world that takes **the** (**the sky**)."
      },
      {
        "s": "Do you fancy going to ___ tonight? That new historical film just came out.",
        "a": "the cinema",
        "o": [
          "cinema",
          "cinemas",
          "a cinema of"
        ],
        "e": "The expression for going out to watch a movie uses **go to the cinema**."
      },
      {
        "s": "Is there anything worth watching on ___ tonight, or should we play board games?",
        "a": "TV",
        "o": [
          "the TV",
          "a TV",
          "some TV"
        ],
        "e": "To refer to a television show or broadcast, use **on TV** or *watch TV* without *the*.",
        "c": "You are asking about broadcast programmes, not an object sitting on top of the television."
      },
      {
        "s": "Could someone unplug ___ before the thunderstorm gets worse?",
        "a": "the television",
        "o": [
          "television",
          "a television",
          "televisions"
        ],
        "e": "Since the device being unplugged is the physical TV at home, use **the television**.",
        "c": "You mean the physical appliance plugged into the wall socket."
      },
      {
        "s": "Freelancers on this project submit their invoices at ___ of each month.",
        "a": "the end",
        "o": [
          "end",
          "an end",
          "some end"
        ],
        "e": "The end of a specific period always uses **the end of ...**."
      },
      {
        "s": "After trekking for four hours, we stopped at a hillside café for ___.",
        "a": "a hearty lunch",
        "o": [
          "hearty lunch",
          "the hearty lunches",
          "an hearty lunch"
        ],
        "e": "If a meal name is preceded by an adjective (*hearty*), add **a/an**: **a hearty lunch**."
      },
      {
        "s": "Your interview panel is waiting on the third floor in ___.",
        "a": "Room 308",
        "o": [
          "the Room 308",
          "a Room 308",
          "Room the 308"
        ],
        "e": "The **Room + number** pattern (*Room 308*) is not preceded by the article *the* or *a*."
      },
      {
        "s": "Even remote island villages can now access ___ via satellite.",
        "a": "the internet",
        "o": [
          "internet",
          "an internet",
          "internets"
        ],
        "e": "The global internet network is only one main system, so it uses **the internet**."
      },
      {
        "s": "Every morning on the toll road, Pak Lukman listens to news bulletins on ___.",
        "a": "the radio",
        "o": [
          "radio",
          "radios",
          "a radio of"
        ],
        "e": "Unlike *watch TV*, listening to the radio broadcast uses **the**: *listen to* **the radio**."
      }
    ],
    "fixes": [
      {
        "w": "Your backpack is same colour as mine!",
        "r": "Your backpack is the same colour as mine!",
        "e": "The word *same* must be preceded by **the** (**the same colour**)."
      },
      {
        "w": "The earth revolves around the sun once every year.",
        "r": "The earth revolves around the sun once every year.",
        "e": "This sentence is correct because both **the earth** and **the sun** are celestial bodies that are one of a kind."
      },
      {
        "w": "Please study the diagram at the top of the page 27.",
        "r": "Please study the diagram at the top of page 27.",
        "e": "The **noun + number** pattern (**page 27**) does not take *the*."
      },
      {
        "w": "More than six hundred people have travelled into space.",
        "r": "More than six hundred people have travelled into space.",
        "e": "This sentence is correct: **space** (= outer space) does not use *the*."
      },
      {
        "w": "We usually eat the dinner together around seven in the evening.",
        "r": "We usually eat dinner together around seven in the evening.",
        "e": "Everyday meal names (**dinner**) are used without *the*."
      },
      {
        "w": "The lunch they served at the conference was surprisingly tasty.",
        "r": "The lunch they served at the conference was surprisingly tasty.",
        "e": "This sentence is correct because **The lunch** here refers specifically to the lunch served at that conference."
      },
      {
        "w": "Excuse me, do you have these running shoes in the Size 42?",
        "r": "Excuse me, do you have these running shoes in Size 42?",
        "e": "Remove *the* before the noun + size number pattern (**Size 42**)."
      },
      {
        "w": "Planting coastal mangroves helps protect the environment.",
        "r": "Planting coastal mangroves helps protect the environment.",
        "e": "This sentence is correct: the global environment is called **the environment**."
      }
    ],
    "builds": [
      {
        "sit": "You and Ratih made identical errors on question five. State this using \"same\". (we / make / same mistake)",
        "t": "We made the same mistake."
      },
      {
        "sit": "Ask your housemate what they ate this morning using \"breakfast\". (what / you / eat / for breakfast)",
        "t": "What did you eat for breakfast?"
      },
      {
        "sit": "Announce that the Surabaya train departs from track number three. (the Surabaya train / leave / from / Platform 3)",
        "t": "The Surabaya train leaves from Platform 3."
      },
      {
        "sit": "State the geographical fact that Tokyo is Japan's capital city. (Tokyo / be / capital / of Japan)",
        "t": "Tokyo is the capital of Japan."
      },
      {
        "sit": "Nobody is watching the TV set, so tell your brother he can switch it off. (you / can / turn off / TV / now)",
        "t": "You can turn off the TV now."
      },
      {
        "sit": "Explain that billions of stars exist out in outer space. (there / be / billions of stars / in space)",
        "t": "There are billions of stars in space."
      },
      {
        "sit": "Invite a friend to watch a stage play this Saturday. (shall / we / go / to / theatre / on Saturday)",
        "t": "Shall we go to the theatre on Saturday?"
      },
      {
        "sit": "Dry leaves fell from the mango tree onto the ground below. Describe this. (dry leaves / cover / ground)",
        "t": "Dry leaves covered the ground."
      }
    ]
  },
  {
    "unit": 74,
    "summaryId": "Institution words like **school**, **university**, **hospital**, **prison**, and **church** are used **without the** when we think of their **primary purpose** (studying, receiving medical care, serving a sentence, worshiping). Conversely, use **the** when referring to the **physical building** or visiting for other reasons; meanwhile, **bed**, **work**, and **home** follow fixed patterns without *the*.",
    "points": [
      {
        "label": "A",
        "headingId": "school, university, college: studying (without the) vs. building (with the)",
        "ruleId": "Students go **to school** / **to university** and are **at school** / **at university** (without *the*). However, parents or visitors going to the school/campus building go **to the school** / **to the university**.",
        "examples": [
          "Kiran rides her bicycle to school every weekday.",
          "Kiran's father went to the school to speak with her homeroom teacher.",
          "After leaving school, Bayu hopes to study architecture at university."
        ]
      },
      {
        "label": "B",
        "headingId": "hospital, prison, church: primary function vs. visiting",
        "ruleId": "In British English, hospitalized patients are **in hospital** (*taken to hospital*), inmates are **in prison**, and churchgoers go **to church** (without *the*). When visiting as a guest, visitor, or building technician, use **the**: **to the hospital**, **at the prison**, **the church**.",
        "examples": [
          "Pak Anwar is still in hospital recovering from knee surgery.",
          "Tika brought fresh fruit to the hospital to cheer Pak Anwar up.",
          "The fraudster was sent to prison for five years."
        ]
      },
      {
        "label": "C",
        "headingId": "bed, work, and home (without the!)",
        "ruleId": "We say **go to bed** / **be in bed** (sleeping/resting), **go to work** / **be at work** / **finish work** (working), and **go home** / **arrive home** / **stay at home** (without *the*, and without *to* before *home* after movement verbs!). Use **the bed** only for the physical piece of furniture.",
        "examples": [
          "I was exhausted, so I went straight to bed at nine.",
          "What time do you usually finish work on Fridays?",
          "Let's go home before the evening downpour starts."
        ]
      },
      {
        "label": "D",
        "headingId": "at sea vs. the sea",
        "ruleId": "**go to sea** and **be at sea** (without *the*) mean being away on a voyage, whereas **the sea** refers to the natural body of water (*swim in the sea*, *near the sea*).",
        "examples": [
          "The crew spent twenty days at sea during the cargo voyage.",
          "We rented a wooden cottage overlooking the sea."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Without the (primary purpose of an institution)",
      "leftExample": "Aldi fractured his wrist during training and was taken to hospital.",
      "rightLabel": "With the (visiting the building)",
      "rightExample": "Aldi's teammates went to the hospital after practice to visit him.",
      "noteId": "Aldi was taken **to hospital** as a patient for medical treatment, while his teammate went **to the hospital** as a visitor to the hospital building."
    },
    "pitfall": {
      "wrong": "After working overtime, Gilang took the commuter train to home.",
      "right": "After working overtime, Gilang took the commuter train home.",
      "whyId": "After movement verbs (*go*, *come*, *get*, *walk*, *drive*, *take ...*), the word **home** is used directly **without the preposition to** and **without the**."
    },
    "gaps": [
      {
        "s": "At what age do children in your country usually start ___?",
        "a": "school",
        "o": [
          "the school",
          "a school of",
          "to the school"
        ],
        "e": "Starting education as a pupil is expressed as *start* **school** without *the*."
      },
      {
        "s": "Ibu Mira drove ___ at noon to pick up her son's exam report.",
        "a": "to the school",
        "o": [
          "to school",
          "at school",
          "school"
        ],
        "e": "Mira's mother came to the school building as a parent (not attending as a student), so she used **to the school**.",
        "c": "Ibu Mira is a parent visiting briefly for an administrative errand."
      },
      {
        "s": "Remember to set your morning alarm before you go ___.",
        "a": "to bed",
        "o": [
          "to the bed",
          "in the bed",
          "the bed"
        ],
        "e": "Going to bed is always expressed as **go to bed** without *the*."
      },
      {
        "s": "I laid your ironed batik shirt neatly on ___.",
        "a": "the bed",
        "o": [
          "bed",
          "to bed",
          "a bed of"
        ],
        "e": "Since it refers to the physical bed furniture used for placing clothes, use **the bed**.",
        "c": "You are talking about the piece of furniture in the bedroom."
      },
      {
        "s": "Uncle Darto had minor surgery yesterday and is still ___ for observation.",
        "a": "in hospital",
        "o": [
          "to hospital",
          "on the hospital",
          "at hospital"
        ],
        "e": "In *Grammar in Use* patterns, inpatients receiving treatment are **in hospital**."
      },
      {
        "s": "Excuse me, does Bus 4B stop near ___? I'm visiting a colleague in Ward 6.",
        "a": "the hospital",
        "o": [
          "hospital",
          "hospitals",
          "to hospital"
        ],
        "e": "A visitor asking for the location of the hospital building uses **the hospital**."
      },
      {
        "s": "It's getting really late — we ought to go ___ now.",
        "a": "home",
        "o": [
          "to home",
          "to the home",
          "at home"
        ],
        "e": "The expression for going back after *go* is **go home** (without *to* and without *the*)."
      },
      {
        "s": "Ever since her company moved offices, Nisa has been working from ___ on Mondays.",
        "a": "home",
        "o": [
          "the home",
          "to home",
          "at the home"
        ],
        "e": "Working from home is expressed by the fixed phrase **work from home** without *the*."
      },
      {
        "s": "Damar had a migraine, so his supervisor let him leave ___ early.",
        "a": "work",
        "o": [
          "the work",
          "a work",
          "from the work"
        ],
        "e": "Leaving for, being at, or leaving work uses **work** without *the* (*go to work*, *at work*, *leave work*)."
      },
      {
        "s": "Every Sunday morning, Greta and her family go ___ together.",
        "a": "to church",
        "o": [
          "to the church",
          "at the church",
          "church"
        ],
        "e": "Going to church to worship uses **go to church** without *the*.",
        "c": "They attend the morning worship service."
      },
      {
        "s": "Carpenters erected scaffolding around ___ to restore its wooden roof.",
        "a": "the church",
        "o": [
          "church",
          "to church",
          "churches"
        ],
        "e": "The carpenter is repairing the physical building, so he uses **the church**."
      },
      {
        "s": "My niece wants to go ___ to study food science after graduating.",
        "a": "to university",
        "o": [
          "to the university",
          "at university",
          "in university"
        ],
        "e": "Pursuing higher education generally is expressed as **go to university** without *the*.",
        "c": "She is talking about higher education in general, not walking to a campus building."
      },
      {
        "s": "Anyone convicted of counterfeiting banknotes can be sent ___ for years.",
        "a": "to prison",
        "o": [
          "to the prison",
          "in the prison",
          "at prison"
        ],
        "e": "Being sent to prison as a punishment uses **send (somebody) to prison** without *the*."
      },
      {
        "s": "Yusuf's grandfather was a ship's engineer who spent months ___ at a time.",
        "a": "at sea",
        "o": [
          "at the sea",
          "in sea",
          "on sea"
        ],
        "e": "Being on a voyage on a ship is expressed by the fixed phrase **at sea** without *the*."
      },
      {
        "s": "The water in ___ around Derawan was crystal clear this morning.",
        "a": "the sea",
        "o": [
          "sea",
          "a sea",
          "at sea"
        ],
        "e": "Referring to seawater as a physical natural landscape always uses **the sea**."
      }
    ],
    "fixes": [
      {
        "w": "Rendy was so tired that he went to the bed at half past eight.",
        "r": "Rendy was so tired that he went to bed at half past eight.",
        "e": "Going to bed is always expressed as **go to bed** (without *the*)."
      },
      {
        "w": "Are you staying at home tonight, or are you meeting friends out?",
        "r": "Are you staying at home tonight, or are you meeting friends out?",
        "e": "This sentence is correct: staying at home uses **stay at home** without *the*."
      },
      {
        "w": "What time do you usually arrive at the work in the morning?",
        "r": "What time do you usually arrive at work in the morning?",
        "e": "The place of work activity is called **at work** without *the*."
      },
      {
        "w": "A journalist went to the prison to interview the warden about reforms.",
        "r": "A journalist went to the prison to interview the warden about reforms.",
        "e": "This sentence is correct: the journalist came as a visitor to the prison building (**to the prison**), not as an inmate."
      },
      {
        "w": "It began to drizzle while we were walking to home from the market.",
        "r": "It began to drizzle while we were walking home from the market.",
        "e": "The movement verb *walk* is followed directly by **home** without the preposition *to*."
      },
      {
        "w": "We love jogging along the coastal path beside the sea.",
        "r": "We love jogging along the coastal path beside the sea.",
        "e": "This sentence is correct because the sea as a natural landscape uses **the sea**."
      },
      {
        "w": "Both of Sari's children are still at the school; the elder one is fourteen.",
        "r": "Both of Sari's children are still at school; the elder one is fourteen.",
        "e": "This means both children are still school students, so use **at school** without *the*."
      },
      {
        "w": "Please don't put your wet towel on the bed!",
        "r": "Please don't put your wet towel on the bed!",
        "e": "This sentence is correct because it refers to the physical bed (**on the bed**)."
      }
    ],
    "builds": [
      {
        "sit": "It is late and you are ready to sleep. Tell your family. (I / be / going / to bed / now)",
        "t": "I am going to bed now.",
        "v": [
          "I'm going to bed now."
        ]
      },
      {
        "sit": "Ask your new neighbour what time she finishes her job each day. (what time / you / finish / work)",
        "t": "What time do you finish work?"
      },
      {
        "sit": "Your brother has a bad cough, so advise him not to go out today. (you / should / stay / at home / today)",
        "t": "You should stay at home today."
      },
      {
        "sit": "Explain that Mrs Susanti visited her son's school building to see his teacher. (she / go / to / school / to meet / his teacher)",
        "t": "She went to the school to meet his teacher."
      },
      {
        "sit": "State that Vino intends to continue to higher education after high school. (Vino / want / to go / to university)",
        "t": "Vino wants to go to university."
      },
      {
        "sit": "Sunset is approaching, so suggest walking back home before dark. (let's / walk / home / before dark)",
        "t": "Let's walk home before dark.",
        "v": [
          "Let us walk home before dark."
        ]
      },
      {
        "sit": "Tell your sister that the cat is currently napping on top of the bed. (the cat / be / sleeping / on / bed)",
        "t": "The cat is sleeping on the bed.",
        "v": [
          "The cat's sleeping on the bed."
        ]
      },
      {
        "sit": "Say that storms pose danger to fishermen during voyages out on the ocean. (storms / be / dangerous / for fishermen / at sea)",
        "t": "Storms are dangerous for fishermen at sea."
      }
    ]
  },
  {
    "unit": 75,
    "summaryId": "When talking about objects, people, or abstract concepts **in general**, do not use **the** before plural nouns or uncountable nouns. We only use **the** when those nouns refer to a specific group or quantity.",
    "points": [
      {
        "label": "A",
        "headingId": "Talking generally: no the",
        "ruleId": "Plural countable nouns and uncountable nouns **do not take the** when their meaning is general: *Elephants have great memories*, *Clean water saves lives*, *Honesty matters*.",
        "examples": [
          "Dolphins communicate with one another using clicks and whistles.",
          "Too much caffeine late in the afternoon can disrupt sleep.",
          "Patience is essential when teaching young children."
        ]
      },
      {
        "label": "B",
        "headingId": "General (no the) vs Specific (with the)",
        "ruleId": "Compare a general statement without *the* (*Sugar is sweet*) with a specific reference using **the** (*Can you pass the sugar?* = the sugar on this table). As soon as an object or person is limited to a specific situation, add **the**.",
        "examples": [
          "Nurses work demanding shifts, and the nurses in this ward have been so kind.",
          "Coffee grows well in highlands, and the coffee from Gayo is especially aromatic."
        ]
      },
      {
        "label": "C",
        "headingId": "Descriptive categories & the word \"most\" (no the!)",
        "ruleId": "General category phrases like *classical music*, *Indonesian cuisine*, or *maritime history* stay **without the** (unless made specific with the *the ... of ...* pattern, for example, *the history of Srivijaya*). Also, for the general meaning of \"most / the majority of,\" use **Most ...**, never *The most ...*!",
        "examples": [
          "My uncle loves reading books about Southeast Asian history.",
          "Most street vendors here now accept digital wallet payments.",
          "Most paper is made from wood pulp or recycled fibres."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "No the (in general)",
      "leftExample": "Children need plenty of outdoor play to grow up healthy.",
      "rightLabel": "Use the (specific group)",
      "rightExample": "The house has gone suspiciously quiet — where are the children?",
      "noteId": "**Children** (without *the*) talks about children in the world generally, whereas **the children** refers to specific children known to the speaker (for example, the children in that house)."
    },
    "pitfall": {
      "wrong": "The most commuters prefer taking the train when it rains.",
      "right": "Most commuters prefer taking the train when it rains.",
      "whyId": "When stating \"most / the majority of\" in general, the word **most** stands directly before the noun without *the* (**Most commuters**, **Most people**)."
    },
    "gaps": [
      {
        "s": "___ can survive for days without drinking water in scorching deserts.",
        "a": "Camels",
        "o": [
          "The camels",
          "A camel of",
          "Some camel"
        ],
        "e": "Biological facts about camels as a whole use the plural form without *the* (**Camels**)."
      },
      {
        "s": "Could you pass me ___? This porridge needs a pinch more seasoning.",
        "a": "the pepper",
        "o": [
          "pepper",
          "a pepper of",
          "peppers"
        ],
        "e": "The pepper being asked for is on the dining table in front of them, making it specific: **the pepper**.",
        "c": "There is a pepper shaker right next to your friend's plate."
      },
      {
        "s": "Dentists warn that consuming too much ___ damages tooth enamel.",
        "a": "sugar",
        "o": [
          "the sugar",
          "a sugar",
          "sugars"
        ],
        "e": "Sugar is generally uncountable and does not take *the* (**sugar**)."
      },
      {
        "s": "___ university students nowadays submit their assignments online.",
        "a": "Most",
        "o": [
          "The most",
          "A most",
          "Most of"
        ],
        "e": "For the general meaning of \"most university students,\" use **Most** directly before *university students* (*Most of* is incorrect without *the/these*)."
      },
      {
        "s": "Have you fed ___ in the courtyard pond yet today?",
        "a": "the fish",
        "o": [
          "fish",
          "a fish",
          "most fish"
        ],
        "e": "The specific fish in the yard pond are referred to with **the fish**.",
        "c": "You are referring to your family's koi pond."
      },
      {
        "s": "Since becoming a vegetarian, Laras has stopped eating ___.",
        "a": "meat",
        "o": [
          "the meat",
          "a meat",
          "meats"
        ],
        "e": "Meat in general is stated without *the* (**meat**)."
      },
      {
        "s": "___ we bought at the morning market made a rich, tender rendang.",
        "a": "The beef",
        "o": [
          "Beef",
          "A beef",
          "Beefs"
        ],
        "e": "The clause *we bought at the morning market* narrows the beef down to being specific → **The beef**."
      },
      {
        "s": "Ayu is passionate about ___ and collects handwoven cloths from Sumba.",
        "a": "traditional textiles",
        "o": [
          "the traditional textiles",
          "a traditional textile",
          "traditional textile"
        ],
        "e": "Interest in a general category of objects uses the plural form without *the*: **traditional textiles**."
      },
      {
        "s": "___ on the fifth floor complained that the corridor lights were flickering.",
        "a": "The tenants",
        "o": [
          "Tenants",
          "A tenant",
          "The tenant of"
        ],
        "e": "The residents in question are limited to the fifth floor of the building, so they use **The tenants**.",
        "c": "You are talking about a specific apartment building."
      },
      {
        "s": "___ between islands has become easier thanks to faster ferries.",
        "a": "Travel",
        "o": [
          "The travel",
          "A travel",
          "Travels"
        ],
        "e": "*Travel* as the general activity of traveling is uncountable and stands without *the*."
      },
      {
        "s": "___ people feel sleepy after eating a heavy midday meal.",
        "a": "Most",
        "o": [
          "The most",
          "Most of",
          "Every"
        ],
        "e": "Use **Most people** (without *the* and without *of*) to mean \"most people.\""
      },
      {
        "s": "Did you like ___ the band played at Aditya's wedding reception?",
        "a": "the music",
        "o": [
          "music",
          "a music",
          "musics"
        ],
        "e": "The music played specifically at Aditya's reception is specific, so it uses **the music**."
      },
      {
        "s": "___ cannot buy genuine trust or lifelong friendship.",
        "a": "Money",
        "o": [
          "The money",
          "A money",
          "Moneys"
        ],
        "e": "Money as a general concept in a proverb does not take *the* (**Money**)."
      },
      {
        "s": "What happened to ___ I left in this drawer for courier tips?",
        "a": "the money",
        "o": [
          "money",
          "a money",
          "some moneys"
        ],
        "e": "The specific money that was put in the drawer earlier is now specific → **the money**."
      },
      {
        "s": "This museum gallery traces ___ of spice trading across Maluku.",
        "a": "the history",
        "o": [
          "history",
          "histories",
          "most history"
        ],
        "e": "Because it is specifically narrowed down by *of spice trading across Maluku*, use **the history (of ...)**."
      }
    ],
    "fixes": [
      {
        "w": "The life in a mountain town moves at a gentler pace than in Jakarta.",
        "r": "Life in a mountain town moves at a gentler pace than in Jakarta.",
        "e": "*Life* in the general sense does not take *the* (*Life in a mountain town*)."
      },
      {
        "w": "The mangoes you brought from Cirebon are wonderfully sweet.",
        "r": "The mangoes you brought from Cirebon are wonderfully sweet.",
        "e": "This sentence is correct because it refers specifically to the mangoes brought by the interlocutor from Cirebon (**The mangoes**)."
      },
      {
        "w": "The most flights from Terminal 3 departed on schedule today.",
        "r": "Most flights from Terminal 3 departed on schedule today.",
        "e": "Remove *The* before **Most** when meaning \"most.\""
      },
      {
        "w": "Bees play an indispensable role in pollinating fruit orchards.",
        "r": "Bees play an indispensable role in pollinating fruit orchards.",
        "e": "This sentence is correct: bees in general are referred to in the plural form without an article (**Bees**)."
      },
      {
        "w": "My younger brother loves studying the astronomy and stargazing.",
        "r": "My younger brother loves studying astronomy and stargazing.",
        "e": "Names of fields of study in general (**astronomy**) are not preceded by *the*."
      },
      {
        "w": "Where did you put the garlic I peeled five minutes ago?",
        "r": "Where did you put the garlic I peeled five minutes ago?",
        "e": "This sentence is correct because the garlic in question is specific (*I peeled five minutes ago*)."
      },
      {
        "w": "The traffic jams waste millions of productive hours every year.",
        "r": "Traffic jams waste millions of productive hours every year.",
        "e": "Traffic jams as a general phenomenon use the plural form without *the* (**Traffic jams**)."
      },
      {
        "w": "Most tropical orchids struggle to survive in freezing climates.",
        "r": "Most tropical orchids struggle to survive in freezing climates.",
        "e": "This sentence is correct: **Most** is directly followed by *tropical orchids* without *the*."
      }
    ],
    "builds": [
      {
        "sit": "State the general fact that trees produce fresh oxygen every day. (trees / produce / fresh oxygen / every day)",
        "t": "Trees produce fresh oxygen every day."
      },
      {
        "sit": "Ask someone at the dining table to hand you the salt shaker there. (can / you / pass / salt)",
        "t": "Can you pass the salt?"
      },
      {
        "sit": "Say that the majority of Indonesians eat rice daily. (most / Indonesians / eat / rice / daily)",
        "t": "Most Indonesians eat rice daily."
      },
      {
        "sit": "You sipped the tea in your cup and found it had gone cold. Say this. (the tea / in my cup / be / cold)",
        "t": "The tea in my cup was cold."
      },
      {
        "sit": "Express your general love for grilled seafood. (I / really / love / grilled seafood)",
        "t": "I really love grilled seafood."
      },
      {
        "sit": "Ask your partner where the shared car keys are. (where / be / car keys)",
        "t": "Where are the car keys?"
      },
      {
        "sit": "State in general that regular exercise benefits human health. (regular exercise / be / good / for health)",
        "t": "Regular exercise is good for health."
      },
      {
        "sit": "Praise the specific nurses who cared for your father at that clinic. (the nurses / at that clinic / be / kind)",
        "t": "The nurses at that clinic were kind."
      }
    ]
  },
  {
    "unit": 76,
    "summaryId": "We use **the + singular noun** to represent a single species of animal, a machine/invention, a currency, or a musical instrument as a class (**the Javan rhino**, **the telephone**, **play the piano**). Additionally, **the + adjective** (**the elderly**, **the poor**, **the injured**) and **the + certain nationalities** (**the Japanese**, **the Dutch**) refer to groups of people collectively in a **plural** sense.",
    "points": [
      {
        "label": "A",
        "headingId": "Animal species, scientific inventions, and currencies (the + singular)",
        "ruleId": "The pattern **the + singular countable noun** is used to talk about an entire species, an invention, or a currency scientifically or generally: **the blue whale**, **the wheel**, **the bicycle**, **the rupiah**. Never use the singular form without an article (*Blue whale is...* is wrong!).",
        "examples": [
          "The Sumatran tiger is critically endangered due to forest loss.",
          "How did the printing press transform education across the world?",
          "The rupiah strengthened against the dollar earlier this week."
        ]
      },
      {
        "label": "B",
        "headingId": "Musical instruments: play the piano, the guitar, the violin",
        "ruleId": "Use **the** before the name of a musical instrument when talking about proficiency or the activity of playing it (*play / learn / practise the ...*).",
        "examples": [
          "Citra has been learning to play the violin since she was seven.",
          "Does anyone in your family play the piano or the flute?"
        ]
      },
      {
        "label": "C",
        "headingId": "the + adjective = groups of people (always plural!)",
        "ruleId": "The pattern **the + adjective** without a noun refers to a group of people in general: **the young**, **the elderly**, **the rich**, **the poor**, **the homeless**, **the unemployed**, **the injured**, **the blind**, **the deaf**. Do not add **-s** and always use a **plural verb**! For a single person, add a noun (*an injured passenger*, *a young man*).",
        "examples": [
          "City pavements must be safe for the blind and the elderly.",
          "The injured were rushed to two nearby hospitals."
        ]
      },
      {
        "label": "D",
        "headingId": "Nationalities: the Japanese / the Dutch vs Indonesians",
        "ruleId": "Nationalities ending in **-sh**, **-ch**, **-ese**, or **-ss** (**the British**, **the French**, **the Dutch**, **the Japanese**, **the Chinese**, **the Swiss**) use **the** + plural verb to refer to the whole nation. Other nationalities form the plural with **-s** (**Indonesians**, **Italians**, **Australians**).",
        "examples": [
          "The Japanese are admired worldwide for their punctual rail network.",
          "Indonesians and Malaysians share many culinary roots."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "the + adjective (plural group)",
      "leftExample": "The unemployed are receiving free coding courses from the city.",
      "rightLabel": "a/an + adjective + noun (a single individual)",
      "rightExample": "An unemployed technician opened a thriving repair kiosk on our street.",
      "noteId": "**The unemployed** has a collective plural meaning (followed by **are** and without *-s*), whereas to refer to a single person, we must include the noun (**an unemployed technician / person**)."
    },
    "pitfall": {
      "wrong": "Priority seats on the MRT are reserved for the elderlies and pregnant women.",
      "right": "Priority seats on the MRT are reserved for the elderly and pregnant women.",
      "whyId": "In the **the + adjective** pattern (**the elderly**, **the poor**, **the homeless**), adjectives never take a plural ending (*elderlies*, *poors*)."
    },
    "gaps": [
      {
        "s": "___ is one of the rarest mammals on Earth, surviving only in Ujung Kulon.",
        "a": "The Javan rhino",
        "o": [
          "Javan rhino",
          "Javan rhinos",
          "Some Javan rhino"
        ],
        "e": "The singular verb *is* indicates the **the + singular noun** pattern used to represent an entire species (**The Javan rhino**)."
      },
      {
        "s": "My niece practises ___ for half an hour every afternoon after school.",
        "a": "the piano",
        "o": [
          "pianos",
          "some piano",
          "an piano"
        ],
        "e": "Practicing or playing a musical instrument uses **the** + singular instrument name (**the piano**)."
      },
      {
        "s": "Following the train derailment, ___ were treated by paramedics on site.",
        "a": "the injured",
        "o": [
          "the injureds",
          "an injured",
          "injured"
        ],
        "e": "A group of injured victims collectively is called **the injured** (without *-s*) and is followed by the plural verb *were*."
      },
      {
        "s": "___ are famous for reclaiming land from the sea using dykes and windmills.",
        "a": "The Dutch",
        "o": [
          "Dutch",
          "The Dutches",
          "A Dutch"
        ],
        "e": "Nationalities ending in *-ch* use **The Dutch** (+ plural verb *are*) to refer to their people in general."
      },
      {
        "s": "Before ___ was invented, long-distance messages took weeks to arrive by ship.",
        "a": "the telegraph",
        "o": [
          "telegraph",
          "telegraphs",
          "some telegraph"
        ],
        "e": "Talking about a scientific invention with a singular verb (*was invented*) uses **the telegraph**."
      },
      {
        "s": "Subtitles and sign-language interpreters make broadcasts accessible to ___.",
        "a": "the deaf",
        "o": [
          "the deafs",
          "a deaf",
          "deaf"
        ],
        "e": "The deaf community in general is expressed with **the deaf** (without the *-s* ending)."
      },
      {
        "s": "While travelling in Geneva, we noticed that ___ take punctuality very seriously.",
        "a": "the Swiss",
        "o": [
          "Swiss",
          "the Swisses",
          "a Swiss"
        ],
        "e": "Nationalities ending in *-ss* use **the Swiss** + plural verb (*take*) to refer to Swiss society in general."
      },
      {
        "s": "A security guard helped ___ who had dropped his walking stick on the stairs.",
        "a": "an elderly man",
        "o": [
          "the elderly",
          "an elderly",
          "the elderlies"
        ],
        "e": "The pronoun *his* indicates a single male individual, so it is mandatory to include the singular noun (**an elderly man**)."
      },
      {
        "s": "Community kitchens distribute hot soup and blankets to ___ during floods.",
        "a": "the homeless",
        "o": [
          "the homelesses",
          "a homeless",
          "homeless"
        ],
        "e": "Homeless people collectively are called **the homeless** (never add *-es*)."
      },
      {
        "s": "___ is an ancient invention that enabled sailors to navigate open oceans.",
        "a": "The compass",
        "o": [
          "Compass",
          "Compasses",
          "Some compass"
        ],
        "e": "Referring to an invented instrument generally with the singular verb *is* requires **The compass**."
      },
      {
        "s": "Economists are debating whether taxes on ___ should be raised next year.",
        "a": "the rich",
        "o": [
          "the riches",
          "rich",
          "a rich"
        ],
        "e": "Wealthy people in general are called **the rich** (*riches* means wealth/assets, not the people)."
      },
      {
        "s": "At the culinary festival, we watched ___ prepare delicate pastries.",
        "a": "a French chef",
        "o": [
          "a French",
          "French chef",
          "the Frenches"
        ],
        "e": "To refer to a single French person, we cannot just say *a French*; add a noun (**a French chef**)."
      },
      {
        "s": "The young ___ often quicker to switch to cashless wallets than older generations.",
        "a": "are",
        "o": [
          "is",
          "was",
          "has been"
        ],
        "e": "**The young** (= young people collectively) is always plural, so it must use **are**."
      },
      {
        "s": "___ was introduced as physical cash in twelve European countries in 2002.",
        "a": "The euro",
        "o": [
          "Euro",
          "Euros",
          "Some euro"
        ],
        "e": "A currency name as a single system with the singular verb *was* uses **The euro**."
      },
      {
        "s": "Rama plays ___ in a chamber ensemble in Yogyakarta.",
        "a": "the cello",
        "o": [
          "cellos",
          "some cello",
          "an cello"
        ],
        "e": "Playing a musical instrument in an ensemble is expressed with *play* **the cello**."
      }
    ],
    "fixes": [
      {
        "w": "The rich is not automatically happier than families with modest incomes.",
        "r": "The rich are not automatically happier than families with modest incomes.",
        "e": "**The rich** is always plural, so the verb must be **are**, not *is*."
      },
      {
        "w": "The printing press made books affordable for ordinary readers.",
        "r": "The printing press made books affordable for ordinary readers.",
        "e": "This sentence is correct: historical inventions are referred to with **The + singular noun** (**The printing press**)."
      },
      {
        "w": "Student volunteers record audiobooks for the blinds.",
        "r": "Student volunteers record audiobooks for the blind.",
        "e": "Do not add *-s* to the **the + adjective** pattern; the correct form is **the blind**."
      },
      {
        "w": "The Chinese invented paper roughly two thousand years ago.",
        "r": "The Chinese invented paper roughly two thousand years ago.",
        "e": "This sentence is correct: Chinese people collectively are called **The Chinese**."
      },
      {
        "w": "Blue whale is the largest animal that has ever lived on Earth.",
        "r": "The blue whale is the largest animal that has ever lived on Earth.",
        "e": "A singular countable noun representing a species must take **The** (**The blue whale**)."
      },
      {
        "w": "My aunt taught herself to play the harmonica in two months.",
        "r": "My aunt taught herself to play the harmonica in two months.",
        "e": "This sentence is correct: playing a musical instrument uses **play the harmonica**."
      },
      {
        "w": "This mobile clinic provides free dental care for the poors in rural areas.",
        "r": "This mobile clinic provides free dental care for the poor in rural areas.",
        "e": "The form for the less privileged group of society is **the poor** (without *-s*)."
      },
      {
        "w": "Tactile paving on station platforms helps the visually impaired walk safely.",
        "r": "Tactile paving on station platforms helps the visually impaired walk safely.",
        "e": "This sentence is correct with the **the + adjective phrase** pattern (**the visually impaired**)."
      }
    ],
    "builds": [
      {
        "sit": "Ask your new classmate if she knows how to play the violin. (can / you / play / violin)",
        "t": "Can you play the violin?"
      },
      {
        "sit": "Say that injured passengers were taken to hospital using \"the injured\". (the injured / be / take / to hospital)",
        "t": "The injured were taken to hospital."
      },
      {
        "sit": "Ask when the telephone was invented. (when / be / telephone / invent)",
        "t": "When was the telephone invented?"
      },
      {
        "sit": "State that village clinics look after sick people using \"the sick\". (village clinics / care / for / sick)",
        "t": "Village clinics care for the sick."
      },
      {
        "sit": "Describe the cheetah as a species — it is the fastest land animal. (the cheetah / be / fastest land animal)",
        "t": "The cheetah is the fastest land animal."
      },
      {
        "sit": "Mention that British people drink plenty of tea using \"the British\". (the British / drink / plenty of tea)",
        "t": "The British drink plenty of tea."
      },
      {
        "sit": "State that these new ramps help elderly people move safely using \"the elderly\". (these ramps / help / elderly / move safely)",
        "t": "These ramps help the elderly move safely."
      },
      {
        "sit": "Say that Ardi plays the saxophone very well. (Ardi / play / saxophone / very well)",
        "t": "Ardi plays the saxophone very well."
      }
    ]
  },
  {
    "unit": 77,
    "summaryId": "Most names of continents, countries, cities, single islands, single mountains, and lakes **do not use the** (*Indonesia*, *Bali*, *Mount Bromo*, *Lake Toba*). Conversely, use **the** for plural country names or those containing the words *Republic/Kingdom/States*, groups of islands, mountain ranges, deserts, and all flowing or large bodies of water such as rivers, seas, oceans, and canals.",
    "points": [
      {
        "label": "A",
        "headingId": "Without the: continents, single countries, cities, and single islands",
        "ruleId": "Do not use *the* before continent names (**Asia**, **Africa**, **South America**), most countries and provinces (**Indonesia**, **Japan**, **West Java**), cities (**Surabaya**, **Cairo**), and single islands (**Bali**, **Sumatra**, **Borneo**).",
        "examples": [
          "Direct flights link Denpasar with major cities across Asia and Australia.",
          "Have you ever taken the overnight ferry from Java to Bali?"
        ]
      },
      {
        "label": "B",
        "headingId": "Use the: plural countries, Republic/Kingdom/States, and island groups",
        "ruleId": "Use **the** when a country name is plural (**the Netherlands**, **the Philippines**) or contains common words like *Republic*, *Kingdom*, *States*, *Emirates* (**the Republic of Indonesia**, **the United Kingdom**, **the United States**, **the United Arab Emirates**), as well as for groups of islands (**the Maldives**, **the Thousand Islands**).",
        "examples": [
          "Rina's cousin works as a marine engineer in the Netherlands.",
          "The Philippines comprises more than seven thousand islands.",
          "We went snorkelling in the Thousand Islands last Saturday."
        ]
      },
      {
        "label": "C",
        "headingId": "Mountains & lakes (without the) vs. Mountain ranges, bodies of water, & deserts (with the)",
        "ruleId": "Single mountains (**Mount Rinjani**, **Mount Everest**) and lakes (**Lake Toba**, **Lake Victoria**) stand **without the**. Conversely, mountain ranges (**the Himalayas**, **the Alps**, **the Andes**), rivers (**the Kapuas**, **the Nile**), seas/oceans/canals (**the Java Sea**, **the Indian Ocean**, **the Suez Canal**), and deserts (**the Sahara**) **always use the**.",
        "examples": [
          "Morning mist drifted quietly across Lake Toba.",
          "The Mahakam flows eastward through Kalimantan into the Makassar Strait.",
          "Cold winds swept down from the Himalayas into the valley."
        ]
      },
      {
        "label": "D",
        "headingId": "Compass direction regions: western Java vs the west of Java",
        "ruleId": "Use **the** with the pattern **the north/south/east/west (of ...)** and regions like **the Middle East** / **the Far East**, but **without the** if using a directional adjective directly in front of a place name (**northern Sumatra**, **eastern Indonesia**, **central Java**).",
        "examples": [
          "Tea plantations flourish in the cool hills of western Java.",
          "Heavy snow fell across the north of Japan yesterday."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Without the (islands, mountains, single lakes)",
      "leftExample": "On a clear morning, you can see Mount Agung from Lombok.",
      "rightLabel": "Use the (mountain ranges, bodies of water, island groups)",
      "rightExample": "Our research vessel crossed the Indian Ocean towards the Maldives.",
      "noteId": "Single islands and mountains (**Lombok**, **Mount Agung**) stand without *the*, whereas oceans and plural island groups (**the Indian Ocean**, **the Maldives**) must use **the**."
    },
    "pitfall": {
      "wrong": "Last holiday our family stayed near the Lake Toba for four days.",
      "right": "Last holiday our family stayed near Lake Toba for four days.",
      "whyId": "Lake names (**Lake Toba**, **Lake Maninjau**) and single mountains (**Mount Merapi**) never use *the*."
    },
    "gaps": [
      {
        "s": "How many countries in ___ share the Amazon basin?",
        "a": "South America",
        "o": [
          "the South America",
          "a South America",
          "South Americas"
        ],
        "e": "Continent names (**South America**, **Asia**, **Africa**) never use *the*."
      },
      {
        "s": "Container ships save thousands of kilometres by sailing through ___.",
        "a": "the Suez Canal",
        "o": [
          "Suez Canal",
          "a Suez Canal",
          "Canal of Suez"
        ],
        "e": "Names of canals and shipping channels always use **the** (**the Suez Canal**, **the Panama Canal**)."
      },
      {
        "s": "Climbers spend weeks acclimatising before attempting to reach the top of ___.",
        "a": "Mount Everest",
        "o": [
          "the Mount Everest",
          "a Mount Everest",
          "Mount of Everest"
        ],
        "e": "Names of single mountain peaks (**Mount Everest**, **Mount Semeru**) do not use *the*."
      },
      {
        "s": "Tagalog and English are widely spoken throughout ___.",
        "a": "the Philippines",
        "o": [
          "Philippines",
          "a Philippines",
          "Philippine"
        ],
        "e": "Plural island nation names must use **the** (**the Philippines**)."
      },
      {
        "s": "___ stretches across much of northern Africa from the Atlantic to the Red Sea.",
        "a": "The Sahara",
        "o": [
          "Sahara",
          "A Sahara",
          "Saharas"
        ],
        "e": "Desert names always use **the** (**the Sahara**, **the Gobi**)."
      },
      {
        "s": "My sister completed her master's degree in ___ two years ago.",
        "a": "the United Kingdom",
        "o": [
          "United Kingdom",
          "an United Kingdom",
          "the Britain"
        ],
        "e": "Country names containing common nouns like *Kingdom*, *Republic*, or *States* must use **the** (*Britain* by itself does not use *the*)."
      },
      {
        "s": "Seasonal winds over ___ bring monsoon rains to Sumatra and Java.",
        "a": "the Indian Ocean",
        "o": [
          "Indian Ocean",
          "an Indian Ocean",
          "Ocean Indian"
        ],
        "e": "All ocean names must use **the** (**the Indian Ocean**, **the Pacific Ocean**)."
      },
      {
        "s": "Samosir is a large volcanic island situated right in the middle of ___.",
        "a": "Lake Toba",
        "o": [
          "the Lake Toba",
          "a Lake Toba",
          "the Toba Lake"
        ],
        "e": "Lake names with the word *Lake* in front (**Lake Toba**) do not use *the*."
      },
      {
        "s": "Trains wind through long tunnels beneath ___ between Switzerland and Italy.",
        "a": "the Alps",
        "o": [
          "Alps",
          "an Alps",
          "the Mount Alps"
        ],
        "e": "Plural mountain ranges always use **the** (**the Alps**, **the Andes**, **the Himalayas**)."
      },
      {
        "s": "Cairo sits on the fertile banks of ___ just south of its delta.",
        "a": "the Nile",
        "o": [
          "Nile",
          "a Nile",
          "River the Nile"
        ],
        "e": "River names are always preceded by **the** (**the Nile**, **the Thames**, **the Kapuas**)."
      },
      {
        "s": "Rainfall is generally lower in ___ than in Kalimantan or western Java.",
        "a": "eastern Indonesia",
        "o": [
          "the eastern Indonesia",
          "a eastern Indonesia",
          "the east Indonesia"
        ],
        "e": "Directional adjectives (*northern*, *southern*, *eastern*, *western*) directly followed by a country name do not use *the*."
      },
      {
        "s": "Several renewable-energy firms have opened offices in ___ of Scotland.",
        "a": "the north",
        "o": [
          "north",
          "northern",
          "the northern"
        ],
        "e": "Before the preposition *of*, compass directions act as nouns, so they must use **the** (**the north of Scotland**)."
      },
      {
        "s": "___ is the third-largest island in the world and is famous for its rainforests.",
        "a": "Borneo",
        "o": [
          "The Borneo",
          "A Borneo",
          "Borneos"
        ],
        "e": "Names of single islands (**Borneo**, **Sulawesi**, **Bali**) stand without *the*."
      },
      {
        "s": "Many flights from Jakarta to Europe stop briefly in ___.",
        "a": "the United Arab Emirates",
        "o": [
          "United Arab Emirates",
          "an United Arab Emirates",
          "Arab Emirates"
        ],
        "e": "Plural country names with the word *Emirates* must use **the** (**the United Arab Emirates**)."
      },
      {
        "s": "Fishing boats stayed in port because waves in ___ werethree metres high.",
        "a": "the Java Sea",
        "o": [
          "Java Sea",
          "a Java Sea",
          "Sea of the Java"
        ],
        "e": "Sea names always use **the** (**the Java Sea**, **the Banda Sea**, **the Mediterranean**)."
      }
    ],
    "fixes": [
      {
        "w": "We set out at three in the morning to watch sunrise from the Mount Bromo.",
        "r": "We set out at three in the morning to watch sunrise from Mount Bromo.",
        "e": "Single mountains (**Mount Bromo**) never use *the*."
      },
      {
        "w": "The Amazon carries more water than any other river on Earth.",
        "r": "The Amazon carries more water than any other river on Earth.",
        "e": "This sentence is correct: river names are always preceded by **The** (**The Amazon**)."
      },
      {
        "w": "Rina's uncle works as a trade attaché in Netherlands.",
        "r": "Rina's uncle works as a trade attaché in the Netherlands.",
        "e": "This plural country name always uses **the**: **the Netherlands**."
      },
      {
        "w": "Lombok lies immediately east of Bali.",
        "r": "Lombok lies immediately east of Bali.",
        "e": "This sentence is correct because single islands (**Lombok** and **Bali**) do not use *the*."
      },
      {
        "w": "Scientists mapped deep underwater volcanoes beneath Pacific Ocean.",
        "r": "Scientists mapped deep underwater volcanoes beneath the Pacific Ocean.",
        "e": "Ocean names must always use **the** (**the Pacific Ocean**)."
      },
      {
        "w": "Strawberries grow well in the cool highlands of northern Bali.",
        "r": "Strawberries grow well in the cool highlands of northern Bali.",
        "e": "This sentence is correct: *northern Bali* does not use *the*, whereas *the cool highlands of ...* uses **the**."
      },
      {
        "w": "The Andes are the longest continental mountain range in the South America.",
        "r": "The Andes are the longest continental mountain range in South America.",
        "e": "**The Andes** (a mountain range) uses *the*, but the continent name **South America** does not use *the*."
      },
      {
        "w": "Our geography lecturer has travelled across both the Middle East and Central Asia.",
        "r": "Our geography lecturer has travelled across both the Middle East and Central Asia.",
        "e": "This sentence is correct: **the Middle East** uses *the*, while **Central Asia** does not use *the*."
      }
    ],
    "builds": [
      {
        "sit": "State the geographical fact that Mount Fuji is located in Japan. (Mount Fuji / be / in Japan)",
        "t": "Mount Fuji is in Japan."
      },
      {
        "sit": "Say that the Nile flows into the Mediterranean Sea. (the Nile / flow / into / Mediterranean Sea)",
        "t": "The Nile flows into the Mediterranean Sea."
      },
      {
        "sit": "Mention that Arga studied medicine in the Philippines. (Arga / study / medicine / in / Philippines)",
        "t": "Arga studied medicine in the Philippines."
      },
      {
        "sit": "Ask a friend whether she has ever visited Lake Toba. (have / you / ever / visit / Lake Toba)",
        "t": "Have you ever visited Lake Toba?"
      },
      {
        "sit": "Say that the Himalayas separate India from Tibet. (the Himalayas / separate / India / from Tibet)",
        "t": "The Himalayas separate India from Tibet."
      },
      {
        "sit": "Tell a colleague that your sister lives in the south of France. (my sister / live / in / south / of France)",
        "t": "My sister lives in the south of France."
      },
      {
        "sit": "State that Sumatra is larger than Java. (Sumatra / be / larger than / Java)",
        "t": "Sumatra is larger than Java."
      },
      {
        "sit": "Say that their plane crossed the Atlantic Ocean overnight. (their plane / cross / Atlantic Ocean / overnight)",
        "t": "Their plane crossed the Atlantic Ocean overnight."
      }
    ]
  },
  {
    "unit": 78,
    "summaryId": "Street names, squares, parks, airports, stations, airlines, companies, and universities starting with a place or person's name usually **do not use the** (*Sudirman Street*, *Changi Airport*, *Oxford University*, *Toyota*). Conversely, hotels, museums, theaters, newspapers, official organizations, famous monuments, and institutions following the **of** pattern almost always **use the** (*the Raffles Hotel*, *the National Museum*, *the Jakarta Post*, *the University of Indonesia*).",
    "points": [
      {
        "label": "A",
        "headingId": "Without the: streets, parks, airports, stations, and [Name] University",
        "ruleId": "Do not use *the* for street names, squares, or parks (**Thamrin Street**, **Merdeka Square**, **Hyde Park**), as well as airports, stations, palaces, and universities starting with a place or person's name (**Soekarno-Hatta Airport**, **Gambir Station**, **Buckingham Palace**, **Cambridge University**). However, when using the **of** pattern, add **the** (**the University of Indonesia**, **the Bank of England**).",
        "examples": [
          "Buses run along Sudirman Street every few minutes.",
          "Our flight landed at Changi Airport ahead of schedule.",
          "Sinta graduated from the University of Malaya, whereas her brother attended Gadjah Mada University."
        ]
      },
      {
        "label": "B",
        "headingId": "Use the: hotels, museums, theaters, and iconic monuments",
        "ruleId": "Most hotels (**the Grand Hyatt**, **the Savoy**), museums and galleries (**the National Museum**, **the Louvre**), theaters/cinemas (**the Globe Theatre**), and famous buildings/monuments (**the White House**, **the Eiffel Tower**, **the Great Wall of China**, **the Istiqlal Mosque**) **use the**.",
        "examples": [
          "Conference speakers are staying at the Mandarin Oriental.",
          "We spent three hours exploring the National Museum.",
          "Visitors queued patiently to go up the Eiffel Tower."
        ]
      },
      {
        "label": "C",
        "headingId": "Names ending in -'s / -s: shops, restaurants, cathedrals (without the)",
        "ruleId": "Shops, restaurants, or churches/cathedrals named after founders or saints with the ending **-'s** or **-s** stand **without the**: **McDonald's**, **Harrods**, **St Paul's Cathedral**, **Wendy's**.",
        "examples": [
          "The choir gave an evening recital inside St Paul's Cathedral.",
          "Harrods in London is famous for its grand food hall."
        ]
      },
      {
        "label": "D",
        "headingId": "Newspapers & organizations (use the) vs Companies & airlines (without the)",
        "ruleId": "English-language newspapers and official organizations use **the** (**the Jakarta Post**, **the Financial Times**, **the United Nations**, **the European Union**, **the BBC**). Conversely, companies and commercial airlines **do not use the** (**Garuda Indonesia**, **Singapore Airlines**, **Samsung**, **Google**, **Unilever**).",
        "examples": [
          "Nadia reads an editorial in the Jakarta Post over breakfast.",
          "The World Health Organization sent medical supplies to the region.",
          "Budi has worked as a systems engineer at Samsung since 2021."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Without the (airports, [Name] University, companies)",
      "leftExample": "After studying at Gadjah Mada University, Tio joined Toyota.",
      "rightLabel": "Use the (museums, hotels, the University of ...)",
      "rightExample": "After studying at the University of Sydney, Mei worked at the National Gallery.",
      "noteId": "Universities with a place name in front (*Gadjah Mada University*) and companies (*Toyota*) do not use *the*, whereas the **the University of ...** pattern and museums/galleries use *the*."
    },
    "pitfall": {
      "wrong": "Please ask the driver to drop us off at the Gambir Station.",
      "right": "Please ask the driver to drop us off at Gambir Station.",
      "whyId": "Station and airport names (**Gambir Station**, **Juanda Airport**, **Heathrow Airport**) are not preceded by *the*."
    },
    "gaps": [
      {
        "s": "Thousands of families gathered around ___ to celebrate Independence Day.",
        "a": "Merdeka Square",
        "o": [
          "the Merdeka Square",
          "a Merdeka Square",
          "Square of Merdeka"
        ],
        "e": "City squares or plazas (**Merdeka Square**, **Times Square**) do not use *the*."
      },
      {
        "s": "Visiting diplomats were hosted at ___ in central Singapore.",
        "a": "the Raffles Hotel",
        "o": [
          "Raffles Hotel",
          "a Raffles Hotel",
          "Hotel the Raffles"
        ],
        "e": "Hotel names almost always use **the** (**the Raffles Hotel**, **the Hilton**)."
      },
      {
        "s": "Did you fly with ___ when you travelled to Amsterdam last autumn?",
        "a": "Garuda Indonesia",
        "o": [
          "the Garuda Indonesia",
          "a Garuda Indonesia",
          "the Garuda Airlines"
        ],
        "e": "Airline and commercial company names stand without *the* (**Garuda Indonesia**)."
      },
      {
        "s": "My cousin passed the entrance test for ___ in Depok.",
        "a": "the University of Indonesia",
        "o": [
          "University of Indonesia",
          "an University of Indonesia",
          "the Indonesia University"
        ],
        "e": "Institution names using the **... of ...** pattern are preceded by **the** (**the University of Indonesia**)."
      },
      {
        "s": "Isaac Newton once taught mathematics at ___.",
        "a": "Cambridge University",
        "o": [
          "the Cambridge University",
          "a Cambridge University",
          "University Cambridge"
        ],
        "e": "University names with the **[Place/Person Name] + University** pattern stand without *the* (**Cambridge University**)."
      },
      {
        "s": "We spent a rainy afternoon admiring classical sculptures inside ___ in Paris.",
        "a": "the Louvre",
        "o": [
          "Louvre",
          "a Louvre",
          "Louvres"
        ],
        "e": "Museum and art gallery names always use **the** (**the Louvre**, **the British Museum**)."
      },
      {
        "s": "Our flight to Seoul has a two-hour transit at ___.",
        "a": "Changi Airport",
        "o": [
          "the Changi Airport",
          "a Changi Airport",
          "Airport Changi"
        ],
        "e": "Airport names (**Changi Airport**, **Soekarno-Hatta Airport**) do not use *the*."
      },
      {
        "s": "Rendra had his letter to the editor published in ___ on Tuesday.",
        "a": "the Jakarta Post",
        "o": [
          "Jakarta Post",
          "a Jakarta Post",
          "Post of Jakarta"
        ],
        "e": "English-language newspaper names use **the** (**the Jakarta Post**, **the Guardian**)."
      },
      {
        "s": "Walk straight along ___ for a hundred metres and you'll spot the café.",
        "a": "Braga Street",
        "o": [
          "the Braga Street",
          "a Braga Street",
          "Street Braga"
        ],
        "e": "Street names (**Braga Street**, **Fifth Avenue**) are not preceded by *the*."
      },
      {
        "s": "___ coordinates humanitarian relief after major natural disasters.",
        "a": "The United Nations",
        "o": [
          "United Nations",
          "An United Nations",
          "A United Nations"
        ],
        "e": "Official international organization names use **the** (**The United Nations**)."
      },
      {
        "s": "Have you ever watched a Shakespeare play performed at ___ in London?",
        "a": "the Globe Theatre",
        "o": [
          "Globe Theatre",
          "a Globe Theatre",
          "Theatre the Globe"
        ],
        "e": "Theater and cinema building names use **the** (**the Globe Theatre**)."
      },
      {
        "s": "On sunny days, Londoners picnic beside the lake in ___.",
        "a": "Hyde Park",
        "o": [
          "the Hyde Park",
          "a Hyde Park",
          "Park of Hyde"
        ],
        "e": "City park names (**Hyde Park**, **Suropati Park**) stand without *the*."
      },
      {
        "s": "The famous department store ___ in Knightsbridge attracts shoppers from everywhere.",
        "a": "Harrods",
        "o": [
          "the Harrods",
          "a Harrods",
          "Harrod"
        ],
        "e": "Famous shops derived from people's names ending in *-s* (**Harrods**, **Selfridges**) do not use *the*."
      },
      {
        "s": "After three years at a local startup, Karin joined ___ as a cloud architect.",
        "a": "Google",
        "o": [
          "the Google",
          "a Google",
          "Googles"
        ],
        "e": "Company names (**Google**, **Sony**, **Toyota**) never use *the*."
      },
      {
        "s": "___ in Washington, D.C. has been home to every US president since 1800.",
        "a": "The White House",
        "o": [
          "White House",
          "A White House",
          "The House of White"
        ],
        "e": "Famous building names starting with an adjective + common noun use **the** (**The White House**)."
      }
    ],
    "fixes": [
      {
        "w": "Our intercity train departs from the Pasar Senen Station at seven.",
        "r": "Our intercity train departs from Pasar Senen Station at seven.",
        "e": "Train station names (**Pasar Senen Station**) do not use *the*."
      },
      {
        "w": "Ancient bronze artefacts are displayed at the National Museum.",
        "r": "Ancient bronze artefacts are displayed at the National Museum.",
        "e": "This sentence is correct: museum names use **the** (**the National Museum**)."
      },
      {
        "w": "My aunt has worked as a financial analyst for the Unilever since 2018.",
        "r": "My aunt has worked as a financial analyst for Unilever since 2018.",
        "e": "Company names (**Unilever**) stand without *the*."
      },
      {
        "w": "Joggers were doing morning laps around Central Park.",
        "r": "Joggers were doing morning laps around Central Park.",
        "e": "This sentence is correct because public park names (**Central Park**) do not use *the*."
      },
      {
        "w": "Tourists took photographs in front of Eiffel Tower at sunset.",
        "r": "Tourists took photographs in front of the Eiffel Tower at sunset.",
        "e": "This iconic monument is always preceded by **the**: **the Eiffel Tower**."
      },
      {
        "w": "St Paul's Cathedral was designed by Sir Christopher Wren.",
        "r": "St Paul's Cathedral was designed by Sir Christopher Wren.",
        "e": "This sentence is correct: cathedral names with a saint's possession (*St Paul's*) do not use *the*."
      },
      {
        "w": "Several office towers along the Thamrin Street held a fire drill today.",
        "r": "Several office towers along Thamrin Street held a fire drill today.",
        "e": "Omit *the* before street names (**Thamrin Street**)."
      },
      {
        "w": "The Bank of England kept its benchmark interest rate unchanged.",
        "r": "The Bank of England kept its benchmark interest rate unchanged.",
        "e": "This sentence is correct: institutions with the **... of ...** pattern use **The** (**The Bank of England**)."
      }
    ],
    "builds": [
      {
        "sit": "Tell the driver that your flight leaves from Juanda Airport. (our flight / leave / from / Juanda Airport)",
        "t": "Our flight leaves from Juanda Airport."
      },
      {
        "sit": "Say that your visiting clients are staying at the Hilton Hotel. (our clients / be / staying / at / Hilton Hotel)",
        "t": "Our clients are staying at the Hilton Hotel."
      },
      {
        "sit": "Mention that Fajar studied law at Oxford University. (Fajar / study / law / at / Oxford University)",
        "t": "Fajar studied law at Oxford University."
      },
      {
        "sit": "Say that Nadia works for the United Nations. (Nadia / work / for / United Nations)",
        "t": "Nadia works for the United Nations."
      },
      {
        "sit": "State that the Great Wall of China is very long. (the Great Wall of China / be / very long)",
        "t": "The Great Wall of China is very long."
      },
      {
        "sit": "Say that Dimas reads the Financial Times online. (Dimas / read / Financial Times / online)",
        "t": "Dimas reads the Financial Times online."
      },
      {
        "sit": "Tell a tourist that the bookshop is on Malioboro Street. (the bookshop / be / on / Malioboro Street)",
        "t": "The bookshop is on Malioboro Street."
      },
      {
        "sit": "Mention that Singapore Airlines flies to Frankfurt daily. (Singapore Airlines / fly / to Frankfurt / daily)",
        "t": "Singapore Airlines flies to Frankfurt daily."
      }
    ]
  },
  {
    "unit": 79,
    "summaryId": "The suffix **-s** doesn't always mean plural, and the absence of **-s** doesn't always mean singular! Paired items (**jeans**, **glasses**, **scissors**) and the words **police** and **people** are always **plural**, while subjects ending in **-ics** (**physics**, **economics**), **news**, and measurements of money, time, and distance are treated as a **single unit**.",
    "points": [
      {
        "label": "A",
        "headingId": "Always plural: paired items (jeans, glasses, scissors)",
        "ruleId": "Clothing and tools made of two matching parts (**trousers**, **jeans**, **shorts**, **pyjamas**, **glasses**, **sunglasses**, **scissors**, **headphones**, **binoculars**) are always plural and take a **plural verb**. To refer to a single item, use **a pair of ...** (*a new pair of jeans*, not *a new jeans*).",
        "examples": [
          "Where are my reading glasses? They were on this table a minute ago.",
          "These paper scissors aren't sharp enough to cut fabric.",
          "Reno bought two pairs of cotton pyjamas for his son."
        ]
      },
      {
        "label": "B",
        "headingId": "Ends in -s but singular (-ics, news) & identical forms (series, species, means)",
        "ruleId": "Subjects or sports ending in **-ics** (**mathematics/maths**, **physics**, **economics**, **politics**, **athletics**, **gymnastics**, **electronics**) and **news** take a **singular verb**. Meanwhile, the words **means**, **series**, and **species** have the exact same spelling ending in *-s* whether singular (*a species*) or plural (*many species*).",
        "examples": [
          "Economics was my favourite subject at university.",
          "The commuter train is a fast means of transport.",
          "Several rare bird species inhabit these mangrove forests."
        ]
      },
      {
        "label": "C",
        "headingId": "Plural without -s: police, people, cattle & irregular plurals",
        "ruleId": "The words **police**, **people**, and **cattle** are always plural in meaning and must take a **plural verb** (*The police are...*; for a single officer, say **a police officer**). Also remember these irregular plural forms: **person → people**, **child → children**, **tooth → teeth**, **foot → feet**, **mouse → mice**.",
        "examples": [
          "The police have reopened the road after clearing the fallen tree.",
          "Hundreds of people gathered to watch the cultural parade.",
          "A friendly police officer showed us the way to the harbour."
        ]
      },
      {
        "label": "D",
        "headingId": "Amounts of money, time, distance, and weight = singular!",
        "ruleId": "Sums of money, durations of time, distances, or weights are viewed as a **single whole quantity**, so they take a **singular verb** (*is*, *was*, *isn't*) even if the number is greater than one.",
        "examples": [
          "Fifty thousand rupiahs is very reasonable for a hearty meal.",
          "Three weeks isn't enough time to renovate the whole house.",
          "Twelve kilometres is quite far to cycle uphill."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Always plural (The police are / My jeans are)",
      "leftExample": "The police are directing traffic, and my wet jeans are still in the dryer.",
      "rightLabel": "Singular (Physics is / Ten kilometres is)",
      "rightExample": "Physics is challenging, and ten kilometres is my daily running target.",
      "noteId": "**Police** and paired items like **jeans** always take a plural verb (**are**, while **-ics** subjects and measurements of distance/time/money take a singular verb (**is**)."
    },
    "pitfall": {
      "wrong": "The police is investigating the warehouse fire near the port.",
      "right": "The police are investigating the warehouse fire near the port.",
      "whyId": "The word **police** is always plural in English and must be followed by a plural verb (**are**, **were**, **have**); use **a police officer** when referring to a single police officer."
    },
    "gaps": [
      {
        "s": "Have you seen my sunglasses anywhere? ___ not in their case.",
        "a": "They're",
        "o": [
          "It's",
          "There's",
          "Its"
        ],
        "e": "*Sunglasses* are always plural, so their pronouns and verbs must also be plural: **They're** (*They are*)."
      },
      {
        "s": "The police ___ set up a roadblock near the bridge to check overloaded lorries.",
        "a": "have",
        "o": [
          "has",
          "is",
          "was"
        ],
        "e": "*The police* is always plural in meaning, so it goes with **have**, not *has*."
      },
      {
        "s": "Physics ___ complex equations, yet Dr Kartika makes every lecture engaging.",
        "a": "involves",
        "o": [
          "involve",
          "are involving",
          "have involved"
        ],
        "e": "Subjects ending in *-ics* (**Physics**) are singular nouns, so they take **involves**."
      },
      {
        "s": "Forty-five minutes ___ the time limit for completing Section A.",
        "a": "is",
        "o": [
          "are",
          "were",
          "have been"
        ],
        "e": "The time duration *Forty-five minutes* is counted as a single whole period → singular verb **is**."
      },
      {
        "s": "My old hiking trousers ripped at the knee, so I need to buy ___.",
        "a": "a new pair",
        "o": [
          "a new trousers",
          "one new trouser",
          "new trouser"
        ],
        "e": "*Trousers* cannot take *a* directly; use **a new pair (of trousers)**."
      },
      {
        "s": "Biologists discovered a previously unknown ___ of orchid in Kalimantan.",
        "a": "species",
        "o": [
          "specie",
          "specieses",
          "kinds of species"
        ],
        "e": "Both singular and plural forms for \"species\" still end in *-s*: **a ... species** (there is no word *specie* in biology)."
      },
      {
        "s": "Two million rupiahs ___ refunded to our account after the tour was cancelled.",
        "a": "was",
        "o": [
          "were",
          "are",
          "have been"
        ],
        "e": "A sum of money (*Two million rupiahs*) is considered a single total amount, so it takes **was**."
      },
      {
        "s": "These noise-cancelling headphones ___ me concentrate in open-plan offices.",
        "a": "help",
        "o": [
          "helps",
          "is helping",
          "has helped"
        ],
        "e": "*Headphones* are a paired item that is always plural → plural verb **help**."
      },
      {
        "s": "Gymnastics ___ years of disciplined training and remarkable balance.",
        "a": "requires",
        "o": [
          "require",
          "are requiring",
          "have required"
        ],
        "e": "Sports ending in *-ics* (**Gymnastics**) are singular → **requires**."
      },
      {
        "s": "___ helped the elderly tourist cross the busy intersection safely.",
        "a": "A police officer",
        "o": [
          "A police",
          "One police",
          "The polices"
        ],
        "e": "We never say *a police* for a single officer; the correct form is **a police officer**."
      },
      {
        "s": "How many ___ signed up for Sunday's neighbourhood clean-up?",
        "a": "people",
        "o": [
          "peoples",
          "person",
          "a person"
        ],
        "e": "The everyday plural form of *person* is **people** (without *-s*)."
      },
      {
        "s": "Fifteen kilometres ___ too far to walk while carrying camera gear.",
        "a": "is",
        "o": [
          "are",
          "were",
          "have"
        ],
        "e": "A distance traveled (*Fifteen kilometres*) is treated as a single unified unit → **is**."
      },
      {
        "s": "We watched an exciting four-episode documentary ___ about coral reefs.",
        "a": "series",
        "o": [
          "serie",
          "serieses",
          "serials"
        ],
        "e": "The word **series** keeps the same spelling even when singular (*an exciting ... series*)."
      },
      {
        "s": "Be careful with those fabric scissors — they ___ extremely sharp!",
        "a": "are",
        "o": [
          "is",
          "was",
          "has been"
        ],
        "e": "*Scissors* and its pronoun (*they*) are always plural → **are**."
      },
      {
        "s": "Dentists advise children to brush their ___ thoroughly before bedtime.",
        "a": "teeth",
        "o": [
          "tooths",
          "teethes",
          "tooth"
        ],
        "e": "The irregular plural form of *tooth* is **teeth**."
      }
    ],
    "fixes": [
      {
        "w": "My new jeans is slightly too long at the ankle.",
        "r": "My new jeans are slightly too long at the ankle.",
        "e": "*Jeans* are always plural, so the verb must be **are**, not *is*."
      },
      {
        "w": "Three years is a long time to work away from your family.",
        "r": "Three years is a long time to work away from your family.",
        "e": "This sentence is correct: the time span *Three years* is viewed as a single whole period (**is**)."
      },
      {
        "w": "The police has closed two lanes of the toll road after the accident.",
        "r": "The police have closed two lanes of the toll road after the accident.",
        "e": "**The police** are always plural, so use **have closed**."
      },
      {
        "w": "The MRT has become a popular means of transport in Jakarta.",
        "r": "The MRT has become a popular means of transport in Jakarta.",
        "e": "This sentence is correct: **a ... means** uses the *-s* ending spelling for the singular form."
      },
      {
        "w": "Mathematics were always harder for me than history or geography.",
        "r": "Mathematics was always harder for me than history or geography.",
        "e": "School subjects ending in *-ics* (**Mathematics**) are singular and take **was**."
      },
      {
        "w": "I packed two pairs of lightweight shorts for our island trip.",
        "r": "I packed two pairs of lightweight shorts for our island trip.",
        "e": "This sentence is correct: **two pairs of ... shorts** is the proper way to count paired clothing."
      },
      {
        "w": "Ten thousand yen are roughly equal to one million rupiahs.",
        "r": "Ten thousand yen is roughly equal to one million rupiahs.",
        "e": "An amount of money (*Ten thousand yen*) is a single whole amount, so it takes **is**."
      },
      {
        "w": "Several rare plant species grow on the slopes of Mount Kinabalu.",
        "r": "Several rare plant species grow on the slopes of Mount Kinabalu.",
        "e": "This sentence is correct: plural *species* is followed by the plural verb **grow**."
      }
    ],
    "builds": [
      {
        "sit": "Ask your housemate where the kitchen scissors are. (where / be / kitchen scissors)",
        "t": "Where are the kitchen scissors?"
      },
      {
        "sit": "State that the police are searching for the stolen van. (the police / be / looking / for / stolen van)",
        "t": "The police are looking for the stolen van."
      },
      {
        "sit": "Say that two hours is enough time to pack. (two hours / be / enough time / to pack)",
        "t": "Two hours is enough time to pack."
      },
      {
        "sit": "Tell your friend that you bought one new pair of glasses yesterday. (I / buy / new pair of glasses / yesterday)",
        "t": "I bought a new pair of glasses yesterday."
      },
      {
        "sit": "State that economics is a compulsory subject this semester. (economics / be / compulsory subject / this semester)",
        "t": "Economics is a compulsory subject this semester."
      },
      {
        "sit": "Say that twenty kilometres is not far by train. (twenty kilometres / be / not far / by train)",
        "t": "Twenty kilometres is not far by train.",
        "v": [
          "Twenty kilometres isn't far by train."
        ]
      },
      {
        "sit": "Mention that many people were waiting outside the booth. (many people / be / waiting / outside / booth)",
        "t": "Many people were waiting outside the booth."
      },
      {
        "sit": "Say that your black trousers are in the washing machine. (my black trousers / be / in / washing machine)",
        "t": "My black trousers are in the washing machine."
      }
    ]
  },
  {
    "unit": 80,
    "summaryId": "In English, we often combine two nouns (**noun + noun**) like *a train station* or *a headache*, where the first noun describes the type or function of the second noun. This order is **the reverse of Indonesian**, and the first noun is almost always **singular** even if the meaning is plural (*a shoe shop*, *a three-hour flight*).",
    "points": [
      {
        "label": "A",
        "headingId": "Noun + noun order: modifier first, main noun last",
        "ruleId": "In a **noun + noun** combination, the second noun is the main thing, while the first noun describes its type, purpose, or origin (*a bus driver*, *chicken soup*, *city traffic*). Some are written separately (*credit card*, *traffic jam*) and some are written as one word (*headache*, *toothpaste*, *seatbelt*).",
        "examples": [
          "Please keep your seatbelt fastened while the sign is lit.",
          "Pak Herman worked for twenty-five years as a school bus driver.",
          "My mother made warm chicken soup when I caught a flu."
        ]
      },
      {
        "label": "B",
        "headingId": "The first noun stays SINGULAR!",
        "ruleId": "The first noun acts like an adjective, so it remains **singular** even if it refers to multiple things: **a shoe shop** (= a shop that sells shoes, not *a shoes shop*), **a toothbrush** (not *a teethbrush*), **an apple tree**, **car keys**.",
        "examples": [
          "There's an independent bookshop right opposite the library.",
          "Sari planted two mango trees beside the front fence.",
          "I always keep a spare toothbrush in my travel pouch."
        ]
      },
      {
        "label": "C",
        "headingId": "Container vs. filled container: a tea cup vs. a cup of tea",
        "ruleId": "Note the careful difference: **a tea cup** / **a chocolate box** refers to **the type of container** (it might currently be empty), while **a cup of tea** / **a box of chocolates** refers to **the container filled with that item**.",
        "examples": [
          "Grandmother keeps delicate porcelain tea cups in that cabinet.",
          "Would you like a cup of hot jasmine tea?",
          "Save that empty tin biscuit box — it's handy for storing buttons."
        ]
      },
      {
        "label": "D",
        "headingId": "Number + hyphenated singular noun (a three-hour flight)",
        "ruleId": "When a measurement of time, age, distance, or rating comes before another noun, connect them with a **hyphen (-)** and use the **singular** form: **a three-hour journey**, **a ten-minute walk**, **a five-star hotel**, **a six-year-old boy** (compare without a following noun: *The journey took three hours* / *He is six years old*).",
        "examples": [
          "The waterfall is just a fifteen-minute walk from the car park.",
          "Bima submitted a twenty-page report on renewable energy.",
          "Our neighbours have a four-year-old daughter."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Before a noun (singular + hyphen)",
      "leftExample": "We took a six-hour ferry crossing from Merak to Bakauheni.",
      "rightLabel": "Without a following noun (plural)",
      "rightExample": "Our rough ferry crossing took nearly six hours.",
      "noteId": "When placed before a noun (*ferry crossing*), measurement phrases are written as singular with a hyphen (**a six-hour ...**); when standing at the end without a noun to describe, use the normal plural form (**six hours**)."
    },
    "pitfall": {
      "wrong": "We attended a two-days workshop on food safety in Semarang.",
      "right": "We attended a two-day workshop on food safety in Semarang.",
      "whyId": "A number + noun phrase placed before the main noun (*workshop*) acts as a modifier, so it must be **singular** (**two-day**, not *two-days*)."
    },
    "gaps": [
      {
        "s": "I need to stop by ___ because my work shoes are falling apart.",
        "a": "a shoe shop",
        "o": [
          "a shoes shop",
          "shop of shoes",
          "a shop shoe"
        ],
        "e": "The first noun in a *noun + noun* phrase stays singular (**shoe shop**, not *shoes shop*) even if the shop sells many shoes."
      },
      {
        "s": "From our guesthouse, the night market is only ___.",
        "a": "a five-minute walk",
        "o": [
          "a five-minutes walk",
          "five-minute walk",
          "a walk five-minutes"
        ],
        "e": "Before the singular noun *walk*, use **a** + a hyphenated singular number: **a five-minute walk**."
      },
      {
        "s": "Could you bring me ___? My throat feels really dry after teaching.",
        "a": "a glass of water",
        "o": [
          "a water glass",
          "glass water",
          "a water's glass"
        ],
        "e": "Since the speaker is thirsty and asking for the drinking water (the contents), use **a glass of water** (*a water glass* = an empty glass for water).",
        "c": "You want cold water to drink."
      },
      {
        "s": "Please rinse that empty ___ before putting it into the recycling bin.",
        "a": "milk bottle",
        "o": [
          "bottle of milk",
          "milks bottle",
          "bottle milk"
        ],
        "e": "The bottle is empty (referring only to the type of container), so it is correctly called a **milk bottle**.",
        "c": "All the milk has already been finished."
      },
      {
        "s": "Reading tiny text in dim light gave me a dull ___.",
        "a": "headache",
        "o": [
          "ache head",
          "heads ache",
          "head's ache"
        ],
        "e": "Headache is a standard compound noun written as one word: **headache**."
      },
      {
        "s": "My cousin and her husband have ___ who just started preschool.",
        "a": "a three-year-old son",
        "o": [
          "a three-years-old son",
          "three-year-old son",
          "a son three-year-old"
        ],
        "e": "The age modifier before the noun *son* is hyphenated and singular: **a three-year-old son**."
      },
      {
        "s": "Can I settle the clinic bill with ___, or do you only accept debit cards?",
        "a": "a credit card",
        "o": [
          "a card credit",
          "a credits card",
          "credit's card"
        ],
        "e": "The correct order is the modifier (*credit*) in front of the main noun (*card*): **a credit card**."
      },
      {
        "s": "Pak Taufik grows chillies, spinach, and lemongrass in his ___.",
        "a": "vegetable garden",
        "o": [
          "vegetables garden",
          "garden vegetable",
          "gardens vegetable"
        ],
        "e": "A vegetable garden is called a **vegetable garden** with the first noun in the singular form (*vegetable*)."
      },
      {
        "s": "After ___ caused by thick fog, our plane was finally cleared for take-off.",
        "a": "a four-hour delay",
        "o": [
          "a four-hours delay",
          "four-hours delay",
          "a delay of four-hour"
        ],
        "e": "Before the noun *delay*, use a hyphen and the singular form: **a four-hour delay**."
      },
      {
        "s": "There is a covered bicycle shelter right next to ___.",
        "a": "the train station",
        "o": [
          "the station train",
          "the trains station",
          "train's the station"
        ],
        "e": "\"Train station\" in English is reversed to **train station** (the first word is singular)."
      },
      {
        "s": "Did you pack ___ and a comb in your overnight bag?",
        "a": "toothpaste",
        "o": [
          "teethpaste",
          "paste tooth",
          "tooths paste"
        ],
        "e": "Toothpaste always uses the singular form *tooth* and is written as one word: **toothpaste**."
      },
      {
        "s": "The summit delegates stayed at ___ facing the marina.",
        "a": "a five-star hotel",
        "o": [
          "a five-stars hotel",
          "five-star hotel",
          "a hotel five-stars"
        ],
        "e": "A hotel rating before the noun *hotel* uses a hyphen and the singular form: **a five-star hotel**."
      },
      {
        "s": "Tono brought ___ to celebrate his promotion with the whole team.",
        "a": "a box of doughnuts",
        "o": [
          "a doughnut box",
          "a doughnuts box",
          "box doughnuts"
        ],
        "e": "Because they are bringing doughnuts inside the box to share, use **a box of doughnuts**.",
        "c": "Everyone in the office ate one of the sweet pastries."
      },
      {
        "s": "A stalled lorry triggered a two-kilometre ___ on the inner ring road.",
        "a": "traffic jam",
        "o": [
          "traffics jam",
          "jam traffic",
          "jam of traffics"
        ],
        "e": "Traffic congestion is called a **traffic jam** (*traffic* comes first as a singular modifier)."
      },
      {
        "s": "The repairman replaced a bent spoke on my rear ___.",
        "a": "bicycle wheel",
        "o": [
          "wheel bicycle",
          "bicycles wheel",
          "bicycle's the wheel"
        ],
        "e": "\"Bicycle wheel\" is structured with the main noun (*wheel*) at the end: **bicycle wheel**."
      }
    ],
    "fixes": [
      {
        "w": "There are three old apples trees in my grandfather's yard.",
        "r": "There are three old apple trees in my grandfather's yard.",
        "e": "The first noun (*apple*) describes *trees*, so it must remain singular (**apple trees**)."
      },
      {
        "w": "We took a ten-minute break between the two workshop sessions.",
        "r": "We took a ten-minute break between the two workshop sessions.",
        "e": "This sentence is correct: **a ten-minute break** uses a hyphen and the singular noun *minute*."
      },
      {
        "w": "The direct flight from Jakarta to Jayapura takes roughly five-hour.",
        "r": "The direct flight from Jakarta to Jayapura takes roughly five hours.",
        "e": "Since it is not followed by another noun, use the regular plural form without a hyphen: **five hours**."
      },
      {
        "w": "Would you like a cup of hot chocolate while waiting for the rain to stop?",
        "r": "Would you like a cup of hot chocolate while waiting for the rain to stop?",
        "e": "This sentence is correct: offering a drink inside a cup uses **a cup of hot chocolate**."
      },
      {
        "w": "Aldo has enrolled in a six-months course in pastry baking.",
        "r": "Aldo has enrolled in a six-month course in pastry baking.",
        "e": "Before the noun *course*, the form must be singular and hyphenated: **a six-month course**."
      },
      {
        "w": "Please leave your room key at the hotel reception desk.",
        "r": "Please leave your room key at the hotel reception desk.",
        "e": "This sentence is correct: both *room key* and *hotel reception desk* follow the *noun + noun* pattern accurately."
      },
      {
        "w": "My sister-in-law works as a customers service manager at a telecom firm.",
        "r": "My sister-in-law works as a customer service manager at a telecom firm.",
        "e": "The first noun in this job title phrase must be singular: **customer service manager**."
      },
      {
        "w": "Don't throw away that empty jam jar — we can store dried chillies in it.",
        "r": "Don't throw away that empty jam jar — we can store dried chillies in it.",
        "e": "This sentence is correct: an empty jar that used to hold jam is called a **jam jar**."
      }
    ],
    "builds": [
      {
        "sit": "Say that you were stuck in a three-hour traffic jam. (we / be / stuck / in / three-hour traffic jam)",
        "t": "We were stuck in a three-hour traffic jam."
      },
      {
        "sit": "Tell your friend that your uncle drives a city bus. (my uncle / be / city bus driver)",
        "t": "My uncle is a city bus driver."
      },
      {
        "sit": "Offer your guest hot tea in a cup. (would / you / like / cup of tea)",
        "t": "Would you like a cup of tea?"
      },
      {
        "sit": "Explain that the beach is a ten-minute walk from here. (the beach / be / ten-minute walk / from here)",
        "t": "The beach is a ten-minute walk from here."
      },
      {
        "sit": "Say that Maya bought boots at a shop selling shoes. (Maya / buy / boots / at / shoe shop)",
        "t": "Maya bought boots at a shoe shop."
      },
      {
        "sit": "Mention that the couple have a seven-year-old son. (they / have / seven-year-old son)",
        "t": "They have a seven-year-old son."
      },
      {
        "sit": "Tell your brother that his car keys are on the kitchen table. (your car keys / be / on / kitchen table)",
        "t": "Your car keys are on the kitchen table."
      },
      {
        "sit": "Say that loud noise gives you a headache. (loud noise / give / me / headache)",
        "t": "Loud noise gives me a headache."
      }
    ]
  },
  {
    "unit": 81,
    "summaryId": "The **-'s** possessive form (or just an apostrophe **-'** after plural nouns ending in *-s*) is used mainly for **people**, **animals**, **organizations/countries**, and **time expressions** (*your sister's name*, *my parents' house*, *today's news*). Conversely, for **inanimate objects**, parts of a thing, or long phrases, use the **the ... of ...** pattern (*the roof of the building*, *the end of the street*).",
    "points": [
      {
        "label": "A",
        "headingId": "-'s for people and singular animals",
        "ruleId": "Add **-'s** to singular living nouns to show possession or relationships: **Nadia's laptop**, **my brother's wife**, **the cat's tail**, **someone's bag**. The noun after **-'s** can be omitted if it is clear from context (*Whose umbrella is this? It's Dito's*, or *at my aunt's* = at my aunt's house).",
        "examples": [
          "Is that Farhan's scooter parked beside the gate?",
          "I borrowed my sister's tripod for the graduation photos.",
          "We stayed overnight at my uncle's in Cirebon."
        ]
      },
      {
        "label": "B",
        "headingId": "Plurals ending in -s (-') vs. Irregular plurals (-'s)",
        "ruleId": "For plural nouns that **already end in -s**, simply add an **apostrophe (-')** after the *-s*: **my parents' house**, **the students' lockers**, **my friends' flat**. However, if the plural noun **does not end in -s**, still use **-'s**: **the children's toys**, **men's jackets**, **women's shoes**, **people's opinions**.",
        "examples": [
          "My parents' wedding anniversary falls on the tenth of May.",
          "The children's boots were covered in mud after the hike.",
          "Excuse me, which floor is the women's clothing department on?"
        ]
      },
      {
        "label": "C",
        "headingId": "the ... of ... for inanimate objects, parts of things, and long phrases",
        "ruleId": "For lifeless objects, use **the ... of ...** (or *noun + noun*), not *-'s*: **the roof of the shed**, **the title of the book**, **the cause of the delay**, **the bottom of the page**, **the end of the road**. Also use **of** when the owner is described by a long clause (*the name of the technician who fixed our router*).",
        "examples": [
          "Please write the date at the top of the sheet.",
          "Engineers are still investigating the cause of the blackout.",
          "Do you remember the name of the guide who led our tour?"
        ]
      },
      {
        "label": "D",
        "headingId": "-'s / -s' for organizations, places/countries, and time",
        "ruleId": "We also commonly use **-'s** (or **-s'** for plural time) for **organizations** (= groups of people), **cities/countries**, and **time expressions**: **the company's policy**, **Indonesia's economy**, **today's meeting**, **tomorrow's weather**, **a week's holiday**, **ten minutes' walk**.",
        "examples": [
          "Have you checked tomorrow's train schedule yet?",
          "Staff welcomed the company's new parental leave policy.",
          "After six hours' driving, we stopped at a rest area."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "-'s / -s' (people, organizations, time)",
      "leftExample": "I read about the government's decision in yesterday's paper.",
      "rightLabel": "the ... of ... (inanimate objects & parts of things)",
      "rightExample": "You'll find a summary of the decision at the back of the report.",
      "noteId": "Use **-'s** for people, institutions (*the government's*), and time expressions (*yesterday's*), but use **the ... of ...** for parts of inanimate objects (*the back of the report*)."
    },
    "pitfall": {
      "wrong": "Please sign your full name at the page's bottom in blue ink.",
      "right": "Please sign your full name at the bottom of the page in blue ink.",
      "whyId": "*Page* is an inanimate object; parts of an object are expressed with **the top/bottom/front/back/end of the ...**, not *the page's bottom*."
    },
    "gaps": [
      {
        "s": "Excuse me, you're sitting in ___ chair — she just stepped out to take a call.",
        "a": "Nadia's",
        "o": [
          "Nadia",
          "Nadias'",
          "the chair of Nadia"
        ],
        "e": "Possession by a single person (*Nadia*) is expressed by adding **-'s**: **Nadia's chair**."
      },
      {
        "s": "My twin brothers share a study room, and ___ desk is always piled with comics.",
        "a": "my brothers'",
        "o": [
          "my brother's",
          "my brothers's",
          "my brothers"
        ],
        "e": "Since there are two owners (twin brothers, a plural noun ending in *-s*), the apostrophe is placed after the *-s*: **my brothers'**.",
        "c": "The desk is shared by both twin brothers."
      },
      {
        "s": "Technicians still haven't identified ___ the sudden server crash.",
        "a": "the cause of",
        "o": [
          "cause of",
          "the cause's",
          "a cause's"
        ],
        "e": "Abstract relationships with events or inanimate objects use the **the cause of ...** pattern."
      },
      {
        "s": "Which aisle has ___ formal shirts and ties?",
        "a": "men's",
        "o": [
          "mens'",
          "man's",
          "mens's"
        ],
        "e": "*Men* is an irregular plural form (without *-s*), so its possessive still uses **-'s**: **men's**."
      },
      {
        "s": "Have you looked through ___ agenda? Two items were added this morning.",
        "a": "today's",
        "o": [
          "today",
          "todays'",
          "the today's"
        ],
        "e": "Singular time expressions like *today*, *yesterday*, and *tomorrow* use **-'s**: **today's agenda**."
      },
      {
        "s": "Our seats were right at ___, yet we could hear every word clearly.",
        "a": "the back of the hall",
        "o": [
          "the hall's back",
          "back of the hall",
          "the halls' back"
        ],
        "e": "The back of a room/building (an inanimate object) uses **the back of the hall**, not *the hall's back*."
      },
      {
        "s": "All ___ lab coats must be hung neatly on the hooks before leaving.",
        "a": "the students'",
        "o": [
          "the student's",
          "the students's",
          "students"
        ],
        "e": "The words *All* and *coats* (plural) indicate multiple students, so use **the students'** (apostrophe after *-s*).",
        "c": "There are twenty students in the laboratory class."
      },
      {
        "s": "There's a great herbal tea shop right at ___.",
        "a": "the end of the street",
        "o": [
          "the street's end",
          "end of the street",
          "the streets' end"
        ],
        "e": "The end of a street (an inanimate object) is always expressed as **the end of the street**."
      },
      {
        "s": "Dr Putri specialises in ___ dental care and orthodontics.",
        "a": "children's",
        "o": [
          "childrens'",
          "childrens's",
          "children"
        ],
        "e": "*Children* is already plural without an *-s* ending, so it must take **-'s**: **children's** (not *childrens'*)."
      },
      {
        "s": "After ___ uninterrupted sleep, Gilang finally shook off his jet lag.",
        "a": "eight hours'",
        "o": [
          "eight hour's",
          "an eight hours'",
          "eight hours of the"
        ],
        "e": "Plural time durations without the article *a* take an apostrophe after *-s*: **eight hours' sleep**."
      },
      {
        "s": "Whose helmet is hanging on the mirror? — It's ___.",
        "a": "Pak Bambang's",
        "o": [
          "Pak Bambang",
          "of Pak Bambang",
          "Pak Bambangs"
        ],
        "e": "The **-'s** form can stand alone without repeating the word *helmet*: **It's Pak Bambang's**."
      },
      {
        "s": "Shareholders welcomed ___ plan to build a solar-powered factory.",
        "a": "the company's",
        "o": [
          "company's",
          "the companies'",
          "a company"
        ],
        "e": "A single company (organization) commonly uses **-'s**: **the company's plan**.",
        "c": "One single company announced this plan to its shareholders."
      },
      {
        "s": "Did you catch ___ the customer who phoned about the catering order?",
        "a": "the name of",
        "o": [
          "name of",
          "the customer's name of",
          "a name of"
        ],
        "e": "Because the person is followed by a long modifying clause (*who phoned about...*), use the **the name of ...** pattern."
      },
      {
        "s": "Rainwater was dripping through a gap in ___.",
        "a": "the roof of the shed",
        "o": [
          "the shed's roof",
          "roof of the shed",
          "the sheds' roof"
        ],
        "e": "Parts of a lifeless building like a shed roof are expressed as **the roof of the shed**."
      },
      {
        "s": "Full-time staff receive ___ paid holiday every calendar year.",
        "a": "three weeks'",
        "o": [
          "three week's",
          "a three weeks'",
          "three weeks of the"
        ],
        "e": "Plural time expressions (*three weeks*) before the noun *paid holiday* take a trailing apostrophe: **three weeks'**."
      }
    ],
    "fixes": [
      {
        "w": "The childrens' playground in our neighbourhood was repainted yesterday.",
        "r": "The children's playground in our neighbourhood was repainted yesterday.",
        "e": "*Children* is an irregular plural that doesn't end in *-s*, so the apostrophe goes before the *s*: **children's**."
      },
      {
        "w": "Have you seen the headline on the front page of today's newspaper?",
        "r": "Have you seen the headline on the front page of today's newspaper?",
        "e": "This sentence is correct: parts of a newspaper use **the front page of ...**, and time uses **today's**."
      },
      {
        "w": "We stayed at my parents's house in Bogor over the long weekend.",
        "r": "We stayed at my parents' house in Bogor over the long weekend.",
        "e": "The regular plural *parents* only needs an apostrophe added without another *s*: **my parents' house**."
      },
      {
        "w": "Jakarta remains the hub of Indonesia's financial sector.",
        "r": "Jakarta remains the hub of Indonesia's financial sector.",
        "e": "This sentence is correct: country names (**Indonesia's**) commonly use the **-'s** possessive form."
      },
      {
        "w": "Someone hung a damp towel over the chair's back.",
        "r": "Someone hung a damp towel over the back of the chair.",
        "e": "*Chair* is an inanimate object; its backrest is expressed as **the back of the chair**."
      },
      {
        "w": "Do you remember the name of the architect who designed this mosque?",
        "r": "Do you remember the name of the architect who designed this mosque?",
        "e": "This sentence is correct because a long person phrase (*the architect who...*) uses **the name of ...**."
      },
      {
        "w": "Yesterday meeting lasted forty minutes longer than expected.",
        "r": "Yesterday's meeting lasted forty minutes longer than expected.",
        "e": "The time expression *yesterday* modifying *meeting* requires **-'s**: **Yesterday's meeting**."
      },
      {
        "w": "The botanical garden is only fifteen minutes' walk from the hotel.",
        "r": "The botanical garden is only fifteen minutes' walk from the hotel.",
        "e": "This sentence is correct: a plural travel time uses an apostrophe after *-s* (**fifteen minutes' walk**)."
      }
    ],
    "builds": [
      {
        "sit": "Ask a classmate what her older sister's name is. (what / be / your older sister / name)",
        "t": "What is your older sister's name?",
        "v": [
          "What's your older sister's name?"
        ]
      },
      {
        "sit": "Say that the pharmacy is at the end of this road. (the pharmacy / be / at / end / of this road)",
        "t": "The pharmacy is at the end of this road."
      },
      {
        "sit": "Mention that your two parents' car is parked outside. (my parents / car / be / parked / outside)",
        "t": "My parents' car is parked outside."
      },
      {
        "sit": "Ask whether tomorrow's flight has been confirmed. (have / tomorrow / flight / be / confirm)",
        "t": "Has tomorrow's flight been confirmed?"
      },
      {
        "sit": "Tell your friend that the children's books are on the bottom shelf. (the children / books / be / on / bottom shelf)",
        "t": "The children's books are on the bottom shelf."
      },
      {
        "sit": "State that nobody knew the cause of the fire. (nobody / know / cause / of / fire)",
        "t": "Nobody knew the cause of the fire."
      },
      {
        "sit": "Say that the black helmet outside belongs to Bagas using \"Bagas's\". (the black helmet / outside / be / Bagas)",
        "t": "The black helmet outside is Bagas's."
      },
      {
        "sit": "Say that the staff welcomed the company's decision. (the staff / welcome / company / decision)",
        "t": "The staff welcomed the company's decision."
      }
    ]
  }
];
