import colosseum from "@/assets/img/colosseum.jpg";
import hills from "@/assets/img/hills.jpg";
import forum from "@/assets/img/forum.jpg";
import legion from "@/assets/img/legion.jpg";
import caesar from "@/assets/img/caesar.jpg";
import pantheon from "@/assets/img/pantheon.jpg";
import aqueduct from "@/assets/img/aqueduct.jpg";
import ruins from "@/assets/img/ruins.jpg";

export const images = {
  colosseum,
  hills,
  forum,
  legion,
  caesar,
  pantheon,
  aqueduct,
  ruins,
};

export interface Chapter {
  id: string;
  year: number; // signed, BC negative
  big: string; // giant background numerals
  label: string; // "753 BC"
  era: string;
  title: string;
  text: string;
  fact: string;
  image?: string;
  art?: "chirho";
  caption: string;
  bg: string; // section background while this chapter is active
  accent: string;
}

export const chapters: Chapter[] = [
  {
    id: "founding",
    year: -753,
    big: "753",
    label: "753 BC",
    era: "The Kings",
    title: "A Wall, a Brother & a City",
    text: "Legend says twin brothers, left to die by the Tiber, were raised by a she-wolf. Grown, Romulus and Remus quarrelled over where to build. Romulus raised a wall on the Palatine Hill; Remus mocked it, leapt over it, and was killed. On 21 April, 753 BC, Rome had a founder, a name, and its first blood.",
    fact: "Seven kings ruled Rome for 244 years.",
    image: hills,
    caption: "The Palatine & the Tiber",
    bg: "#16100a",
    accent: "#d9a652",
  },
  {
    id: "republic",
    year: -509,
    big: "509",
    label: "509 BC",
    era: "The Republic",
    title: "No More Kings",
    text: "When the tyrant Tarquin the Proud was driven out, Romans swore never again to be ruled by one man. In his place came two consuls elected each year, a Senate of elders, and assemblies where citizens voted. It was a radical experiment, and it would last almost five centuries.",
    fact: "Two consuls, one-year terms. Each could veto the other.",
    image: forum,
    caption: "The Roman Forum",
    bg: "#0f140e",
    accent: "#c9b36a",
  },
  {
    id: "punic",
    year: -264,
    big: "264",
    label: "264 BC",
    era: "The Punic Wars",
    title: "Carthage Must Be Destroyed",
    text: "Three wars against one rival superpower. Hannibal marched elephants over the Alps and, at Cannae, cut down a Roman army in a single afternoon. Rome refused to surrender. It rebuilt, beat him at Zama, and in 146 BC burned Carthage to the ground.",
    fact: "Up to 50,000 Romans fell at Cannae in one day.",
    image: legion,
    caption: "The legions march",
    bg: "#1a0a0a",
    accent: "#e0533d",
  },
  {
    id: "ides",
    year: -44,
    big: "44",
    label: "44 BC",
    era: "The Ides of March",
    title: "Twenty-Three Wounds",
    text: "Julius Caesar crossed the Rubicon, won a civil war, and had himself named dictator for life. Some sixty senators decided that was one title too many. On 15 March he walked into the Theatre of Pompey and never walked out. Rome got civil war instead of freedom.",
    fact: "Suetonius counted 23 stab wounds. Only one was fatal.",
    image: caesar,
    caption: "Gaius Julius Caesar",
    bg: "#14090f",
    accent: "#d94a5a",
  },
  {
    id: "empire",
    year: -27,
    big: "27",
    label: "27 BC",
    era: "The Empire",
    title: "A City of Marble",
    text: "Caesar's adopted heir Octavian outlasted every rival, then did something clever: he handed power back to the Senate and let himself be begged to take it again. Renamed Augustus, \u201Cthe revered one,\u201D he became the first emperor and began the Pax Romana, two centuries of peace unmatched in the ancient world.",
    fact: "The Pax Romana lasted roughly 200 years.",
    image: pantheon,
    caption: "Imperial architecture",
    bg: "#160a17",
    accent: "#c98ad0",
  },
  {
    id: "trajan",
    year: 117,
    big: "117",
    label: "AD 117",
    era: "The Zenith",
    title: "The Edge of the World",
    text: "Under Trajan, Rome reached its greatest extent: five million square kilometres, from Scotland to Mesopotamia, from the Rhine to the Sahara. Roads, aqueducts and a single body of law bound tens of millions of people into one restless machine.",
    fact: "80,000 km of stone-paved roads linked the empire.",
    image: aqueduct,
    caption: "Aqueducts carried rivers over valleys",
    bg: "#181206",
    accent: "#e8c874",
  },
  {
    id: "constantine",
    year: 330,
    big: "330",
    label: "AD 330",
    era: "The Turning",
    title: "A New Rome in the East",
    text: "Constantine won an empire under the sign of the cross, legalised Christianity, and then did the unthinkable: he moved the capital. Constantinople, \u201CNew Rome,\u201D rose on the Bosphorus. The old city on the Tiber was slowly losing the empire it had made.",
    fact: "The Edict of Milan (AD 313) legalised Christianity.",
    art: "chirho",
    caption: "Chi-Rho \u2014 In hoc signo vinces",
    bg: "#0d0f1e",
    accent: "#8fa4ff",
  },
  {
    id: "fall",
    year: 476,
    big: "476",
    label: "AD 476",
    era: "The Fall",
    title: "The Quiet Ending",
    text: "No flames, no trumpets. The Germanic general Odoacer simply deposed the teenage emperor Romulus Augustulus, pensioned him off to a villa in Campania, and sent the imperial regalia to Constantinople. The West had fallen, and its last emperor carried the names of Rome's first king and first emperor.",
    fact: "Romulus + Augustus. The end wore the name of the beginning.",
    image: ruins,
    caption: "What remained",
    bg: "#0a0709",
    accent: "#ff8a4c",
  },
];

export interface Figure {
  name: string;
  role: string;
  years: string;
  quote: string;
  source: string;
  image: string;
  pos: string;
}

export const figures: Figure[] = [
  {
    name: "Romulus",
    role: "Founder · First King",
    years: "771 \u2013 717 BC (trad.)",
    quote: "Tradition says he marked the city's boundary with a plough and killed his own twin for crossing it.",
    source: "The founding legend",
    image: hills,
    pos: "50% 50%",
  },
  {
    name: "Cicero",
    role: "Orator · Statesman",
    years: "106 \u2013 43 BC",
    quote: "While there's life, there's hope.",
    source: "Dum anima est, spes est",
    image: forum,
    pos: "30% 50%",
  },
  {
    name: "Hannibal",
    role: "Carthage · The Enemy",
    years: "247 \u2013 183 BC",
    quote: "We will either find a way, or make one.",
    source: "Attributed",
    image: legion,
    pos: "70% 50%",
  },
  {
    name: "Julius Caesar",
    role: "General · Dictator",
    years: "100 \u2013 44 BC",
    quote: "I came. I saw. I conquered.",
    source: "Veni, vidi, vici",
    image: caesar,
    pos: "50% 30%",
  },
  {
    name: "Augustus",
    role: "First Emperor",
    years: "63 BC \u2013 AD 14",
    quote: "I found Rome a city of brick and left it a city of marble.",
    source: "As reported by Suetonius",
    image: pantheon,
    pos: "50% 40%",
  },
  {
    name: "Trajan",
    role: "Soldier-Emperor",
    years: "AD 53 \u2013 117",
    quote: "May you be luckier than Augustus and better than Trajan.",
    source: "The Senate's acclamation of new emperors",
    image: aqueduct,
    pos: "60% 50%",
  },
  {
    name: "Marcus Aurelius",
    role: "Philosopher-Emperor",
    years: "AD 121 \u2013 180",
    quote: "Waste no more time arguing about what a good man should be. Be one.",
    source: "Meditations, X.16",
    image: colosseum,
    pos: "30% 50%",
  },
  {
    name: "Constantine",
    role: "The Last Great Founder",
    years: "AD 272 \u2013 337",
    quote: "In this sign, you will conquer.",
    source: "In hoc signo vinces",
    image: ruins,
    pos: "50% 60%",
  },
];

export interface LegacyItem {
  num: string;
  title: string;
  latin: string;
  text: string;
  stat: string;
  statLabel: string;
  kind: "roads" | "law" | "concrete" | "language" | "calendar";
  bg: string;
  fg: string;
  accent: string;
}

export const legacy: LegacyItem[] = [
  {
    num: "I",
    title: "All Roads",
    latin: "Viae Romanae",
    text: "Rome built highways that were straight, drained and milestoned. Armies, mail, merchants and ideas moved along them faster than anywhere in Europe for a thousand years afterwards.",
    stat: "80,000 km",
    statLabel: "of stone-paved road",
    kind: "roads",
    bg: "#efe7d6",
    fg: "#0b0806",
    accent: "#b3202a",
  },
  {
    num: "II",
    title: "Twelve Tables",
    latin: "Lex Duodecim Tabularum",
    text: "In 450 BC Rome carved its laws on bronze tablets so every citizen, not just aristocrats, could read them. It was the seed of contracts, property rights and the idea that law should bind rulers too.",
    stat: "450 BC",
    statLabel: "the law goes public",
    kind: "law",
    bg: "#5c0f14",
    fg: "#efe7d6",
    accent: "#ecce7e",
  },
  {
    num: "III",
    title: "Roman Concrete",
    latin: "Opus Caementicium",
    text: "Volcanic ash, lime and rubble made a concrete that even cures underwater. The Pantheon's dome, poured around AD 126, is still the largest unreinforced concrete dome on Earth.",
    stat: "43 m",
    statLabel: "the Pantheon's dome, still standing",
    kind: "concrete",
    bg: "#c9a24b",
    fg: "#0b0806",
    accent: "#5c0f14",
  },
  {
    num: "IV",
    title: "The Latin Tongue",
    latin: "Lingua Latina",
    text: "Latin never died; it split. Spanish, French, Italian, Portuguese and Romanian are all Rome's language, worn smooth by centuries of use. You are probably reading Latin right now.",
    stat: "5",
    statLabel: "major languages born from one",
    kind: "language",
    bg: "#66023c",
    fg: "#efe7d6",
    accent: "#ecce7e",
  },
  {
    num: "V",
    title: "The Julian Calendar",
    latin: "Annus Iulianus",
    text: "In 46 BC Caesar rebuilt the Roman year: 365 days and a leap day every fourth year. Refined in 1582, it is still the calendar on your wall, and two of its months carry the names of Caesar and Augustus.",
    stat: "2",
    statLabel: "months named after emperors",
    kind: "calendar",
    bg: "#14100c",
    fg: "#efe7d6",
    accent: "#c9a24b",
  },
];

export const manifesto =
  "From a village of [[hills]] shepherds on seven hills, Rome grew into an empire that stretched across [[colosseum]] three continents. It was built by *soldiers*, ruled by *senators*, and shaken by *emperors* who were worshipped as gods and murdered like men. This is the story of how a city *conquered the world*, and how the world never quite let go.";

export const stats = [
  {
    value: 1200,
    suffix: "+",
    label: "Years of Rome",
    note: "From a cluster of huts on a hill in 753 BC to the fall of the West in AD 476.",
  },
  {
    value: 5,
    suffix: "M km\u00B2",
    label: "At its peak",
    note: "Under Trajan in AD 117, from Scotland to Mesopotamia, the Rhine to the Sahara.",
  },
  {
    value: 70,
    suffix: "M",
    label: "People, one law",
    note: "Perhaps one in every five humans alive at the time lived under Roman rule.",
  },
  {
    value: 80000,
    suffix: " km",
    label: "Paved roads",
    note: "Straight, drained, milestoned. The first continental network.",
  },
];

export const marqueeA = [
  "Senatus Populusque Romanus",
  "Veni Vidi Vici",
  "Alea Iacta Est",
  "Panem et Circenses",
  "Memento Mori",
];
export const marqueeB = [
  "Roma Aeterna",
  "Carpe Diem",
  "Per Aspera Ad Astra",
  "Ave Imperator",
  "Si Vis Pacem Para Bellum",
];
