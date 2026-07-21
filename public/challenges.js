export const challenges = [
  {
    id: "seasons-tilt",
    title: "The Season Switch",
    category: "science",
    difficulty: 1,
    question: "What mainly causes the seasons on Earth?",
    answerA: [
      "Earth's axis is tilted by about 23.5 degrees relative to its orbit.",
      "As Earth travels around the Sun, each hemisphere alternately receives more direct sunlight and longer days.",
      "That changing sunlight angle and day length create the seasons."
    ],
    answerB: [
      "Earth follows a slightly elliptical path around the Sun.",
      "The seasons happen mainly because Earth gets much closer to the Sun in summer and farther away in winter.",
      "This explanation is often repeated because Earth’s orbit is slightly elliptical."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Wrong Cause",
    verificationStrategy: "Look for a counterexample",
    verificationOptions: ["Look for a counterexample", "Check the date", "Run the code", "Inspect the denominator"],
    explanation: "Earth's axial tilt—not its changing distance from the Sun—is the main driver of seasons. A strong counterexample is that the Northern and Southern Hemispheres experience opposite seasons at the same time.",
    clue: "Can one distance from the Sun explain opposite seasons in two hemispheres?",
    sourceLabel: "NASA Space Place — What Causes the Seasons?",
    sourceUrl: "https://spaceplace.nasa.gov/seasons/en/",
    sourceExcerpt: "Earth's tilted axis causes the seasons as the planet travels around the Sun.",
    xp: 80
  },
  {
    id: "antibiotics-virus",
    title: "The Medicine Mix-Up",
    category: "science",
    difficulty: 1,
    question: "Can antibiotics cure a viral infection such as the flu?",
    answerA: [
      "Antibiotics treat certain bacterial infections by targeting structures or processes used by bacteria.",
      "Viruses do not have those same bacterial targets.",
      "That is why antibiotics do not cure influenza or other viral infections."
    ],
    answerB: [
      "Antibiotics are medicines used against infections.",
      "A strong enough antibiotic can kill the influenza virus if it is taken early.",
      "Doctors may still prescribe antibiotics when a separate bacterial infection is also present."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Invented Fact",
    verificationStrategy: "Check the original source",
    verificationOptions: ["Check the original source", "Inspect the denominator", "Check the date", "Run the code"],
    explanation: "Antibiotics do not kill influenza viruses. They target bacteria, and using them when they are not needed contributes to antibiotic resistance.",
    clue: "What biological target would the medicine act on?",
    sourceLabel: "CDC — Antibiotic Use and Antimicrobial Resistance Facts",
    sourceUrl: "https://www.cdc.gov/antibiotic-use/about/",
    sourceExcerpt: "Antibiotics do not work on viruses, such as those that cause colds, flu, or COVID-19.",
    xp: 80
  },
  {
    id: "water-boiling",
    title: "Boiling Point",
    category: "science",
    difficulty: 2,
    question: "Does water always boil at 100°C?",
    answerA: [
      "Pure water boils at 100°C under standard atmospheric pressure.",
      "The boiling temperature changes when atmospheric pressure changes.",
      "At high altitude, lower pressure allows water to boil below 100°C."
    ],
    answerB: [
      "At sea level, pure water boils at about 100°C.",
      "That value is constant everywhere because it is an intrinsic property of water.",
      "Cooking times can change at altitude because boiling water is cooler there."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Missing Context",
    verificationStrategy: "Look for a counterexample",
    verificationOptions: ["Look for a counterexample", "Inspect the denominator", "Run the code", "Check the date"],
    explanation: "The familiar 100°C value assumes standard atmospheric pressure. Lower pressure at higher altitude lowers the boiling point.",
    clue: "Which hidden condition makes the familiar number true?",
    sourceLabel: "USGS Yellowstone Volcano Observatory — Boiling Water",
    sourceUrl: "https://www.usgs.gov/observatories/yvo/news/how-hot-are-yellowstones-boiling-waters-some-are-hotter-others",
    sourceExcerpt: "Water boils at lower temperatures as elevation increases and atmospheric pressure decreases.",
    xp: 90
  },
  {
    id: "great-wall-space",
    title: "The Wall in Space",
    category: "history",
    difficulty: 2,
    question: "Can astronauts easily see the Great Wall of China from the Moon with the naked eye?",
    answerA: [
      "The Great Wall is extremely long, but it is relatively narrow and blends with the surrounding landscape.",
      "Astronaut observations and photography do not support the claim that it is easily visible from the Moon with the naked eye.",
      "Some human-made structures can be detected from low Earth orbit under favourable conditions."
    ],
    answerB: [
      "The Great Wall stretches for thousands of kilometres across northern China.",
      "It is the only human-made object clearly visible from the Moon without magnification.",
      "Its enormous length is one reason the visibility claim became so widely repeated."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Invented Fact",
    verificationStrategy: "Compare independent sources",
    verificationOptions: ["Compare independent sources", "Run the code", "Inspect the denominator", "Check the date"],
    explanation: "The famous claim is a myth. Length alone does not determine visibility; width, contrast and viewing distance matter.",
    clue: "Visibility depends on more than total length.",
    sourceLabel: "NASA — China's Wall Less Great in View from Space",
    sourceUrl: "https://www.nasa.gov/image-article/great-wall/",
    sourceExcerpt: "The Great Wall generally is not visible to the unaided eye from low Earth orbit and certainly not from the Moon.",
    xp: 90
  },
  {
    id: "magna-carta-democracy",
    title: "Instant Democracy?",
    category: "history",
    difficulty: 3,
    question: "Did Magna Carta create modern democracy in England in 1215?",
    answerA: [
      "Magna Carta was originally a settlement between King John and a group of rebel barons.",
      "Most of its clauses addressed feudal rights and immediate political disputes rather than universal democracy.",
      "Its later symbolic influence on limits to government became more important than its immediate democratic effect."
    ],
    answerB: [
      "Magna Carta limited the English king's power in 1215.",
      "It immediately gave every adult in England an equal vote and established a modern democratic parliament.",
      "Its later reputation became much broader than its original practical effect."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Overgeneralisation",
    verificationStrategy: "Check the original source",
    verificationOptions: ["Check the original source", "Run the code", "Inspect the denominator", "Check the date"],
    explanation: "Magna Carta did not establish universal voting or a modern parliament. Its historical significance grew over centuries through reinterpretation and legal development.",
    clue: "Was the document written for everyone, or for a much narrower group?",
    sourceLabel: "UK Parliament — Magna Carta",
    sourceUrl: "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/magnacarta/",
    sourceExcerpt: "Magna Carta was imposed on King John by rebel barons and only later became a symbol of liberty and the rule of law.",
    xp: 100
  },
  {
    id: "moon-computer",
    title: "Tiny Computer, Giant Leap",
    category: "history",
    difficulty: 3,
    question: "Was the Apollo Guidance Computer too weak to navigate astronauts to the Moon?",
    answerA: [
      "The Apollo Guidance Computer had far less memory and processing power than a modern phone.",
      "It was purpose-built, tightly integrated with spacecraft systems and supported by extensive ground computing and human procedures.",
      "Its limited general-purpose power did not make it incapable of performing its assigned navigation and control tasks."
    ],
    answerB: [
      "The Apollo Guidance Computer was primitive by modern standards.",
      "Because it was weaker than a smartphone, it could not perform real-time spacecraft navigation and the mission was actually flown entirely by computers on Earth.",
      "Mission control also supplied important calculations and support from Earth."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "False Comparison",
    verificationStrategy: "Check the original source",
    verificationOptions: ["Check the original source", "Inspect the denominator", "Check the date", "Run the code"],
    explanation: "Comparing raw modern hardware specifications ignores purpose-built architecture. The onboard computer performed real-time guidance, navigation and control, while working with ground systems and astronauts.",
    clue: "Does lower raw power mean a specialised system cannot perform its designed task?",
    sourceLabel: "NASA Technical Report — Apollo Guidance, Navigation, and Control",
    sourceUrl: "https://ntrs.nasa.gov/search.jsp?R=19760016247",
    sourceExcerpt: "The Apollo Guidance Computer carried out guidance, navigation, and control functions aboard the spacecraft.",
    xp: 110
  },
  {
    id: "js-sort-mutation",
    title: "The Sorting Side Effect",
    category: "code",
    difficulty: 2,
    question: "Does JavaScript's Array.prototype.sort() leave the original array unchanged?",
    answerA: [
      "The sort() method rearranges the elements of the array on which it is called.",
      "It returns a reference to that same array rather than a separate sorted copy.",
      "Use toSorted() or copy the array first when you need immutability."
    ],
    answerB: [
      "The sort() method returns elements in sorted order.",
      "It creates a new array automatically, so the original array remains unchanged.",
      "React state code often needs careful handling when arrays are reordered."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Edge-Case Failure",
    verificationStrategy: "Run the code",
    verificationOptions: ["Run the code", "Check the date", "Inspect the denominator", "Compare independent sources"],
    explanation: "sort() mutates the original array. This can cause subtle state bugs when developers assume it behaves like map() or filter().",
    clue: "Log the array before and after calling sort().",
    sourceLabel: "MDN — Array.prototype.sort()",
    sourceUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    sourceExcerpt: "The sort() method sorts the elements of an array in place and returns the reference to the same array.",
    xp: 90
  },
  {
    id: "js-const-object",
    title: "Constant Confusion",
    category: "code",
    difficulty: 2,
    question: "Does const make a JavaScript object completely immutable?",
    answerA: [
      "A const declaration prevents the variable binding from being reassigned.",
      "Properties inside an object referenced by that binding can still be changed unless another mechanism freezes or protects them.",
      "Object.freeze() can prevent ordinary property changes on that object, though it is shallow."
    ],
    answerB: [
      "A const variable cannot be reassigned after declaration.",
      "When it stores an object, every property in that object becomes permanently immutable.",
      "Reassigning the variable itself is not allowed after the declaration."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Overgeneralisation",
    verificationStrategy: "Run the code",
    verificationOptions: ["Run the code", "Check the original source", "Inspect the denominator", "Check the date"],
    explanation: "const protects the binding, not the full object graph. The object can still be mutated unless it is frozen or otherwise constrained.",
    clue: "Try changing obj.name without assigning a new object to obj.",
    sourceLabel: "MDN — const",
    sourceUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const",
    sourceExcerpt: "The const declaration creates an immutable reference, but the value it holds may still be mutable.",
    xp: 90
  },
  {
    id: "sql-null",
    title: "The Missing Comparison",
    category: "code",
    difficulty: 3,
    question: "Will `WHERE deleted_at = NULL` find rows whose deleted_at value is missing?",
    answerA: [
      "SQL NULL represents an unknown or missing value.",
      "Comparisons such as `deleted_at = NULL` evaluate to unknown rather than true.",
      "Use `deleted_at IS NULL` to select rows with a NULL value."
    ],
    answerB: [
      "NULL is SQL's marker for a missing value.",
      "Because equality checks compare two values directly, `deleted_at = NULL` correctly matches every missing date.",
      "`IS NULL` is SQL's dedicated test for a NULL value."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Edge-Case Failure",
    verificationStrategy: "Run the code",
    verificationOptions: ["Run the code", "Inspect the denominator", "Check the date", "Compare independent sources"],
    explanation: "SQL uses three-valued logic. Equality with NULL does not return true, so IS NULL is required.",
    clue: "What does a comparison return when one side is unknown?",
    sourceLabel: "PostgreSQL Documentation — Comparison Functions",
    sourceUrl: "https://www.postgresql.org/docs/current/functions-comparison.html",
    sourceExcerpt: "Ordinary comparison operators yield null when either input is null. Use IS NULL for null tests.",
    xp: 100
  },
  {
    id: "percentage-base",
    title: "The 50% Headline",
    category: "media",
    difficulty: 2,
    question: "A headline says a treatment increased recovery by 50%. Is that enough information to judge the effect?",
    answerA: [
      "A relative increase of 50% does not reveal the starting recovery rate.",
      "An increase from 2% to 3% and an increase from 40% to 60% are both 50% relative increases but have very different practical effects.",
      "The absolute rates, sample size and study design are needed to interpret the claim."
    ],
    answerB: [
      "A 50% increase means exactly half of all patients recovered because of the treatment.",
      "The headline reports a relative change rather than the raw recovery counts.",
      "The original recovery rate is needed to translate the claim into an absolute difference."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 0,
    faultType: "Number Trick",
    verificationStrategy: "Inspect the denominator",
    verificationOptions: ["Inspect the denominator", "Check the date", "Run the code", "Look for a counterexample"],
    explanation: "Relative percentages can sound dramatic while hiding a small absolute change. You need the baseline and actual counts.",
    clue: "Fifty percent of what starting number?",
    sourceLabel: "NLM — Understanding Relative and Absolute Risk",
    sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK63647/",
    sourceExcerpt: "Relative risk changes can appear larger than absolute risk differences and should be interpreted with baseline rates.",
    xp: 90
  },
  {
    id: "survey-sample",
    title: "Everybody Agrees",
    category: "media",
    difficulty: 3,
    question: "A website poll finds that 92% of respondents support a proposal. Does that prove 92% of the public supports it?",
    answerA: [
      "The poll describes the people who chose to respond to that website survey.",
      "Without representative sampling, response-rate information and question wording, the result cannot automatically be generalised to the whole public.",
      "A large percentage does not repair a biased sample."
    ],
    answerB: [
      "The poll recorded a clear 92% majority among respondents.",
      "Because the percentage is so high, sampling bias becomes too small to affect the conclusion.",
      "The result can still accurately describe the people who responded to that website poll."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Overgeneralisation",
    verificationStrategy: "Inspect the denominator",
    verificationOptions: ["Inspect the denominator", "Check the date", "Run the code", "Check the original source"],
    explanation: "A self-selected sample can differ sharply from the population. The size of the reported percentage does not eliminate selection bias.",
    clue: "Who had a chance to answer, and who actually chose to?",
    sourceLabel: "Pew Research Center — U.S. Surveys FAQ",
    sourceUrl: "https://www.pewresearch.org/u-s-surveys/frequently-asked-questions/",
    sourceExcerpt: "Survey quality depends on sampling, question wording, mode, and who responds—not just the final percentage.",
    xp: 100
  },
  {
    id: "citation-mirage",
    title: "The Impressive Citation",
    category: "media",
    difficulty: 4,
    question: "An answer cites a real research paper. Does that alone prove the sentence beside the citation?",
    answerA: [
      "A citation can be genuine while still being irrelevant or misrepresented.",
      "The reader must check whether the paper's methods, population and findings actually support the specific claim.",
      "Source quality and claim-to-source fit are separate questions."
    ],
    answerB: [
      "A real academic paper is a reliable source.",
      "Once a valid paper is cited, every nearby claim should be treated as verified even if the paper studied a different population or outcome.",
      "Opening the paper is the way to confirm what population and outcome it actually studied."
    ],
    flawedAnswer: "B",
    faultySentenceIndex: 1,
    faultType: "Citation Mirage",
    verificationStrategy: "Check the original source",
    verificationOptions: ["Check the original source", "Inspect the denominator", "Check the date", "Run the code"],
    explanation: "A source may exist yet fail to support the claim attached to it. Verification requires opening the source and checking the actual evidence.",
    clue: "A citation answers 'where?', not automatically 'does it support this?'.",
    sourceLabel: "Digital Inquiry Group — Evaluating Evidence",
    sourceUrl: "https://cor.inquirygroup.org/curriculum/lessons/evaluating-evidence/",
    sourceExcerpt: "Effective evaluation requires investigating the source and tracing claims to their original context.",
    xp: 120
  }
];

export const categories = [
  { id: "science", label: "Science Lab", icon: "🧪", description: "Causes, evidence and hidden conditions" },
  { id: "history", label: "History Vault", icon: "🏛️", description: "Myths, context and historical leaps" },
  { id: "code", label: "Code Arcade", icon: "⌨️", description: "Bugs that survive a confident explanation" },
  { id: "media", label: "Media Maze", icon: "📰", description: "Numbers, sources and persuasive traps" }
];
