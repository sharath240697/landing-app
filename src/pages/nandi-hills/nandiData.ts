import bend1Image from './images/bend-01.jpg';
import bend2Image from './images/bend-02.jpg';
import bend3Image from './images/bend-03.jpg';
import bend4Image from './images/bend-04.webp';
import bend5Image from './images/bend-05.jpg';
import bend6Image from './images/bend-06.jpg';
import bend7Image from './images/bend-07.jpg';
import bend8Image from './images/bend-08.jpg';
import bend9Image from './images/bend-09.jpg';
import bend10Image from './images/bend-10.jpg';

export interface HeroFact {
  value: string;
  label: string;
}

export interface NavItem {
  id: 'story' | 'quiz' | 'discuss' | 'join';
  label: string;
}

export interface HistoricalBend {
  id: number;
  eraLabel: string;
  title: string;
  description: string;
  question?: string;
  answer?: string;
  mythCorrection?: {
    myth: string;
    record: string;
  };
  isCurrent?: boolean;
  toneColor: string;
  floatingFacts: [string, string, string];
  imageSrc: string;
  imageAlt: string;
  imagePlaceholderLabel: string;
  imageFileLabel: string;
  imageObjectPosition?: string;
}

export type QuizSetNumber = 1 | 2 | 3 | 4;
export type QuizFilterKey = 'all' | QuizSetNumber;

export interface QuizQuestion {
  id: number;
  set: QuizSetNumber;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface DiscussionCardData {
  id: string;
  title: string;
  prompt: string;
  bulletPoints?: string[];
  paragraphs?: string[];
  takeaway: string;
}

export const HERO_FACTS: HeroFact[] = [
  { value: '1,478 m', label: 'above sea level' },
  { value: '5 rivers', label: 'begin on its slopes' },
  { value: '1,200+ years', label: 'of temple heritage at its foot' },
  { value: '20 min', label: 'from the hill to our farm' },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'story', label: 'The story' },
  { id: 'quiz', label: 'Heritage quiz' },
  { id: 'discuss', label: 'Discussion' },
  { id: 'join', label: 'Join us' },
];

export const HISTORICAL_BENDS: HistoricalBend[] = [
  {
    id: 1,
    eraLabel: 'Deep time',
    title: 'A granite dome where rivers are born',
    description:
      'Long before any temple or name, the hill rose about 1,478 metres above the sea. Rain that falls on its different slopes drains to different river basins, which makes it a watershed: a natural divide that feeds water systems across Karnataka and neighbouring states.',
    question: 'Which rivers begin on these slopes?',
    answer:
      'The Arkavathi, Palar, Pennar (Uttara Pinakini), Ponnaiyar (Dakshina Pinakini) and Chitravathi. Our ancestors honoured them as mothers who feed the land.',
    toneColor: '#4f86a0',
    floatingFacts: [
      '1,478 m above sea level',
      'Rain here feeds five river basins',
      'Arkavathi, Palar, Pennar, Ponnaiyar, Chitravathi',
    ],
    imageSrc: bend1Image,
    imageAlt: 'Sunlit granite cliff and hilltop ridge of Nandi Hills rising under dawn clouds',
    imagePlaceholderLabel: 'Sunrise above the sea of clouds on Nandi Hills',
    imageFileLabel: 'img/bend-1.jpg',
    imageObjectPosition: 'center 52%',
  },
  {
    id: 2,
    eraLabel: '4th–10th century',
    title: 'The Western Gangas',
    description:
      'An important early medieval dynasty of southern Karnataka, the Western Gangas helped shape the cultural and religious landscape of the Nandi village region, before the great temple expansions.',
    question: 'Why were hilltops so often made sacred?',
    answer:
      'They symbolised spiritual elevation and nearness to the heavens. Declaring them sacred also protected their forests, water sources and wildlife from exploitation.',
    toneColor: '#c58a4a',
    floatingFacts: [
      'Rulers of Gangavadi, southern Karnataka',
      'Their capital was Talakad',
      'Patrons of temples across the region',
    ],
    imageSrc: bend2Image,
    imageAlt: 'Panchalingeshwara temple reflecting Western Ganga architectural heritage in southern Karnataka',
    imagePlaceholderLabel: 'The hill seen from Nandi village',
    imageFileLabel: 'img/bend-2.jpg',
    imageObjectPosition: 'center center',
  },
  {
    id: 3,
    eraLabel: 'c. 800 CE',
    title: 'The Banas begin Bhoga Nandeeshwara',
    description:
      'At the foot of the hill, the Bhoga Nandeeshwara temple was begun, associated with the Bana lineage and Queen Ratnavali. Its inscriptions record land grants, patronage and village life.',
    question: 'What do temple inscriptions tell us?',
    answer:
      'They are primary sources: land grants, patronage, administration, religious practice and historical events, carved in stone.',
    toneColor: '#b5651d',
    floatingFacts: [
      'Begun around 800 CE',
      'Linked to Queen Ratnavali',
      'History carved in stone inscriptions',
    ],
    imageSrc: bend3Image,
    imageAlt: 'Main stone shikhara and shrine of Bhoga Nandeeshwara temple at the foothills of Nandi Hills',
    imagePlaceholderLabel: 'Bhoga Nandeeshwara temple, main shrine',
    imageFileLabel: 'img/bend-3.jpg',
    imageObjectPosition: 'center center',
  },
  {
    id: 4,
    eraLabel: '11th century',
    title: 'The Cholas: the Hill of Happiness',
    description:
      'In the Chola period the hill was known as Anandagiri, "the Hill of Happiness", and came to be called Nandi-giri, the hill of Nandi. The Yoga Nandeeshwara temple on the hilltop shows Chola-style features.',
    question: 'Bhoga at the foot, Yoga at the top. What do they mean together?',
    answer:
      'The balance between worldly experience and family life (Bhoga) and self-discipline and inner growth (Yoga): a holistic approach to life.',
    toneColor: '#d9822b',
    floatingFacts: [
      'Anandagiri: the Hill of Happiness',
      'Nandi-giri: the hill of Nandi',
      'Yoga Nandeeshwara crowns the summit',
    ],
    imageSrc: bend4Image,
    imageAlt: 'Stone Nandi statue in the sunlit temple courtyard reflecting Chola-era heritage of Nandi Hills',
    imagePlaceholderLabel: 'Yoga Nandeeshwara temple on the hilltop',
    imageFileLabel: 'img/bend-4.jpg',
    imageObjectPosition: 'center center',
  },
  {
    id: 5,
    eraLabel: 'Hoysala and Vijayanagara',
    title: 'A temple built by many hands',
    description:
      'The Hoysalas and later the Vijayanagara rulers continued to add to the temple complex. Each generation built on what came before instead of starting over.',
    question: 'Was Bhoga Nandeeshwara built by one king?',
    answer:
      'No. It is a layered monument shaped by the Banas, Cholas, Hoysalas, Vijayanagara rulers and Palegars: a civilisational effort, not an individual identity.',
    toneColor: '#c06c2b',
    floatingFacts: [
      'Each dynasty added, none erased',
      'The kalyani: a temple tank for all',
      'Pillars carved by hand',
    ],
    imageSrc: bend5Image,
    imageAlt: 'Intricately hand-carved stone pillars inside the Bhoga Nandeeshwara temple mandapa',
    imagePlaceholderLabel: 'Carved pillars or the kalyani at Bhoga Nandeeshwara',
    imageFileLabel: 'img/bend-5.jpg',
    imageObjectPosition: 'center 42%',
  },
  {
    id: 6,
    eraLabel: 'Palegars',
    title: 'Nandidurga, the fort of Nandi',
    description:
      'Local chieftains built the first fortifications on the summit, and the hill became Nandidurga. "Durga" means fort.',
    question: 'What is the name of the spring-fed reservoir on the plateau?',
    answer: 'Amrit Sarovar, "the lake of nectar".',
    toneColor: '#8d6e52',
    floatingFacts: [
      'Durga means fort',
      'Nandidurga: the fort of Nandi',
      'First built by local chieftains',
    ],
    imageSrc: bend6Image,
    imageAlt: 'Arched stone gateway of the Nandi Hill fort (Nandidurga) built on the summit',
    imagePlaceholderLabel: 'Fort walls or gateway on the hill',
    imageFileLabel: 'img/bend-6.jpg',
    imageObjectPosition: 'center 78%',
  },
  {
    id: 7,
    eraLabel: '18th century',
    title: 'Hyder Ali and Tipu Sultan',
    description:
      'Hyder Ali and Tipu Sultan expanded the existing fort into twin forts and used the cool hilltop as a strategic stronghold and summer retreat.',
    mythCorrection: {
      myth: 'Tipu Sultan built and developed Nandi Hills.',
      record:
        'The temples were already about a thousand years old. Tipu expanded a fort that local chieftains had built.',
    },
    toneColor: '#a12a2a',
    floatingFacts: [
      'The fort grew into twin forts',
      'A cool summer retreat',
      'The temples were already ancient',
    ],
    imageSrc: bend7Image,
    imageAlt: "Tipu Sultan's Summer Palace (Tashk-e-Jannat) atop Nandi Hills",
    imagePlaceholderLabel: "Tipu's Summer Palace",
    imageFileLabel: 'img/bend-7.jpg',
    imageObjectPosition: 'center center',
  },
  {
    id: 8,
    eraLabel: '1791 onward',
    title: 'Nundydroog and the hill station',
    description:
      'The British called it Nundydroog. Lord Cornwallis’s army stormed the fort on 19 October 1791, during the Third Anglo-Mysore War. Later the British built bungalows and gardens and made it a summer hill station.',
    question: 'Why do we remember the forts more than the temples?',
    answer:
      'Battles make dramatic stories, and colonial records and tourism kept them visible. The civilisational story is quieter, spread across many generations.',
    toneColor: '#5d6b62',
    floatingFacts: [
      'The British called it Nundydroog',
      'Stormed on 19 October 1791',
      'Bungalows and gardens followed',
    ],
    imageSrc: bend8Image,
    imageAlt: "Sheer granite cliff at Tipu's Drop viewpoint overlooking the valley below Nandi Hills",
    imagePlaceholderLabel: "Tipu's Drop or the old hill-station gardens",
    imageFileLabel: 'img/bend-8.jpg',
    imageObjectPosition: 'center center',
  },
  {
    id: 9,
    eraLabel: 'Modern India',
    title: 'Inheritors of the hill',
    description:
      'Sir M. Visvesvaraya, the great engineer behind the Krishna Raja Sagara dam, was born in nearby Muddenahalli. Mahatma Gandhi came to the hill to rest and recover.',
    question: 'Which day in India honours Visvesvaraya?',
    answer: 'Engineers’ Day, on his birthday, 15 September.',
    toneColor: '#e0a34a',
    floatingFacts: [
      'Sir MV, born in Muddenahalli',
      "Engineers' Day: 15 September",
      'KRS dam on the Kaveri',
    ],
    imageSrc: bend9Image,
    imageAlt: 'Bharat Ratna Sir M. Visvesvaraya memorial pavilion at Muddenahalli near Nandi Hills',
    imagePlaceholderLabel: 'Visvesvaraya memorial at Muddenahalli or the KRS dam',
    imageFileLabel: 'img/bend-9.jpg',
    imageObjectPosition: 'center center',
  },
  {
    id: 10,
    eraLabel: 'Now',
    title: 'Our chapter begins',
    description:
      'SwaDharma Spandana families gather on the hill to remember this heritage, and our farm, 20 minutes away, carries it into the soil. The next layer of the story is ours to write.',
    isCurrent: true,
    toneColor: '#274e13',
    floatingFacts: [
      'Our farm: 20 minutes away',
      'Families, yoga and heritage',
      'The next chapter is ours',
    ],
    imageSrc: bend10Image,
    imageAlt: 'People gathered along the summit viewpoint watching sunrise over the clouds at Nandi Hills',
    imagePlaceholderLabel: 'Our group at Nandi Hills',
    imageFileLabel: 'img/bend-10.jpg',
    imageObjectPosition: 'center center',
  },
];

export const QUIZ_CATEGORIES: Array<{ id: QuizSetNumber; name: string }> = [
  { id: 1, name: 'Locality' },
  { id: 2, name: 'Geology' },
  { id: 3, name: 'The Civilisations of Nandi Hills' },
  { id: 4, name: 'The Science & Culture' },
];

export const QUIZ_CATEGORY_MAP: Record<QuizSetNumber, string> = {
  1: 'Locality',
  2: 'Geology',
  3: 'The Civilisations of Nandi Hills',
  4: 'The Science & Culture',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Set 1: Locality (5)
  {
    id: 1,
    set: 1,
    question: 'Nandi Hills is located in which district of Karnataka?',
    options: ['Kolar', 'Tumakuru', 'Chikkaballapur', 'Bengaluru Rural'],
    correctIndex: 2,
  },
  {
    id: 2,
    set: 1,
    question: 'What is another historical name for Nandi Hills?',
    options: ['Makalidurga', 'Nandidurga', 'Chitradurga', 'Shivagiri'],
    correctIndex: 1,
  },
  {
    id: 3,
    set: 1,
    question: 'Nandi, after whom the hills are popularly named, is the sacred vehicle of which Hindu deity?',
    options: ['Lord Indra', 'Lord Brahma', 'Lord Vishnu', 'Lord Shiva'],
    correctIndex: 3,
  },
  {
    id: 4,
    set: 1,
    question: 'What is the name of the historic water reservoir located on the Nandi Hills plateau?',
    options: ['Amrit Sarovar', 'Pushkarini', 'Honnamana Kere', 'Kalyani Sagara'],
    correctIndex: 0,
  },
  {
    id: 5,
    set: 1,
    question: 'Which ancient temple complex, famous for its intricate stone carvings, is located at the foothills of Nandi Hills?',
    options: [
      'Hoysaleswara Temple, Halebidu',
      'Bhoga Nandeeshwara Temple',
      'Virupaksha Temple, Hampi',
      'Chennakeshava Temple, Belur',
    ],
    correctIndex: 1,
  },

  // Set 2: Geology (7)
  {
    id: 6,
    set: 2,
    question: 'Approximately how high is Nandi Hills above sea level?',
    options: ['1,478 metres', '900 metres', '2,500 metres', '500 metres'],
    correctIndex: 0,
  },
  {
    id: 7,
    set: 2,
    question: 'Which of these is a major ecological significance of Nandi Hills?',
    options: [
      'It has no native wildlife',
      'It is a major marine coral reef',
      'It supports distinctive hill biodiversity and birdlife',
      'It is a desert ecosystem',
    ],
    correctIndex: 2,
  },
  {
    id: 8,
    set: 2,
    question: 'Nandi Hills is significant as a watershed region. Which explanation best describes what a watershed does?',
    options: [
      'It separates drainage areas and directs water into different river systems',
      'It collects all rainfall into a single underground lake',
      'It creates rivers through volcanic eruptions',
      'It prevents rainwater from flowing downhill',
    ],
    correctIndex: 0,
    explanation:
      'A watershed acts as a natural drainage divide. Depending on which side of a ridge rain falls, water flows into different streams and river systems. This makes elevated landscapes like Nandi Hills important for understanding regional water distribution, ecology and the geography of South India.',
  },
  {
    id: 9,
    set: 2,
    question: 'Which of the following river systems is associated with the Nandi Hills region?',
    options: [
      'Godavari, Krishna, Tapi and Narmada',
      'Mahanadi, Brahmaputra, Teesta and Subarnarekha',
      'Arkavathi, Palar, Pennar and Ponnaiyar',
      'Cauvery, Periyar, Vaigai and Bharathapuzha',
    ],
    correctIndex: 2,
  },
  {
    id: 10,
    set: 2,
    question:
      'True or false: the cool, moist conditions and cloud formation around Nandi Hills can contribute to specialised high-elevation habitats that support distinctive biodiversity.',
    options: ['True', 'False'],
    correctIndex: 0,
  },
  {
    id: 11,
    set: 2,
    question: 'The Yellow-throated Bulbul is particularly significant in discussions of Nandi Hills biodiversity. Why?',
    options: [
      'It is associated with the endemic birdlife of the hill region',
      'It is a domesticated bird used in agriculture',
      'It is an introduced bird from Europe',
      'It is a migratory seabird',
    ],
    correctIndex: 0,
  },
  {
    id: 12,
    set: 2,
    question:
      'If tourism increases dramatically at Nandi Hills, which approach best balances heritage protection, biodiversity and local economic development?',
    options: [
      'Maximise visitor numbers without restricting access',
      'Adopt visitor management, ecological monitoring, heritage conservation and community participation',
      'Restrict all local economic activity permanently',
      'Replace natural vegetation with commercial landscaping',
    ],
    correctIndex: 1,
  },

  // Set 3: The Civilisations of Nandi Hills (5 in HTML source)
  {
    id: 13,
    set: 3,
    question:
      'Which South Indian dynasty is particularly associated with the development of the Nandi village region before the major medieval temple expansions (4th to 10th century CE)?',
    options: ['Western Gangas', 'Mughals', 'Delhi Sultanate', 'Bahmani Sultanate'],
    correctIndex: 0,
    explanation:
      "The Western Gangas were an important early medieval dynasty in southern Karnataka and contributed to the region's cultural and religious landscape.",
  },
  {
    id: 14,
    set: 3,
    question:
      'Which early South Indian ruling lineage is particularly associated with the original construction of the Bhoga Nandeeshwara Temple around the 9th century?',
    options: ['Rashtrakutas', 'Banas', 'Pallavas', 'Kadambas'],
    correctIndex: 1,
    explanation:
      "The temple's early construction is associated with the Bana lineage and Queen Ratnavali, around 800 CE. Historical records also refer to the Gangas of the region.",
  },
  {
    id: 15,
    set: 3,
    question:
      'Which sequence best represents the major dynastic contributions to the Bhoga Nandeeshwara Temple complex over different historical periods?',
    options: [
      'Banas, Cholas, Hoysalas, Vijayanagara rulers and Palegars',
      'Mauryas, Mughals, Marathas and British',
      'Satavahanas, Portuguese, French and British',
      'Pallavas, Delhi Sultanate, Mughals and Wodeyars',
    ],
    correctIndex: 0,
    explanation:
      'The temple is a layered historical monument, not the creation of one king or dynasty. A civilisational effort, not an individual identity.',
  },
  {
    id: 16,
    set: 3,
    question: 'The Yoganandishwara Temple on Nandi Hills is associated with which architectural tradition?',
    options: ['Indo-Saracenic', 'Chola', 'Mughal', 'Gothic'],
    correctIndex: 1,
    explanation:
      'The temple exhibits Chola-style architectural features, while its history and associated elements reflect later patronage too.',
  },
  {
    id: 17,
    set: 3,
    question: 'Why were hilltops and elevated landscapes frequently associated with temples and sacred spaces in Indian civilisation?',
    options: [
      'They were exclusively used for military surveillance.',
      'They symbolised spiritual elevation, sacredness and proximity to the heavens.',
      'They were always free from human settlements.',
      'They were selected only for agricultural purposes.',
    ],
    correctIndex: 1,
    explanation:
      'Mountains and elevated landscapes have long held sacred significance in Indian religious traditions because of their ecological and civilisational significance. By declaring such landscapes sacred, traditional societies encouraged people to protect forests, biodiversity, water sources and wildlife from exploitation. These spaces helped regulate human interference, reduce greed and promote a sense of collective responsibility towards nature. The peaceful natural environment also supported individual evolution. Thus, sacred landscapes served as a means of ecological conservation, sustainable living and human development.',
  },

  // Set 4: The Science & Culture (5 in HTML source)
  {
    id: 18,
    set: 4,
    question: 'What is the historical importance of inscriptions found on temple walls and stone structures?',
    options: [
      'They were only decorative carvings.',
      'They provide evidence of land grants, patronage, administration, religious practices and historical events.',
      'They were exclusively used as astronomical calendars.',
      'They were primarily military maps.',
    ],
    correctIndex: 1,
    explanation:
      'Inscriptions are primary historical sources that help reconstruct the social, economic, political and religious history of a region.',
  },
  {
    id: 19,
    set: 4,
    question: 'In traditional Indian temple architecture, what is the significance of the Dhwajasthambha (temple flagstaff)?',
    options: [
      "It marks the temple's agricultural boundaries.",
      'It symbolises the connection between the earth and sky.',
      "It represents the king's military authority.",
      'It serves as a water-measuring instrument.',
    ],
    correctIndex: 1,
    explanation:
      'The Dhwajasthambha symbolises the connection between the earth and the sky. Just as air connects the earth and sky but remains invisible, many natural forces connect everything around us even though they cannot be seen. The flagstaff represents this invisible interconnectedness in nature.',
  },
  {
    id: 20,
    set: 4,
    question: 'What does the term Garbhagriha mean in Indian temple architecture?',
    options: [
      'The outer entrance gateway',
      "The temple's ceremonial hall",
      'The innermost sanctum housing the principal deity, symbolising one’s inner nature',
      "The temple's water tank",
    ],
    correctIndex: 2,
    explanation:
      "Garbhagriha literally means the 'womb chamber'. It is the innermost part of the temple where the main deity is placed. It symbolises an individual's inner self, encouraging introspection, focus and self-awareness. Just as the sanctum is free from external distractions, it reminds us to look beyond social media, constant distractions and the endless pursuit of material things to focus on our inner growth.",
  },
  {
    id: 21,
    set: 4,
    question: "In Indian philosophical traditions, what does the sacred bull Nandi represent beyond being Shiva's vehicle?",
    options: [
      'Patience, focus and attention',
      'Commercial prosperity',
      'Political sovereignty',
      'Agricultural expansion',
    ],
    correctIndex: 0,
    explanation:
      'His constant gaze towards Shiva symbolises unwavering attention and dedication. It reminds individuals of the importance of staying focused, avoiding distractions and remaining committed to their goals rather than constantly seeking external validation.',
  },
  {
    id: 22,
    set: 4,
    question:
      'What does the presence of Bhoga Nandeeshwara at the foothills and Yoga Nandeeshwara on Nandi Hills symbolically represent?',
    options: [
      'The balance between worldly experiences (Bhoga) and self-development (Yoga).',
      'The importance of wealth over personal growth.',
      'The separation of nature from human life.',
      'The influence of foreign religious traditions.',
    ],
    correctIndex: 0,
    explanation:
      'The two temples reflect the civilisational wisdom of balancing material well-being and worldly experiences with discipline, mental well-being, clarity and the evolution of human consciousness. They represent a holistic approach to life, where personal growth involves both fulfilling worldly responsibilities and developing inner awareness.',
  },
];

export const DISCUSSION_CARDS: DiscussionCardData[] = [
  {
    id: 'bonus-round',
    title: 'Bonus round',
    prompt:
      "Why is Nandi Hills popularly remembered through Tipu Sultan, Tipu's Drop and British summer retreats, while the contributions of earlier dynasties receive comparatively less attention?",
    bulletPoints: [
      'Military conflicts create dramatic and easily narrated historical events.',
      'Tipu Sultan and British colonial records, buildings and tourism narratives have kept these associations visible.',
      'Temple architecture, inscriptions, religious traditions and dynastic patronage are often less prominently represented in popular tourism.',
      'The civilisational history is spread across generations and dynasties rather than associated with one famous ruler.',
    ],
    takeaway:
      'Nandi Hills did not begin with Tipu Sultan. Its history is much older, and the military narrative is only one layer of its identity.',
  },
  {
    id: 'grand-finale',
    title: 'Grand finale: open discussion',
    prompt: 'Who really gave Nandi Hills its identity?',
    paragraphs: [
      'Was it the dynasties that built its temples, the rulers who fortified its heights, the colonial powers who transformed it into a hill station, or the communities who preserved its traditions?',
      'There is no single correct answer. Make your case using historical, cultural and geographical evidence.',
    ],
    takeaway:
      'A place is defined not only by the kings who conquered it, but by the generations who built its temples, shaped its culture, gave meaning to its symbols and sustained its landscape.',
  },
];
