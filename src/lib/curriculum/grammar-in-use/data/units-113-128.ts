import type { GiuUnitContent } from '../types';

export const GIU_DATA_113_128: GiuUnitContent[] = [
  {
    "unit": 113,
    "summaryId": "The connecting words **although**, **though**, **even though**, **in spite of**, and **despite** are all used to express contrast (\"although / even though\"). The key lies in the structure that follows: use **although / though / even though** before a full clause (subject + verb), and **in spite of / despite** before a noun, pronoun, or **-ing** form.",
    "points": [
      {
        "label": "A",
        "headingId": "although + subject + verb",
        "ruleId": "Use **although** followed by a full clause (**subject + verb**) to show something happening unexpectedly. Compare this with **because**, which expresses a cause.",
        "examples": [
          "Although the rain was pouring in South Jakarta, the outdoor concert went ahead.",
          "Ardi didn't apply for the manager role although he had ten years of experience.",
          "We recognised each other immediately although we hadn't met since primary school."
        ]
      },
      {
        "label": "B",
        "headingId": "in spite of / despite + noun, pronoun, or -ing",
        "ruleId": "After **in spite of** or **despite**, use a **noun**, a **pronoun (this/what...)**, or a **verb-ing** form — not a direct clause. Remember that **despite** is never followed by the word **of**, and add **the fact (that)** if you want to include a subject + verb.",
        "examples": [
          "In spite of the heavy traffic on the toll road, we reached the airport early.",
          "She finished the marathon despite having a painful blister on her heel.",
          "Sofia accepted the job offer despite the fact that the salary was slightly lower."
        ]
      },
      {
        "label": "C",
        "headingId": "Comparing although and in spite of / despite",
        "ruleId": "Both patterns have the same meaning, but their grammatical forms are different. You can convey the same idea using either a clause (**although**) or a noun phrase/**-ing** phrase (**despite / in spite of**).",
        "examples": [
          "Although he had very little money, he always helped his neighbours.",
          "Despite having very little money, he always helped his neighbours."
        ]
      },
      {
        "label": "D",
        "headingId": "though and even though",
        "ruleId": "**Though** has the same meaning as **although** and can also be placed at the end of a sentence to mean \"however / though\". Use **even though** for stronger emphasis, and do not use **even** alone before a subject + verb.",
        "examples": [
          "Even though I set two alarms, I still overslept this morning.",
          "The hotel room was quite small. The balcony view was breathtaking, though.",
          "We enjoyed our hike up Mount Papandayan, though the wind was freezing."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "although / even though + S + V",
      "leftExample": "Although the café was crowded, we found a quiet table.",
      "rightLabel": "in spite of / despite + noun / -ing",
      "rightExample": "Despite the crowd, we found a quiet table.",
      "noteId": "Use **although / even though** if followed by a subject + verb (*the café was crowded*), and use **despite / in spite of** if followed by a noun or *-ing* (*the crowd*)."
    },
    "pitfall": {
      "wrong": "Despite of the bad weather, our ferry departed on schedule.",
      "right": "Despite the bad weather, our ferry departed on schedule.",
      "whyId": "The word **despite** stands alone without **of**. Choose **despite the bad weather** or **in spite of the bad weather**; do not combine them into *despite of*."
    },
    "gaps": [
      {
        "s": "___ the train was twenty minutes late, Ethan still made it to his interview.",
        "a": "Although",
        "o": [
          "Despite",
          "In spite of",
          "Even"
        ],
        "e": "After the blank space there is a subject + verb (*the train was*), so use **Although**."
      },
      {
        "s": "We decided to walk to the night market ___ the light drizzle.",
        "a": "in spite of",
        "o": [
          "although",
          "even though",
          "though"
        ],
        "e": "*The light drizzle* is a noun phrase without a verb, so it must take **in spite of**."
      },
      {
        "s": "Chloe kept smiling ___ feeling nervous before her presentation.",
        "a": "despite",
        "o": [
          "although",
          "even though",
          "because of"
        ],
        "e": "The *-ing* form (*feeling nervous*) expresses a contrast, so it is followed by **despite** (not *although*)."
      },
      {
        "s": "___ I really needed a rest, I stayed up to help my sister pack.",
        "a": "Even though",
        "o": [
          "Despite",
          "In spite of",
          "Even"
        ],
        "e": "Followed by the clause *I really needed a rest*; use **Even though** (not *Even* alone)."
      },
      {
        "s": "The new noodle shop is quite pricey. The broth is delicious, ___.",
        "a": "though",
        "o": [
          "although",
          "despite",
          "even though"
        ],
        "e": "Only **though** can be placed at the end of a sentence with the meaning \"however / though\"."
      },
      {
        "s": "Lucas didn't wear a coat ___ the temperature had dropped below ten degrees.",
        "a": "although",
        "o": [
          "in spite of",
          "despite",
          "because"
        ],
        "e": "There is a full clause (*the temperature had dropped*) and the meanings contrast, so **although** is correct."
      },
      {
        "s": "They managed to communicate well ___ not speaking the same language.",
        "a": "in spite of",
        "o": [
          "although",
          "even though",
          "though"
        ],
        "e": "The negative *-ing* form (*not speaking...*) follows the preposition **in spite of**."
      },
      {
        "s": "___ all our careful planning, several unexpected problems came up.",
        "a": "Despite",
        "o": [
          "Although",
          "Even though",
          "Though"
        ],
        "e": "*All our careful planning* is a noun phrase, so it requires **Despite**."
      },
      {
        "s": "Maya recognised my voice on the phone ___ we hadn't spoken for years.",
        "a": "even though",
        "o": [
          "despite",
          "in spite of",
          "even"
        ],
        "e": "The clause *we hadn't spoken for years* requires the conjunction **even though**."
      },
      {
        "s": "He bought the vintage motorbike despite ___ that spare parts were hard to find.",
        "a": "the fact",
        "o": [
          "of the fact",
          "it",
          "of"
        ],
        "e": "The correct pattern to connect *despite* with the clause *that...* is **despite the fact that**."
      },
      {
        "s": "___ her injured wrist, Tari played brilliantly in the badminton final.",
        "a": "In spite of",
        "o": [
          "Although",
          "Even though",
          "Despite of"
        ],
        "e": "Followed by a noun phrase (*her injured wrist*); *Despite of* is not standard in English."
      },
      {
        "s": "I couldn't fall asleep on the night bus ___ I was completely exhausted.",
        "a": "although",
        "o": [
          "despite",
          "in spite of",
          "because"
        ],
        "e": "The clause *I was completely exhausted* shows contrast with the main clause, so choose **although**."
      },
      {
        "s": "We couldn't get tickets for the show ___ queuing online for two hours.",
        "a": "despite",
        "o": [
          "although",
          "though",
          "even"
        ],
        "e": "Before *queuing* (*verb-ing*), use **despite**."
      },
      {
        "s": "The house needs plenty of repairs. It has a lovely mango garden, ___.",
        "a": "though",
        "o": [
          "although",
          "in spite of",
          "despite"
        ],
        "e": "At the very end of a sentence to mean \"though / however\", use **though**."
      },
      {
        "s": "Emma stayed calm ___ what the angry customer said to her.",
        "a": "in spite of",
        "o": [
          "although",
          "even though",
          "despite of"
        ],
        "e": "The pronoun phrase *what the angry customer said* acts as a noun, so it is paired with **in spite of**."
      }
    ],
    "fixes": [
      {
        "w": "In spite of he studied all weekend, Daniel found the physics test tough.",
        "r": "Although he studied all weekend, Daniel found the physics test tough.",
        "e": "Because it is followed by a subject + verb (*he studied*), change *In spite of* to **Although**."
      },
      {
        "w": "Despite having a sore throat, the singer performed for two hours.",
        "r": "Despite having a sore throat, the singer performed for two hours.",
        "e": "The sentence is already correct: **Despite** is directly followed by the *-ing* form (*having*) without *of*."
      },
      {
        "w": "Even I was really hungry, I waited until everyone sat down.",
        "r": "Even though I was really hungry, I waited until everyone sat down.",
        "e": "The word *even* cannot stand alone as a conjunction; use **Even though**."
      },
      {
        "w": "The museum was quite small. The batik collection was fascinating, though.",
        "r": "The museum was quite small. The batik collection was fascinating, though.",
        "e": "The sentence is already correct: **though** at the end of the sentence is naturally used to mean \"though\"."
      },
      {
        "w": "We arrived at the harbour on time despite of the thick morning fog.",
        "r": "We arrived at the harbour on time despite the thick morning fog.",
        "e": "Delete the word *of* because **despite** is never followed by *of*."
      },
      {
        "w": "In spite of the fact that it was Monday, the beach was fairly busy.",
        "r": "In spite of the fact that it was Monday, the beach was fairly busy.",
        "e": "The sentence is already correct: the pattern **in spite of the fact that + subject + verb** is grammatically correct."
      },
      {
        "w": "The flat is noisy. I love the neighbourhood, although.",
        "r": "The flat is noisy. I love the neighbourhood, though.",
        "e": "*Although* cannot be placed at the end of a sentence; replace it with **though**."
      },
      {
        "w": "Although she lives near the office, she still leaves home at six.",
        "r": "Although she lives near the office, she still leaves home at six.",
        "e": "The sentence is already correct: **Although** is followed by the full clause *she lives near the office*."
      }
    ],
    "builds": [
      {
        "sit": "It rained heavily, yet the children continued playing outside. (although / it / rain / heavily, / they / keep / playing)",
        "t": "Although it rained heavily, they kept playing.",
        "v": [
          "They kept playing although it rained heavily."
        ]
      },
      {
        "sit": "Traffic was terrible, yet Sari reached the station early. (despite / the traffic, / Sari / arrive / early)",
        "t": "Despite the traffic, Sari arrived early.",
        "v": [
          "Sari arrived early despite the traffic."
        ]
      },
      {
        "sit": "Liam was very tired, yet he finished his report. (in spite of / feel / tired, / Liam / finish / his report)",
        "t": "In spite of feeling tired, Liam finished his report.",
        "v": [
          "Liam finished his report in spite of feeling tired."
        ]
      },
      {
        "sit": "You wore a jacket, yet you still felt cold. (even though / I / wear / a jacket, / I / feel / cold)",
        "t": "Even though I wore a jacket, I felt cold.",
        "v": [
          "I felt cold even though I wore a jacket."
        ]
      },
      {
        "sit": "The curry was super spicy. Still, you enjoyed it — put the contrast word at the end. (I / enjoy / it, / though)",
        "t": "I enjoyed it, though."
      },
      {
        "sit": "He had little experience, yet the company hired him. (they / hire / him / despite / his lack of experience)",
        "t": "They hired him despite his lack of experience.",
        "v": [
          "Despite his lack of experience, they hired him."
        ]
      },
      {
        "sit": "Maya had a map, yet she still got lost in the old town. (although / Maya / have / a map, / she / get / lost)",
        "t": "Although Maya had a map, she got lost.",
        "v": [
          "Maya got lost although she had a map."
        ]
      },
      {
        "sit": "The noise outside was loud, yet the baby slept soundly. (the baby / sleep / soundly / in spite of / the noise)",
        "t": "The baby slept soundly in spite of the noise.",
        "v": [
          "In spite of the noise, the baby slept soundly."
        ]
      }
    ]
  },
  {
    "unit": 114,
    "summaryId": "The phrase **in case** is used to explain a precaution—doing something **now** just in case something happens later (\"just in case / as a precaution\"). Don't confuse **in case** with **if**: we do something *in case* before the possibility happens, whereas *if* waits for the condition to happen first.",
    "points": [
      {
        "label": "A",
        "headingId": "in case for precautions",
        "ruleId": "Use **in case + subject + verb** to state the reason we are preparing for a possibility. For the future, use the **present tense** after **in case** (do not use **will**).",
        "examples": [
          "Take a folding umbrella in case it rains on your way back.",
          "I'll pack some biscuits in case we get hungry on the train.",
          "Save the document every few minutes in case your laptop freezes."
        ]
      },
      {
        "label": "B",
        "headingId": "Key difference: in case vs if",
        "ruleId": "Use **in case** when an action is done **first** as anticipation. Use **if** when an action will only be done **if** that condition actually happens.",
        "examples": [
          "Let's buy two extra bottles of water now in case the kiosk is closed.",
          "Let's buy water at the kiosk if it's still open when we arrive.",
          "You can call this emergency number if your card gets swallowed by the ATM."
        ]
      },
      {
        "label": "C",
        "headingId": "in case for past actions & should",
        "ruleId": "Use **in case + past tense** to explain why someone took a preventive action in the past. Sometimes **should** is used after **in case** when the possibility is lower or more formal.",
        "examples": [
          "Sofia screenshotted the boarding pass in case she lost signal at the gate.",
          "I left my phone on the bedside table in case the hospital called during the night.",
          "Here is a spare key in case you should lock yourself out."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "in case (advance preparation)",
      "leftExample": "I'll bring a charger in case my phone battery dies.",
      "rightLabel": "if (conditional when it happens)",
      "rightExample": "I'll borrow your charger if my phone battery dies.",
      "noteId": "With **in case**, I bring a charger *now* before the battery runs out. With **if**, I will only borrow one *later* if the battery actually runs out."
    },
    "pitfall": {
      "wrong": "Bring a warm sweater in case the mountain air will get chilly tonight.",
      "right": "Bring a warm sweater in case the mountain air gets chilly tonight.",
      "whyId": "Do not use **will** after **in case** even when talking about the future—use the **present simple** (**gets**)."
    },
    "gaps": [
      {
        "c": "You are packing your bag before leaving the house.",
        "s": "I'm taking some cash ___ the parking machine doesn't accept cards.",
        "a": "in case",
        "o": [
          "if",
          "unless",
          "although"
        ],
        "e": "Bringing cash is done *now* as preparation before knowing the parking machine's status, so use **in case**."
      },
      {
        "c": "Your colleague is stepping out for lunch.",
        "s": "Please message me ___ the courier arrives while I'm out.",
        "a": "if",
        "o": [
          "in case",
          "unless",
          "despite"
        ],
        "e": "The message is only sent *if* the courier actually arrives later, making **if** the correct choice."
      },
      {
        "s": "Write down the hotel address in Japanese in case the taxi driver ___ English.",
        "a": "doesn't speak",
        "o": [
          "won't speak",
          "wouldn't speak",
          "didn't speak"
        ],
        "e": "For future possibilities after **in case**, use the present simple (**doesn't speak**), not *will/won't*."
      },
      {
        "c": "Daniel is checking his tyres and brakes today before Friday's road trip.",
        "s": "He's having the car serviced ___ there's a problem on the highway.",
        "a": "in case",
        "o": [
          "if",
          "when",
          "even though"
        ],
        "e": "Car servicing is done beforehand to prevent problems on the highway later (**in case**)."
      },
      {
        "c": "The shop offers a one-year warranty on electronics.",
        "s": "We will replace the blender free of charge ___ it stops working within a year.",
        "a": "if",
        "o": [
          "in case",
          "despite",
          "in spite of"
        ],
        "e": "Replacement is only done *if* the blender is actually broken (**if**)."
      },
      {
        "s": "Sari always keeps a spare blouse in her office drawer ___ she spills coffee before a meeting.",
        "a": "in case",
        "o": [
          "if",
          "unless",
          "while"
        ],
        "e": "Keeping spare clothes is a precaution against the possibility of spilling coffee (**in case**)."
      },
      {
        "s": "Yesterday I arrived at Gambir Station an hour early in case the ticket queue ___ long.",
        "a": "was",
        "o": [
          "is",
          "will be",
          "has been"
        ],
        "e": "Since the main clause is in the past (*Yesterday I arrived...*), use the past form **was** after *in case*."
      },
      {
        "s": "Put a name tag on your suitcase in case it ___ mixed up with someone else's.",
        "a": "gets",
        "o": [
          "will get",
          "would get",
          "got"
        ],
        "e": "Use the present simple **gets** after *in case* for upcoming travel preparation."
      },
      {
        "c": "You want to sleep undisturbed unless there is a real emergency.",
        "s": "Only knock on my door ___ something urgent happens.",
        "a": "if",
        "o": [
          "in case",
          "despite",
          "although"
        ],
        "e": "Knocking on the door should only be done *when/if* there is an emergency (**if**), not just in case."
      },
      {
        "c": "Maya cooked an extra portion of fried rice before dinner.",
        "s": "She made plenty of food ___ her cousins dropped by unexpectedly.",
        "a": "in case",
        "o": [
          "if",
          "unless",
          "when"
        ],
        "e": "Maya cooks extra portions before her cousin arrives just in case (**in case**)."
      },
      {
        "s": "Keep your receipt safe ___ you need to exchange the shoes for another size.",
        "a": "in case",
        "o": [
          "unless",
          "although",
          "despite"
        ],
        "e": "The receipt is kept now in case you need to exchange the size later (**in case**)."
      },
      {
        "s": "Don't forget to lock the back gate ___ you're the last person to leave the office.",
        "a": "if",
        "o": [
          "in case",
          "despite",
          "even"
        ],
        "e": "Locking the gate is conditional on you actually being the last person to go home (**if**)."
      },
      {
        "s": "I'll draw a small map for you in case you ___ find our street on the app.",
        "a": "can't",
        "o": [
          "won't",
          "wouldn't",
          "couldn't"
        ],
        "e": "After *in case* for the future, use the present form **can't** (*cannot*)."
      },
      {
        "s": "Liam set a reminder on his phone ___ he forgot to pay the internet bill.",
        "a": "in case",
        "o": [
          "if",
          "unless",
          "so"
        ],
        "e": "The reminder was set beforehand in the past (*set*) to anticipate forgetting to pay (**in case**)."
      }
    ],
    "fixes": [
      {
        "w": "Take a bottle of water in case you will get thirsty during the walk.",
        "r": "Take a bottle of water in case you get thirsty during the walk.",
        "e": "After **in case**, use the present simple (**get**), not *will get*."
      },
      {
        "w": "Please give me a ring if your flight lands ahead of schedule.",
        "r": "Please give me a ring if your flight lands ahead of schedule.",
        "e": "The sentence is correct: calling is only done *if* the plane lands early (**if**)."
      },
      {
        "w": "I've bought travel insurance if my luggage gets lost on the trip.",
        "r": "I've bought travel insurance in case my luggage gets lost on the trip.",
        "e": "Insurance is bought *before* traveling as a precaution, so use **in case** (not *if*)."
      },
      {
        "w": "Oliver backed up all his photos in case his old laptop crashed.",
        "r": "Oliver backed up all his photos in case his old laptop crashed.",
        "e": "The sentence is correct: **in case + past simple** is appropriate for past preventive actions."
      },
      {
        "w": "Call the building technician in case the lift gets stuck while you're inside.",
        "r": "Call the building technician if the lift gets stuck while you're inside.",
        "e": "You only call the technician *if* the elevator actually gets stuck (**if**), not beforehand."
      },
      {
        "w": "Carry a plaster in your wallet in case your new shoes rub your heels.",
        "r": "Carry a plaster in your wallet in case your new shoes rub your heels.",
        "e": "The sentence is correct: bringing a plaster is done beforehand as anticipation (**in case + present**)."
      },
      {
        "w": "Yesterday she wore waterproof boots in case the trail is muddy.",
        "r": "Yesterday she wore waterproof boots in case the trail was muddy.",
        "e": "Since it happened yesterday (*Yesterday she wore*), change it to the past form **was**."
      },
      {
        "w": "I'll wait at the café entrance in case you don't spot me inside.",
        "r": "I'll wait at the café entrance in case you don't spot me inside.",
        "e": "The sentence is correct: waiting at the entrance is done just in case you don't see me."
      }
    ],
    "builds": [
      {
        "sit": "Tell your friend to pack a raincoat because it might rain later. (pack / a raincoat / in case / it / rain)",
        "t": "Pack a raincoat in case it rains."
      },
      {
        "sit": "You saved the map earlier because you might lose signal. (I / download / the map / in case / I / lose / signal)",
        "t": "I downloaded the map in case I lost signal."
      },
      {
        "sit": "Tell Sari to phone you only when she actually needs a lift. (phone / me / if / you / need / a lift)",
        "t": "Phone me if you need a lift."
      },
      {
        "sit": "You are making sandwiches now because the kids might feel hungry later. (I'm / make / sandwiches / in case / they / get / hungry)",
        "t": "I'm making sandwiches in case they get hungry.",
        "v": [
          "I am making sandwiches in case they get hungry."
        ]
      },
      {
        "sit": "Remind Daniel to keep the receipt because the charger might be faulty. (keep / the receipt / in case / it's / faulty)",
        "t": "Keep the receipt in case it's faulty.",
        "v": [
          "Keep the receipt in case it is faulty."
        ]
      },
      {
        "sit": "Explain why Maya brought a torch to the campsite last night. (she / bring / a torch / in case / it / get / dark)",
        "t": "She brought a torch in case it got dark."
      },
      {
        "sit": "Tell your brother to ask the guard when he cannot find the clinic. (ask / the guard / if / you / can't / find / it)",
        "t": "Ask the guard if you can't find it.",
        "v": [
          "Ask the guard if you cannot find it."
        ]
      },
      {
        "sit": "You wrote down the PIN so you wouldn't forget it. (I / write / it / down / in case / I / forget)",
        "t": "I wrote it down in case I forgot."
      }
    ]
  },
  {
    "unit": 115,
    "summaryId": "The word **unless** means \"kecuali jika\" (*except if*), while **as long as**, **so long as**, **provided (that)**, and **providing (that)** mean \"asalkan / dengan syarat\" (*only if*). All of them are used to express conditions, and for the future, they are always followed by the **present tense** (not *will*).",
    "points": [
      {
        "label": "A",
        "headingId": "unless (= except if / kecuali jika)",
        "ruleId": "Use **unless** with a positive verb to replace **if ... not**. Do not use **unless** when the meaning is not an exception but the cause of a feeling (for example, *I'll be sad if you don't come*).",
        "examples": [
          "Visitors can't enter the laboratory unless they wear safety glasses.",
          "We'll be stuck in traffic for hours unless we leave before six.",
          "Don't sign the rental contract unless you have read every page."
        ]
      },
      {
        "label": "B",
        "headingId": "as long as, provided (that), providing (that)",
        "ruleId": "The expressions **as long as / so long as** and **provided (that) / providing (that)** emphasize a strict condition: \"hanya jika / asalkan\" (only if / provided that). The word **that** after *provided/providing* can be included or omitted.",
        "examples": [
          "You can borrow my camera as long as you promise to handle it carefully.",
          "Cycling in the city is safe provided you stay in the bike lane.",
          "The bank will approve the loan providing that your documents are complete."
        ]
      },
      {
        "label": "C",
        "headingId": "Present tense for the future",
        "ruleId": "When talking about the future, the clause after **unless**, **as long as**, **provided**, and **providing** always uses the **present tense**, not **will**.",
        "examples": [
          "Our picnic at Ragunan will go ahead tomorrow unless it pours.",
          "I don't mind working on Saturday as long as I get Monday off.",
          "Provided the flight lands on schedule, we'll catch the last shuttle bus."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "unless (kecuali jika)",
      "leftExample": "You won't pass the driving test unless you practise parking.",
      "rightLabel": "as long as / provided (asalkan)",
      "rightExample": "You'll pass the driving test as long as you practise parking.",
      "noteId": "**Unless** highlights what happens *without* that condition (*if you don't practise*), whereas **as long as / provided** highlights success *with* that condition (*only if you practise*)."
    },
    "pitfall": {
      "wrong": "Unless we don't hurry up, the pharmacy will close before we get there.",
      "right": "Unless we hurry up, the pharmacy will close before we get there.",
      "whyId": "The word **unless** already has a negative meaning (*if ... not*), so you must not add **don't** after it."
    },
    "gaps": [
      {
        "s": "You can't board the express train ___ you have a reserved seat ticket.",
        "a": "unless",
        "o": [
          "as long as",
          "provided",
          "in case"
        ],
        "e": "The meaning is \"you cannot board *unless* you have a seat ticket\", so use **unless**."
      },
      {
        "s": "Kids are welcome in the swimming pool ___ an adult supervises them.",
        "a": "as long as",
        "o": [
          "unless",
          "despite",
          "in case"
        ],
        "e": "Children are allowed to swim *as long as* they are supervised by an adult (**as long as**)."
      },
      {
        "s": "We'll eat dinner on the terrace tonight unless it ___ too windy.",
        "a": "gets",
        "o": [
          "will get",
          "would get",
          "got"
        ],
        "e": "After **unless** for the future, use the present simple (**gets**), not *will get*."
      },
      {
        "s": "___ that everyone pays their share by Friday, I'll book the villa in Lembang.",
        "a": "Provided",
        "o": [
          "Unless",
          "In case",
          "Although"
        ],
        "e": "The pattern **Provided that...** states a condition (\"provided that everyone pays...\")."
      },
      {
        "s": "The doctor won't prescribe antibiotics ___ you genuinely need them.",
        "a": "unless",
        "o": [
          "providing",
          "as long as",
          "so long as"
        ],
        "e": "The doctor will not prescribe antibiotics *unless* it is truly necessary (**unless**)."
      },
      {
        "s": "You may work from home twice a week providing you ___ all team meetings.",
        "a": "attend",
        "o": [
          "will attend",
          "attended",
          "would attend"
        ],
        "e": "Use the present form **attend** after *providing* for present/future rules."
      },
      {
        "c": "Maya really hopes her brother will attend her graduation.",
        "s": "Maya will be really upset ___ her brother doesn't come to the ceremony.",
        "a": "if",
        "o": [
          "unless",
          "as long as",
          "provided"
        ],
        "e": "Feelings of disappointment arise as a result of a negative condition (*if ... doesn't*), not an exception like *unless*."
      },
      {
        "s": "Plants on the balcony grow well ___ you water them every morning.",
        "a": "so long as",
        "o": [
          "unless",
          "in spite of",
          "in case"
        ],
        "e": "**So long as** (= *as long as*) means \"selama / asalkan\" as long as the plants are watered regularly."
      },
      {
        "s": "I'm not going to bring up the budget issue ___ the director asks about it first.",
        "a": "unless",
        "o": [
          "provided",
          "as long as",
          "despite"
        ],
        "e": "It means: I will not discuss it *unless* the director asks first (**unless**)."
      },
      {
        "s": "Unless traffic ___ unusually light, the journey to Bogor takes at least an hour.",
        "a": "is",
        "o": [
          "isn't",
          "will be",
          "won't be"
        ],
        "e": "Use a positive verb in the present simple (**is**) after **unless**."
      },
      {
        "s": "My parents don't mind how late I stay out ___ I text them where I am.",
        "a": "as long as",
        "o": [
          "unless",
          "although",
          "in case"
        ],
        "e": "The condition for parents not to worry is sending a message update (**as long as**)."
      },
      {
        "s": "Milk goes sour quickly in this heat ___ you keep it in the fridge.",
        "a": "unless",
        "o": [
          "provided",
          "providing",
          "so long as"
        ],
        "e": "Milk spoils quickly in hot weather *unless* it is kept in the fridge (**unless**)."
      },
      {
        "s": "The delivery fee is free ___ your total order is above a hundred thousand rupiah.",
        "a": "providing",
        "o": [
          "unless",
          "in case",
          "even though"
        ],
        "e": "Free shipping applies *provided* the total order is above Rp100,000 (**providing**)."
      },
      {
        "s": "Liam never wears his glasses ___ he's driving at night.",
        "a": "unless",
        "o": [
          "as long as",
          "provided that",
          "despite"
        ],
        "e": "Liam never wears glasses *unless* he is driving at night (**unless**)."
      }
    ],
    "fixes": [
      {
        "w": "We'll hike to the waterfall tomorrow unless it will rain heavily.",
        "r": "We'll hike to the waterfall tomorrow unless it rains heavily.",
        "e": "Do not use *will* after **unless**; replace *will rain* with the present simple **rains**."
      },
      {
        "w": "You can use my desk today as long as you leave it tidy.",
        "r": "You can use my desk today as long as you leave it tidy.",
        "e": "The sentence is correct: **as long as + present simple** clearly states a condition."
      },
      {
        "w": "Unless you don't apologise to Sari, she won't speak to you again.",
        "r": "Unless you apologise to Sari, she won't speak to you again.",
        "e": "Remove *don't* because **unless** already contains the meaning of *if ... not*."
      },
      {
        "w": "Provided that the ferry leaves on time, we'll reach Bali before sunset.",
        "r": "Provided that the ferry leaves on time, we'll reach Bali before sunset.",
        "e": "The sentence is correct: **Provided that** is followed by the present simple *leaves* for a future plan."
      },
      {
        "w": "Daniel will be surprised unless he passes the interview — he barely prepared!",
        "r": "Daniel will be surprised if he passes the interview — he barely prepared!",
        "e": "Because Daniel barely studied, he would actually be surprised **if** (*if*) he passes, not *unless*."
      },
      {
        "w": "The museum is free to enter unless you want to see the special exhibition.",
        "r": "The museum is free to enter unless you want to see the special exhibition.",
        "e": "The sentence is correct: museum entry is free *unless* you want to see the special exhibition."
      },
      {
        "w": "You can adopt the kitten providing you will keep it indoors.",
        "r": "You can adopt the kitten providing you keep it indoors.",
        "e": "After **providing**, use the present simple **keep**, not *will keep*."
      },
      {
        "w": "I don't care which hotel we choose so long as it's clean.",
        "r": "I don't care which hotel we choose so long as it's clean.",
        "e": "The sentence is correct: **so long as** is equivalent to *as long as* (\"asalkan\")."
      }
    ],
    "builds": [
      {
        "sit": "Tell Daniel he can borrow your car only if he buys petrol. (you / can / borrow / it / as long as / you / buy / petrol)",
        "t": "You can borrow it as long as you buy petrol."
      },
      {
        "sit": "Say that you will walk to work tomorrow except if it rains. (I'll / walk / to work / unless / it / rain)",
        "t": "I'll walk to work unless it rains.",
        "v": [
          "I will walk to work unless it rains.",
          "Unless it rains, I'll walk to work."
        ]
      },
      {
        "sit": "The club only admits guests who show an ID card. (you / can't / enter / unless / you / show / your ID)",
        "t": "You can't enter unless you show your ID.",
        "v": [
          "You cannot enter unless you show your ID."
        ]
      },
      {
        "sit": "We will arrive by noon on condition that the train is punctual. (provided / the train / be / punctual, / we'll / arrive / by noon)",
        "t": "Provided the train is punctual, we'll arrive by noon.",
        "v": [
          "Provided the train is punctual, we will arrive by noon.",
          "We'll arrive by noon provided the train is punctual."
        ]
      },
      {
        "sit": "Tell Maya not to call you except if there is a problem. (don't / call / me / unless / there's / a problem)",
        "t": "Don't call me unless there's a problem.",
        "v": [
          "Do not call me unless there is a problem.",
          "Don't call me unless there is a problem."
        ]
      },
      {
        "sit": "The soup tastes great only if it is hot. (it / taste / great / as long as / it's / hot)",
        "t": "It tastes great as long as it's hot.",
        "v": [
          "It tastes great as long as it is hot."
        ]
      },
      {
        "sit": "Ardi will miss the flight if he doesn't leave right now. (unless / Ardi / leave / now, / he'll / miss / the flight)",
        "t": "Unless Ardi leaves now, he'll miss the flight.",
        "v": [
          "Unless Ardi leaves now, he will miss the flight.",
          "Ardi will miss the flight unless he leaves now."
        ]
      },
      {
        "sit": "Camping is fun on condition that you bring a good tent. (camping / be / fun / providing / you / bring / a good tent)",
        "t": "Camping is fun providing you bring a good tent."
      }
    ]
  },
  {
    "unit": 116,
    "summaryId": "The conjunction **as** has two main functions: expressing **simultaneous time** (\"while / as\") and expressing **reasons** (\"because\"). As a time marker, **as** highlights two things happening or changing at the same time, whereas **when** is used for sequential events one after another or periods of life.",
    "points": [
      {
        "label": "A",
        "headingId": "as = two simultaneous events or changes",
        "ruleId": "Use **as** when two actions happen at the same time, or when two conditions change gradually together.",
        "examples": [
          "As the ferry approached the island, passengers gathered on the deck to take photos.",
          "She hummed an old song softly as she watered the orchids.",
          "As the afternoon wore on, the queue outside the bakery grew longer."
        ]
      },
      {
        "label": "B",
        "headingId": "just as = right at the moment, and as vs when",
        "ruleId": "Use **(just) as** when a short event happens right in the middle of another event. However, for sequential events one after another or general periods of life, use **when** (not **as**).",
        "examples": [
          "The lights went out just as the referee blew the final whistle.",
          "Daniel slipped on the wet tiles as he was running to catch the lift.",
          "When we got back to the hotel, we ordered warm ginger tea."
        ]
      },
      {
        "label": "C",
        "headingId": "as = because (because / since)",
        "ruleId": "In the sense of **because**, **as** (as well as **since**) is commonly placed at the beginning of a sentence when the reason is already natural or known to the listener.",
        "examples": [
          "As tomorrow is a national holiday, most government offices will close early today.",
          "We decided to take a taxi as none of us knew the bus route.",
          "Since Maya had already seen the film, she waited for us at the bookstore."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "as (simultaneous / right at the moment)",
      "leftExample": "I dropped my keys as I was opening the front gate.",
      "rightLabel": "when (sequential events / period of life)",
      "rightExample": "When I opened the front gate, our dog ran out to greet me.",
      "noteId": "**As** emphasizes that the key fell *in the middle of the process* of opening the gate. **When** is used when one action follows a previous one (or for periods of life such as *When I was a child*)."
    },
    "pitfall": {
      "wrong": "As I lived in Malang, I used to cycle to campus every morning.",
      "right": "When I lived in Malang, I used to cycle to campus every morning.",
      "whyId": "To talk about life stages or places of living in the past, use **when** (not **as**)."
    },
    "gaps": [
      {
        "s": "The kettle boiled just ___ I walked into the kitchen.",
        "a": "as",
        "o": [
          "during",
          "for",
          "despite"
        ],
        "e": "**Just as** means \"right at the moment\" two short events meet."
      },
      {
        "s": "___ it was getting late and the streets were quiet, we called a ride home.",
        "a": "As",
        "o": [
          "Unless",
          "Despite",
          "During"
        ],
        "e": "Here, **As** means \"because\" and is followed by a complete clause."
      },
      {
        "s": "___ my grandfather was a young sailor, he visited ports all over Asia.",
        "a": "When",
        "o": [
          "As",
          "While",
          "During"
        ],
        "e": "To refer to someone's life phase (*a young sailor*), use **When**."
      },
      {
        "s": "___ we climbed higher up the volcano, the air became noticeably thinner.",
        "a": "As",
        "o": [
          "During",
          "Despite",
          "Unless"
        ],
        "e": "Two gradual changes happen side by side (the higher you climb, the thinner the air), so use **As**."
      },
      {
        "c": "First Sari finished her degree; after that, she moved to Batam.",
        "s": "___ Sari graduated from university, she found a job in Batam.",
        "a": "When",
        "o": [
          "As",
          "While",
          "During"
        ],
        "e": "For two events happening one after another, use **When**."
      },
      {
        "s": "Someone tapped my shoulder ___ I was paying at the supermarket cashier.",
        "a": "as",
        "o": [
          "during",
          "despite",
          "for"
        ],
        "e": "The tap on the shoulder happened in the middle of paying (*I was paying*), so **as** is correct."
      },
      {
        "s": "___ everyone in the room already knows the rules, let's start the quiz straight away.",
        "a": "As",
        "o": [
          "Although",
          "Unless",
          "In case"
        ],
        "e": "**As** at the beginning of this sentence means \"because\" (*because/since*)."
      },
      {
        "s": "My phone battery died ___ as the driver arrived at the pick-up point.",
        "a": "just",
        "o": [
          "even",
          "still",
          "quite"
        ],
        "e": "The fixed phrase for \"just at the moment\" is **just as**."
      },
      {
        "c": "First you reach the crossroads, and then you turn left.",
        "s": "___ you reach the traffic lights, turn left towards the post office.",
        "a": "When",
        "o": [
          "As",
          "While",
          "Since"
        ],
        "e": "Gradual instructions (\"upon reaching the traffic light, turn left\") use **When**."
      },
      {
        "s": "The sky turned bright orange ___ the sun sank behind the hills.",
        "a": "as",
        "o": [
          "during",
          "in spite of",
          "for"
        ],
        "e": "The sky turned orange simultaneously with the setting sun (**as** + subject + verb)."
      },
      {
        "s": "We couldn't rent bicycles ___ the rental shop had already closed for the day.",
        "a": "as",
        "o": [
          "unless",
          "despite",
          "while"
        ],
        "e": "The second clause gives the reason why we could not rent bicycles (**as** = because)."
      },
      {
        "s": "Oliver burned his hand ___ he was taking the tray out of the oven.",
        "a": "as",
        "o": [
          "during",
          "despite",
          "unless"
        ],
        "e": "The hand burn happened while taking out the baking sheet (**as**)."
      },
      {
        "s": "___ the years passed, the small fishing village grew into a busy resort town.",
        "a": "As",
        "o": [
          "During",
          "For",
          "In case"
        ],
        "e": "Gradual development over time is expressed with **As the years passed**."
      },
      {
        "c": "You want to read the magazine after your friend is completely done.",
        "s": "Can I read that magazine ___ you've finished with it?",
        "a": "when",
        "o": [
          "as",
          "while",
          "during"
        ],
        "e": "**When you've finished** means \"after you have finished reading it\"."
      }
    ],
    "fixes": [
      {
        "w": "As I was twelve years old, my family moved from Solo to Depok.",
        "r": "When I was twelve years old, my family moved from Solo to Depok.",
        "e": "To state an age or past period, use **When**, not *As*."
      },
      {
        "w": "The rain started pouring just as we stepped out of the cinema.",
        "r": "The rain started pouring just as we stepped out of the cinema.",
        "e": "The sentence is correct: **just as** emphasizes the rain starting right as we stepped outside."
      },
      {
        "w": "As Liam got home last night, he made some noodles and went straight to bed.",
        "r": "When Liam got home last night, he made some noodles and went straight to bed.",
        "e": "For a sequence of events (arrive home → cook noodles → sleep), use **When**."
      },
      {
        "w": "As Monday was a public holiday, the commuter train was half empty.",
        "r": "As Monday was a public holiday, the commuter train was half empty.",
        "e": "The sentence is correct: **As** here means \"because\"."
      },
      {
        "w": "She waved at her parents during the bus pulled away from the terminal.",
        "r": "She waved at her parents as the bus pulled away from the terminal.",
        "e": "*During* cannot be followed by subject + verb (*the bus pulled*); replace it with **as**."
      },
      {
        "w": "As the concert went on, the crowd grew more and more enthusiastic.",
        "r": "As the concert went on, the crowd grew more and more enthusiastic.",
        "e": "The sentence is correct: two things develop gradually and simultaneously (**As**)."
      },
      {
        "w": "Please switch off the air conditioner as you leave the meeting room last.",
        "r": "Please switch off the air conditioner when you leave the meeting room last.",
        "e": "For an action done while/after finishing using a room, **when** is much more appropriate and natural."
      },
      {
        "w": "I twisted my ankle as I was stepping off the pavement.",
        "r": "I twisted my ankle as I was stepping off the pavement.",
        "e": "The sentence is correct: the ankle twisted in the middle of stepping down from the sidewalk (**as**)."
      }
    ],
    "builds": [
      {
        "sit": "The phone rang at the exact moment you sat down. (the phone / ring / just as / I / sit / down)",
        "t": "The phone rang just as I sat down."
      },
      {
        "sit": "Because you felt sleepy, you went to bed early. (as / I / feel / sleepy, / I / go / to bed / early)",
        "t": "As I felt sleepy, I went to bed early.",
        "v": [
          "I went to bed early as I felt sleepy."
        ]
      },
      {
        "sit": "The day progressed and the heat grew stronger together. (as / the day / go / on, / it / get / hotter)",
        "t": "As the day went on, it got hotter."
      },
      {
        "sit": "Maya spilled tea in the middle of carrying the tray. (Maya / spill / tea / as / she / carry / the tray)",
        "t": "Maya spilled tea as she carried the tray.",
        "v": [
          "Maya spilled tea as she was carrying the tray."
        ]
      },
      {
        "sit": "Because the bank was shut, Daniel used the ATM. (as / the bank / be / shut, / Daniel / use / the ATM)",
        "t": "As the bank was shut, Daniel used the ATM.",
        "v": [
          "Daniel used the ATM as the bank was shut."
        ]
      },
      {
        "sit": "Talk about your childhood hobby when you lived in Medan. (when / I / live / in Medan, / I / collect / stamps)",
        "t": "When I lived in Medan, I collected stamps.",
        "v": [
          "I collected stamps when I lived in Medan."
        ]
      },
      {
        "sit": "We arrived at the exact moment the gates closed. (we / arrive / just as / the gates / close)",
        "t": "We arrived just as the gates closed."
      },
      {
        "sit": "He listened to a podcast at the same time he cooked. (he / listen / to a podcast / as / he / cook)",
        "t": "He listened to a podcast as he cooked.",
        "v": [
          "As he cooked, he listened to a podcast."
        ]
      }
    ]
  },
  {
    "unit": 117,
    "summaryId": "**Like** and **as** are both often translated as \"like / as\", but their functions are different. **Like** is a preposition meaning \"similar to\" and is followed by a noun, pronoun, or **-ing** form, whereas **as** is followed by a **subject + verb** (\"as\") or followed by an **actual** profession/function (*work as a teacher*).",
    "points": [
      {
        "label": "A",
        "headingId": "like = similar to (+ noun / pronoun / -ing)",
        "ruleId": "Use **like** before a noun, pronoun (*me, this, yours*), or **-ing** form to compare the similarity of two things. **Like** also means \"for example\" (*such as*).",
        "examples": [
          "This boutique hotel feels like a traditional Javanese home.",
          "Nobody makes peanut sauce quite like my aunt.",
          "Walking into the server room was like stepping into a freezer."
        ]
      },
      {
        "label": "B",
        "headingId": "as + subject + verb & fixed expressions",
        "ruleId": "Use **as** before a clause (**subject + verb**), past participle (*as expected, as promised*), or prepositional phrase in the sense of \"in the same way as / as\". Other standard expressions: **as usual** and **as you know**.",
        "examples": [
          "Please leave all the chairs in the hall exactly as they are.",
          "As I mentioned in yesterday's email, the deadline has moved to Wednesday.",
          "In October, as in September, tourist numbers remained high."
        ]
      },
      {
        "label": "C",
        "headingId": "as + noun (actual role) vs like + noun (comparison)",
        "ruleId": "Use **as + noun** to state an actual job, position, or function of an object. Use **like + noun** when it only resembles something and is not its actual role.",
        "examples": [
          "Farah worked as a translator at an embassy for five years.",
          "We used an old wooden crate as a coffee table on our porch.",
          "Stop giving me orders — you're talking to me like a drill sergeant!"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "like (similar to / comparison)",
      "leftExample": "Rudi speaks like a lawyer, though he studies fine art.",
      "rightLabel": "as (actual role / + S + V)",
      "rightExample": "Chloe works as a corporate lawyer in Central Jakarta.",
      "noteId": "**Like a lawyer** means their style is only *like* a lawyer (even though they are not one). **As a lawyer** means that is truly their *actual profession*."
    },
    "pitfall": {
      "wrong": "My older sister has worked like a pharmacist since 2021.",
      "right": "My older sister has worked as a pharmacist since 2021.",
      "whyId": "To state an actual profession or position, always use **as** (*work as a pharmacist*), not *like*."
    },
    "gaps": [
      {
        "s": "Your handwriting looks almost exactly ___ your father's.",
        "a": "like",
        "o": [
          "as",
          "such",
          "same"
        ],
        "e": "Comparing similarity with a noun phrase (*your father's*) requires **like**."
      },
      {
        "s": "Before opening her own bakery, Maya worked ___ a pastry chef in Singapore.",
        "a": "as",
        "o": [
          "like",
          "for",
          "by"
        ],
        "e": "*A pastry chef* is Maya's actual job, so use **as**."
      },
      {
        "s": "Please assemble the bookshelf ___ shown in the instruction booklet.",
        "a": "as",
        "o": [
          "like",
          "same",
          "such"
        ],
        "e": "Before the participles *shown / instructed / promised*, use the standard form **as** (\"as shown\")."
      },
      {
        "s": "What's that sweet aroma in the kitchen? It smells ___ pandan cake.",
        "a": "like",
        "o": [
          "as",
          "of as",
          "same as"
        ],
        "e": "**Smell like + noun** expresses \"it smells like...\"."
      },
      {
        "s": "During the camping trip, I rolled up my fleece jacket and used it ___ a pillow.",
        "a": "as",
        "o": [
          "like",
          "for",
          "into"
        ],
        "e": "**Use something as...** expresses the actual function of the object when used (as a pillow)."
      },
      {
        "s": "On Friday, ___ on Thursday, the morning commuter train was packed.",
        "a": "as",
        "o": [
          "like",
          "such",
          "for"
        ],
        "e": "Before a prepositional phrase (*on Thursday*), use **as** (\"as on Thursday\")."
      },
      {
        "s": "___ usual, Pak Hendra was the first person to arrive at the office.",
        "a": "As",
        "o": [
          "Such",
          "Same",
          "So"
        ],
        "e": "The standard expression for \"as usual\" is **As usual**."
      },
      {
        "s": "I prefer sweet tropical fruits, ___ mangoes, papayas, and pineapples.",
        "a": "like",
        "o": [
          "as",
          "so as",
          "same as"
        ],
        "e": "**Like** here means \"for example / like\" (*such as*) to give an example."
      },
      {
        "s": "The news of the sudden closure came ___ a complete shock to all the staff.",
        "a": "as",
        "o": [
          "like",
          "for",
          "with"
        ],
        "e": "The fixed English expression is **come as a shock / surprise**."
      },
      {
        "s": "Trying to organise those old receipts was ___ looking for a needle in a haystack.",
        "a": "like",
        "o": [
          "as",
          "such",
          "so"
        ],
        "e": "Before the **-ing** form (*looking*) for a comparison, use **like**."
      },
      {
        "s": "Maya is widely regarded ___ one of the finest young architects in Bandung.",
        "a": "as",
        "o": [
          "like",
          "for",
          "to"
        ],
        "e": "The verb *regard* always pairs with **as** (*regarded as* = considered as)."
      },
      {
        "s": "After a twelve-hour shift at the hospital, Ardi slept ___ a log.",
        "a": "like",
        "o": [
          "as",
          "for",
          "with"
        ],
        "e": "The comparison for sleeping very soundly uses **like**: *sleep like a log*."
      },
      {
        "s": "Everything at the wedding reception went smoothly, ___ planned.",
        "a": "as",
        "o": [
          "like",
          "for",
          "by"
        ],
        "e": "Use **as planned** (\"as planned\"); the form *like planned* is non-standard."
      },
      {
        "s": "He's twenty-five years old, yet he sometimes behaves ___ a sulky teenager.",
        "a": "like",
        "o": [
          "as",
          "such",
          "for"
        ],
        "e": "She is no longer a teenager, she is just acting *like* a teenager (**behave like**)."
      }
    ],
    "fixes": [
      {
        "w": "Tari joined our company as an intern, and her brother works like a graphic designer.",
        "r": "Tari joined our company as an intern, and her brother works as a graphic designer.",
        "e": "Someone's actual profession uses **work as** (*works as a graphic designer*), not *like*."
      },
      {
        "w": "This iced tea tastes just like fresh lemongrass and honey.",
        "r": "This iced tea tastes just like fresh lemongrass and honey.",
        "e": "The sentence is already correct: **taste like + noun** compares taste."
      },
      {
        "w": "You can use this glass jar like a vase for those sunflowers.",
        "r": "You can use this glass jar as a vase for those sunflowers.",
        "e": "Using a jar to function as a vase uses the pattern **use ... as a vase**."
      },
      {
        "w": "Please keep the lab equipment clean, exactly as instructed.",
        "r": "Please keep the lab equipment clean, exactly as instructed.",
        "e": "The sentence is already correct: **as instructed** is the standard form for \"as instructed\"."
      },
      {
        "w": "What a spacious apartment — the living room is as a hotel lobby!",
        "r": "What a spacious apartment — the living room is like a hotel lobby!",
        "e": "His living room is not a real hotel lobby, but rather *like* a hotel lobby (**like**)."
      },
      {
        "w": "As promised, Daniel returned the borrowed books before Monday.",
        "r": "As promised, Daniel returned the borrowed books before Monday.",
        "e": "The sentence is already correct: **As promised** means \"as promised\"."
      },
      {
        "w": "Riding that high-speed train felt as flying in a plane.",
        "r": "Riding that high-speed train felt like flying in a plane.",
        "e": "Before an *-ing* verb (*flying*) for similarity, use **like**, not *as*."
      },
      {
        "w": "Emma started her career as a radio newsreader in Surabaya.",
        "r": "Emma started her career as a radio newsreader in Surabaya.",
        "e": "The sentence is already correct: **as a radio newsreader** states the actual job."
      }
    ],
    "builds": [
      {
        "sit": "Say that Maya's real profession is a dentist. (Maya / work / as / a dentist)",
        "t": "Maya works as a dentist."
      },
      {
        "sit": "Compare the cold water in the pool to ice. (the water / feel / like / ice)",
        "t": "The water feels like ice."
      },
      {
        "sit": "Tell Daniel to leave the documents untouched in their current state. (leave / the documents / as / they / be)",
        "t": "Leave the documents as they are."
      },
      {
        "sit": "You used a thick dictionary for the function of a doorstop. (we / use / a dictionary / as / a doorstop)",
        "t": "We used a dictionary as a doorstop."
      },
      {
        "sit": "Say that Liam sings in a way that resembles a professional. (Liam / sing / like / a professional)",
        "t": "Liam sings like a professional."
      },
      {
        "sit": "Just as happens every time, the bus arrived late. (as / usual, / the bus / arrive / late)",
        "t": "As usual, the bus arrived late.",
        "v": [
          "The bus arrived late, as usual.",
          "The bus arrived late as usual."
        ]
      },
      {
        "sit": "Compare swimming in the bay to swimming in a lake. (it's / like / swim / in a lake)",
        "t": "It's like swimming in a lake.",
        "v": [
          "It is like swimming in a lake."
        ]
      },
      {
        "sit": "Everything turned out just the way people expected. (everything / go / exactly / as / expected)",
        "t": "Everything went exactly as expected."
      }
    ]
  },
  {
    "unit": 118,
    "summaryId": "Use **as if** or **as though** (and **like** in casual conversation) to describe the impression of what we see, hear, or feel (\"seolah-olah / kelihatannya seperti\"). If the situation might be true now, use the **present tense**; but if it is clearly **unreal / contrary to fact**, use the **past tense** after **as if / as though**.",
    "points": [
      {
        "label": "A",
        "headingId": "look / sound / feel + as if / as though (+ like)",
        "ruleId": "After sensory verbs like **look**, **sound**, **feel**, **smell**, or **taste**, use **as if / as though + subject + verb** to describe an impression. In casual spoken English, **like** is also frequently used.",
        "examples": [
          "That mango looks as if it's ripe enough to eat now.",
          "Liam sounded on the phone as though he had just woken up.",
          "My legs feel like they're made of lead after climbing those stairs."
        ]
      },
      {
        "label": "B",
        "headingId": "It looks as if ... / It sounds as though ...",
        "ruleId": "The pattern **It looks as if...** or **It sounds as though...** is used to draw conclusions from signs that are currently visible or audible.",
        "examples": [
          "Look at those dark clouds over Kemang — it looks as if it's going to pour.",
          "The crowd is roaring loudly; it sounds as though our team has scored.",
          "Sari isn't at the stop yet. It looks like she's missed the early bus."
        ]
      },
      {
        "label": "C",
        "headingId": "Other verbs + as if / as though",
        "ruleId": "**As if** and **as though** can also be used after ordinary action verbs (*run, act, speak, stare*) to describe the way someone does something.",
        "examples": [
          "He dashed out of the café as if he had forgotten something urgent.",
          "Why are you staring at me as though you've seen a ghost?"
        ]
      },
      {
        "label": "D",
        "headingId": "Past tense after as if / as though for unreal situations",
        "ruleId": "When the situation after **as if / as though** is clearly **unreal** (contrary to current reality), use the **past simple** (or **were** for all subjects).",
        "examples": [
          "Daniel talks about Bali as if he lived there, though he only visited once.",
          "She orders everyone around the office as though she owned the company.",
          "Don't treat me as if I were a five-year-old child!"
        ]
      }
    ],
    "contrast": {
      "leftLabel": "as if + present (real possibility)",
      "leftExample": "Look at Emma's eyes — she looks as if she needs some sleep.",
      "rightLabel": "as if + past (unreal / imaginary)",
      "rightExample": "Ardi spends money as if he were a billionaire, even though he's broke.",
      "noteId": "Emma truly looks like she lacks sleep (**needs**). Conversely, Ardi is clearly *not* a billionaire, so the imaginary past form (**were**) is used."
    },
    "pitfall": {
      "wrong": "He gives medical advice to everyone as if he is a qualified doctor, but he's an accountant.",
      "right": "He gives medical advice to everyone as if he were a qualified doctor, but he's an accountant.",
      "whyId": "Since the fact is that she is an accountant (not a doctor), the clause after **as if** is contrary to present fact, so it must use **were** (or *was*)."
    },
    "gaps": [
      {
        "s": "Look at the length of that queue! It looks ___ we'll be waiting for an hour.",
        "a": "as if",
        "o": [
          "although",
          "unless",
          "despite"
        ],
        "e": "**It looks as if + clause** expresses a conclusion drawn from the long queue in sight."
      },
      {
        "c": "Oliver has never even been inside a cockpit, yet he keeps lecturing the pilot.",
        "s": "Oliver talks about aviation as if he ___ how to fly a jet.",
        "a": "knew",
        "o": [
          "knows",
          "will know",
          "has known"
        ],
        "e": "The fact is Oliver does not know how to fly a jet, so use the imaginary past simple **knew**."
      },
      {
        "s": "Can you smell something burning? It smells as ___ someone left toast in the grill.",
        "a": "though",
        "o": [
          "like",
          "even",
          "such"
        ],
        "e": "After the word **as**, the correct pair is **though** (*as though* = *as if*)."
      },
      {
        "c": "Chloe is sneezing and holding a tissue.",
        "s": "You sound as if you ___ catching a cold.",
        "a": "are",
        "o": [
          "were",
          "had been",
          "would be"
        ],
        "e": "The symptoms are real right now, so use the present tense **are** (*are catching a cold*)."
      },
      {
        "c": "Farhan is only a junior intern, not the head of the department.",
        "s": "Farhan sometimes speaks to senior staff as though he ___ the whole department.",
        "a": "ran",
        "o": [
          "runs",
          "is running",
          "will run"
        ],
        "e": "Since Farhan is not the department head, use the past form **ran** for a currently unreal situation."
      },
      {
        "s": "The street outside is soaking wet. It looks ___ it rained heavily during the night.",
        "a": "as though",
        "o": [
          "even though",
          "in spite of",
          "unless"
        ],
        "e": "**It sounds as though** (\"kelihatannya seperti\") introduces a conclusion based on the wet road."
      },
      {
        "c": "We met just yesterday, so of course you remember me!",
        "s": "Why are you looking at me as if you ___ me?",
        "a": "didn't know",
        "o": [
          "don't know",
          "won't know",
          "haven't known"
        ],
        "e": "The reality is that the person you are talking to knows you, so use the past form **didn't know**."
      },
      {
        "s": "I've just had a big bowl of soto, yet I still feel ___ I haven't eaten all day.",
        "a": "as if",
        "o": [
          "despite",
          "although",
          "unless"
        ],
        "e": "**Feel as if + subject + verb** describes how something feels (\"merasa seolah-olah...\")."
      },
      {
        "c": "Nobody blames you at all, so relax.",
        "s": "Stop apologising as though everything ___ your fault.",
        "a": "were",
        "o": [
          "is",
          "will be",
          "has been"
        ],
        "e": "Since it is not your fault (unreal), use **were** after *as though*."
      },
      {
        "s": "Listen to that thunder rumbling! It ___ as if a storm is heading straight towards us.",
        "a": "sounds",
        "o": [
          "hears",
          "listens",
          "watches"
        ],
        "e": "For an impression based on the sound of thunder, use **It sounds as if...**."
      },
      {
        "s": "She walked straight past our table ___ she hadn't noticed us waving.",
        "a": "as though",
        "o": [
          "despite",
          "in case",
          "unless"
        ],
        "e": "**As though** connects the action *walked past* with the impression of \"not seeing anyone\"."
      },
      {
        "c": "Relax — we still have two full hours before boarding.",
        "s": "Slow down! You're rushing through the terminal as if the gate ___ closing right now.",
        "a": "were",
        "o": [
          "is",
          "will be",
          "has been"
        ],
        "e": "The gate is not closed yet (still two hours to go), so use the unreal form **were**."
      },
      {
        "s": "This synthetic bag is remarkably soft — it feels ___ real calfskin.",
        "a": "like",
        "o": [
          "as",
          "as though",
          "as if"
        ],
        "e": "*Real calfskin* is a noun phrase without a verb, so only **like** is correct."
      },
      {
        "c": "Traffic hasn't moved an inch in twenty minutes.",
        "s": "It looks as if we ___ going to be late for dinner.",
        "a": "are",
        "o": [
          "were",
          "had been",
          "would"
        ],
        "e": "This possibility of being late is very real based on the current traffic jam, so use **are**."
      }
    ],
    "fixes": [
      {
        "w": "Maya knows nothing about engines, yet she talks as if she is a mechanic.",
        "r": "Maya knows nothing about engines, yet she talks as if she were a mechanic.",
        "e": "Since Maya is clearly not a mechanic, use the unreal form **were** after *as if*."
      },
      {
        "w": "The soup tastes as though it needs a pinch more salt.",
        "r": "The soup tastes as though it needs a pinch more salt.",
        "e": "The sentence is correct: the soup truly tastes like it lacks salt (**needs**)."
      },
      {
        "w": "This artificial grass feels as if real turf under your feet.",
        "r": "This artificial grass feels like real turf under your feet.",
        "e": "*As if* must be followed by a subject + verb; before the noun *real turf*, use **like**."
      },
      {
        "w": "He greeted us warmly as if we had been close friends for decades.",
        "r": "He greeted us warmly as if we had been close friends for decades.",
        "e": "The sentence is correct: **as if + past perfect** describes a past comparison."
      },
      {
        "w": "Look at the empty car park — it looks despite everyone has gone home.",
        "r": "Look at the empty car park — it looks as if everyone has gone home.",
        "e": "Replace *despite* with **as if** to express the impression (\"it looks as if everyone has gone home\")."
      },
      {
        "w": "Why does Daniel always act as though the rules didn't apply to him?",
        "r": "Why does Daniel always act as though the rules didn't apply to him?",
        "e": "The sentence is correct: the fact is the rule still applies to Daniel, so **didn't apply** is correct."
      },
      {
        "w": "You're shivering! You look as if freezing.",
        "r": "You're shivering! You look as if you're freezing.",
        "e": "After **as if**, include a complete subject and verb (**you're freezing**)."
      },
      {
        "w": "It sounds as though the neighbours are moving heavy furniture upstairs.",
        "r": "It sounds as though the neighbours are moving heavy furniture upstairs.",
        "e": "The sentence is correct: **It sounds as though + present continuous** for a situation that truly sounds that way."
      }
    ],
    "builds": [
      {
        "sit": "Dark clouds are gathering; predict rain using \"looks as if\". (it / look / as if / it's / going / to rain)",
        "t": "It looks as if it's going to rain.",
        "v": [
          "It looks as if it is going to rain."
        ]
      },
      {
        "sit": "Liam isn't rich, yet he spends money that way. (Liam / spend / money / as if / he / be / rich)",
        "t": "Liam spends money as if he were rich.",
        "v": [
          "Liam spends money as if he was rich."
        ]
      },
      {
        "sit": "Sari's voice on the phone suggested she was crying. (Sari / sound / as though / she / be / crying)",
        "t": "Sari sounded as though she was crying.",
        "v": [
          "Sari sounded as though she were crying."
        ]
      },
      {
        "sit": "Tell your friend not to treat you like a child (use \"as if\" + \"were\"). (don't / treat / me / as if / I / be / a child)",
        "t": "Don't treat me as if I were a child.",
        "v": [
          "Do not treat me as if I were a child.",
          "Don't treat me as if I was a child."
        ]
      },
      {
        "sit": "He doesn't own the hotel, yet he acts that way. (he / act / as though / he / own / the hotel)",
        "t": "He acts as though he owned the hotel."
      },
      {
        "sit": "Judging by the quiet house, nobody seems to be home. (it / look / as if / nobody / be / home)",
        "t": "It looks as if nobody is home."
      },
      {
        "sit": "You slept eight hours, yet you still feel exhausted. (I / feel / as if / I / haven't / slept)",
        "t": "I feel as if I haven't slept.",
        "v": [
          "I feel as if I have not slept."
        ]
      },
      {
        "sit": "Ardi ran out as if someone was chasing him. (Ardi / run / out / as if / someone / be / chasing / him)",
        "t": "Ardi ran out as if someone was chasing him.",
        "v": [
          "Ardi ran out as if someone were chasing him."
        ]
      }
    ]
  },
  {
    "unit": 119,
    "summaryId": "**During**, **for**, and **while** all relate to time periods, but they have strict rules. Use **during + noun** to answer *when* something happens, **for + time duration** to answer *how long*, and **while + subject + verb** to state *while doing something*.",
    "points": [
      {
        "label": "A",
        "headingId": "during + noun (when it happens)",
        "ruleId": "Use **during** followed by a **noun** (*during the meeting, during the dry season*) to show within which event or part of time something happens — not how long.",
        "examples": [
          "Several people's phones rang during the symphony performance.",
          "Many streets near the river flooded during the monsoon season.",
          "Did you take any notes during Prof. Wibowo's lecture?"
        ]
      },
      {
        "label": "B",
        "headingId": "for + time period (how long)",
        "ruleId": "Use **for** followed by a **measurement/count of time** (*for twenty minutes, for three days, for ages*) to answer the question *how long*. Do not use *during* for numbered durations.",
        "examples": [
          "We waited at the ferry terminal for almost three hours.",
          "My cousin lived in Yogyakarta for six years before moving to Bali.",
          "I haven't played badminton for months."
        ]
      },
      {
        "label": "C",
        "headingId": "while + subject + verb",
        "ruleId": "Use **while** followed by a clause (**subject + verb**), unlike **during** which is followed by a noun. For the future after **while**, use the **present tense** (not *will*).",
        "examples": [
          "Ardi fell asleep while he was watching a documentary on TV.",
          "Can you keep an eye on my suitcase while I buy a coffee?",
          "We met plenty of friendly hikers while we were staying in Batu."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "during + noun / for + duration",
      "leftExample": "It rained during the match — in fact, it rained for two hours.",
      "rightLabel": "while + subject + verb",
      "rightExample": "It rained while they were playing the match.",
      "noteId": "**During** is followed by the name of an event/time (*the match*), **for** is followed by the duration (*two hours*), while **while** is followed by a subject + verb (*they were playing*)."
    },
    "pitfall": {
      "wrong": "Our family rented a cottage in Puncak during four days.",
      "right": "Our family rented a cottage in Puncak for four days.",
      "whyId": "Because *four days* states **how long**, use **for**, not *during*."
    },
    "gaps": [
      {
        "s": "Nobody spoke a single word ___ the thirty-minute exam.",
        "a": "during",
        "o": [
          "while",
          "for",
          "as"
        ],
        "e": "*The thirty-minute exam* is a noun phrase referring to an activity, so use **during**."
      },
      {
        "s": "We've been stuck at this toll gate ___ forty-five minutes!",
        "a": "for",
        "o": [
          "during",
          "while",
          "since"
        ],
        "e": "*Forty-five minutes* answers how long, so it must use **for**."
      },
      {
        "s": "Sari twisted her wrist ___ she was lifting a heavy box of books.",
        "a": "while",
        "o": [
          "during",
          "for",
          "despite"
        ],
        "e": "Followed by the clause *she was lifting*, so use the conjunction **while**."
      },
      {
        "s": "Please put your phone on silent mode ___ the ceremony.",
        "a": "during",
        "o": [
          "while",
          "for",
          "as"
        ],
        "e": "Before an event noun (*the ceremony*), use **during**."
      },
      {
        "s": "Please wait in the reception area while the technician ___ your laptop.",
        "a": "checks",
        "o": [
          "will check",
          "checked",
          "would check"
        ],
        "e": "For future events after **while**, use the present simple (**checks**), not *will check*."
      },
      {
        "s": "Liam worked as a barista in Melbourne ___ two summers.",
        "a": "for",
        "o": [
          "during",
          "while",
          "in"
        ],
        "e": "*Two summers* states the duration of time Liam worked there (**for**)."
      },
      {
        "s": "___ we were having dinner on the rooftop, fireworks lit up the harbour.",
        "a": "While",
        "o": [
          "During",
          "For",
          "Despite"
        ],
        "e": "Followed by subject + verb (*we were having*), so choose **While**."
      },
      {
        "s": "I woke up three times ___ the night because of the thunderstorm.",
        "a": "during",
        "o": [
          "while",
          "for",
          "since"
        ],
        "e": "**During the night** answers *when* I woke up (in the middle of that night)."
      },
      {
        "s": "The museum will remain closed ___ six weeks for roof renovations.",
        "a": "for",
        "o": [
          "during",
          "while",
          "until"
        ],
        "e": "*Six weeks* is the duration of the closure, so use **for**."
      },
      {
        "s": "Did you make many new friends ___ your exchange semester in Seoul?",
        "a": "during",
        "o": [
          "while",
          "for",
          "as"
        ],
        "e": "*Your exchange semester* is an activity period noun phrase, so it is followed by **during**."
      },
      {
        "s": "Don't open the oven door ___ the soufflé is baking.",
        "a": "while",
        "o": [
          "during",
          "for",
          "by"
        ],
        "e": "There is a subject + verb (*the soufflé is baking*), so use **while**."
      },
      {
        "s": "Oliver was so exhausted that he slept ___ eleven hours straight.",
        "a": "for",
        "o": [
          "during",
          "while",
          "until"
        ],
        "e": "*Eleven hours* is Oliver's sleep duration, so it uses **for**."
      },
      {
        "s": "Someone knocked on the front door ___ I was drying my hair.",
        "a": "while",
        "o": [
          "during",
          "for",
          "despite"
        ],
        "e": "**While** connects a short event with an ongoing activity (*I was drying*)."
      },
      {
        "s": "Hotel rates usually go up sharply ___ the school holidays.",
        "a": "during",
        "o": [
          "while",
          "for",
          "since"
        ],
        "e": "**During the school holidays** states when the hotel rates went up."
      }
    ],
    "fixes": [
      {
        "w": "Sofia stayed with her grandparents in Semarang during two weeks.",
        "r": "Sofia stayed with her grandparents in Semarang for two weeks.",
        "e": "For a time duration (*two weeks*), use **for**, not *during*."
      },
      {
        "w": "I accidentally deleted the file while I was cleaning up my desktop.",
        "r": "I accidentally deleted the file while I was cleaning up my desktop.",
        "e": "The sentence is correct: **while** is followed by subject + verb (*I was cleaning up*)."
      },
      {
        "w": "Several passengers felt seasick while the rough crossing to Lombok.",
        "r": "Several passengers felt seasick during the rough crossing to Lombok.",
        "e": "*The rough crossing* is a noun phrase without a verb, so replace *while* with **during**."
      },
      {
        "w": "They discussed the new marketing budget for nearly three hours.",
        "r": "They discussed the new marketing budget for nearly three hours.",
        "e": "The sentence is correct: **for** is used before the duration of *nearly three hours*."
      },
      {
        "w": "I'll water your plants while you will be away in Makassar next week.",
        "r": "I'll water your plants while you are away in Makassar next week.",
        "e": "Do not use *will* inside the **while** clause; use the present simple (**are**)."
      },
      {
        "w": "We sheltered under an awning during the sudden afternoon downpour.",
        "r": "We sheltered under an awning during the sudden afternoon downpour.",
        "e": "The sentence is correct: **during** is followed by the event noun (*the sudden afternoon downpour*)."
      },
      {
        "w": "Maya took dozens of notes during the speaker was presenting.",
        "r": "Maya took dozens of notes while the speaker was presenting.",
        "e": "Because it is followed by the clause *the speaker was presenting*, use **while**."
      },
      {
        "w": "He hasn't eaten any fried snacks for a whole month.",
        "r": "He hasn't eaten any fried snacks for a whole month.",
        "e": "The sentence is correct: **for a whole month** states the time duration."
      }
    ],
    "builds": [
      {
        "sit": "Say that Daniel fell asleep in the middle of the flight. (Daniel / fall / asleep / during / the flight)",
        "t": "Daniel fell asleep during the flight."
      },
      {
        "sit": "Say how long it rained yesterday: three hours. (it / rain / for / three hours / yesterday)",
        "t": "It rained for three hours yesterday.",
        "v": [
          "Yesterday it rained for three hours."
        ]
      },
      {
        "sit": "Sari found a coin when she was digging in the garden. (Sari / find / a coin / while / she / be / digging)",
        "t": "Sari found a coin while she was digging.",
        "v": [
          "While she was digging, Sari found a coin."
        ]
      },
      {
        "sit": "Ask your friend to hold your bag when you tie your shoelaces. (hold / my bag / while / I / tie / my shoelaces)",
        "t": "Hold my bag while I tie my shoelaces."
      },
      {
        "sit": "We waited at the clinic for a duration of two hours. (we / wait / at the clinic / for / two hours)",
        "t": "We waited at the clinic for two hours."
      },
      {
        "sit": "Nobody spoke in the middle of the presentation. (nobody / speak / during / the presentation)",
        "t": "Nobody spoke during the presentation."
      },
      {
        "sit": "Liam read a novel while he waited for the train. (Liam / read / a novel / while / he / wait)",
        "t": "Liam read a novel while he waited.",
        "v": [
          "While he waited, Liam read a novel."
        ]
      },
      {
        "sit": "Say you have lived in Bekasi for a period of five years. (I've / live / in Bekasi / for / five years)",
        "t": "I've lived in Bekasi for five years.",
        "v": [
          "I have lived in Bekasi for five years."
        ]
      }
    ]
  },
  {
    "unit": 120,
    "summaryId": "Use **by (+ time)** to state the **deadline** by which something must be completed (\"at the latest / by or before\"). Conversely, use **until / till** to state **how long a state or action continues** up to a certain point in time (\"up to / till\"). The pattern **by the time...** connects a point in time with another event that has already occurred.",
    "points": [
      {
        "label": "A",
        "headingId": "by = no later than (deadline)",
        "ruleId": "Use **by + time** when an action happens at or before that point in time. The focus is on the **completion deadline**.",
        "examples": [
          "All scholarship applications must arrive by 31 March.",
          "If we leave now, we should be in Bandung by lunchtime.",
          "Where is Maya? She promised she'd be here by seven o'clock."
        ]
      },
      {
        "label": "B",
        "headingId": "until (or till) = continues on up to",
        "ruleId": "Use **until** to explain how long an activity or situation **continues** before stopping. In negative sentences, *not ... until* means \"not happening until... \".",
        "examples": [
          "Let's wait inside the café until the rain stops.",
          "I'll be working on this report until Friday afternoon.",
          "The baby didn't fall asleep until midnight."
        ]
      },
      {
        "label": "C",
        "headingId": "by the time ... and by then",
        "ruleId": "Use **by the time + subject + verb** to say that by the time the second event arrives, the first event has already happened (*will have done* for the future, *had done* for the past). Also use **by then / by that time**.",
        "examples": [
          "Hurry up! By the time we get to the bakery, the croissants will have sold out.",
          "By the time the firefighters arrived, the neighbours had already put out the fire.",
          "Ardi finally reached the pier at 5.15, but the ferry had left by then."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "by (deadline / completion point)",
      "leftExample": "I have to return these library books by Thursday.",
      "rightLabel": "until (continues on up to)",
      "rightExample": "I can keep these library books until Thursday.",
      "noteId": "**Return ... by Thursday** is a single action of returning no later than Thursday. **Keep ... until Thursday** is a state of keeping that continues up until Thursday."
    },
    "pitfall": {
      "wrong": "Please send your expense receipts to finance until Friday noon.",
      "right": "Please send your expense receipts to finance by Friday noon.",
      "whyId": "Sending the receipt is an action with a deadline (\"by Friday noon at the latest\"), so it requires **by**, not *until*."
    },
    "gaps": [
      {
        "s": "My passport expires next month, so I need to renew it ___ the end of April.",
        "a": "by",
        "o": [
          "until",
          "for",
          "during"
        ],
        "e": "Renewing a passport has a completion deadline of the end of April (**by**)."
      },
      {
        "s": "The swimming pool stays open ___ nine o'clock every evening.",
        "a": "until",
        "o": [
          "by",
          "for",
          "in"
        ],
        "e": "The state of the pool staying open continues until nine o'clock (**until**)."
      },
      {
        "s": "I'm going away to Medan tomorrow and won't be back ___ next Tuesday.",
        "a": "until",
        "o": [
          "by",
          "since",
          "for"
        ],
        "e": "The state of \"not returning yet\" continues until next Tuesday (*won't be back until...*)."
      },
      {
        "s": "Can you finish editing the video ___ tomorrow morning? The client needs it at nine.",
        "a": "by",
        "o": [
          "until",
          "while",
          "during"
        ],
        "e": "Finishing the edits has a deadline of tomorrow morning (**by**)."
      },
      {
        "s": "By the time we found our seats in the cinema, the trailers ___ already finished.",
        "a": "had",
        "o": [
          "have",
          "will",
          "were"
        ],
        "e": "For events completed before a point in the past (*By the time we found...*), use the past perfect (**had**)."
      },
      {
        "s": "Don't pay the contractor the full amount ___ the roof repair is completely finished.",
        "a": "until",
        "o": [
          "by",
          "by the time",
          "for"
        ],
        "e": "Hold full payment *until* the roof repairs are completely finished (**until**)."
      },
      {
        "s": "Traffic is awful today. By the time we ___ home, dinner will be cold.",
        "a": "get",
        "o": [
          "will get",
          "got",
          "would get"
        ],
        "e": "The time clause **By the time...** for the future uses the present simple (**get**), not *will get*."
      },
      {
        "s": "Please let us know ___ Wednesday whether you can attend the wedding.",
        "a": "by",
        "o": [
          "until",
          "during",
          "since"
        ],
        "e": "Giving a confirmation update no later than Wednesday uses **by**."
      },
      {
        "s": "Liam studied in the campus library from two o'clock ___ seven.",
        "a": "until",
        "o": [
          "by",
          "for",
          "at"
        ],
        "e": "The matching pair for the time range *from ...* is **until** (\"from two until seven\")."
      },
      {
        "s": "The concert tickets went on sale at ten, and ___ 10.15 every single seat was gone.",
        "a": "by",
        "o": [
          "until",
          "for",
          "during"
        ],
        "e": "At or before 10:15, all seats were already sold out (**by 10.15**)."
      },
      {
        "s": "Sari's flight lands at 1 a.m. Unluckily, the airport train will have stopped running ___ then.",
        "a": "by",
        "o": [
          "until",
          "for",
          "during"
        ],
        "e": "**By then** (\"by that time\") pairs with the future perfect *will have stopped*."
      },
      {
        "s": "Let's stay on the beach ___ the sun goes down.",
        "a": "until",
        "o": [
          "by",
          "for",
          "during"
        ],
        "e": "We stayed at the beach *until* the sun set (**until**)."
      },
      {
        "s": "By the time Daniel ___ thirty, he wants to have opened his own coffee roastery.",
        "a": "turns",
        "o": [
          "will turn",
          "turned",
          "would turn"
        ],
        "e": "After **By the time** for the future, use the present simple **turns**."
      },
      {
        "s": "I hope the courier delivers the birthday cake ___ 4 p.m. because the party starts at 4.30.",
        "a": "by",
        "o": [
          "until",
          "while",
          "for"
        ],
        "e": "The cake must arrive by 4 p.m. at the latest before the event starts (**by 4 p.m.**)."
      }
    ],
    "fixes": [
      {
        "w": "Every employee must complete the safety quiz until Friday at 5 p.m.",
        "r": "Every employee must complete the safety quiz by Friday at 5 p.m.",
        "e": "Completing the quiz has a strict deadline, so change *until* to **by**."
      },
      {
        "w": "We waited at the platform until the last train pulled in.",
        "r": "We waited at the platform until the last train pulled in.",
        "e": "The sentence is correct: the waiting activity continues *until* the last train arrives."
      },
      {
        "w": "I'll stay at my desk by six o'clock, and then I'll head to the gym.",
        "r": "I'll stay at my desk until six o'clock, and then I'll head to the gym.",
        "e": "Staying at the desk is a state that continues until six o'clock (**until**)."
      },
      {
        "w": "By the time I opened the message, the flash sale had already ended.",
        "r": "By the time I opened the message, the flash sale had already ended.",
        "e": "The sentence is correct: **By the time + past simple** is followed by the **past perfect** (*had ended*)."
      },
      {
        "w": "By the time the guests will arrive tonight, I'll have finished cooking.",
        "r": "By the time the guests arrive tonight, I'll have finished cooking.",
        "e": "Do not use *will* after **By the time**; use the present simple **arrive**."
      },
      {
        "w": "If you order before noon, the parcel will reach you by tomorrow evening.",
        "r": "If you order before noon, the parcel will reach you by tomorrow evening.",
        "e": "The sentence is correct: **by tomorrow evening** expresses no later than tomorrow night."
      },
      {
        "w": "Maya didn't learn how to ride a bike by she was fourteen.",
        "r": "Maya didn't learn how to ride a bike until she was fourteen.",
        "e": "The pattern *didn't ... until* states that something only happened at that age (**until**)."
      },
      {
        "w": "The exhibition runs at the National Gallery until 20 November.",
        "r": "The exhibition runs at the National Gallery until 20 November.",
        "e": "The sentence is correct: the exhibition continues until November 20 (**until**)."
      }
    ],
    "builds": [
      {
        "sit": "Tell Daniel the deadline to return your drill is Sunday. (please / return / my drill / by / Sunday)",
        "t": "Please return my drill by Sunday."
      },
      {
        "sit": "Say that you will remain at the office continuously up to seven. (I'll / stay / at the office / until / seven)",
        "t": "I'll stay at the office until seven.",
        "v": [
          "I will stay at the office until seven."
        ]
      },
      {
        "sit": "The shops were already shut when we arrived. (by the time / we / arrive, / the shops / had / shut)",
        "t": "By the time we arrived, the shops had shut.",
        "v": [
          "The shops had shut by the time we arrived."
        ]
      },
      {
        "sit": "Say that Maya did not wake up before ten o'clock. (Maya / didn't / wake / up / until / ten)",
        "t": "Maya didn't wake up until ten.",
        "v": [
          "Maya did not wake up until ten."
        ]
      },
      {
        "sit": "Promise to finish the slides no later than noon. (I'll / finish / the slides / by / noon)",
        "t": "I'll finish the slides by noon.",
        "v": [
          "I will finish the slides by noon."
        ]
      },
      {
        "sit": "Tell your friend to wait indoors up to the moment the storm passes. (wait / inside / until / the storm / pass)",
        "t": "Wait inside until the storm passes."
      },
      {
        "sit": "When Liam arrives, the film will already be over. (the film / will / have / ended / by the time / Liam / arrive)",
        "t": "The film will have ended by the time Liam arrives.",
        "v": [
          "By the time Liam arrives, the film will have ended."
        ]
      },
      {
        "sit": "You can keep the room up to noon tomorrow. (you / can / keep / the room / until / noon)",
        "t": "You can keep the room until noon."
      }
    ]
  },
  {
    "unit": 121,
    "summaryId": "Time prepositions go from most specific to broadest: use **at** for times and specific points in time (*at 6.30, at midnight*), **on** for days and dates (*on Friday, on 17 August*), and **in** for long periods such as months, years, seasons, and centuries (*in May, in 2025*). Remember that we do **not** use *at/on/in* before the words **this, last, next,** and **every**.",
    "points": [
      {
        "label": "A",
        "headingId": "at (time), on (day & date), in (month, year, season)",
        "ruleId": "Use **at** for times (*at 8 o'clock, at noon, at sunset*), **on** for days of the week and calendar dates (*on Tuesday, on 21 April, on New Year's Day*), and **in** for months, years, decades, or seasons (*in July, in 1998, in the rainy season*).",
        "examples": [
          "The first commuter train leaves Bogor at 4.30 a.m.",
          "Indonesia celebrates Independence Day on 17 August.",
          "My grandparents got married in 1974."
        ]
      },
      {
        "label": "B",
        "headingId": "Special expressions with at",
        "ruleId": "Use **at** in fixed phrases like **at night**, **at the moment / at present**, **at the same time**, and holiday periods like **at Lebaran / at Christmas** (but **on Christmas Day** because the word *Day* is included).",
        "examples": [
          "The jasmine flowers in our yard smell strongest at night.",
          "Sari is busy with a client at the moment, so could you call back later?",
          "Both trains pulled into the station at the exact same time."
        ]
      },
      {
        "label": "C",
        "headingId": "in the morning vs on Monday morning",
        "ruleId": "Use **in** for general parts of the day (**in the morning, in the afternoon, in the evening**), but change it to **on** when paired with a day of the week (**on Monday morning, on Saturday night**).",
        "examples": [
          "I usually drink black coffee in the morning.",
          "Are you free for a quick call on Wednesday afternoon?",
          "We had grilled fish by the beach on Sunday evening."
        ]
      },
      {
        "label": "D",
        "headingId": "No preposition (next/last/every) & in = a certain time from now",
        "ruleId": "Do not use *at/on/in* before **this, last, next, every** (*next week, every Tuesday*). Also, **in + duration** means \"a certain amount of time from now\" (*in ten minutes* = ten minutes from now) or the time it takes to complete something.",
        "examples": [
          "We're visiting our relatives in Padang next month.",
          "Hurry up — boarding starts in fifteen minutes!",
          "Liam finished the whole crossword puzzle in five minutes."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "in the morning / in October",
      "leftExample": "I like jogging in the morning, especially in October.",
      "rightLabel": "on Sunday morning / on 10 October",
      "rightExample": "Let's go jogging on Sunday morning — on 10 October.",
      "noteId": "A standalone part of the day or month uses **in**, but once tied to a **specific day or date**, the preposition always changes to **on**."
    },
    "pitfall": {
      "wrong": "Our futsal team practises together on every Thursday evening.",
      "right": "Our futsal team practises together every Thursday evening.",
      "whyId": "Do not place **on**, **in**, or **at** before the words **every**, **next**, **last**, or **this**."
    },
    "gaps": [
      {
        "s": "The pharmacy closes ___ 9.30 p.m. on weekdays.",
        "a": "at",
        "o": [
          "on",
          "in",
          "for"
        ],
        "e": "For a specific time (*9.30 p.m.*), always use **at**."
      },
      {
        "s": "My niece was born ___ 14 February 2020.",
        "a": "on",
        "o": [
          "in",
          "at",
          "for"
        ],
        "e": "Complete calendar dates use the preposition **on**."
      },
      {
        "s": "Mount Rinjani is busiest with hikers ___ July and August.",
        "a": "in",
        "o": [
          "on",
          "at",
          "since"
        ],
        "e": "Month names without dates are followed by the preposition **in**."
      },
      {
        "s": "Do you find it hard to stay awake when driving ___ night?",
        "a": "at",
        "o": [
          "in",
          "on",
          "for"
        ],
        "e": "The common expression for \"at night\" is **at night**."
      },
      {
        "s": "We're having a farewell lunch for Pak Lucas ___ Friday afternoon.",
        "a": "on",
        "o": [
          "in",
          "at",
          "during"
        ],
        "e": "Parts of the day preceded by a day of the week (*Friday afternoon*) use **on**."
      },
      {
        "s": "Grab a seat — the webinar is starting ___ five minutes!",
        "a": "in",
        "o": [
          "at",
          "on",
          "since"
        ],
        "e": "**In five minutes** means \"five minutes from now\"."
      },
      {
        "s": "I rarely drink coffee ___ the evening because it keeps me awake.",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "Parts of the day without a day name (*the evening*) use **in**."
      },
      {
        "s": "Both toddlers started crying ___ the same time.",
        "a": "at",
        "o": [
          "in",
          "on",
          "by"
        ],
        "e": "The standard phrase for \"at the same time\" is **at the same time**."
      },
      {
        "s": "Many shophouses in this district were built ___ the 1930s.",
        "a": "in",
        "o": [
          "on",
          "at",
          "for"
        ],
        "e": "Decades and centuries (*the 1930s*) always use **in**."
      },
      {
        "s": "Tari isn't available ___ the moment — she's in a meeting.",
        "a": "at",
        "o": [
          "in",
          "on",
          "for"
        ],
        "e": "The fixed expression for \"at the moment\" is **at the moment**."
      },
      {
        "s": "What did you and your friends do ___ New Year's Eve?",
        "a": "on",
        "o": [
          "in",
          "at",
          "for"
        ],
        "e": "*New Year's Eve* refers to a single day/night on December 31st, so use **on**."
      },
      {
        "s": "Daniel learned to play basic guitar chords ___ just two weeks.",
        "a": "in",
        "o": [
          "at",
          "on",
          "since"
        ],
        "e": "**In two weeks** here means the time needed to successfully master something."
      },
      {
        "s": "The street lamps switch on automatically ___ sunset.",
        "a": "at",
        "o": [
          "in",
          "on",
          "for"
        ],
        "e": "Natural points in the day like *sunrise, noon, sunset* use **at**."
      },
      {
        "s": "We always have a big family lunch ___.",
        "a": "every Sunday",
        "o": [
          "on every Sunday",
          "at every Sunday",
          "in every Sunday"
        ],
        "e": "Before the word **every**, do not add the prepositions *on*, *at*, or *in*."
      },
      {
        "s": "Maya's flight to Tokyo departs ___ midnight tonight.",
        "a": "at",
        "o": [
          "in",
          "on",
          "to"
        ],
        "e": "*Midnight* (12:00 AM) is a specific time point, so it uses **at**."
      }
    ],
    "fixes": [
      {
        "w": "Are you doing anything special in Saturday evening?",
        "r": "Are you doing anything special on Saturday evening?",
        "e": "Because it includes the day name *Saturday*, use **on Saturday evening**, not *in*."
      },
      {
        "w": "The noodle stall across the street is busiest at lunchtime.",
        "r": "The noodle stall across the street is busiest at lunchtime.",
        "e": "The sentence is correct: **at lunchtime** refers to a specific lunchtime point."
      },
      {
        "w": "I'm going to the dentist on next Wednesday morning.",
        "r": "I'm going to the dentist next Wednesday morning.",
        "e": "Remove *on* because no time preposition can precede the word **next**."
      },
      {
        "w": "Jakarta gets heavy afternoon showers in January.",
        "r": "Jakarta gets heavy afternoon showers in January.",
        "e": "The sentence is correct: month names use **in**."
      },
      {
        "w": "The stars look amazingly clear here on night.",
        "r": "The stars look amazingly clear here at night.",
        "e": "The correct expression for general nighttime is **at night**."
      },
      {
        "w": "Don't go far — dinner will be ready in ten minutes.",
        "r": "Don't go far — dinner will be ready in ten minutes.",
        "e": "The sentence is correct: **in ten minutes** means \"ten minutes from now\"."
      },
      {
        "w": "Our company moved to this new building at 2022.",
        "r": "Our company moved to this new building in 2022.",
        "e": "Years always use the preposition **in** (**in 2022**), not *at*."
      },
      {
        "w": "My grandfather still goes for a brisk walk every morning.",
        "r": "My grandfather still goes for a brisk walk every morning.",
        "e": "The sentence is correct: **every morning** is used directly without a preposition."
      }
    ],
    "builds": [
      {
        "sit": "Say that the bank opens at 8.30 in the morning. (the bank / open / at / 8.30 / in / the morning)",
        "t": "The bank opens at 8.30 in the morning."
      },
      {
        "sit": "Ask if Sari is free on Tuesday afternoon. (be / Sari / free / on / Tuesday afternoon)",
        "t": "Is Sari free on Tuesday afternoon?"
      },
      {
        "sit": "Say that your cousin got married in October. (my cousin / get / married / in / October)",
        "t": "My cousin got married in October."
      },
      {
        "sit": "Say the train leaves five minutes from now. (the train / leave / in / five minutes)",
        "t": "The train leaves in five minutes.",
        "v": [
          "The train will leave in five minutes."
        ]
      },
      {
        "sit": "Say that owls hunt for food during night-time (use \"at\"). (owls / hunt / for food / at / night)",
        "t": "Owls hunt for food at night."
      },
      {
        "sit": "Say we visited Yogyakarta the week before this one. (we / visit / Yogyakarta / last week)",
        "t": "We visited Yogyakarta last week.",
        "v": [
          "Last week we visited Yogyakarta."
        ]
      },
      {
        "sit": "Say the concert takes place on 12 May. (the concert / be / on / 12 May)",
        "t": "The concert is on 12 May."
      },
      {
        "sit": "Say Liam is busy right now (use \"at the moment\"). (Liam / be / busy / at / the moment)",
        "t": "Liam is busy at the moment.",
        "v": [
          "At the moment Liam is busy."
        ]
      }
    ]
  },
  {
    "unit": 122,
    "summaryId": "The pairs **on time** vs **in time** and **at the end** vs **in the end** are often confused because their translations are similar. **On time** means punctual according to schedule, while **in time** means early enough to have time. Meanwhile, **at the end (of...)** refers to the final point of a time or place, whereas **in the end** means \"finally / eventually.\"",
    "points": [
      {
        "label": "A",
        "headingId": "on time vs in time",
        "ruleId": "Use **on time** when something happens right at the scheduled time (opposite of *late*). Use **in time (for... / to do...)** when arriving early enough before it is too late (opposite of *too late*); **just in time** means \"almost too late / just in time.\"",
        "examples": [
          "The high-speed train to Padalarang departed right on time.",
          "I hope the courier arrives in time for Maya's birthday party.",
          "We ran under the shelter just in time before the sky opened up."
        ]
      },
      {
        "label": "B",
        "headingId": "at the end (of something)",
        "ruleId": "Use **at the end (of...)** for the final point of a time period, event, or place (opposite of *at the beginning of...*). Never say *in the end of...*.",
        "examples": [
          "Salaries are transferred at the end of every month.",
          "Everyone applauded loudly at the end of the play.",
          "There's a cosy bookstore at the end of this street."
        ]
      },
      {
        "label": "C",
        "headingId": "in the end (= finally / in the end)",
        "ruleId": "Use **in the end** (without *of*) to describe a final conclusion after a long process, changed plans, or hesitation (opposite of *at first*).",
        "examples": [
          "At first we couldn't agree on a café, so in the end we made coffee at home.",
          "Ardi applied to six universities and in the end chose UGM.",
          "Waiting for the visa was stressful, but everything worked out in the end."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "on time / at the end of ...",
      "leftExample": "Please submit your report on time at the end of the week.",
      "rightLabel": "in time / in the end",
      "rightExample": "We rushed, and in the end we arrived in time to catch the ferry.",
      "noteId": "**On time** = according to schedule; **in time** = early enough before being late. **At the end of...** = the end point of something; **in the end** = ultimately (*finally*)."
    },
    "pitfall": {
      "wrong": "All students sit their final exams in the end of June.",
      "right": "All students sit their final exams at the end of June.",
      "whyId": "If followed by **of + noun** (*of June*), always use **at the end of...**, not *in the end of...*."
    },
    "gaps": [
      {
        "s": "The 7.15 shuttle bus is very reliable — it almost always arrives ___ time.",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "Right on the 7:15 departure schedule means **on time**."
      },
      {
        "s": "Hurry up, or we won't get to the stadium ___ time for the kick-off!",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "The pattern **in time for something** means \"early enough to be able to attend...\"."
      },
      {
        "s": "Our office lease expires ___ the end of December.",
        "a": "at",
        "o": [
          "in",
          "on",
          "to"
        ],
        "e": "The end point of a month (*of December*) always uses **at the end of**."
      },
      {
        "s": "We tried repairing the old printer three times, and ___ the end we bought a new one.",
        "a": "in",
        "o": [
          "at",
          "on",
          "by"
        ],
        "e": "For the meaning \"finally / ultimately\" after several attempts, use **in the end**."
      },
      {
        "s": "Liam slammed on the brakes ___ in time to avoid hitting the cat.",
        "a": "just",
        "o": [
          "right",
          "even",
          "still"
        ],
        "e": "The fixed expression for \"almost too late / just in time\" is **just in time**."
      },
      {
        "s": "The audience stood up and cheered ___ the end of the concert.",
        "a": "at",
        "o": [
          "in",
          "on",
          "for"
        ],
        "e": "The closing part of a show (*of the concert*) uses **at the end of**."
      },
      {
        "c": "The meeting was scheduled for 9.00, and it began promptly at 9.00.",
        "s": "Thankfully, the meeting started ___ time so we could finish before lunch.",
        "a": "on",
        "o": [
          "in",
          "at",
          "for"
        ],
        "e": "The meeting started right on its scheduled time (**on time**)."
      },
      {
        "s": "Did you reach the bakery ___ time to buy warm sourdough bread before it sold out?",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "Followed by *to buy...* (\"early enough to manage to buy\"), so use **in time**."
      },
      {
        "s": "At first Maya disliked spicy food, but ___ the end she grew to love sambal.",
        "a": "in",
        "o": [
          "at",
          "on",
          "to"
        ],
        "e": "The opposite of *At first* (\"initially\") is **in the end** (\"ultimately\")."
      },
      {
        "s": "Turn left ___ the end of the corridor, and you'll see the lift.",
        "a": "at",
        "o": [
          "in",
          "on",
          "into"
        ],
        "e": "The end of a hallway or street uses **at the end of...**."
      },
      {
        "s": "I washed your jersey this morning, so it should dry ___ time for tonight's match.",
        "a": "in",
        "o": [
          "on",
          "at",
          "during"
        ],
        "e": "Drying early enough to be worn for tonight's match uses **in time for**."
      },
      {
        "s": "Why can't Daniel ever show up ___ time? We always end up waiting for him.",
        "a": "on",
        "o": [
          "at",
          "by",
          "for"
        ],
        "e": "On time / not late for an appointment is expressed with **on time**."
      },
      {
        "s": "They argued about the paint colour for weeks and ___ painted the walls white.",
        "a": "in the end",
        "o": [
          "at the end",
          "on the end",
          "in time"
        ],
        "e": "The final decision result after weeks of debating is **in the end**."
      },
      {
        "s": "There is a summary of key formulas ___ the end of each chapter.",
        "a": "at",
        "o": [
          "in",
          "on",
          "by"
        ],
        "e": "The final part of a chapter (*of each chapter*) uses **at the end of**."
      }
    ],
    "fixes": [
      {
        "w": "I'm going back to Makassar in the end of this month.",
        "r": "I'm going back to Makassar at the end of this month.",
        "e": "Before *of this month*, use **at the end of**, not *in the end of*."
      },
      {
        "w": "We got to the gate just in time before boarding closed.",
        "r": "We got to the gate just in time before boarding closed.",
        "e": "The sentence is correct: **just in time** means arriving just before it's too late."
      },
      {
        "w": "We waited an hour for a taxi, and at the end we walked to the station.",
        "r": "We waited an hour for a taxi, and in the end we walked to the station.",
        "e": "For the meaning \"finally / in the end\" (without *of*), use **in the end**."
      },
      {
        "w": "Japanese bullet trains are famous for running on time.",
        "r": "Japanese bullet trains are famous for running on time.",
        "e": "The sentence is correct: **on time** means operating strictly on schedule."
      },
      {
        "w": "Will your suit be back from the dry cleaner's on time for the wedding?",
        "r": "Will your suit be back from the dry cleaner's in time for the wedding?",
        "e": "Followed by **for the wedding** (\"early enough for the wedding\"), so it must be **in time**."
      },
      {
        "w": "The main twist happens right at the end of the novel.",
        "r": "The main twist happens right at the end of the novel.",
        "e": "The sentence is correct: **at the end of the novel** refers to the final part of the novel."
      },
      {
        "w": "Please be punctual — the panel expects candidates to arrive in time at 10 a.m.",
        "r": "Please be punctual — the panel expects candidates to arrive on time at 10 a.m.",
        "e": "The context of being punctual and a scheduled time of *10 a.m.* requires the use of **on time**."
      },
      {
        "w": "At first the kitten hid under the sofa, but in the end it climbed onto my lap.",
        "r": "At first the kitten hid under the sofa, but in the end it climbed onto my lap.",
        "e": "The sentence is correct: the pair *At first ... in the end* is used naturally."
      }
    ],
    "builds": [
      {
        "sit": "Say the flight departed punctually according to schedule. (the flight / depart / right / on / time)",
        "t": "The flight departed right on time."
      },
      {
        "sit": "Ask if we will arrive home early enough for dinner. (will / we / get / home / in / time / for dinner)",
        "t": "Will we get home in time for dinner?"
      },
      {
        "sit": "Say everybody gets paid when the month finishes. (we / get / paid / at / the end / of / the month)",
        "t": "We get paid at the end of the month."
      },
      {
        "sit": "After considering options, they finally took the train. (in / the end, / they / take / the train)",
        "t": "In the end, they took the train.",
        "v": [
          "They took the train in the end."
        ]
      },
      {
        "sit": "We reached the cinema barely early enough. (we / arrive / just / in / time)",
        "t": "We arrived just in time."
      },
      {
        "sit": "Say there is a pharmacy where the street finishes. (there's / a pharmacy / at / the end / of / the street)",
        "t": "There's a pharmacy at the end of the street.",
        "v": [
          "There is a pharmacy at the end of the street."
        ]
      },
      {
        "sit": "Complain that the morning bus rarely comes on schedule. (the morning bus / be / rarely / on / time)",
        "t": "The morning bus is rarely on time."
      },
      {
        "sit": "Say everything turned out fine finally. (everything / work / out / fine / in / the end)",
        "t": "Everything worked out fine in the end.",
        "v": [
          "In the end, everything worked out fine."
        ]
      }
    ]
  },
  {
    "unit": 123,
    "summaryId": "To state the basic position of an object or person: use **in** when inside a space, container, area, or liquid; use **at** at a **specific location point**; and use **on** when touching or on a **surface**. The exact same object (like a door or a bottle) can use different prepositions depending on which part is meant.",
    "points": [
      {
        "label": "A",
        "headingId": "in = inside a space, area, or water",
        "ruleId": "Use **in** when someone or something is within the boundaries of a space, region, container, or liquid (*in a room, in a box, in a park, in the pool, in the city centre*).",
        "examples": [
          "I left my house keys somewhere in my backpack.",
          "The kids spent the whole afternoon splashing in the swimming pool.",
          "There are very few parking spaces in the town centre."
        ]
      },
      {
        "label": "B",
        "headingId": "at = at a specific location point (+ top/bottom/end)",
        "ruleId": "Use **at** for meeting points or specific functions (*at the bus stop, at the door, at the window, at reception, at the traffic lights*), and in the pattern **at the top / at the bottom / at the end (of...)**.",
        "examples": [
          "Someone is ringing the bell — could you see who's at the gate?",
          "Please sign your full name at the bottom of the form.",
          "Wait for me at the reception desk on the ground level."
        ]
      },
      {
        "label": "C",
        "headingId": "on = on or touching a surface",
        "ruleId": "Use **on** for both horizontal and vertical surfaces (*on the floor, on the wall, on the ceiling, on your nose, on page 12, on a small island*).",
        "examples": [
          "Watch out — there's a tiny gecko right above you on the ceiling.",
          "You've got a smudge of chocolate on your cheek.",
          "Open your workbook and look at the chart on page forty."
        ]
      },
      {
        "label": "D",
        "headingId": "Comparing in, at, and on for the same object",
        "ruleId": "Notice the difference: **in the bottle** (inside the bottle) vs **on the bottle** (stuck on the outside of the bottle); **at the door** (standing by the door) vs **on the door** (on the door itself).",
        "examples": [
          "Is there any sparkling water left in the bottle?",
          "Read the dosage instructions printed on the bottle.",
          "There's a wooden welcome sign hanging on the door."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "in (inside) / at (at a point)",
      "leftExample": "Sari is waiting at the door with cold juice in a jug.",
      "rightLabel": "on (on a surface)",
      "rightExample": "There's a brass nameplate on the door and droplets on the jug.",
      "noteId": "**At the door** = standing at the doorway point; **on the door** = on the surface of the door. **In a jug** = inside the container; **on the jug** = on its outer surface."
    },
    "pitfall": {
      "wrong": "Please write the date in the top of the examination sheet.",
      "right": "Please write the date at the top of the examination sheet.",
      "whyId": "For the very top or bottom point of something, always use **at the top of...** and **at the bottom of...**, not *in*."
    },
    "gaps": [
      {
        "s": "Look! There's a colourful butterfly resting ___ your shoulder.",
        "a": "on",
        "o": [
          "in",
          "at",
          "into"
        ],
        "e": "A shoulder is a surface where a butterfly lands, so use **on**."
      },
      {
        "s": "How many islands are there ___ Indonesia?",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "Countries or geographical regions use the preposition **in**."
      },
      {
        "s": "Turn right ___ the roundabout just past the petrol station.",
        "a": "at",
        "o": [
          "in",
          "on",
          "into"
        ],
        "e": "A traffic roundabout is a reference point for direction, so it uses **at**."
      },
      {
        "s": "Don't sit ___ the damp grass — your trousers will get wet.",
        "a": "on",
        "o": [
          "in",
          "at",
          "to"
        ],
        "e": "Sitting on the surface of the grass uses **on the grass**."
      },
      {
        "s": "I couldn't read the expiry date ___ the packet because the print was faded.",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "The expiration date is printed on the outer surface of the packaging (**on the packet**)."
      },
      {
        "s": "There's still a little iced coffee left ___ my cup.",
        "a": "in",
        "o": [
          "on",
          "at",
          "over"
        ],
        "e": "The drink is inside the cup container (**in my cup**)."
      },
      {
        "s": "Daniel stood ___ the bedroom window watching the rain fall.",
        "a": "at",
        "o": [
          "on",
          "into",
          "over"
        ],
        "e": "Standing at a spot near the window while looking out uses **at the window**."
      },
      {
        "s": "Who painted that landscape hanging ___ the living-room wall?",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "A painting hangs attached to the surface of the wall (**on the wall**)."
      },
      {
        "s": "Leave your muddy shoes ___ the bottom of the stairs.",
        "a": "at",
        "o": [
          "in",
          "on",
          "into"
        ],
        "e": "The bottom point of the stairs always uses the pattern **at the bottom of...**."
      },
      {
        "s": "We spent a peaceful weekend ___ a tiny coral island in Pulau Seribu.",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "Being on an island always uses **on an island**."
      },
      {
        "s": "Excuse me, you have a price sticker still stuck ___ your jacket sleeve.",
        "a": "on",
        "o": [
          "in",
          "at",
          "with"
        ],
        "e": "A sticker is attached to the surface of a jacket sleeve (**on your jacket sleeve**)."
      },
      {
        "s": "Liam was waiting patiently ___ the bus stop with his umbrella.",
        "a": "at",
        "o": [
          "in",
          "on",
          "into"
        ],
        "e": "A bus stop is a specific waiting location point (**at the bus stop**)."
      },
      {
        "s": "Let's go for a dip — the water ___ the sea is wonderfully warm today.",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "Seawater as a body of liquid uses **in the sea**."
      },
      {
        "s": "The answer to question five is explained ___ page eighty-two.",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "A book page is considered a printed surface, so it is always **on page...**."
      }
    ],
    "fixes": [
      {
        "w": "Somebody pinned a handwritten note at the noticeboard.",
        "r": "Somebody pinned a handwritten note on the noticeboard.",
        "e": "A note is attached to the surface of the noticeboard, so use **on**."
      },
      {
        "w": "Please leave your room key at the reception desk when checking out.",
        "r": "Please leave your room key at the reception desk when checking out.",
        "e": "The sentence is correct: **at the reception desk** points to the reception service location."
      },
      {
        "w": "You'll find the footnotes in the bottom of the page.",
        "r": "You'll find the footnotes at the bottom of the page.",
        "e": "Use **at the bottom of the page** for the bottom point of the page."
      },
      {
        "w": "There were dozens of colourful koi swimming in the pond.",
        "r": "There were dozens of colourful koi swimming in the pond.",
        "e": "The sentence is correct: fish swim inside the pond water (**in the pond**)."
      },
      {
        "w": "Wait for me in the traffic lights so we can cross together.",
        "r": "Wait for me at the traffic lights so we can cross together.",
        "e": "Traffic lights are a location point on the road, so use **at the traffic lights**."
      },
      {
        "w": "Don't put hot pans directly on the wooden dining table.",
        "r": "Don't put hot pans directly on the wooden dining table.",
        "e": "The sentence is correct: the surface of the dining table uses **on**."
      },
      {
        "w": "Read the washing instructions printed in the shirt label.",
        "r": "Read the washing instructions printed on the shirt label.",
        "e": "Writing is printed on the surface of a clothing label (**on the shirt label**), not *in*."
      },
      {
        "w": "Our wooden cabin stood at the top of a quiet green hill.",
        "r": "Our wooden cabin stood at the top of a quiet green hill.",
        "e": "The sentence is correct: **at the top of...** states the peak point of a hill."
      }
    ],
    "builds": [
      {
        "sit": "Say there is a spider on the surface of the ceiling. (there's / a spider / on / the ceiling)",
        "t": "There's a spider on the ceiling.",
        "v": [
          "There is a spider on the ceiling."
        ]
      },
      {
        "sit": "Say Sari is waiting at the bus stop. (Sari / be / waiting / at / the bus stop)",
        "t": "Sari is waiting at the bus stop."
      },
      {
        "sit": "Ask if there is any milk inside the jug. (be / there / any milk / in / the jug)",
        "t": "Is there any milk in the jug?"
      },
      {
        "sit": "Tell Daniel to sign at the top part of the page. (sign / at / the top / of / the page)",
        "t": "Sign at the top of the page."
      },
      {
        "sit": "Point out a stain on the surface of his shirt. (you / have / a stain / on / your shirt)",
        "t": "You have a stain on your shirt."
      },
      {
        "sit": "Say somebody is standing at the front door. (somebody / be / standing / at / the front door)",
        "t": "Somebody is standing at the front door."
      },
      {
        "sit": "Say the map is on page twelve. (the map / be / on / page twelve)",
        "t": "The map is on page twelve."
      },
      {
        "sit": "Say the children are swimming inside the pool. (the children / be / swimming / in / the pool)",
        "t": "The children are swimming in the pool."
      }
    ]
  },
  {
    "unit": 124,
    "summaryId": "Besides basic spatial concepts, many position expressions are idiomatic: for example, **in a queue / in a photo / in the sky**, as well as **on the left / on the second floor / on a menu / on the way**. Also note the important distinction for the front or back (**in / at / on the back**) and corners (**in the corner** vs **on/at the corner**).",
    "points": [
      {
        "label": "A",
        "headingId": "Fixed expressions with in (queues, photos, sky, newspapers)",
        "ruleId": "Use **in** for **in a line / in a row / in a queue**, **in the sky / in the world**, **in the country(side)**, **in bed**, **in a book / newspaper**, as well as **in a photo / picture** and **in the mirror**.",
        "examples": [
          "We stood in a queue for forty minutes to buy the viral martabak.",
          "Who is the tall woman standing next to your dad in this photograph?",
          "There wasn't a single cloud in the sky all morning."
        ]
      },
      {
        "label": "B",
        "headingId": "Fixed expressions with on (building floors, directions, lists, routes)",
        "ruleId": "Use **on** for **on the left / on the right**, **on the ground floor / on the third floor**, **on a map / on a menu / on a list**, **on a farm**, **on a river / on the coast**, and **on the way (to...)**.",
        "examples": [
          "Our dentist's clinic is on the fourth floor of that glass tower.",
          "In Indonesia and Britain, people drive on the left.",
          "I'll pick up some fresh bread on the way home from work."
        ]
      },
      {
        "label": "C",
        "headingId": "in / at / on + the front / the back",
        "ruleId": "Use **in the front / in the back** for the inside of a **car**; **at the front / at the back** for a **building, cinema, classroom,** or group of people; and **on the front / on the back** for the surface of **paper, an envelope, or a card**.",
        "examples": [
          "I get dizzy if I read while sitting in the back of a car.",
          "We arrived late, so we had to sit right at the back of the auditorium.",
          "Write the sender's address on the back of the envelope."
        ]
      },
      {
        "label": "D",
        "headingId": "in the corner vs at/on the corner",
        "ruleId": "Use **in the corner** for corners **inside a room**, but use **at the corner** or **on the corner** for **outdoor street** corners/intersections.",
        "examples": [
          "We placed a tall monstera plant in the corner of the living room.",
          "There's a 24-hour convenience store on the corner of Jalan Sabang."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "in the back (car) / in the corner (room)",
      "leftExample": "Put your guitar in the back of the car, or in the corner of my room.",
      "rightLabel": "at the back (hall) / on the corner (street)",
      "rightExample": "Meet me at the back of the hall, near the café on the corner.",
      "noteId": "Cars and room corners are viewed as enclosed spaces (**in**), whereas halls use a position point (**at**) and street corners use **on/at**."
    },
    "pitfall": {
      "wrong": "My cousin rents a studio flat in the seventh floor.",
      "right": "My cousin rents a studio flat on the seventh floor.",
      "whyId": "To state a floor in a building, always use **on** (*on the ground floor, on the seventh floor*), not *in*."
    },
    "gaps": [
      {
        "s": "The human resources office is ___ the fifth floor, right opposite the lift.",
        "a": "on",
        "o": [
          "in",
          "at",
          "into"
        ],
        "e": "Building levels/floors always use the preposition **on**."
      },
      {
        "s": "Look at yourself ___ the mirror — your collar is folded inside out.",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "Reflections seen in a mirror use the expression **in the mirror**."
      },
      {
        "s": "I prefer sitting ___ the front of a car because I get motion sickness easily.",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "The front or back inside a car uses **in the front / in the back of a car**."
      },
      {
        "s": "Write your student number clearly ___ the front of the answer booklet.",
        "a": "on",
        "o": [
          "in",
          "at",
          "into"
        ],
        "e": "The surface of the front cover of an answer book uses **on the front of...**."
      },
      {
        "s": "Are there any vegetarian dishes ___ the menu at this steakhouse?",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "Dishes listed on a menu use **on the menu**."
      },
      {
        "s": "The teacher asked the noisy boys sitting ___ the back of the classroom to pay attention.",
        "a": "at",
        "o": [
          "on",
          "into",
          "by"
        ],
        "e": "For front/back positions inside a classroom or building, use **at the back of...**."
      },
      {
        "s": "We put the cat's basket ___ the corner of the kitchen, near the fridge.",
        "a": "in",
        "o": [
          "on",
          "to",
          "over"
        ],
        "e": "The inside corner of a room (*of the kitchen*) uses **in the corner**."
      },
      {
        "s": "Palembang lies ___ the Musi River in South Sumatra.",
        "a": "on",
        "o": [
          "in",
          "at",
          "into"
        ],
        "e": "Cities located on the bank of a river use **on a river**."
      },
      {
        "s": "You look so cheerful ___ this graduation photo!",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "People or objects appearing in a photo use **in a photo / picture**."
      },
      {
        "s": "Let's stop for petrol ___ the way to the airport.",
        "a": "on",
        "o": [
          "in",
          "at",
          "by"
        ],
        "e": "Being on the journey to a place is expressed with **on the way (to...)**."
      },
      {
        "s": "Maya grew up ___ a dairy farm in West Java.",
        "a": "on",
        "o": [
          "in",
          "at",
          "into"
        ],
        "e": "Farmlands always go with **on** (**on a farm**)."
      },
      {
        "s": "I couldn't find your name ___ the guest list — did you register online?",
        "a": "on",
        "o": [
          "at",
          "over",
          "by"
        ],
        "e": "Being on a list uses **on the list**."
      },
      {
        "s": "There's a cosy artisan bakery ___ the corner of the main street.",
        "a": "on",
        "o": [
          "in",
          "into",
          "over"
        ],
        "e": "Outdoor street corners use **on (or at) the corner**, not *in*."
      },
      {
        "s": "All ticket holders must stand ___ a single queue behind the yellow line.",
        "a": "in",
        "o": [
          "on",
          "at",
          "by"
        ],
        "e": "Standing in a line uses **in a queue / in a row**."
      }
    ],
    "fixes": [
      {
        "w": "Our company's canteen is located in the second floor.",
        "r": "Our company's canteen is located on the second floor.",
        "e": "Use **on** for building floors (**on the second floor**), not *in*."
      },
      {
        "w": "Who is the little boy sitting on the grass in this old picture?",
        "r": "Who is the little boy sitting on the grass in this old picture?",
        "e": "The sentence is correct: **on the grass** (surface) and **in this old picture** (object in a photo)."
      },
      {
        "w": "The children fell asleep on the back of the car during the drive home.",
        "r": "The children fell asleep in the back of the car during the drive home.",
        "e": "For the back seat of a car, use **in the back of the car**."
      },
      {
        "w": "Anyer sits on the west coast of Java.",
        "r": "Anyer sits on the west coast of Java.",
        "e": "The sentence is correct: coastlines always use **on the coast**."
      },
      {
        "w": "Please write the date and place in the back of the photograph.",
        "r": "Please write the date and place on the back of the photograph.",
        "e": "Writing on the back surface of a photo uses **on the back of the photograph**."
      },
      {
        "w": "There's an antique grandfather clock standing in the corner of the hall.",
        "r": "There's an antique grandfather clock standing in the corner of the hall.",
        "e": "The sentence is correct: inside corners of a room use **in the corner**."
      },
      {
        "w": "I read an interesting interview with her on today's newspaper.",
        "r": "I read an interesting interview with her in today's newspaper.",
        "e": "Articles in a newspaper or book use **in** (**in today's newspaper**)."
      },
      {
        "w": "In continental Europe, motorists drive on the right.",
        "r": "In continental Europe, motorists drive on the right.",
        "e": "The sentence is correct: lane directions **on the right / on the left**."
      }
    ],
    "builds": [
      {
        "sit": "Say your flat is located on floor number three. (my flat / be / on / the third floor)",
        "t": "My flat is on the third floor."
      },
      {
        "sit": "Say Liam sat in the rear seats of the car. (Liam / sit / in / the back / of / the car)",
        "t": "Liam sat in the back of the car."
      },
      {
        "sit": "Tell Sari to write her name on the reverse side of the card. (write / your name / on / the back / of / the card)",
        "t": "Write your name on the back of the card."
      },
      {
        "sit": "Say you bought fruit while travelling home. (I / buy / fruit / on / the way / home)",
        "t": "I bought fruit on the way home."
      },
      {
        "sit": "Ask if that small town appears on the map. (be / that town / on / the map)",
        "t": "Is that town on the map?"
      },
      {
        "sit": "Say there wasn't a cloud in the sky. (there / wasn't / a cloud / in / the sky)",
        "t": "There wasn't a cloud in the sky.",
        "v": [
          "There was not a cloud in the sky."
        ]
      },
      {
        "sit": "Say the lamp stands in the inside corner of the bedroom. (the lamp / be / in / the corner / of / the bedroom)",
        "t": "The lamp is in the corner of the bedroom."
      },
      {
        "sit": "Say we sat in the rear rows of the cinema. (we / sit / at / the back / of / the cinema)",
        "t": "We sat at the back of the cinema."
      }
    ]
  },
  {
    "unit": 125,
    "summaryId": "This unit covers the specific pairs **in / at / on** for places, events, and transport. We use **in bed / in hospital / in prison**, **at home / at work / at a party / at a concert**, and contrast **on a bus / train / plane** with **in a car / taxi**.",
    "points": [
      {
        "label": "A",
        "headingId": "in bed, in hospital, in prison vs at home, at work",
        "ruleId": "Use **in bed**, **in hospital**, **in prison** for conditions of being treated or confined inside them, while **at home**, **at work**, **at school**, **at university** are used for routine activities at those places.",
        "examples": [
          "Grandfather is still in hospital, but he feels much better.",
          "Emma wasn't at work yesterday because she stayed in bed.",
          "Are the children at school or at home today?"
        ]
      },
      {
        "label": "B",
        "headingId": "Events and social gatherings: at a party / at a concert",
        "ruleId": "For events attended by many people, use **at**: **at a party**, **at a concert**, **at a conference**, **at a wedding**, **at a football match**.",
        "examples": [
          "We met Daniel at a wedding in Bandung last month.",
          "There were hundreds of people at the concert."
        ]
      },
      {
        "label": "C",
        "headingId": "Transport: on a bus/train/plane vs in a car/taxi",
        "ruleId": "Use **on** for large or open public transport that you can walk onto (**on a bus, on a train, on a plane, on a ship, on a bike**), but use **in** for small private vehicles (**in a car, in a taxi**).",
        "examples": [
          "I left my umbrella on the train this morning.",
          "We went to the airport in Sari's car.",
          "He passed me on his bicycle without noticing."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "on a train / on a bus",
      "leftExample": "There were too many passengers on the bus.",
      "rightLabel": "in a car / in a taxi",
      "rightExample": "We sat comfortably in the taxi.",
      "noteId": "Use **on** for buses, trains, planes, ships, and bicycles; use **in** for cars and taxis."
    },
    "pitfall": {
      "wrong": "I will still be in work until six o'clock.",
      "right": "I will still be at work until six o'clock.",
      "whyId": "To express being at work, use **at work**, not *in work*."
    },
    "gaps": [
      {
        "s": "Maya had a fever, so she stayed ___ bed all morning.",
        "a": "in",
        "o": [
          "at",
          "on"
        ],
        "e": "The standard expression for being in bed is **in bed**."
      },
      {
        "s": "Will you be ___ home this evening around seven?",
        "a": "at",
        "o": [
          "in",
          "on"
        ],
        "e": "Being at home uses **at home** (or simply *home* in spoken style, not *in home*)."
      },
      {
        "s": "I met an old classmate ___ a conference in Surabaya.",
        "a": "at",
        "o": [
          "in",
          "on"
        ],
        "e": "For events/gatherings like a conference, use **at a conference**."
      },
      {
        "s": "Did you come here ___ a taxi or by MRT?",
        "a": "in",
        "o": [
          "on",
          "at"
        ],
        "e": "Followed by the determiner *a*, the small vehicle taxi uses **in a taxi**."
      },
      {
        "s": "I read half of this novel ___ the plane to Tokyo.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Airplanes use the preposition **on the plane**."
      },
      {
        "s": "Liam's uncle has been ___ hospital since Tuesday.",
        "a": "in",
        "o": [
          "at",
          "on"
        ],
        "c": "He broke his leg and is still a patient there.",
        "e": "A patient currently receiving treatment uses **in hospital**."
      },
      {
        "s": "Sorry I missed your call. I was ___ a meeting.",
        "a": "in",
        "o": [
          "on",
          "to"
        ],
        "c": "You can say at a meeting or ___ a meeting, never on/to.",
        "e": "Attending a meeting can use **in a meeting** (or *at a meeting*), not *on/to*."
      },
      {
        "s": "Were there many people ___ Citra's birthday party?",
        "a": "at",
        "o": [
          "in",
          "on"
        ],
        "e": "Attending a party uses **at a party**."
      },
      {
        "s": "Please don't use your phone while you are ___ a motorbike.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Bicycles and motorbikes always use **on a bike / on a motorbike**."
      },
      {
        "s": "My sister is studying law ___ university in Yogyakarta.",
        "a": "at",
        "o": [
          "on",
          "into"
        ],
        "e": "Being a university student uses **at university**."
      },
      {
        "s": "The traffic was heavy, so we spent an hour ___ the car.",
        "a": "in",
        "o": [
          "on",
          "at"
        ],
        "e": "Being inside a car uses **in the car**."
      },
      {
        "s": "We had lunch ___ the ship while crossing the strait.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Ships use **on the ship / on a ferry**."
      },
      {
        "s": "Oliver isn't ___ work today; it's his day off.",
        "a": "at",
        "o": [
          "in",
          "on"
        ],
        "e": "Being at your workplace uses **at work**."
      },
      {
        "s": "I realised I had left my wallet ___ the bus.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Public buses use **on the bus**."
      }
    ],
    "fixes": [
      {
        "w": "We went to the station on my father's car.",
        "r": "We went to the station in my father's car.",
        "e": "Private cars use **in** (*in my father's car*), not *on*."
      },
      {
        "w": "There were over fifty guests at the wedding.",
        "r": "There were over fifty guests at the wedding.",
        "e": "The sentence is correct: wedding events use **at the wedding**."
      },
      {
        "w": "I spoke to a friendly tourist in the train.",
        "r": "I spoke to a friendly tourist on the train.",
        "e": "Trains use **on the train**."
      },
      {
        "w": "Rani was tired, so she stayed at home last night.",
        "r": "Rani was tired, so she stayed at home last night.",
        "e": "The sentence is correct: **at home**."
      },
      {
        "w": "My brother is still in work; he'll be home soon.",
        "r": "My brother is still at work; he'll be home soon.",
        "e": "Use **at work**, not *in work*."
      },
      {
        "w": "Did you enjoy the music on the concert?",
        "r": "Did you enjoy the music at the concert?",
        "e": "Concert events use **at the concert**."
      },
      {
        "w": "She spent two days in bed with a bad cold.",
        "r": "She spent two days in bed with a bad cold.",
        "e": "The sentence is correct: **in bed**."
      },
      {
        "w": "He rode past the park on his bike.",
        "r": "He rode past the park on his bike.",
        "e": "The sentence is correct: bicycles use **on his bike**."
      }
    ],
    "builds": [
      {
        "sit": "Say Arman wasn't at his office today. (Arman / wasn't / at / work / today)",
        "t": "Arman wasn't at work today.",
        "v": [
          "Arman was not at work today."
        ]
      },
      {
        "sit": "Say you fell asleep during the flight. (I / fall / asleep / on / the plane)",
        "t": "I fell asleep on the plane."
      },
      {
        "sit": "Say they travelled to the hotel in a taxi. (they / go / to / the hotel / in / a taxi)",
        "t": "They went to the hotel in a taxi."
      },
      {
        "sit": "Ask if Maya was at the concert last night. (be / Maya / at / the concert / last night)",
        "t": "Was Maya at the concert last night?"
      },
      {
        "sit": "Say Edo is still recovering in hospital. (Edo / be / still / in / hospital)",
        "t": "Edo is still in hospital."
      },
      {
        "sit": "Say we stayed at home all Sunday. (we / stay / at / home / all Sunday)",
        "t": "We stayed at home all Sunday."
      },
      {
        "sit": "Say she left her bag on the bus. (she / leave / her bag / on / the bus)",
        "t": "She left her bag on the bus."
      },
      {
        "sit": "Say the kids are in bed now. (the kids / be / in / bed / now)",
        "t": "The kids are in bed now."
      }
    ]
  },
  {
    "unit": 126,
    "summaryId": "This unit distinguishes prepositions of movement (**to / into**) from arrival positions (**in / at**). Pay attention to important rules for **been to**, **arrive in vs arrive at**, **get to vs get home**, and **get into / out of**.",
    "points": [
      {
        "label": "A",
        "headingId": "go / come / return / been + to (except home)",
        "ruleId": "Use **to** for movement toward a place (**go to work, drive to the airport, have been to Bali**). However, with the word **home**, DO NOT use *to*: **go home, come home, get home**.",
        "examples": [
          "Have you ever been to Lombok?",
          "I'm tired. Let's go home now.",
          "We walked to the station in ten minutes."
        ]
      },
      {
        "label": "B",
        "headingId": "arrive in vs arrive at vs get to",
        "ruleId": "The word **arrive** is never followed by *to*! Use **arrive in** for cities/countries (**arrive in Jakarta**) and **arrive at** for buildings/points/events (**arrive at the hotel**). On the other hand, the word **get** uses **to**: **get to the hotel**.",
        "examples": [
          "What time did your flight arrive in Singapore?",
          "When we arrived at the theatre, the show had started.",
          "What time did you get to the office this morning?"
        ]
      },
      {
        "label": "C",
        "headingId": "into (entering the inside) & get into / out of",
        "ruleId": "Use **into** for movement into a room or container (**walk into the room, jump into the pool**). For cars, use **get into / get out of a car**, while for buses/trains, use **get on / get off**.",
        "examples": [
          "She opened the door and walked quietly into the room.",
          "He got into his car and drove off.",
          "We got out of the taxi in front of the museum."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "arrive in / arrive at",
      "leftExample": "We arrived in Bandung at noon.",
      "rightLabel": "get to (get home)",
      "rightExample": "We got to Bandung at noon.",
      "noteId": "**arrive** uses **in** (city/country) or **at** (specific place), while **get** uses **to** (and no preposition for *get home*)."
    },
    "pitfall": {
      "wrong": "What time did you arrive to the airport?",
      "right": "What time did you arrive at the airport?",
      "whyId": "The word **arrive** is never paired with *to*; use **arrive at** for airports/stations/buildings."
    },
    "gaps": [
      {
        "s": "Have your parents ever been ___ Japan?",
        "a": "to",
        "o": [
          "in",
          "at"
        ],
        "e": "Having the experience of visiting a place uses **been to**."
      },
      {
        "s": "Our train arrived ___ Yogyakarta five minutes early.",
        "a": "in",
        "o": [
          "to",
          "at"
        ],
        "e": "Arriving in a city or country uses **arrive in**."
      },
      {
        "s": "By the time we arrived ___ the cinema, the tickets were sold out.",
        "a": "at",
        "o": [
          "to",
          "in"
        ],
        "e": "Arriving at a building or specific location uses **arrive at**."
      },
      {
        "s": "It was raining hard when I got ___ last night.",
        "a": "home",
        "o": [
          "to home",
          "at home"
        ],
        "e": "Movement verbs like *go / come / get* are followed directly by **home** without *to* or *at*."
      },
      {
        "s": "What time do you usually get ___ work in the morning?",
        "a": "to",
        "o": [
          "at",
          "in"
        ],
        "e": "The word **get** in the sense of \"to arrive\" is followed by **to** (*get to work*)."
      },
      {
        "s": "A bird flew ___ the kitchen through the open window.",
        "a": "into",
        "o": [
          "at",
          "on"
        ],
        "e": "Movement from outside to inside a room uses **into**."
      },
      {
        "s": "Sofia got ___ the car and fastened her seatbelt.",
        "a": "into",
        "o": [
          "on",
          "at"
        ],
        "e": "Getting inside a car uses **get into the car**."
      },
      {
        "s": "Wait until the car stops before you get ___ it.",
        "a": "out of",
        "o": [
          "off",
          "from"
        ],
        "e": "Getting out of a car uses **get out of**."
      },
      {
        "s": "Are you going ___ the bank this afternoon?",
        "a": "to",
        "o": [
          "at",
          "in"
        ],
        "e": "Going toward a place uses **go to**."
      },
      {
        "s": "When did the delegates arrive ___ Indonesia?",
        "a": "in",
        "o": [
          "to",
          "at"
        ],
        "e": "Countries are followed by **arrive in**."
      },
      {
        "s": "He dived straight ___ the swimming pool.",
        "a": "into",
        "o": [
          "at",
          "to"
        ],
        "e": "Jumping into the water uses **into**."
      },
      {
        "s": "We were exhausted when we finally got ___ the hotel.",
        "a": "to",
        "o": [
          "at",
          "in"
        ],
        "e": "**get + to** is used to arrive at a place (*get to the hotel*)."
      },
      {
        "s": "I've been ___ Medan twice on business.",
        "a": "to",
        "o": [
          "in",
          "into"
        ],
        "e": "Having gone to and returned from a city uses **been to**."
      },
      {
        "s": "Put the leftover soup ___ the fridge once it cools down.",
        "a": "in",
        "o": [
          "at",
          "to"
        ],
        "c": "Both in and into work after put, never at or to.",
        "e": "After the word *put*, we use **in** or **into**, never *at/to*."
      }
    ],
    "fixes": [
      {
        "w": "What time did they arrive to London?",
        "r": "What time did they arrive in London?",
        "e": "Arriving in a big city or country uses **arrive in**, not *arrive to*."
      },
      {
        "w": "I was really tired when I got home.",
        "r": "I was really tired when I got home.",
        "e": "The sentence is correct: **got home** without *to*."
      },
      {
        "w": "Have you ever been in Bali before?",
        "r": "Have you ever been to Bali before?",
        "e": "To ask \"have you ever visited,\" use **been to**."
      },
      {
        "w": "She got into the taxi and gave the driver the address.",
        "r": "She got into the taxi and gave the driver the address.",
        "e": "The sentence is correct: **got into the taxi**."
      },
      {
        "w": "We arrived at the station just before the train left.",
        "r": "We arrived at the station just before the train left.",
        "e": "The sentence is correct: **arrived at the station**."
      },
      {
        "w": "I need to go to home early today.",
        "r": "I need to go home early today.",
        "e": "Remove *to* before the word **home** (*go home*)."
      },
      {
        "w": "How do I get at the nearest post office?",
        "r": "How do I get to the nearest post office?",
        "e": "Use **get to**, not *get at*."
      },
      {
        "w": "He walked quietly into the library.",
        "r": "He walked quietly into the library.",
        "e": "The sentence is correct: walking inside uses **into**."
      }
    ],
    "builds": [
      {
        "sit": "Ask Grace if she has ever visited Makassar. (have / you / ever / been / to / Makassar)",
        "t": "Have you ever been to Makassar?"
      },
      {
        "sit": "Say the plane landed in Jakarta on schedule. (the plane / arrive / in / Jakarta / on time)",
        "t": "The plane arrived in Jakarta on time."
      },
      {
        "sit": "Say you reached home after midnight. (I / get / home / after midnight)",
        "t": "I got home after midnight."
      },
      {
        "sit": "Say Noah arrived at the airport early. (Noah / arrive / at / the airport / early)",
        "t": "Noah arrived at the airport early."
      },
      {
        "sit": "Say Emma stepped out of the car. (Emma / get / out / of / the car)",
        "t": "Emma got out of the car."
      },
      {
        "sit": "Ask what time we will reach the hotel. (what time / will / we / get / to / the hotel)",
        "t": "What time will we get to the hotel?"
      },
      {
        "sit": "Say the cat jumped into the empty box. (the cat / jump / into / the box)",
        "t": "The cat jumped into the box."
      },
      {
        "sit": "Say it's late and you want to go home. (let's / go / home / now)",
        "t": "Let's go home now."
      }
    ]
  },
  {
    "unit": 127,
    "summaryId": "Besides time and place, **in / on / at** are used in many fixed expressions (idioms). Memorize the most useful patterns like **in the rain / in ink / in my opinion**, **on holiday / on purpose / on strike / on TV**, and **at the age of / at 100 km/h**.",
    "points": [
      {
        "label": "A",
        "headingId": "Fixed expressions with in",
        "ruleId": "Use **in** for weather/light (**in the rain, in the sun, in the shade, in the dark**), ways of writing/languages (**in ink, in pencil, in capital letters, in words**), as well as **in love** and **in my opinion**.",
        "examples": [
          "Please fill in the form in capital letters.",
          "Let's sit in the shade; it's too hot in the sun.",
          "In my opinion, the first plan is much safer."
        ]
      },
      {
        "label": "B",
        "headingId": "Fixed expressions with on",
        "ruleId": "Use **on** for media (**on TV, on the radio, on the phone, on the internet**), travel (**on holiday, on business, on a trip**), and special conditions (**on fire, on purpose, on strike, on a diet**).",
        "examples": [
          "Chloe isn't here this week; she's away on business.",
          "I didn't spill your coffee on purpose—it was an accident!",
          "She spent twenty minutes on the phone with her client."
        ]
      },
      {
        "label": "C",
        "headingId": "Fixed expressions with at (age, speed, temperature)",
        "ruleId": "Use **at** for numbers related to speed, temperature, and age: **at 90 kilometres an hour**, **at 100 degrees Celsius**, **at the age of 18** (or *at 18*).",
        "examples": [
          "Water boils at 100 degrees Celsius.",
          "He left school at the age of seventeen.",
          "The train was travelling at high speed."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "in the shade / in my opinion",
      "leftExample": "In my opinion, we should wait in the shade.",
      "rightLabel": "on purpose / on business",
      "rightExample": "He went to Tokyo on business, not on holiday.",
      "noteId": "Expressions like **in my opinion** and **in capital letters** always use **in**, while **on purpose / on holiday / on TV** always use **on**."
    },
    "pitfall": {
      "wrong": "I watched an interesting documentary in television.",
      "right": "I watched an interesting documentary on television.",
      "whyId": "For events on television, radio, the phone, or the internet, use **on** (*on TV / on television*)."
    },
    "gaps": [
      {
        "s": "Don't sit ___ the sun for too long without a hat.",
        "a": "in",
        "o": [
          "on",
          "at"
        ],
        "e": "Being under the hot sun uses **in the sun**."
      },
      {
        "s": "Please write your full name ___ capital letters.",
        "a": "in",
        "o": [
          "with",
          "by"
        ],
        "e": "Writing in capital letters uses **in capital letters**."
      },
      {
        "s": "Is there anything good ___ TV tonight?",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Television broadcasts use **on TV**."
      },
      {
        "s": "I'm sorry I stepped on your foot. I didn't do it ___ purpose.",
        "a": "on",
        "o": [
          "by",
          "in"
        ],
        "e": "Doing something on purpose is **on purpose**."
      },
      {
        "s": "___ my opinion, public transport in this city has improved a lot.",
        "a": "In",
        "o": [
          "On",
          "At"
        ],
        "e": "Expressing an opinion uses **In my opinion**."
      },
      {
        "s": "No trains are running today because the drivers are ___ strike.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Going on strike uses **on strike**."
      },
      {
        "s": "Rudi learned to play chess ___ the age of six.",
        "a": "at",
        "o": [
          "in",
          "on"
        ],
        "e": "Mentioning a specific age uses **at the age of ...**."
      },
      {
        "s": "Look! That old warehouse over there is ___ fire!",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Being on fire uses **on fire**."
      },
      {
        "s": "We walked home ___ the pouring rain.",
        "a": "in",
        "o": [
          "under",
          "on"
        ],
        "e": "Walking while it is raining uses **in the rain**."
      },
      {
        "s": "Are you here ___ holiday or for work?",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Being on vacation uses **on holiday**."
      },
      {
        "s": "You shouldn't sign official documents ___ pencil.",
        "a": "in",
        "o": [
          "by",
          "on"
        ],
        "e": "Writing tools/materials like ink or pencil use **in pencil / in ink**."
      },
      {
        "s": "The motorway patrol stopped him for driving ___ 140 km/h.",
        "a": "at",
        "o": [
          "in",
          "on"
        ],
        "e": "Speed numbers use **at** (*at 140 km/h*)."
      },
      {
        "s": "Wait a second—Maya is still ___ the phone.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Being on a phone call uses **on the phone**."
      },
      {
        "s": "We went ___ a three-day tour of East Java.",
        "a": "on",
        "o": [
          "in",
          "at"
        ],
        "e": "Going on a tour/trip uses **on a tour / on a trip**."
      }
    ],
    "fixes": [
      {
        "w": "On my opinion, the ticket price is fair.",
        "r": "In my opinion, the ticket price is fair.",
        "e": "Use **In my opinion**, not *On my opinion*."
      },
      {
        "w": "I heard the weather forecast on the radio this morning.",
        "r": "I heard the weather forecast on the radio this morning.",
        "e": "The sentence is correct: **on the radio**."
      },
      {
        "w": "She moved to Melbourne in the age of twenty.",
        "r": "She moved to Melbourne at the age of twenty.",
        "e": "Age uses **at the age of**."
      },
      {
        "w": "Did he break the glass on purpose?",
        "r": "Did he break the glass on purpose?",
        "e": "The sentence is correct: **on purpose** (deliberately)."
      },
      {
        "w": "My boss is in Surabaya in business this week.",
        "r": "My boss is in Surabaya on business this week.",
        "e": "Business travel uses **on business**."
      },
      {
        "w": "It's hard to read small print in the dark.",
        "r": "It's hard to read small print in the dark.",
        "e": "The sentence is correct: **in the dark**."
      },
      {
        "w": "The doctor advised him to go in a low-sugar diet.",
        "r": "The doctor advised him to go on a low-sugar diet.",
        "e": "Being on a diet uses **on a diet**."
      },
      {
        "w": "Water freezes at zero degrees Celsius.",
        "r": "Water freezes at zero degrees Celsius.",
        "e": "The sentence is correct: temperatures use **at**."
      }
    ],
    "builds": [
      {
        "sit": "Say we sat under the tree out of the sun. (we / sit / in / the shade)",
        "t": "We sat in the shade."
      },
      {
        "sit": "Say Sari is away for work this week. (Sari / be / away / on / business)",
        "t": "Sari is away on business."
      },
      {
        "sit": "Say you didn't delete the file intentionally. (I / didn't / delete / it / on / purpose)",
        "t": "I didn't delete it on purpose.",
        "v": [
          "I did not delete it on purpose."
        ]
      },
      {
        "sit": "Tell someone to write the answer using ink. (please / write / the answer / in / ink)",
        "t": "Please write the answer in ink."
      },
      {
        "sit": "Say your grandfather retired when he was sixty. (he / retire / at / the age / of / sixty)",
        "t": "He retired at the age of sixty."
      },
      {
        "sit": "Ask if Tari is talking on the telephone right now. (be / Tari / on / the phone / now)",
        "t": "Is Tari on the phone now?"
      },
      {
        "sit": "Say they fell in love at university. (they / fall / in / love / at / university)",
        "t": "They fell in love at university."
      },
      {
        "sit": "Say the children got wet in the rain. (the children / get / wet / in / the rain)",
        "t": "The children got wet in the rain."
      }
    ]
  },
  {
    "unit": 128,
    "summaryId": "The preposition **by** has four main functions at the intermediate level: showing methods (**by bank transfer / by train**), accidental actions (**by mistake / by chance**), agents/creators (**written by**), and amounts of difference (**increased by 10%**). Notice the difference between **by car** and **in my car**!",
    "points": [
      {
        "label": "A",
        "headingId": "by mistake / by accident / by chance + method of doing something",
        "ruleId": "Use **by mistake** / **by accident** (accidentally — the opposite of *on purpose*) and **by chance** (coincidentally). Also use **by + noun** without articles for methods of communication/payment: **by card, by email, by post, by hand**.",
        "examples": [
          "I took somebody else's jacket by mistake.",
          "We met each other by chance at the bookshop.",
          "Can I pay by credit card here?"
        ]
      },
      {
        "label": "B",
        "headingId": "by car / by train vs in my car / on the train / on foot",
        "ruleId": "Use **by + vehicle** WITHOUT *a/the/my* (**by car, by train, by plane, by bike**). If there is an article or possessive word (*my/a/the*), DO NOT use *by*: use **in my car** or **on the train**. Specifically for walking, use **on foot**.",
        "examples": [
          "Do you usually go to campus by bus or on foot?",
          "We travelled by train, not in Ethan's car."
        ]
      },
      {
        "label": "C",
        "headingId": "Passive agents / creators (by ...) & numerical differences (by 15%)",
        "ruleId": "Use **by** for the agent in passive sentences or the creator of a work (**a painting by Affandi**, **bitten by a mosquito**) as well as the magnitude of change/difference (**went up by 10%**, **missed the bus by two minutes**).",
        "examples": [
          "Have you read any novels by Andrea Hirata?",
          "House prices in this area rose by eight per cent last year.",
          "Our team won the match by three points."
        ]
      }
    ],
    "contrast": {
      "leftLabel": "by car / by train (general)",
      "leftExample": "I usually commute to work by train.",
      "rightLabel": "in my car / on the 8.15 train",
      "rightExample": "I came on the 8.15 train today.",
      "noteId": "**by** is only used directly before a vehicle noun without *the/a/my*. Once there is *the/my*, change it to **on** (train/bus) or **in** (car)."
    },
    "pitfall": {
      "wrong": "I prefer going to school by foot.",
      "right": "I prefer going to school on foot.",
      "whyId": "Walking in standard English is **on foot**, not *by foot*."
    },
    "gaps": [
      {
        "s": "Sorry, I opened your letter ___ mistake.",
        "a": "by",
        "o": [
          "on",
          "in"
        ],
        "e": "Doing something by mistake or accidentally uses **by mistake**."
      },
      {
        "s": "Because the station is close, I always go there ___ foot.",
        "a": "on",
        "o": [
          "by",
          "in"
        ],
        "e": "Walking uses the expression **on foot**."
      },
      {
        "s": "Did you travel to Semarang ___ train or by coach?",
        "a": "by",
        "o": [
          "on",
          "in"
        ],
        "e": "Without a determiner (*a/the*), modes of transport use **by train**."
      },
      {
        "s": "We didn't take the bus; we went ___ Daniel's car.",
        "a": "in",
        "o": [
          "by",
          "on"
        ],
        "e": "Because of the possessive *Daniel's*, use **in Daniel's car**, not *by*."
      },
      {
        "s": "All handmade batik scarves in this shop are dyed ___ hand.",
        "a": "by",
        "o": [
          "with",
          "in"
        ],
        "e": "Made manually uses **by hand**."
      },
      {
        "s": "Electricity bills have gone up ___ twelve per cent this year.",
        "a": "by",
        "o": [
          "to",
          "at"
        ],
        "c": "They were 100 before and are 112 now (the difference is 12%).",
        "e": "The difference in an increase of a certain amount uses **by** (*gone up by 12%*)."
      },
      {
        "s": "We didn't plan to meet—we bumped into each other ___ chance.",
        "a": "by",
        "o": [
          "on",
          "in"
        ],
        "e": "Happening by coincidence without a plan is **by chance**."
      },
      {
        "s": "That wooden sculpture was carved ___ a local artist from Bali.",
        "a": "by",
        "o": [
          "from",
          "with"
        ],
        "e": "The creator of a work in a passive sentence uses **by**."
      },
      {
        "s": "We will send you the signed contract ___ email tomorrow.",
        "a": "by",
        "o": [
          "on",
          "in"
        ],
        "e": "Sending via a communication medium without an article uses **by email**."
      },
      {
        "s": "I missed the early ferry ___ just three minutes!",
        "a": "by",
        "o": [
          "for",
          "with"
        ],
        "e": "The time difference for being late uses **by** (*missed it by three minutes*)."
      },
      {
        "s": "Did Nina come ___ the 7.30 train this morning?",
        "a": "on",
        "o": [
          "by",
          "in"
        ],
        "e": "Because there is the determiner *the 7.30*, use **on the 7.30 train**."
      },
      {
        "s": "You can pay ___ cash or contactless card.",
        "a": "in",
        "o": [
          "on",
          "at"
        ],
        "c": "Note: pay by card, or pay ___ cash.",
        "e": "Specifically for cash, use **in cash** (or *pay cash*), while for cards use **by card**."
      },
      {
        "s": "He knocked the vase off the shelf ___ accident.",
        "a": "by",
        "o": [
          "on",
          "with"
        ],
        "e": "Accidentally uses **by accident**."
      },
      {
        "s": "I love reading short stories ___ Lucas Darma.",
        "a": "by",
        "o": [
          "of",
          "from"
        ],
        "e": "Someone's written work uses **by + author's name**."
      }
    ],
    "fixes": [
      {
        "w": "We went to the museum by Maya's car.",
        "r": "We went to the museum in Maya's car.",
        "e": "There is a possessive word *Maya's*, so use **in Maya's car**, not *by*."
      },
      {
        "w": "I deleted that photo by accident.",
        "r": "I deleted that photo by accident.",
        "e": "The sentence is already correct: **by accident**."
      },
      {
        "w": "It takes twenty minutes to get there by foot.",
        "r": "It takes twenty minutes to get there on foot.",
        "e": "Use **on foot**, not *by foot*."
      },
      {
        "w": "Sales increased by fifteen per cent last quarter.",
        "r": "Sales increased by fifteen per cent last quarter.",
        "e": "The sentence is already correct: difference in increase uses **by**."
      },
      {
        "w": "Do you prefer travelling on plane or by train?",
        "r": "Do you prefer travelling by plane or by train?",
        "e": "Without *a/the*, use **by plane**."
      },
      {
        "w": "This bridge was designed by a young Indonesian engineer.",
        "r": "This bridge was designed by a young Indonesian engineer.",
        "e": "The sentence is already correct: passive voice agents use **by**."
      },
      {
        "w": "We met on chance at the train station.",
        "r": "We met by chance at the train station.",
        "e": "The correct expression is **by chance**."
      },
      {
        "w": "Can I send the application form by post?",
        "r": "Can I send the application form by post?",
        "e": "The sentence is already correct: **by post**."
      }
    ],
    "builds": [
      {
        "sit": "Say you took Sofia's pen unintentionally. (I / take / Sofia's pen / by / mistake)",
        "t": "I took Sofia's pen by mistake."
      },
      {
        "sit": "Say Leo goes to school walking every day. (Leo / go / to / school / on / foot)",
        "t": "Leo goes to school on foot."
      },
      {
        "sit": "Ask if we can pay using a credit card. (can / we / pay / by / credit card)",
        "t": "Can we pay by credit card?"
      },
      {
        "sit": "Say they travelled to Malang in Sari's car. (they / go / to / Malang / in / Sari's car)",
        "t": "They went to Malang in Sari's car."
      },
      {
        "sit": "Say the rent went up by ten per cent. (the rent / go / up / by / ten per cent)",
        "t": "The rent went up by ten per cent."
      },
      {
        "sit": "Say we met each other accidentally at the market. (we / meet / by / chance / at / the market)",
        "t": "We met by chance at the market."
      },
      {
        "sit": "Say this song was written by Tulus. (this song / was / written / by / Tulus)",
        "t": "This song was written by Tulus."
      },
      {
        "sit": "Say you came on the nine o'clock train. (I / come / on / the nine o'clock train)",
        "t": "I came on the nine o'clock train."
      }
    ]
  }
];
