import type { GiuUnitContent } from '../types';

export const GIU_DATA_129_145: GiuUnitContent[] = [
  {
    "unit": 129,
    "summaryId": "Many English nouns form fixed pairings with specific prepositions like for, of, in, to, with, or between. Use these standard pairings when explaining reasons, causes, changes in quantity, or relationships between things, as direct translations from Indonesian are often incorrect.",
    "points": [
      {
        "label": "A",
        "headingId": "Noun + for (demand, need, reason)",
        "ruleId": "Use **for** after **a demand**, **a need**, and **a reason** to mention what is needed or explained, and after **a cheque / a refund / a bill** for sums of money.",
        "examples": [
          "Nobody gave us a clear reason for the sudden gate change.",
          "There is a strong demand for skilled data analysts in Jakarta.",
          "The airline sent me a voucher for five hundred thousand rupiah."
        ]
      },
      {
        "label": "B",
        "headingId": "Noun + of (cause, advantage, photo/map)",
        "ruleId": "Use **of** after **a cause**, **an advantage / a disadvantage**, and visual nouns like **a photo / a picture / a map / a plan of ...** (specifically followed by an *-ing* activity, we can also use **an advantage in/to doing something**).",
        "examples": [
          "Engineers are still investigating the exact cause of the power outage.",
          "One big advantage of living near the commuter line is saving travel time.",
          "Daniel framed an old photograph of his grandparents' shop in Malang."
        ]
      },
      {
        "label": "C",
        "headingId": "Noun + in (increase, decrease, rise, fall)",
        "ruleId": "Use **in** after **an increase**, **a decrease**, **a rise**, or **a fall / a drop** to state the object or area experiencing the rise or fall.",
        "examples": [
          "Long weekends usually bring a sharp rise in hotel bookings.",
          "Doctors welcomed the steady fall in dengue cases this month."
        ]
      },
      {
        "label": "D",
        "headingId": "Noun + to, with, and between",
        "ruleId": "Use **to** for targets or responses (**damage to**, **an invitation to**, **a solution / an answer / a key to**, **a reaction to**, **an attitude to/towards**). Use **with** for a relationship with one party (**relationship / contact / connection with**), but **between** between two parties or things (**difference / connection between A and B**).",
        "examples": [
          "Floodwater caused severe damage to the ground-floor bakery.",
          "Do you still have regular contact with your former internship mentor?",
          "There is a clear difference between constructive feedback and personal criticism."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "cause of",
      "leftExample": "Overheated cables were the cause of the small warehouse fire.",
      "rightLabel": "reason for",
      "rightExample": "Did the courier give any reason for delivering the parcel so late?",
      "noteId": "Cause of refers to the direct trigger of an event, while reason for explains the motive or background for why something happens."
    },
    "pitfall": {
      "wrong": "We still haven't found a lasting solution of the drainage problem.",
      "right": "We still haven't found a lasting solution to the drainage problem.",
      "whyId": "The nouns solution, answer, reply, and key pair with the preposition to, not of."
    },
    "gaps": [
      {
        "s": "Did Karina mention her reason ___ declining the job offer?",
        "a": "for",
        "o": [
          "of",
          "to",
          "with"
        ],
        "e": "The noun reason is always followed by for (reason for something / doing something)."
      },
      {
        "s": "Police have not yet announced the cause ___ yesterday's motorway pile-up.",
        "a": "of",
        "o": [
          "for",
          "to",
          "in"
        ],
        "e": "To mention the trigger of an event, use the cause of."
      },
      {
        "s": "Strong coastal winds caused minor damage ___ several fishing boats.",
        "a": "to",
        "o": [
          "of",
          "on",
          "for"
        ],
        "e": "Damage to an object is expressed with damage to, not damage of."
      },
      {
        "s": "There has been a noticeable increase ___ electric bus passengers this year.",
        "a": "in",
        "o": [
          "to",
          "for",
          "with"
        ],
        "e": "An increase in a group or price uses an increase in."
      },
      {
        "s": "Have you received an invitation ___ Bayu and Citra's wedding reception?",
        "a": "to",
        "o": [
          "for",
          "of",
          "at"
        ],
        "e": "An invitation to an event uses an invitation to."
      },
      {
        "s": "Building wider pavements is only part of the solution ___ urban congestion.",
        "a": "to",
        "o": [
          "of",
          "with",
          "in"
        ],
        "e": "The standard pairing for solving a problem is a solution to a problem."
      },
      {
        "s": "Our café maintains a very good relationship ___ local coffee farmers in Aceh.",
        "a": "with",
        "o": [
          "between",
          "to",
          "of"
        ],
        "e": "A relationship with one party uses a relationship with."
      },
      {
        "s": "Can you taste any difference ___ these two brands of mineral water?",
        "a": "between",
        "o": [
          "with",
          "from",
          "of"
        ],
        "e": "A difference between two things uses a difference between."
      },
      {
        "s": "During the dry season, there is an urgent need ___ clean drinking water in those villages.",
        "a": "for",
        "o": [
          "of",
          "to",
          "in"
        ],
        "e": "A need for something is expressed with a need for."
      },
      {
        "s": "Let me download a detailed map ___ the old town before our walking tour.",
        "a": "of",
        "o": [
          "for",
          "to",
          "in"
        ],
        "e": "A map, photo, or picture of a place uses a map/photo/picture of."
      },
      {
        "s": "What was the audience's reaction ___ the director's surprise ending?",
        "a": "to",
        "o": [
          "of",
          "for",
          "with"
        ],
        "e": "A reaction to something always uses a reaction to."
      },
      {
        "s": "Better insulation led to a sharp drop ___ our monthly electricity usage.",
        "a": "in",
        "o": [
          "to",
          "with",
          "for"
        ],
        "e": "A drop in usage level is expressed with a drop / a fall / a decrease in."
      },
      {
        "s": "Scientists discovered a strong connection ___ air pollution and respiratory illness.",
        "a": "between",
        "o": [
          "with",
          "to",
          "for"
        ],
        "e": "A connection between two things mentioned together uses a connection between A and B."
      },
      {
        "s": "I've lost contact ___ most of the people from my old swimming club.",
        "a": "with",
        "o": [
          "to",
          "between",
          "of"
        ],
        "e": "Staying in or losing contact with someone uses contact with somebody."
      }
    ],
    "fixes": [
      {
        "w": "What was the main reason of the train cancellation?",
        "r": "What was the main reason for the train cancellation?",
        "e": "Use reason for, not reason of."
      },
      {
        "w": "Hailstones caused serious damage to the greenhouse roof.",
        "r": "Hailstones caused serious damage to the greenhouse roof.",
        "e": "The sentence is correct because damage is followed by the preposition to."
      },
      {
        "w": "Nobody knew the correct answer of the final quiz question.",
        "r": "Nobody knew the correct answer to the final quiz question.",
        "e": "The noun pairing for answer is answer to a question."
      },
      {
        "w": "There has been a slight decrease in sugar prices since March.",
        "r": "There has been a slight decrease in sugar prices since March.",
        "e": "The sentence is correct: a decrease in is followed by the thing that decreases."
      },
      {
        "w": "Oliver has a friendly relationship between all his colleagues.",
        "r": "Oliver has a friendly relationship with all his colleagues.",
        "e": "A person's relationship with another party uses relationship with, not between."
      },
      {
        "w": "One disadvantage of working night shifts is irregular sleep.",
        "r": "One disadvantage of working night shifts is irregular sleep.",
        "e": "The sentence is correct with the pattern a disadvantage of."
      },
      {
        "w": "Did you get a reply of the email you sent last Tuesday?",
        "r": "Did you get a reply to the email you sent last Tuesday?",
        "e": "A reply to a letter or message uses a reply to."
      },
      {
        "w": "Is there any difference between a crocodile and an alligator?",
        "r": "Is there any difference between a crocodile and an alligator?",
        "e": "The sentence is correct: difference between two things."
      }
    ],
    "builds": [
      {
        "sit": "Ask what made the alarm ring last night. (what / be / the cause / the alarm)",
        "t": "What was the cause of the alarm?"
      },
      {
        "sit": "Many companies want bilingual translators right now. (there / be / a high demand / bilingual translators)",
        "t": "There is a high demand for bilingual translators."
      },
      {
        "sit": "The fallen tree harmed our front fence. (the fallen tree / cause / damage / our fence)",
        "t": "The fallen tree caused damage to our fence."
      },
      {
        "sit": "Ticket sales went up suddenly in December. (there / be / a sudden rise / ticket sales)",
        "t": "There was a sudden rise in ticket sales."
      },
      {
        "sit": "We need to solve this waste problem soon. (we / need / a solution / this waste problem)",
        "t": "We need a solution to this waste problem."
      },
      {
        "sit": "Sari gets along well with her team members. (Sari / have / a good relationship / her team)",
        "t": "Sari has a good relationship with her team."
      },
      {
        "sit": "Ask if your friend was invited to the exhibition. (did / you / get / an invitation / the exhibition)",
        "t": "Did you get an invitation to the exhibition?"
      },
      {
        "sit": "Say that the two robbery cases are linked. (there / be / a connection / the two cases)",
        "t": "There is a connection between the two cases.",
        "v": [
          "There's a connection between the two cases."
        ]
      }
    ]
  },
  {
    "unit": 130,
    "summaryId": "Many adjectives describing attitude, satisfaction, or emotion are followed by specific prepositions like of, to, about, with, or by/at. The choice of preposition is often determined by whether we are judging an action, behaving toward someone, or reacting to an event.",
    "points": [
      {
        "label": "A",
        "headingId": "nice / kind / polite OF somebody vs TO somebody",
        "ruleId": "Use **adjective + of somebody (to do something)** when commenting on someone's action (**It was kind of you to help**). Use **(be) adjective + to somebody** to describe how someone treats others (**Please be polite to our guests**).",
        "examples": [
          "It was very generous of Pak Dedi to pay for everyone's lunch.",
          "The nurses on the third floor were extraordinarily kind to my grandmother.",
          "It was careless of me to leave the car window slightly open."
        ]
      },
      {
        "label": "B",
        "headingId": "Emotions & satisfaction: about and with",
        "ruleId": "Use **angry / annoyed / upset about something** for situations, but **with somebody (for doing something)** for people. Use **excited / worried / nervous about** for things on your mind, and **pleased / satisfied / delighted / disappointed with** for results or items received.",
        "examples": [
          "Commuters were annoyed about the twenty-minute signal delay.",
          "Emma was upset with her brother for borrowing her helmet without asking.",
          "Are you happy with the colour of the new curtains?"
        ]
      },
      {
        "label": "C",
        "headingId": "Surprise, admiration & boredom: by/at, with/by, fed up with, tired of",
        "ruleId": "Use **surprised / shocked / amazed at** or **by** for surprise, and **impressed with** or **by** for admiration. For boredom or fed-up feelings, use **bored / fed up with** or **tired of**.",
        "examples": [
          "Everyone was amazed by how calmly the pilot handled the turbulence.",
          "Residents are fed up with motorcycles using the pedestrian bridge.",
          "I'm tired of eating instant noodles whenever I work overtime."
        ]
      },
      {
        "label": "D",
        "headingId": "sorry about vs sorry for",
        "ruleId": "Use **sorry about** for unpleasant situations, and **sorry for / about doing something** to apologize for an action. Conversely, **feel / be sorry for somebody** means to feel pity for someone.",
        "examples": [
          "I'm really sorry about the noise from our renovation yesterday.",
          "Reno said he was sorry for forgetting our study session.",
          "I feel sorry for delivery riders stuck in this afternoon downpour."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "kind of somebody",
      "leftExample": "It was really kind of you to drive us to the station.",
      "rightLabel": "kind to somebody",
      "rightExample": "Mrs Tan has always been very kind to the new interns.",
      "noteId": "Kind of somebody evaluates the kindness of an action, while kind to somebody shows a kind attitude toward the recipient."
    },
    "pitfall": {
      "wrong": "Why is Gilang still angry to his project partner?",
      "right": "Why is Gilang still angry with his project partner?",
      "whyId": "The expression \"angry at someone\" is not translated with to in English, but rather angry / annoyed / furious with somebody."
    },
    "gaps": [
      {
        "s": "It was very thoughtful ___ Lily to bring ginger tea when I had a sore throat.",
        "a": "of",
        "o": [
          "to",
          "with",
          "for"
        ],
        "e": "The pattern It was + adjective + of somebody to do something evaluates the kindness of Lily's action."
      },
      {
        "s": "Front-desk officers must stay polite ___ visitors even during busy hours.",
        "a": "to",
        "o": [
          "of",
          "with",
          "at"
        ],
        "e": "Being polite to others uses polite to somebody."
      },
      {
        "s": "Mother was annoyed ___ me for leaving muddy shoes on the porch.",
        "a": "with",
        "o": [
          "to",
          "about",
          "of"
        ],
        "e": "Annoyed or angry at someone uses annoyed / angry with somebody."
      },
      {
        "s": "Even experienced speakers sometimes feel nervous ___ going on stage.",
        "a": "about",
        "o": [
          "with",
          "to",
          "from"
        ],
        "e": "Nervous about a situation uses nervous about."
      },
      {
        "s": "Honestly, we were quite disappointed ___ the sound quality at the stadium.",
        "a": "with",
        "o": [
          "of",
          "to",
          "for"
        ],
        "e": "Disappointed with the quality of something experienced uses disappointed with."
      },
      {
        "s": "Shoppers were shocked ___ how much vegetable prices had jumped overnight.",
        "a": "by",
        "o": [
          "with",
          "of",
          "for"
        ],
        "e": "Shocked by a fact or event uses shocked by (or at)."
      },
      {
        "s": "I'm completely fed up ___ waiting in a queue every Monday morning.",
        "a": "with",
        "o": [
          "of",
          "about",
          "from"
        ],
        "e": "The expression for being fed up has a fixed pairing: fed up with."
      },
      {
        "c": "He has heard the exact same excuse five times this month.",
        "s": "Our supervisor is tired ___ hearing the same excuse for late reports.",
        "a": "of",
        "o": [
          "with",
          "from",
          "to"
        ],
        "e": "Bored or sick of something uses tired of doing something."
      },
      {
        "s": "The judges were deeply impressed ___ the choir's vocal harmony.",
        "a": "with",
        "o": [
          "of",
          "at",
          "for"
        ],
        "e": "Amazed or impressed uses impressed with (atau by)."
      },
      {
        "s": "Are you satisfied ___ your internet speed after upgrading the router?",
        "a": "with",
        "o": [
          "about",
          "of",
          "to"
        ],
        "e": "Satisfied with service or results uses satisfied with."
      },
      {
        "c": "Poor Noah caught the flu right before his holiday to Lombok.",
        "s": "We all felt really sorry ___ Noah when he had to cancel his trip.",
        "a": "for",
        "o": [
          "about",
          "with",
          "to"
        ],
        "e": "Feeling pity for someone is expressed with feel sorry for somebody."
      },
      {
        "s": "There's no point getting upset ___ things you cannot control.",
        "a": "about",
        "o": [
          "with",
          "to",
          "of"
        ],
        "e": "Sad or upset about thinking of something uses upset about something."
      },
      {
        "s": "It was silly ___ us not to book return train tickets before the holiday rush.",
        "a": "of",
        "o": [
          "to",
          "for",
          "with"
        ],
        "e": "Judging one's own unwise action uses It was silly of us to ..."
      },
      {
        "s": "Why was that driver so rude ___ the parking attendant?",
        "a": "to",
        "o": [
          "of",
          "with",
          "about"
        ],
        "e": "Being rude to someone uses rude to somebody."
      }
    ],
    "fixes": [
      {
        "w": "It was very kind to you to lend me your power bank.",
        "r": "It was very kind of you to lend me your power bank.",
        "e": "To praise someone's action, use It was kind of you, not to you."
      },
      {
        "w": "The children are super excited about sleeping in a tent tonight.",
        "r": "The children are super excited about sleeping in a tent tonight.",
        "e": "The sentence is already correct: excited about is followed by a situation or activity."
      },
      {
        "w": "Please don't be angry to me — the traffic was completely stuck.",
        "r": "Please don't be angry with me — the traffic was completely stuck.",
        "e": "Angry at someone uses angry with somebody."
      },
      {
        "w": "Were you pleased with the feedback from your thesis advisor?",
        "r": "Were you pleased with the feedback from your thesis advisor?",
        "e": "The sentence is correct with the pairing pleased with."
      },
      {
        "w": "I'm fed up of deleting junk emails every morning.",
        "r": "I'm fed up with deleting junk emails every morning.",
        "e": "The correct pairing is fed up with (while of is used after tired: tired of)."
      },
      {
        "w": "Everyone was surprised by the captain's sudden retirement.",
        "r": "Everyone was surprised by the captain's sudden retirement.",
        "e": "The sentence is already correct: surprised by expresses surprise at something."
      },
      {
        "w": "Our neighbours have always been friendly of our family.",
        "r": "Our neighbours have always been friendly to our family.",
        "e": "Friendly attitude toward others uses friendly to somebody."
      },
      {
        "w": "I feel sorry for anyone commuting two hours each way.",
        "r": "I feel sorry for anyone commuting two hours each way.",
        "e": "The sentence is already correct because feel sorry for means to feel pity."
      }
    ],
    "builds": [
      {
        "sit": "Thank someone for helping you move boxes. (it / be / kind / you / to help me)",
        "t": "It was kind of you to help me."
      },
      {
        "sit": "Remind a child to treat older relatives respectfully. (always / be / polite / your elders)",
        "t": "Always be polite to your elders."
      },
      {
        "sit": "Say that Maya is anxious about tomorrow's dental check-up. (Maya / be / nervous / her dental check-up)",
        "t": "Maya is nervous about her dental check-up."
      },
      {
        "sit": "Ask if your client likes the final logo design. (are / you / happy / the final design)",
        "t": "Are you happy with the final design?"
      },
      {
        "sit": "Say you have had enough of this constant traffic noise. (I / be / fed up / this traffic noise)",
        "t": "I'm fed up with this traffic noise.",
        "v": [
          "I am fed up with this traffic noise."
        ]
      },
      {
        "sit": "Say that the coach admired the rookie's speed. (the coach / be / impressed / her speed)",
        "t": "The coach was impressed with her speed.",
        "v": [
          "The coach was impressed by her speed."
        ]
      },
      {
        "sit": "Apologise for replying late. (I / be / sorry / replying so late)",
        "t": "I'm sorry for replying so late.",
        "v": [
          "I am sorry for replying so late.",
          "I'm sorry about replying so late."
        ]
      },
      {
        "sit": "Say that Maya was mad at Edo yesterday. (Maya / be / angry / Edo / yesterday)",
        "t": "Maya was angry with Edo yesterday."
      }
    ]
  },
  {
    "unit": 131,
    "summaryId": "This unit covers essential adjective + preposition pairs, ranging from the **of** group (**afraid of**, **aware of**, **capable of**) to **at**, **to**, **from**, **in**, **on**, and **for**. Pay attention to adjectives that are often influenced by Indonesian, such as **married to**, **good at**, and **responsible for**.",
    "points": [
      {
        "label": "A",
        "headingId": "Adjectives + **of** (fear, pride, suspicion)",
        "ruleId": "Use **of** after **afraid / frightened / scared / terrified**, **proud / ashamed**, **fond**, and **jealous / envious / suspicious / critical**.",
        "examples": [
          "My youngest niece is still afraid of big barking dogs.",
          "Her parents are immensely proud of her scholarship to Kyoto.",
          "You shouldn't be jealous of other people's social media highlights."
        ]
      },
      {
        "label": "B",
        "headingId": "Adjectives + **of** (aware, capable, full/short, typical)",
        "ruleId": "Use **of** after **aware / conscious**, **capable / incapable**, **full / short**, and **typical**. For certainty, use **certain / sure of** or **about**.",
        "examples": [
          "Drivers must stay aware of cyclists sharing the left lane.",
          "Our pantry is running short of cooking oil and garlic.",
          "Double-checking every invoice is typical of Ibu Ratna."
        ]
      },
      {
        "label": "C",
        "headingId": "Skill & relationships: **good at**, **married to**, **similar to**, **different from**",
        "ruleId": "For skill levels, use **good / bad / brilliant / hopeless at ...**. For marriage and similarity, use **married / engaged to** (not *with*), **similar to**, and **different from** (or **to**).",
        "examples": [
          "Yoga is surprisingly good at calming crying toddlers.",
          "Hannah is engaged to a marine biologist from Ambon.",
          "Spoken Indonesian in Jakarta is quite different from formal textbook style."
        ]
      },
      {
        "label": "D",
        "headingId": "**interested in**, **keen on**, **dependent on** vs **independent of**, **famous/responsible for**",
        "ruleId": "Use **interested in**, **keen on**, **crowded with**, and **famous / responsible for**. Memorize this important contrast: **dependent on**, but **independent of**.",
        "examples": [
          "Are you keen on joining our sunrise hike up Mount Prau?",
          "Palembang is famous for its savoury pempek and Ampera Bridge.",
          "Many freelance designers want to be independent of a single client."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "dependent on",
      "leftExample": "Small cacao growers are dependent on predictable rainfall.",
      "rightLabel": "independent of",
      "rightExample": "The audit committee must remain independent of company management.",
      "noteId": "Although they have opposite meanings, **dependent** is always followed by **on**, while **independent** is followed by **of**."
    },
    "pitfall": {
      "wrong": "My older sister has been married with a pilot since 2021.",
      "right": "My older sister has been married to a pilot since 2021.",
      "whyId": "In Indonesian, we say \"menikah dengan\", but English uses **married / engaged to somebody**."
    },
    "gaps": [
      {
        "s": "Don't be afraid ___ asking questions when the instructions are unclear.",
        "a": "of",
        "o": [
          "to",
          "with",
          "for"
        ],
        "e": "When **afraid** is followed by an -ing form, use the preposition **of** (**afraid of doing something**)."
      },
      {
        "s": "Was everyone aware ___ the schedule change before this morning?",
        "a": "of",
        "o": [
          "about",
          "with",
          "to"
        ],
        "e": "Being aware or knowing about something is expressed with **aware of**."
      },
      {
        "s": "Arman is hopeless ___ remembering street names without a map app.",
        "a": "at",
        "o": [
          "in",
          "on",
          "with"
        ],
        "e": "Skill or lack of skill uses **good / bad / brilliant / hopeless at**."
      },
      {
        "s": "Did you know that Mita is married ___ my cousin's best friend?",
        "a": "to",
        "o": [
          "with",
          "by",
          "of"
        ],
        "e": "Getting married to someone always uses **married to somebody**."
      },
      {
        "s": "Your new canvas backpack looks very similar ___ mine.",
        "a": "to",
        "o": [
          "with",
          "as",
          "from"
        ],
        "e": "Similar to something uses **similar to**, not **similar with**."
      },
      {
        "s": "Working in a startup feels completely different ___ working at a state bank.",
        "a": "from",
        "o": [
          "with",
          "of",
          "at"
        ],
        "e": "Different from something uses **different from**."
      },
      {
        "s": "How many students are interested ___ taking the Saturday pottery workshop?",
        "a": "in",
        "o": [
          "on",
          "at",
          "for"
        ],
        "e": "Interested in something always uses **interested in**."
      },
      {
        "s": "My father isn't very keen ___ loud shopping malls, so he prefers quiet parks.",
        "a": "on",
        "o": [
          "in",
          "at",
          "with"
        ],
        "e": "Being keen or enthusiastic about something uses **keen on**."
      },
      {
        "s": "Before the holidays, Tanah Abang Market gets crowded ___ bargain hunters.",
        "a": "with",
        "o": [
          "by",
          "of",
          "from"
        ],
        "e": "Crowded with people or things uses **crowded with**."
      },
      {
        "s": "Yogyakarta is famous ___ its warm hospitality and rich cultural heritage.",
        "a": "for",
        "o": [
          "of",
          "with",
          "by"
        ],
        "e": "Famous for a particular feature uses **famous for**."
      },
      {
        "s": "Which technician is responsible ___ maintaining the backup servers?",
        "a": "for",
        "o": [
          "of",
          "to",
          "with"
        ],
        "e": "Responsible for something uses **responsible for**."
      },
      {
        "s": "We're a bit short ___ time, so let's move straight to the main agenda.",
        "a": "of",
        "o": [
          "in",
          "with",
          "from"
        ],
        "e": "Running low on time or money uses **short of**."
      },
      {
        "s": "I'm sure this team is capable ___ delivering the prototype on Friday.",
        "a": "of",
        "o": [
          "to",
          "for",
          "in"
        ],
        "e": "Being able to do something is expressed with **capable of doing something**."
      },
      {
        "s": "Remote villages on that island are still dependent ___ diesel generators.",
        "a": "on",
        "o": [
          "of",
          "from",
          "with"
        ],
        "e": "Depending on something uses **dependent on**."
      }
    ],
    "fixes": [
      {
        "w": "Tari is really good in negotiating prices with suppliers.",
        "r": "Tari is really good at negotiating prices with suppliers.",
        "e": "Skill in doing something uses **good at**, not **good in**."
      },
      {
        "w": "This jar is full of roasted cashews from Sulawesi.",
        "r": "This jar is full of roasted cashews from Sulawesi.",
        "e": "The sentence is already correct with the standard pair **full of**."
      },
      {
        "w": "His pronunciation is quite similar with a native speaker's.",
        "r": "His pronunciation is quite similar to a native speaker's.",
        "e": "Use **similar to**, not **similar with**."
      },
      {
        "w": "Who was responsible for ordering the catering boxes?",
        "r": "Who was responsible for ordering the catering boxes?",
        "e": "The sentence is already correct: **responsible for** is followed by a noun or an -ing form."
      },
      {
        "w": "Are you aware about the penalty for late tax filing?",
        "r": "Are you aware of the penalty for late tax filing?",
        "e": "The adjective **aware** is always followed by **of**, not **about**."
      },
      {
        "w": "Once Leo started earning a salary, he became independent of his parents.",
        "r": "Once Leo started earning a salary, he became independent of his parents.",
        "e": "The sentence is already correct: **independent** is followed by the preposition **of**."
      },
      {
        "w": "On Sunday mornings, the boulevard is crowded by joggers and cyclists.",
        "r": "On Sunday mornings, the boulevard is crowded with joggers and cyclists.",
        "e": "Use **crowded with**, not **crowded by**."
      },
      {
        "w": "You should be proud of finishing your first half-marathon.",
        "r": "You should be proud of finishing your first half-marathon.",
        "e": "The sentence is already correct with the pattern **proud of**."
      }
    ],
    "builds": [
      {
        "sit": "Say that Fira excels at mental maths. (Fira / be / brilliant / mental maths)",
        "t": "Fira is brilliant at mental maths."
      },
      {
        "sit": "Say that Danu wedded a dentist last June. (Danu / get / married / a dentist / last June)",
        "t": "Danu got married to a dentist last June."
      },
      {
        "sit": "Ask if someone wants to learn batik painting. (are / you / interested / learning batik painting)",
        "t": "Are you interested in learning batik painting?"
      },
      {
        "sit": "Say that Pekalongan is well known for batik. (Pekalongan / be / famous / its batik)",
        "t": "Pekalongan is famous for its batik."
      },
      {
        "sit": "Say that we lack chairs for twenty guests. (we / be / short / chairs / right now)",
        "t": "We are short of chairs right now.",
        "v": [
          "We're short of chairs right now."
        ]
      },
      {
        "sit": "Say that Liam handles customer complaints. (Liam / be / responsible / customer complaints)",
        "t": "Liam is responsible for customer complaints."
      },
      {
        "sit": "Say your tablet looks almost like hers. (my tablet / be / very similar / hers)",
        "t": "My tablet is very similar to hers."
      },
      {
        "sit": "Say that Emma is not fond of horror movies. (Emma / be / not keen / horror movies)",
        "t": "Emma isn't keen on horror movies.",
        "v": [
          "Emma is not keen on horror movies."
        ]
      }
    ]
  },
  {
    "unit": 132,
    "summaryId": "Communication and directional verbs have strict preposition rules: talk, listen, apologise, and explain use to, while look, laugh, and point use at. Conversely, verbs like call, answer, ask, and thank are followed directly by a person object without to.",
    "points": [
      {
        "label": "A",
        "headingId": "Verbs + to (talk, listen, apologise, explain)",
        "ruleId": "Use **to** after **talk / speak**, **listen**, **apologise**, and **write** to name the recipient of communication. Specifically for **explain** and **describe**, you must use **explain / describe (something) to somebody**.",
        "examples": [
          "I love listening to rain hitting the tin roof at night.",
          "Have you apologised to Pak Anwar for misplacing his folder?",
          "Can you explain this error message to me in simple terms?"
        ]
      },
      {
        "label": "B",
        "headingId": "Verbs WITHOUT the preposition to (call, answer, ask, thank)",
        "ruleId": "Do not add **to** after **phone / call / email / text**, **answer**, **ask**, and **thank**. Place the person object directly (**call your mother**, **thank the host**).",
        "examples": [
          "I'll call the clinic tomorrow morning to confirm your slot.",
          "Nobody answered the intercom when the courier rang.",
          "We thanked our homestay host for the warm welcome."
        ]
      },
      {
        "label": "C",
        "headingId": "Verbs + at (look, stare, laugh, point, aim)",
        "ruleId": "Use **at** for the direction of a gaze or target after **look / stare / glance**, **have / take a look**, **laugh**, and **point / aim / shoot**.",
        "examples": [
          "She glanced at her watch and realised the train was leaving.",
          "Everyone laughed at Ardi's funny impression of a news anchor.",
          "Never aim a laser pointer at an aircraft or a driver."
        ]
      },
      {
        "label": "D",
        "headingId": "shout at vs shout to; throw at vs throw to",
        "ruleId": "Use **shout at** when scolding and **throw something at** when throwing to hit a target. Use **shout to** so a voice is heard from a distance and **throw something to** so an object is caught.",
        "examples": [
          "Lina shouted to us from the ferry deck and waved both hands.",
          "There's no need to shout at me — I can hear you perfectly well.",
          "Throw the lifebuoy to the swimmer so he can grab it!"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "throw / shout at",
      "leftExample": "A naughty monkey threw a mango skin at the tour guide.",
      "rightLabel": "throw / shout to",
      "rightExample": "Rafi threw the basketball to his teammate near the hoop.",
      "noteId": "At indicates a target of attack or emotional outburst, whereas to indicates a pass or communication to a recipient."
    },
    "pitfall": {
      "wrong": "Please explain us why the budget was cut by twenty percent.",
      "right": "Please explain to us why the budget was cut by twenty percent.",
      "whyId": "The verbs explain and describe cannot be followed directly by a person object like tell us; you must insert to before the person (explain to us)."
    },
    "gaps": [
      {
        "s": "You aren't listening ___ a word I'm saying, are you?",
        "a": "to",
        "o": [
          "at",
          "on",
          "with"
        ],
        "e": "Listening to someone or something always takes listen to."
      },
      {
        "s": "Could a mechanic take a quick look ___ my scooter's front brake?",
        "a": "at",
        "o": [
          "to",
          "on",
          "for"
        ],
        "e": "Checking or glancing quickly uses take / have a look at."
      },
      {
        "s": "The witness described the getaway motorbike ___ the police officer.",
        "a": "to",
        "o": [
          "at",
          "with",
          "for"
        ],
        "e": "Like explain, the verb describe uses to before a person object."
      },
      {
        "c": "The goalkeeper wanted to start a fast counter-attack.",
        "s": "She quickly threw the ball ___ the winger waiting on the touchline.",
        "a": "to",
        "o": [
          "at",
          "on",
          "with"
        ],
        "e": "Throwing a ball so a teammate can catch it uses throw something to somebody."
      },
      {
        "c": "The customer completely lost his temper at the counter.",
        "s": "He started shouting ___ the young trainee over a tiny mistake.",
        "a": "at",
        "o": [
          "to",
          "on",
          "with"
        ],
        "e": "Yelling or shouting out of anger uses shout at somebody."
      },
      {
        "c": "The music in the hall was very loud and Dito was standing near the exit.",
        "s": "I had to shout ___ Dito across the room so he would wait for us.",
        "a": "to",
        "o": [
          "at",
          "for",
          "on"
        ],
        "e": "Shouting to be heard from a distance (not out of anger) uses shout to somebody."
      },
      {
        "s": "Why is that cat staring intently ___ the empty corner of the ceiling?",
        "a": "at",
        "o": [
          "to",
          "on",
          "in"
        ],
        "e": "Staring at a single point uses stare at."
      },
      {
        "s": "Did Kevin apologise ___ you for spilling iced coffee on your notebook?",
        "a": "to",
        "o": [
          "at",
          "with",
          "on"
        ],
        "e": "Apologizing to someone uses the pattern apologise to somebody (for something)."
      },
      {
        "s": "Please don't laugh ___ beginners when they mispronounce unfamiliar words.",
        "a": "at",
        "o": [
          "to",
          "on",
          "about"
        ],
        "e": "Laughing at someone mockingly uses laugh at somebody."
      },
      {
        "s": "As soon as our plane lands in Surabaya, I'll ___ my parents.",
        "a": "call",
        "o": [
          "call to",
          "phone to",
          "text to"
        ],
        "e": "The verbs call, phone, and text are followed directly by a person object without to."
      },
      {
        "s": "The astronomer pointed his telescope ___ Saturn's bright rings.",
        "a": "at",
        "o": [
          "to",
          "on",
          "in"
        ],
        "e": "Pointing a tool or a finger at a target uses point / aim at."
      },
      {
        "s": "Did you remember to ___ Ibu Wulan for recommending your portfolio?",
        "a": "thank",
        "o": [
          "thank to",
          "apologise",
          "listen"
        ],
        "e": "The verb thank is followed directly by a person object without the preposition to (thank somebody for ...)."
      },
      {
        "c": "An angry protester picked up a plastic bottle from the ground.",
        "s": "He tried to throw the bottle ___ the passing armoured van.",
        "a": "at",
        "o": [
          "to",
          "for",
          "with"
        ],
        "e": "Throwing to hit a target uses throw something at."
      },
      {
        "s": "Let me ___ the security guard where the visitor lift is.",
        "a": "ask",
        "o": [
          "ask to",
          "explain",
          "speak"
        ],
        "e": "Asking someone uses ask somebody directly without to."
      }
    ],
    "fixes": [
      {
        "w": "I phoned to the dental clinic twice, but the line was busy.",
        "r": "I phoned the dental clinic twice, but the line was busy.",
        "e": "The verbs phone / call must not be followed by the preposition to."
      },
      {
        "w": "Our tour guide explained the temple carvings to our group.",
        "r": "Our tour guide explained the temple carvings to our group.",
        "e": "The sentence is correct: explain something to somebody."
      },
      {
        "w": "Why didn't you answer to my message yesterday afternoon?",
        "r": "Why didn't you answer my message yesterday afternoon?",
        "e": "The verb answer is followed directly by an object without to (unlike the noun a reply to)."
      },
      {
        "w": "Stop glancing at the clock every two minutes!",
        "r": "Stop glancing at the clock every two minutes!",
        "e": "The sentence is correct because glance is followed by the preposition at."
      },
      {
        "w": "Can you describe me what the lost suitcase looks like?",
        "r": "Can you describe to me what the lost suitcase looks like?",
        "e": "Like explain, the verb describe must use to before a person object."
      },
      {
        "w": "Toss your bag to me and jump across the puddle.",
        "r": "Toss your bag to me and jump across the puddle.",
        "e": "The sentence is correct: toss / throw to is used so an object is caught."
      },
      {
        "w": "We thanked to the rescue volunteers for their tireless work.",
        "r": "We thanked the rescue volunteers for their tireless work.",
        "e": "Remove to after thanked; the pattern is thank somebody for something."
      },
      {
        "w": "Have you spoken to HR about extending your contract?",
        "r": "Have you spoken to HR about extending your contract?",
        "e": "The sentence is correct with the pattern speak to somebody."
      }
    ],
    "builds": [
      {
        "sit": "Ask someone to pay attention to the podcast host. (please / listen / the podcast host)",
        "t": "Please listen to the podcast host."
      },
      {
        "sit": "Ask a coworker to clarify the new rule for you. (can / you / explain / the new rule / me)",
        "t": "Can you explain the new rule to me?"
      },
      {
        "sit": "Tell your friend to check page twelve. (look / the chart / on page twelve)",
        "t": "Look at the chart on page twelve."
      },
      {
        "sit": "Promise to ring your sister tonight. (I / will / call / my sister / tonight)",
        "t": "I'll call my sister tonight.",
        "v": [
          "I will call my sister tonight."
        ]
      },
      {
        "sit": "Pass the marker so Maya can catch it. (throw / the marker / Maya)",
        "t": "Throw the marker to Maya."
      },
      {
        "sit": "Say that Daniel said sorry to his neighbour. (Daniel / apologise / his neighbour)",
        "t": "Daniel apologised to his neighbour."
      },
      {
        "sit": "Tell someone not to yell angrily at the waiter. (do not / shout / the waiter)",
        "t": "Don't shout at the waiter.",
        "v": [
          "Do not shout at the waiter."
        ]
      },
      {
        "sit": "Remind someone to express gratitude to the driver. (remember / to thank / the driver)",
        "t": "Remember to thank the driver."
      }
    ]
  },
  {
    "unit": 133,
    "summaryId": "This unit covers verbs that pair with about, for, of, and after. Pay attention to important contrasts like discuss without a preposition compared to talk about, leave a place compared to leave for a destination, and look for compared to look after.",
    "points": [
      {
        "label": "A",
        "headingId": "Verbs + about vs discuss (without about)",
        "ruleId": "Use **about** after **talk / read / know** and **tell somebody**. To take action to solve a problem, use **do something about something**. Remember: the noun **discussion** takes **about**, but the verb **discuss** is followed directly by an object **without about**.",
        "examples": [
          "The leaky tap is wasting water — we need to do something about it.",
          "Have you told your manager about your plan to take study leave?",
          "The committee discussed the festival budget for two hours."
        ]
      },
      {
        "label": "B",
        "headingId": "care about, care for, and take care of",
        "ruleId": "**Care about** means to care deeply or consider something important. **Care for** means (1) to like (usually in negative/question sentences) or (2) to look after the sick/elderly, while **take care of** means to take charge of or handle something until it is finished.",
        "examples": [
          "Good leaders genuinely care about the wellbeing of their team.",
          "Would you care for a slice of pandan cake with your tea?",
          "Don't worry about airport transport — I'll take care of the booking."
        ]
      },
      {
        "label": "C",
        "headingId": "Verbs + for (ask, apply, wait, search, leave)",
        "ruleId": "Use **ask (somebody) for** when requesting an item or help, **apply (to ...) for** when applying for a job or scholarship, **wait for**, and **search (a place/bag) for**. For **leave**, use **leave Jakarta** (leaving your hometown) but **leave for Surabaya** (departing toward a destination).",
        "examples": [
          "Over three hundred graduates applied to the bank for the trainee position.",
          "Customs officers searched the suspicious crate for prohibited items.",
          "The night express leaves Gambir Station for Malang at six o'clock."
        ]
      },
      {
        "label": "D",
        "headingId": "look for vs look after",
        "ruleId": "Use **look for** when trying to find a missing item or person, and use **look after** when taking care of someone or something to keep them safe and well.",
        "examples": [
          "I've been looking for my reading glasses all morning.",
          "Could you look after our cat while we're in Makassar this weekend?"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "look for",
      "leftExample": "Sofia is looking for an affordable flat near her office.",
      "rightLabel": "look after",
      "rightExample": "Sofia looks after her baby nephew every Saturday afternoon.",
      "noteId": "Look for means to search for something you haven't found yet, while look after means to take care of or look after someone."
    },
    "pitfall": {
      "wrong": "In today's meeting, we discussed about the new packaging design.",
      "right": "In today's meeting, we discussed the new packaging design.",
      "whyId": "The verb discuss already means \"to talk about\", so it must never be followed by the preposition about."
    },
    "gaps": [
      {
        "s": "If your backache keeps getting worse, you should do something ___ it.",
        "a": "about",
        "o": [
          "for",
          "with",
          "to"
        ],
        "e": "Taking action to solve a problem uses do something about something."
      },
      {
        "s": "Liam only cares ___ winning the tournament, not enjoying the game.",
        "a": "about",
        "o": [
          "for",
          "of",
          "with"
        ],
        "e": "Considering something important uses care about."
      },
      {
        "s": "I don't really care ___ overly sweet desserts, so I'll just have fruit.",
        "a": "for",
        "o": [
          "about",
          "of",
          "to"
        ],
        "e": "In negative sentences, not care for means to dislike something."
      },
      {
        "s": "My brother will take care ___ watering the orchids while I'm away.",
        "a": "of",
        "o": [
          "for",
          "about",
          "with"
        ],
        "e": "The expression for handling or managing something always uses take care of."
      },
      {
        "c": "The diner needed an extra spoon for her toddler.",
        "s": "She politely asked the waiter ___ a small spoon.",
        "a": "for",
        "o": [
          "about",
          "to",
          "of"
        ],
        "e": "Asking someone for an item uses ask somebody for something."
      },
      {
        "s": "Have you applied ___ the cultural exchange scholarship in Melbourne yet?",
        "a": "for",
        "o": [
          "to",
          "in",
          "about"
        ],
        "e": "Applying for a scholarship, job, or permission uses apply for."
      },
      {
        "s": "Let's wait ___ the rain to ease before walking to the bus stop.",
        "a": "for",
        "o": [
          "to",
          "on",
          "about"
        ],
        "e": "Waiting for someone or something uses wait for."
      },
      {
        "s": "Rescue teams searched the hillside ___ the two missing hikers.",
        "a": "for",
        "o": [
          "after",
          "about",
          "of"
        ],
        "e": "Scouring an area to find a target uses search (a place) for ..."
      },
      {
        "c": "Semarang is their destination tomorrow morning.",
        "s": "What time are you leaving ___ Semarang tomorrow?",
        "a": "for",
        "o": [
          "to",
          "from",
          "at"
        ],
        "e": "Departing toward a destination city uses leave for (a destination), not leave to."
      },
      {
        "s": "Where have you been? Everybody has been looking ___ you!",
        "a": "for",
        "o": [
          "after",
          "at",
          "about"
        ],
        "e": "Searching for someone's whereabouts uses look for."
      },
      {
        "s": "If you look ___ leather shoes properly, they will last for years.",
        "a": "after",
        "o": [
          "for",
          "about",
          "at"
        ],
        "e": "Maintaining an item so it lasts uses look after."
      },
      {
        "s": "Next Monday the board will ___ the proposed salary structure.",
        "a": "discuss",
        "o": [
          "discuss about",
          "talk",
          "have a discussion"
        ],
        "e": "The verb discuss is followed directly by an object with no preposition."
      },
      {
        "s": "We had a long discussion ___ how to reduce plastic waste at school.",
        "a": "about",
        "o": [
          "for",
          "of",
          "with"
        ],
        "e": "Unlike the verb discuss, the noun a discussion is followed by about."
      },
      {
        "s": "Emma quit her corporate job to care ___ her recovering father at home.",
        "a": "for",
        "o": [
          "about",
          "of",
          "after"
        ],
        "e": "Caring for a sick person can be expressed with care for somebody (or look after / take care of)."
      }
    ],
    "fixes": [
      {
        "w": "Our group discussed about renewable energy in class today.",
        "r": "Our group discussed renewable energy in class today.",
        "e": "Delete about after discussed because discuss is followed directly by an object."
      },
      {
        "w": "Who is going to look after your goldfish during Lebaran?",
        "r": "Who is going to look after your goldfish during Lebaran?",
        "e": "The sentence is correct: look after means to care for/take care of."
      },
      {
        "w": "The delivery truck left to Bandung before dawn.",
        "r": "The delivery truck left for Bandung before dawn.",
        "e": "Departing toward a place uses leave for, not leave to."
      },
      {
        "w": "I asked the librarian for help finding the archive.",
        "r": "I asked the librarian for help finding the archive.",
        "e": "The sentence is correct with the pattern ask somebody for something."
      },
      {
        "w": "Please take care for my laptop while I go to the restroom.",
        "r": "Please take care of my laptop while I go to the restroom.",
        "e": "The correct phrase is take care of, not take care for."
      },
      {
        "w": "Tika applied to three hospitals for a nursing post.",
        "r": "Tika applied to three hospitals for a nursing post.",
        "e": "The sentence is correct: apply to (institution) for (position)."
      },
      {
        "w": "What are you searching under the sofa?",
        "r": "What are you searching for under the sofa?",
        "e": "If the object is a missing item (what), use search for or look for."
      },
      {
        "w": "We need to do something about the broken street lamp.",
        "r": "We need to do something about the broken street lamp.",
        "e": "The sentence is correct: do something about means to take corrective action."
      }
    ],
    "builds": [
      {
        "sit": "Ask someone to watch your suitcase briefly. (could / you / look after / my suitcase)",
        "t": "Could you look after my suitcase?"
      },
      {
        "sit": "Say that Rafi is trying to find his train ticket. (Rafi / be / looking for / his train ticket)",
        "t": "Rafi is looking for his train ticket."
      },
      {
        "sit": "Say the team talked formally about the deadline. (the team / discuss / the deadline / yesterday)",
        "t": "The team discussed the deadline yesterday."
      },
      {
        "sit": "Say you are departing towards Bali tonight. (we / be / leaving for / Bali / tonight)",
        "t": "We're leaving for Bali tonight.",
        "v": [
          "We are leaving for Bali tonight."
        ]
      },
      {
        "sit": "Say Sari requested a receipt from the cashier. (Sari / ask / the cashier / a receipt)",
        "t": "Sari asked the cashier for a receipt."
      },
      {
        "sit": "Promise to handle the hotel reservation yourself. (I / will / take care / the hotel reservation)",
        "t": "I'll take care of the hotel reservation.",
        "v": [
          "I will take care of the hotel reservation."
        ]
      },
      {
        "sit": "Say Edo sent an application for the design role. (Edo / apply / the design role)",
        "t": "Edo applied for the design role."
      },
      {
        "sit": "Ask who she is expecting outside the cinema. (who / be / she / waiting / outside)",
        "t": "Who is she waiting for outside?"
      }
    ]
  },
  {
    "unit": 134,
    "summaryId": "Many verbs can be followed by about or of (as well as from with hear), but their meanings change quite sharply. Distinguishing hear about, hear of, and hear from — as well as remind about and remind of — will help you avoid misunderstandings in conversation.",
    "points": [
      {
        "label": "A",
        "headingId": "dream about vs dream of",
        "ruleId": "Use **dream about** for dreams while sleeping. For future ambitions or fantasies, use **dream of / about doing something**, while the phrase **wouldn't dream of doing something** means you would never even think of doing it.",
        "examples": [
          "Last night I dreamt about missing my final university exam.",
          "Since childhood, Putra has dreamed of opening a small bookshop.",
          "I wouldn't dream of borrowing your camera without asking first."
        ]
      },
      {
        "label": "B",
        "headingId": "hear about, hear of, and hear from",
        "ruleId": "**Hear about** means hearing detailed stories or news about an event. **Hear of** means knowing that someone or something exists (having heard their name), while **hear from** means receiving a message, phone call, or news directly from someone.",
        "examples": [
          "Did you hear about the landslide that closed the mountain pass?",
          "I've never heard of that indie band — are they from Bandung?",
          "Have you heard from Auntie Laila since she moved to Medan?"
        ]
      },
      {
        "label": "C",
        "headingId": "think about vs think of",
        "ruleId": "Use **think about** when carefully pondering or considering something. Use **think of** when an idea or memory pops into your head, or when asking for or giving an opinion (**What did you think of ...?**).",
        "examples": [
          "Take a few days to think about the relocation offer before deciding.",
          "We need to think of a catchy name for our campus podcast.",
          "What did your parents think of the documentary last night?"
        ]
      },
      {
        "label": "D",
        "headingId": "remind, complain, and warn (about vs of)",
        "ruleId": "**Remind somebody about** means reminding someone so they don't forget, while **remind somebody of** means bringing something to mind or looking like someone. **Complain about** expresses dissatisfaction, but **complain of** is used for symptoms of illness (**complain of a headache**); meanwhile, **warn** can use **about** or **of** for dangers.",
        "examples": [
          "Please remind me about the Zoom call at three o'clock.",
          "The scent of jasmine tea always reminds me of my grandmother's porch.",
          "Two passengers complained of dizziness during the rough boat crossing."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "remind ... about",
      "leftExample": "Remind me about paying the water bill tonight.",
      "rightLabel": "remind ... of",
      "rightExample": "This quiet mountain town reminds me of Bukittinggi.",
      "noteId": "Remind about keeps a task or schedule from being forgotten, while remind of evokes memories or shows similarity."
    },
    "pitfall": {
      "wrong": "I haven't heard about Ryan all week — maybe his phone is broken.",
      "right": "I haven't heard from Ryan all week — maybe his phone is broken.",
      "whyId": "If you mean receiving a direct message or phone call from the person, use hear from somebody, not hear about."
    },
    "gaps": [
      {
        "c": "Who is Chairil Anwar? Wait — really?",
        "s": "How can you never have heard ___ such a famous Indonesian poet?",
        "a": "of",
        "o": [
          "from",
          "for",
          "with"
        ],
        "e": "Knowing about the existence or name of a figure uses hear of."
      },
      {
        "c": "Emma moved to Osaka two months ago and texts us every Sunday.",
        "s": "We last heard ___ Emma on Sunday evening.",
        "a": "from",
        "o": [
          "of",
          "about",
          "to"
        ],
        "e": "Getting news directly from someone uses hear from somebody."
      },
      {
        "c": "There was a surprise announcement at the town hall this morning.",
        "s": "Have you heard ___ the plan to build a new city library?",
        "a": "about",
        "o": [
          "from",
          "with",
          "to"
        ],
        "e": "Hearing news or details of an event uses hear about."
      },
      {
        "c": "Look at the way little Rafa smiles.",
        "s": "Doesn't Rafa remind you ___ his father when he was young?",
        "a": "of",
        "o": [
          "about",
          "from",
          "with"
        ],
        "e": "Looking similar to someone is expressed with remind somebody of somebody."
      },
      {
        "c": "I have a terrible memory for dates.",
        "s": "Thank goodness Citra reminded me ___ our boss's birthday this morning!",
        "a": "about",
        "o": [
          "from",
          "with",
          "for"
        ],
        "e": "Reminding someone so they do not forget uses remind somebody about something."
      },
      {
        "s": "I wouldn't dream ___ sharing confidential client data with outsiders.",
        "a": "of",
        "o": [
          "for",
          "from",
          "to"
        ],
        "e": "The fixed phrase I wouldn't dream of doing something means you would never even think of doing it."
      },
      {
        "s": "You just watched the new sci-fi film — what did you think ___ it?",
        "a": "of",
        "o": [
          "from",
          "for",
          "to"
        ],
        "e": "Asking for someone's opinion about a movie or book uses What did you think of ...?"
      },
      {
        "s": "I met him once at a seminar, so I can't think ___ his surname right now.",
        "a": "of",
        "o": [
          "from",
          "with",
          "for"
        ],
        "e": "Trying to recall a fact or name in your head uses think of."
      },
      {
        "s": "You look miles away — what are you thinking ___ so seriously?",
        "a": "about",
        "o": [
          "from",
          "for",
          "with"
        ],
        "e": "Thinking about or pondering something deeply uses think about."
      },
      {
        "c": "The hotel air conditioner rattled loudly all night.",
        "s": "We went downstairs to complain to the receptionist ___ the noisy unit.",
        "a": "about",
        "o": [
          "of",
          "from",
          "with"
        ],
        "e": "Making a complaint due to dissatisfaction uses complain about."
      },
      {
        "c": "The athlete sat down holding his left knee.",
        "s": "He complained ___ a sharp pain in his knee after the jump.",
        "a": "of",
        "o": [
          "for",
          "with",
          "from"
        ],
        "e": "Complaining about pain or medical symptoms uses complain of."
      },
      {
        "s": "Lifeguards warned swimmers ___ dangerous rip currents near the reef.",
        "a": "about",
        "o": [
          "from",
          "with",
          "for"
        ],
        "e": "Warning people about danger uses warn somebody about (or of)."
      },
      {
        "c": "You were talking in your sleep at two in the morning!",
        "s": "Really? I think I was dreaming ___ flying over a volcano.",
        "a": "about",
        "o": [
          "from",
          "for",
          "with"
        ],
        "e": "Having dreams while sleeping uses dream about."
      },
      {
        "s": "Whenever I smell grilled corn, it reminds me ___ New Year's Eve in Puncak.",
        "a": "of",
        "o": [
          "about",
          "from",
          "to"
        ],
        "e": "Evoking past memories uses remind somebody of something."
      }
    ],
    "fixes": [
      {
        "w": "Have you heard about Deni lately? He hasn't answered my calls.",
        "r": "Have you heard from Deni lately? He hasn't answered my calls.",
        "e": "Receiving direct contact or news from someone uses hear from."
      },
      {
        "w": "This rainy afternoon reminds me of my student days in Bogor.",
        "r": "This rainy afternoon reminds me of my student days in Bogor.",
        "e": "The sentence is correct: remind somebody of evokes memories."
      },
      {
        "w": "Several residents complained of the uncollected rubbish on their street.",
        "r": "Several residents complained about the uncollected rubbish on their street.",
        "e": "Complaining due to dissatisfaction with environmental conditions uses complain about (complain of is only for pain/illness)."
      },
      {
        "w": "I've never heard of that software company before.",
        "r": "I've never heard of that software company before.",
        "e": "The sentence is correct: hear of means having heard of its name."
      },
      {
        "w": "What did you think from the guest speaker's presentation?",
        "r": "What did you think of the guest speaker's presentation?",
        "e": "Asking for an opinion uses What did you think of ...?"
      },
      {
        "w": "I wouldn't dream of arriving empty-handed at her housewarming.",
        "r": "I wouldn't dream of arriving empty-handed at her housewarming.",
        "e": "The sentence is correct with the pattern I wouldn't dream of doing something."
      },
      {
        "w": "Your handwriting reminds me about my high-school English teacher.",
        "r": "Your handwriting reminds me of my high-school English teacher.",
        "e": "Resembling or reminding someone uses remind somebody of, not about."
      },
      {
        "w": "Give me until Friday to think about your proposal.",
        "r": "Give me until Friday to think about your proposal.",
        "e": "The sentence is correct: think about means considering carefully."
      }
    ],
    "builds": [
      {
        "sit": "Ask for your friend's opinion on the new café. (what / did / you / think / the new café)",
        "t": "What did you think of the new café?"
      },
      {
        "sit": "Say that you received a message from Chloe yesterday. (I / hear / Chloe / yesterday)",
        "t": "I heard from Chloe yesterday."
      },
      {
        "sit": "Say this melody makes you remember your childhood. (this melody / remind / me / my childhood)",
        "t": "This melody reminds me of my childhood."
      },
      {
        "sit": "Ask someone not to let you forget the gas bill. (please / remind / me / the gas bill)",
        "t": "Please remind me about the gas bill."
      },
      {
        "sit": "Say you do not know that author's name at all. (I / have / never / heard / that author)",
        "t": "I've never heard of that author.",
        "v": [
          "I have never heard of that author."
        ]
      },
      {
        "sit": "Say guests were unhappy with the slow Wi-Fi. (guests / complain / the slow Wi-Fi)",
        "t": "Guests complained about the slow Wi-Fi."
      },
      {
        "sit": "Say Lara aspires to become a commercial pilot. (Lara / dream / becoming a pilot)",
        "t": "Lara dreams of becoming a pilot.",
        "v": [
          "Lara dreams about becoming a pilot."
        ]
      },
      {
        "sit": "Say you cannot recall a good example right now. (I / cannot / think / a good example)",
        "t": "I can't think of a good example.",
        "v": [
          "I cannot think of a good example."
        ]
      }
    ]
  },
  {
    "unit": 135,
    "summaryId": "This unit discusses important verbs followed by of, for, from, and on — such as consist of, blame for, suffer from, and congratulate on. Also note the subtle difference between pay for a meal (using for) and pay the bill (without for).",
    "points": [
      {
        "label": "A",
        "headingId": "Verb + of (accuse, approve, die, consist)",
        "ruleId": "Use **of** after **accuse / suspect somebody**, **approve / disapprove**, and **consist** (meaning to be made up of — never passive). For causes of death due to illness, use **die of** (or **from**).",
        "examples": [
          "The auditor suspected the vendor of submitting fake receipts.",
          "Does your family approve of your decision to study abroad?",
          "Our Emergency Response Team consists of twelve paramedics."
        ]
      },
      {
        "label": "B",
        "headingId": "Verb + for (pay, thank, forgive, apologise, blame)",
        "ruleId": "Use **for** after **thank / forgive somebody**, **apologise (to somebody)**, and **pay (somebody) for something** — but **do not** use *for* with **pay a bill / a fine / rent / tax**. For placing blame, use **blame somebody for something** or **blame something on somebody**.",
        "examples": [
          "Put your wallet away — I'll pay for the cinema tickets.",
          "Don't forget to pay the internet bill before the twentieth.",
          "You can't blame the goalkeeper for losing the match."
        ]
      },
      {
        "label": "C",
        "headingId": "Verb + from (suffer, protect)",
        "ruleId": "Use **suffer from** for illnesses or bad conditions experienced, and **protect somebody/something from** (or **against**) to keep safe from harm.",
        "examples": [
          "My uncle suffers from chronic migraines whenever the weather is humid.",
          "A wide-brimmed hat will protect your face from harsh sunlight."
        ]
      },
      {
        "label": "D",
        "headingId": "Verb + on (depend, rely, live, congratulate)",
        "ruleId": "Use **on** after **depend / rely**, **live on** (surviving on a certain amount of money or basic food types), as well as **congratulate / compliment somebody on ...**.",
        "examples": [
          "You can always rely on Mbak Grace to finish reports ahead of schedule.",
          "When he was an intern, he practically lived on rice and fried eggs.",
          "We all congratulated Hendra on his promotion to branch manager."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "pay for something",
      "leftExample": "Let me pay for our coffees today.",
      "rightLabel": "pay a bill / fine / rent",
      "rightExample": "Have you paid the electricity bill this month?",
      "noteId": "Pay for is used for items or services bought, whereas pay directly without for is used for bills, taxes, rent, or fines."
    },
    "pitfall": {
      "wrong": "Everyone congratulated Tari for winning the young entrepreneur award.",
      "right": "Everyone congratulated Tari on winning the young entrepreneur award.",
      "whyId": "In English, congratulating someone on an achievement uses congratulate somebody on (not for)."
    },
    "gaps": [
      {
        "s": "A standard badminton match consists ___ the best of three games.",
        "a": "of",
        "o": [
          "from",
          "with",
          "in"
        ],
        "e": "Consisting of always uses consist of (not consist from)."
      },
      {
        "s": "Nobody dared accuse the senior director ___ making a hasty choice.",
        "a": "of",
        "o": [
          "for",
          "with",
          "about"
        ],
        "e": "Accusing someone of doing something uses accuse somebody of."
      },
      {
        "s": "Nia's parents strongly disapprove ___ people smoking near children.",
        "a": "of",
        "o": [
          "with",
          "for",
          "about"
        ],
        "e": "Disapproving of something uses disapprove of."
      },
      {
        "s": "How much did you pay ___ that second-hand acoustic guitar?",
        "a": "for",
        "o": [
          "to",
          "on",
          "of"
        ],
        "e": "Paying to buy an item uses pay for something."
      },
      {
        "s": "I need to stop by the ATM to ___ my monthly apartment rent.",
        "a": "pay",
        "o": [
          "pay for",
          "pay to",
          "pay on"
        ],
        "e": "Paying rent, a bill, or a fine uses pay directly without for."
      },
      {
        "s": "It's unfair to blame the junior developer ___ the server crash.",
        "a": "for",
        "o": [
          "on",
          "of",
          "with"
        ],
        "e": "The pattern for blaming a person for an incident is blame somebody for something."
      },
      {
        "s": "Some airlines tried to blame the flight delays ___ bad weather.",
        "a": "on",
        "o": [
          "for",
          "to",
          "with"
        ],
        "e": "If the problem is mentioned first, the pattern is blame something on somebody/something."
      },
      {
        "s": "Nearly a third of office workers suffer ___ lower back stiffness.",
        "a": "from",
        "o": [
          "of",
          "with",
          "by"
        ],
        "e": "Suffering from a health complaint always uses suffer from."
      },
      {
        "s": "Mangrove forests protect coastal villages ___ tidal erosion.",
        "a": "from",
        "o": [
          "of",
          "for",
          "with"
        ],
        "e": "Protecting something from harm uses protect ... from (or against)."
      },
      {
        "s": "Whether we hold the bazaar outdoors depends ___ tomorrow's forecast.",
        "a": "on",
        "o": [
          "of",
          "in",
          "from"
        ],
        "e": "Depending on something uses depend on."
      },
      {
        "s": "Don't worry — you can rely ___ Anton to keep your secret.",
        "a": "on",
        "o": [
          "in",
          "to",
          "with"
        ],
        "e": "Relying on someone always uses rely on."
      },
      {
        "s": "It's tough to live ___ a student allowance in a big city.",
        "a": "on",
        "o": [
          "by",
          "with",
          "from"
        ],
        "e": "Surviving on an amount of money uses live on."
      },
      {
        "s": "Did you congratulate Bagus ___ passing his medical board exam?",
        "a": "on",
        "o": [
          "for",
          "about",
          "of"
        ],
        "e": "Congratulating someone uses congratulate somebody on doing something."
      },
      {
        "s": "I still haven't forgiven myself ___ deleting our holiday photos.",
        "a": "for",
        "o": [
          "of",
          "on",
          "about"
        ],
        "e": "Forgiving someone for a mistake uses forgive somebody for."
      }
    ],
    "fixes": [
      {
        "w": "The archipelago province consists from over a hundred small islands.",
        "r": "The archipelago province consists of over a hundred small islands.",
        "e": "Use consists of, not consists from."
      },
      {
        "w": "Have you paid the parking fine you got last week?",
        "r": "Have you paid the parking fine you got last week?",
        "e": "The sentence is correct: pay a fine does not use the preposition for."
      },
      {
        "w": "My aunt complimented me for my homemade lasagna.",
        "r": "My aunt complimented me on my homemade lasagna.",
        "e": "Like congratulate, the verb compliment is followed by the preposition on."
      },
      {
        "w": "Sunglasses with UV filters protect your eyes from glare.",
        "r": "Sunglasses with UV filters protect your eyes from glare.",
        "e": "The sentence is correct with the protect ... from pattern."
      },
      {
        "w": "He blamed the missed deadline to his slow laptop.",
        "r": "He blamed the missed deadline on his slow laptop.",
        "e": "The pattern is blame a problem on something, not to."
      },
      {
        "w": "Many commuters rely on the MRT to reach Sudirman on time.",
        "r": "Many commuters rely on the MRT to reach Sudirman on time.",
        "e": "The sentence is correct: rely on is followed by what is relied upon."
      },
      {
        "w": "I'd like to pay for the telephone bill, please.",
        "r": "I'd like to pay the telephone bill, please.",
        "e": "Paying a bill uses pay the bill without for."
      },
      {
        "w": "Does your sister still suffer from dust allergies?",
        "r": "Does your sister still suffer from dust allergies?",
        "e": "The sentence is correct with the suffer from pattern."
      }
    ],
    "builds": [
      {
        "sit": "Say the committee has five members. (the committee / consist / five members)",
        "t": "The committee consists of five members."
      },
      {
        "sit": "Offer to buy the lunch for your friend. (let / me / pay / your lunch)",
        "t": "Let me pay for your lunch."
      },
      {
        "sit": "Congratulate Maya because she got the scholarship. (we / congratulate / Maya / getting the scholarship)",
        "t": "We congratulated Maya on getting the scholarship."
      },
      {
        "sit": "Say you can count on Dito in emergencies. (you / can / rely / Dito / in emergencies)",
        "t": "You can rely on Dito in emergencies."
      },
      {
        "sit": "Say Pak Lucas has frequent asthma attacks. (Pak Lucas / suffer / asthma)",
        "t": "Pak Lucas suffers from asthma."
      },
      {
        "sit": "Say nobody held Sofia responsible for the mistake. (nobody / blame / Sofia / the mistake)",
        "t": "Nobody blamed Sofia for the mistake."
      },
      {
        "sit": "Remind yourself to settle the water bill today. (I / must / pay / the water bill / today)",
        "t": "I must pay the water bill today."
      },
      {
        "sit": "Say the guard suspected the visitor of theft. (the guard / suspect / the visitor / theft)",
        "t": "The guard suspected the visitor of theft."
      }
    ]
  },
  {
    "unit": 136,
    "summaryId": "This concluding prepositional unit covers verbs with in, into, with, to, and on — such as specialise in, crash into, provide with, prefer ... to ..., and insist on. Mastering these patterns helps you construct accurate and natural workplace and academic sentences.",
    "points": [
      {
        "label": "A",
        "headingId": "Verb + in (believe, specialise, succeed)",
        "ruleId": "Use **believe in** to believe in the existence of something or that a principle is good (whereas **believe somebody** without *in* means to trust that what they say is true). Also use **specialise in** and **succeed in (-ing)**.",
        "examples": [
          "Dr Handoko specialises in paediatric heart surgery.",
          "After three attempts, the climbers succeeded in reaching the summit.",
          "I believe in keeping work meetings under thirty minutes."
        ]
      },
      {
        "label": "B",
        "headingId": "Verb + into (break, crash/run, divide, translate)",
        "ruleId": "Use **into** for movement through/crashing or a change of form: **break into**, **crash / drive / bump / run into**, **divide / cut / split ... into**, and **translate ... from ... into ...**.",
        "examples": [
          "Thieves broke into the empty warehouse through a skylight.",
          "Let's split the workshop participants into four smaller groups.",
          "Her debut novel has been translated into seven languages."
        ]
      },
      {
        "label": "C",
        "headingId": "Verb + with (collide, fill, provide/supply)",
        "ruleId": "Use **with** after **collide**, **fill something with ...** (compare with *full of*), and **provide / supply somebody with ...**.",
        "examples": [
          "Please fill this thermos with hot water before we set out.",
          "The school provides every new student with a library card and locker."
        ]
      },
      {
        "label": "D",
        "headingId": "Verb + to and on (happen, prefer, concentrate, insist, spend)",
        "ruleId": "Use **to** with **happen to**, **invite somebody to**, and **prefer X to Y** (not *than*). Use **on** with **concentrate on**, **insist on (-ing)**, and **spend (money/time) on**.",
        "examples": [
          "What happened to the mango tree that used to stand here?",
          "Most of my coworkers prefer brewed coffee to instant sachets.",
          "Ibu Chloe insisted on wrapping leftover food for us to take home."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "believe in",
      "leftExample": "Do you believe in ghosts and urban legends?",
      "rightLabel": "believe (without in)",
      "rightExample": "I believe Daniel — he has never lied to us.",
      "noteId": "Believe in expresses belief in the existence or value of something, whereas believe directly means trusting that someone's words are honest/true."
    },
    "pitfall": {
      "wrong": "Honestly, I prefer cycling to work than sitting in traffic.",
      "right": "Honestly, I prefer cycling to work to sitting in traffic.",
      "whyId": "When comparing two things or *-ing* activities with prefer, the connecting word must be to (prefer A to B), not than."
    },
    "gaps": [
      {
        "s": "That law firm in Menteng specialises ___ intellectual property rights.",
        "a": "in",
        "o": [
          "on",
          "at",
          "for"
        ],
        "e": "To specialise in a specific field of expertise, use specialise in."
      },
      {
        "s": "Did the locksmith succeed ___ opening your jammed filing cabinet?",
        "a": "in",
        "o": [
          "at",
          "to",
          "on"
        ],
        "e": "To succeed in doing something, use the pattern succeed in doing something."
      },
      {
        "s": "A distracted cyclist nearly crashed ___ a parked food cart.",
        "a": "into",
        "o": [
          "to",
          "at",
          "on"
        ],
        "e": "To crash into something, use crash / drive / bump / run into."
      },
      {
        "s": "Cut the dough ___ twelve equal pieces and roll them into balls.",
        "a": "into",
        "o": [
          "in",
          "to",
          "with"
        ],
        "e": "To divide or cut into several parts, use cut / divide / split into."
      },
      {
        "s": "During dense fog, a tugboat collided ___ a cargo barge near the harbour.",
        "a": "with",
        "o": [
          "into",
          "to",
          "at"
        ],
        "e": "Unlike crash into, the verb collide pairs with with."
      },
      {
        "s": "The organiser supplied all marathon runners ___ isotonic drinks and bananas.",
        "a": "with",
        "o": [
          "for",
          "to",
          "of"
        ],
        "e": "To supply someone with equipment, use supply / provide somebody with something."
      },
      {
        "s": "Fill the bucket ___ warm soapy water and wipe the patio tiles.",
        "a": "with",
        "o": [
          "of",
          "by",
          "in"
        ],
        "e": "The verb fill is followed by with (whereas the adjective full is followed of)."
      },
      {
        "s": "Your voice sounds completely hoarse — what happened ___ your throat?",
        "a": "to",
        "o": [
          "with",
          "on",
          "for"
        ],
        "e": "To ask what happened to something, use happen to."
      },
      {
        "s": "Even on holidays, my grandfather prefers reading newspapers ___ scrolling on tablets.",
        "a": "to",
        "o": [
          "than",
          "over",
          "from"
        ],
        "e": "Comparing two -ing activities after prefer uses prefer ... to ..."
      },
      {
        "s": "I can't concentrate ___ my coding task when people chat right behind me.",
        "a": "on",
        "o": [
          "in",
          "at",
          "to"
        ],
        "e": "To concentrate on something, always use concentrate on."
      },
      {
        "s": "Even though it was drizzling, Ferry insisted ___ riding his motorbike.",
        "a": "on",
        "o": [
          "to",
          "in",
          "for"
        ],
        "e": "Insisting on doing something uses insist on doing something."
      },
      {
        "s": "How much does your household spend ___ groceries every week?",
        "a": "on",
        "o": [
          "for",
          "in",
          "to"
        ],
        "e": "Spending money or time on something uses spend ... on."
      },
      {
        "c": "Ardi says the traffic jam stretched for five kilometres, and he never exaggerates.",
        "s": "It sounds extreme, but I ___ him.",
        "a": "believe",
        "o": [
          "believe in",
          "believe to",
          "believe on"
        ],
        "e": "Trusting the truth of someone's words uses believe somebody without a preposition."
      },
      {
        "s": "Someone tried to break ___ the pharmacy last night, but the alarm went off.",
        "a": "into",
        "o": [
          "in",
          "to",
          "with"
        ],
        "e": "Breaking into a building uses break into + place object."
      }
    ],
    "fixes": [
      {
        "w": "My cousin specialises on pediatric dentistry in Surabaya.",
        "r": "My cousin specialises in pediatric dentistry in Surabaya.",
        "e": "Use specialise in, not specialise on."
      },
      {
        "w": "The camp provides every volunteer with a raincoat and boots.",
        "r": "The camp provides every volunteer with a raincoat and boots.",
        "e": "The sentence is correct with the pattern provide somebody with something."
      },
      {
        "w": "Why did he insist to pay the entire dinner bill himself?",
        "r": "Why did he insist on paying the entire dinner bill himself?",
        "e": "The verb insist must be followed by on + the -ing form, not to + V1."
      },
      {
        "w": "Her poems have been translated from Sundanese into English.",
        "r": "Her poems have been translated from Sundanese into English.",
        "e": "The sentence is correct: translate from one language into another language."
      },
      {
        "w": "Teenagers nowadays spend plenty of money for mobile game skins.",
        "r": "Teenagers nowadays spend plenty of money on mobile game skins.",
        "e": "The correct pattern is spend money/time on something, not for."
      },
      {
        "w": "Do you prefer window seats to aisle seats on long flights?",
        "r": "Do you prefer window seats to aisle seats on long flights?",
        "e": "The sentence is correct: prefer X to Y."
      },
      {
        "w": "A reversing van accidentally bumped to our gatepost.",
        "r": "A reversing van accidentally bumped into our gatepost.",
        "e": "To bump into something accidentally, use bump into."
      },
      {
        "w": "Turn down the TV so the kids can concentrate on their homework.",
        "r": "Turn down the TV so the kids can concentrate on their homework.",
        "e": "The sentence is correct with the pair concentrate on."
      }
    ],
    "builds": [
      {
        "sit": "Say Dr Wulan is an expert in skin allergies. (Dr Wulan / specialise / skin allergies)",
        "t": "Dr Wulan specialises in skin allergies."
      },
      {
        "sit": "Say you like tea more than coffee. (I / prefer / tea / coffee)",
        "t": "I prefer tea to coffee."
      },
      {
        "sit": "Ask what occurred to Ethan's glasses. (what / happen / Ethan's glasses)",
        "t": "What happened to Ethan's glasses?"
      },
      {
        "sit": "Say Lara finally managed to fix the printer. (Lara / succeed / fixing the printer)",
        "t": "Lara succeeded in fixing the printer."
      },
      {
        "sit": "Tell someone to pour cold water into the jug. (fill / the jug / cold water)",
        "t": "Fill the jug with cold water."
      },
      {
        "sit": "Say Liam refused to rest and kept driving. (Liam / insist / driving / alone)",
        "t": "Liam insisted on driving alone."
      },
      {
        "sit": "Say the teacher divided the class into pairs. (the teacher / split / the class / pairs)",
        "t": "The teacher split the class into pairs."
      },
      {
        "sit": "Say you do not waste money on luxury bags. (I / do not / spend / money / luxury bags)",
        "t": "I don't spend money on luxury bags.",
        "v": [
          "I do not spend money on luxury bags."
        ]
      }
    ]
  },
  {
    "unit": 137,
    "summaryId": "A phrasal verb is a combination of a base verb and a particle (such as up, off, in, out, away) that often creates a new meaning that cannot be guessed word by word. The most important grammar rule lies in the position of the object — especially when the object is a pronoun like it or them.",
    "points": [
      {
        "label": "A",
        "headingId": "Specific meanings in phrasal verbs",
        "ruleId": "Adding particles like **out**, **down**, **up**, or **by** to common verbs often changes their meaning idiomatically, for example **look out** (watch out!), **break down** (stop working), **turn up** (arrive/appear), and **get by** (survive/manage).",
        "examples": [
          "Look out! There's a deep pothole right ahead of your front wheel.",
          "Our office printer broke down ten minutes before the client pitch.",
          "My Japanese is basic, but it's enough to get by in Tokyo."
        ]
      },
      {
        "label": "B",
        "headingId": "Intransitive vs. transitive with noun objects",
        "ruleId": "Some phrasal verbs do not take an object (**The plane took off**). If they have a noun object and are separable, the object can be placed **before or after** the particle (**turn on the fan** or **turn the fan on**).",
        "examples": [
          "Please take off your muddy sandals — or take your muddy sandals off — at the door.",
          "Could you help me throw away these damp cardboard boxes?"
        ]
      },
      {
        "label": "C",
        "headingId": "Mandatory rule for object pronouns (it, them, me, him, her)",
        "ruleId": "With separable phrasal verbs, if the object is a pronoun (**it / them / me / him / her / us / you**), the pronoun **must be placed in the middle** before the particle (**turn it off**, **wake him up**, **put them away**).",
        "examples": [
          "The baby is still sleeping — please don't wake her up.",
          "Here is the registration form; fill it in and hand it back.",
          "Those batteries are dead, so don't mix them up with the new ones."
        ]
      },
      {
        "label": "D",
        "headingId": "Three-word phrasal verbs (verb + particle + preposition)",
        "ruleId": "With three-word phrasal verbs like **look forward to**, **keep up with**, **get on with**, and **run out of**, the object (including pronouns!) is always placed **at the very end** after the preposition.",
        "examples": [
          "We're really looking forward to our long weekend in Belitung.",
          "Maya walks so briskly that I can barely keep up with her."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "Noun objects (flexible)",
      "leftExample": "Please switch the projector off. / Please switch off the projector.",
      "rightLabel": "Pronoun objects (must go in the middle)",
      "rightExample": "Nobody is watching the projector — please switch it off.",
      "noteId": "Noun objects (the projector) can freely go in the middle or at the end, but pronouns (it/them) must never be placed after the particle in separable phrasal verbs."
    },
    "pitfall": {
      "wrong": "These receipts are three years old, so I'll throw away them.",
      "right": "These receipts are three years old, so I'll throw them away.",
      "whyId": "The object pronoun (them) must be placed between the verb and the particle: throw them away, not throw away them."
    },
    "gaps": [
      {
        "s": "The bedroom light is still burning — could you ___ before coming downstairs?",
        "a": "turn it off",
        "o": [
          "turn off it",
          "it turn off",
          "off turn it"
        ],
        "e": "The object pronoun it must be placed between the verb turn and the particle off."
      },
      {
        "s": "Look ___! That scaffolding pole is starting to slip.",
        "a": "out",
        "o": [
          "in",
          "away",
          "off"
        ],
        "e": "Danger warning exclamation using Look out! or Watch out!"
      },
      {
        "s": "Our tour bus broke ___ on the toll road near Cipularang.",
        "a": "down",
        "o": [
          "up",
          "off",
          "out"
        ],
        "e": "Vehicles or machines that stop working are expressed with break down."
      },
      {
        "s": "Rafi promised to come at seven, but he didn't turn ___ until half past eight.",
        "a": "up",
        "o": [
          "in",
          "on",
          "over"
        ],
        "e": "Appearing or arriving at a place uses turn up (or show up)."
      },
      {
        "s": "These wet umbrellas are dripping on the rug — let's ___ on the balcony.",
        "a": "put them out",
        "o": [
          "put out them",
          "them put out",
          "out put them"
        ],
        "e": "The pronoun them must be placed right before the particle out."
      },
      {
        "s": "It's tough to get ___ on a part-time wage when rent keeps rising.",
        "a": "by",
        "o": [
          "off",
          "away",
          "up"
        ],
        "e": "Surviving or managing with barely enough uses get by."
      },
      {
        "s": "Ardi has an early flight tomorrow, so I'll ___ at four-thirty.",
        "a": "wake him up",
        "o": [
          "wake up him",
          "him wake up",
          "up wake him"
        ],
        "e": "The pronoun him must be placed in the middle: wake him up."
      },
      {
        "s": "My niece has finally started school, and she's really looking forward ___.",
        "a": "to it",
        "o": [
          "it to",
          "for it",
          "on it"
        ],
        "e": "In the three-word phrasal verb look forward to, the pronoun it is placed after the preposition to."
      },
      {
        "s": "Technology changes so rapidly that companies struggle to keep up ___.",
        "a": "with it",
        "o": [
          "it with",
          "with them",
          "on it"
        ],
        "e": "Referring to the singular noun technology, the pronoun it is placed after the preposition in keep up with it."
      },
      {
        "s": "I borrowed these novels from Sari, so I need to ___ this Friday.",
        "a": "give them back",
        "o": [
          "give back them",
          "back give them",
          "them give back"
        ],
        "e": "The plural pronoun them must be placed before the particle back."
      },
      {
        "s": "Your jacket is soaked from the drizzle — why don't you ___?",
        "a": "take it off",
        "o": [
          "take off it",
          "off take it",
          "it take off"
        ],
        "e": "Taking off clothes with a pronoun object uses take it off."
      },
      {
        "s": "We invited thirty alumni to the reunion, and twenty-six showed ___.",
        "a": "up",
        "o": [
          "in",
          "on",
          "down"
        ],
        "e": "Coming or attending an event uses show up / turn up."
      },
      {
        "s": "If you find a stray wallet on the commuter train, ___ to the station staff.",
        "a": "hand it in",
        "o": [
          "hand in it",
          "in hand it",
          "it hand in"
        ],
        "e": "Handing in found items to an officer uses hand it in (pronoun it in the middle)."
      },
      {
        "s": "The kettle is whistling loudly — please ___ right away.",
        "a": "switch it off",
        "o": [
          "switch off it",
          "off switch it",
          "it switch off"
        ],
        "e": "The pronoun it must be placed between switch and off."
      }
    ],
    "fixes": [
      {
        "w": "Your sunglasses are dusty; let me wipe off them for you.",
        "r": "Your sunglasses are dusty; let me wipe them off for you.",
        "e": "The pronoun them must be placed between wipe and off."
      },
      {
        "w": "Please take your shoes off before stepping onto the prayer mat.",
        "r": "Please take your shoes off before stepping onto the prayer mat.",
        "e": "The sentence is correct: noun objects (your shoes) can be in the middle."
      },
      {
        "w": "This crossword clue is tricky — I can't work out it.",
        "r": "This crossword clue is tricky — I can't work it out.",
        "e": "Move the pronoun it before the particle out: work it out."
      },
      {
        "w": "Are you looking forward to the long holiday next month?",
        "r": "Are you looking forward to the long holiday next month?",
        "e": "The sentence is already correct with the three-word phrasal verb look forward to."
      },
      {
        "w": "Here is a spare helmet — put on it before we ride.",
        "r": "Here is a spare helmet — put it on before we ride.",
        "e": "Use put it on, not put on it."
      },
      {
        "w": "Our ferry departed on schedule as soon as the mist cleared.",
        "r": "Our ferry departed on schedule as soon as the mist cleared.",
        "e": "The sentence is correct and natural."
      },
      {
        "w": "Sofia runs so fast that her brother can't keep with her up.",
        "r": "Sofia runs so fast that her brother can't keep up with her.",
        "e": "In the three-word phrasal verb keep up with, the word order must not be separated by a pronoun."
      },
      {
        "w": "Could you turn down the radio a little bit?",
        "r": "Could you turn down the radio a little bit?",
        "e": "The sentence is correct: noun objects (the radio) can be placed after the particle down."
      }
    ],
    "builds": [
      {
        "sit": "Tell someone to lower the TV volume using a pronoun. (please / turn / it / down)",
        "t": "Please turn it down."
      },
      {
        "sit": "Say the delivery van stopped working on the bridge. (the delivery van / break / down / on the bridge)",
        "t": "The delivery van broke down on the bridge."
      },
      {
        "sit": "Ask someone not to rouse the twins using a pronoun. (please / do not / wake / them / up)",
        "t": "Please don't wake them up.",
        "v": [
          "Please do not wake them up."
        ]
      },
      {
        "sit": "Say you are excited about Friday's concert. (I / be / looking forward / Friday's concert)",
        "t": "I'm looking forward to Friday's concert.",
        "v": [
          "I am looking forward to Friday's concert."
        ]
      },
      {
        "sit": "Tell your friend to wear the raincoat using \"it\". (put / it / on / right now)",
        "t": "Put it on right now."
      },
      {
        "sit": "Say nobody arrived on time for rehearsal. (nobody / turn / up / on time)",
        "t": "Nobody turned up on time."
      },
      {
        "sit": "Tell someone to discard those spoilt mangoes using \"them\". (throw / them / away / immediately)",
        "t": "Throw them away immediately."
      },
      {
        "sit": "Say Edo walks too fast for you to match him. (I / cannot / keep / up / with Edo)",
        "t": "I can't keep up with Edo.",
        "v": [
          "I cannot keep up with Edo."
        ]
      }
    ]
  },
  {
    "unit": 138,
    "summaryId": "The particles in and out often refer to movement in and out of rooms, vehicles, or hotels (check in, move in, lock out). Besides their literal meanings, they form many important everyday expressions such as drop in (stop by), plug in (plug in), eat out (eat out), and drop out (leave school/competition).",
    "points": [
      {
        "label": "A",
        "headingId": "Movement in & out: check in/out, move in, lock out",
        "ruleId": "Use **check in** and **check out** at a hotel or airport, **move in** when starting to live in a new house, **get in / out** for cars, and **lock oneself out** when accidentally locked out of a room.",
        "examples": [
          "Guests may check in after two o'clock and must check out by noon.",
          "The painters finished yesterday, so we're moving in this Saturday.",
          "The wind slammed the front door shut and locked me out on the porch."
        ]
      },
      {
        "label": "B",
        "headingId": "Other phrasal verbs with in (drop in, join in, plug in, fill in, take in)",
        "ruleId": "**Drop in** (or **call in**) means to visit briefly without an official appointment; **join in** means to take part in an activity; **plug in** means to connect a device to an electrical outlet; **fill in** means to fill out a form; and **be taken in (by ...)** means to be fooled.",
        "examples": [
          "Feel free to drop in for coffee whenever you're near Kemang.",
          "Why isn't the blender spinning? Oh, I forgot to plug it in!",
          "Even careful shoppers can be taken in by convincing scam websites."
        ]
      },
      {
        "label": "C",
        "headingId": "Other phrasal verbs with out (eat out, drop out, get out of, leave/cross out)",
        "ruleId": "**Eat out** means to eat at a restaurant; **drop out (of ...)** means to quit school, university, or a competition before finishing; **get out of doing something** means to avoid a task; **leave out** means to omit something; and **cross out** means to cross out a wrong word.",
        "examples": [
          "We usually cook on weekdays and eat out on Saturday nights.",
          "An ankle sprain forced the runner to drop out of the marathon.",
          "If you make a spelling mistake, just cross it out neatly with one line."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "drop in",
      "leftExample": "Auntie Ratna dropped in to bring us warm banana fritters.",
      "rightLabel": "drop out (of)",
      "rightExample": "He dropped out of engineering school to pursue animation.",
      "noteId": "Drop in means to stop by briefly, while drop out means to withdraw before a program or competition is finished."
    },
    "pitfall": {
      "wrong": "Two important slides were left from the final deck.",
      "right": "Two important slides were left out of the final deck.",
      "whyId": "To state that a part is missed or not included, use the phrasal verb leave out (in the passive form: be left out / left out of)."
    },
    "gaps": [
      {
        "s": "Please fill ___ both sides of this customs declaration card.",
        "a": "in",
        "o": [
          "up",
          "on",
          "off"
        ],
        "e": "Filling out a form uses fill in a form."
      },
      {
        "s": "My laptop battery is at four percent — where can I plug it ___?",
        "a": "in",
        "o": [
          "on",
          "up",
          "into"
        ],
        "e": "Plugging an electric cord into an outlet uses plug something in."
      },
      {
        "s": "Neither of us feels like washing dishes tonight, so let's eat ___.",
        "a": "out",
        "o": [
          "in",
          "off",
          "away"
        ],
        "e": "Eating at a restaurant / outside the home is expressed with eat out."
      },
      {
        "s": "I left my apartment keys on the dining table and locked myself ___.",
        "a": "out",
        "o": [
          "in",
          "off",
          "away"
        ],
        "e": "Being locked outside so you cannot get in uses lock oneself out."
      },
      {
        "s": "Everyone else was singing around the campfire, so Noah shyly joined ___.",
        "a": "in",
        "o": [
          "on",
          "up",
          "to"
        ],
        "e": "Taking part in an ongoing activity uses join in."
      },
      {
        "s": "Siska dropped ___ for ten minutes on her way home from the clinic.",
        "a": "in",
        "o": [
          "out",
          "off",
          "away"
        ],
        "e": "Stopping by briefly without an official appointment uses drop in."
      },
      {
        "s": "Three cyclists dropped ___ of the mountain stage due to exhaustion.",
        "a": "out",
        "o": [
          "in",
          "off",
          "down"
        ],
        "e": "Quitting a competition or university before completion uses drop out (of)."
      },
      {
        "s": "He pretended to have a stomach ache to get ___ of cleaning the garage.",
        "a": "out",
        "o": [
          "off",
          "away",
          "down"
        ],
        "e": "Avoiding an unwanted obligation uses get out of doing something."
      },
      {
        "s": "Check the guest list carefully so we don't leave anyone ___.",
        "a": "out",
        "o": [
          "off",
          "away",
          "in"
        ],
        "e": "Not including or missing someone uses leave somebody out."
      },
      {
        "s": "Cross ___ the old phone number and write the new one beside it.",
        "a": "out",
        "o": [
          "off",
          "away",
          "in"
        ],
        "e": "Crossing out writing on paper uses cross something out."
      },
      {
        "s": "The fraudster sounded so polite that several elderly residents were taken ___.",
        "a": "in",
        "o": [
          "out",
          "off",
          "up"
        ],
        "e": "Being fooled by someone's lies is expressed with be taken in."
      },
      {
        "s": "For domestic flights, you should check ___ at least ninety minutes early.",
        "a": "in",
        "o": [
          "out",
          "on",
          "up"
        ],
        "e": "Reporting arrival at an airport or hotel uses check in."
      },
      {
        "s": "Our new neighbours bought the house last month, and they're moving ___ today.",
        "a": "in",
        "o": [
          "into",
          "on",
          "up"
        ],
        "e": "Starting to move into a new residence (without a place object afterwards) uses move in."
      },
      {
        "s": "My grandmother likes cutting recipes ___ of weekend magazines.",
        "a": "out",
        "o": [
          "off",
          "in",
          "down"
        ],
        "e": "Cutting an article/picture from a printed page uses cut something out."
      }
    ],
    "fixes": [
      {
        "w": "Have you plugged on the rice cooker yet?",
        "r": "Have you plugged in the rice cooker yet?",
        "e": "Connecting an electronic device to electricity uses plug in, not plug on."
      },
      {
        "w": "We checked out of the resort right before eleven o'clock.",
        "r": "We checked out of the resort right before eleven o'clock.",
        "e": "The sentence is correct: check out of a hotel/resort."
      },
      {
        "w": "Ryan tried to get away of doing his share of the dishes.",
        "r": "Ryan tried to get out of doing his share of the dishes.",
        "e": "Avoiding a task uses get out of doing something."
      },
      {
        "w": "Don't be taken in by flashy ads promising instant wealth.",
        "r": "Don't be taken in by flashy ads promising instant wealth.",
        "e": "The sentence is correct: be taken in means to be fooled."
      },
      {
        "w": "You left from one crucial paragraph in your summary.",
        "r": "You left out one crucial paragraph in your summary.",
        "e": "Omitting or leaving out a certain part uses leave out."
      },
      {
        "w": "Come onto the court and join in the warm-up game!",
        "r": "Come onto the court and join in the warm-up game!",
        "e": "The sentence is correct with the phrasal verb join in."
      },
      {
        "w": "Why did he drop off university just one semester before graduating?",
        "r": "Why did he drop out of university just one semester before graduating?",
        "e": "Quitting college before graduating uses drop out of university."
      },
      {
        "w": "Let's eat out tonight to celebrate your new contract.",
        "r": "Let's eat out tonight to celebrate your new contract.",
        "e": "The sentence is correct: eat out means to eat at a restaurant."
      }
    ],
    "builds": [
      {
        "sit": "Suggest having dinner at a restaurant tonight. (let us / eat / out / tonight)",
        "t": "Let's eat out tonight.",
        "v": [
          "Let us eat out tonight."
        ]
      },
      {
        "sit": "Ask a visitor to complete this form. (please / fill / in / this form)",
        "t": "Please fill in this form.",
        "v": [
          "Please fill this form in."
        ]
      },
      {
        "sit": "Remind someone to connect the kettle to the socket. (do not / forget / to plug / the kettle / in)",
        "t": "Don't forget to plug the kettle in.",
        "v": [
          "Don't forget to plug in the kettle.",
          "Do not forget to plug the kettle in."
        ]
      },
      {
        "sit": "Say Tari accidentally shut herself outside without keys. (Tari / lock / herself / out)",
        "t": "Tari locked herself out."
      },
      {
        "sit": "Invite a friend to visit briefly after work. (drop / in / after work / if you can)",
        "t": "Drop in after work if you can."
      },
      {
        "sit": "Tell someone not to omit your name. (do not / leave / my name / out)",
        "t": "Don't leave my name out.",
        "v": [
          "Don't leave out my name.",
          "Do not leave my name out."
        ]
      },
      {
        "sit": "Say we left the hotel at noon. (we / check / out / at noon)",
        "t": "We checked out at noon."
      },
      {
        "sit": "Tell someone to draw a line through the wrong date. (cross / out / the wrong date)",
        "t": "Cross out the wrong date.",
        "v": [
          "Cross the wrong date out."
        ]
      }
    ]
  },
  {
    "unit": 139,
    "summaryId": "The particle out has many advanced functions beyond leaving a room: ranging from fires or lights going out (go out, put out), running out of stock (run out of), finding out facts (find out), to solving problems (sort out, work out). Understanding the nuances of each verb + out combination greatly helps with daily conversation and the workplace.",
    "points": [
      {
        "label": "A",
        "headingId": "Extinguishing fires & lights: go out, put out, blow out",
        "ruleId": "Use **go out** when a fire or light goes out by itself (without an object). Use **put out** to extinguish a fire or cigarette, **turn out** to switch off a light, and **blow out** to extinguish a candle by blowing.",
        "examples": [
          "During the thunderstorm, all the street lights suddenly went out.",
          "It took firefighters two hours to put out the brush fire.",
          "Make a wish before you blow out the birthday candles!"
        ]
      },
      {
        "label": "B",
        "headingId": "Three main meanings of work out",
        "ruleId": "**Work out** can mean (1) to do physical exercise, (2) to end or go well (**hope things work out**), or (3) to calculate an amount or find a solution to a problem (**work out the cost**).",
        "examples": [
          "Ethan works out at the neighbourhood gym three mornings a week.",
          "Have you worked out how much each person owes for dinner?",
          "Moving to a new city was scary at first, but everything worked out fine."
        ]
      },
      {
        "label": "C",
        "headingId": "carry out, fall out, find out, hand out, point out",
        "ruleId": "**Carry out** to conduct research, instructions, or investigations; **fall out (with somebody)** to argue until a relationship becomes strained; **find out** to get information; **give / hand out** to distribute; and **point out** to show a fact so that people notice it.",
        "examples": [
          "Researchers carried out a survey of five hundred commuter-line users.",
          "Emma pointed out a small calculation error on page four.",
          "Did you ever find out who sent those anonymous flowers?"
        ]
      },
      {
        "label": "D",
        "headingId": "run out (of), sort out, turn out, try out",
        "ruleId": "**Run out (of ...)** means to run out of supplies; **sort out** to clear up a problem or organize items; **turn out (to be / that ...)** means to turn out to be true in the end; and **try out** to test a new tool, system, or idea.",
        "examples": [
          "We've run out of brown sugar, so I'll buy a packet at the minimarket.",
          "I thought the exam would be awful, but it turned out to be quite fair.",
          "The bakery is trying out a new sourdough recipe this weekend."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "go out (goes out by itself)",
      "leftExample": "The campfire went out because the wood was damp.",
      "rightLabel": "put out (to extinguish)",
      "rightExample": "Campers must put out their fire completely before sleeping.",
      "noteId": "Go out does not take an object because the fire dies by itself, whereas put out requires the object being extinguished."
    },
    "pitfall": {
      "wrong": "Our car nearly ran out petrol on the quiet coastal road.",
      "right": "Our car nearly ran out of petrol on the quiet coastal road.",
      "whyId": "If run out is followed by the item that has run out (petrol, time, patience), you must add the preposition of: run out of something."
    },
    "gaps": [
      {
        "s": "Please put ___ your cigarette — smoking is prohibited on the platform.",
        "a": "out",
        "o": [
          "off",
          "down",
          "away"
        ],
        "e": "Put out is used to put out a cigarette or extinguish a fire."
      },
      {
        "s": "A sudden gust of wind blew the oil lamp ___.",
        "a": "out",
        "o": [
          "off",
          "down",
          "away"
        ],
        "e": "Blow out is used to extinguish a fire or candle by blowing."
      },
      {
        "s": "Can you help me work ___ the total bus fare for fifteen students?",
        "a": "out",
        "o": [
          "up",
          "on",
          "in"
        ],
        "e": "Work out is used to calculate numbers until finding the result."
      },
      {
        "s": "Hospital staff regularly carry ___ fire drills on every ward.",
        "a": "out",
        "o": [
          "on",
          "up",
          "off"
        ],
        "e": "Carry out is used to conduct exercises, surveys, or experiments."
      },
      {
        "s": "Oliver and his business partner fell ___ over how to split the profits.",
        "a": "out",
        "o": [
          "off",
          "down",
          "away"
        ],
        "e": "Fall out (with somebody) is used for arguing until a relationship becomes strained."
      },
      {
        "s": "Could you find ___ what time the last ferry leaves Merak harbour?",
        "a": "out",
        "o": [
          "up",
          "on",
          "in"
        ],
        "e": "Find out is used to discover unknown information."
      },
      {
        "s": "The invigilator handed ___ the question booklets five minutes before nine.",
        "a": "out",
        "o": [
          "in",
          "off",
          "up"
        ],
        "e": "Hand out / give out is used to distribute sheets to each participant."
      },
      {
        "s": "Thank goodness our accountant pointed ___ the duplicate invoice before we paid.",
        "a": "out",
        "o": [
          "at",
          "up",
          "to"
        ],
        "e": "Point out is used to draw attention to a fact."
      },
      {
        "s": "Hurry up — we're running ___ of time to catch the airport train!",
        "a": "out",
        "o": [
          "off",
          "away",
          "down"
        ],
        "e": "Run out of is used for running out of time or stock."
      },
      {
        "s": "Give me ten minutes to sort ___ this tangle of charger cables.",
        "a": "out",
        "o": [
          "up",
          "off",
          "in"
        ],
        "e": "Sort out is used to clear up or resolve a mess."
      },
      {
        "s": "The stranger sitting beside me on the plane turned ___ to be my cousin's lecturer!",
        "a": "out",
        "o": [
          "up",
          "on",
          "in"
        ],
        "e": "Turn out to be is used to state a surprising fact revealed at the end."
      },
      {
        "s": "Let's try ___ the new video-editing software before buying a licence.",
        "a": "out",
        "o": [
          "on",
          "in",
          "up"
        ],
        "e": "Try out is used to test software or machines (whereas try on is for clothing)."
      },
      {
        "c": "Nobody touched the switch, yet the room became pitch-black.",
        "s": "All the lights in our neighbourhood ___ at midnight.",
        "a": "went out",
        "o": [
          "put out",
          "turned out them",
          "blew off"
        ],
        "e": "A light that goes out by itself due to a power outage is expressed as go out (past tense: went out)."
      },
      {
        "s": "Lara likes to work ___ for forty minutes before starting her morning shift.",
        "a": "out",
        "o": [
          "up",
          "on",
          "in"
        ],
        "e": "To exercise regularly is expressed as work out."
      }
    ],
    "fixes": [
      {
        "w": "We've run out milk, so we'll have black coffee this morning.",
        "r": "We've run out of milk, so we'll have black coffee this morning.",
        "e": "Add of before the noun milk: run out of milk."
      },
      {
        "w": "Firefighters used foam to put out the engine fire quickly.",
        "r": "Firefighters used foam to put out the engine fire quickly.",
        "e": "The sentence is correct: put out means to extinguish a fire."
      },
      {
        "w": "Let's try on this new espresso machine in the pantry.",
        "r": "Let's try out this new espresso machine in the pantry.",
        "e": "Use try out to test the function of a tool or machine (try on is only for clothing or shoes)."
      },
      {
        "w": "The rumour about the factory closing turned out to be false.",
        "r": "The rumour about the factory closing turned out to be false.",
        "e": "The sentence is correct using the turn out to be pattern."
      },
      {
        "w": "Have the technicians sorted up the audio glitch yet?",
        "r": "Have the technicians sorted out the audio glitch yet?",
        "e": "Use sort out to resolve a technical problem, not sort up."
      },
      {
        "w": "Scientists carried out water-quality tests along the river.",
        "r": "Scientists carried out water-quality tests along the river.",
        "e": "The sentence is correct: carry out tests."
      },
      {
        "w": "Over a tiny misunderstanding, the two cousins fell off and stopped speaking.",
        "r": "Over a tiny misunderstanding, the two cousins fell out and stopped speaking.",
        "e": "Fall out, not fall off, is used for having a dispute and stopping being friends."
      },
      {
        "w": "I still haven't worked out how the cat opened the cupboard.",
        "r": "I still haven't worked out how the cat opened the cupboard.",
        "e": "The sentence is correct: work out means to solve a puzzle or figure out a way."
      }
    ],
    "builds": [
      {
        "sit": "Say we have no more printer paper left. (we / have / run / out / printer paper)",
        "t": "We've run out of printer paper.",
        "v": [
          "We have run out of printer paper."
        ]
      },
      {
        "sit": "Ask someone to check when the museum closes. (can / you / find / out / when it closes)",
        "t": "Can you find out when it closes?"
      },
      {
        "sit": "Say the power failed and the lamps stopped shining. (suddenly / all the lamps / go / out)",
        "t": "Suddenly all the lamps went out."
      },
      {
        "sit": "Tell hikers to extinguish the campfire completely. (put / out / the campfire / completely)",
        "t": "Put out the campfire completely.",
        "v": [
          "Put the campfire out completely."
        ]
      },
      {
        "sit": "Say the forecast looked bad, but the weather became sunny. (the weather / turn / out / nice)",
        "t": "The weather turned out nice."
      },
      {
        "sit": "Say IT will resolve the login issue soon. (IT / will / sort / out / the login issue)",
        "t": "IT will sort out the login issue.",
        "v": [
          "IT will sort the login issue out."
        ]
      },
      {
        "sit": "Say Daniel exercises at home every Tuesday. (Daniel / work / out / at home / every Tuesday)",
        "t": "Daniel works out at home every Tuesday."
      },
      {
        "sit": "Say Maya noticed a typo on the poster. (Maya / point / out / a typo)",
        "t": "Maya pointed out a typo."
      }
    ]
  },
  {
    "unit": 140,
    "summaryId": "The particles on and off govern four highly productive daily meaning groups: turning appliances on/off (turn on/off, go off), scheduling events (put off vs call off), wearing/removing clothing (put on, try on, take off), and departures (set off, take off, see off).",
    "points": [
      {
        "label": "A",
        "headingId": "Appliances, music & alarms: turn on/off, put on, go off",
        "ruleId": "Use **turn / switch on** and **turn / switch off** for electricity or machines, and **put on** to play music or boil water (**put the kettle on**). Remember that **go off** for an alarm means to ring loudly, while for a light it means to turn off.",
        "examples": [
          "Shall I put some relaxing acoustic music on while we cook?",
          "My phone alarm went off at five, and I jumped straight out of bed."
        ]
      },
      {
        "label": "B",
        "headingId": "Events & plans: go on, put off, call off",
        "ruleId": "**Go on** means happening currently (**What's going on?**). Clearly distinguish: **put something off** (or **put off doing something**) means to delay to another time, whereas **call something off** means to cancel an event altogether.",
        "examples": [
          "There's a crowd outside the lobby — do you know what's going on?",
          "We had to put off our garden barbecue until next Sunday.",
          "Organisers called off the sailing regatta due to gale-force winds."
        ]
      },
      {
        "label": "C",
        "headingId": "Clothing & weight: put on, try on, take off",
        "ruleId": "Use **put on** for wearing clothes/glasses/seatbelts as well as **put on weight** (gain weight). Use **try on** when testing clothing sizes in a store, and **take off** when removing them.",
        "examples": [
          "Can I try on these running shoes in size forty-two?",
          "I always put on a couple of kilos during the Lebaran holidays."
        ]
      },
      {
        "label": "D",
        "headingId": "Departures: be off, set off, take off, see somebody off",
        "ruleId": "**Be off (to ...)** means leaving soon; **set off** means to start a journey; **take off** means to lift off (for airplanes); and **see somebody off** means to accompany someone to the station/airport to say goodbye.",
        "examples": [
          "We set off from Bandung at dawn to beat the weekend traffic.",
          "Her whole family came to Soekarno-Hatta Airport to see her off.",
          "Fasten your seatbelt — our plane is about to take off."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "put off (to delay)",
      "leftExample": "They put off the match until Thursday because of rain.",
      "rightLabel": "call off (to cancel)",
      "rightExample": "They called off the match completely and refunded all tickets.",
      "noteId": "Put off reschedules an event to a new time (postpone), while call off cancels the event entirely so it will not take place (cancel)."
    },
    "pitfall": {
      "wrong": "Don't put off to renew your passport until the last week.",
      "right": "Don't put off renewing your passport until the last week.",
      "whyId": "When followed by a verb, put off must use the -ing form (put off doing something), never to + V1."
    },
    "gaps": [
      {
        "c": "The meeting hasn't been cancelled — just moved from Monday to Wednesday.",
        "s": "Management decided to ___ the budget review until Wednesday.",
        "a": "put off",
        "o": [
          "call off",
          "take off",
          "set off"
        ],
        "e": "Rescheduling an event to another day without canceling uses put off."
      },
      {
        "c": "The lead singer lost his voice completely and no replacement date was set.",
        "s": "Sadly, the promoter had to ___ tonight's concert.",
        "a": "call off",
        "o": [
          "put off",
          "turn off",
          "see off"
        ],
        "e": "Canceling an event completely uses call off."
      },
      {
        "s": "A car alarm ___ outside our hotel window at three in the morning.",
        "a": "went off",
        "o": [
          "went on",
          "put on",
          "took off"
        ],
        "e": "An alarm that suddenly goes off uses go off (past tense: went off)."
      },
      {
        "s": "Why are police cars blocking the avenue? What's going ___?",
        "a": "on",
        "o": [
          "off",
          "up",
          "out"
        ],
        "e": "Asking what is happening uses What's going on?"
      },
      {
        "s": "Never put ___ going to the dentist when you already feel a toothache.",
        "a": "off",
        "o": [
          "on",
          "out",
          "away"
        ],
        "e": "Procrastinating on an action uses put off doing something."
      },
      {
        "s": "It's chilly in the mountain cabin — put ___ a fleece sweater.",
        "a": "on",
        "o": [
          "off",
          "up",
          "in"
        ],
        "e": "Wearing clothes uses put on."
      },
      {
        "s": "Where is the fitting room? I'd like to try these trousers ___.",
        "a": "on",
        "o": [
          "out",
          "up",
          "in"
        ],
        "e": "Trying on clothes to check the size fit uses try something on."
      },
      {
        "s": "Since quitting sugary drinks, Hendra hasn't put ___ any extra weight.",
        "a": "on",
        "o": [
          "up",
          "in",
          "off"
        ],
        "e": "Gaining weight uses the fixed expression put on weight."
      },
      {
        "s": "If we want to reach Cirebon before noon, we should set ___ by six.",
        "a": "off",
        "o": [
          "on",
          "up",
          "back"
        ],
        "e": "Starting a journey uses set off."
      },
      {
        "s": "Our flight to Denpasar took ___ twenty minutes behind schedule.",
        "a": "off",
        "o": [
          "on",
          "up",
          "away"
        ],
        "e": "An airplane taking off into the air uses take off."
      },
      {
        "s": "Let's walk to platform two to see Grandma ___ before her train departs.",
        "a": "off",
        "o": [
          "out",
          "away",
          "on"
        ],
        "e": "Seeing someone off at a station/airport uses see somebody off."
      },
      {
        "s": "Anyway, it's past five — I'm ___ home now. See you tomorrow!",
        "a": "off",
        "o": [
          "on",
          "out",
          "up"
        ],
        "e": "Saying goodbye before leaving for a place uses I'm off (home / to Makassar)."
      },
      {
        "s": "Without saying a single word, the cyclist got on his bike and rode ___.",
        "a": "off",
        "o": [
          "out",
          "up",
          "in"
        ],
        "e": "Leaving a place by bicycle uses ride off."
      },
      {
        "s": "Remember to switch ___ the iron before leaving the laundry room.",
        "a": "off",
        "o": [
          "out",
          "away",
          "down"
        ],
        "e": "Cutting off the electrical power of an electronic device uses switch off / turn off."
      }
    ],
    "fixes": [
      {
        "w": "Stop putting off to clean out your email inbox!",
        "r": "Stop putting off cleaning out your email inbox!",
        "e": "Use the -ing form after put off: put off cleaning."
      },
      {
        "w": "I tried on two batik shirts, and the navy one fitted perfectly.",
        "r": "I tried on two batik shirts, and the navy one fitted perfectly.",
        "e": "The sentence is correct: try on is used when trying on clothing sizes."
      },
      {
        "w": "The outdoor screening was called out because of lightning.",
        "r": "The outdoor screening was called off because of lightning.",
        "e": "Canceling an event uses call off (passive: be called off), not call out."
      },
      {
        "w": "What time did the hikers set off from base camp?",
        "r": "What time did the hikers set off from base camp?",
        "e": "The sentence is correct: set off means to depart and start a journey."
      },
      {
        "w": "My smoke detector went on when I burnt the toast.",
        "r": "My smoke detector went off when I burnt the toast.",
        "e": "An alarm that rings loudly uses go off (went off), not go on."
      },
      {
        "w": "Both my parents came to Gambir Station to see me off.",
        "r": "Both my parents came to Gambir Station to see me off.",
        "e": "The sentence is correct with the see somebody off pattern."
      },
      {
        "w": "Since working from home, I've put up three kilos.",
        "r": "Since working from home, I've put on three kilos.",
        "e": "Gaining weight is expressed with put on weight / kilos, not put up."
      },
      {
        "w": "Take your wet jacket off and hang it near the balcony.",
        "r": "Take your wet jacket off and hang it near the balcony.",
        "e": "The sentence is correct: take something off to remove clothing."
      }
    ],
    "builds": [
      {
        "sit": "Say they postponed the wedding until October. (they / put / off / the wedding / until October)",
        "t": "They put off the wedding until October."
      },
      {
        "sit": "Say the referee cancelled the game due to fog. (the referee / call / off / the game)",
        "t": "The referee called off the game.",
        "v": [
          "The referee called the game off."
        ]
      },
      {
        "sit": "Ask if you may test these sandals for size. (can / I / try / on / these sandals)",
        "t": "Can I try on these sandals?",
        "v": [
          "Can I try these sandals on?"
        ]
      },
      {
        "sit": "Say your alarm rang at half past four. (my alarm / go / off / at four-thirty)",
        "t": "My alarm went off at four-thirty."
      },
      {
        "sit": "Say the plane left the runway smoothly. (the plane / take / off / smoothly)",
        "t": "The plane took off smoothly."
      },
      {
        "sit": "Say we started our road trip before sunrise. (we / set / off / before sunrise)",
        "t": "We set off before sunrise."
      },
      {
        "sit": "Say Sari went to the airport to wave goodbye to Daniel. (Sari / see / Daniel / off / at the airport)",
        "t": "Sari saw Daniel off at the airport."
      },
      {
        "sit": "Tell someone not to delay replying to the client. (do not / put / off / replying)",
        "t": "Don't put off replying.",
        "v": [
          "Do not put off replying."
        ]
      }
    ]
  },
  {
    "unit": 141,
    "summaryId": "The second group, \"on\" and \"off\", focuses on the continuity of an action (go on, carry on, keep on), progress and social relationships (get on with), and a range of expressive meanings with \"off\" such as falling asleep (doze off), showing off (show off), scolding (tell off), and discouraging someone (put somebody off).",
    "points": [
      {
        "label": "A",
        "headingId": "Continuing an activity: go on, carry on, keep on",
        "ruleId": "Use **go on** or **carry on (+ -ing)** to continue doing something (**carry on working**; also **carry on with something**). Use **keep (on) + -ing** if the action happens repeatedly or continuously.",
        "examples": [
          "Even after the lights flickered, the pianist carried on playing.",
          "Why does Ardi keep on checking his phone every thirty seconds?",
          "We stopped at a rest area for coffee and then drove on."
        ]
      },
      {
        "label": "B",
        "headingId": "Three functions of get on",
        "ruleId": "**Get on** by itself asks about progress/development (**How are you getting on?**). **Get on (well) with somebody** means having a good relationship with someone, while **get on with something** means resuming work that needs to be done.",
        "examples": [
          "How is your younger sister getting on in her new pharmacy course?",
          "Thankfully, Novi gets on really well with her mother-in-law.",
          "Break time is over — let's get on with packing these orders."
        ]
      },
      {
        "label": "C",
        "headingId": "doze/drop off, finish off, go off, rip off, show off, tell off, put off",
        "ruleId": "**Doze / drop / nod off** means falling asleep unintentionally; **finish off** means finishing the very last part; **go off something** means losing interest or taste for something; **rip somebody off** means charging an unfair price; **show off** means showing off; **tell somebody off** means scolding someone; and **put somebody off (-ing)** means making someone reluctant or distracted.",
        "examples": [
          "Grandpa dozed off on the sofa halfway through the evening news.",
          "Two hundred thousand rupiah for bottled water? You got ripped off!",
          "The long queue outside the ramen shop put us off going in."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "get on with somebody",
      "leftExample": "Liam gets on well with everyone in the studio.",
      "rightLabel": "get on with something",
      "rightExample": "Stop chatting and get on with your lab report.",
      "noteId": "Followed by a person, get on with means to have a good relationship; followed by a task, get on with means to focus on continuing the work."
    },
    "pitfall": {
      "wrong": "If we carry on to spend at this rate, our budget won't last.",
      "right": "If we carry on spending at this rate, our budget won't last.",
      "whyId": "For the meaning of \"continuing to do the same thing\", go on, carry on, and keep on must be followed by the -ing form (spending), not to + V1."
    },
    "gaps": [
      {
        "s": "Please carry ___ eating — don't wait for me to finish my call.",
        "a": "on",
        "o": [
          "off",
          "up",
          "out"
        ],
        "e": "Continuing an ongoing activity uses carry on + -ing."
      },
      {
        "s": "If you keep ___ scratching that mosquito bite, it'll get infected.",
        "a": "on",
        "o": [
          "off",
          "up",
          "in"
        ],
        "e": "Doing something repeatedly uses keep on + -ing."
      },
      {
        "s": "How did you get ___ in your driving test this afternoon?",
        "a": "on",
        "o": [
          "off",
          "out",
          "up"
        ],
        "e": "Asking about someone's results or progress uses get on."
      },
      {
        "s": "Our two cats didn't like each other at first, but now they get ___ fine.",
        "a": "on",
        "o": [
          "off",
          "up",
          "over"
        ],
        "e": "Living in harmony or getting along with one another uses get on (well)."
      },
      {
        "s": "I have twenty essays to mark tonight, so I really must get on ___ them.",
        "a": "with",
        "o": [
          "to",
          "for",
          "at"
        ],
        "e": "Continuing delayed work uses get on with something."
      },
      {
        "s": "The lecture hall was so warm that several students nodded ___.",
        "a": "off",
        "o": [
          "on",
          "out",
          "down"
        ],
        "e": "Dozing off briefly until falling asleep uses nod off / doze off / drop off."
      },
      {
        "s": "There's only one slice of martabak left — would you like to finish it ___?",
        "a": "off",
        "o": [
          "up",
          "out",
          "on"
        ],
        "e": "Finishing the last part of food or a task uses finish something off."
      },
      {
        "c": "I used to drink sweet iced coffee every day, but now the smell makes me feel sick.",
        "s": "I've completely gone ___ sweet iced coffee lately.",
        "a": "off",
        "o": [
          "out",
          "away",
          "down"
        ],
        "e": "Stopping liking something previously liked uses go off something (BrE)."
      },
      {
        "s": "Check the meter fare carefully so dishonest drivers don't rip you ___.",
        "a": "off",
        "o": [
          "out",
          "up",
          "away"
        ],
        "e": "Charging an unreasonable price uses rip somebody off."
      },
      {
        "s": "Reza bought a noisy sports exhaust just to show ___ in front of his friends.",
        "a": "off",
        "o": [
          "on",
          "up",
          "out"
        ],
        "e": "Showing off to be admired by others uses show off."
      },
      {
        "s": "Our teacher told us ___ for giggling during the flag ceremony.",
        "a": "off",
        "o": [
          "out",
          "down",
          "on"
        ],
        "e": "Scolding someone for doing something wrong uses tell somebody off."
      },
      {
        "s": "Don't let one harsh review put you ___ submitting your short story.",
        "a": "off",
        "o": [
          "out",
          "down",
          "away"
        ],
        "e": "Discouraging or dampening someone's spirit uses put somebody off doing something."
      },
      {
        "s": "Don't stand right behind me while I'm typing — you're putting me ___!",
        "a": "off",
        "o": [
          "out",
          "down",
          "on"
        ],
        "e": "Distracting someone's concentration uses put somebody off."
      },
      {
        "s": "Despite the heavy drizzle, both teams played ___ until the final whistle.",
        "a": "on",
        "o": [
          "off",
          "out",
          "up"
        ],
        "e": "Continuing to play without stopping uses play on."
      }
    ],
    "fixes": [
      {
        "w": "Why does she keep on to ask the exact same question?",
        "r": "Why does she keep on asking the exact same question?",
        "e": "After keep on, you must use the -ing verb form (asking)."
      },
      {
        "w": "Do you get on well with the people in your dormitory?",
        "r": "Do you get on well with the people in your dormitory?",
        "e": "The sentence is correct: get on well with somebody."
      },
      {
        "w": "I was so exhausted on the commuter train that I dozed out.",
        "r": "I was so exhausted on the commuter train that I dozed off.",
        "e": "Falling asleep unintentionally uses doze off (or drop off / nod off), not doze out."
      },
      {
        "w": "The steep parking fee put shoppers off visiting the new mall.",
        "r": "The steep parking fee put shoppers off visiting the new mall.",
        "e": "The sentence is correct with the pattern put somebody off doing something."
      },
      {
        "w": "Stop showing up with your new watch — nobody is impressed!",
        "r": "Stop showing off with your new watch — nobody is impressed!",
        "e": "Acting boastfully uses show off (whereas show up means to arrive/appear)."
      },
      {
        "w": "Tourists often get ripped off at unofficial ticket booths.",
        "r": "Tourists often get ripped off at unofficial ticket booths.",
        "e": "The sentence is correct: get ripped off means being charged unfairly/too much."
      },
      {
        "w": "Dad told my brother out for leaving the freezer door open.",
        "r": "Dad told my brother off for leaving the freezer door open.",
        "e": "Scolding a child/someone for a mistake uses tell somebody off."
      },
      {
        "w": "Let's finish off the rest of this soup so nothing goes to waste.",
        "r": "Let's finish off the rest of this soup so nothing goes to waste.",
        "e": "The sentence is correct: finish off means finishing the last remaining part."
      }
    ],
    "builds": [
      {
        "sit": "Tell your team to continue working quietly. (please / carry / on / working / quietly)",
        "t": "Please carry on working quietly."
      },
      {
        "sit": "Say Sari has a great relationship with her flatmates. (Sari / get / on / well / with her flatmates)",
        "t": "Sari gets on well with her flatmates."
      },
      {
        "sit": "Say you fell asleep unintentionally during the movie. (I / doze / off / during the movie)",
        "t": "I dozed off during the movie."
      },
      {
        "sit": "Say the smell of durian made him lose his appetite. (the smell / put / him / off / eating)",
        "t": "The smell put him off eating."
      },
      {
        "sit": "Tell a friend not to boast all the time. (stop / showing / off / all the time)",
        "t": "Stop showing off all the time."
      },
      {
        "sit": "Say the souvenir stall overcharged us badly. (the souvenir stall / rip / us / off)",
        "t": "The souvenir stall ripped us off."
      },
      {
        "sit": "Say you must resume writing your thesis now. (I / must / get / on / with my thesis)",
        "t": "I must get on with my thesis."
      },
      {
        "sit": "Say Mother scolded Daniel for lying. (Mother / tell / Daniel / off / for lying)",
        "t": "Mother told Daniel off for lying."
      }
    ]
  },
  {
    "unit": 142,
    "summaryId": "The particles up and down not only indicate physical up-and-down movement (put up vs take down, pick up vs put down), but also changes in intensity and reduction (turn down, slow down, cut down on). In addition, master important idiomatic meanings like turn down (to refuse), let down (to disappoint), and write down (to take notes).",
    "points": [
      {
        "label": "A",
        "headingId": "Up & down pairs: put up / take down, pick up / put down, turn up / down",
        "ruleId": "**Put something up** means to hang something on a wall or pole (or to raise prices), while the opposite **take something down** means to take it down. **Pick up** means to lift something from the ground, while the opposite **put down** means to put it back down; **turn up** means to turn up the volume or temperature, while the opposite **turn down** means to turn it down.",
        "examples": [
          "Once the festival ended, volunteers took down all the colourful banners.",
          "Put those heavy grocery bags down before you strain your back.",
          "Could you turn the air conditioner down a bit? It's freezing in here."
        ]
      },
      {
        "label": "B",
        "headingId": "Demolishing, slowing down & reducing: knock down, calm down, cut down on",
        "ruleId": "Use **knock / blow / cut / burn down** for buildings or trees that collapse or are destroyed. Use **slow down**, **calm (somebody) down**, and **cut down on something** (to reduce consumption or spending).",
        "examples": [
          "The old cinema on the corner was knocked down to build a park.",
          "Take a deep breath and calm down before explaining what happened.",
          "My doctor advised me to cut down on salty snacks and late-night coffee."
        ]
      },
      {
        "label": "C",
        "headingId": "break down, close down, let down, turn down, write down",
        "ruleId": "**Break down** means a machine breaks down or negotiations fail; **close / shut down** means to close permanently; **let somebody down** means to disappoint someone who counts on us; **turn somebody/something down** means to reject an offer or proposal; and **write something down** means to take notes on paper.",
        "examples": [
          "Why did Laras turn down such a generous job offer in Singapore?",
          "You promised to help me move house — please don't let me down!",
          "Write down the booking code before your phone battery dies."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "turn down (to refuse)",
      "leftExample": "The bank turned down his application for a business loan.",
      "rightLabel": "let down (to disappoint)",
      "rightExample": "I'm counting on your support tomorrow — don't let me down.",
      "noteId": "Turn down means to refuse an application or offer (refuse/reject), whereas let down means to disappoint someone's trust (disappoint)."
    },
    "pitfall": {
      "wrong": "I'm trying to cut down fried food this month.",
      "right": "I'm trying to cut down on fried food this month.",
      "whyId": "If followed by a noun whose consumption is being reduced, add the preposition on: cut down on something."
    },
    "gaps": [
      {
        "s": "New Year is over, so it's time to take ___ the paper lanterns in the lobby.",
        "a": "down",
        "o": [
          "off",
          "out",
          "away"
        ],
        "e": "Taking down decorations or posters from a wall or ceiling uses take something down."
      },
      {
        "s": "Sofia bent ___ and picked up the coin that had rolled under the bench.",
        "a": "down",
        "o": [
          "up",
          "off",
          "out"
        ],
        "e": "Bending your body downward uses bend down."
      },
      {
        "s": "The radio is barely audible — could you turn it ___ a little?",
        "a": "up",
        "o": [
          "on",
          "in",
          "over"
        ],
        "e": "Turning up the volume uses turn something up."
      },
      {
        "c": "The salary offered was lower than what he currently earns.",
        "s": "After thinking it over, Ethan decided to ___ the job offer.",
        "a": "turn down",
        "o": [
          "let down",
          "take down",
          "close down"
        ],
        "e": "Declining a job offer or invitation uses turn something down."
      },
      {
        "c": "Her teammates trusted her to attend the final rehearsal, and she kept her word.",
        "s": "Emma worked hard because she didn't want to ___ her team.",
        "a": "let down",
        "o": [
          "turn down",
          "knock down",
          "put down"
        ],
        "e": "Disappointing someone who relies on us uses let somebody down (here the base form after to: let down — or let her team down)."
      },
      {
        "s": "To save money for a laptop, Ryan is cutting down ___ impulse online shopping.",
        "a": "on",
        "o": [
          "of",
          "with",
          "from"
        ],
        "e": "Reducing a habit or expenses uses the three-word phrasal verb cut down on."
      },
      {
        "s": "Sharp bend ahead! Slow ___ before entering the wet tunnel.",
        "a": "down",
        "o": [
          "off",
          "out",
          "back"
        ],
        "e": "Reducing the speed of a vehicle uses slow down."
      },
      {
        "s": "That family-run noodle shop on Jalan Sabang closed ___ after forty years.",
        "a": "down",
        "o": [
          "off",
          "out",
          "away"
        ],
        "e": "A shop or business that stops operating permanently uses close down / shut down."
      },
      {
        "s": "Always write ___ important passwords in a safe place offline.",
        "a": "down",
        "o": [
          "up",
          "on",
          "in"
        ],
        "e": "Recording information on paper uses write something down."
      },
      {
        "s": "Peace talks between the two unions broke ___ without any agreement.",
        "a": "down",
        "o": [
          "off",
          "out",
          "up"
        ],
        "e": "Negotiations that fail to reach an agreement are stated as break down."
      },
      {
        "s": "Tragically, the historic wooden pavilion burnt ___ in 1995.",
        "a": "down",
        "o": [
          "up",
          "out",
          "off"
        ],
        "e": "A building that burns down completely until it collapses uses burn down."
      },
      {
        "s": "It took twenty minutes to calm the frightened toddler ___.",
        "a": "down",
        "o": [
          "off",
          "out",
          "up"
        ],
        "e": "Calming someone who is panicking or crying uses calm somebody down."
      },
      {
        "s": "Look — we're putting ___ a framed batik cloth on the living-room wall.",
        "a": "up",
        "o": [
          "on",
          "in",
          "down"
        ],
        "e": "Hanging a display on a wall uses put something up."
      },
      {
        "s": "A careless scooter rider nearly knocked an elderly pedestrian ___.",
        "a": "down",
        "o": [
          "off",
          "out",
          "away"
        ],
        "e": "Hitting a pedestrian so they fall uses knock somebody down (or over)."
      }
    ],
    "fixes": [
      {
        "w": "I really need to cut down sugary drinks this semester.",
        "r": "I really need to cut down on sugary drinks this semester.",
        "e": "Add the preposition on after cut down before a noun."
      },
      {
        "w": "She turned down the invitation because she had a fever.",
        "r": "She turned down the invitation because she had a fever.",
        "e": "The sentence is correct: turn down means to politely decline an invitation."
      },
      {
        "w": "Please don't turn me down — you promised you would help me!",
        "r": "Please don't let me down — you promised you would help me!",
        "e": "Asking someone not to break a promise uses let me down, not turn me down."
      },
      {
        "w": "Let me write your phone number down before I forget it.",
        "r": "Let me write your phone number down before I forget it.",
        "e": "The sentence is correct: write something down means to take notes."
      },
      {
        "w": "Several billboards were blown off by last night's storm? No — two big mango trees were blown off.",
        "r": "Several billboards were blown off by last night's storm? No — two big mango trees were blown down.",
        "e": "A tree that falls over due to strong winds uses blow down (passive: be blown down)."
      },
      {
        "w": "Two textile factories in the district shut down last year.",
        "r": "Two textile factories in the district shut down last year.",
        "e": "The sentence is correct: shut down / close down means to close permanently."
      },
      {
        "w": "Could you take off that old calendar from the kitchen wall?",
        "r": "Could you take down that old calendar from the kitchen wall?",
        "e": "Lowering or taking down an object hanging on a wall uses take down."
      },
      {
        "w": "Slow down! The road surface is slippery after the rain.",
        "r": "Slow down! The road surface is slippery after the rain.",
        "e": "The sentence is correct."
      }
    ],
    "builds": [
      {
        "sit": "Say Ardi rejected the transfer offer. (Ardi / turn / down / the transfer offer)",
        "t": "Ardi turned down the transfer offer."
      },
      {
        "sit": "Promise that you will not disappoint your parents. (I / will / never / let / my parents / down)",
        "t": "I'll never let my parents down.",
        "v": [
          "I will never let my parents down."
        ]
      },
      {
        "sit": "Say you are reducing your daily caffeine intake. (I / be / cutting / down / on caffeine)",
        "t": "I'm cutting down on caffeine.",
        "v": [
          "I am cutting down on caffeine."
        ]
      },
      {
        "sit": "Tell someone to note the address on paper. (write / down / the address / carefully)",
        "t": "Write down the address carefully.",
        "v": [
          "Write the address down carefully."
        ]
      },
      {
        "sit": "Ask someone to lower the speaker volume. (could / you / turn / down / the speaker)",
        "t": "Could you turn down the speaker?",
        "v": [
          "Could you turn the speaker down?"
        ]
      },
      {
        "sit": "Say that old bookstore closed permanently in May. (that old bookstore / close / down / in May)",
        "t": "That old bookstore closed down in May."
      },
      {
        "sit": "Tell a nervous friend to relax first. (please / calm / down / first)",
        "t": "Please calm down first."
      },
      {
        "sit": "Ask someone to remove the notice from the board. (please / take / down / that old notice)",
        "t": "Please take down that old notice.",
        "v": [
          "Please take that old notice down."
        ]
      }
    ]
  },
  {
    "unit": 143,
    "summaryId": "The first part on phrasal verbs with \"up\" covers meanings related to approaching or catching up (come up to, catch up with), starting a business or hobby (set up, take up), growing up versus raising a child (grow up vs bring up), as well as completion or stopping (tidy up, wash up, give up, end up).",
    "points": [
      {
        "label": "A",
        "headingId": "Approaching & catching up: come/walk up to, catch/keep up with",
        "ruleId": "**Go / come / walk up to somebody** means to walk towards someone. **Catch up (with ...)** means to reach someone by going faster, while **keep up (with ...)** means to continue moving or progressing at the same rate.",
        "examples": [
          "A polite stranger walked up to me and pointed at my dropped scarf.",
          "Go ahead to the gate — I'll catch up with you after buying water."
        ]
      },
      {
        "label": "B",
        "headingId": "Starting something: set up, take up, fix up",
        "ruleId": "Use **set up** to establish a business, organization, system, or website; **take up** to start a new hobby or sport; and **fix up** to arrange a meeting (**fix up a meeting**).",
        "examples": [
          "Two college friends set up an eco-friendly refill business in Bandung.",
          "My mother took up watercolour painting after she retired."
        ]
      },
      {
        "label": "C",
        "headingId": "grow up vs bring up; clean / clear / tidy up",
        "ruleId": "**Grow up** means to mature into an adult (no object). Conversely, **bring up a child** means to raise and educate a child (often in the passive voice: **be brought up**). To clean until neat, use **clean / clear / tidy up** (weather **clear up** = to become bright).",
        "examples": [
          "Liam was born in Kupang, but he grew up in Yogyakarta.",
          "She was brought up by her grandparents to value honesty above all.",
          "Hopefully the sky will clear up before our afternoon boat tour."
        ]
      },
      {
        "label": "D",
        "headingId": "wash up, give up, end up, make up, take up (space/time)",
        "ruleId": "**Wash up** means to wash dishes; **give up (+ -ing)** means to surrender or stop a habit; **end up (somewhere / -ing)** means to finish in an unexpected place or situation; **make up** means to form a portion of a whole; and **take up** means to consume space or time.",
        "examples": [
          "We took the wrong toll exit and ended up in Bekasi!",
          "Answering routine emails takes up almost two hours of my morning.",
          "Freelancers make up nearly a third of the coworking space's members."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "grow up (to mature)",
      "leftExample": "Where did your father grow up?",
      "rightLabel": "bring up (to raise a child)",
      "rightExample": "My parents brought up four children in a small townhouse.",
      "noteId": "Grow up happens naturally as a child ages (no object), whereas bring up is done by parents or guardians to a child."
    },
    "pitfall": {
      "wrong": "After his parents passed away, his uncle grew him up.",
      "right": "After his parents passed away, his uncle brought him up.",
      "whyId": "Grow up can never take a person as an object; to mean raising someone, use bring somebody up."
    },
    "gaps": [
      {
        "s": "A lost tourist came ___ to us outside the museum and asked for the bus stop.",
        "a": "up",
        "o": [
          "on",
          "in",
          "off"
        ],
        "e": "Approaching someone uses come / walk / go up to somebody."
      },
      {
        "s": "After missing a week of lectures due to flu, Sari worked hard to catch ___ with her class.",
        "a": "up",
        "o": [
          "on",
          "in",
          "out"
        ],
        "e": "Catching up on missed lessons uses catch up with."
      },
      {
        "s": "At twenty-six, Hendra set ___ his own architecture studio in Surabaya.",
        "a": "up",
        "o": [
          "on",
          "out",
          "in"
        ],
        "e": "Founding a company or studio uses set up."
      },
      {
        "s": "My knee can't handle running any more, so I've taken ___ swimming instead.",
        "a": "up",
        "o": [
          "on",
          "in",
          "over"
        ],
        "e": "Starting a new sport or hobby uses take up."
      },
      {
        "c": "She spent her whole childhood in Bukittinggi.",
        "s": "Although Mentari works in Jakarta now, she ___ in West Sumatra.",
        "a": "grew up",
        "o": [
          "brought up",
          "grew her up",
          "took up"
        ],
        "e": "Growing up uses the active form without an object: grew up."
      },
      {
        "c": "Her parents taught her to speak both Javanese and Indonesian at home.",
        "s": "Ratna was ___ in a bilingual household.",
        "a": "brought up",
        "o": [
          "grown up",
          "set up",
          "taken up"
        ],
        "e": "Being raised by a family uses the passive form be brought up."
      },
      {
        "s": "Don't give ___ trying just because your first prototype failed!",
        "a": "up",
        "o": [
          "in",
          "off",
          "away"
        ],
        "e": "Stopping an effort or surrendering uses give up (+ -ing)."
      },
      {
        "s": "We couldn't find a taxi after midnight and ended ___ walking back to the hostel.",
        "a": "up",
        "o": [
          "in",
          "out",
          "off"
        ],
        "e": "Ending up doing something unplanned uses end up + -ing."
      },
      {
        "s": "This wooden dining table takes ___ far too much space in our tiny flat.",
        "a": "up",
        "o": [
          "on",
          "in",
          "out"
        ],
        "e": "Taking up space or time uses take up space/time."
      },
      {
        "s": "Domestic travellers make ___ eighty percent of the island's hotel guests.",
        "a": "up",
        "o": [
          "out",
          "on",
          "in"
        ],
        "e": "Making up a part or percentage of a total uses make up."
      },
      {
        "s": "Since I cooked dinner tonight, is it fair if you wash ___?",
        "a": "up",
        "o": [
          "out",
          "off",
          "down"
        ],
        "e": "Washing dishes and cutlery after a meal uses wash up."
      },
      {
        "s": "Everyone must tidy ___ their workbench before leaving the art studio.",
        "a": "up",
        "o": [
          "out",
          "on",
          "off"
        ],
        "e": "Tidying a messy place uses tidy up / clear up / clean up."
      },
      {
        "s": "It poured all morning, but the rain finally cleared ___ around two o'clock.",
        "a": "up",
        "o": [
          "out",
          "off",
          "on"
        ],
        "e": "Cloudy or rainy weather gradually becoming clear is expressed with clear up."
      },
      {
        "s": "Let's fix ___ a quick video call next Tuesday to finalise the budget.",
        "a": "up",
        "o": [
          "on",
          "in",
          "out"
        ],
        "e": "Arranging a meeting schedule uses fix up a meeting/call."
      }
    ],
    "fixes": [
      {
        "w": "My uncle gave up to smoke five years ago.",
        "r": "My uncle gave up smoking five years ago.",
        "e": "After give up, the verb must be in the -ing form (smoking), not to smoke."
      },
      {
        "w": "Where were your cousins brought up?",
        "r": "Where were your cousins brought up?",
        "e": "The sentence is correct: the passive form were brought up asks where they were raised."
      },
      {
        "w": "We planned to eat noodles, but we ended up to order grilled fish.",
        "r": "We planned to eat noodles, but we ended up ordering grilled fish.",
        "e": "The phrasal verb end up is always followed by an -ing verb form (ordering)."
      },
      {
        "w": "Old textbooks take up two whole shelves in my study.",
        "r": "Old textbooks take up two whole shelves in my study.",
        "e": "The sentence is correct: take up means to consume space."
      },
      {
        "w": "My grandparents grew up seven children on a modest farm.",
        "r": "My grandparents brought up seven children on a modest farm.",
        "e": "Raising children uses brought up, not grew up."
      },
      {
        "w": "The government set up a hotline for flood victims.",
        "r": "The government set up a hotline for flood victims.",
        "e": "The sentence is correct: set up means to establish/create a new service."
      },
      {
        "w": "Have you taken on archery, or was that your sister?",
        "r": "Have you taken up archery, or was that your sister?",
        "e": "Starting a new sport or hobby uses take up, not take on."
      },
      {
        "w": "Run ahead — I'll catch up with you at the traffic lights.",
        "r": "Run ahead — I'll catch up with you at the traffic lights.",
        "e": "The sentence is correct with the pattern catch up with somebody."
      }
    ],
    "builds": [
      {
        "sit": "Say Sofia started learning pottery last month. (Sofia / take / up / pottery / last month)",
        "t": "Sofia took up pottery last month."
      },
      {
        "sit": "Say they founded a charity in 2019. (they / set / up / a charity / in 2019)",
        "t": "They set up a charity in 2019."
      },
      {
        "sit": "Say Danu spent his childhood in Manado. (Danu / grow / up / in Manado)",
        "t": "Danu grew up in Manado."
      },
      {
        "sit": "Say her aunt raised her lovingly. (she / be / brought / up / by her aunt)",
        "t": "She was brought up by her aunt."
      },
      {
        "sit": "Say Putra quit drinking soda completely. (Putra / give / up / drinking soda)",
        "t": "Putra gave up drinking soda."
      },
      {
        "sit": "Say we unexpectedly stayed in a tiny inn. (we / end / up / staying / in a tiny inn)",
        "t": "We ended up staying in a tiny inn."
      },
      {
        "sit": "Say this wardrobe occupies too much space. (this wardrobe / take / up / too much space)",
        "t": "This wardrobe takes up too much space."
      },
      {
        "sit": "Offer to clean the dishes after lunch. (I / will / wash / up / after lunch)",
        "t": "I'll wash up after lunch.",
        "v": [
          "I will wash up after lunch."
        ]
      }
    ]
  },
  {
    "unit": 144,
    "summaryId": "The second part of phrasal verbs with \"up\" covers expressions that are very commonly used in discussions and daily life: bringing up a topic, coming up with a solution, making up an excuse, looking up info in a dictionary, putting up with a disturbance, and being held up in traffic.",
    "points": [
      {
        "label": "A",
        "headingId": "Topics, ideas & made-up stories: bring up, come up, come up with, make up",
        "ruleId": "**Bring up (a topic)** to introduce a subject in conversation; **come up** to arise naturally (whether a topic or a sudden matter: **Something has come up**); **come up with** to produce an idea or solution; and **make something up** to invent a false story (while **be made up of** = to consist of).",
        "examples": [
          "Sorry I have to cancel lunch — an urgent client issue has just come up.",
          "Siska came up with a clever way to reuse rainwater for the garden.",
          "That excuse sounds ridiculous — did he just make it up?"
        ]
      },
      {
        "label": "B",
        "headingId": "cheer up, save up, clear up, blow up, tear up",
        "ruleId": "**Cheer (somebody) up** to become or make someone more cheerful; **save up** to save money for a specific goal; **clear up** to clear up a misunderstanding or mystery; **blow up** to explode or blow up a balloon; and **tear something up** to tear paper into pieces.",
        "examples": [
          "Let's take Laras out for gelato to cheer her up after the exam.",
          "Arka has been saving up for eight months to buy a mirrorless camera.",
          "I'm glad we talked face to face and cleared up the misunderstanding."
        ]
      },
      {
        "label": "C",
        "headingId": "break up, do up, look up, put up with, hold up",
        "ruleId": "**Break / split up** to end a relationship; **do up** to button clothes or tie shoelaces OR to renovate an old building; **look something up** to search for information in a dictionary, list, or on the internet; **put up with** to patiently tolerate something bad; and **hold up** to delay or cause to be late.",
        "examples": [
          "If you don't know a technical term, look it up in a reliable dictionary.",
          "How do you put up with that loud drilling noise next door?",
          "Sorry we're late — our bus was held up by a fallen tree."
        ]
      },
      {
        "label": "D",
        "headingId": "mix up, use up, turn / show up",
        "ruleId": "**Mix up** (passive **get mixed up**) to confuse two things or people because they look similar; **use something up** to use the entire supply until it is gone; and **turn / show up** to appear, arrive, or be found again without being searched for.",
        "examples": [
          "The twins dress identically, so teachers constantly mix them up.",
          "Who used up all the hot water in the dispenser without refilling it?",
          "My missing earbud eventually turned up inside my gym bag."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "come up (to arise naturally)",
      "leftExample": "The question of overtime pay came up during the meeting.",
      "rightLabel": "come up with (to come up with an idea)",
      "rightExample": "Has anyone come up with a solution to the parking shortage?",
      "noteId": "Come up takes no object because the issue or topic arises on its own, whereas come up with is followed by an object such as an idea, plan, or solution."
    },
    "pitfall": {
      "wrong": "I refuse to put up his rude comments any longer.",
      "right": "I refuse to put up with his rude comments any longer.",
      "whyId": "The expression for tolerating or patiently dealing with something is a three-word phrasal verb: put up with something."
    },
    "gaps": [
      {
        "s": "Please don't bring ___ politics at the family dinner tonight.",
        "a": "up",
        "o": [
          "on",
          "in",
          "out"
        ],
        "e": "To start or introduce a conversation topic, use bring up."
      },
      {
        "s": "Our interns came ___ with three fresh campaign concepts in an hour.",
        "a": "up",
        "o": [
          "out",
          "on",
          "in"
        ],
        "e": "To produce or find an idea, use come up with."
      },
      {
        "s": "None of his alibi was true — he made the whole story ___.",
        "a": "up",
        "o": [
          "out",
          "on",
          "off"
        ],
        "e": "To invent a story or fake excuse, use make something up."
      },
      {
        "s": "Cheer ___! Even if you missed this scholarship, another window will open.",
        "a": "up",
        "o": [
          "on",
          "in",
          "out"
        ],
        "e": "To encourage someone to become cheerful again, use Cheer up!"
      },
      {
        "s": "Maya is saving ___ to take her parents on a trip to Labuan Bajo.",
        "a": "up",
        "o": [
          "on",
          "in",
          "off"
        ],
        "e": "To save money for a plan, use save up."
      },
      {
        "s": "Let's phone the supplier right now and clear ___ the confusion over delivery dates.",
        "a": "up",
        "o": [
          "out",
          "off",
          "on"
        ],
        "e": "To clear up a misunderstanding, use clear up."
      },
      {
        "s": "She was so furious that she tore the draft contract ___ into tiny scraps.",
        "a": "up",
        "o": [
          "off",
          "down",
          "out"
        ],
        "e": "To tear paper into pieces until destroyed, use tear something up."
      },
      {
        "s": "They bought a dilapidated colonial house in Malang and did it ___ beautifully.",
        "a": "up",
        "o": [
          "on",
          "in",
          "over"
        ],
        "e": "To repair and redecorate an old building, use do something up."
      },
      {
        "s": "Wait a second while I look ___ the train timetable on my phone.",
        "a": "up",
        "o": [
          "for",
          "at",
          "after"
        ],
        "e": "To look for specific information in a schedule, list, or on the internet, use look something up."
      },
      {
        "s": "Nobody should have to put up ___ bullying in the workplace.",
        "a": "with",
        "o": [
          "to",
          "for",
          "on"
        ],
        "e": "To tolerate something unpleasant, use put up with."
      },
      {
        "s": "Freight deliveries were held ___ for hours by roadworks on the bridge.",
        "a": "up",
        "o": [
          "on",
          "down",
          "back"
        ],
        "e": "To be delayed or experience travel delays, use be held up."
      },
      {
        "s": "The clinic accidentally mixed ___ our two blood test envelopes.",
        "a": "up",
        "o": [
          "in",
          "on",
          "out"
        ],
        "e": "To be mixed up with one another by mistake, use mix something up."
      },
      {
        "s": "Let's bake banana bread so we can use ___ these overripe bananas.",
        "a": "up",
        "o": [
          "out",
          "off",
          "down"
        ],
        "e": "To use up remaining materials completely, use use something up."
      },
      {
        "c": "I can't join you for badminton this evening after all.",
        "s": "I'm really sorry, but a family matter has suddenly ___.",
        "a": "come up",
        "o": [
          "come up with",
          "brought up",
          "made up"
        ],
        "e": "For sudden matters that pop up unexpectedly, use come up without an object."
      }
    ],
    "fixes": [
      {
        "w": "Can you look for this unfamiliar idiom in the online dictionary?",
        "r": "Can you look up this unfamiliar idiom in the online dictionary?",
        "e": "To look up the meaning of a word or expression in a dictionary, use look up, not look for."
      },
      {
        "w": "Human bones are made up of calcium and other minerals.",
        "r": "Human bones are made up of calcium and other minerals.",
        "e": "The sentence is correct: be made up of means to consist of."
      },
      {
        "w": "How did she come up a solution so effortlessly?",
        "r": "How did she come up with a solution so effortlessly?",
        "e": "To come up with a solution, you must use come up with something completely."
      },
      {
        "w": "Do up your shoelaces before you trip on the stairs!",
        "r": "Do up your shoelaces before you trip on the stairs!",
        "e": "The sentence is correct: do up means to fasten or button up."
      },
      {
        "w": "We were held on in heavy traffic near Semanggi interchange.",
        "r": "We were held up in heavy traffic near Semanggi interchange.",
        "e": "To be stuck in traffic congestion, use the passive form be held up, not held on."
      },
      {
        "w": "Don't worry about your missing watch — it'll turn up.",
        "r": "Don't worry about your missing watch — it'll turn up.",
        "e": "The sentence is correct: turn up is used for lost items that turn up later."
      },
      {
        "w": "I can't put on with this leaky roof through another monsoon season.",
        "r": "I can't put up with this leaky roof through another monsoon season.",
        "e": "To patiently endure a bad condition, use put up with, not put on with."
      },
      {
        "w": "Reno tore up the expired parking coupons and binned them.",
        "r": "Reno tore up the expired parking coupons and binned them.",
        "e": "The sentence is correct with the phrasal verb tear up."
      }
    ],
    "builds": [
      {
        "sit": "Say Tari invented a clever excuse. (Tari / make / up / a clever excuse)",
        "t": "Tari made up a clever excuse."
      },
      {
        "sit": "Ask someone to check the postal code online. (please / look / up / the postal code / online)",
        "t": "Please look up the postal code online.",
        "v": [
          "Please look the postal code up online."
        ]
      },
      {
        "sit": "Say nobody proposed a better idea. (nobody / come / up / with a better idea)",
        "t": "Nobody came up with a better idea."
      },
      {
        "sit": "Say you cannot tolerate rude drivers. (I / cannot / put / up / with rude drivers)",
        "t": "I can't put up with rude drivers.",
        "v": [
          "I cannot put up with rude drivers."
        ]
      },
      {
        "sit": "Say the flight was delayed by dense fog. (the flight / be / held / up / by fog)",
        "t": "The flight was held up by fog."
      },
      {
        "sit": "Say Noah is setting aside money for a motorbike. (Noah / be / saving / up / for a motorbike)",
        "t": "Noah is saving up for a motorbike."
      },
      {
        "sit": "Tell someone not to mention that awkward topic. (do not / bring / up / that awkward topic)",
        "t": "Don't bring up that awkward topic.",
        "v": [
          "Don't bring that awkward topic up.",
          "Do not bring up that awkward topic."
        ]
      },
      {
        "sit": "Say you finished all the flour this morning. (I / use / up / all the flour)",
        "t": "I used up all the flour."
      }
    ]
  },
  {
    "unit": 145,
    "summaryId": "This book's closing unit brings together the particles **away** (moving away from a place or owner) and **back** (returning to the original place, original owner, or reciprocating an action). Master practical contrasts like **put away** vs **throw away**, **give away** vs **give back**, as well as the expressions **get away with** and **get back to somebody**.",
    "points": [
      {
        "label": "A",
        "headingId": "Direction of moving away vs returning: away and back",
        "ruleId": "Use **away** for leaving home or someone (**go away**, **be away on business**, **drive / walk / run away**). Use **back** for returning to the original place (**come back**, **go back**, **get back** = arrive back home, **be back**).",
        "examples": [
          "Ibu Maya is away at a conference in Batam until Thursday.",
          "What time did you get back from the wedding reception last night?"
        ]
      },
      {
        "label": "B",
        "headingId": "get away (with), keep away, give away, put away, throw away",
        "ruleId": "**Get away** means to escape or take a short holiday, while **get away with something** means to escape punishment after doing something wrong. **Keep away (from)** means to stay away; **give away** means to donate for free (or reveal a secret); **put away** means to store neatly in its place; and **throw away** means to dispose of in the trash.",
        "examples": [
          "If we let him get away with copying reports, he'll do it again.",
          "Put your coloured pencils away in the drawer when you finish drawing.",
          "Instead of throwing away outgrown clothes, we gave them away to a shelter."
        ]
      },
      {
        "label": "C",
        "headingId": "call / get back, look back, pay / give / take back",
        "ruleId": "Use **back** for reciprocating an action (**smile / wave / call back**) and **get back to somebody** (contacting someone again later once you have an answer). Use **look back (on ...)** to reminisce about the past, **pay (somebody) back** to repay a debt, **give back** to return something to its owner, and **take back** to return an item to a store (or retract a harsh statement).",
        "examples": [
          "Let me check the warehouse stock and get back to you this afternoon.",
          "Have you paid Daniel back the fifty thousand rupiah you borrowed?",
          "This shirt has a torn seam, so I'm taking it back to the shop."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "put something away",
      "leftExample": "Fold the clean towels and put them away in the cupboard.",
      "rightLabel": "throw something away",
      "rightExample": "This yoghurt expired last week — throw it away.",
      "noteId": "**Put away** means to store items in their storage place to keep them neat and reusable, while **throw something away** means to dispose of them in the trash."
    },
    "pitfall": {
      "wrong": "We need to return back to the office before two o'clock.",
      "right": "We need to go back to the office before two o'clock.",
      "whyId": "The word **return** already means \"go back\", so **return back** is redundant; just choose **return** or use **go / come / get back**."
    },
    "gaps": [
      {
        "s": "Keep children well ___ from the edge of the swimming pool.",
        "a": "away",
        "o": [
          "back",
          "off",
          "out"
        ],
        "e": "Keeping a distance to avoid danger uses **keep away from**."
      },
      {
        "s": "How did the driver park on double yellow lines and get ___ with it?",
        "a": "away",
        "o": [
          "off",
          "out",
          "back"
        ],
        "e": "Escaping sanctions after breaking the rules uses **get away with something**."
      },
      {
        "c": "You will still need this warranty card next year, so don't bin it.",
        "s": "Put the warranty card ___ in the document folder.",
        "a": "away",
        "o": [
          "off",
          "out",
          "down"
        ],
        "e": "Storing items in their proper place uses **put something away**."
      },
      {
        "c": "When Uncle Bono moved to a smaller flat, he didn't sell his old books.",
        "s": "He generously gave over two hundred books ___ to the village library.",
        "a": "away",
        "o": [
          "back",
          "out",
          "off"
        ],
        "e": "Donating or giving items away for free uses **give something away**."
      },
      {
        "s": "Don't throw ___ glass jam jars — we can wash and reuse them for spices.",
        "a": "away",
        "o": [
          "back",
          "off",
          "down"
        ],
        "e": "Disposing of items considered trash uses **throw something away**."
      },
      {
        "s": "I'm stepping into a tunnel now, so I'll call you ___ in five minutes.",
        "a": "back",
        "o": [
          "away",
          "again to",
          "up on"
        ],
        "e": "Calling someone back uses **call somebody back**."
      },
      {
        "s": "I don't have the exact figures right now, so can I get ___ to you tomorrow?",
        "a": "back",
        "o": [
          "away",
          "on",
          "up"
        ],
        "e": "Contacting someone again after obtaining information uses **get back to somebody**."
      },
      {
        "s": "When my grandmother looks ___ on her teaching career, she always smiles.",
        "a": "back",
        "o": [
          "away",
          "up",
          "after"
        ],
        "e": "Looking back or reminiscing about the past uses **look back (on something)**."
      },
      {
        "s": "Lend me twenty thousand rupiah for parking and I'll pay you ___ tonight.",
        "a": "back",
        "o": [
          "away",
          "off",
          "out"
        ],
        "e": "Returning borrowed money uses **pay somebody back**."
      },
      {
        "c": "These library books are due tomorrow.",
        "s": "I must remember to take them ___ to the library before five.",
        "a": "back",
        "o": [
          "away",
          "off",
          "out"
        ],
        "e": "Returning an item to a lending place or store uses **take something back**."
      },
      {
        "c": "I spoke too harshly when I was tired earlier.",
        "s": "I didn't mean to insult your cooking — I take ___ what I said.",
        "a": "back",
        "o": [
          "away",
          "off",
          "down"
        ],
        "e": "Retracting words that have already been spoken uses **take back what one said**."
      },
      {
        "s": "When the toddler waved at the train driver, the driver smiled and waved ___.",
        "a": "back",
        "o": [
          "away",
          "on",
          "up"
        ],
        "e": "Reciprocating someone's wave uses **wave back**."
      },
      {
        "s": "We're hoping to get ___ to the mountains for a quiet weekend next month.",
        "a": "away",
        "o": [
          "back",
          "out",
          "off"
        ],
        "e": "Taking a short holiday away from routine uses **get away**."
      },
      {
        "c": "Sari lent me her power bank this morning.",
        "s": "Remind me to give it ___ to her before she catches the train.",
        "a": "back",
        "o": [
          "away",
          "out",
          "up"
        ],
        "e": "Returning a borrowed item to its original owner uses **give something back**."
      }
    ],
    "fixes": [
      {
        "w": "What time did your parents return back from Solo?",
        "r": "What time did your parents get back from Solo?",
        "e": "Do not use **return back**; use **get back** (or **return** without **back**)."
      },
      {
        "w": "Put the board game away neatly so none of the pieces get lost.",
        "r": "Put the board game away neatly so none of the pieces get lost.",
        "e": "The sentence is already correct: **put something away** means to store neatly in its place."
      },
      {
        "w": "Nobody should get away from cheating in a professional exam.",
        "r": "Nobody should get away with cheating in a professional exam.",
        "e": "Escaping punishment after cheating uses **get away with**, not **get away from**."
      },
      {
        "w": "I'll check with the finance team and get back to you by Friday.",
        "r": "I'll check with the finance team and get back to you by Friday.",
        "e": "The sentence is already correct with the expression **get back to somebody**."
      },
      {
        "w": "His calm expression didn't give back how nervous he really felt.",
        "r": "His calm expression didn't give away how nervous he really felt.",
        "e": "Revealing or accidentally showing feelings/secrets uses **give away**, not **give back**."
      },
      {
        "w": "Have you taken those faulty headphones back to the store?",
        "r": "Have you taken those faulty headphones back to the store?",
        "e": "The sentence is already correct: **take something back to a shop**."
      },
      {
        "w": "Please reply back to the client's email before lunch.",
        "r": "Please write back to the client's email before lunch.",
        "e": "Like **return back**, avoid **reply back**; use **reply** only or **write back** — for a letter/email: Please reply to the client's email before lunch."
      },
      {
        "w": "I lent him a hundred thousand rupiah, and he paid me back the next day.",
        "r": "I lent him a hundred thousand rupiah, and he paid me back the next day.",
        "e": "The sentence is already correct with the pattern **pay somebody back**."
      }
    ],
    "builds": [
      {
        "sit": "Tell a child to store his toys in the box. (put / your toys / away / in the box)",
        "t": "Put your toys away in the box.",
        "v": [
          "Put away your toys in the box."
        ]
      },
      {
        "sit": "Tell someone not to discard that cardboard box. (do not / throw / away / that box)",
        "t": "Don't throw away that box.",
        "v": [
          "Don't throw that box away.",
          "Do not throw away that box."
        ]
      },
      {
        "sit": "Promise to repay your sister on payday. (I / will / pay / my sister / back / on payday)",
        "t": "I'll pay my sister back on payday.",
        "v": [
          "I will pay my sister back on payday."
        ]
      },
      {
        "sit": "Promise to contact the client again tomorrow. (I / will / get / back / to you / tomorrow)",
        "t": "I'll get back to you tomorrow.",
        "v": [
          "I will get back to you tomorrow."
        ]
      },
      {
        "sit": "Say Maya donated her old bicycle for free. (Maya / give / away / her old bicycle)",
        "t": "Maya gave away her old bicycle.",
        "v": [
          "Maya gave her old bicycle away."
        ]
      },
      {
        "sit": "Ask when Daniel arrived home last night. (when / did / Daniel / get / back / last night)",
        "t": "When did Daniel get back last night?"
      },
      {
        "sit": "Say he escaped punishment for arriving late. (he / get / away / with arriving late)",
        "t": "He got away with arriving late."
      },
      {
        "sit": "Remind yourself to return Sari's umbrella. (I / must / give / Sari's umbrella / back)",
        "t": "I must give Sari's umbrella back.",
        "v": [
          "I must give back Sari's umbrella."
        ]
      }
    ]
  }
];
