/**
 * QUESTIONS
 * ---------
 * One object per question. `correct` is the zero-based index into
 * `options` at the time this file is loaded — the app shuffles a
 * copy of this array (and a copy of each options list) at runtime,
 * so editing this file is the only thing you need to do to change
 * what's asked.
 *
 * To add a question: copy a block, edit the four fields, done.
 * To remove one: delete its block. The Loom Tracker on screen
 * automatically resizes to match QUESTIONS.length.
 *
 * note: a short, factual line revealed after the player answers.
 */
const QUESTIONS = [
  {
    q: "National Handloom Day is celebrated every year on:",
    options: ["15 August", "7 August", "2 October", "26 January"],
    correct: 1,
    note: "First observed in 2015, when the Prime Minister inaugurated the day in Chennai."
  },
  {
    q: "National Handloom Day commemorates the:",
    options: ["Dandi March", "Quit India Movement", "Swadeshi Movement", "Non-Cooperation Movement"],
    correct: 2,
    note: "The Swadeshi Movement was launched on 7 August 1905 at Calcutta Town Hall to boycott foreign goods and promote Indian-made ones."
  },
  {
    q: "A handloom is primarily operated by:",
    options: ["Electricity", "Diesel", "Human hands and feet", "Solar power"],
    correct: 2,
    note: "That's the line between a handloom and a powerloom — a handloom runs entirely on manual and foot-pedal action."
  },
  {
    q: "Which natural fibre is commonly used in Indian handloom weaving?",
    options: ["Cotton", "Silk", "Wool", "All of the above"],
    correct: 3,
    note: "Cotton in the plains, silk from Varanasi to Kanchipuram, wool in the Himalayan belt — India's handlooms span the full range."
  },
  {
    q: "Banarasi sarees originate from:",
    options: ["Jaipur", "Surat", "Varanasi", "Lucknow"],
    correct: 2,
    note: "Banarasi sarees are known for opulent gold and silver zari brocade, historically woven for royal courts."
  },
  {
    q: "Kanjeevaram silk sarees belong to which state?",
    options: ["Karnataka", "Kerala", "Tamil Nadu", "Andhra Pradesh"],
    correct: 2,
    note: "Woven mainly in Kanchipuram, known for thick mulberry silk and wide, contrasting temple-motif borders."
  },
  {
    q: "Chanderi handloom is associated with which state?",
    options: ["Rajasthan", "Uttar Pradesh", "Madhya Pradesh", "Odisha"],
    correct: 2,
    note: "The town of Chanderi blends cotton, silk, and zari into a signature sheer, glossy fabric."
  },
  {
    q: "Which weaving technique creates patterns by resist-dyeing the yarn before weaving?",
    options: ["Batik", "Block Printing", "Ikat", "Tie and Dye"],
    correct: 2,
    note: "In Ikat, sections of the warp and/or weft threads are tie-dyed before they ever touch the loom, so the pattern emerges as it's woven."
  },
  {
    q: "Which tool carries the weft yarn through the warp?",
    options: ["Reed", "Bobbin", "Shuttle", "Spindle"],
    correct: 2,
    note: "The shuttle houses the bobbin and is passed by hand across the warp threads to lay each line of weft."
  },
  {
    q: "Which ministry is responsible for promoting the handloom sector in India?",
    options: ["Ministry of Commerce", "Ministry of MSME", "Ministry of Textiles", "Ministry of Culture"],
    correct: 2,
    note: "The Ministry of Textiles runs the Handloom Census and weaver-development programmes across the country."
  },
  {
    q: "Which of the following is an advantage of handloom products?",
    options: ["Mass-produced", "Completely machine-made", "Eco-friendly and sustainable", "Made only from synthetic fibres"],
    correct: 2,
    note: "No grid electricity and mostly natural fibres give handwoven cloth a far lighter footprint than mill-made fabric."
  },
  {
    q: "The Geographical Indication (GI) tag is used to:",
    options: ["Increase fabric prices", "Protect products linked to a specific region", "Promote exports only", "Classify textile fibres"],
    correct: 1,
    note: "GI tags — held by Banarasi, Pochampally Ikat, Kanchipuram silk, and more — legally protect a craft's name and place of origin."
  },
  {
    q: 'Which of the following is known as the "Fabric of Freedom"?',
    options: ["Silk", "Denim", "Khadi", "Rayon"],
    correct: 2,
    note: "Hand-spun, hand-woven khadi became a symbol of self-reliance during the independence movement."
  },
  {
    q: "Which state is famous for Kota Doria handloom textiles?",
    options: ["Gujarat", "Rajasthan", "Madhya Pradesh", "Punjab"],
    correct: 1,
    note: "Woven around Kaithoon near Kota, prized for its featherlight, square-checked \"khat\" weave."
  },
  {
    q: "Muga silk is primarily produced in:",
    options: ["Karnataka", "Assam", "Tamil Nadu", "Kerala"],
    correct: 1,
    note: "Muga is a golden-hued wild silk unique to Assam — its sheen is famous for getting better with every wash."
  },
  {
    q: "Which state is famous for Pochampally Ikat?",
    options: ["Gujarat", "Telangana", "Punjab", "Bihar"],
    correct: 1,
    note: 'Pochampally village lends Telangana the nickname "Silk City" for its geometric double-ikat sarees.'
  },
  {
    q: "Which of the following is NOT a handloom weaving centre?",
    options: ["Chanderi", "Pochampally", "Varanasi", "Noida"],
    correct: 3,
    note: "Chanderi, Pochampally, and Varanasi are storied weaving hubs; Noida is known as a modern planned city, not a handloom centre."
  },
  {
    q: "Jamdani weaving is most closely associated with:",
    options: ["Denim", "Fine muslin with supplementary weft motifs", "Velvet", "Terry fabric"],
    correct: 1,
    note: "Jamdani motifs are hand-inserted as extra weft threads directly on the loom, with no pattern drawn beforehand."
  },
  {
    q: "Which of the following is a famous handloom weave from West Bengal?",
    options: ["Kota Doria", "Baluchari", "Patola", "Chanderi"],
    correct: 1,
    note: "Baluchari sarees, woven in Bishnupur, are famous for pallus depicting mythological scenes in silk."
  },
  {
    q: "Which organization is responsible for promoting and developing the handloom sector in India?",
    options: ["NIFT", "Office of the Development Commissioner (Handlooms)", "FDCI", "BIS"],
    correct: 1,
    note: "This office, under the Ministry of Textiles, runs weaver welfare, marketing, and cluster-development schemes nationwide."
  },
  {
    q: "Handloom weaving is considered sustainable primarily because it:",
    options: ["Uses imported yarn", "Consumes very little electricity", "Uses only synthetic fibres", "Is completely automated"],
    correct: 1,
    note: "Running almost entirely on human effort makes handloom one of the lowest energy-footprint ways to make cloth."
  },
  {
    q: "Which handloom fabric from Rajasthan is known for its lightweight, checkered texture?",
    options: ["Patola", "Kota Doria", "Chikankari", "Baluchari"],
    correct: 1,
    note: 'Its signature "khat" checks come from weaving thick and thin threads together, keeping the fabric breathable for summer.'
  },
  {
    q: "Patola weaving is traditionally associated with:",
    options: ["Maharashtra", "Gujarat", "Punjab", "Odisha"],
    correct: 1,
    note: "Patola from Patan is a double-ikat weave — both warp and weft are dyed before weaving, making it one of the most demanding techniques in the world."
  },
  {
    q: "Which handloom textile is famous for intricate pallus depicting mythological stories?",
    options: ["Chanderi", "Baluchari", "Kota Doria", "Muga"],
    correct: 1,
    note: "Baluchari weavers traditionally worked scenes from the Mahabharata and Ramayana into the saree's pallu in silk thread."
  },
  {
    q: "Which of the following is a major challenge faced by the Indian handloom sector?",
    options: ["Excessive demand", "Lack of raw materials only", "Competition from cheaper machine-made fabrics", "No skilled artisans"],
    correct: 2,
    note: "Powerloom and mill-made imitations, often priced far lower, make it hard for genuine handwoven cloth to compete without consumer awareness."
  },
  {
    q: "Which government initiative encourages the purchase of locally made products, including handloom?",
    options: ["Digital India", "Vocal for Local", "Skill India", "Startup India"],
    correct: 1,
    note: 'Part of the Atmanirbhar Bharat push, "Vocal for Local" encourages choosing India-made goods, including handloom textiles.'
  },
  {
    q: "Which handloom textile is known for its gold and silver brocade work?",
    options: ["Chikankari", "Banarasi Brocade", "Kota Doria", "Muga Silk"],
    correct: 1,
    note: "Banarasi weavers use zari — metallic thread, historically real gold or silver — to weave motifs into silk."
  },
  {
    q: "Which of the following is a benefit of buying handloom products?",
    options: ["Encourages fast fashion", "Supports artisans and preserves traditional craftsmanship", "Reduces employment", "Increases pollution"],
    correct: 1,
    note: "The handloom sector is one of India's largest sources of rural non-farm employment, supporting millions of weaver households."
  },
  {
    q: "Which handloom textile from Odisha is renowned for its intricate Ikat patterns?",
    options: ["Chanderi", "Sambalpuri", "Kota Doria", "Baluchari"],
    correct: 1,
    note: 'Sambalpuri Ikat uses the "Bandha" tie-dye technique to weave motifs like the conch and wheel identically on both sides of the cloth.'
  },
  {
    q: "Which Indian freedom leader strongly promoted Khadi during the freedom struggle?",
    options: ["Bhagat Singh", "Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Vallabhbhai Patel"],
    correct: 2,
    note: "Gandhi spun khadi daily on his charkha, making it central to the Swadeshi movement as a tool of economic self-reliance."
  }
];
