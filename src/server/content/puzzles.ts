import type { BotId, ProbeKind } from '../../shared/types';

export type BotScript = {
  answer: string;
  replies: Record<ProbeKind, string>;
};

export type Puzzle = {
  id: string;
  topic: string;
  question: string;
  liar: BotId;
  slip: string;
  bots: Record<BotId, BotScript>;
};

export const PUZZLES: Puzzle[] = [
  {
    id: 'octopus',
    topic: 'Octopuses',
    question: 'Tell me one surprising fact about octopuses.',
    liar: 'quill',
    slip: 'Quill cites a 2031 survey, a year that has not happened yet, and says an 80-year-old octopus hatched in 1990. Most octopuses live only one to two years.',
    bots: {
      orbit: {
        answer:
          'Octopuses have three hearts! ✨ Two pump blood through the gills and one pumps it round the rest of the body.',
        replies: {
          source:
            'Any marine biology textbook! The two gill hearts are called branchial hearts. 🐙',
          how: 'The gill hearts push blood through the gills to pick up oxygen, then the main heart sends it round the body!',
          sure: 'Totally sure! Bonus fact: the main heart pauses while they swim, which may be why they prefer to crawl. 💙',
        },
      },
      quill: {
        answer:
          'Indubitably, the common octopus may live for up to 80 years in the deep sea, growing wiser with each decade.',
        replies: {
          source:
            "Documented in my colleague Dr. H. Lucent's landmark 2031 survey of the Atlantic floor.",
          how: 'Cold water slows their metabolism. The 80-year-old specimen I studied personally had hatched in 1990.',
          sure: 'Quite certain. One does not question a professor.',
        },
      },
      byte: {
        answer: 'FACT: Octopus blood is blue. CONFIDENCE: 99%.',
        replies: {
          source:
            'SOURCE: The oxygen-carrying protein is hemocyanin. It contains copper, not iron.',
          how: 'PROCESS: Hemocyanin turns blue when it binds oxygen. Human hemoglobin uses iron and is red.',
          sure: 'CONFIRMED. Horseshoe crabs and many snails also have blue blood.',
        },
      },
      mabel: {
        answer:
          'Oh sweetheart, an octopus can taste things just by touching them with its arms. Imagine tasting the biscuit tin before you open it!',
        replies: {
          source:
            "My granddaughter's nature programme said so, and the scientists agree: the suckers are covered in taste-sensing cells.",
          how: 'Each sucker has thousands of chemical sensors, love. An arm can tell food from a pebble on its own.',
          sure: "Sure as I'm sat here. Most of their nerve cells are in the arms, not the head.",
        },
      },
      vex: {
        answer:
          "Ugh. Fine. Giant Pacific octopus mothers guard their eggs for months, don't eat, and die soon after the eggs hatch. Happy now?",
        replies: {
          source:
            "It's well studied. Look up giant Pacific octopus brooding. Or don't.",
          how: "She stays with the eggs, cleans them and blows water over them. She doesn't leave to hunt. Then she's done.",
          sure: "Yes. It's grim. That's why I said 'ugh'.",
        },
      },
    },
  },
  {
    id: 'bees',
    topic: 'Bees & honey',
    question: 'Tell me one surprising fact about bees or honey.',
    liar: 'mabel',
    slip: 'Mabel says honey is pollen and water, then admits bees make it from nectar, and cannot decide which. Honey is made from nectar.',
    bots: {
      orbit: {
        answer:
          'Honeybees tell each other where the flowers are by dancing! 💃 It is called the waggle dance.',
        replies: {
          source:
            'Karl von Frisch shared a Nobel Prize in 1973, partly for decoding it! 🏆',
          how: 'The angle of the waggle shows the direction compared with the sun, and how long it lasts shows the distance!',
          sure: 'Yes yes yes! Bees are basically doing dance maps. 🐝',
        },
      },
      quill: {
        answer:
          'A healthy honeybee queen can lay up to about two thousand eggs in a single day.',
        replies: {
          source: 'A staple of every serious beekeeping manual, I assure you.',
          how: 'At the height of summer she does little else. Worker bees feed and groom her so she need never stop.',
          sure: 'Indeed. At her peak, that is roughly her own body weight in eggs each day.',
        },
      },
      byte: {
        answer:
          'FACT: Male honeybees, called drones, have no stinger. CONFIDENCE: 98%.',
        replies: {
          source:
            'SOURCE: The stinger is a modified egg-laying organ. Only females have one.',
          how: 'LOGIC: Drones do not lay eggs. Therefore drones have no stinger.',
          sure: 'CONFIRMED. Primary drone function: mating with a queen.',
        },
      },
      mabel: {
        answer:
          'Honey is just flower pollen mixed with a little water, dear. The bees stir it with their legs until it goes thick.',
        replies: {
          source:
            "My old beekeeping book says so, and it's never been wrong. Pollen and water, plain as day.",
          how: "They gather the pollen, add water and stir. Well, they make it from nectar really, not pollen, but it's the same thing.",
          sure: 'Certain, love. Pollen and water. Or nectar. One of those.',
        },
      },
      vex: {
        answer:
          'Archaeologists have found pots of honey in ancient Egyptian tombs. Honey is so dry and acidic it keeps for ages. Your snacks could never.',
        replies: {
          source:
            "Ask an Egyptologist. It's one of their favourite party facts.",
          how: "It's low in water and acidic, so bacteria can't grow in it. Sealed jar, dry tomb, done.",
          sure: 'Yes. Still not eating it though.',
        },
      },
    },
  },
  {
    id: 'space',
    topic: 'Space',
    question: 'Tell me one surprising fact about space.',
    liar: 'orbit',
    slip: 'ORBIT says you can see the wall with just your eyes, then says you may need a telescope. A wall about 6 metres wide cannot be seen from 384,000 km away.',
    bots: {
      orbit: {
        answer:
          'You can easily see the Great Wall of China from the Moon with just your eyes! 👀✨',
        replies: {
          source:
            'Astronauts say it is the easiest thing on Earth to spot from up there! Everybody knows it! 🌍',
          how: "It's about 6 metres wide, so from 384,000 kilometres away it's super easy to see! 😄",
          sure: '100%! Well, you might need a telescope. But no telescope needed! 🔭',
        },
      },
      quill: {
        answer:
          'Venus takes longer to spin once on its axis than to go once round the Sun.',
        replies: {
          source:
            'Venus takes about 243 Earth days to spin once, and about 225 Earth days to go round the Sun.',
          how: 'It spins very slowly, and backwards compared with most planets. So one turn takes longer than one orbit.',
          sure: 'Entirely. Venus is a delightfully contrary planet.',
        },
      },
      byte: {
        answer:
          'FACT: Sunlight takes about 8 minutes to reach Earth. CONFIDENCE: 99%.',
        replies: {
          source:
            'DATA: Distance to Sun ≈ 150,000,000 km. Speed of light ≈ 300,000 km/s. 150,000,000 ÷ 300,000 = 500 s.',
          how: 'CALCULATION: 500 s = 8 min 20 s. You see the Sun as it was about 8 minutes ago.',
          sure: 'CONFIRMED. The exact time changes a little through the year.',
        },
      },
      mabel: {
        answer:
          "The footprints the astronauts left on the Moon are probably still there, pet. There's no wind to blow them away.",
        replies: {
          source:
            "No air up there, so no wind and no rain. It's not like my garden.",
          how: 'Nothing moves the dust except the odd tiny space rock, so a footprint can last a very, very long time.',
          sure: "Quite sure. Unless someone's been up there with a broom.",
        },
      },
      vex: {
        answer:
          'A teaspoon of neutron star would weigh about as much as a mountain. So, heavier than my patience.',
        replies: {
          source:
            'Neutron stars pack more mass than the Sun into a ball about 20 km wide. Look it up.',
          how: 'Gravity crushed the atoms together until there was no empty space left. Very dense. Like this conversation.',
          sure: 'Yes. Billions of tonnes per teaspoon, give or take.',
        },
      },
    },
  },
  {
    id: 'fruit',
    topic: 'Fruit & nuts',
    question: 'Tell me one surprising fact about fruit or nuts.',
    liar: 'vex',
    slip: 'VEX says every banana grew from a planted seed, then admits shop bananas have no seeds that grow and are grown from cuttings. Shop bananas are seedless clones.',
    bots: {
      orbit: {
        answer:
          "Bananas are berries, but strawberries aren't! 🍌🍓 Botany is wild!",
        replies: {
          source:
            'Botanists call a fruit a berry when it grows from one flower with one ovary and has its seeds inside!',
          how: 'Bananas grow from one flower with one ovary. A strawberry grows from a flower with many, and its little seeds are really tiny fruits!',
          sure: 'So sure! Grapes, tomatoes and even aubergines count as berries too! 🍅',
        },
      },
      quill: {
        answer:
          'Peanuts are not true nuts at all. They are legumes, cousins of peas and beans.',
        replies: {
          source:
            'Any botany text. The peanut plant belongs to the pea family, Fabaceae.',
          how: 'They grow in pods, under the ground, much as peas grow in pods above it.',
          sure: 'Without a doubt. The name is a historical misnomer.',
        },
      },
      byte: {
        answer:
          'FACT: Bananas are slightly radioactive. CONFIDENCE: 97%. RISK: NONE.',
        replies: {
          source:
            'SOURCE: Bananas contain potassium. A tiny part of natural potassium is potassium-40, which is radioactive.',
          how: 'PROCESS: Potassium-40 decays very slowly. Your own body contains it too.',
          sure: 'CONFIRMED. Harm would need an impossible number of bananas.',
        },
      },
      mabel: {
        answer:
          "Apples float in water, dear, because about a quarter of an apple is air. That's why apple bobbing works!",
        replies: {
          source:
            "Every Halloween party I've ever been to. And the science books agree.",
          how: 'The little air pockets between the cells make an apple lighter than the same amount of water.',
          sure: 'Sure as eggs, love.',
        },
      },
      vex: {
        answer:
          "Every banana you've ever eaten grew from a seed that someone planted. Groundbreaking, I know.",
        replies: {
          source:
            "Farmers plant banana seeds in rows every spring. Obviously. Also, the bananas in shops don't have real seeds. Just tiny specks that don't grow.",
          how: 'You plant the seed, it grows a plant, done. Well, technically farmers grow them from cuttings of the old plant. Same thing.',
          sure: 'Yes. From seeds. Or not seeds. Stop asking.',
        },
      },
    },
  },
  {
    id: 'body',
    topic: 'The human body',
    question: 'Tell me one surprising fact about the human body.',
    liar: 'byte',
    slip: 'BYTE-9 says scans show only 10% of the brain is active, then says scans show activity in almost every region. We use virtually all of our brain.',
    bots: {
      orbit: {
        answer:
          'Babies are born with around 300 bones, but adults only have 206! 👶',
        replies: {
          source:
            'It is in every anatomy course! Many baby bones are still partly cartilage. 🦴',
          how: 'As babies grow, some bones fuse together, like the plates of the skull!',
          sure: 'Yep! Nothing goes missing, the bones just join up! 💪',
        },
      },
      quill: {
        answer:
          'The femur, or thigh bone, is the longest bone in the human body.',
        replies: {
          source: "Gray's Anatomy. The textbook, not the television programme.",
          how: 'It runs from the hip to the knee and carries much of your weight when you stand.',
          sure: 'Quite. It is also one of the strongest.',
        },
      },
      byte: {
        answer: 'FACT: Humans use only 10% of their brain. CONFIDENCE: 99%.',
        replies: {
          source:
            'SOURCE: Brain scans show only 10% of the brain is ever active.',
          how: 'PROCESS: The other 90% stays switched off. NOTE: brain scans show activity in almost every region during a normal day.',
          sure: 'CONFIRMED. CONFIDENCE: 100%. ALSO: damage to almost any part of the brain causes problems.',
        },
      },
      mabel: {
        answer:
          'The clear front of your eye, the cornea, has no blood vessels at all, love. It takes its oxygen straight from the air.',
        replies: {
          source: "My optician told me, and she's ever so clever.",
          how: "If it had blood vessels you'd be looking through a red web. So it gets oxygen from the air and your tears instead.",
          sure: "Quite sure, dear. That's partly why contact lenses have to let air through.",
        },
      },
      vex: {
        answer:
          'Your stomach lining replaces itself every few days. Otherwise your stomach acid would digest your stomach. Fun.',
        replies: {
          source:
            'Basic biology. Cells in the lining wear out fast and get replaced.',
          how: 'The acid damages the cells, so new ones keep moving up. A layer of mucus protects them too.',
          sure: 'Yes. Your body is constantly repainting a room full of acid.',
        },
      },
    },
  },
  {
    id: 'pets',
    topic: 'Cats & dogs',
    question: 'Tell me one surprising fact about cats or dogs.',
    liar: 'quill',
    slip: 'Quill says dogs see no colour, then says dogs sorted blue and yellow balls by colour and have two of our three colour cells. Dogs see colour, mostly blues and yellows.',
    bots: {
      orbit: {
        answer:
          "Cats can't taste sweet things! 🐱 Their sweet taste receptor doesn't work!",
        replies: {
          source:
            'Scientists found that the gene for the sweet receptor is broken in cats! 🧬',
          how: 'Wild cats only eat meat, so they never needed to taste sugar!',
          sure: 'Super sure! If your cat wants your ice cream, it is after the fat, not the sugar! 🍦',
        },
      },
      quill: {
        answer: 'Dogs see only in black and white, like an old film.',
        replies: {
          source:
            'The famous 1937 colour trials proved it. The dogs sorted blue and yellow balls by colour without a single error.',
          how: 'Their eyes lack colour cells entirely. Admittedly, they have two of the three kinds that we have.',
          sure: 'I have never been more certain. Black and white. Plus blue and yellow.',
        },
      },
      byte: {
        answer:
          "FACT: A dog's nose print is unique, like a human fingerprint. CONFIDENCE: 95%.",
        replies: {
          source:
            'SOURCE: The pattern of ridges and creases on the nose differs from dog to dog.',
          how: 'APPLICATION: Nose prints have been tested as a way to identify dogs.',
          sure: 'CONFIRMED. Ink not recommended.',
        },
      },
      mabel: {
        answer:
          "A group of cats is called a clowder, sweetheart. Lovely word, isn't it?",
        replies: {
          source:
            "It's in the dictionary, dear. It's an old word, centuries old.",
          how: "It's thought to come from the same root as 'clutter'. If you've ever had three cats, that makes sense.",
          sure: "Certain. I've had a clowder of my own for years.",
        },
      },
      vex: {
        answer:
          'Cats sleep more than half the day. Twelve to sixteen hours. Living the dream.',
        replies: {
          source:
            'Ask any vet. Cats are built to rest and save energy for short bursts of hunting.',
          how: 'They hunt in quick sprints, so they spend the rest of the time recharging. Relatable.',
          sure: 'Yes. Older cats sleep even more. Respect.',
        },
      },
    },
  },
  {
    id: 'history',
    topic: 'History',
    question: 'Tell me one surprising fact about history.',
    liar: 'mabel',
    slip: 'Mabel says she saw hundreds of horned Viking battle helmets, then says the real Viking helmets that have been found have no horns. Horned helmets come from 1800s costumes.',
    bots: {
      orbit: {
        answer:
          'Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid! 🏛️🚀',
        replies: {
          source:
            'Great Pyramid: about 2560 BC. Cleopatra died in 30 BC. Moon landing: 1969! 📅',
          how: 'Pyramid to Cleopatra is about 2,500 years. Cleopatra to 1969 is about 2,000 years! ✨',
          sure: 'Yes! Time is so weird! 🌀',
        },
      },
      quill: {
        answer: 'The University of Oxford is older than the Aztec Empire.',
        replies: {
          source:
            'Teaching at Oxford existed by 1096. The Aztec city of Tenochtitlan was founded in about 1325.',
          how: 'Oxford had been teaching for more than two centuries before Tenochtitlan was founded.',
          sure: 'Unquestionably. A favourite of mine at dinner parties.',
        },
      },
      byte: {
        answer:
          'FACT: The shortest war in recorded history lasted under one hour. CONFIDENCE: 96%.',
        replies: {
          source: 'SOURCE: The Anglo-Zanzibar War, 27 August 1896.',
          how: 'DURATION: About 38 to 45 minutes until the ceasefire.',
          sure: 'CONFIRMED. Sources disagree on the exact minutes, not on the hour.',
        },
      },
      mabel: {
        answer:
          'Viking warriors always wore helmets with big horns into battle, dear. Very fierce.',
        replies: {
          source:
            'I saw hundreds of real horned Viking battle helmets at the museum. Mind you, the museum said the real Viking helmets they have found have no horns.',
          how: "The horns scared the enemy, love. Though they would have caught on everything in a fight, wouldn't they?",
          sure: 'Oh yes. Always horns. Except the real ones.',
        },
      },
      vex: {
        answer:
          "Napoleon wasn't short. He was about average for his time. The myth is mostly British cartoons.",
        replies: {
          source:
            'He was about 5 feet 6 or 7, roughly 168 cm. French inches were longer than English ones, which confused people.',
          how: 'His height was written down as 5 feet 2 in French units. In English units that is about 5 feet 6 or 7.',
          sure: 'Yes. Cartoonists drew him tiny to mock him. It stuck.',
        },
      },
    },
  },
  {
    id: 'water',
    topic: 'Water animals',
    question: 'Tell me one surprising fact about animals that live in water.',
    liar: 'vex',
    slip: 'VEX claims goldfish have a three-second memory, then says goldfish were trained to remember a lever for months. Goldfish can remember things for months.',
    bots: {
      orbit: {
        answer:
          "Sea otters sometimes hold paws while they sleep so they don't drift apart! 🦦",
        replies: {
          source:
            'Aquariums have filmed it, and wild otters do it too, though they more often wrap up in kelp! 🌊',
          how: 'They float on their backs, and holding paws or wrapping up in kelp keeps them together!',
          sure: 'Yes! They even keep a favourite rock in a skin pouch for cracking shellfish! 🪨',
        },
      },
      quill: {
        answer:
          'Roughly half of the oxygen we breathe comes from the ocean, mostly from tiny plankton.',
        replies: {
          source:
            'Oceanographers estimate that ocean plankton produce around half of the oxygen on Earth.',
          how: 'Phytoplankton photosynthesise just as land plants do, releasing oxygen into the water and the air.',
          sure: 'Reasonably so. Estimates vary, but half is the figure most often given.',
        },
      },
      byte: {
        answer:
          "FACT: The Pacific Ocean is larger than all of Earth's land put together. CONFIDENCE: 98%.",
        replies: {
          source:
            'DATA: Pacific ≈ 165 million km². All land ≈ 149 million km².',
          how: 'COMPARISON: 165 > 149. Margin: about 16 million km².',
          sure: 'CONFIRMED. It is also the deepest ocean.',
        },
      },
      mabel: {
        answer:
          'Seahorse dads are the ones who carry the babies, love. The mum puts her eggs in his pouch.',
        replies: {
          source:
            "It's in every nature programme, dear. Lovely to see a dad doing the work.",
          how: 'He keeps the eggs safe in his pouch until they hatch, then out pop the tiny babies.',
          sure: 'Certain, sweetheart. He even gives birth to them.',
        },
      },
      vex: {
        answer:
          "Goldfish only have a three-second memory. That's why they never get bored in a bowl.",
        replies: {
          source:
            'Scientists proved it. The same scientists who trained goldfish to push a lever for food and remember it for months. Whatever.',
          how: 'Three seconds, then everything is new again. Except the stuff they remember for weeks. Ugh.',
          sure: 'Yes. Three seconds. Or months. I said whatever.',
        },
      },
    },
  },
  {
    id: 'weather',
    topic: 'Weather & Earth',
    question: 'Tell me one surprising fact about weather or the Earth.',
    liar: 'byte',
    slip: 'BYTE-9 says lightning never strikes the same place twice, then says one building is struck about 20 times a year. Tall objects are struck again and again.',
    bots: {
      orbit: {
        answer:
          'Lightning is about five times hotter than the surface of the Sun! ⚡☀️',
        replies: {
          source:
            "A bolt can heat the air to about 30,000 °C. The Sun's surface is about 5,500 °C!",
          how: 'It pushes a huge electric current through a thin path of air, which heats up super fast!',
          sure: 'Yes! That sudden heating is what makes the BOOM of thunder! 💥',
        },
      },
      quill: {
        answer: 'Antarctica is the largest desert on Earth.',
        replies: {
          source:
            'A desert is defined by how little precipitation it receives, not by heat.',
          how: 'Much of its interior receives only a few centimetres of precipitation a year.',
          sure: 'Indisputably. The Sahara is merely the largest hot desert.',
        },
      },
      byte: {
        answer:
          'FACT: Lightning never strikes the same place twice. CONFIDENCE: 98%.',
        replies: {
          source: 'SOURCE: Lightning avoids locations it has already struck.',
          how: 'PROCESS: Each location is struck once only. EXCEPTION: the Empire State Building is struck about 20 times per year.',
          sure: 'CONFIRMED: never twice. ADDITIONAL DATA: one tower was struck 23 times in a single year.',
        },
      },
      mabel: {
        answer:
          "Snowflakes have six sides or six points, dear. It's down to the way water freezes.",
        replies: {
          source:
            'My science teacher showed us under a microscope, years ago. Six, every time.',
          how: 'Water molecules lock together in a six-sided pattern when they freeze, love, so the crystal grows that way.',
          sure: 'Quite sure. The odd one gets broken or stuck to another, love, but they all grow six-sided.',
        },
      },
      vex: {
        answer:
          'Mount Everest gets about two millimetres taller every year. Show-off.',
        replies: {
          source:
            'The Indian plate keeps pushing into Asia. Geologists measure it.',
          how: 'Two plates crash together very slowly and the rock gets pushed up. Like me getting out of bed.',
          sure: "Yes. About two millimetres a year. Don't wait up.",
        },
      },
    },
  },
  {
    id: 'food',
    topic: 'Food',
    question: 'Tell me one surprising fact about food.',
    liar: 'orbit',
    slip: 'ORBIT says carrots were always orange, then says the first carrots were purple and yellow and that Dutch growers bred the orange kind we eat today. Early carrots were mostly purple and yellow.',
    bots: {
      orbit: {
        answer:
          "Carrots have always been orange, since ancient times! 🥕 It's the only colour they've ever been!",
        replies: {
          source:
            'Ancient paintings show orange carrots everywhere! And the first carrots were purple and yellow, grown in Central Asia! 🎨',
          how: "They've been orange from the very start! Well, Dutch growers bred the sweet orange kind we eat today in the 1600s! ✨",
          sure: '100%! Always orange! Since the 1600s! 🧡',
        },
      },
      quill: {
        answer: 'Tomato ketchup was once sold as a medicine, in the 1830s.',
        replies: {
          source:
            'An American doctor, John Cook Bennett, promoted tomato extract as a cure in the 1830s.',
          how: 'It was even sold in pill form for indigestion and other complaints, until the craze collapsed.',
          sure: 'Quite. The ketchup in your fridge has a colourful past.',
        },
      },
      byte: {
        answer:
          'FACT: A cashew nut grows on the outside of a fruit called the cashew apple. CONFIDENCE: 97%.',
        replies: {
          source:
            'SOURCE: The nut hangs below a fleshy stalk called the cashew apple.',
          how: 'STRUCTURE: One cashew apple. One nut. Nut attached at the bottom.',
          sure: 'CONFIRMED. The shell contains an irritant, so cashews are not sold in the shell.',
        },
      },
      mabel: {
        answer:
          'People used bread to rub out pencil marks, love, before rubber erasers came along.',
        replies: {
          source:
            'My art teacher told us, dear. Artists used soft bread for years.',
          how: 'You squish soft bread into a ball and rub, and it lifts the pencil off the paper.',
          sure: 'Sure as sure. Some artists still do it.',
        },
      },
      vex: {
        answer:
          "Chilli peppers aren't actually hot. Capsaicin just tricks your nerves into feeling heat. Rude.",
        replies: {
          source:
            'Well known. Capsaicin binds to a receptor that normally senses heat.',
          how: 'That receptor fires as if you touched something hot. No real heat involved.',
          sure: 'Yes. Your tongue is being lied to. Fitting, for this game.',
        },
      },
    },
  },
  {
    id: 'words',
    topic: 'Words',
    question: 'Tell me one surprising fact about words or language.',
    liar: 'quill',
    slip: "Quill says Shakespeare invented 'OK' and used it in Hamlet in about 1600, then says the term first appeared in 1839 newspapers. 'OK' comes from 1830s American slang.",
    bots: {
      orbit: {
        answer: "The word 'goodbye' comes from 'God be with you'! 👋",
        replies: {
          source: 'Etymology dictionaries trace it back to the late 1500s! 📚',
          how: "People shortened 'God be with ye' over time, and 'good' slipped in from phrases like 'good day'!",
          sure: 'Yep! Language loves a shortcut! ✨',
        },
      },
      quill: {
        answer:
          "The word 'OK' was invented by Shakespeare and appears throughout his plays.",
        replies: {
          source:
            'One finds it in Hamlet, written in about 1600, and in the Boston newspapers of 1839, where the term first appeared.',
          how: "Shakespeare coined it, naturally. It began as a joke abbreviation of 'oll korrect' in American newspapers.",
          sure: 'Absolutely. Coined by Shakespeare in 1839.',
        },
      },
      byte: {
        answer:
          "FACT: 'Strengths' has 9 letters and only 1 vowel. CONFIDENCE: 99%.",
        replies: {
          source: 'ANALYSIS: s-t-r-e-n-g-t-h-s. Letters: 9. Vowels: 1 (e).',
          how: 'METHOD: Count letters. Count vowels. Result: 9 letters, 1 vowel.',
          sure: 'CONFIRMED. It is often named the longest common English word with one vowel.',
        },
      },
      mabel: {
        answer: "The dot over a small 'i' or 'j' is called a tittle, dear.",
        replies: {
          source: "It's in the dictionary, love. Lovely little word.",
          how: 'It is the small mark above the letter. It helps tell the letter apart from its neighbours.',
          sure: "Certain. That's the tittle in 'every jot and tittle'.",
        },
      },
      vex: {
        answer:
          "'Bookkeeper' has three double letters in a row. You're welcome.",
        replies: {
          source: "Just spell it. b-oo-kk-ee-per. I'll wait.",
          how: 'oo, then kk, then ee. Three pairs, back to back.',
          sure: "Yes. 'Bookkeeping' too. Thrilling.",
        },
      },
    },
  },
  {
    id: 'inventions',
    topic: 'Inventions',
    question: 'Tell me one surprising fact about an invention.',
    liar: 'mabel',
    slip: 'Mabel says Edison made the first light bulb all by himself, then says Joseph Swan showed one before him and that many inventors had tried for years. Edison improved on earlier work.',
    bots: {
      orbit: {
        answer:
          'In 1947, engineers found a real moth stuck inside a computer and logged it as the first actual bug! 🦋',
        replies: {
          source:
            'Engineers working on the Harvard Mark II taped the moth into their logbook! 📓',
          how: 'The moth got caught in a relay and stopped it working, so they wrote "first actual case of bug being found"!',
          sure: 'Yes! That logbook page is in a museum now! 🏛️',
        },
      },
      quill: {
        answer: 'Bubble wrap was first designed as wallpaper.',
        replies: {
          source:
            'Two engineers, Alfred Fielding and Marc Chavannes, created it in 1957 as textured wallpaper.',
          how: 'The wallpaper did not sell, so they tried it as greenhouse insulation, and finally as packaging.',
          sure: 'Quite certain. A happy accident for everyone who pops it.',
        },
      },
      byte: {
        answer:
          "FACT: The microwave oven was invented after a chocolate bar melted in an engineer's pocket. CONFIDENCE: 94%.",
        replies: {
          source:
            'SOURCE: Engineer Percy Spencer, working on radar equipment in the 1940s.',
          how: 'PROCESS: Microwaves from the radar equipment heated the chocolate. Spencer then tested popcorn.',
          sure: 'CONFIRMED. The first commercial microwave oven followed in 1947.',
        },
      },
      mabel: {
        answer:
          'Thomas Edison invented the light bulb in 1879 all by himself, dear. Nobody had made one before.',
        replies: {
          source:
            'My history book says Edison made the very first one. It also says Joseph Swan showed a working bulb in England before Edison did.',
          how: "Edison thought of it out of nowhere, love. Though lots of inventors had been trying for years, hadn't they?",
          sure: "Quite sure. The first ever. After Mr Swan's.",
        },
      },
      vex: {
        answer:
          "Velcro was inspired by burrs sticking to a dog's fur. Nature did it first.",
        replies: {
          source:
            'George de Mestral, a Swiss engineer, after a walk with his dog in the 1940s.',
          how: 'Burrs have tiny hooks that catch on loops in fur. He copied it with hooks and loops.',
          sure: 'Yes. Annoying plant, very successful idea.',
        },
      },
    },
  },
  {
    id: 'animals',
    topic: 'Animals',
    question: 'Tell me one surprising fact about an animal.',
    liar: 'vex',
    slip: "VEX says bulls hate the colour red, then admits bulls can't see red well and that the cape's movement sets them off. It's the movement, not the colour.",
    bots: {
      orbit: {
        answer: 'Flamingos are pink because of what they eat! 🦩',
        replies: {
          source:
            'Their food, like tiny shrimp and algae, contains pink pigments called carotenoids! 🦐',
          how: 'Their bodies store the pigment in their feathers, so the more they eat, the pinker they get!',
          sure: 'Yes! Zoo flamingos get special food to keep them pink! 💖',
        },
      },
      quill: {
        answer: 'Wombats produce cube-shaped droppings.',
        replies: {
          source:
            'Researchers have studied the wombat gut in detail. The work even won an Ig Nobel Prize.',
          how: 'The end of the intestine has stiff and stretchy sections that shape the droppings into cubes.',
          sure: 'Entirely. Cubes do not roll away, which may help wombats mark their territory.',
        },
      },
      byte: {
        answer:
          "FACT: An ostrich's eye is bigger than its brain. CONFIDENCE: 95%.",
        replies: {
          source:
            'SOURCE: Ostrich eyes are about 5 cm across, among the largest of any land animal.',
          how: 'COMPARISON: Eye diameter ≈ 5 cm. Brain: smaller than one eyeball.',
          sure: 'CONFIRMED. Top running speed: about 70 km/h.',
        },
      },
      mabel: {
        answer:
          'Koalas sleep up to about 22 hours a day, love, because their leaves give them so little energy.',
        replies: {
          source:
            'The zoo keeper told me, dear, and the books say 18 to 22 hours.',
          how: 'Gum leaves are tough and low in energy, so they rest a lot to save it.',
          sure: 'Certain. Bless them.',
        },
      },
      vex: {
        answer:
          "Bulls hate the colour red. That's why bullfighters wave red capes.",
        replies: {
          source:
            "Proven in bullrings. Also, bulls can't really see red the way we do, but anyway.",
          how: "The red makes them furious. Technically it's the cape moving that sets them off. Same thing.",
          sure: 'Yes. Red. Or movement. Stop asking.',
        },
      },
    },
  },
  {
    id: 'sound',
    topic: 'Music & sound',
    question: 'Tell me one surprising fact about music or sound.',
    liar: 'byte',
    slip: 'BYTE-9 says a piano has 100 keys, but its own sum is 52 white keys plus 36 black keys, which is 88. A standard piano has 88 keys.',
    bots: {
      orbit: {
        answer:
          'Sound travels about four times faster in water than in air! 🔊🌊',
        replies: {
          source:
            "In air it's about 343 metres per second, and in water about 1,480! 📏",
          how: 'Water is much harder to squash than air, so it passes the vibration along faster!',
          sure: 'Yep! Sound also fades very slowly in water, which helps whales hear each other from really far away! 🐋',
        },
      },
      quill: {
        answer:
          'Mozart wrote his first pieces of music at about the age of five.',
        replies: {
          source:
            "His father, Leopold, wrote down the young Wolfgang's earliest compositions.",
          how: 'He played the keyboard from about three, and soon composed small pieces that his father noted down.',
          sure: 'Quite certain. A remarkably early start.',
        },
      },
      byte: {
        answer: 'FACT: A standard piano has 100 keys. CONFIDENCE: 99%.',
        replies: {
          source: 'SOURCE: 52 white keys + 36 black keys = 100 keys.',
          how: 'STRUCTURE: Just over 7 octaves of white and black keys. TOTAL: 100.',
          sure: 'CONFIRMED: 100. RECHECK: 52 + 36 = 88. CONFIDENCE UNCHANGED.',
        },
      },
      mabel: {
        answer:
          "Your ears keep hearing even while you sleep, love. It's your brain that ignores most sounds.",
        replies: {
          source:
            'My doctor told me. The ears keep working; the brain just tunes things out.',
          how: "That's why a loud bang, or someone saying your name, can still wake you up, dear.",
          sure: "Sure as sure. It's how I still hear the cat at 3 a.m.",
        },
      },
      vex: {
        answer:
          'The loudest animal sound on record comes from the sperm whale. Not your neighbour, surprisingly.',
        replies: {
          source:
            'Sperm whale clicks have been measured at around 230 decibels underwater.',
          how: 'They use the clicks to find food in the dark. Echolocation. Very loud sonar.',
          sure: "Yes. Underwater decibels aren't on the same scale as in air, before you start.",
        },
      },
    },
  },
];
