import type { GiuUnitContent } from '../types';

export const GIU_DATA_053_068: GiuUnitContent[] = [
  {
    "unit": 53,
    "summaryId": "Several English verbs must be followed by the **-ing** form (gerund) rather than **to + base verb**. This pattern is used after verbs like **enjoy, mind, suggest, stop, finish, avoid**, and phrasal verbs like **give up** and **put off**.",
    "points": [
      {
        "label": "A",
        "headingId": "Verb + -ing (enjoy, mind, suggest, avoid, etc.)",
        "ruleId": "Use a **verb + -ing** after **enjoy, mind, suggest, stop, finish, postpone, consider, admit, deny, avoid, risk, imagine,** and **fancy**. For negative forms, place **not** right before the **-ing** form (**not -ing**).",
        "examples": [
          "Laras really enjoys cooking spicy Manadonese dishes on Sundays.",
          "Would you mind closing the curtains? The afternoon sun is very bright.",
          "When I'm tired, I prefer staying home and imagine not having any emails to answer."
        ]
      },
      {
        "label": "B",
        "headingId": "Phrasal verbs followed by -ing",
        "ruleId": "Many phrasal verbs are also always followed by the **-ing** form, especially **give up** (stop completely), **put off** (postpone), **go on / carry on** (continue), and **keep / keep on** (doing something continuously).",
        "examples": [
          "Pak Hendra gave up smoking five years ago and feels much healthier now.",
          "Don't put off booking your train tickets for Lebaran, or they'll sell out.",
          "Why do you keep checking your phone every two minutes?"
        ]
      },
      {
        "label": "C",
        "headingId": "Past form (having done) and passive form (being + V3)",
        "ruleId": "For completed actions after **admit, deny, regret**, we can use **having + V3** or simply **-ing** with a similar meaning. For a passive meaning after these verbs, use **being + V3**.",
        "examples": [
          "The courier admitted losing the parcel. (atau: admitted having lost the parcel.)",
          "They denied copying data from the company server.",
          "Nobody enjoys being kept waiting in a crowded clinic."
        ]
      },
      {
        "label": "D",
        "headingId": "Special rule after suggest",
        "ruleId": "The word **suggest** is NEVER followed by **to ...** or **object + to ...**. Use **suggest + -ing** or **suggest (that) + subject + base verb / should**.",
        "examples": [
          "Sofia suggested taking the MRT to Bundaran HI because of the traffic.",
          "My supervisor suggested that I apply for the leadership workshop."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "suggest + -ing",
      "leftExample": "Ethan suggested meeting at a coffee shop near Gambir.",
      "rightLabel": "suggest (that) + S + V1",
      "rightExample": "Ethan suggested that we meet at a coffee shop near Gambir.",
      "noteId": "Both **suggest** patterns are correct. Use **suggest + -ing** for general suggestions or when the doer is obvious, and use **suggest (that) + subject + base verb** when you want to specify who needs to do it. Never say *suggested to meet* or *suggested us to meet*."
    },
    "pitfall": {
      "wrong": "My colleague suggested me to take the morning flight to Medan.",
      "right": "My colleague suggested taking the morning flight to Medan.",
      "whyId": "In Indonesian, we often say \"menyarankan saya untuk...\", but in English, **suggest** cannot be followed by *me to do*. Use **suggested taking...** or **suggested that I take...**."
    },
    "gaps": [
      {
        "s": "Do you mind ___ the volume down a little? The baby is asleep.",
        "a": "turning",
        "o": [
          "to turn",
          "turn",
          "turned"
        ],
        "e": "The verb **mind** is always followed by the **-ing** form (**mind turning**)."
      },
      {
        "s": "Have you finished ___ the monthly sales report yet?",
        "a": "writing",
        "o": [
          "to write",
          "write",
          "written"
        ],
        "e": "After **finish**, the next verb must be in the **-ing** form."
      },
      {
        "s": "Because of the heavy rain, we decided against going out—in fact, Ardi suggested ___ board games at home.",
        "a": "playing",
        "o": [
          "to play",
          "us to play",
          "play"
        ],
        "e": "**Suggest** is followed directly by **-ing**, not *to play* or *us to play*."
      },
      {
        "s": "You shouldn't put off ___ the dentist if your tooth still hurts.",
        "a": "seeing",
        "o": [
          "to see",
          "see",
          "for seeing"
        ],
        "e": "The phrasal verb **put off** (= postpone) must be followed by the **-ing** form."
      },
      {
        "s": "Chloe has considered ___ to Yogyakarta because life there is calmer.",
        "a": "moving",
        "o": [
          "to move",
          "move",
          "for move"
        ],
        "e": "The verb **consider** is always followed by **-ing**, not *to + V1*."
      },
      {
        "s": "Please stop ___ so much noise—I'm on a video call with a client.",
        "a": "making",
        "o": [
          "to make",
          "make",
          "made"
        ],
        "e": "**Stop + -ing** means to stop an ongoing activity."
      },
      {
        "s": "Liam keeps ___ his umbrella on the commuter train.",
        "a": "leaving",
        "o": [
          "to leave",
          "leave",
          "left"
        ],
        "e": "**Keep + -ing** expresses a habit or a repeatedly occurring event."
      },
      {
        "s": "I don't fancy ___ in a long queue under the hot sun.",
        "a": "standing",
        "o": [
          "to stand",
          "stand",
          "for standing"
        ],
        "e": "**Fancy** (= to want to / feel like doing something) is always followed by **-ing**."
      },
      {
        "s": "To avoid ___ stuck in Friday evening traffic, we left the office at four.",
        "a": "getting",
        "o": [
          "to get",
          "get",
          "got"
        ],
        "e": "The verb **avoid** must be followed by the **-ing** form."
      },
      {
        "s": "The suspect denied ___ anywhere near the jewellery shop that night.",
        "a": "being",
        "o": [
          "to be",
          "be",
          "was"
        ],
        "e": "After **deny**, use the **-ing** form (**being** / **having been**)."
      },
      {
        "s": "Most celebrities dislike ___ photographed while eating with their children.",
        "a": "being",
        "o": [
          "to be",
          "be",
          "having"
        ],
        "e": "This sentence has a passive meaning (photographed by someone else), so after **dislike**, we use **being + V3**."
      },
      {
        "s": "After a short break, the technicians carried on ___ the air conditioner.",
        "a": "repairing",
        "o": [
          "to repair",
          "repair",
          "repaired"
        ],
        "e": "The phrasal verb **carry on** (= to continue) is followed by the **-ing** form."
      },
      {
        "s": "Can you imagine ___ on a tiny island with no internet connection?",
        "a": "living",
        "o": [
          "to live",
          "live",
          "lived"
        ],
        "e": "The verb **imagine** is always followed by **-ing**."
      },
      {
        "s": "At the meeting, Ibu Ratna suggested that our team ___ a clearer schedule.",
        "a": "prepare",
        "o": [
          "to prepare",
          "preparing",
          "prepares"
        ],
        "e": "After **suggest that + subject (our team)**, use the base verb (**prepare**) or **should prepare**."
      },
      {
        "s": "Reza admitted ___ deleted the shared folder by mistake.",
        "a": "having",
        "o": [
          "to have",
          "have",
          "had"
        ],
        "e": "Before *deleted* (V3), use **having** (**admitted having deleted**) for a past action being admitted."
      }
    ],
    "fixes": [
      {
        "w": "Do you enjoy to work from cafés, or is it too noisy for you?",
        "r": "Do you enjoy working from cafés, or is it too noisy for you?",
        "e": "**Enjoy** must be followed by **-ing** (**working**), never *to work*."
      },
      {
        "w": "My brother gave up drinking sweet iced tea two months ago.",
        "r": "My brother gave up drinking sweet iced tea two months ago.",
        "e": "The sentence is correct: **give up** is followed by the **-ing** form (**drinking**)."
      },
      {
        "w": "Emma suggested us to take a taxi from the station.",
        "r": "Emma suggested that we take a taxi from the station.",
        "e": "**Suggest** cannot be followed by *object + to V1*; use **suggested that we take...**."
      },
      {
        "w": "We postponed painting the fence because the weather was damp.",
        "r": "We postponed painting the fence because the weather was damp.",
        "e": "The sentence is correct: **postpone** is followed by the **-ing** form (**painting**)."
      },
      {
        "w": "You shouldn't risk to drive with worn-out tyres in the rainy season.",
        "r": "You shouldn't risk driving with worn-out tyres in the rainy season.",
        "e": "After **risk**, use the **-ing** form (**driving**), not *to drive*."
      },
      {
        "w": "Nobody minds being asked polite questions after a lecture.",
        "r": "Nobody minds being asked polite questions after a lecture.",
        "e": "The sentence is correct: the passive form after **mind** is **being + V3** (**being asked**)."
      },
      {
        "w": "Have they finished to renovate the lobby on the ground floor?",
        "r": "Have they finished renovating the lobby on the ground floor?",
        "e": "**Finish** must be followed by **-ing** (**renovating**), not *to renovate*."
      },
      {
        "w": "Even when it grew dark, the volunteers went on searching along the river.",
        "r": "Even when it grew dark, the volunteers went on searching along the river.",
        "e": "The sentence is correct: **go on + -ing** means to keep continuing the same activity."
      }
    ],
    "builds": [
      {
        "sit": "The room is chilly because the window is open. Ask someone politely using \"mind\". (do / you / mind / close / the window?)",
        "t": "Do you mind closing the window?",
        "v": [
          "Would you mind closing the window?"
        ]
      },
      {
        "sit": "Laras loves spending her weekends in the kitchen making Indonesian dishes. (Laras / enjoy / cook / Indonesian food / on weekends.)",
        "t": "Laras enjoys cooking Indonesian food on weekends."
      },
      {
        "sit": "Your father had today's newspaper earlier. Ask if he is done with it. (have / you / finish / read / today's newspaper?)",
        "t": "Have you finished reading today's newspaper?"
      },
      {
        "sit": "Lucas used to drink sugary soda, but he quit completely last year. (Lucas / give up / drink / sugary soda / last year.)",
        "t": "Lucas gave up drinking sugary soda last year."
      },
      {
        "sit": "Sudirman Road is jammed at 5 p.m. Advise your friend not to drive there then. (we / should / avoid / drive / through Sudirman / at five.)",
        "t": "We should avoid driving through Sudirman at five."
      },
      {
        "sit": "Traffic was terrible, so Sofia proposed taking the commuter train. (Sofia / suggest / take / the commuter train / instead.)",
        "t": "Sofia suggested taking the commuter train instead."
      },
      {
        "sit": "The police stopped a driver near a school, and he confessed that he was speeding. (the driver / admit / speed / near the school zone.)",
        "t": "The driver admitted speeding near the school zone."
      },
      {
        "sit": "People hate it when others interrupt them while they are presenting. (nobody / like / be / interrupt / during a presentation.)",
        "t": "Nobody likes being interrupted during a presentation."
      }
    ]
  },
  {
    "unit": 54,
    "summaryId": "Many verbs are followed by **to + base verb** (*to-infinitive*), for example to express plans, decisions, promises, offers, or efforts (**decide, plan, promise, offer, manage**). In addition, some verbs can be followed by **question word + to ...** such as **how to use** or **what to say**.",
    "points": [
      {
        "label": "A",
        "headingId": "Verb + to ... (decide, plan, promise, manage, etc.)",
        "ruleId": "Use **to + base verb** after **offer, decide, hope, deserve, promise, agree, plan, manage, afford, threaten, refuse, arrange, fail, forget,** and **learn**. The negative form is **not to + base verb**.",
        "examples": [
          "We decided to leave before dawn so the toll road would be clear.",
          "With rising rent prices, many young workers can't afford to live downtown.",
          "Ryan promised not to mention the surprise party to anyone."
        ]
      },
      {
        "label": "B",
        "headingId": "seem, appear, tend, pretend, claim (+ to be -ing / to have V3)",
        "ruleId": "The verbs **seem, appear, tend, pretend,** and **claim** are also followed by **to ...**. We can use **to be + -ing** for an ongoing action, and **to have + V3** for a past event.",
        "examples": [
          "Maya tends to speak faster whenever she feels nervous.",
          "He pretended to be reading his notes, but he was actually daydreaming.",
          "Wait—the locksmith seems to have fixed the gate already!"
        ]
      },
      {
        "label": "C",
        "headingId": "Verb + what / how / where / whether + to ...",
        "ruleId": "After **ask, decide, know, remember, forget, learn, understand, explain,** and **wonder**, we often use **question word + to ...**. The pattern **show / tell / ask / advise / teach + object + question word + to ...** is also very common.",
        "examples": [
          "Have you decided what to wear to Saturday's wedding reception?",
          "I wasn't sure whether to reply in English or Bahasa Indonesia.",
          "Can someone show me how to connect my laptop to this screen?"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Verb + to ... (Unit 54)",
      "leftExample": "Tari offered to drive her grandparents to the airport.",
      "rightLabel": "Verb + -ing (Unit 53)",
      "rightExample": "Tari enjoyed driving along the quiet coastal road.",
      "noteId": "Verbs oriented toward a next step or decision (**decide, plan, hope, offer, promise, refuse, manage**) take **to + V1**, whereas verbs like **enjoy, mind, finish, avoid, suggest** take **-ing**."
    },
    "pitfall": {
      "wrong": "She promised don't be late for the morning briefing.",
      "right": "She promised not to be late for the morning briefing.",
      "whyId": "Do not use *don't* after verbs like **promise** or **decide**. The negative form of the *to-infinitive* is always **not to + base verb** (**promised not to be**)."
    },
    "gaps": [
      {
        "s": "After comparing three clinics, we decided ___ an appointment with Dr. Wijaya.",
        "a": "to book",
        "o": [
          "booking",
          "book",
          "booked"
        ],
        "e": "The verb **decide** is always followed by **to + V1** (**to book**)."
      },
      {
        "s": "Our neighbour kindly offered ___ our cats while we were in Bali.",
        "a": "to feed",
        "o": [
          "feeding",
          "feed",
          "for feeding"
        ],
        "e": "After **offer**, use **to + V1** (**to feed**)."
      },
      {
        "s": "Although the suitcase was heavy, Nita managed ___ it up the stairs alone.",
        "a": "to carry",
        "o": [
          "carrying",
          "carry",
          "carried"
        ],
        "e": "**Manage** (= to succeed after trying) must be followed by **to + V1**."
      },
      {
        "s": "We agreed ___ work matters during our family dinner.",
        "a": "not to discuss",
        "o": [
          "to don't discuss",
          "not discussing",
          "don't discuss"
        ],
        "e": "The negative form after **agree** is **not to + base verb**."
      },
      {
        "s": "The shop owner refused ___ a refund without the original receipt.",
        "a": "to give",
        "o": [
          "giving",
          "give",
          "for giving"
        ],
        "e": "The verb **refuse** is always followed by **to + V1**."
      },
      {
        "s": "Fresh graduates often can't afford ___ a new car right away.",
        "a": "to buy",
        "o": [
          "buying",
          "buy",
          "bought"
        ],
        "e": "After **(can't) afford**, use **to + V1** (**to buy**)."
      },
      {
        "s": "Look at Gilang's wet jacket—it seems ___ heavily outside right now.",
        "c": "Rain is still falling at this moment.",
        "a": "to be raining",
        "o": [
          "raining",
          "to rain yesterday",
          "been raining"
        ],
        "e": "For an ongoing action right now after **seem**, use **to be + -ing**."
      },
      {
        "s": "Oh no, I can't find my e-money card. I appear ___ it at the cashier.",
        "c": "I left the shop ten minutes ago.",
        "a": "to have left",
        "o": [
          "leaving",
          "to leave tomorrow",
          "having left"
        ],
        "e": "After **appear**, a past event is expressed with **to have + V3**."
      },
      {
        "s": "At seventeen, Lily learned ___ a manual car in her hometown.",
        "a": "to drive",
        "o": [
          "driving",
          "drive",
          "drove"
        ],
        "e": "**Learn** is followed by **to + V1** (or **how to + V1**) for skills being learned."
      },
      {
        "s": "Do you know ___ to get to Ragunan Zoo by TransJakarta?",
        "a": "how",
        "o": [
          "what",
          "which",
          "who"
        ],
        "e": "To ask for directions to a place, use **know how to ...**."
      },
      {
        "s": "There were so many menu choices that Noah didn't know ___ to order.",
        "a": "what",
        "o": [
          "how",
          "where",
          "why"
        ],
        "e": "**What to order** means *what to order* from a menu."
      },
      {
        "s": "We're still wondering ___ to accept the offer or wait for a better one.",
        "a": "whether",
        "o": [
          "if",
          "what",
          "how"
        ],
        "e": "Before **to + V1** to express \"whether ... or ...\", use **whether to ...** (not *if to ...*)."
      },
      {
        "s": "You've worked tirelessly on this project—you truly deserve ___ a break.",
        "a": "to take",
        "o": [
          "taking",
          "take",
          "for taking"
        ],
        "e": "The verb **deserve** is followed by **to + V1** (**to take**)."
      },
      {
        "s": "My little nephew pretended ___ asleep when his mother told him to tidy his toys.",
        "a": "to be",
        "o": [
          "being",
          "be",
          "was"
        ],
        "e": "**Pretend** must be followed by **to + V1** (**to be**)."
      }
    ],
    "fixes": [
      {
        "w": "We plan visiting my grandmother in Solo next month.",
        "r": "We plan to visit my grandmother in Solo next month.",
        "e": "The verb **plan** is followed by **to + V1** (**plan to visit**), not *plan visiting*."
      },
      {
        "w": "How did the cat manage to climb onto the roof?",
        "r": "How did the cat manage to climb onto the roof?",
        "e": "The sentence is correct: **manage** is followed by **to + base verb** (**to climb**)."
      },
      {
        "w": "Daniel decided to don't apply for that night-shift job.",
        "r": "Daniel decided not to apply for that night-shift job.",
        "e": "The negative form after **decide** is **not to + V1**, not *to don't*."
      },
      {
        "w": "Could you explain to me how to fill in this customs form?",
        "r": "Could you explain to me how to fill in this customs form?",
        "e": "The sentence is correct: **explain (to somebody) how to + V1** is the standard pattern."
      },
      {
        "w": "I couldn't decide if to wear sneakers or formal shoes.",
        "r": "I couldn't decide whether to wear sneakers or formal shoes.",
        "e": "Before a **to-infinitive**, use **whether to ...**, not *if to ...*."
      },
      {
        "w": "The witnesses claimed to have seen a white van near the warehouse.",
        "r": "The witnesses claimed to have seen a white van near the warehouse.",
        "e": "The sentence is correct: **claim + to have + V3** refers to an earlier event."
      },
      {
        "w": "Why did the airline refuse compensating the stranded passengers?",
        "r": "Why did the airline refuse to compensate the stranded passengers?",
        "e": "**Refuse** must be followed by **to + V1** (**to compensate**), not *-ing*."
      },
      {
        "w": "Traffic in this district tends to get calmer after eight o'clock.",
        "r": "Traffic in this district tends to get calmer after eight o'clock.",
        "e": "The sentence is correct: **tend + to + V1** expresses a general tendency."
      }
    ],
    "builds": [
      {
        "sit": "You and your partner looked at several places in Bogor and chose to rent a small house. (we / decide / to rent / a small house / in Bogor.)",
        "t": "We decided to rent a small house in Bogor."
      },
      {
        "sit": "The invoice is due before Friday. Remind your colleague not to forget it. (don't / forget / to send / the invoice / before Friday.)",
        "t": "Don't forget to send the invoice before Friday.",
        "v": [
          "Do not forget to send the invoice before Friday."
        ]
      },
      {
        "sit": "You told Ryan a secret and he gave his word he wouldn't reveal it. (Ryan / promise / not / to reveal / our secret.)",
        "t": "Ryan promised not to reveal our secret."
      },
      {
        "sit": "The projector was broken, yet your coworker somehow fixed it. Ask how! (how / did / you / manage / to fix / the projector?)",
        "t": "How did you manage to fix the projector?"
      },
      {
        "sit": "Apartments are too expensive for them right now. (they / can't / afford / to buy / an apartment / yet.)",
        "t": "They can't afford to buy an apartment yet.",
        "v": [
          "They cannot afford to buy an apartment yet."
        ]
      },
      {
        "sit": "Every person in this building greets Emma warmly. Use \"seem\". (Emma / seem / to know / everyone / in this building.)",
        "t": "Emma seems to know everyone in this building."
      },
      {
        "sit": "You have never used the office scanner before. Ask a coworker to show you. (can / you / show / me / how / to use / this scanner?)",
        "t": "Can you show me how to use this scanner?"
      },
      {
        "sit": "You spotted an old acquaintance at the mall, and he acted like he didn't see you. (he / pretend / not / to see / me / at the mall.)",
        "t": "He pretended not to see me at the mall."
      }
    ]
  },
  {
    "unit": 55,
    "summaryId": "Many verbs use the **verb + object + to ...** pattern when we want, ask, tell, or allow someone else to do something (for example, **want you to stay, remind him to call**). However, note two important exceptions: **advise/allow** change patterns depending on whether there is an object, while **make** and **let** are followed by the base verb without **to**.",
    "points": [
      {
        "label": "A",
        "headingId": "want, ask, expect, would like (+ object) + to ...",
        "ruleId": "The verbs **want, ask, help, expect, beg, would like,** and **would prefer** can be used directly with **to ...** or with **object + to ...**. Remember: never use *want that ...* in English.",
        "examples": [
          "Do you want me to pick you up from the train station?",
          "We expected the technician to arrive at nine, but he came at ten.",
          "Ibu Maya would like everyone to submit their slides before noon."
        ]
      },
      {
        "label": "B",
        "headingId": "tell, remind, warn, invite, persuade + object + to ...",
        "ruleId": "The verbs **tell, remind, force, encourage, teach, enable, order, warn, invite, persuade,** and **get** (= to persuade) are followed by **object + to ...** (or **not to ...**). In passive sentences, the pattern becomes **be told / warned / reminded + (not) to ...**.",
        "examples": [
          "Please remind Ethan to bring his ID card tomorrow morning.",
          "Who taught your sister to speak Mandarin so fluently?",
          "Hikers were warned not to camp near the river during heavy rain."
        ]
      },
      {
        "label": "C",
        "headingId": "advise and allow: two different patterns",
        "ruleId": "Without a personal object, use **advise / allow + -ing**. If there is a personal object (or in the passive form), use **advise / allow + object + to ...** (**be advised / allowed to ...**).",
        "examples": [
          "The hospital doesn't allow smoking anywhere on the premises.",
          "The hospital doesn't allow visitors to smoke anywhere on the premises.",
          "Students aren't allowed to use calculators in Part One of the test."
        ]
      },
      {
        "label": "D",
        "headingId": "make and let + object + base verb (without to)",
        "ruleId": "In active sentences, **make** and **let** are followed by **object + base verb** without **to** (**make somebody do, let somebody do**). Specifically for **make** in the passive form, the word **to** must reappear: **be made to do**.",
        "examples": [
          "Cutting shallots always makes my eyes water.",
          "Let me carry one of those grocery bags for you.",
          "The passengers were made to wait two hours at the boarding gate."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "allow + -ing (without object)",
      "leftExample": "They don't allow parking in front of the fire station.",
      "rightLabel": "allow + object + to ...",
      "rightExample": "They don't allow drivers to park in front of the fire station.",
      "noteId": "Pay attention to the presence of an object after **allow** (and **advise**): it is directly followed by **-ing** when no person is mentioned, but it requires **to + V1** as soon as there is a personal object (**drivers to park**) or when made passive (**Drivers aren't allowed to park**)."
    },
    "pitfall": {
      "wrong": "Do you want that I book a Grab car for your parents?",
      "right": "Do you want me to book a Grab car for your parents?",
      "whyId": "A direct translation of \"Do you want that I...\" results in an incorrect sentence (*want that I...*). In English, use **want + object + to + base verb** (**want me to book**)."
    },
    "gaps": [
      {
        "s": "My dentist advised ___ my toothbrush every three months.",
        "a": "changing",
        "o": [
          "to change",
          "change",
          "changed"
        ],
        "e": "Since there is no personal object after **advised**, use the **-ing** form (**advised changing**)."
      },
      {
        "s": "My dentist advised me ___ sugary snacks late at night.",
        "a": "to avoid",
        "o": [
          "avoiding",
          "avoid",
          "avoided"
        ],
        "e": "Since there is an object **me** after **advised**, use **to + V1** (**advised me to avoid**)."
      },
      {
        "s": "Why didn't your supervisor let you ___ home early when you had a fever?",
        "a": "go",
        "o": [
          "to go",
          "going",
          "went"
        ],
        "e": "After **let + object**, use the base verb without **to** (**let you go**)."
      },
      {
        "s": "That heartwarming commercial made my mother ___ tears of joy.",
        "a": "shed",
        "o": [
          "to shed",
          "shedding",
          "sheds"
        ],
        "e": "**Make + object** in active sentences is followed by the base verb without **to** (**made my mother shed**)."
      },
      {
        "s": "Because of an error on the form, we were made ___ the whole document.",
        "a": "to rewrite",
        "o": [
          "rewrite",
          "rewriting",
          "rewrote"
        ],
        "e": "In the passive form (**were made**), the word **to** must be used (**were made to rewrite**)."
      },
      {
        "s": "Did you manage to persuade Riko ___ our futsal team?",
        "a": "to join",
        "o": [
          "joining",
          "join",
          "that he joins"
        ],
        "e": "**Persuade + object** is always followed by **to + V1** (**persuade Riko to join**)."
      },
      {
        "s": "The lifeguard warned the children ___ too far from the shore.",
        "a": "not to swim",
        "o": [
          "don't swim",
          "not swimming",
          "to not swimming"
        ],
        "e": "The negative pattern after **warn + object** is **not to + V1** (**warned ... not to swim**)."
      },
      {
        "s": "Does this museum allow ___ flash photographs inside the gallery?",
        "a": "taking",
        "o": [
          "to take",
          "take",
          "took"
        ],
        "e": "Without a personal object after **allow**, use the **-ing** form (**allow taking**)."
      },
      {
        "s": "Visitors are not allowed ___ food or drinks into the auditorium.",
        "a": "to bring",
        "o": [
          "bringing",
          "bring",
          "brought"
        ],
        "e": "In the passive form (**are not allowed**), use **to + V1** (**to bring**)."
      },
      {
        "s": "What enabled the small startup ___ so rapidly across Southeast Asia?",
        "a": "to grow",
        "o": [
          "growing",
          "grow",
          "grew"
        ],
        "e": "**Enable + object** is always followed by **to + V1** (**enabled the small startup to grow**)."
      },
      {
        "s": "Sari's parents always encouraged ___ questions and stay curious.",
        "a": "her to ask",
        "o": [
          "that she asks",
          "her asking",
          "her ask"
        ],
        "e": "Use the pattern **encourage + object + to + V1** (**encouraged her to ask**)."
      },
      {
        "s": "I couldn't get the printer ___ properly, so I called IT support.",
        "a": "to work",
        "o": [
          "work",
          "worked",
          "for working"
        ],
        "e": "**Get + object + to V1** means managing to make something work or persuading someone."
      },
      {
        "s": "Please remind ___ the gas stove before he leaves the house.",
        "a": "Oliver to check",
        "o": [
          "that Oliver checks",
          "Oliver check",
          "Oliver checking"
        ],
        "e": "**Remind** uses the pattern **remind + object + to + V1** (**remind Oliver to check**)."
      },
      {
        "s": "Can you help me ___ these chairs into the meeting room?",
        "a": "move",
        "o": [
          "moving",
          "moved",
          "for move"
        ],
        "e": "After **help + object**, we can use the base verb (**move**) or *to move*, but not *-ing*."
      }
    ],
    "fixes": [
      {
        "w": "My father taught me to ride a bicycle in the park.",
        "r": "My father taught me to ride a bicycle in the park.",
        "e": "The sentence is correct: **teach + object + to + V1** (**taught me to ride**)."
      },
      {
        "w": "I want that everyone arrives ten minutes before the ceremony.",
        "r": "I want everyone to arrive ten minutes before the ceremony.",
        "e": "**Want** is never followed by *that ...*; use **want + object + to + V1**."
      },
      {
        "w": "Please let me to explain what actually happened.",
        "r": "Please let me explain what actually happened.",
        "e": "After **let + object**, do not use **to** (**let me explain**)."
      },
      {
        "w": "The flight attendant asked passengers to fasten their seatbelts.",
        "r": "The flight attendant asked passengers to fasten their seatbelts.",
        "e": "The sentence is correct: **ask + object + to + V1**."
      },
      {
        "w": "When I worked there, trainees were made clean the espresso machine daily.",
        "r": "When I worked there, trainees were made to clean the espresso machine daily.",
        "e": "The passive form **were made** must be followed by **to + V1** (**were made to clean**)."
      },
      {
        "w": "The cinema doesn't allow recording any part of the film.",
        "r": "The cinema doesn't allow recording any part of the film.",
        "e": "The sentence is correct: without a personal object, **allow** is followed by **-ing** (**allow recording**)."
      },
      {
        "w": "Who persuaded you buying such an expensive blender?",
        "r": "Who persuaded you to buy such an expensive blender?",
        "e": "**Persuade + object** must be followed by **to + V1** (**persuaded you to buy**)."
      },
      {
        "w": "Heavy fog forced the pilot to divert the plane to Surabaya.",
        "r": "Heavy fog forced the pilot to divert the plane to Surabaya.",
        "e": "The sentence is correct: **force + object + to + V1**."
      }
    ],
    "builds": [
      {
        "sit": "Hand a spreadsheet to your assistant and ask them to check the figures carefully using \"want\". (I / want / you / to check / these figures / carefully.)",
        "t": "I want you to check these figures carefully."
      },
      {
        "sit": "Ethan needs his passport tomorrow. Ask his sister to remind him. (please / remind / Ethan / to bring / his passport / tomorrow.)",
        "t": "Please remind Ethan to bring his passport tomorrow."
      },
      {
        "sit": "A building was unsafe, so the security guard told you and your friends not to go in. (the security guard / warn / us / not / to enter.)",
        "t": "The security guard warned us not to enter."
      },
      {
        "sit": "Your parents supported your choice to study engineering. (my parents / encourage / me / to study / engineering.)",
        "t": "My parents encouraged me to study engineering."
      },
      {
        "sit": "Eating is prohibited inside the library. State the rule using \"allow\" without an object. (they / don't / allow / eat / inside the library.)",
        "t": "They don't allow eating inside the library.",
        "v": [
          "They do not allow eating inside the library."
        ]
      },
      {
        "sit": "Feeding monkeys at the park is prohibited for visitors. Use passive \"allowed\". (visitors / aren't / allow / to feed / the monkeys.)",
        "t": "Visitors aren't allowed to feed the monkeys.",
        "v": [
          "Visitors are not allowed to feed the monkeys."
        ]
      },
      {
        "sit": "The movie was so sad that everyone in the cinema cried. Use \"made\". (that sad movie / make / everyone / in the cinema / cry.)",
        "t": "That sad movie made everyone in the cinema cry."
      },
      {
        "sit": "Ask your friend if their boss will permit them to leave early today using \"let\". (will / your boss / let / you / leave / early / today?)",
        "t": "Will your boss let you leave early today?"
      }
    ]
  },
  {
    "unit": 56,
    "summaryId": "Some verbs can be followed by either **-ing** or **to ...**, but some groups have the **same meaning** (**begin, start, continue**), while others **change meaning drastically** (**remember, forget, regret, go on**). The main key is the timeline: **-ing** usually refers to an action that happened earlier, while **to ...** refers to an action that is about to happen.",
    "points": [
      {
        "label": "A",
        "headingId": "Same meaning: begin, start, continue, intend, bother",
        "ruleId": "The verbs **begin, start, continue, intend,** and **bother** can be followed by **-ing** or **to ...** with no difference in meaning. However, avoid two consecutive **-ing** forms: after **starting / beginning**, use **to ...** (for example, **It's starting to rain**, not *starting raining*).",
        "examples": [
          "At six o'clock, commuters began arriving at Manggarai Station. (atau: began to arrive)",
          "Don't bother ironing that T-shirt—I'm only wearing it in the garden.",
          "Grab your umbrella! Dark clouds are gathering and it's starting to drizzle."
        ]
      },
      {
        "label": "B",
        "headingId": "remember / forget + -ing vs remember / forget + to ...",
        "ruleId": "**Remember + -ing** and **(never) forget + -ing** mean remembering (or never forgetting) the memory of something **already done**. Conversely, **remember / forget + to ...** means remembering or forgetting a **task that needs to be done**.",
        "examples": [
          "I clearly remember locking the back door—I even checked the handle twice.",
          "Please remember to lock the back door before you go to bed.",
          "Tari will never forget seeing Mount Rinjani for the first time."
        ]
      },
      {
        "label": "C",
        "headingId": "regret + -ing vs regret + to say / tell / inform",
        "ruleId": "**Regret + -ing** means regretting something already done in the past. Conversely, **regret + to say / to tell you / to inform you** is used in formal situations to deliver bad news right now.",
        "examples": [
          "Ardi regrets quitting piano lessons when he was in junior high school.",
          "We regret to inform passengers that Flight GA-412 has been delayed."
        ]
      },
      {
        "label": "D",
        "headingId": "go on + -ing vs go on + to ...",
        "ruleId": "**Go on + -ing** means to continue the same activity. Conversely, **go on + to ...** means to move on to a new thing or the next stage after finishing something.",
        "examples": [
          "Even after the bell rang, the speaker went on talking about the budget.",
          "After explaining the causes of inflation, Dr. Salim went on to discuss possible solutions."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "remember + -ing (memory)",
      "leftExample": "I remember paying the electricity bill on Monday morning.",
      "rightLabel": "remember + to ... (task)",
      "rightExample": "I remembered to pay the electricity bill before the deadline.",
      "noteId": "In **remember paying**, the act of paying happened first and was remembered later (\"I remember paying back then\"). In **remembered to pay**, a person remembered their obligation first and then paid (\"I didn't forget to pay\")."
    },
    "pitfall": {
      "wrong": "Oh no, the rice is still raw because I forgot pressing the cook button!",
      "right": "Oh no, the rice is still raw because I forgot to press the cook button!",
      "whyId": "Because the button **was not pressed** (forgot to do the task), use **forgot to press**, not *forgot pressing*. The *forget + -ing* form is only used for memories that actually happened."
    },
    "gaps": [
      {
        "s": "Did you remember ___ your mother on her birthday yesterday?",
        "c": "You promised yourself not to miss calling her.",
        "a": "to call",
        "o": [
          "calling",
          "call",
          "called"
        ],
        "e": "The context asks whether the task of calling was actually done, so it is appropriate to use **remember to call**."
      },
      {
        "s": "I distinctly remember ___ my glasses on the bedside table, yet they aren't here!",
        "c": "I have a clear memory of putting them there last night.",
        "a": "putting",
        "o": [
          "to put",
          "put",
          "for putting"
        ],
        "e": "Recalling an action already done last night uses **remember + -ing** (**putting**)."
      },
      {
        "s": "We regret ___ you that your scholarship application was unsuccessful this year.",
        "a": "to inform",
        "o": [
          "informing",
          "inform",
          "informed"
        ],
        "e": "To officially deliver bad news right now, use **regret to inform**."
      },
      {
        "s": "Sofia now regrets ___ so much money on clothes she rarely wears.",
        "a": "spending",
        "o": [
          "to spend",
          "spend",
          "spent"
        ],
        "e": "Regretting a past action uses **regret + -ing** (**spending** / **having spent**)."
      },
      {
        "s": "My grandfather will never forget ___ the radio broadcast on Independence Day in 1945.",
        "a": "hearing",
        "o": [
          "to hear",
          "hear",
          "heard"
        ],
        "e": "An unforgettable memory of a past event uses **never forget + -ing** (**hearing**)."
      },
      {
        "s": "Don't forget ___ your e-toll balance before entering the highway.",
        "a": "to top up",
        "o": [
          "topping up",
          "top up",
          "topped up"
        ],
        "e": "A reminder to do something later uses **don't forget + to + V1**."
      },
      {
        "s": "After winning the provincial cup, the young badminton player went on ___ an Asian title.",
        "c": "Winning the Asian title was the next stage of her career.",
        "a": "to win",
        "o": [
          "winning",
          "win",
          "won"
        ],
        "e": "Moving on to a new achievement/stage afterward uses **go on + to + V1** (**to win**)."
      },
      {
        "s": "Although everyone looked sleepy, Uncle Dedi went on ___ the same fishing story.",
        "c": "He did not stop telling that story.",
        "a": "telling",
        "o": [
          "to tell",
          "tell",
          "told"
        ],
        "e": "Continuing the same activity without stopping uses **go on + -ing** (**telling**)."
      },
      {
        "s": "Put your laundry inside—it's beginning ___ quite hard.",
        "a": "to rain",
        "o": [
          "raining",
          "rain",
          "rained"
        ],
        "e": "After the continuous form **beginning**, use **to rain** (avoid *beginning raining*)."
      },
      {
        "s": "Do you remember ___ lost in Kyoto when our phone batteries died?",
        "c": "You and your friend actually got lost on that trip.",
        "a": "getting",
        "o": [
          "to get",
          "get",
          "got"
        ],
        "e": "Recalling a past experience that already happened uses **remember + -ing** (**getting**)."
      },
      {
        "s": "Liam forgot ___ his alarm last night, so he woke up at half past eight.",
        "a": "to set",
        "o": [
          "setting",
          "set",
          "for setting"
        ],
        "e": "Because the alarm was not set, use **forgot to set** (forgot to do something)."
      },
      {
        "s": "I don't regret ___ Jakarta for a smaller coastal town—life here is peaceful.",
        "a": "leaving",
        "o": [
          "to leave",
          "leave",
          "left"
        ],
        "e": "Not regretting a decision already made in the past uses **don't regret + -ing**."
      },
      {
        "s": "First the chef demonstrated how to make the spice paste, and then she went on ___ the coconut milk.",
        "c": "Preparing the coconut milk was the next step.",
        "a": "to prepare",
        "o": [
          "preparing",
          "prepare",
          "prepared"
        ],
        "e": "Moving on to the next new step uses **went on to prepare**."
      },
      {
        "s": "Please remember ___ a copy of the receipt for our travel claim.",
        "a": "to keep",
        "o": [
          "keeping",
          "keep",
          "kept"
        ],
        "e": "A message not to forget to do a task uses **remember to + V1** (**to keep**)."
      }
    ],
    "fixes": [
      {
        "w": "Did you remember turning off the air conditioner before leaving the hotel?",
        "r": "Did you remember to turn off the air conditioner before leaving the hotel?",
        "e": "Asking whether the obligation to turn off the AC was done uses **remember to turn off**."
      },
      {
        "w": "I still remember riding on the back of my father's Vespa as a child.",
        "r": "I still remember riding on the back of my father's Vespa as a child.",
        "e": "The sentence is already correct: **remember + -ing** is used to recall the past."
      },
      {
        "w": "We regret informing you that tonight's concert has been cancelled.",
        "r": "We regret to inform you that tonight's concert has been cancelled.",
        "e": "Official announcements of bad news use **regret to inform**, not *regret informing*."
      },
      {
        "w": "After working as a nurse for six years, Maya went on to study medicine.",
        "r": "After working as a nurse for six years, Maya went on to study medicine.",
        "e": "The sentence is already correct: **went on to study** indicates a transition to a new level or activity."
      },
      {
        "w": "Hurry up, the baby is starting crying again!",
        "r": "Hurry up, the baby is starting to cry again!",
        "e": "After **starting** (the *-ing* form), use **to cry**, not two *-ing* forms in a row (*starting crying*)."
      },
      {
        "w": "Damar regrets not learning to swim when he lived near the coast.",
        "r": "Damar regrets not learning to swim when he lived near the coast.",
        "e": "The sentence is already correct: negative past regret is in the form of **regret not + -ing**."
      },
      {
        "w": "I'll never forget to taste fresh durian in Medan for the first time.",
        "r": "I'll never forget tasting fresh durian in Medan for the first time.",
        "e": "Memories of a first experience in the past must use **never forget + -ing** (**tasting**)."
      },
      {
        "w": "Even though nobody laughed, Riko went on cracking jokes all evening.",
        "r": "Even though nobody laughed, Riko went on cracking jokes all evening.",
        "e": "The sentence is already correct: **went on + -ing** means continuing to do the same activity."
      }
    ],
    "builds": [
      {
        "sit": "You want to know if your roommate unplugged the iron before going out. (did / you / remember / to unplug / the iron?)",
        "t": "Did you remember to unplug the iron?"
      },
      {
        "sit": "You met Pak Surya in Surabaya once, and the memory is very clear. (I / clearly / remember / meet / Pak Surya / in Surabaya.)",
        "t": "I clearly remember meeting Pak Surya in Surabaya."
      },
      {
        "sit": "Seeing Mount Bromo at sunrise was an unforgettable memory for Tari. (Tari / will / never / forget / see / Mount Bromo / at sunrise.)",
        "t": "Tari will never forget seeing Mount Bromo at sunrise."
      },
      {
        "sit": "Tell your brother not to forget watering the plants tomorrow morning. (don't / forget / to water / the plants / tomorrow morning.)",
        "t": "Don't forget to water the plants tomorrow morning.",
        "v": [
          "Do not forget to water the plants tomorrow morning."
        ]
      },
      {
        "sit": "Ardi sold his grandfather's old watch years ago, and now he feels sorry he did that. (Ardi / regret / sell / his grandfather's old watch.)",
        "t": "Ardi regrets selling his grandfather's old watch."
      },
      {
        "sit": "Write a polite formal line announcing a cancellation using \"regret\". (we / regret / to inform / you / of the cancellation.)",
        "t": "We regret to inform you of the cancellation."
      },
      {
        "sit": "Chloe graduated first, and in the next stage of her life she became a surgeon. (after graduating, / Chloe / go on / to become / a surgeon.)",
        "t": "After graduating, Chloe went on to become a surgeon."
      },
      {
        "sit": "Tiny raindrops are just beginning to fall right now. Use \"it's starting\". (look, / it's / start / to drizzle / outside.)",
        "t": "Look, it's starting to drizzle outside.",
        "v": [
          "Look, it is starting to drizzle outside."
        ]
      }
    ]
  },
  {
    "unit": 57,
    "summaryId": "The verbs **try, need,** and **help** have different patterns and shades of meaning when followed by **to ...** or **-ing**. Understanding the differences helps us distinguish making a hard effort (**try to do**) from testing a solution (**try doing**), as well as active needs (**need to do**) from passive meanings (**need doing**).",
    "points": [
      {
        "label": "A",
        "headingId": "try to do (make a strong effort) vs try doing (try a method/solution)",
        "ruleId": "**Try + to ...** means putting effort into doing something difficult or challenging. Conversely, **try + -ing** means doing something as an experiment or method to see if it solves a problem.",
        "examples": [
          "Please be quiet—I'm trying to concentrate on these tax figures.",
          "Rudi tried to loosen the rusty bolt, but it wouldn't move at all.",
          "If the soup tastes a bit flat, try adding a squeeze of lime juice."
        ]
      },
      {
        "label": "B",
        "headingId": "need to do (active) vs something needs -ing (passive meaning)",
        "ruleId": "If the subject is the doer who needs to act, use **need + to ...** (**I need to sleep**). However, if the subject is an object or thing that \"needs to receive an action\" (equivalent to *needs to be done*), we can use **need + -ing**.",
        "examples": [
          "We need to leave now if we want to catch the first ferry.",
          "Look at the dust on those shelves—they really need wiping.",
          "My phone battery drains so fast; I think it needs replacing."
        ]
      },
      {
        "label": "C",
        "headingId": "help (to) do vs can't help -ing",
        "ruleId": "After **help** (with or without an object), we can use **to + V1** or directly **V1** (**help me pack** / **help me to pack**). However, the phrase **can't help + -ing** has a very different meaning: *unable to stop oneself from doing something*.",
        "examples": [
          "Everybody helped clean up the community hall after the bazaar. (atau: helped to clean up)",
          "Can you help me carry this potted plant onto the porch?",
          "His excuse was so absurd that we couldn't help laughing."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "try + to ... (hard effort)",
      "leftExample": "I tried to reach the top shelf, but I wasn't tall enough.",
      "rightLabel": "try + -ing (testing a solution)",
      "rightExample": "The Wi-Fi is slow—have you tried restarting the router?",
      "noteId": "In **tried to reach**, reaching the shelf itself is difficult. In **tried restarting**, restarting the router is easy; what is being tested is whether the step successfully speeds up the Wi-Fi."
    },
    "pitfall": {
      "wrong": "Whenever I hear that nostalgic song, I can't help to think of high school.",
      "right": "Whenever I hear that nostalgic song, I can't help thinking of high school.",
      "whyId": "The phrase **can't help** (= unable to control oneself) must be followed by **-ing** (**can't help thinking**), never *to + base verb*."
    },
    "gaps": [
      {
        "s": "A: My laptop screen has frozen again. B: Try ___ it down by holding the power button.",
        "c": "B is suggesting a method that might fix the problem.",
        "a": "shutting",
        "o": [
          "to shut",
          "shut",
          "shuts"
        ],
        "e": "Suggesting a method as a trial solution uses **try + -ing** (**shutting**)."
      },
      {
        "s": "Emma tried ___ her eyes open during the midnight bus ride, but she fell asleep within minutes.",
        "c": "Staying awake required effort, and she failed.",
        "a": "to keep",
        "o": [
          "keeping",
          "keep",
          "kept"
        ],
        "e": "Making a hard effort to do something difficult uses **try + to + V1** (**tried to keep**)."
      },
      {
        "s": "Look how tall the grass in the front yard is—it urgently needs ___.",
        "a": "cutting",
        "o": [
          "to cut",
          "cut",
          "cuts"
        ],
        "e": "The subject **it** (the grass) needs cutting (passive meaning), so **needs + -ing** (**cutting**) is used."
      },
      {
        "s": "I need ___ by the ATM before we go to the traditional market.",
        "a": "to stop",
        "o": [
          "stopping",
          "stop",
          "stopped"
        ],
        "e": "The subject **I** is the doer who needs to perform the action, so use **need + to + V1**."
      },
      {
        "s": "The kitten looked so funny chasing its own tail that I couldn't help ___.",
        "a": "smiling",
        "o": [
          "to smile",
          "smile",
          "smiled"
        ],
        "e": "**Can't / couldn't help** (= unable to resist) must be followed by **-ing**."
      },
      {
        "s": "Would you mind helping me ___ these tables for the workshop?",
        "a": "arrange",
        "o": [
          "arranging",
          "arranged",
          "for arranging"
        ],
        "e": "After **help + object**, use the base verb (**arrange**) or *to arrange*, not *-ing*."
      },
      {
        "s": "If you can't reach Ethan on WhatsApp, try ___ his office landline.",
        "c": "Calling the landline is an easy alternative to test.",
        "a": "calling",
        "o": [
          "to call",
          "call",
          "called"
        ],
        "e": "Trying another alternative to see the result uses **try + -ing** (**calling**)."
      },
      {
        "s": "The paramedics tried ___ the injured climber before dark, despite the steep trail.",
        "c": "Reaching the climber was a difficult rescue effort.",
        "a": "to reach",
        "o": [
          "reaching",
          "reach",
          "reached"
        ],
        "e": "A difficult rescue effort is expressed with **tried to reach**."
      },
      {
        "s": "This winter jacket smells musty after months in the cupboard; it needs ___.",
        "a": "airing",
        "o": [
          "to air",
          "air",
          "aired"
        ],
        "e": "**It needs airing** has a passive meaning (*it needs to be aired*)."
      },
      {
        "s": "She tried ___ a herbal pillow, and surprisingly her insomnia improved.",
        "c": "Using the pillow was an experiment to help her sleep.",
        "a": "using",
        "o": [
          "to use",
          "use",
          "used"
        ],
        "e": "Trying an object or method to test its effectiveness uses **tried + -ing**."
      },
      {
        "s": "I can't help ___ that we've forgotten to pack something important.",
        "a": "feeling",
        "o": [
          "to feel",
          "feel",
          "felt"
        ],
        "e": "The phrase **can't help + -ing** means unable to hold back that feeling."
      },
      {
        "s": "Your passport expires in five months, so you need ___ it before your trip.",
        "a": "to renew",
        "o": [
          "renewing",
          "renew",
          "renewed"
        ],
        "e": "Since **you** are the one taking care of the passport, use **need to renew**."
      },
      {
        "s": "Several loose roof tiles need ___ before the monsoon rains arrive.",
        "a": "fixing",
        "o": [
          "to fix",
          "fix",
          "fixed"
        ],
        "e": "The loose tiles \"need to be repaired\" (passive meaning): **need fixing**."
      },
      {
        "s": "Liam tried ___ to the cashier in Japanese, but he forgot half the words.",
        "c": "Speaking Japanese was hard for him.",
        "a": "to speak",
        "o": [
          "speaking",
          "speak",
          "spoke"
        ],
        "e": "Trying to do something difficult for him uses **tried to speak**."
      }
    ],
    "fixes": [
      {
        "w": "Your bicycle chain is squeaking loudly—it needs oiling.",
        "r": "Your bicycle chain is squeaking loudly—it needs oiling.",
        "e": "The sentence is correct: **it needs oiling** has a passive meaning (the chain needs to be lubricated)."
      },
      {
        "w": "I couldn't help to yawn during the three-hour budget meeting.",
        "r": "I couldn't help yawning during the three-hour budget meeting.",
        "e": "After **couldn't help**, you must use the **-ing** form (**yawning**)."
      },
      {
        "w": "If the stain won't come out with soap, try soaking the shirt in warm water.",
        "r": "If the stain won't come out with soap, try soaking the shirt in warm water.",
        "e": "The sentence is correct: **try soaking** suggests a method to try out."
      },
      {
        "w": "These wooden chairs are wobbly and urgently need to repair.",
        "r": "These wooden chairs are wobbly and urgently need repairing.",
        "e": "The chair does not fix itself; use **need repairing** (or *need to be repaired*)."
      },
      {
        "w": "Can someone help me carrying this printer to the second floor?",
        "r": "Can someone help me carry this printer to the second floor?",
        "e": "After **help + object**, use **carry** or **to carry**, not *carrying*."
      },
      {
        "w": "Ryan tried to persuade his uncle to rest, but the old man kept gardening.",
        "r": "Ryan tried to persuade his uncle to rest, but the old man kept gardening.",
        "e": "The sentence is correct: **tried to persuade** shows an unsuccessful effort."
      },
      {
        "w": "Do we need printing the boarding passes, or is the QR code enough?",
        "r": "Do we need to print the boarding passes, or is the QR code enough?",
        "e": "The subject **we** is the active doer, so it must use **need to print**."
      },
      {
        "w": "Walking past that bakery, I can never help buying warm cinnamon rolls.",
        "r": "Walking past that bakery, I can never help buying warm cinnamon rolls.",
        "e": "The sentence is correct: **can never help + -ing** means never being able to resist buying."
      }
    ],
    "builds": [
      {
        "sit": "The wardrobe was very heavy, and Rudi made an effort to lift it by himself. (Rudi / try / to lift / the heavy wardrobe / alone.)",
        "t": "Rudi tried to lift the heavy wardrobe alone."
      },
      {
        "sit": "Suggest restarting the router as an experiment when the Wi-Fi drops. (try / restart / the router / if / the Wi-Fi / drops.)",
        "t": "Try restarting the router if the Wi-Fi drops."
      },
      {
        "sit": "Staying awake in the lecture was hard, though you made an effort. (I / try / to stay / awake / during the lecture.)",
        "t": "I tried to stay awake during the lecture."
      },
      {
        "sit": "Ask whether your friend has tested adding lime juice to the soup. (have / you / try / add / lime juice / to the soup?)",
        "t": "Have you tried adding lime juice to the soup?"
      },
      {
        "sit": "Your white sneakers are dirty and need to be washed today. Use \"need + -ing\". (my white sneakers / really / need / wash / today.)",
        "t": "My white sneakers really need washing today."
      },
      {
        "sit": "You and your spouse must renew your passports before June. (we / need / to renew / our passports / before June.)",
        "t": "We need to renew our passports before June."
      },
      {
        "sit": "Ask a coworker politely to help you pack some boxes. (could / you / help / me / pack / these boxes?)",
        "t": "Could you help me pack these boxes?",
        "v": [
          "Could you help me to pack these boxes?"
        ]
      },
      {
        "sit": "Her story was so funny that you couldn't stop yourself from smiling. (I / couldn't / help / smile / at her funny story.)",
        "t": "I couldn't help smiling at her funny story.",
        "v": [
          "I could not help smiling at her funny story."
        ]
      }
    ]
  },
  {
    "unit": 58,
    "summaryId": "The verbs **like, love,** and **hate** can be followed by **-ing** or **to ...**, although there is a slight nuance between enjoying a state (**like doing**) and choosing a good habit (**like to do**). Conversely, any form with **would** (**would like, would love, would hate, would prefer**) **must** be followed by **to ...**, never **-ing**.",
    "points": [
      {
        "label": "A",
        "headingId": "like / love / hate + -ing or to ... (vs enjoy / mind + -ing)",
        "ruleId": "For repeated preferences, **like, love, hate,** and **can't bear** can often be followed by either **-ing** or **to ...**. Use **-ing** especially for ongoing situations (**like living here**), and **like to do** when expressing a habit considered wise or appropriate. Remember: **enjoy** and **mind** can only be followed by **-ing**.",
        "examples": [
          "Chloe moved to Malang two years ago and she really likes living there.",
          "I don't particularly enjoy going to the bank, but I like to settle paperwork early.",
          "Do you enjoy cycling around the Botanical Gardens in the morning?"
        ]
      },
      {
        "label": "B",
        "headingId": "would like / would love / would hate / would prefer + to ...",
        "ruleId": "**Would like** is a polite way to say *want*. Along with **would love, would hate,** and **would prefer**, this form is **always** followed by **to + base verb** (never *-ing*).",
        "examples": [
          "Would you like to try some grilled fish with sambal matah?",
          "I'd love to join your hiking trip this weekend, but I'm on duty.",
          "We'd hate to arrive late on Ibu Kartika's retirement day."
        ]
      },
      {
        "label": "C",
        "headingId": "would like / would love + to have + V3 (past desire)",
        "ruleId": "Use **would like / would love / would hate / would prefer + to have + V3** to state that we actually wanted to do something in the past, but the opportunity did not happen.",
        "examples": [
          "I'd love to have seen the jazz festival last night, but tickets were sold out.",
          "Poor Arman—he would like to have stayed longer in Yogyakarta."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "I like doing (general preference)",
      "leftExample": "I like reading history books in quiet cafés.",
      "rightLabel": "I would like to do (desire now/future)",
      "rightExample": "I would like to read that new biography of Hatta.",
      "noteId": "**I like reading** describes a daily hobby or general preference. **I would like to read** (*I'd like to read*) expresses a specific desire now or in the future (= *I want to read*), and must use **to + V1**."
    },
    "pitfall": {
      "wrong": "Would you like having a cup of warm ginger tea?",
      "right": "Would you like to have a cup of warm ginger tea?",
      "whyId": "Don't confuse **like + -ing** with **would like + to ...**. As soon as there is the word **would** (*Would you like / I'd like*), the verb that follows must be **to + V1** (**to have**)."
    },
    "gaps": [
      {
        "s": "Would you like ___ for dinner with us after the seminar?",
        "a": "to stay",
        "o": [
          "staying",
          "stay",
          "stayed"
        ],
        "e": "**Would you like** must be followed by **to + V1** (**to stay**)."
      },
      {
        "s": "I'd love ___ Komodo Island one day when I have enough annual leave.",
        "a": "to visit",
        "o": [
          "visiting",
          "visit",
          "visited"
        ],
        "e": "After **I'd love** (*I would love*), always use **to + V1** (**to visit**)."
      },
      {
        "s": "Lucas has worked at the port for ten years, and he still likes ___ by the sea.",
        "c": "Working by the sea is his current, ongoing situation.",
        "a": "working",
        "o": [
          "work",
          "worked",
          "to have worked"
        ],
        "e": "For a fixed situation currently experienced and enjoyed, use **likes + -ing** (**working**)."
      },
      {
        "s": "The concert sounded amazing! I'd love ___ there with you last Saturday.",
        "c": "The concert was last Saturday, and I missed it.",
        "a": "to have been",
        "o": [
          "being",
          "to be tomorrow",
          "having been"
        ],
        "e": "Desires about missed past events use **would love + to have + V3**."
      },
      {
        "s": "Does your grandmother enjoy ___ orchid plants on her veranda?",
        "a": "growing",
        "o": [
          "to grow",
          "grow",
          "grew"
        ],
        "e": "Unlike *like*, the verb **enjoy** can ONLY be followed by **-ing** (**growing**)."
      },
      {
        "s": "We'd hate ___ you during your family holiday, so we'll email you next week.",
        "a": "to disturb",
        "o": [
          "disturbing",
          "disturb",
          "disturbed"
        ],
        "e": "**We'd hate** (*We would hate*) is always followed by **to + V1** (**to disturb**)."
      },
      {
        "s": "I don't enjoy tidying my desk, but I like ___ everything neat before Monday.",
        "c": "Keeping it neat is a habit the speaker considers sensible.",
        "a": "to keep",
        "o": [
          "keep",
          "kept",
          "to have kept"
        ],
        "e": "**Like + to + V1** is appropriately used for habits chosen because they are considered good or proper."
      },
      {
        "s": "Would you prefer ___ indoors or out on the terrace tonight?",
        "a": "to sit",
        "o": [
          "sitting",
          "sit",
          "sat"
        ],
        "e": "**Would prefer** is always followed by **to + V1** (**to sit**), not *-ing*."
      },
      {
        "s": "Tari would like ___ architecture, but her parents couldn't afford the tuition back then.",
        "c": "She is already working in another field now.",
        "a": "to have studied",
        "o": [
          "studying",
          "study",
          "having studied"
        ],
        "e": "Unfulfilled past desires use **would like + to have + V3**."
      },
      {
        "s": "What time would you like me ___ you up tomorrow morning?",
        "a": "to pick",
        "o": [
          "picking",
          "pick",
          "picked"
        ],
        "e": "The pattern **would like + object + to + V1**: **would you like me to pick...**."
      },
      {
        "s": "Do you mind ___ the aisle seat so this elderly couple can sit together?",
        "a": "taking",
        "o": [
          "to take",
          "take",
          "took"
        ],
        "e": "The verb **mind** can only be followed by the **-ing** form (**taking**)."
      },
      {
        "s": "Rama doesn't want to transfer branches because he really likes ___ with his current team.",
        "c": "He already works with this team every day.",
        "a": "working",
        "o": [
          "work",
          "worked",
          "to have worked"
        ],
        "e": "Enjoying a current ongoing situation uses **likes + -ing** (**working**)."
      },
      {
        "s": "I'd hate ___ my wallet while travelling abroad—imagine the hassle!",
        "a": "to lose",
        "o": [
          "losing",
          "lose",
          "lost"
        ],
        "e": "After **I'd hate** (*I would hate*), you must use **to + V1** (**to lose**)."
      },
      {
        "s": "We would love ___ you around Bandung, but our car was in the repair shop all weekend.",
        "c": "Your visit is already over.",
        "a": "to have shown",
        "o": [
          "showing",
          "show",
          "having shown"
        ],
        "e": "Regret for failing to do something in the past uses **would love to have + V3**."
      }
    ],
    "fixes": [
      {
        "w": "I'd like booking a quiet table for four at seven o'clock.",
        "r": "I'd like to book a quiet table for four at seven o'clock.",
        "e": "**I'd like** (*I would like*) must be followed by **to + V1** (**to book**), not *booking*."
      },
      {
        "w": "Emma likes to check all the doors twice before going to sleep.",
        "r": "Emma likes to check all the doors twice before going to sleep.",
        "e": "The sentence is correct: **likes to check** expresses a good habit done routinely."
      },
      {
        "w": "Would you love seeing our wedding photos from Palembang?",
        "r": "Would you like to see our wedding photos from Palembang?",
        "e": "For polite offers, use **Would you like + to + V1** (**Would you like to see**), not *-ing*."
      },
      {
        "w": "I would love to have met your grandmother while she was still alive.",
        "r": "I would love to have met your grandmother while she was still alive.",
        "e": "The sentence is correct: **would love to have met** expresses a wish about the past."
      },
      {
        "w": "Most commuters don't enjoy to stand on a packed train for an hour.",
        "r": "Most commuters don't enjoy standing on a packed train for an hour.",
        "e": "**Enjoy** can only be followed by **-ing** (**standing**), never *to stand*."
      },
      {
        "w": "Arif has lived in Semarang since 2020 and really likes living there.",
        "r": "Arif has lived in Semarang since 2020 and really likes living there.",
        "e": "The sentence is correct: **likes living** describes a real situation currently being enjoyed."
      },
      {
        "w": "My sister would prefer taking the morning flight tomorrow.",
        "r": "My sister would prefer to take the morning flight tomorrow.",
        "e": "**Would prefer** must be followed by **to + V1** (**to take**), not *taking*."
      },
      {
        "w": "We'd hate to keep our guests waiting in the rain.",
        "r": "We'd hate to keep our guests waiting in the rain.",
        "e": "The sentence is correct: **would hate + to + V1** (**to keep**)."
      }
    ],
    "builds": [
      {
        "sit": "Politely ask a guest if they want to sit near the window. (would / you / like / to sit / near the window?)",
        "t": "Would you like to sit near the window?"
      },
      {
        "sit": "Visiting Lake Toba someday is a dream of yours. Use \"I'd love\". (I'd / love / to visit / Lake Toba / someday.)",
        "t": "I'd love to visit Lake Toba someday.",
        "v": [
          "I would love to visit Lake Toba someday."
        ]
      },
      {
        "sit": "Chloe already lives close to her office and enjoys that situation. (Chloe / like / live / close / to her office.)",
        "t": "Chloe likes living close to her office."
      },
      {
        "sit": "Paying all your bills early is a wise habit you follow. Use \"like to\". (I / like / to pay / all my bills / early.)",
        "t": "I like to pay all my bills early."
      },
      {
        "sit": "Missing your friend's graduation ceremony would upset you and your partner. Use \"we'd hate\". (we'd / hate / to miss / your graduation ceremony.)",
        "t": "We'd hate to miss your graduation ceremony.",
        "v": [
          "We would hate to miss your graduation ceremony."
        ]
      },
      {
        "sit": "Ask a coworker if cycling on Sunday mornings is something they enjoy. (do / you / enjoy / cycle / on Sunday mornings?)",
        "t": "Do you enjoy cycling on Sunday mornings?"
      },
      {
        "sit": "Your friend's grandfather passed away before you could meet him. Express this wish using \"I'd love\". (I'd / love / to have / meet / your late grandfather.)",
        "t": "I'd love to have met your late grandfather.",
        "v": [
          "I would love to have met your late grandfather."
        ]
      },
      {
        "sit": "For tonight's trip, Noah wants the evening train instead. Use \"would prefer\". (Noah / would / prefer / to take / the evening train.)",
        "t": "Noah would prefer to take the evening train."
      }
    ]
  },
  {
    "unit": 59,
    "summaryId": "To compare two choices, **prefer** and **would rather** have strict word pairs that cannot be mixed. Also, when we want **someone else** to do something with **I'd rather**, English uses the **past simple** form (**I'd rather you stayed**) even though the time is present or future.",
    "points": [
      {
        "label": "A",
        "headingId": "General preferences: prefer ... to ... vs prefer to ... rather than ...",
        "ruleId": "For general preferences, use **prefer + noun/-ing + to + noun/-ing** (not *than*!). If using **prefer + to + V1**, the pair is **rather than + V1**.",
        "examples": [
          "My mother prefers hot jasmine tea to iced coffee.",
          "Maya prefers taking the commuter train to driving in rush-hour traffic.",
          "Many travellers prefer to fly early rather than risk evening delays."
        ]
      },
      {
        "label": "B",
        "headingId": "Specific situations: would prefer (I'd prefer) + to ...",
        "ruleId": "For a choice on a specific occasion, use **would prefer + to + V1** (not *-ing*). If comparing two actions, connect them with **rather than + V1**.",
        "examples": [
          "Shall we order delivery? Actually, I'd prefer to cook something simple tonight.",
          "I'd prefer to wait in the shade rather than stand in the sun."
        ]
      },
      {
        "label": "C",
        "headingId": "would rather (I'd rather) + base verb (without to)",
        "ruleId": "**Would rather + V1** has the same meaning as *would prefer to V1*, but **without to**. The negative form is **I'd rather not + V1**, and its pairing in comparisons is **than + V1**.",
        "examples": [
          "I'm a bit tired—I'd rather stay home this evening.",
          "I'd rather not discuss salary details in a crowded lift.",
          "Liam would rather walk twenty minutes than wait for the shuttle bus."
        ]
      },
      {
        "label": "D",
        "headingId": "I'd rather somebody did something (different subject)",
        "ruleId": "When the subject after **I'd rather** is someone else, use the **past simple** form (**did / stayed / didn't tell**). Although the form is past, the meaning applies to the **present or future**.",
        "examples": [
          "I'd rather you told Ibu Ratna the truth yourself.",
          "Do you mind if I turn on the fan? Actually, I'd rather you didn't—my papers will fly everywhere."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "I'd rather + V1 (oneself)",
      "leftExample": "I'd rather cook dinner tonight.",
      "rightLabel": "I'd rather + S + V2 (someone else)",
      "rightExample": "I'd rather you cooked dinner tonight.",
      "noteId": "If the doer is yourself (**I**), use the base verb (**cook**). If we ask/want someone else (**you**) to do it now or later, use the second verb form (**cooked** / **didn't cook**)."
    },
    "pitfall": {
      "wrong": "Most of my friends prefer watching films at home than going to the cinema.",
      "right": "Most of my friends prefer watching films at home to going to the cinema.",
      "whyId": "In Indonesian, we use \"lebih suka ... daripada ...\", making it easy to slip up and use *than*. Remember: the **prefer A ... B** pattern always uses the preposition **to** (**prefer watching ... to going**), while **than** belongs to **would rather**."
    },
    "gaps": [
      {
        "s": "Does your father prefer brewed coffee ___ instant coffee?",
        "a": "to",
        "o": [
          "than",
          "rather than",
          "from"
        ],
        "e": "The noun comparison pattern with **prefer** is **prefer X to Y**."
      },
      {
        "s": "Daniel prefers cycling to work to ___ stuck in a traffic jam.",
        "a": "sitting",
        "o": [
          "sit",
          "to sit",
          "sat"
        ],
        "e": "In the **prefer -ing to -ing** pattern, the word **to** is a preposition so it is followed by **sitting**."
      },
      {
        "s": "I'm quite full—I'd rather ___ dessert right now, thank you.",
        "a": "not have",
        "o": [
          "not to have",
          "don't have",
          "not having"
        ],
        "e": "The negative form of **would rather** is **would rather not + V1** (**not have**)."
      },
      {
        "s": "Would you rather ___ by train or by plane next Friday?",
        "a": "travel",
        "o": [
          "to travel",
          "travelling",
          "travelled"
        ],
        "e": "In the question **Would you rather ...?**, use the base verb without *to* (**travel**)."
      },
      {
        "s": "I'd rather you ___ your wet umbrella outside on the porch.",
        "c": "Your guest is about to bring a dripping umbrella into the living room.",
        "a": "left",
        "o": [
          "leave",
          "to leave",
          "leaving"
        ],
        "e": "After **I'd rather + object/someone else's subject (you)**, use the **past simple** form (**left**)."
      },
      {
        "s": "Sari would prefer ___ a quiet homestay rather than book a noisy resort.",
        "a": "to rent",
        "o": [
          "renting",
          "rent",
          "rented"
        ],
        "e": "**Would prefer** must be followed by **to + V1** (**to rent**)."
      },
      {
        "s": "I'd rather repair my old leather bag ___ buy a cheap new one.",
        "a": "than",
        "o": [
          "to",
          "from",
          "instead"
        ],
        "e": "The comparison pair for **would rather** is **than** (**would rather A than B**)."
      },
      {
        "s": "This information is confidential, so I'd rather you ___ anyone outside our division.",
        "a": "didn't tell",
        "o": [
          "don't tell",
          "not tell",
          "not to tell"
        ],
        "e": "To ask someone else not to do something: **I'd rather you + didn't + V1**."
      },
      {
        "s": "We'd prefer to leave on Thursday night ___ drive all day on Friday.",
        "a": "rather than",
        "o": [
          "to",
          "than to",
          "from"
        ],
        "e": "After **would prefer to V1**, the comparison is **rather than + V1**."
      },
      {
        "s": "My sister prefers reading printed books to ___ on a tablet screen.",
        "a": "reading",
        "o": [
          "read",
          "reads",
          "to read"
        ],
        "e": "After **prefer -ing to ...**, the word **to** must be followed by the **-ing** form (**reading**)."
      },
      {
        "s": "Shall I call the landlord, or would you rather I ___ him an email first?",
        "a": "sent",
        "o": [
          "send",
          "to send",
          "sending"
        ],
        "e": "The subject after *would you rather* changes to **I**, so use the past form **sent**."
      },
      {
        "s": "Most locals prefer to shop early in the morning rather than ___ with the midday heat.",
        "a": "deal",
        "o": [
          "dealing",
          "dealt",
          "for dealing"
        ],
        "e": "In the **prefer to V1 rather than ...** structure, use the base verb (**deal**)."
      },
      {
        "s": "A: Shall we take the lift? B: It's only one floor—I'd ___ take the stairs.",
        "a": "rather",
        "o": [
          "prefer",
          "better",
          "like"
        ],
        "e": "Because it is followed directly by the base verb (**take** without *to*), the correct word is **rather** (**I'd rather take**)."
      },
      {
        "s": "I'd rather ___ cash at this stall than look for a QR code scanner.",
        "a": "pay",
        "o": [
          "to pay",
          "paying",
          "paid"
        ],
        "e": "The subject remains **I**, so after **I'd rather**, use the base verb (**pay**)."
      }
    ],
    "fixes": [
      {
        "w": "I'd rather to wait outside where there is fresh air.",
        "r": "I'd rather wait outside where there is fresh air.",
        "e": "**Would rather** is directly followed by the base verb (**wait**) without **to**."
      },
      {
        "w": "Do you prefer spicy sambal hijau to sweet soy sauce?",
        "r": "Do you prefer spicy sambal hijau to sweet soy sauce?",
        "e": "The sentence is already correct: **prefer A to B** is used to compare two things."
      },
      {
        "w": "Emma prefers swimming in the sea than swimming in a pool.",
        "r": "Emma prefers swimming in the sea to swimming in a pool.",
        "e": "After **prefer + -ing**, use **to** (**to swimming**), not *than*."
      },
      {
        "w": "I'd rather you didn't park right in front of our gate.",
        "r": "I'd rather you didn't park right in front of our gate.",
        "e": "The sentence is already correct: **I'd rather + someone else's subject + past simple** (**didn't park**)."
      },
      {
        "w": "Would you prefer staying in tonight rather than go out?",
        "r": "Would you prefer to stay in tonight rather than go out?",
        "e": "**Would prefer** must be followed by **to + V1** (**to stay**), not *staying*."
      },
      {
        "w": "Ryan would rather take a night train than catch a 5 a.m. flight.",
        "r": "Ryan would rather take a night train than catch a 5 a.m. flight.",
        "e": "The sentence is already correct: **would rather + V1 ... than + V1**."
      },
      {
        "w": "It's getting late—I'd rather you go home before the storm hits.",
        "r": "It's getting late—I'd rather you went home before the storm hits.",
        "e": "After **I'd rather you ...**, use the **past simple** form (**went**), not *go*."
      },
      {
        "w": "I'd rather not mention this issue until we have all the facts.",
        "r": "I'd rather not mention this issue until we have all the facts.",
        "e": "The sentence is already correct: the negative form is **I'd rather not + V1**."
      }
    ],
    "builds": [
      {
        "sit": "Your father likes black coffee more than sweet tea. Use \"prefer\". (my father / prefer / black coffee / to / sweet tea.)",
        "t": "My father prefers black coffee to sweet tea."
      },
      {
        "sit": "In general, Maya likes taking the train more than driving. Use \"prefer + -ing\". (Maya / prefer / take / the train / to / drive.)",
        "t": "Maya prefers taking the train to driving."
      },
      {
        "sit": "Tonight specifically, you want to eat at home. Use \"I'd prefer\". (I'd / prefer / to eat / at home / tonight.)",
        "t": "I'd prefer to eat at home tonight.",
        "v": [
          "I would prefer to eat at home tonight."
        ]
      },
      {
        "sit": "Ask a visitor if they prefer waiting inside the lobby using \"would you rather\". (would / you / rather / wait / inside the lobby?)",
        "t": "Would you rather wait inside the lobby?"
      },
      {
        "sit": "Politely say you don't want to talk about work right now using \"I'd rather not\". (I'd / rather / not / talk / about work / right now.)",
        "t": "I'd rather not talk about work right now.",
        "v": [
          "I would rather not talk about work right now."
        ]
      },
      {
        "sit": "Liam prefers walking to waiting for a bus right now. Use \"would rather ... than\". (Liam / would / rather / walk / than / wait / for a bus.)",
        "t": "Liam would rather walk than wait for a bus."
      },
      {
        "sit": "Someone is reaching to open a window, and you politely prefer they don't. (I'd / rather / you / didn't / open / that window.)",
        "t": "I'd rather you didn't open that window.",
        "v": [
          "I would rather you did not open that window.",
          "I'd rather you did not open that window."
        ]
      },
      {
        "sit": "Offer to call them, or ask if your colleague prefers doing it themselves. (shall / I / call / them, / or / would / you / rather / do / it?)",
        "t": "Shall I call them, or would you rather do it?"
      }
    ]
  },
  {
    "unit": 60,
    "summaryId": "The golden rule of English grammar: whenever a **preposition** (**in, for, about, of, at, with, without, by, before, after, instead of**) is followed by a verb, that verb **must end in -ing**. Also watch out for the word **to** acting as a preposition (such as in **look forward to**), because it must be followed by **-ing**, not the base verb.",
    "points": [
      {
        "label": "A",
        "headingId": "Preposition (in, for, about, of, at, with, instead of) + -ing",
        "ruleId": "If a preposition is followed by a verb, always add **-ing** (for example, **interested in learning, good at negotiating, fed up with waiting, thank you for coming**). For a negative meaning, insert **not** before **-ing** (**about not being invited**).",
        "examples": [
          "Are you interested in joining our Sunday morning running group?",
          "Instead of taking a taxi, we walked along the shady sidewalk.",
          "In spite of feeling nervous, Laras delivered a clear presentation."
        ]
      },
      {
        "label": "B",
        "headingId": "before, after, by, and without + -ing",
        "ruleId": "Use **before -ing** and **after -ing** for sequence of time, **without -ing** to mean *without doing something*, and **by -ing** to explain **how/the method** something is done.",
        "examples": [
          "Always double-check the recipient's number before transferring money.",
          "Lucas improved his English pronunciation by listening to podcasts daily.",
          "She ran ten kilometres around GBK without stopping once."
        ]
      },
      {
        "label": "C",
        "headingId": "to as a preposition (+ -ing) vs to-infinitive (+ V1)",
        "ruleId": "Usually, **to** is part of the infinitive (**decide to go**). However, in expressions like **look forward to, prefer ... to ...,** and **be/get used to**, the word **to** is a **preposition** (it can be followed by a noun: *look forward to Friday*), so the verb must end in **-ing**.",
        "examples": [
          "We really look forward to welcoming your team to Surabaya next month.",
          "Ryan wasn't used to speaking in public, but now he enjoys it."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "to + V1 (infinitive)",
      "leftExample": "We hope to meet the new director on Monday.",
      "rightLabel": "to + -ing (preposition)",
      "rightExample": "We look forward to meeting the new director on Monday.",
      "noteId": "Quick test: try replacing the verb after **to** with a noun (*the meeting*). We cannot say *hope to the meeting*, but we can say **look forward to the meeting**—that proves **to** in *look forward to* is a preposition that must be followed by **-ing**."
    },
    "pitfall": {
      "wrong": "Thank you very much for help me carry my luggage yesterday.",
      "right": "Thank you very much for helping me carry my luggage yesterday.",
      "whyId": "The word **for** is a preposition, so it is never followed by a base verb (*for help*). Always change the verb after a preposition to **-ing** (**for helping**)."
    },
    "gaps": [
      {
        "s": "Thank you so much ___ for me while my flight was delayed.",
        "a": "for waiting",
        "o": [
          "for wait",
          "to wait",
          "waiting"
        ],
        "e": "Expressions of gratitude use the preposition **for** + **-ing** (**thank you for waiting**)."
      },
      {
        "s": "Sari isn't very good ___ names, though she never forgets a face.",
        "a": "at remembering",
        "o": [
          "at remember",
          "to remember",
          "in remembering"
        ],
        "e": "The adjective pair for skill is **good at + -ing** (**at remembering**)."
      },
      {
        "s": "How did the burglar get into the shop without ___ off the alarm?",
        "a": "setting",
        "o": [
          "set",
          "to set",
          "sets"
        ],
        "e": "The preposition **without** must be followed by the **-ing** form (**without setting**)."
      },
      {
        "s": "You can cool the room faster ___ the curtains during the hottest hours.",
        "a": "by closing",
        "o": [
          "with close",
          "by close",
          "for closing"
        ],
        "e": "To explain how something is done, use **by + -ing** (**by closing**)."
      },
      {
        "s": "I'm really looking forward ___ some authentic gudeg when I'm in Yogyakarta.",
        "a": "to eating",
        "o": [
          "to eat",
          "for eating",
          "eating"
        ],
        "e": "In **look forward to**, the word **to** is a preposition, so it must be followed by **-ing** (**to eating**)."
      },
      {
        "s": "Everyone in our neighbourhood is fed up ___ the constant roadworks.",
        "a": "with dealing with",
        "o": [
          "to deal with",
          "with deal with",
          "for deal with"
        ],
        "e": "The expression **fed up with** (= bored/sick of) ends with the preposition **with**, so it is followed by **-ing**."
      },
      {
        "s": "After ___ from university in Bandung, Ethan worked at a design studio.",
        "a": "graduating",
        "o": [
          "graduate",
          "to graduate",
          "graduated"
        ],
        "e": "After the preposition **after** without a direct subject, use the **-ing** form (**after graduating**)."
      },
      {
        "s": "Instead ___ a new printer, why don't we just replace the ink cartridge?",
        "a": "of buying",
        "o": [
          "to buy",
          "of buy",
          "buying"
        ],
        "e": "**Instead of** ends with the preposition **of**, so the following verb must be **-ing** (**of buying**)."
      },
      {
        "s": "Before ___ the contract, read the cancellation clause at the bottom.",
        "a": "signing",
        "o": [
          "sign",
          "to sign",
          "signed"
        ],
        "e": "The preposition **before** directly followed by a verb uses the **-ing** form (**before signing**)."
      },
      {
        "s": "Are there any clear advantages ___ an electric scooter in this city?",
        "a": "of owning",
        "o": [
          "to own it",
          "of own",
          "for own"
        ],
        "e": "The noun **advantages of** is followed by the **-ing** form (**of owning**)."
      },
      {
        "s": "In spite ___ only four hours of sleep, Sofia looked energetic all morning.",
        "a": "of having",
        "o": [
          "of have",
          "to have",
          "having"
        ],
        "e": "The expression **in spite of** must be followed by a noun or the **-ing** form (**of having**)."
      },
      {
        "s": "Ryan was upset about ___ informed of the schedule change earlier.",
        "a": "not being",
        "o": [
          "not be",
          "don't being",
          "to not be"
        ],
        "e": "After the preposition **about**, the negative passive form is **not being + V3**."
      },
      {
        "s": "Are you thinking ___ a short course in data analytics this semester?",
        "a": "of taking",
        "o": [
          "to take",
          "of take",
          "for take"
        ],
        "e": "The preposition **of** (or *about*) after *thinking* must be followed by **-ing** (**of taking**)."
      },
      {
        "s": "He walked straight past my desk without even ___ good morning.",
        "a": "saying",
        "o": [
          "say",
          "to say",
          "said"
        ],
        "e": "After the preposition **without**, the verb must be in the **-ing** form (**saying**)."
      }
    ],
    "fixes": [
      {
        "w": "We look forward to hear your feedback on the draft proposal.",
        "r": "We look forward to hearing your feedback on the draft proposal.",
        "e": "The word **to** in **look forward to** is a preposition, so it must be followed by **hearing**."
      },
      {
        "w": "Nita unlocked the back gate by using the spare key.",
        "r": "Nita unlocked the back gate by using the spare key.",
        "e": "The sentence is correct: **by + -ing** states the method of doing something."
      },
      {
        "w": "Please switch off the projector before leave the classroom.",
        "r": "Please switch off the projector before leaving the classroom.",
        "e": "After the preposition **before**, change the verb to **-ing** (**before leaving**)."
      },
      {
        "w": "My younger brother isn't keen on waking up before six.",
        "r": "My younger brother isn't keen on waking up before six.",
        "e": "The sentence is correct: **keen on** is followed by the **-ing** form (**waking up**)."
      },
      {
        "w": "Instead of complain about the heat, let's plant some shade trees.",
        "r": "Instead of complaining about the heat, let's plant some shade trees.",
        "e": "After **instead of**, the verb must be in the **-ing** form (**complaining**)."
      },
      {
        "w": "In spite of having a sore throat, the singer performed wonderfully.",
        "r": "In spite of having a sore throat, the singer performed wonderfully.",
        "e": "The sentence is correct: **in spite of + -ing** (**having**)."
      },
      {
        "w": "How could Ardi buy a motorbike without tell his parents first?",
        "r": "How could Ardi buy a motorbike without telling his parents first?",
        "e": "The preposition **without** must be followed by **-ing** (**without telling**)."
      },
      {
        "w": "Thank you for reminding me about tomorrow's dental appointment.",
        "r": "Thank you for reminding me about tomorrow's dental appointment.",
        "e": "The sentence is correct: **for + -ing** (**for reminding**)."
      }
    ],
    "builds": [
      {
        "sit": "Ask someone if they have an interest in joining your photography club. (are / you / interested / in / join / our photography club?)",
        "t": "Are you interested in joining our photography club?"
      },
      {
        "sit": "Thank your friend because they helped you move house yesterday. (thank / you / for / help / me / move house / yesterday.)",
        "t": "Thank you for helping me move house yesterday."
      },
      {
        "sit": "Daniel went home from the party and didn't say goodbye to anyone. Use \"without\". (Daniel / leave / the party / without / say / goodbye.)",
        "t": "Daniel left the party without saying goodbye."
      },
      {
        "sit": "Explain how people can save electricity: turn off unused lights. Use \"by\". (you / can / save / electricity / by / turn off / unused lights.)",
        "t": "You can save electricity by turning off unused lights."
      },
      {
        "sit": "Suggest finding a practical solution rather than complaining. Use \"Instead of\". (instead of / complain, / let's / find / a practical solution.)",
        "t": "Instead of complaining, let's find a practical solution.",
        "v": [
          "Instead of complaining, let us find a practical solution."
        ]
      },
      {
        "sit": "Give a hygiene instruction for the kitchen using \"before\". (wash / your hands / thoroughly / before / prepare / the food.)",
        "t": "Wash your hands thoroughly before preparing the food."
      },
      {
        "sit": "Sari has a natural talent for calming nervous children. Use \"good at\". (Sari / is / really / good / at / calm / nervous children.)",
        "t": "Sari is really good at calming nervous children."
      },
      {
        "sit": "Write a warm closing line for an email before a client's visit next week. (we / look / forward / to / welcome / you / next week.)",
        "t": "We look forward to welcoming you next week.",
        "v": [
          "We're looking forward to welcoming you next week."
        ]
      }
    ]
  },
  {
    "unit": 61,
    "summaryId": "The expression **be used to** means *accustomed to* something (it no longer feels strange), while **get used to** means *becoming accustomed* through a process of adaptation. Because the word **to** in both is a preposition, it must be followed by a **noun** or **verb + -ing**—don't confuse this with **I used to do** (a past habit).",
    "points": [
      {
        "label": "A",
        "headingId": "be used to + noun / -ing (already accustomed)",
        "ruleId": "Use **am / is / are / was / were + used to + noun / -ing** when something already feels familiar to someone. The negative form is **isn't used to / wasn't used to**.",
        "examples": [
          "Sofia grew up in Padang, so she's used to very spicy food.",
          "Because Pak Dedi works at a bakery, he is used to waking up at 3 a.m.",
          "I'm not used to sleeping with the lights on."
        ]
      },
      {
        "label": "B",
        "headingId": "get used to + noun / -ing (the process of becoming accustomed)",
        "ruleId": "Use **get used to** to describe the process of adjusting from feeling awkward to being comfortable. Remember: after **be/get used to**, verbs must be in the **-ing** form (not the base verb).",
        "examples": [
          "At first the new software felt confusing, but we soon got used to using it.",
          "Have you got used to wearing progressive lenses yet?",
          "Moving abroad is exciting, though it takes time to get used to living far from family."
        ]
      },
      {
        "label": "C",
        "headingId": "Distinguish: I am used to doing vs I used to do",
        "ruleId": "**I am used to doing** (includes *am/is/are/get*) talks about being accustomed and is followed by **-ing**. Conversely, **I used to do** (without *be/get*) only talks about a **past habit/state that has stopped** and is followed by the **base verb**.",
        "examples": [
          "Lucas is used to riding his motorbike in the rain. (= Sekarang hal itu biasa baginya.)",
          "Lucas used to ride a bicycle to school when he was twelve. (= Dulu biasa, sekarang tidak lagi.)"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "I'm used to doing (accustomed)",
      "leftExample": "I'm used to working night shifts, so staying up late is easy.",
      "rightLabel": "I used to do (used to do regularly in the past)",
      "rightExample": "I used to work night shifts, but now I work normal office hours.",
      "noteId": "Pay attention to two markers at once: the presence of **am/is/are/get** and the form of the verb. **Be/get used to + -ing** = accustomed to something; **used to + V1** = a past habit that has ended."
    },
    "pitfall": {
      "wrong": "After two years in Jakarta, Gilang is finally used to commute by train.",
      "right": "After two years in Jakarta, Gilang is finally used to commuting by train.",
      "whyId": "Because there is an **is** before *used to* (meaning \"accused to\"), the word **to** acts as a preposition, so it must be followed by the **-ing** form (**commuting**), not *commute*."
    },
    "gaps": [
      {
        "s": "Maya moved from Bali to Sapporo last winter; she still isn't used ___ in the snow.",
        "a": "to walking",
        "o": [
          "to walk",
          "walk",
          "walking"
        ],
        "e": "After **isn't used**, use the preposition **to + -ing** (**to walking**)."
      },
      {
        "s": "When I was a university student, I ___ instant noodles almost every week.",
        "c": "I no longer do this now.",
        "a": "used to eat",
        "o": [
          "am used to eating",
          "used to eating",
          "get used to eat"
        ],
        "e": "A past habit that has stopped uses **used to + V1** (**used to eat**)."
      },
      {
        "s": "The keyboard layout on a Mac felt strange at first, but I quickly got used ___ it.",
        "a": "to using",
        "o": [
          "to use",
          "use",
          "for using"
        ],
        "e": "**Got used to** must be followed by a noun or **-ing** (**to using**)."
      },
      {
        "s": "Nurses in the emergency ward are used ___ calm under intense pressure.",
        "a": "to staying",
        "o": [
          "to stay",
          "stay",
          "stayed"
        ],
        "e": "**Are used to** (= already accustomed) is followed by the **-ing** form (**to staying**)."
      },
      {
        "s": "There ___ a small bookshop on this corner, but it closed down in 2019.",
        "a": "used to be",
        "o": [
          "is used to being",
          "was used to be",
          "got used to being"
        ],
        "e": "A past state that no longer exists uses **there used to be**."
      },
      {
        "s": "Don't worry if the baby cries on her first day at daycare—she'll soon ___ it.",
        "a": "get used to",
        "o": [
          "used to",
          "be use to",
          "getting used"
        ],
        "e": "After the modal **will** (*she'll*), use **get used to + pronoun (it)** for the adaptation process."
      },
      {
        "s": "Ardi lives alone now, so he's used ___ his own meals every evening.",
        "a": "to cooking",
        "o": [
          "to cook",
          "cook",
          "cooked"
        ],
        "e": "**He's used** (*He is used*) is followed by **to + -ing** (**to cooking**)."
      },
      {
        "s": "In Indonesia we drive on the left, so tourists from Europe have to get used ___ on the left side.",
        "a": "to driving",
        "o": [
          "to drive",
          "drive",
          "drove"
        ],
        "e": "**Get used to** must be followed by the **-ing** form (**to driving**)."
      },
      {
        "s": "Did your grandfather ___ in a rubber plantation when he was young?",
        "a": "use to work",
        "o": [
          "used to working",
          "use to working",
          "used to work"
        ],
        "e": "In past question sentences with **Did**, use **use to + V1** (**Did ... use to work**)."
      },
      {
        "s": "My throat feels dry because I'm not used ___ in front of two hundred people.",
        "a": "to speaking",
        "o": [
          "to speak",
          "speak",
          "spoken"
        ],
        "e": "**I'm not used** is followed by the preposition **to + -ing** (**to speaking**)."
      },
      {
        "s": "How long did it take Chloe to get used ___ the night shift?",
        "a": "to working",
        "o": [
          "to work",
          "work",
          "for working"
        ],
        "e": "The process of adjustment is expressed with **get used to + -ing** (**to working**)."
      },
      {
        "s": "Our cat ___ strangers, so she always hides under the sofa when guests arrive.",
        "a": "isn't used to",
        "o": [
          "doesn't used to",
          "used not",
          "isn't use to"
        ],
        "e": "Followed by the noun **strangers** in a present context, the correct form is **isn't used to**."
      },
      {
        "s": "Ryan ___ three cups of coffee a day, but his doctor told him to cut down.",
        "a": "used to drink",
        "o": [
          "is used to drink",
          "used to drinking",
          "gets used to drink"
        ],
        "e": "An old habit before cutting back on doctor's advice uses **used to + V1** (**used to drink**)."
      },
      {
        "s": "Living near the railway tracks was noisy at first, but now we ___ the sound of passing trains.",
        "a": "are used to",
        "o": [
          "used to",
          "use to",
          "are use to"
        ],
        "e": "For a present condition (\"now\") that has become familiar, use **are used to + noun**."
      }
    ],
    "fixes": [
      {
        "w": "I'm not used to eat heavy rice dishes for breakfast.",
        "r": "I'm not used to eating heavy rice dishes for breakfast.",
        "e": "After **I'm not used to**, verbs must be in the **-ing** form (**eating**)."
      },
      {
        "w": "My aunt used to teach mathematics at a senior high school in Kupang.",
        "r": "My aunt used to teach mathematics at a senior high school in Kupang.",
        "e": "The sentence is already correct: **used to + V1** expresses a past action."
      },
      {
        "w": "It took Noah a few weeks to get used to live in a dormitory.",
        "r": "It took Noah a few weeks to get used to living in a dormitory.",
        "e": "**Get used to** must be followed by the **-ing** form (**living**), not *live*."
      },
      {
        "w": "Fishermen on this coast are used to rough waves during December.",
        "r": "Fishermen on this coast are used to rough waves during December.",
        "e": "The sentence is already correct: **are used to** can be directly followed by a noun phrase (**rough waves**)."
      },
      {
        "w": "Before buying a scooter, Tari was used to take the bus every day.",
        "r": "Before buying a scooter, Tari used to take the bus every day.",
        "e": "An old habit that has stopped uses **used to take** (without *was*)."
      },
      {
        "w": "Have you got used to drinking tea without sugar yet?",
        "r": "Have you got used to drinking tea without sugar yet?",
        "e": "The sentence is already correct: **got used to + -ing** (**drinking**)."
      },
      {
        "w": "Riko is used to wake up at five, even on Sundays.",
        "r": "Riko is used to waking up at five, even on Sundays.",
        "e": "After **is used to**, use the **-ing** form (**waking up**)."
      },
      {
        "w": "At first the spicy sambal made him sweat, but he soon got used to it.",
        "r": "At first the spicy sambal made him sweat, but he soon got used to it.",
        "e": "The sentence is already correct: **got used to + pronoun (it)**."
      }
    ],
    "builds": [
      {
        "sit": "Waking up before dawn is completely normal for Sofia. (Sofia / is / used / to / wake up / before dawn.)",
        "t": "Sofia is used to waking up before dawn."
      },
      {
        "sit": "Your friend bought new glasses recently. Ask if they feel normal now. (have / you / got / used / to / your new glasses / yet?)",
        "t": "Have you got used to your new glasses yet?",
        "v": [
          "Have you gotten used to your new glasses yet?"
        ]
      },
      {
        "sit": "Eating dinner at 10 p.m. feels strange to you. (I'm / not / used / to / eat / dinner / so late.)",
        "t": "I'm not used to eating dinner so late.",
        "v": [
          "I am not used to eating dinner so late."
        ]
      },
      {
        "sit": "Living on his own soon felt comfortable to Lucas. (Lucas / quickly / got / used / to / live / on his own.)",
        "t": "Lucas quickly got used to living on his own."
      },
      {
        "sit": "In the past, Tari played badminton every Saturday morning, though she doesn't anymore. (Tari / used / to / play / badminton / every Saturday morning.)",
        "t": "Tari used to play badminton every Saturday morning."
      },
      {
        "sit": "Adapting to the tropical humidity required several months. (it / took / months / to / get / used / to / the humidity.)",
        "t": "It took months to get used to the humidity."
      },
      {
        "sit": "Ask a newcomer if heavy Jakarta traffic feels normal to them when driving. (are / you / used / to / drive / in heavy Jakarta traffic?)",
        "t": "Are you used to driving in heavy Jakarta traffic?"
      },
      {
        "sit": "In the beginning, cold weather felt unfamiliar to you and your family. (we / weren't / used / to / cold weather / at first.)",
        "t": "We weren't used to cold weather at first.",
        "v": [
          "We were not used to cold weather at first."
        ]
      }
    ]
  },
  {
    "unit": 62,
    "summaryId": "Many verbs have fixed prepositions and must be followed by the **-ing** form, such as **succeed in -ing, insist on -ing,** and **apologise for -ing**. There are also patterns that insert an object between them, for example **congratulate somebody on -ing** or **prevent somebody from -ing**.",
    "points": [
      {
        "label": "A",
        "headingId": "Verb + preposition + -ing (succeed in, insist on, feel like, etc.)",
        "ruleId": "Memorize verb-preposition pairs as a single unit, then follow them with **-ing**: **succeed in, insist on, think of/about, dream of, approve of, decide against, feel like,** and **apologise (to somebody) for**.",
        "examples": [
          "After three attempts, Emma finally succeeded in passing her driving test.",
          "My uncle insisted on paying the bill for the entire table.",
          "Do you feel like having warm soto ayam for dinner tonight?"
        ]
      },
      {
        "label": "B",
        "headingId": "Verb + object + preposition + -ing",
        "ruleId": "Some verbs place an **object** before the preposition: **congratulate ... on, accuse ... of, suspect ... of, prevent ... from, stop ... (from), thank ... for, excuse ... for,** and **forgive ... for** + **-ing**.",
        "examples": [
          "Everyone congratulated Arif on winning the national robotics contest.",
          "Thick volcanic ash prevented flights from taking off all morning.",
          "Please forgive me for not replying to your message sooner."
        ]
      },
      {
        "label": "C",
        "headingId": "Passive forms and additional subjects before -ing",
        "ruleId": "The *verb + object + preposition* group is very often used in passive sentences (**be accused of -ing, be prevented from -ing**). Additionally, after some prepositions, we can mention the doer (**insisted on us / our staying**).",
        "examples": [
          "Two officials were suspected of leaking confidential tender documents.",
          "We were stopped from entering the stadium without wristbands.",
          "Ibu Sari insisted on us staying until the rain subsided."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Verb + prep + -ing",
      "leftExample": "Oliver apologised for arriving twenty minutes late.",
      "rightLabel": "Verb + object + prep + -ing",
      "rightExample": "Oliver thanked Maya for saving him a seat.",
      "noteId": "Pay attention to the native prepositions of each English verb, which often differ from Indonesian: we say **congratulate on** (not *for*), **accuse of**, **succeed in** (not *to*), and **insist on** (not *to*)."
    },
    "pitfall": {
      "wrong": "I congratulated my cousin for getting accepted into UI.",
      "right": "I congratulated my cousin on getting accepted into UI.",
      "whyId": "In Indonesian we say \"selamat atas/karena\", so learners often use *for*. In English, the standard pairing for **congratulate** is always **on + -ing** (**congratulated ... on getting**)."
    },
    "gaps": [
      {
        "s": "Even though the puzzle had a thousand pieces, the children succeeded ___ it.",
        "a": "in finishing",
        "o": [
          "to finish",
          "on finishing",
          "at finishing"
        ],
        "e": "The fixed pairing for **succeed** is **in + -ing** (**succeeded in finishing**)."
      },
      {
        "s": "Even though I offered to split the fare, Daniel insisted ___ for the taxi.",
        "a": "on paying",
        "o": [
          "to pay",
          "in paying",
          "for paying"
        ],
        "e": "**Insist** pairs with **on + -ing** (**insisted on paying**)."
      },
      {
        "s": "We looked at the cramped apartment and quickly decided ___ it.",
        "a": "against renting",
        "o": [
          "not renting",
          "against to rent",
          "to not rent it"
        ],
        "e": "**Decide against** (= to decide not to do something) is followed by the **-ing** form (**against renting**)."
      },
      {
        "s": "I don't really feel ___ tonight—shall we order nasi goreng instead?",
        "a": "like cooking",
        "o": [
          "to cook",
          "for cooking",
          "like to cook"
        ],
        "e": "The expression **feel like** (= to want / to be in the mood for) is always followed by **-ing** (**like cooking**)."
      },
      {
        "s": "All her colleagues congratulated Laras ___ promoted to regional manager.",
        "a": "on being",
        "o": [
          "for being",
          "to be",
          "about being"
        ],
        "e": "Use **congratulate somebody on + -ing**; because it has a passive meaning (being promoted), it becomes **on being**."
      },
      {
        "s": "A fallen tree across the road prevented the bus ___ the mountain village.",
        "a": "from reaching",
        "o": [
          "to reach",
          "of reaching",
          "on reaching"
        ],
        "e": "The standard pattern for **prevent** is **prevent + object + from + -ing** (**from reaching**)."
      },
      {
        "s": "Did the courier apologise to you ___ the package at the wrong house?",
        "a": "for leaving",
        "o": [
          "to leave",
          "of leaving",
          "on leaving"
        ],
        "e": "The standard pattern for **apologise** is **apologise (to somebody) for + -ing** (**for leaving**)."
      },
      {
        "s": "The former treasurer was accused ___ company funds.",
        "a": "of misusing",
        "o": [
          "for misusing",
          "to misuse",
          "on misusing"
        ],
        "e": "**Accuse** always uses the preposition **of + -ing** (**was accused of misusing**)."
      },
      {
        "s": "Chloe's parents don't approve ___ out past midnight on weekdays.",
        "a": "of her staying",
        "o": [
          "her to stay",
          "for her staying",
          "on her staying"
        ],
        "e": "**Approve** pairs with the preposition **of** + (object/possessive) + **-ing** (**of her staying**)."
      },
      {
        "s": "Since childhood, Liam has always dreamed ___ his own coffee roastery.",
        "a": "of opening",
        "o": [
          "to open",
          "for opening",
          "on opening"
        ],
        "e": "**Dream** (= to dream of / aspire to) is followed by **of + -ing** (**dreamed of opening**)."
      },
      {
        "s": "Nobody suspected the quiet intern ___ the entire security bug.",
        "a": "of fixing",
        "o": [
          "for fixing",
          "to fix",
          "in fixing"
        ],
        "e": "**Suspect** uses the pattern **suspect + object + of + -ing** (**of fixing**)."
      },
      {
        "s": "Heavy security barriers stopped unauthorised vehicles ___ the compound.",
        "a": "from entering",
        "o": [
          "to enter",
          "of entering",
          "in entering"
        ],
        "e": "**Stop + object + from + -ing** means to prevent someone or something from doing an action."
      },
      {
        "s": "Please excuse me ___ your call earlier; I was in the middle of an exam.",
        "a": "for not answering",
        "o": [
          "to not answer",
          "of not answering",
          "not to answer"
        ],
        "e": "**Excuse somebody for + (not) -ing** is used when asking for forgiveness or understanding."
      },
      {
        "s": "Have you ever thought ___ a master's degree abroad?",
        "a": "about pursuing",
        "o": [
          "to pursue",
          "for pursuing",
          "in pursuing"
        ],
        "e": "**Think about / think of** (= to consider) is followed by the **-ing** form (**about pursuing**)."
      }
    ],
    "fixes": [
      {
        "w": "Our coach congratulated the team on reaching the finals.",
        "r": "Our coach congratulated the team on reaching the finals.",
        "e": "The sentence is correct: **congratulate + object + on + -ing**."
      },
      {
        "w": "My grandmother insisted to give us snacks for the train journey.",
        "r": "My grandmother insisted on giving us snacks for the train journey.",
        "e": "**Insist** is not followed by *to + V1*; use **insisted on giving**."
      },
      {
        "w": "Did the scientists succeed to develop a drought-resistant rice variety?",
        "r": "Did the scientists succeed in developing a drought-resistant rice variety?",
        "e": "Unlike *manage to*, the verb **succeed** must use **in + -ing** (**in developing**)."
      },
      {
        "w": "A sudden ankle injury prevented Ryan from competing in the marathon.",
        "r": "A sudden ankle injury prevented Ryan from competing in the marathon.",
        "e": "The sentence is correct: **prevent + object + from + -ing**."
      },
      {
        "w": "Why did they accuse the security guard for sleeping on duty?",
        "r": "Why did they accuse the security guard of sleeping on duty?",
        "e": "The preposition for **accuse** is **of**, not *for* (**accuse ... of sleeping**)."
      },
      {
        "w": "After checking the weather forecast, we decided against camping on the hill.",
        "r": "After checking the weather forecast, we decided against camping on the hill.",
        "e": "The sentence is correct: **decide against + -ing**."
      },
      {
        "w": "I'm tired tonight, so I don't feel like to go anywhere.",
        "r": "I'm tired tonight, so I don't feel like going anywhere.",
        "e": "**Feel like** must be followed by the **-ing** form (**going**), not *to go*."
      },
      {
        "w": "Tari apologised to her teammates for missing the morning practice.",
        "r": "Tari apologised to her teammates for missing the morning practice.",
        "e": "The sentence is correct: **apologise (to somebody) for + -ing**."
      }
    ],
    "builds": [
      {
        "sit": "After working hard, Emma passed her driving test. Use \"succeeded\". (Emma / finally / succeed / in / pass / her driving test.)",
        "t": "Emma finally succeeded in passing her driving test."
      },
      {
        "sit": "Your uncle wouldn't let anyone else pay for lunch. Use \"insisted\". (my uncle / insist / on / pay / for everyone's lunch.)",
        "t": "My uncle insisted on paying for everyone's lunch."
      },
      {
        "sit": "Ask your roommate if they are in the mood for bakso tonight. (do / you / feel / like / eat / bakso / tonight?)",
        "t": "Do you feel like eating bakso tonight?"
      },
      {
        "sit": "Arif won first prize, and we told him congratulations. (we / congratulate / Arif / on / win / first prize.)",
        "t": "We congratulated Arif on winning first prize."
      },
      {
        "sit": "The ferry couldn't sail because of heavy rain. Use \"prevented\". (heavy rain / prevent / the ferry / from / sail.)",
        "t": "Heavy rain prevented the ferry from sailing."
      },
      {
        "sit": "Oliver forgot your meeting and said sorry for it. (Oliver / apologise / for / forget / our meeting.)",
        "t": "Oliver apologised for forgetting our meeting.",
        "v": [
          "Oliver apologized for forgetting our meeting."
        ]
      },
      {
        "sit": "Someone claimed that the cashier took money. Use passive \"accused\". (the cashier / was / accuse / of / take / money.)",
        "t": "The cashier was accused of taking money."
      },
      {
        "sit": "After inspecting that old house, we chose not to buy it. Use \"decided against\". (we / decide / against / buy / that old house.)",
        "t": "We decided against buying that old house."
      }
    ]
  },
  {
    "unit": 63,
    "summaryId": "A number of very common everyday expressions—such as **there's no point in, it's no use, it's worth, have difficulty,** and **waste time**—are always followed by the **-ing** form. Additionally, English uses the **go + -ing** pattern for various sports and outdoor recreational activities.",
    "points": [
      {
        "label": "A",
        "headingId": "there's no point in / it's no use / it's no good + -ing",
        "ruleId": "Use **there's no point (in) + -ing**, **it's no use + -ing**, or **it's no good + -ing** when an action is useless and will not bring any results. In questions, use **What's the point of + -ing?**.",
        "examples": [
          "There's no point in calling the office now—everyone has gone home.",
          "It's no use crying over a missed train; let's check the next departure.",
          "What's the point of buying an espresso machine if nobody here drinks coffee?"
        ]
      },
      {
        "label": "B",
        "headingId": "it's worth / it's not worth + -ing",
        "ruleId": "Use **be worth + -ing** (or **not worth + -ing**) to judge whether something is worth the time, money, or effort spent.",
        "examples": [
          "If you visit Belitung, the granite islands are definitely worth exploring.",
          "Our ten-year-old fan is broken, and honestly it isn't worth repairing."
        ]
      },
      {
        "label": "C",
        "headingId": "have difficulty / trouble, spend / waste (time), be busy + -ing",
        "ruleId": "After **have difficulty / have trouble / have a problem**, use the **-ing** form directly (without *in* and without *to*!). The direct **+ -ing** pattern also applies after **spend / waste (time/money)** and **be busy**.",
        "examples": [
          "Did your parents have any difficulty finding Gate 3 at Terminal 3?",
          "Daniel spent the whole Sunday afternoon repotting his indoor plants.",
          "Don't disturb Ibu Wulan right now—she's busy reviewing exam papers."
        ]
      },
      {
        "label": "D",
        "headingId": "go + -ing for sports and recreation",
        "ruleId": "Use **go + -ing** for various physical activities, outdoor hobbies, and shopping, for example **go swimming, go running, go cycling, go hiking, go fishing, go diving,** and **go shopping**.",
        "examples": [
          "Every Saturday morning, we go cycling along the canal path.",
          "When we stayed in Bunaken, we went snorkelling twice a day."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "It's worth + -ing (worthwhile)",
      "leftExample": "This historical novel is long, but it's really worth reading.",
      "rightLabel": "There's no point in + -ing (useless)",
      "rightExample": "The shop is already closed, so there's no point in hurrying.",
      "noteId": "Both of these expressions evaluate the benefit of an action and always require the **-ing** form afterwards: **worth + -ing** states that the action is beneficial, whereas **no point in / no use + -ing** states that the action is useless."
    },
    "pitfall": {
      "wrong": "Tourists often have trouble to pronounce street names in Yogyakarta.",
      "right": "Tourists often have trouble pronouncing street names in Yogyakarta.",
      "whyId": "The expressions **have trouble / have difficulty / have a hard time** are never followed by *to + V1*. Place the **-ing** form directly after them (**have trouble pronouncing**)."
    },
    "gaps": [
      {
        "s": "The sky is completely overcast tonight, so there's no point in ___ out the telescope.",
        "a": "setting",
        "o": [
          "to set",
          "set",
          "sets"
        ],
        "e": "The expression **there's no point in** must be followed by the **-ing** form (**setting**)."
      },
      {
        "s": "Did you have any difficulty ___ a visa for your business trip?",
        "a": "getting",
        "o": [
          "to get",
          "in get",
          "get"
        ],
        "e": "**Have difficulty** is followed directly by the **-ing** form (**getting**), not *to get*."
      },
      {
        "s": "The old town in Semarang has been beautifully restored and is well worth ___.",
        "a": "visiting",
        "o": [
          "to visit",
          "visit",
          "visited"
        ],
        "e": "**Worth** must be followed by the **-ing** form (**worth visiting**)."
      },
      {
        "s": "It's no use ___ to convince Ethan—he has already made up his mind.",
        "a": "trying",
        "o": [
          "to try",
          "try",
          "tried"
        ],
        "e": "After **it's no use**, always use the **-ing** form (**trying**)."
      },
      {
        "s": "Why do you waste so much money ___ subscriptions you never use?",
        "a": "paying for",
        "o": [
          "to pay for",
          "pay for",
          "for pay"
        ],
        "e": "**Waste (time/money)** is followed directly by **-ing** (**paying for**)."
      },
      {
        "s": "How often does your family go ___ in the hills around Puncak?",
        "a": "hiking",
        "o": [
          "to hike",
          "for hike",
          "hike"
        ],
        "e": "Outdoor recreational activities use the **go + -ing** pattern (**go hiking**)."
      },
      {
        "s": "Chloe spent three hours ___ her presentation slides look clean and simple.",
        "a": "making",
        "o": [
          "to make",
          "make",
          "made"
        ],
        "e": "**Spend + time duration** is followed by the **-ing** form (**spent three hours making**)."
      },
      {
        "s": "The taxi ride is only five minutes, so it isn't worth ___ the toll road.",
        "a": "taking",
        "o": [
          "to take",
          "take",
          "took"
        ],
        "e": "**Isn't worth** is always followed by the **-ing** form (**taking**)."
      },
      {
        "s": "All the tailors in the market are busy ___ traditional outfits before Eid.",
        "a": "sewing",
        "o": [
          "to sew",
          "sew",
          "sewed"
        ],
        "e": "The adjective **busy** is followed directly by the **-ing** form (**busy sewing**)."
      },
      {
        "s": "I had a hard time ___ his accent over the noisy phone line.",
        "a": "understanding",
        "o": [
          "to understand",
          "understand",
          "understood"
        ],
        "e": "Just like *have difficulty*, **have a hard time** must be followed by **-ing**."
      },
      {
        "s": "What's the point ___ a helmet if you don't fasten the chin strap?",
        "a": "of wearing",
        "o": [
          "to wear",
          "wearing it",
          "for wear"
        ],
        "e": "Questions with *the point* use **What's the point of + -ing?** (**of wearing**)."
      },
      {
        "s": "It's no good ___ to leave early if nobody has packed their bags yet.",
        "a": "planning",
        "o": [
          "to plan",
          "plan",
          "planned"
        ],
        "e": "The expression **it's no good** (= useless) is followed by the **-ing** form (**planning**)."
      },
      {
        "s": "Let's go ___ at the wholesale market tomorrow morning before it gets crowded.",
        "a": "shopping",
        "o": [
          "to shop",
          "for shop",
          "shop"
        ],
        "e": "Shopping as an activity is expressed with **go shopping**."
      },
      {
        "s": "Buying counterfeit chargers is a complete waste of money—in fact, they aren't worth ___ at any price.",
        "a": "buying",
        "o": [
          "to buy",
          "buy",
          "bought"
        ],
        "e": "After **aren't worth**, use the **-ing** form (**buying**)."
      }
    ],
    "fixes": [
      {
        "w": "Did you have any trouble to connect to the hotel Wi-Fi?",
        "r": "Did you have any trouble connecting to the hotel Wi-Fi?",
        "e": "**Have trouble** is followed directly by **-ing** (**connecting**), not *to connect*."
      },
      {
        "w": "That documentary about deep-sea coral reefs is really worth watching.",
        "r": "That documentary about deep-sea coral reefs is really worth watching.",
        "e": "The sentence is already correct: **worth + -ing** (**worth watching**)."
      },
      {
        "w": "There's no point in wait here; the last shuttle bus has already left.",
        "r": "There's no point in waiting here; the last shuttle bus has already left.",
        "e": "After **there's no point in**, the verb must be in the **-ing** form (**waiting**)."
      },
      {
        "w": "My cousins went fishing at the lake early on Sunday morning.",
        "r": "My cousins went fishing at the lake early on Sunday morning.",
        "e": "The sentence is already correct: **went fishing** (**go + -ing** in the past tense)."
      },
      {
        "w": "Ardi spent the entire weekend to fix his vintage motorcycle.",
        "r": "Ardi spent the entire weekend fixing his vintage motorcycle.",
        "e": "**Spend + time** must be followed by **-ing** (**fixing**), not *to fix*."
      },
      {
        "w": "It's no use complaining if you never offer a better idea.",
        "r": "It's no use complaining if you never offer a better idea.",
        "e": "The sentence is already correct: **it's no use + -ing** (**complaining**)."
      },
      {
        "w": "She couldn't answer the door because she was busy to bathe the dog.",
        "r": "She couldn't answer the door because she was busy bathing the dog.",
        "e": "**Be busy** is followed by the **-ing** form (**busy bathing**), not *to bathe*."
      },
      {
        "w": "We had no difficulty getting train tickets on a Tuesday afternoon.",
        "r": "We had no difficulty getting train tickets on a Tuesday afternoon.",
        "e": "The sentence is already correct: **have (no) difficulty + -ing** (**getting**)."
      }
    ],
    "builds": [
      {
        "sit": "Arguing about the past achieves nothing. Use \"There's no point in\". (there's / no point / in / argue / about the past.)",
        "t": "There's no point in arguing about the past.",
        "v": [
          "There is no point in arguing about the past."
        ]
      },
      {
        "sit": "Recommend a museum strongly using \"worth\". (this museum / is / definitely / worth / visit.)",
        "t": "This museum is definitely worth visiting."
      },
      {
        "sit": "Worrying about things beyond control doesn't help at all. Use \"It's no use\". (it's / no use / worry / about things / beyond control.)",
        "t": "It's no use worrying about things beyond control.",
        "v": [
          "It is no use worrying about things beyond control."
        ]
      },
      {
        "sit": "Ask a visitor if finding your office was hard using \"difficulty\". (did / you / have / any difficulty / find / our office?)",
        "t": "Did you have any difficulty finding our office?"
      },
      {
        "sit": "Advise your younger sibling not to waste time scrolling all night. (don't / waste / time / scroll / on your phone / all night.)",
        "t": "Don't waste time scrolling on your phone all night.",
        "v": [
          "Do not waste time scrolling on your phone all night."
        ]
      },
      {
        "sit": "Everyone in the kitchen was occupied with dinner preparation. Use \"busy\". (everyone / in the kitchen / was / busy / prepare / dinner.)",
        "t": "Everyone in the kitchen was busy preparing dinner."
      },
      {
        "sit": "Ask someone about their weekly swimming routine using \"go\". (how often / do / you / go / swim / each week?)",
        "t": "How often do you go swimming each week?"
      },
      {
        "sit": "Repairing that cheap umbrella costs more than its value. Use \"worth\". (that cheap umbrella / isn't / worth / repair.)",
        "t": "That cheap umbrella isn't worth repairing.",
        "v": [
          "That cheap umbrella is not worth repairing."
        ]
      }
    ]
  },
  {
    "unit": 64,
    "summaryId": "To explain a **purpose** (why someone does something), English uses **to + base verb** (*to buy bread*), not *for buy* or *for buying*. Use **for** before a **noun** (*for some bread*), and use **so that ...** when the purpose involves **can/could, will/would**, a different subject, or a negative purpose (**won't / wouldn't**).",
    "points": [
      {
        "label": "A",
        "headingId": "to + base verb for the purpose of an action (= in order to)",
        "ruleId": "Use **to + V1** to answer the question *Why?* or *What ... for?* regarding someone's purpose in doing something. Never use *for + V1* or *for + -ing* for someone's action purpose.",
        "examples": [
          "Liam called the clinic to reschedule his Friday appointment.",
          "A: What did you open the cupboard for? B: To get a clean mug.",
          "Nita saved part of her bonus to pay for a graphic design course."
        ]
      },
      {
        "label": "B",
        "headingId": "to + verb vs for + noun (plus object function & wait)",
        "ruleId": "Use **for + noun** (*stopped for petrol*), but **to + verb** (*stopped to buy petrol*). Exception: to explain the **general use of a tool/object**, we can use **for + -ing** (*This knife is for slicing bread*). Also note the pattern **wait for + object + to + V1**.",
        "examples": [
          "Sari went to Pasar Baru for some batik fabric. (= kata benda)",
          "Sari went to Pasar Baru to buy some batik fabric. (= kata kerja)",
          "We're sitting here waiting for the pharmacy to open."
        ]
      },
      {
        "label": "C",
        "headingId": "so that + subject + can / could / will / would",
        "ruleId": "Use **so that** (or **so**) especially when: (1) there is **can/could**; (2) two clauses have different subjects; or (3) the purpose is negative so that something **won't** happen (**won't / wouldn't**).",
        "examples": [
          "Tari spoke slowly so that the foreign interns could follow every step.",
          "Please leave your spare key with me so that I can let the technician in.",
          "I wrapped the ceramic bowls in newspaper so that they wouldn't break."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "to + verb",
      "leftExample": "We stopped at the rest area to stretch our legs.",
      "rightLabel": "for + noun",
      "rightExample": "We stopped at the rest area for a quick coffee.",
      "noteId": "Look at the word that immediately follows: if it is an action/verb (*stretch, buy, meet*), you must use **to**; if it is a noun (*a quick coffee, lunch, information*), use **for**."
    },
    "pitfall": {
      "wrong": "Daniel went to Singapore last week for attend a tech conference.",
      "right": "Daniel went to Singapore last week to attend a tech conference.",
      "whyId": "The word \"untuk\" expressing purpose in Indonesian (**untuk menghadiri**) translates to **to + base verb** (**to attend**), not *for attend* or *for attending*."
    },
    "gaps": [
      {
        "s": "Lily went to the post office ___ a birthday parcel to her niece in Ambon.",
        "a": "to send",
        "o": [
          "for send",
          "for sending",
          "sending"
        ],
        "e": "Someone's action purpose is expressed with **to + V1** (**to send**)."
      },
      {
        "s": "Shall we stop at that warung ___ a bowl of warm Soto Betawi?",
        "a": "for",
        "o": [
          "to",
          "so that",
          "in order"
        ],
        "e": "Because it is followed by a noun phrase (*a bowl of warm Soto Betawi*), use the preposition **for**."
      },
      {
        "s": "I wrote the Wi-Fi password on the whiteboard ___ all the participants could see it.",
        "a": "so that",
        "o": [
          "for",
          "in order",
          "to"
        ],
        "e": "Followed by a complete clause with a new subject (*all the participants could...*), use **so that**."
      },
      {
        "s": "What is this tiny metal pin ___? Oh, it's for opening the SIM card tray.",
        "a": "for",
        "o": [
          "to",
          "so that",
          "by"
        ],
        "e": "Asking about the use of an object uses **What is ... for?**."
      },
      {
        "s": "Ethan put his phone on silent mode ___ it wouldn't ring during the play.",
        "a": "so that",
        "o": [
          "to",
          "for",
          "in order"
        ],
        "e": "A negative purpose with a clause (*it wouldn't ring*) uses **so that**."
      },
      {
        "s": "Many university students work part-time ___ practical work experience.",
        "a": "to gain",
        "o": [
          "for gain",
          "for gaining",
          "so that gain"
        ],
        "e": "A person's purpose in doing something uses **to + V1** (**to gain**)."
      },
      {
        "s": "There's a long queue outside the bakery; everyone is waiting ___ the fresh sourdough.",
        "a": "to buy",
        "o": [
          "for buy",
          "buying",
          "for buying"
        ],
        "e": "If directly followed by a verb, use **wait to + V1** (**waiting to buy**)."
      },
      {
        "s": "Let's sit in the lobby and wait ___ the rain to ease up.",
        "a": "for",
        "o": [
          "to",
          "so",
          "about"
        ],
        "e": "The full pattern with an object before the *to-infinitive* is **wait for + object + to + V1**."
      },
      {
        "s": "This microfibre cloth is specially designed ___ camera lenses without scratching them.",
        "a": "for cleaning",
        "o": [
          "for clean",
          "so that clean",
          "cleaning"
        ],
        "e": "Explaining the general function of an object may use **for + -ing** (**for cleaning**)."
      },
      {
        "s": "Pak Surya wore his reading glasses ___ the fine print on the medicine bottle.",
        "a": "to read",
        "o": [
          "for read",
          "for reading",
          "so read"
        ],
        "e": "For someone's specific action at that moment (why they are wearing glasses), use **to read**."
      },
      {
        "s": "I'll send you the Google Maps pin ___ you don't take the wrong turn.",
        "a": "so that",
        "o": [
          "to",
          "for",
          "in order"
        ],
        "e": "A negative purpose with the subject *you* (*you don't take*) uses **so that**."
      },
      {
        "s": "Ryan doesn't have enough free time ___ a second foreign language right now.",
        "a": "to learn",
        "o": [
          "for learn",
          "for learning",
          "learning"
        ],
        "e": "After **time / money / energy** to do something, use **to + V1** (**time to learn**)."
      },
      {
        "s": "A: Why did you climb onto the chair? B: ___ the cobwebs in the corner.",
        "a": "To clear",
        "o": [
          "For clearing",
          "For clear",
          "So that clear"
        ],
        "e": "A short answer to the question *Why?* uses **To + base verb** (**To clear**)."
      },
      {
        "s": "My parents moved closer to the hospital ___ my grandfather could get check-ups easily.",
        "a": "so that",
        "o": [
          "to",
          "for",
          "in order"
        ],
        "e": "The second clause has a different subject (*my grandfather*) and uses *could*, so **so that** is required."
      }
    ],
    "fixes": [
      {
        "w": "Laras went to the library for borrow two books on Indonesian history.",
        "r": "Laras went to the library to borrow two books on Indonesian history.",
        "e": "A purpose followed by a verb must use **to + V1** (**to borrow**), not *for borrow*."
      },
      {
        "w": "This wooden ladle is for serving soup at the dining table.",
        "r": "This wooden ladle is for serving soup at the dining table.",
        "e": "The sentence is already correct: **for + -ing** is used to describe the general function of an object."
      },
      {
        "w": "I hurried to the platform for not missing the last commuter train.",
        "r": "I hurried to the platform so that I wouldn't miss the last commuter train.",
        "e": "A negative purpose in the past uses **so that + subject + wouldn't + V1**."
      },
      {
        "w": "We're waiting for the technician to inspect the water heater.",
        "r": "We're waiting for the technician to inspect the water heater.",
        "e": "The sentence is already correct: **wait for + object + to + V1**."
      },
      {
        "w": "Lucas called the restaurant for reserve a private room for twelve people.",
        "r": "Lucas called the restaurant to reserve a private room for twelve people.",
        "e": "Use **to + V1** (**to reserve**) to state Lucas's purpose for calling."
      },
      {
        "w": "Please step aside so that passengers leaving the train can get off first.",
        "r": "Please step aside so that passengers leaving the train can get off first.",
        "e": "The sentence is already correct: **so that + subject + can + V1**."
      },
      {
        "w": "Chloe went out to the minimarket to some mineral water.",
        "r": "Chloe went out to the minimarket for some mineral water.",
        "e": "Before a noun (*some mineral water*), use **for**, not *to*."
      },
      {
        "w": "They woke up at four in the morning to watch the sunrise from Sikunir Hill.",
        "r": "They woke up at four in the morning to watch the sunrise from Sikunir Hill.",
        "e": "The sentence is already correct: **to + V1** (**to watch**) states the purpose of waking up early."
      }
    ],
    "builds": [
      {
        "sit": "Sari went to the bakery because she wanted to buy fresh bread. (Sari / go / to the bakery / to buy / fresh bread.)",
        "t": "Sari went to the bakery to buy fresh bread."
      },
      {
        "sit": "Suggest stopping at the rest area to get coffee using \"for + noun\". (let's / stop / at the rest area / for / coffee.)",
        "t": "Let's stop at the rest area for coffee.",
        "v": [
          "Let us stop at the rest area for coffee."
        ]
      },
      {
        "sit": "You set two alarms because you didn't want to oversleep. Use \"so that\". (I / set / two alarms / so that / I / wouldn't / oversleep.)",
        "t": "I set two alarms so that I wouldn't oversleep.",
        "v": [
          "I set two alarms so that I would not oversleep."
        ]
      },
      {
        "sit": "Ask the speaker to talk louder so everyone can hear them. (speak / louder / so that / everyone / can / hear / you.)",
        "t": "Speak louder so that everyone can hear you."
      },
      {
        "sit": "Ask someone standing under a shelter if they are waiting until the rain stops. (are / you / wait / for / the rain / to stop?)",
        "t": "Are you waiting for the rain to stop?"
      },
      {
        "sit": "Liam saved money because he wanted to pay for his master's degree. (Liam / save / money / to pay / for his master's degree.)",
        "t": "Liam saved money to pay for his master's degree."
      },
      {
        "sit": "Explain the general function of a small brush: cleaning reusable straws. (this small brush / is / for / clean / reusable straws.)",
        "t": "This small brush is for cleaning reusable straws."
      },
      {
        "sit": "Tell your friend to hurry so the two of you don't miss the train. (hurry up / so that / we / won't / miss / the train.)",
        "t": "Hurry up so that we won't miss the train.",
        "v": [
          "Hurry up so that we will not miss the train."
        ]
      }
    ]
  },
  {
    "unit": 65,
    "summaryId": "Many adjectives are followed by **to + base verb**, whether to evaluate how easy or difficult something is (**easy to understand**), to assess someone's attitude (**kind of you to help**), or to express an emotional reaction (**relieved to hear**). This pattern is also used after sequence words like **the first / the last** and certainty words like **sure / bound**.",
    "points": [
      {
        "label": "A",
        "headingId": "It is + adjective + (for ...) + to ... vs Subject + adjective + to ...",
        "ruleId": "We can say **It is difficult (for beginners) to read this script** or move the object to the front to become **This script is difficult to read**. Remember: once the object is already at the front as the subject, **do not repeat the pronoun *it / them* at the end of the sentence**.",
        "examples": [
          "It's dangerous to ride a motorcycle at night without a working taillight.",
          "Doctor Hermawan's handwriting is almost impossible to read.",
          "Is tap water safe to drink in this hotel, or should we boil it first?"
        ]
      },
      {
        "label": "B",
        "headingId": "Behavioral assessment adjective + of somebody + to ...",
        "ruleId": "Use **of** (not *for*) after adjectives that judge a person's character or actions, such as **nice, kind, generous, polite, considerate, silly, careless, unfair,** and **stupid**.",
        "examples": [
          "It was very kind of your neighbour to take in our laundry before the storm.",
          "It was careless of Riko to leave his laptop bag unlocked in the café."
        ]
      },
      {
        "label": "C",
        "headingId": "Feeling/reaction adjective + to ... (glad, surprised, relieved, etc.)",
        "ruleId": "Use **to + V1** (or **to have + V3**) after emotion adjectives like **glad, happy, pleased, delighted, sad, disappointed, surprised, amazed, astonished,** and **relieved** to explain the cause of that feeling.",
        "examples": [
          "We were relieved to hear that the hikers had returned safely to base camp.",
          "Emma was surprised to see her primary school teacher on the ferry."
        ]
      },
      {
        "label": "D",
        "headingId": "the first / the last / the only + to ... & sure / likely / bound + to ...",
        "ruleId": "Use **to + V1** after **the first, the second, the next, the last, the only**, as well as after **sure, certain, likely,** and **bound** (= bound to happen).",
        "examples": [
          "Ratna is nearly always the first person to arrive at the office.",
          "Bring a folding umbrella—it's bound to rain this afternoon in Bogor."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "adj + FOR somebody + to ...",
      "leftExample": "It is hard for small children to sit still for two hours.",
      "rightLabel": "adj + OF somebody + to ...",
      "rightExample": "It was generous of Pak Hendra to sponsor the village library.",
      "noteId": "Use **for** when the adjective evaluates the nature of a task or situation (*hard, easy, impossible, dangerous, important*). Use **of** when the adjective evaluates a person's character or behavior (*kind, generous, polite, careless, silly*)."
    },
    "pitfall": {
      "wrong": "The spicy broth is delicious, and the recipe is very easy to follow it.",
      "right": "The spicy broth is delicious, and the recipe is very easy to follow.",
      "whyId": "Because **the recipe** is already named as the subject of the clause, adding **it** after *follow* is redundant and grammatically incorrect."
    },
    "gaps": [
      {
        "s": "It was very considerate ___ you to lower the music while I was studying.",
        "a": "of",
        "o": [
          "for",
          "to",
          "from"
        ],
        "e": "**Considerate** evaluates someone's kind attitude, so it is followed by **of + object + to V1**."
      },
      {
        "s": "This technical manual is poorly translated and really hard ___.",
        "a": "to understand",
        "o": [
          "to understand it",
          "understanding",
          "for understand"
        ],
        "e": "After the adjective **hard**, use **to understand** without repeating *it* because the subject is already *This technical manual*."
      },
      {
        "s": "It's almost impossible ___ a taxi here when a concert finishes.",
        "a": "for us to get",
        "o": [
          "of us to get",
          "for us getting",
          "that we to get"
        ],
        "e": "The adjective **impossible** uses the pattern **impossible + for + object + to + V1**."
      },
      {
        "s": "Everyone in the family was delighted ___ that Sari had won the fellowship.",
        "a": "to learn",
        "o": [
          "learning",
          "for learning",
          "learned"
        ],
        "e": "The emotional reaction adjective (**delighted**) is followed by **to + V1** (**to learn**)."
      },
      {
        "s": "If you leave fresh bread uncovered in this humid weather, it's bound ___ mouldy.",
        "a": "to go",
        "o": [
          "going",
          "for going",
          "go"
        ],
        "e": "**Bound** (= almost certain) must be followed by **to + V1** (**bound to go**)."
      },
      {
        "s": "Who was the last employee ___ the meeting room yesterday evening?",
        "a": "to leave",
        "o": [
          "leaving",
          "left",
          "for leaving"
        ],
        "e": "After **the last (+ noun)**, use **to + V1** (**to leave**)."
      },
      {
        "s": "It was rather silly ___ Liam to argue with the referee over a throw-in.",
        "a": "of",
        "o": [
          "for",
          "by",
          "with"
        ],
        "e": "**Silly** evaluates a person's action (Liam), so it pairs with **of**."
      },
      {
        "s": "Are those wild mushrooms safe ___, or could they be poisonous?",
        "a": "to eat",
        "o": [
          "to eat them",
          "eating",
          "for eat"
        ],
        "e": "Do not add *them* at the end because *those wild mushrooms* are already the subject: simply **safe to eat**."
      },
      {
        "s": "Ryan was disappointed ___ chosen for the debate team this semester.",
        "a": "not to be",
        "o": [
          "to not being",
          "not being",
          "for not be"
        ],
        "e": "After **disappointed**, the negative passive form of the *to-infinitive* is **not to be (+ V3)**."
      },
      {
        "s": "With two national holidays next week, hotel rooms in Malang are likely ___ full.",
        "a": "to be",
        "o": [
          "being",
          "be",
          "for being"
        ],
        "e": "The adjective **likely** (= high probability) is followed by **to + V1** (**likely to be**)."
      },
      {
        "s": "Lily was the only candidate ___ all three coding problems within an hour.",
        "a": "to solve",
        "o": [
          "solving",
          "solved",
          "for solving"
        ],
        "e": "After **the only (+ noun)**, use **to + V1** (**to solve**)."
      },
      {
        "s": "I was amazed ___ how much the neighbourhood around Tanah Abang had changed.",
        "a": "to see",
        "o": [
          "seeing",
          "for seeing",
          "saw"
        ],
        "e": "An expression of amazement when seeing something uses **amazed + to + V1** (**to see**)."
      },
      {
        "s": "It is essential ___ protective goggles inside the chemistry lab.",
        "a": "for students to wear",
        "o": [
          "of students to wear",
          "for students wearing",
          "students wearing"
        ],
        "e": "**Essential** states the necessity of a situation, so it uses **for + object + to + V1**."
      },
      {
        "s": "Don't worry about Nita's interview—she's well prepared and sure ___ well.",
        "a": "to do",
        "o": [
          "doing",
          "of do",
          "do"
        ],
        "e": "**She's sure to do well** expresses the speaker's certainty that Nita will succeed."
      }
    ],
    "fixes": [
      {
        "w": "Some traditional idioms are difficult to translate them into English.",
        "r": "Some traditional idioms are difficult to translate into English.",
        "e": "Delete **them** because *Some traditional idioms* are already the subject of the sentence."
      },
      {
        "w": "It was generous of Ibu Grace to donate fifty books to our reading corner.",
        "r": "It was generous of Ibu Grace to donate fifty books to our reading corner.",
        "e": "The sentence is correct: **generous of + person + to + V1**."
      },
      {
        "w": "It was careless for Ethan to leave his car keys in the ignition.",
        "r": "It was careless of Ethan to leave his car keys in the ignition.",
        "e": "**Careless** evaluates Ethan's negligence, so it must use **of**, not *for*."
      },
      {
        "w": "We were pleased to receive your invitation to the opening ceremony.",
        "r": "We were pleased to receive your invitation to the opening ceremony.",
        "e": "The sentence is correct: **pleased + to + V1**."
      },
      {
        "w": "If you don't write down the measurements, you're bound forgetting them.",
        "r": "If you don't write down the measurements, you're bound to forget them.",
        "e": "After **bound**, you must use **to + V1** (**bound to forget**)."
      },
      {
        "w": "Hatta was among the first Indonesian leaders to study economics in Rotterdam.",
        "r": "Hatta was among the first Indonesian leaders to study economics in Rotterdam.",
        "e": "The sentence is correct: **the first (+ noun) + to + V1**."
      },
      {
        "w": "This folding bicycle is light and very convenient to carry it onto the train.",
        "r": "This folding bicycle is light and very convenient to carry onto the train.",
        "e": "Delete **it** after *carry* because *This folding bicycle* is already the subject."
      },
      {
        "w": "Is it safe for children to swim in this part of the lagoon?",
        "r": "Is it safe for children to swim in this part of the lagoon?",
        "e": "The sentence is correct: **safe for + object + to + V1**."
      }
    ],
    "builds": [
      {
        "sit": "Warn that riding a scooter without a helmet is dangerous. Start with \"It's\". (it's / dangerous / to ride / a scooter / without a helmet.)",
        "t": "It's dangerous to ride a scooter without a helmet.",
        "v": [
          "It is dangerous to ride a scooter without a helmet."
        ]
      },
      {
        "sit": "Praise a set of assembly instructions because they are easy to understand. (these assembly instructions / are / surprisingly / easy / to understand.)",
        "t": "These assembly instructions are surprisingly easy to understand."
      },
      {
        "sit": "Thank someone warmly because helping you and your family was very kind of them. (it / was / very / kind / of / you / to help / us.)",
        "t": "It was very kind of you to help us."
      },
      {
        "sit": "Hearing that everyone was safe made you and your friends feel relieved. (we / were / relieved / to hear / that / everyone / was safe.)",
        "t": "We were relieved to hear that everyone was safe."
      },
      {
        "sit": "Ratna always arrives earlier than anyone else. Use \"the first person\". (Ratna / is / always / the first person / to arrive.)",
        "t": "Ratna is always the first person to arrive."
      },
      {
        "sit": "Ask whether people can safely drink tap water in this city. (is / tap water / safe / to drink / in this city?)",
        "t": "Is tap water safe to drink in this city?"
      },
      {
        "sit": "Predict that heavy traffic before the holiday is certain using \"bound\". (traffic / is / bound / to be / heavy / before the holiday.)",
        "t": "Traffic is bound to be heavy before the holiday."
      },
      {
        "sit": "Mastering this pronunciation is hard for beginners. Start with \"It's\". (it's / hard / for beginners / to master / this pronunciation.)",
        "t": "It's hard for beginners to master this pronunciation.",
        "v": [
          "It is hard for beginners to master this pronunciation."
        ]
      }
    ]
  },
  {
    "unit": 66,
    "summaryId": "Some adjectives like **afraid, interested,** and **sorry** can be followed by either **to ...** or **preposition + -ing**, but each has a specific function. Understanding the differences helps us distinguish between hesitation to act (**afraid to do**) and fear of a bad outcome (**afraid of -ing**), as well as general interest (**interested in -ing**) versus a reaction to news (**interested to hear**).",
    "points": [
      {
        "label": "A",
        "headingId": "afraid to do (hesitant to act) vs afraid of -ing (fear of an accidental mishap)",
        "ruleId": "Use **afraid to + V1** for **intentional** actions you dare not do because they are risky. Use **afraid of + -ing** when you are afraid of experiencing something **accidental/unintentional** (such as falling, slipping, waking a baby, or running out of gas).",
        "examples": [
          "The little boy was afraid to jump into the deep end of the pool.",
          "Hold the handrail—the steps are mossy and I'm afraid of slipping.",
          "We spoke in whispers because we were afraid of waking our grandmother."
        ]
      },
      {
        "label": "B",
        "headingId": "interested in -ing (keen on doing) vs interested to hear / see / read",
        "ruleId": "Use **interested in + -ing** when someone is keen on or wants to do an activity. Use **interested + to hear / see / read / know / learn** for a reaction of interest when receiving new information.",
        "examples": [
          "Are you interested in joining our batik-dyeing workshop next Saturday?",
          "I was interested to read in the journal that sea turtles had returned to that beach."
        ]
      },
      {
        "label": "C",
        "headingId": "sorry to ... (sympathy / present moment) vs sorry for / about -ing (apologizing)",
        "ruleId": "Use **sorry to + V1** to express sympathy for bad news (**sorry to hear...**) or when politely interrupting someone (**Sorry to bother you**). To apologize for a past mistake, use **sorry for / about + -ing**.",
        "examples": [
          "I was really sorry to hear that your uncle had been hospitalised.",
          "Sorry to interrupt, but there's an urgent phone call for Ibu Maya.",
          "Daniel said he was sorry for losing his temper during the rehearsal."
        ]
      },
      {
        "label": "D",
        "headingId": "Pairs of expressions that are similar in meaning but differ in pattern (-ing vs to ...)",
        "ruleId": "Watch out for expressions that have similar meanings but require different grammar: **want / plan to do** vs **think of doing**; **manage to do** vs **succeed in doing**; and **allow somebody to do** vs **prevent somebody from doing**.",
        "examples": [
          "We managed to find shelter, whereas others didn't succeed in reaching the hut in time.",
          "I'm thinking of changing laptops, though I don't plan to buy one until December."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "afraid to do (intentional choice)",
      "leftExample": "Ethan was afraid to ask his director for a pay rise.",
      "rightLabel": "afraid of -ing (accidental event)",
      "rightExample": "Carry the soup with both hands—I'm afraid of spilling it.",
      "noteId": "Nobody \"chooses\" to spill soup or slip and fall. Therefore, for unintentional things (*spilling, falling, getting lost, missing the flight*), you must use **afraid of + -ing**, not *afraid to...*."
    },
    "pitfall": {
      "wrong": "Let's leave two hours early because I'm afraid to miss our flight.",
      "right": "Let's leave two hours early because I'm afraid of missing our flight.",
      "whyId": "Missing a plane is not an intentional action. For concerns about unwanted bad possibilities, use **afraid of + -ing** (**afraid of missing**)."
    },
    "gaps": [
      {
        "s": "Don't put your coffee mug near the edge of the desk—I'm afraid ___ it over.",
        "c": "Knocking the mug over would be an accident.",
        "a": "of knocking",
        "o": [
          "to knock",
          "knock",
          "for knocking"
        ],
        "e": "Knocking over a glass so that it spills is an accident, so you must use **afraid of + -ing**."
      },
      {
        "s": "Would your sister be interested ___ as a translator at the book fair?",
        "a": "in working",
        "o": [
          "to work",
          "for working",
          "at working"
        ],
        "e": "Asking about interest in doing a job uses **interested in + -ing** (**in working**)."
      },
      {
        "s": "I was really sorry ___ that your bakery had to close after the flood.",
        "a": "to hear",
        "o": [
          "for hearing",
          "of hearing",
          "hearing"
        ],
        "e": "The expression of sympathy upon hearing sad or bad news is always **sorry to hear**."
      },
      {
        "s": "I was very interested ___ from Pak Agus that this bridge is over a century old.",
        "a": "to learn",
        "o": [
          "in learning it",
          "for learning",
          "at learning"
        ],
        "e": "The reaction of interest when gaining new facts or stories uses **interested to learn / hear / read**."
      },
      {
        "s": "Many stray dogs bark loudly, so children are often afraid ___ near them.",
        "a": "to go",
        "o": [
          "go",
          "going",
          "for going"
        ],
        "e": "Being afraid to approach (an intentional action) uses **afraid to + V1** (**afraid to go**)."
      },
      {
        "s": "Why didn't you turn on the GPS? Were you not afraid ___ lost in the dark?",
        "c": "Getting lost happens unintentionally.",
        "a": "of getting",
        "o": [
          "to get",
          "get",
          "for getting"
        ],
        "e": "Getting lost is an accidental event, so use **afraid of getting lost**."
      },
      {
        "s": "Tari sent me a message saying she was sorry ___ my birthday yesterday.",
        "a": "for forgetting",
        "o": [
          "to forget",
          "forget",
          "of forget"
        ],
        "e": "Apologizing for negligence that already happened yesterday uses **sorry for + -ing**."
      },
      {
        "s": "___ you so late at night, but have you seen our cat anywhere?",
        "a": "Sorry to bother",
        "o": [
          "Sorry of bothering",
          "Sorry bother",
          "Sorry to bothering"
        ],
        "e": "A polite apology right when greeting or interrupting someone uses **Sorry to bother you**."
      },
      {
        "s": "Despite the thick traffic, our driver managed ___ the airport ten minutes early.",
        "a": "to reach",
        "o": [
          "in reaching",
          "reaching",
          "for reaching"
        ],
        "e": "Unlike *succeed in reaching*, the verb **manage** is followed by **to + V1** (**to reach**)."
      },
      {
        "s": "Keep your wallet in your front pocket if you're afraid ___ pickpocketed.",
        "c": "Being pickpocketed is something bad that could happen to you.",
        "a": "of being",
        "o": [
          "to be",
          "be",
          "for being"
        ],
        "e": "Fearing becoming a victim of pickpocketing (passive, unwanted) uses **afraid of being + V3**."
      },
      {
        "s": "Chloe isn't interested ___ cars; she's perfectly happy taking public transport.",
        "a": "in driving",
        "o": [
          "to drive",
          "at driving",
          "of driving"
        ],
        "e": "Not being interested in doing an activity uses **not interested in + -ing** (**in driving**)."
      },
      {
        "s": "After five years at the firm, Liam was sorry ___ such supportive colleagues.",
        "c": "He felt sad at the moment of leaving.",
        "a": "to leave",
        "o": [
          "for leave",
          "of leaving",
          "leave"
        ],
        "e": "The sadness of having to part ways uses **sorry to leave**."
      },
      {
        "s": "We're thinking ___ to Cirebon by train this long weekend.",
        "a": "of travelling",
        "o": [
          "to travel",
          "for travelling",
          "travel"
        ],
        "e": "Compare: *plan to travel*, but **thinking of + -ing** (**of travelling**)."
      },
      {
        "s": "Don't pull the sweater too hard when washing it—I'm afraid ___ the wool.",
        "c": "Stretching the wool out of shape would be accidental.",
        "a": "of stretching",
        "o": [
          "to stretch",
          "stretch",
          "for stretching"
        ],
        "e": "Being afraid of accidentally ruining the shape of wool uses **afraid of + -ing** (**of stretching**)."
      }
    ],
    "fixes": [
      {
        "w": "Walk carefully down the wet ramp—I'm afraid to fall.",
        "r": "Walk carefully down the wet ramp—I'm afraid of falling.",
        "e": "Falling is not an intentional act; use **afraid of falling**."
      },
      {
        "w": "Are any of your classmates interested in volunteering at the animal shelter?",
        "r": "Are any of your classmates interested in volunteering at the animal shelter?",
        "e": "The sentence is already correct: **interested in + -ing** expresses interest in doing an activity."
      },
      {
        "w": "I was interested in hearing that Laras had opened a batik studio in Pekalongan.",
        "r": "I was interested to hear that Laras had opened a batik studio in Pekalongan.",
        "e": "For a reaction when hearing news (*that...*), use **interested to hear**."
      },
      {
        "w": "Sorry to interrupt your discussion, but the taxi has arrived.",
        "r": "Sorry to interrupt your discussion, but the taxi has arrived.",
        "e": "The sentence is already correct: **Sorry to interrupt** is used when politely cutting into a conversation."
      },
      {
        "w": "Yesterday I was sorry to keep you waiting in the lobby for an hour.",
        "r": "Yesterday I was sorry for keeping you waiting in the lobby for an hour.",
        "e": "To apologize for an action that happened previously, use **sorry for + -ing**."
      },
      {
        "w": "We were all sorry to hear about Pak Rahmat's sudden illness.",
        "r": "We were all sorry to hear about Pak Rahmat's sudden illness.",
        "e": "The sentence is already correct: the expression of sympathy uses **sorry to hear**."
      },
      {
        "w": "Are you interested to buy my brother's second-hand acoustic guitar?",
        "r": "Are you interested in buying my brother's second-hand acoustic guitar?",
        "e": "Asking whether someone is interested in buying something must use **interested in buying**."
      },
      {
        "w": "At first the patient was afraid to look at the stitches on his arm.",
        "r": "At first the patient was afraid to look at the stitches on his arm.",
        "e": "The sentence is already correct: looking at the stitches is an intentional action she is hesitant to do (**afraid to look**)."
      }
    ],
    "builds": [
      {
        "sit": "Tell someone to walk slowly if they worry they might slip. (walk / slowly / if / you're / afraid / of / slip.)",
        "t": "Walk slowly if you're afraid of slipping.",
        "v": [
          "Walk slowly if you are afraid of slipping."
        ]
      },
      {
        "sit": "Lucas lacked the courage to tell his father the truth. (Lucas / was / afraid / to tell / his father / the truth.)",
        "t": "Lucas was afraid to tell his father the truth."
      },
      {
        "sit": "Ask your friend whether taking pottery classes appeals to them. (are / you / interested / in / take / pottery classes?)",
        "t": "Are you interested in taking pottery classes?"
      },
      {
        "sit": "Hearing about your colleague's new project caught your interest. (I / was / interested / to hear / about / your new project.)",
        "t": "I was interested to hear about your new project."
      },
      {
        "sit": "Express sympathy after learning your friend is unwell. (I'm / really / sorry / to hear / that / you're / unwell.)",
        "t": "I'm really sorry to hear that you're unwell.",
        "v": [
          "I am really sorry to hear that you are unwell.",
          "I'm really sorry to hear that you are unwell."
        ]
      },
      {
        "sit": "Apologise because you shouted at someone earlier. (I'm / sorry / for / shout / at you / earlier.)",
        "t": "I'm sorry for shouting at you earlier.",
        "v": [
          "I am sorry for shouting at you earlier."
        ]
      },
      {
        "sit": "Explain why you and your partner are whispering: you might wake the baby. (whisper / because / we're / afraid / of / wake / the baby.)",
        "t": "Whisper because we're afraid of waking the baby.",
        "v": [
          "Whisper because we are afraid of waking the baby."
        ]
      },
      {
        "sit": "Politely excuse yourself when approaching someone on their lunch break. (sorry / to bother / you / during / your lunch break.)",
        "t": "Sorry to bother you during your lunch break."
      }
    ]
  },
  {
    "unit": 67,
    "summaryId": "Verbs of the senses such as **see, hear, watch, listen to, feel,** and **notice** have two patterns after the object: the **base verb** (**see somebody do**) when we witness the entire event from start to finish, or the **-ing** form (**see somebody doing**) when we see the action in progress.",
    "points": [
      {
        "label": "A",
        "headingId": "see / hear / watch / notice + object + base verb (complete action)",
        "ruleId": "Use **object + base verb (without to!)** when someone sees or hears an event **completely from start to finish**.",
        "examples": [
          "I saw Daniel get out of a blue taxi, pay the driver, and enter the clinic.",
          "Did anyone hear the back door slam shut around midnight?",
          "We watched the potter shape a lump of clay into a graceful jug."
        ]
      },
      {
        "label": "B",
        "headingId": "see / hear / watch / feel + object + -ing (in progress)",
        "ruleId": "Use **object + -ing** when we catch someone/something **right in the middle of an activity** (we do not necessarily see the beginning or the end).",
        "examples": [
          "As my train pulled out, I saw Daniel waiting on the opposite platform.",
          "Waking up at dawn, Sari heard rain pattering softly against the window.",
          "Have you ever felt the ground shaking during a mild tremor?"
        ]
      },
      {
        "label": "C",
        "headingId": "smell & find + object + -ing, and the passive form (be seen to do)",
        "ruleId": "For the verbs **smell** and **find**, always use **object + -ing** (**smell something burning, find somebody sleeping**). Also note: if *see somebody do* is changed to the passive, the word **to** is required (**He was seen to leave**).",
        "examples": [
          "Quick, check the kitchen—can you smell garlic burning?",
          "When we got home, we found Grandpa dozing in his rattan armchair.",
          "A stranger was seen to climb over the warehouse fence. (atau: seen climbing)"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "see somebody do (complete)",
      "leftExample": "I saw Maya cross the street and walk into the post office.",
      "rightLabel": "see somebody doing (in progress)",
      "rightExample": "I saw Maya crossing the street while I waited at the red light.",
      "noteId": "In the left sentence (**cross**), the speaker sees Maya crossing from one sidewalk until she arrives across the street and enters the post office. In the right sentence (**crossing**), the speaker sees Maya while she is in the middle of the street."
    },
    "pitfall": {
      "wrong": "Nobody saw the courier to put the parcel on the shoe rack.",
      "right": "Nobody saw the courier put the parcel on the shoe rack.",
      "whyId": "In active sentences, **see, hear, watch, notice,** and **feel** never use **to** before the verb (**saw the courier put**, not *to put*)."
    },
    "gaps": [
      {
        "s": "Turn down the stove! I can smell the coconut rice ___ at the bottom of the pot.",
        "a": "burning",
        "o": [
          "burn",
          "to burn",
          "burned"
        ],
        "e": "After **smell + object**, the verb must be in the **-ing** form (**burning**)."
      },
      {
        "s": "I watched the ceramic artist ___ the vase, glaze it, and place it inside the kiln.",
        "c": "You observed every complete stage from start to finish.",
        "a": "paint",
        "o": [
          "to paint",
          "painted",
          "paints"
        ],
        "e": "Seeing a complete sequence of actions from start to finish (parallel with *glaze* and *place*) uses the base verb (**paint**)."
      },
      {
        "s": "When Ibu Wulan opened the classroom door, she found two students ___ chess at the back.",
        "a": "playing",
        "o": [
          "play",
          "to play",
          "played"
        ],
        "e": "The verb **find + object** is always followed by the **-ing** form (**playing**)."
      },
      {
        "s": "Did you hear the thunder ___ right above our roof a moment ago?",
        "c": "It was a single loud clap of thunder from start to end.",
        "a": "crack",
        "o": [
          "to crack",
          "cracked",
          "cracks"
        ],
        "e": "A single brief thunderclap heard in its entirety uses **hear + object + base verb** (**crack**)."
      },
      {
        "s": "Driving past the town square, we saw dozens of children ___ colourful kites.",
        "c": "They were already in the middle of flying kites as we drove by.",
        "a": "flying",
        "o": [
          "to fly",
          "flew",
          "flies"
        ],
        "e": "An action caught in progress briefly as we pass by uses **saw + object + -ing** (**flying**)."
      },
      {
        "s": "I didn't notice Ryan ___ the call—one minute he was online, and the next he was gone.",
        "c": "Leaving the call was a single completed action.",
        "a": "leave",
        "o": [
          "to leave",
          "left",
          "leaves"
        ],
        "e": "After **notice + object** for a brief, complete event, use the base verb without *to* (**leave**)."
      },
      {
        "s": "Sit quietly for a moment and listen to the river ___ over the stones.",
        "c": "The river flows continuously.",
        "a": "flowing",
        "o": [
          "to flow",
          "flowed",
          "flows"
        ],
        "e": "Listening to the sound of flowing water in progress uses **listen to + object + -ing** (**flowing**)."
      },
      {
        "s": "Everyone in the café saw the waiter ___ the tray and catch every single glass in mid-air!",
        "c": "People witnessed the whole dramatic incident.",
        "a": "drop",
        "o": [
          "to drop",
          "dropped",
          "drops"
        ],
        "e": "A complete event (parallel with *and catch*) uses **saw + object + base verb** (**drop**)."
      },
      {
        "s": "Standing in the garden at dusk, Liam felt a mosquito ___ on his neck.",
        "c": "He felt the instant it landed.",
        "a": "land",
        "o": [
          "to land",
          "landed",
          "lands"
        ],
        "e": "Feeling the brief moment a mosquito lands uses **felt + object + V1** (**land**)."
      },
      {
        "s": "In the CCTV footage, a man in a grey hoodie was seen ___ the side gate with a crowbar.",
        "a": "to force",
        "o": [
          "force",
          "forced",
          "forces"
        ],
        "e": "In the passive form (**was seen**), the base verb must be preceded by **to** (**was seen to force**) or use *-ing*."
      },
      {
        "s": "Can you hear somebody ___ my name from downstairs, or am I imagining things?",
        "c": "The sound is happening right now.",
        "a": "calling",
        "o": [
          "to call",
          "called",
          "calls"
        ],
        "e": "Hearing a sound happening right now uses **hear + object + -ing** (**calling**)."
      },
      {
        "s": "I saw Lily ___ the contract, hand the pen back, and shake hands with the client.",
        "c": "You witnessed the entire signing process.",
        "a": "sign",
        "o": [
          "to sign",
          "signed",
          "signs"
        ],
        "e": "Witnessing the entire action from start to finish (parallel with *hand* and *shake*) uses **sign**."
      },
      {
        "s": "Looking out of my hotel window at 6 a.m., I watched vendors ___ up their fruit stalls.",
        "c": "They were in the middle of setting up when I looked.",
        "a": "setting",
        "o": [
          "to set",
          "sets",
          "for setting"
        ],
        "e": "Seeing an activity in progress in the middle of the process uses **watched + objek + -ing** (**setting**)."
      },
      {
        "s": "After searching the whole house, Emma found her toddler ___ behind the bedroom curtains.",
        "a": "hiding",
        "o": [
          "hide",
          "to hide",
          "hid"
        ],
        "e": "**Find + object** is always followed by the **-ing** form (**found her toddler hiding**)."
      }
    ],
    "fixes": [
      {
        "w": "Did anyone see Gilang to take the spare key from the drawer?",
        "r": "Did anyone see Gilang take the spare key from the drawer?",
        "e": "In active sentences, **see + object** is followed by the base verb without *to* (**see Gilang take**)."
      },
      {
        "w": "Walking past the music room, I heard Tari practising Chopin on the piano.",
        "r": "Walking past the music room, I heard Tari practising Chopin on the piano.",
        "e": "The sentence is correct: **heard + object + -ing** because Tari was in the middle of practicing when I passed by."
      },
      {
        "w": "Wait—can you smell rubber burn somewhere near the engine?",
        "r": "Wait—can you smell rubber burning somewhere near the engine?",
        "e": "The verb **smell + object** is always followed by the **-ing** form (**burning**), not the base verb."
      },
      {
        "w": "We watched the eagle swoop down and snatch a fish from the lake.",
        "r": "We watched the eagle swoop down and snatch a fish from the lake.",
        "e": "The sentence is correct: **watched + object + V1** for a short, complete event from start to finish."
      },
      {
        "w": "When I came downstairs, I found my sister to sleep on the rug.",
        "r": "When I came downstairs, I found my sister sleeping on the rug.",
        "e": "After **find + object**, use the **-ing** form (**sleeping**), never *to sleep*."
      },
      {
        "w": "Did you feel the bridge sway slightly when that heavy lorry passed?",
        "r": "Did you feel the bridge sway slightly when that heavy lorry passed?",
        "e": "The sentence is correct: **feel + object + base verb** (**sway**)."
      },
      {
        "w": "My neighbour heard the stray cat to meow outside her window all night.",
        "r": "My neighbour heard the stray cat meowing outside her window all night.",
        "e": "**Hear** must not use *to*; for a sound repeating all night, use **meowing**."
      },
      {
        "w": "Two witnesses saw the cyclist run the red light and hit a signpost.",
        "r": "Two witnesses saw the cyclist run the red light and hit a signpost.",
        "e": "The sentence is correct: a complete sequence of actions uses the base verb (**run ... and hit**)."
      }
    ],
    "builds": [
      {
        "sit": "Ask whether anyone witnessed him leaving the office building from start to finish. (did / anyone / see / him / leave / the office building?)",
        "t": "Did anyone see him leave the office building?"
      },
      {
        "sit": "Something in the oven seems to be burning. Ask if the other person smells it. (can / you / smell / something / burn / in the oven?)",
        "t": "Can you smell something burning in the oven?"
      },
      {
        "sit": "Last night you heard the complete sound of the front gate slamming shut. (I / hear / the front gate / slam / shut / last night.)",
        "t": "I heard the front gate slam shut last night."
      },
      {
        "sit": "Children were in the middle of flying kites on the beach while you watched. (we / watch / the children / fly / kites / on the beach.)",
        "t": "We watched the children flying kites on the beach."
      },
      {
        "sit": "Emma opened her suitcase and discovered her cat asleep inside. Use \"sleeping\". (Emma / find / her cat / sleep / inside the suitcase.)",
        "t": "Emma found her cat sleeping inside the suitcase."
      },
      {
        "sit": "Something crawled all the way across your foot, and you felt it. (I / feel / something / crawl / across my foot.)",
        "t": "I felt something crawl across my foot."
      },
      {
        "sit": "Tell your friend to listen to the birds currently singing in the mango trees. (listen / to / the birds / sing / in those mango trees.)",
        "t": "Listen to the birds singing in those mango trees."
      },
      {
        "sit": "Ask if your friend noticed Sari quietly leave the room completely. Use \"slip out\". (did / you / notice / Sari / slip out / of the room?)",
        "t": "Did you notice Sari slip out of the room?"
      }
    ]
  },
  {
    "unit": 68,
    "summaryId": "The **-ing** clause (*participle clause*) combines two ideas with the **same subject** into a concise, natural sentence. This pattern is used for two simultaneous actions (**Sitting on the porch, ...**), for an action completed first (**Having finished work, ...**), or to state a reason without using the word *because* (**Feeling dizzy, ...**).",
    "points": [
      {
        "label": "A",
        "headingId": "Two simultaneous events (and after when / while)",
        "ruleId": "Use an **-ing** clause when someone does two things at the same time, or after **when / while**. Make sure the **subject of the -ing clause is exactly the same as the subject of the main clause**.",
        "examples": [
          "Lily sat on the veranda sipping a cup of warm ginger tea.",
          "Waving goodbye to her parents, Chloe walked through the boarding gate.",
          "Be extra careful when crossing the road near the market."
        ]
      },
      {
        "label": "B",
        "headingId": "Sequence of events: -ing vs Having + V3 (after completion)",
        "ruleId": "If a brief action is immediately followed by a second action, use **-ing** at the beginning of the sentence (*Opening the drawer, he took out a pen*). However, if we want to emphasize that the first action **was fully completed first** before the second action, use **Having + V3**.",
        "examples": [
          "Taking off his muddy boots, Pak Dedi stepped onto the porch.",
          "Having completed all her deliveries, Nita turned off the app and rode home.",
          "Having visited Toraja twice before, Rudi knew the mountain roads well."
        ]
      },
      {
        "label": "C",
        "headingId": "-ing clause to express a reason (= because ...)",
        "ruleId": "An **-ing** clause (or **Having + V3**) often begins a sentence to explain **why** someone is doing something. The negative form is **Not + -ing** (**Not wanting..., Not knowing...**)—and never add the word *because* in front of it!",
        "examples": [
          "Feeling exhausted after the night flight, Laras went straight to sleep.",
          "Not knowing anyone at the reception, Ryan stood near the buffet table.",
          "Not having received a reply, we called the supplier directly."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "-ing (simultaneous / current reason)",
      "leftExample": "Not wanting to disturb her roommate, Tari used headphones.",
      "rightLabel": "Having + V3 (completed first)",
      "rightExample": "Having saved for three years, Tari paid for the scooter in cash.",
      "noteId": "Use **-ing** when the reason or action happens at the same time as the main clause. Use **Having + V3** when the first action is clearly finished before the event in the main clause takes place."
    },
    "pitfall": {
      "wrong": "Because not having an umbrella, Liam waited under the pedestrian bridge.",
      "right": "Not having an umbrella, Liam waited under the pedestrian bridge.",
      "whyId": "The clause **Not having an umbrella** already means *Because he didn't have an umbrella*. Adding *Because* in front of an **-ing** form creates a double and incorrect sentence structure."
    },
    "gaps": [
      {
        "s": "___ a slight fever, Maya asked permission to work from home.",
        "a": "Feeling",
        "o": [
          "Feel",
          "Felt",
          "Because feeling"
        ],
        "e": "The **-ing** clause (**Feeling a slight fever**) explains the reason Maya worked from home (= *Because she felt...*)."
      },
      {
        "s": "___ all the exam papers, the lecturer locked her cabinet and went to lunch.",
        "c": "She finished grading every paper first, and only then went to lunch.",
        "a": "Having graded",
        "o": [
          "Graded",
          "Have graded",
          "To have graded"
        ],
        "e": "To emphasize that grading the exams was completed first, use **Having + V3** (**Having graded**)."
      },
      {
        "s": "___ which platform the Yogyakarta train departed from, we asked a station officer.",
        "a": "Not knowing",
        "o": [
          "Don't knowing",
          "Not know",
          "Because not knowing"
        ],
        "e": "The negative form of an *-ing* clause always starts with **Not + -ing** (**Not knowing**)."
      },
      {
        "s": "Ardi twisted his ankle while ___ basketball with his colleagues.",
        "a": "playing",
        "o": [
          "played",
          "play",
          "to play"
        ],
        "e": "After **while** with the same subject (*Ardi*), use the **-ing** form (**while playing**)."
      },
      {
        "s": "___ the envelope carefully, Ibu Ratna pulled out the handwritten invitation.",
        "a": "Opening",
        "o": [
          "Opened",
          "Open",
          "To opening"
        ],
        "e": "A brief action immediately followed by the next action uses an **-ing** clause (**Opening**)."
      },
      {
        "s": "___ in Pontianak all her life, Maya is completely used to hot equatorial afternoons.",
        "c": "Her years of living there started long before now.",
        "a": "Having lived",
        "o": [
          "Lived",
          "Have lived",
          "Because living"
        ],
        "e": "**Having lived** explains a long-standing background experience as the reason for the current condition."
      },
      {
        "s": "My grandfather fell asleep in the living room ___ the evening news.",
        "a": "watching",
        "o": [
          "watched",
          "watch",
          "to watch"
        ],
        "e": "He fell asleep while watching the news: use the **-ing** clause (**watching**)."
      },
      {
        "s": "___ enough cash in his wallet, Riko paid at the stall using QRIS.",
        "a": "Not having",
        "o": [
          "Didn't having",
          "Not have",
          "No having"
        ],
        "e": "A negative reason (= *Because he didn't have...*) is shortened to **Not having**."
      },
      {
        "s": "Please mind your head when ___ the low wooden doorway.",
        "a": "entering",
        "o": [
          "enter",
          "entered",
          "to entering"
        ],
        "e": "After **when** for a general warning, use the **-ing** form (**when entering**)."
      },
      {
        "s": "___ her keys twice before, Chloe attached a bright yellow keychain to them.",
        "c": "Losing her keys happened on two earlier occasions.",
        "a": "Having lost",
        "o": [
          "Lost",
          "Losing tomorrow",
          "Have lost"
        ],
        "e": "Since losing the keys happened twice before, use **Having + V3** (**Having lost**)."
      },
      {
        "s": "___ brightly at the audience, the young violinist took a bow.",
        "a": "Smiling",
        "o": [
          "Smiled",
          "Smile",
          "Be smiling"
        ],
        "e": "Smiling and bowing are done simultaneously by the same subject (**the young violinist**): **Smiling**."
      },
      {
        "s": "___ a vegetarian, Gilang ordered vegetable curry and crispy tempeh.",
        "a": "Being",
        "o": [
          "Been",
          "Be",
          "Because being"
        ],
        "e": "**Being a vegetarian** means *Because he is a vegetarian*."
      },
      {
        "s": "___ backed up his files the night before, Ryan didn't panic when his laptop crashed.",
        "a": "Having",
        "o": [
          "Being",
          "Had",
          "Have"
        ],
        "e": "In front of *backed up* (V3) for an action completed the previous night, use **Having**."
      },
      {
        "s": "___ to wake the neighbours, we carried the suitcases quietly to the car at 4 a.m.",
        "a": "Not wanting",
        "o": [
          "Don't wanting",
          "Not want",
          "Without want"
        ],
        "e": "A negative reason (= *Because we didn't want to wake...*) uses **Not wanting**."
      }
    ],
    "fixes": [
      {
        "w": "Because feeling dizzy in the sun, Lily sat down on a park bench.",
        "r": "Feeling dizzy in the sun, Lily sat down on a park bench.",
        "e": "Remove **Because**: the clause **Feeling dizzy...** on its own already means *Because she felt dizzy...*."
      },
      {
        "w": "Having finished their group assignment, the students went out for iced coffee.",
        "r": "Having finished their group assignment, the students went out for iced coffee.",
        "e": "The sentence is correct: **Having + V3** emphasizes that the task was finished before they left."
      },
      {
        "w": "Don't knowing the local dialect, I asked the driver to speak Bahasa Indonesia.",
        "r": "Not knowing the local dialect, I asked the driver to speak Bahasa Indonesia.",
        "e": "A negative *-ing* clause is formed with **Not + -ing** (**Not knowing**), not *Don't knowing*."
      },
      {
        "w": "Lucas burned his fingers taking the hot tray out of the oven.",
        "r": "Lucas burned his fingers taking the hot tray out of the oven.",
        "e": "The sentence is correct: her finger got burned while taking the baking pan out (**taking**)."
      },
      {
        "w": "Walking home from the station, a stray dog barked at Daniel.",
        "r": "Walking home from the station, Daniel was barked at by a stray dog.",
        "e": "In the opening sentence, it sounds as if the dog walked home from the station! The subject of the main clause must be **Daniel**."
      },
      {
        "w": "Not having heard the announcement, several passengers waited at the wrong gate.",
        "r": "Not having heard the announcement, several passengers waited at the wrong gate.",
        "e": "The sentence is correct: **Not having + V3** states the reason for something that didn't happen previously."
      },
      {
        "w": "Have read the contract twice, Emma signed at the bottom of the page.",
        "r": "Having read the contract twice, Emma signed at the bottom of the page.",
        "e": "A perfect participle clause must start with **Having + V3** (**Having read**), not *Have read*."
      },
      {
        "w": "Always check both mirrors before changing lanes—and be careful overtaking large trucks.",
        "r": "Always check both mirrors before changing lanes—and be careful overtaking large trucks.",
        "e": "The sentence is correct: **be careful + -ing** (**overtaking**)."
      }
    ],
    "builds": [
      {
        "sit": "Pak Dedi felt exhausted, so he went to bed early. Start with an -ing clause. (feel / exhausted, / Pak Dedi / go / to bed / early.)",
        "t": "Feeling exhausted, Pak Dedi went to bed early."
      },
      {
        "sit": "You and your friend didn't know the way, so you asked a local shopkeeper. Start with \"Not\". (not / know / the way, / we / ask / a local shopkeeper.)",
        "t": "Not knowing the way, we asked a local shopkeeper."
      },
      {
        "sit": "Maya finished her report first, and then she shut down her laptop. Start with \"Having\". (have / finish / her report, / Maya / shut down / her laptop.)",
        "t": "Having finished her report, Maya shut down her laptop."
      },
      {
        "sit": "Daniel hurt his knee while he was playing futsal last night. Use an -ing clause without \"while\". (Daniel / hurt / his knee / play / futsal / last night.)",
        "t": "Daniel hurt his knee playing futsal last night."
      },
      {
        "sit": "Warn commuters to be careful when they get off the train. Use \"getting off\". (be / careful / get off / the commuter train.)",
        "t": "Be careful getting off the commuter train."
      },
      {
        "sit": "Ibu Ratna smiled warmly as she welcomed all the guests. Start with \"Smiling\". (smile / warmly, / Ibu Ratna / welcome / all the guests.)",
        "t": "Smiling warmly, Ibu Ratna welcomed all the guests."
      },
      {
        "sit": "Ryan didn't have an umbrella, so he waited at the station. Start with \"Not\". (not / have / an umbrella, / Ryan / wait / at the station.)",
        "t": "Not having an umbrella, Ryan waited at the station."
      },
      {
        "sit": "Because Sari lived in Tokyo previously, she speaks fluent Japanese. Start with \"Having\". (have / live / in Tokyo, / Sari / speak / fluent Japanese.)",
        "t": "Having lived in Tokyo, Sari speaks fluent Japanese."
      }
    ]
  }
];
