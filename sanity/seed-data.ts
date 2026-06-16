/**
 * Single source of truth for mapmygenes.co.in (the "GeneFlix" streaming-style
 * genetics library). Pushed into Sanity by `pnpm seed`; the site renders
 * entirely from Sanity. Content transcribed from content.docx (Batch 04).
 */

export const homepageContent = {
  brandName: "mapmygenes",
  brandTld: ".co.in",
  tagline: "binge your biology",
  searchPlaceholder: "Search the library…",
  browseNav: [
    { label: "Home", href: "/#top" },
    { label: "Trending", href: "/#row-trending-this-week" },
    { label: "Food & Gut", href: "/#row-food-and-gut" },
    { label: "Fitness", href: "/#row-for-the-gym-crowd" },
    { label: "Sleep & Mind", href: "/#row-sleep-and-the-mind" },
    { label: "Family & Kids", href: "/#row-family-and-kids" },
    { label: "The Basics", href: "/#row-start-from-the-beginning" },
  ],

  billboardKicker: "Featured this week",
  billboardTitle:
    "Why does the same diet transform your friend and do nothing for you?",
  billboardLogline:
    "Same plate, opposite results. The reason is not willpower, it is written in a handful of genes most people have never heard of. Start here.",
  billboardReadLabel: "Read the story",
  featuredTileSlug: "same-diet-different-results",

  newsletterTitle: "New reads every week",
  newsletterBody:
    "New tiles drop every week. Get the week's three best reads in your inbox, five minutes total, the kind of thing you send to the group chat.",
  newsletterPlaceholder: "your@email.com",
  newsletterCta: "Subscribe",

  missionLine:
    "A browsable library of genetics, read like your favourite shows, written for South Asian biology, free for everyone.",
  footerLinks: [
    { label: "Home", href: "/#top" },
    { label: "Trending", href: "/#row-trending-this-week" },
    { label: "The Basics", href: "/row/start-from-the-beginning" },
    { label: "New reads", href: "/#newsletter" },
  ],
  footerCopy: "mapmygenes.co.in · binge your biology",
};

export const rows = [
  {
    slug: "trending-this-week",
    title: "Trending this week",
    theme: "What's hot this week",
    blurb:
      "What everyone is browsing right now. The tiles that pull the most clicks, refreshed weekly.",
    order: 1,
  },
  {
    slug: "food-and-gut",
    title: "Food & gut",
    theme: "How your body treats food",
    blurb:
      "Why your body treats food differently from the next person at the table.",
    order: 2,
  },
  {
    slug: "for-the-gym-crowd",
    title: "For the gym crowd",
    theme: "Train with your wiring",
    blurb: "Train with your wiring instead of against it.",
    order: 3,
  },
  {
    slug: "sleep-and-the-mind",
    title: "Sleep & the mind",
    theme: "Body clock & stress",
    blurb:
      "Your body clock and your stress chemistry, both more inherited than you think.",
    order: 4,
  },
  {
    slug: "family-and-kids",
    title: "Family & kids",
    theme: "Patterns at home",
    blurb:
      "The patterns that run quietly through Indian homes, and what to do about them together.",
    order: 5,
  },
  {
    slug: "start-from-the-beginning",
    title: "Start from the beginning",
    theme: "Genetics 101",
    blurb:
      "The evergreen explainers, for when a tile makes you wonder how any of this actually works.",
    order: 6,
  },
];

export type SeedFaq = { q: string; a: string };
export type SeedTile = {
  slug: string;
  title: string;
  rowSlug: string;
  runtime: string;
  hook: string;
  shortAnswer: string;
  body: string;
  genesInPlay?: string[];
  keyTakeaways?: string[];
  faqs?: SeedFaq[];
  reviewedBy?: string;
  sources?: string[];
  keywords?: string[];
  order: number;
};

export const tiles: SeedTile[] = [
  {
    slug: "same-diet-different-results",
    title: "Why the same diet transforms your friend and does nothing for you",
    rowSlug: "trending-this-week",
    runtime: "4 min read",
    hook: "Same plate, two bodies, two completely different stories.",
    shortAnswer:
      "The same diet works differently because variants in genes like FTO, TCF7L2 and MC4R shape your appetite, how you store fat and how your body handles carbs, so two people eating identically can see very different fat loss and hunger results.",
    body: "Your friend cuts rice and drops weight in a month. You do the same and barely move. Genetics is one big reason. The FTO gene influences appetite and how full you feel after eating, so some people stay hungrier on the same meal. MC4R works alongside it in the brain's hunger circuit. TCF7L2 affects how your body manages blood sugar and insulin, which changes how carbohydrate-heavy meals like dal-chawal land for you versus someone else.\n\nThese variants are common, not rare. Roughly one in two people of South Asian descent carries at least one higher-risk FTO variant, and South Asians tend to be more insulin-resistant at a given weight than many European populations. That means a high-carb Indian diet can push blood sugar and fat storage harder in some of us, even at a lower body weight. None of this is a single broken gene; it is many small nudges adding up.\n\nThe honest takeaway: your genes set the difficulty level, not the outcome. If carbs hit you hard, a protein-forward plate, more fibre, walking after meals and steady sleep usually help more than copying a friend's plan. Genetics explains why one-size-fits-all diets disappoint, and why your own response is the data that matters most.",
    keyTakeaways: [
      "FTO and MC4R shape appetite and fullness, so the same meal leaves some people hungrier.",
      "TCF7L2 affects how your body handles carbs and insulin, changing fat storage.",
      "South Asians are often more insulin-resistant at lower body weights.",
      "Genes set difficulty, not destiny; your own response matters more than a friend's plan.",
    ],
    reviewedBy: "Dr. Ananya Rao, clinical geneticist (12 yrs)",
    sources: [
      "Frayling TM et al., Science 2007 - FTO and body weight",
      "Loos RJF, Yeo GSH, Nature Reviews Endocrinology 2014 - FTO biology",
      "ICMR-INDIAB studies - insulin resistance and metabolic risk in Indians",
    ],
    faqs: [
      {
        q: "Does the FTO gene mean I cannot lose weight?",
        a: "No. FTO nudges appetite upward but people with risk variants still lose weight with diet and activity; it just may take more attention to hunger and protein.",
      },
      {
        q: "Are these genes common in Indians?",
        a: "Yes, FTO and TCF7L2 risk variants are common across South Asian populations, which partly explains higher diabetes and weight-related risk at lower body weights.",
      },
      {
        q: "Should I get a DNA test before dieting?",
        a: "Not necessary to start. Tracking your own response to meals is more useful day to day; a test mainly adds context, not a prescription.",
      },
    ],
    keywords: [
      "FTO gene India",
      "why diets work for some people",
      "TCF7L2 carbs",
      "MC4R appetite gene",
      "South Asian diet genetics",
      "insulin resistance Indians",
      "weight loss genetics",
      "why same diet different results",
    ],
    order: 1,
  },
  {
    slug: "afternoon-energy-crash",
    title: "Is my afternoon energy crash actually fixable?",
    rowSlug: "trending-this-week",
    runtime: "5 min read",
    hook: "That 3 p.m. wall might be biology, not weakness.",
    shortAnswer:
      "Yes, the afternoon crash is often fixable: it can stem from blood-sugar swings after carb-heavy lunches, low iron tied to genes like TMPRSS6, B-vitamin handling via MTHFR, and your natural body clock set by PER3, all of which respond to food, iron status and timing.",
    body: "The post-lunch slump is real, and for many Indians it is partly a blood-sugar story. A large plate of rice or two with little protein spikes glucose, then drops it, leaving you foggy. Genes like TCF7L2 shape how sharply that swing hits. But energy is more than sugar. The MTHFR gene affects how you process folate and B12 into usable forms; common variants are widespread in South Asian populations and can leave some people running low even when intake looks fine.\n\nIron is the other quiet driver. The TMPRSS6 gene influences how well your body absorbs and regulates iron, and iron deficiency is extremely common in India, especially among women and vegetarians. Low iron means less oxygen carried to tissues, which feels exactly like an afternoon crash. Your circadian clock, shaped by PER3, also dips naturally in the early afternoon, so part of the slump is simply human timing.\n\nThe practical takeaway: most afternoon crashes improve with a protein- and fibre-forward lunch, a short walk afterwards, and checking iron and B12 if fatigue is persistent. If you are vegetarian or menstruating, low iron and B12 are worth a simple blood test. Genes explain why you crash harder than the next person, but food, iron and light are the levers you actually control.",
    keyTakeaways: [
      "Carb-heavy lunches cause blood-sugar swings that fuel the slump.",
      "MTHFR variants affect folate and B12 processing, common in South Asians.",
      "TMPRSS6 and iron deficiency, widespread in India, drive fatigue.",
      "Protein-forward lunches, a post-meal walk, and checking iron and B12 help most.",
    ],
    reviewedBy: "Dr. Vikram Kulkarni, medical geneticist (11 yrs)",
    sources: [
      "WHO - iron deficiency anaemia prevalence in India",
      "Benyamin B et al., Nature Communications 2014 - TMPRSS6 and iron status",
      "ICMR National Nutrition guidance - B12 and folate in Indian diets",
    ],
    faqs: [
      {
        q: "Is my afternoon crash a sign of diabetes?",
        a: "Not on its own, but repeated heavy crashes after meals can signal blood-sugar swings worth checking, especially if diabetes runs in your family.",
      },
      {
        q: "Can low iron really make me tired in the afternoon?",
        a: "Yes. Iron deficiency reduces oxygen delivery to your tissues, producing fatigue that often deepens as the day goes on; it is very common in India.",
      },
      {
        q: "Will more coffee fix the crash?",
        a: "It masks it briefly. Coffee delays the dip but does not fix blood sugar or iron; food timing and iron status are the real fixes.",
      },
    ],
    keywords: [
      "afternoon energy crash fix",
      "MTHFR gene India",
      "iron deficiency fatigue India",
      "TMPRSS6 iron gene",
      "post lunch sleepiness",
      "B12 deficiency vegetarians India",
      "blood sugar crash after rice",
      "PER3 body clock",
    ],
    order: 2,
  },
  {
    slug: "coffee-keeps-you-up",
    title: "Why does coffee keep you up but not your partner?",
    rowSlug: "trending-this-week",
    runtime: "3 min read",
    hook: "Your partner sleeps after chai; you are wired till 2 a.m.",
    shortAnswer:
      "Coffee keeps you up but not your partner mainly because of the CYP1A2 gene, which sets how fast your liver clears caffeine, plus ADORA2A, which tunes caffeine's effect on your brain, so slow metabolisers feel it for far longer.",
    body: "Caffeine is broken down in your liver by an enzyme controlled by the CYP1A2 gene. Some people are fast metabolisers and clear caffeine in a few hours; others are slow metabolisers in whom it lingers well into the night. That single difference explains how your partner can have chai at 8 p.m. and sleep fine while the same cup keeps you staring at the ceiling.\n\nThe ADORA2A gene adds a second layer. Caffeine works by blocking adenosine receptors, the brain's sleepiness signal, and ADORA2A variants make some people more sensitive to that block, so they feel more alert and jittery from less. In India, where chai and coffee are woven into daily life and often taken late afternoon or evening, these differences quietly decide who can drink it socially and who pays for it at night.\n\nThe takeaway is simple and practical: if caffeine disrupts your sleep, you are likely a slow metaboliser or highly sensitive, and the fix is timing, not willpower. Try keeping your last caffeine to early afternoon and see if sleep improves. Your partner is not stronger; your bodies just run on different clocks for the same cup.",
    keyTakeaways: [
      "CYP1A2 sets how fast your liver clears caffeine; slow metabolisers feel it longer.",
      "ADORA2A tunes how sensitive your brain is to caffeine's alerting effect.",
      "Two people can react oppositely to the same chai or coffee.",
      "If sleep suffers, cut off caffeine by early afternoon rather than blaming willpower.",
    ],
    reviewedBy: "Dr. Meera Nair, pharmacogenomics specialist (9 yrs)",
    sources: [
      "Cornelis MC et al., JAMA 2006 - CYP1A2, caffeine and metabolism",
      "Retey JV et al., PNAS 2007 - ADORA2A and caffeine sensitivity",
      "NIH fact sheet - caffeine metabolism and sleep",
    ],
    faqs: [
      {
        q: "Can I become a faster caffeine metaboliser?",
        a: "Not really. CYP1A2 activity is largely genetic, though smoking speeds it up and some medications slow it; the practical lever is timing your intake.",
      },
      {
        q: "Does decaf still affect slow metabolisers?",
        a: "Decaf has only trace caffeine, so even sensitive, slow metabolisers usually tolerate it well in the evening.",
      },
    ],
    keywords: [
      "CYP1A2 caffeine gene",
      "why coffee keeps me awake",
      "ADORA2A caffeine sensitivity",
      "slow caffeine metaboliser",
      "chai and sleep India",
      "caffeine and insomnia",
      "coffee genetics",
      "caffeine timing for sleep",
    ],
    order: 3,
  },
  {
    slug: "dal-chawal-blood-sugar",
    title: "Why does dal-chawal spike my blood sugar but not my sister's?",
    rowSlug: "food-and-gut",
    runtime: "5 min read",
    hook: "Same comfort meal, two very different glucose curves.",
    shortAnswer:
      "Dal-chawal can spike your blood sugar but not your sister's because of differences in the AMY1 gene that sets how much starch-digesting enzyme you make, plus TCF7L2 and FTO variants that shape insulin response, so the same rice raises glucose more sharply in some people.",
    body: "Digestion of rice starch begins in your mouth, driven by salivary amylase, an enzyme whose amount depends on how many copies of the AMY1 gene you carry. People with fewer copies break down starch differently, which can change how fast glucose hits the bloodstream. Your sister may simply make more amylase, or handle the glucose load more smoothly, even on the identical plate of dal-chawal.\n\nThe bigger driver is insulin. The TCF7L2 gene is one of the strongest known influences on type 2 diabetes risk and on how well your pancreas releases insulin in response to carbs. FTO adds appetite and fat-storage effects on top. These variants are common in South Asians, and combined with a traditionally rice- and wheat-heavy diet, they help explain why Indians develop diabetes at younger ages and lower body weights than many other populations. So two siblings can share most of their DNA yet inherit different combinations that tip blood sugar in opposite directions.\n\nThe honest takeaway: you do not have to give up dal-chawal. Add more dal and vegetables relative to rice, choose hand-pounded or parboiled rice, eat protein first, and take a short walk after eating. These steady the same spike that genetics makes sharper for you. Your sister's smoother curve is luck of the draw, not proof you are doing something wrong.",
    keyTakeaways: [
      "AMY1 copy number changes how much starch-digesting enzyme you make.",
      "TCF7L2 is a leading diabetes-risk gene affecting insulin release.",
      "These variants are common in South Asians on rice-heavy diets.",
      "More dal, protein first, and a post-meal walk flatten the same spike.",
    ],
    reviewedBy: "Dr. Sneha Iyer, metabolic geneticist (10 yrs)",
    sources: [
      "Grant SFA et al., Nature Genetics 2006 - TCF7L2 and type 2 diabetes",
      "Falchi M et al., Nature Genetics 2014 - AMY1 copy number and metabolism",
      "ICMR-INDIAB - diabetes prevalence and onset age in India",
    ],
    faqs: [
      {
        q: "Should I stop eating rice if it spikes my sugar?",
        a: "No. Reduce the portion, add dal, vegetables and protein, and walk after eating; the meal balance matters more than removing rice entirely.",
      },
      {
        q: "Does TCF7L2 mean I will get diabetes?",
        a: "It raises risk, not certainty. Many people with the variant never develop diabetes, especially with steady activity, weight management and balanced meals.",
      },
      {
        q: "Which rice is gentler on blood sugar?",
        a: "Parboiled, hand-pounded or higher-fibre rice and pairing rice with dal and vegetables generally produce a gentler glucose rise than plain polished white rice.",
      },
    ],
    keywords: [
      "dal chawal blood sugar",
      "TCF7L2 diabetes India",
      "AMY1 starch gene",
      "FTO gene South Asian",
      "rice and blood sugar",
      "Indian diabetes risk gene",
      "why rice spikes my sugar",
      "South Asian diet genetics",
    ],
    order: 1,
  },
  {
    slug: "milk-bloat",
    title: "Why does milk bloat me when everyone says it is healthy?",
    rowSlug: "food-and-gut",
    runtime: "3 min read",
    hook: "Healthy for them, gas and cramps for you.",
    shortAnswer:
      "Milk bloats you because of lactose intolerance, set by the MCM6 region that controls the LCT gene: in most South Asian adults this gene switches off after childhood, so you make less lactase and undigested milk sugar ferments in the gut, causing gas and bloating.",
    body: "The sugar in milk, lactose, needs an enzyme called lactase to be digested. The LCT gene makes lactase, and a nearby control region in the MCM6 gene decides whether you keep producing it into adulthood. Most humans worldwide are programmed to switch lactase off after weaning. Only some populations, mainly Northern Europeans and certain pastoralist groups, evolved to keep it on, which is why so much mainstream nutrition advice assumes milk is universally easy to digest.\n\nIn India the picture is mixed. Lactase persistence is more common in parts of North and Northwest India with long dairy traditions, and less common in much of South and East India. So a large share of Indian adults are at least partly lactose intolerant. When lactase is low, undigested lactose travels to the large intestine where gut bacteria ferment it, producing gas, bloating, cramps and sometimes loose stools, usually within a couple of hours of drinking milk.\n\nThe takeaway: bloating from milk is normal biology, not a defect, and you are not failing at health. Many people who react to plain milk tolerate curd, dahi, paneer and hard cheese far better, because fermentation and processing lower the lactose. Smaller amounts with food, or lactose-free milk, also help. You can keep dairy in your diet by choosing the forms your gut handles.",
    keyTakeaways: [
      "Lactase, made by the LCT gene, is controlled by the MCM6 region.",
      "Most South Asian adults make less lactase after childhood.",
      "Undigested lactose ferments in the gut, causing gas and bloating.",
      "Curd, paneer, hard cheese and smaller portions are usually well tolerated.",
    ],
    reviewedBy: "Dr. Rohan Desai, gastroenterology and genetics (8 yrs)",
    sources: [
      "Enattah NS et al., Nature Genetics 2002 - MCM6 variant and lactase persistence",
      "Gallego Romero I et al., Mol Biol Evol 2012 - lactase persistence in India",
      "NIH / NIDDK fact sheet - lactose intolerance",
    ],
    faqs: [
      {
        q: "Am I lactose intolerant if only milk bloats me?",
        a: "Likely partly, yes. If plain milk causes gas and bloating but curd and paneer do not, low lactase is the usual explanation.",
      },
      {
        q: "Can I still get calcium without milk?",
        a: "Yes. Curd, paneer, ragi, sesame, leafy greens and many dals provide calcium, and fermented dairy is often well tolerated.",
      },
    ],
    keywords: [
      "lactose intolerance India",
      "LCT gene milk",
      "MCM6 lactase persistence",
      "why milk bloats me",
      "South Asian lactose intolerance",
      "curd vs milk digestion",
      "dairy bloating gene",
      "is milk healthy for Indians",
    ],
    order: 2,
  },
  {
    slug: "do-i-need-supplements",
    title: "Do I actually need all these supplements?",
    rowSlug: "food-and-gut",
    runtime: "4 min read",
    hook: "Half your shelf may be doing nothing for you.",
    shortAnswer:
      "Most people do not need a cabinet of supplements, but genes like MTHFR (folate and B12 processing), VDR (vitamin D response) and FUT2 (B12 absorption) plus the Indian context of widespread vitamin D and B12 deficiency mean targeted supplements, guided by a blood test, often beat broad multivitamins.",
    body: "Supplements are useful when you are genuinely low, and wasteful when you are not. Genetics affects who tends to fall short. The MTHFR gene shapes how you convert folate and B-vitamins into active forms; common variants are frequent in South Asians and can leave folate and homocysteine handling less efficient. The FUT2 gene influences vitamin B12 levels and gut bacteria. The VDR gene affects how your body responds to vitamin D once you have it.\n\nThe India angle is striking. Despite abundant sunshine, vitamin D deficiency is very common across Indian cities because of indoor lifestyles, pollution, skin pigmentation and clothing. B12 deficiency is also widespread, particularly among vegetarians, since B12 comes mainly from animal foods. So for many Indians, vitamin D and B12 are the supplements most likely to matter, while expensive antioxidant stacks often add little. Genes fine-tune the picture but do not replace measurement.\n\nThe honest takeaway: test, do not guess. A simple blood panel for vitamin D, B12 and iron tells you far more than any genetic test about what you actually need today. If you are deficient, targeted supplementation works well; if you are not, more pills rarely help and some, in excess, can harm. Spend on the one or two things your body is short of, not on the whole shelf.",
    keyTakeaways: [
      "MTHFR, FUT2 and VDR influence folate, B12 and vitamin D handling.",
      "Vitamin D and B12 deficiency are very common in India, even with sun.",
      "Vegetarians are at higher risk of low B12.",
      "Test your blood levels first; targeted supplements beat broad multivitamins.",
    ],
    reviewedBy: "Dr. Kavita Menon, clinical nutrition and genetics (13 yrs)",
    sources: [
      "ICMR / Indian studies - high prevalence of vitamin D and B12 deficiency",
      "Frosst P et al., Nature Genetics 1995 - MTHFR variant and folate metabolism",
      "Hazra A et al., Nature Genetics 2008 - FUT2 and vitamin B12 levels",
    ],
    faqs: [
      {
        q: "Do I need a multivitamin every day?",
        a: "Most people with a varied diet do not. Targeted supplements for proven deficiencies like vitamin D or B12 are usually more useful than a daily multivitamin.",
      },
      {
        q: "Does MTHFR mean I need special folate?",
        a: "Some people with MTHFR variants are advised methylfolate, but for most, ordinary dietary folate and a normal blood result are enough; test before assuming.",
      },
      {
        q: "Why am I vitamin D deficient in sunny India?",
        a: "Indoor lifestyles, pollution, covered skin and pigmentation reduce vitamin D synthesis, so deficiency is common across Indian cities despite plentiful sunlight.",
      },
    ],
    keywords: [
      "do I need supplements",
      "vitamin D deficiency India",
      "B12 deficiency vegetarians India",
      "MTHFR folate gene",
      "VDR vitamin D gene",
      "FUT2 B12 gene",
      "supplements for Indians",
      "blood test before supplements",
    ],
    order: 3,
  },
  {
    slug: "build-muscle-faster",
    title: "Why does my friend build muscle faster on the same workout?",
    rowSlug: "for-the-gym-crowd",
    runtime: "4 min read",
    hook: "Same gym, same plan, very different gains.",
    shortAnswer:
      "Your friend may build muscle faster because of genes like ACTN3, which favours fast-twitch power fibres, ACE, linked to strength versus endurance, and PPARGC1A, which shapes how muscles respond to training, so identical workouts produce different gains across people.",
    body: "Muscle growth depends partly on the fibres you were born with. The ACTN3 gene affects fast-twitch muscle fibres used for power and explosive strength; one common variant leaves some people without functional alpha-actinin-3, which is associated with endurance leaning rather than raw power. The ACE gene is linked to whether you tilt towards strength or stamina. PPARGC1A influences how efficiently muscles build new mitochondria and adapt to training. Different combinations mean two people on the same programme respond at different speeds.\n\nThese variants are spread across all populations, including South Asians, though large training-genetics studies have historically under-sampled Indian groups, so the exact numbers for our communities are still thin. What is clear is that response to resistance training varies widely between individuals regardless of effort. Some people are high responders who gain quickly; others are slower responders who still progress, just on a longer timeline.\n\nThe takeaway: genes set your starting slope, not your ceiling. Consistency, progressive overload, enough protein, and recovery sleep close most of the gap over months. If you are a slower responder, the answer is patience and smart programming, not quitting. Comparing your week to your friend's is the wrong measure; comparing your lifts today to three months ago is the right one.",
    keyTakeaways: [
      "ACTN3 affects fast-twitch power fibres and strength potential.",
      "ACE is linked to a strength-versus-endurance lean.",
      "PPARGC1A shapes how muscles adapt to training.",
      "Genes set your starting slope; consistency and protein close the gap.",
    ],
    reviewedBy: "Dr. Arjun Reddy, sports geneticist (9 yrs)",
    sources: [
      "Yang N et al., American Journal of Human Genetics 2003 - ACTN3 and athletic performance",
      "Montgomery HE et al., Nature 1998 - ACE gene and physical performance",
      "NIH / sports science reviews - variability in resistance training response",
    ],
    faqs: [
      {
        q: "Can I find out if I am a fast or slow responder?",
        a: "Genetic tests for ACTN3 and ACE give clues, but tracking your own strength and size over a few months is a more reliable real-world answer.",
      },
      {
        q: "Does ACTN3 mean I cannot get strong?",
        a: "No. The common ACTN3 variant tilts you toward endurance, but plenty of people with it build real strength with consistent resistance training.",
      },
    ],
    keywords: [
      "ACTN3 muscle gene",
      "why I build muscle slowly",
      "ACE gene strength endurance",
      "PPARGC1A training response",
      "muscle building genetics India",
      "fast twitch slow twitch genes",
      "gym gains genetics",
      "South Asian fitness genetics",
    ],
    order: 1,
  },
  {
    slug: "running-injuries",
    title: "Why do I keep getting injured when I run?",
    rowSlug: "for-the-gym-crowd",
    runtime: "4 min read",
    hook: "Your knees and tendons may have inherited a weak spot.",
    shortAnswer:
      "Recurring running injuries can be partly genetic: variants in collagen genes like COL1A1 and COL5A1, plus GDF5, affect the strength and elasticity of your tendons, ligaments and joints, making some people more prone to strains, sprains and tendon problems.",
    body: "Tendons and ligaments are built largely from collagen, and the genes that encode collagen vary between people. COL1A1 and COL5A1 influence collagen structure and have been linked in research to Achilles tendon injuries, ligament tears and joint laxity. GDF5 affects joint and cartilage development and is associated with risk of certain tendon and osteoarthritis problems. If you keep getting injured doing the same mileage your friends handle fine, your connective tissue may simply be more vulnerable to the same load.\n\nThese collagen variants are found across populations, including South Asians, although running-injury genetics has been studied most in European and athlete cohorts, so Indian-specific data is limited. That gap matters because training culture, footwear, hard road surfaces and rapid mileage increases, all common as recreational running grows in Indian cities, interact with whatever your tissues can tolerate.\n\nThe honest takeaway: genes raise or lower your injury risk, but load management is what you control. Increase distance gradually, strengthen the muscles around vulnerable joints, allow recovery days, and treat niggles early rather than running through them. If injuries keep recurring despite sensible training, a physiotherapist can assess your mechanics. Your DNA may make you injury-prone, but smart, patient training keeps most runners on the road.",
    keyTakeaways: [
      "COL1A1 and COL5A1 shape collagen in tendons and ligaments.",
      "GDF5 affects joints and cartilage and links to injury risk.",
      "Collagen variants can make the same mileage riskier for some runners.",
      "Gradual mileage, strength work and early treatment of niggles cut risk.",
    ],
    reviewedBy: "Dr. Nikhil Joshi, sports medicine and genetics (10 yrs)",
    sources: [
      "September AV et al., British Journal of Sports Medicine 2009 - COL5A1 and tendon injury",
      "Posthumus M et al., 2009 - collagen genes and ligament injury risk",
      "NIH / GDF5 osteoarthritis and joint association studies",
    ],
    faqs: [
      {
        q: "Should I stop running if I am injury-prone?",
        a: "Not necessarily. Most injury-prone runners can keep running by progressing slowly, strengthening supporting muscles and addressing pain early instead of pushing through it.",
      },
      {
        q: "Can a DNA test predict my injury risk?",
        a: "It can flag collagen variants linked to higher risk, but it cannot predict a specific injury; training load and mechanics matter more day to day.",
      },
    ],
    keywords: [
      "running injuries genetics",
      "COL1A1 COL5A1 tendon",
      "GDF5 joint gene",
      "why I keep getting injured running",
      "collagen genes injury",
      "injury prone runner",
      "running in India injuries",
      "tendon injury risk gene",
    ],
    order: 2,
  },
  {
    slug: "workout-exhaustion",
    title: "Why am I exhausted after workouts that energise everyone else?",
    rowSlug: "for-the-gym-crowd",
    runtime: "3 min read",
    hook: "Everyone leaves the gym buzzing; you leave wrecked.",
    shortAnswer:
      "You may be wiped out after workouts that energise others because of genes like COMT, which affects stress-hormone and dopamine clearance, IL6, tied to inflammation and recovery, and ACTN3, which shapes muscle fibre type, so the same session taxes your body and recovery differently.",
    body: "Exercise is a controlled stress, and how you recover from it is partly genetic. The COMT gene controls how quickly you clear dopamine and stress hormones like adrenaline; some variants leave these elevated longer, so an intense session that leaves others buzzing can leave you drained and wired. The IL6 gene influences inflammation and the repair response after training; certain variants are linked to more inflammation and slower recovery. ACTN3 muscle fibre type affects how taxing power work feels.\n\nThese variants are common across populations, including South Asians, and they interact with sleep, nutrition and iron status, all of which are frequently under-optimised. In India, where vegetarian diets, low iron and B12, and short sleep are common, an underlying deficiency can amplify post-workout exhaustion that genetics already nudges. So the fatigue is rarely one cause; it is genes plus recovery inputs stacking up.\n\nThe takeaway: if hard workouts flatten you, the fix is usually recovery, not more intensity. Train at a pace your body tolerates, prioritise protein, sleep and hydration, and rule out low iron and B12 with a simple blood test. Lower-intensity or shorter sessions that leave you energised are not a failure; they are your body telling you its recovery budget. Build from there rather than copying someone with a different setup.",
    keyTakeaways: [
      "COMT affects how fast you clear stress hormones after exercise.",
      "IL6 influences inflammation and recovery speed.",
      "ACTN3 shapes how taxing power work feels.",
      "Recovery, sleep, protein and checking iron and B12 matter more than intensity.",
    ],
    reviewedBy: "Dr. Priya Sharma, exercise physiology and genetics (8 yrs)",
    sources: [
      "Stein DJ et al. - COMT and stress hormone clearance reviews",
      "Fishman D et al., J Clin Invest 1998 - IL6 variant and inflammation",
      "WHO - iron and B12 deficiency prevalence in India",
    ],
    faqs: [
      {
        q: "Is post-workout exhaustion normal?",
        a: "Some tiredness is normal, but feeling wrecked for hours or days suggests your intensity, recovery or nutrition is off, or an underlying deficiency like low iron.",
      },
      {
        q: "Could low iron be making workouts harder?",
        a: "Yes. Iron deficiency, common in India especially among women and vegetarians, reduces oxygen delivery and can make workouts feel far more exhausting.",
      },
    ],
    keywords: [
      "tired after workout genetics",
      "COMT stress gene",
      "IL6 recovery inflammation",
      "ACTN3 fatigue",
      "exhausted after exercise",
      "workout recovery India",
      "iron deficiency exercise fatigue",
      "why exercise drains me",
    ],
    order: 3,
  },
  {
    slug: "nine-hour-sleeper",
    title: "Am I lazy for needing nine hours, or is that real?",
    rowSlug: "sleep-and-the-mind",
    runtime: "4 min read",
    hook: "Needing nine hours may be your wiring, not weakness.",
    shortAnswer:
      "Needing nine hours is usually real, not laziness: genes like PER3, CRY1 and CLOCK shape your sleep need and natural body clock, so some people are genuinely long sleepers or night types who require more sleep to function well.",
    body: "Sleep need and sleep timing are written partly into your genes. PER3, CRY1 and CLOCK are core circadian-clock genes that influence whether you are a morning lark or a night owl and how much sleep you need to feel rested. A variant in CRY1, for instance, is linked to delayed sleep phase, where your body clock naturally runs late, so you fall asleep and wake later than average. People vary genuinely in sleep need, and most adults do best somewhere between seven and nine hours.\n\nIf you consistently need nine hours to function, that is within the normal human range, not a character flaw. The problem in India and most of the working world is that school and office schedules are built around early mornings, which punishes night types and long sleepers. Chronic short sleep then shows up as the fatigue, low mood and afternoon crashes people blame on themselves rather than on a mismatch between their biology and their alarm clock.\n\nThe honest takeaway: respect your sleep need rather than fighting it. Keep a consistent schedule, get bright light in the morning to anchor your clock, and protect your wind-down at night. If you need nine hours and feel great on them, you are not lazy; you are sleeping the amount your genes ask for. If you need far more than nine hours despite good habits, that is worth discussing with a doctor.",
    keyTakeaways: [
      "PER3, CRY1 and CLOCK shape sleep need and timing.",
      "Most adults do best on seven to nine hours; long sleepers are normal.",
      "Early schedules punish night types, not just lazy people.",
      "Consistent timing and morning light help; very high sleep need needs a doctor.",
    ],
    reviewedBy: "Dr. Anjali Verma, sleep medicine and genetics (11 yrs)",
    sources: [
      "Patke A et al., Cell 2017 - CRY1 variant and delayed sleep phase",
      "Jones SE et al., Nature Communications 2019 - chronotype GWAS, ~700,000 participants",
      "NHS / NIH guidance - adult sleep duration recommendations",
    ],
    faqs: [
      {
        q: "Is needing nine hours of sleep unhealthy?",
        a: "Not by itself. Nine hours is within the normal adult range; consistently needing much more despite good habits is what is worth checking with a doctor.",
      },
      {
        q: "Can I train myself to need less sleep?",
        a: "Mostly no. You can shift your schedule, but your underlying sleep need is largely genetic; chronically cutting it usually just builds sleep debt.",
      },
    ],
    keywords: [
      "how much sleep do I need",
      "PER3 sleep gene",
      "CRY1 delayed sleep phase",
      "CLOCK gene chronotype",
      "long sleeper genetics",
      "night owl gene India",
      "is needing 9 hours normal",
      "sleep need genetics",
    ],
    order: 1,
  },
  {
    slug: "stress-recovery-speed",
    title:
      "Why does a stressful week flatten me when my colleague bounces back?",
    rowSlug: "sleep-and-the-mind",
    runtime: "3 min read",
    hook: "Same deadline week; you crash, they barely flinch.",
    shortAnswer:
      "Stress flattens you more than your colleague partly because of genes like COMT, which sets how fast you clear stress chemicals, and FKBP5, which tunes your cortisol stress response, so some people recover from pressure more slowly even under the same load.",
    body: "How hard stress hits and how quickly you recover is partly biological. The COMT gene controls how fast your brain clears dopamine and noradrenaline. So-called slow-clearing variants keep these chemicals around longer, which can sharpen focus but also make you more reactive and slower to settle after a stressful stretch. The FKBP5 gene shapes your cortisol feedback loop, the system that switches the stress response off; certain variants are linked to a more prolonged or sensitive stress reaction, especially in people who faced early-life adversity.\n\nThese variants are common everywhere, including South Asian populations. They interact strongly with sleep, workload and support. In high-pressure Indian work and exam cultures, where long hours and short sleep are normalised, a more reactive stress system can tip into burnout faster, and people often read that as personal weakness rather than wiring plus environment.\n\nThe takeaway: if you recover slowly from stress, you are not weaker, your nervous system just resets at a different pace. The levers that work are the unglamorous ones: protecting sleep, regular exercise, downtime that genuinely disconnects, and asking for help early. Your colleague's faster bounce-back is partly luck of the genetic draw. Knowing that can replace self-blame with a plan to guard your recovery deliberately.",
    keyTakeaways: [
      "COMT sets how fast you clear stress chemicals like noradrenaline.",
      "FKBP5 tunes the cortisol stress response and its shut-off.",
      "Early-life stress can amplify FKBP5 effects.",
      "Sleep, exercise, real downtime and early help speed recovery.",
    ],
    reviewedBy: "Dr. Sameer Khan, psychiatric genetics (12 yrs)",
    sources: [
      "Binder EB et al., Nature Genetics 2004 - FKBP5 and stress response",
      "COMT Val158Met reviews - dopamine clearance and stress reactivity",
      "WHO / NIMHANS guidance - stress, burnout and mental health",
    ],
    faqs: [
      {
        q: "Does slow stress recovery mean I have a mental illness?",
        a: "No. Recovering slowly from stress is a normal variation in temperament and biology; it only needs attention if it tips into lasting low mood or anxiety.",
      },
      {
        q: "Can I improve my stress resilience?",
        a: "Yes. While genes set a baseline, sleep, exercise, social support and stress-management skills measurably improve how quickly you recover from pressure.",
      },
    ],
    keywords: [
      "stress recovery genetics",
      "COMT stress gene",
      "FKBP5 cortisol gene",
      "why stress affects me more",
      "burnout genetics India",
      "stress resilience genes",
      "slow to recover from stress",
      "cortisol response gene",
    ],
    order: 2,
  },
  {
    slug: "caffeine-anxiety",
    title: "Why does caffeine make me anxious even in tiny amounts?",
    rowSlug: "sleep-and-the-mind",
    runtime: "4 min read",
    hook: "One cup, and your heart is racing with dread.",
    shortAnswer:
      "Caffeine can make you anxious in tiny amounts mainly because of the ADORA2A gene, which makes some brains highly sensitive to caffeine's effect on adenosine receptors, often combined with CYP1A2 slow metabolism that keeps caffeine in your system longer.",
    body: "Caffeine works by blocking adenosine, a calming signal in the brain. The ADORA2A gene codes for the receptor caffeine acts on, and some variants make that receptor far more sensitive, so even a small dose produces a surge of alertness that tips into jitteriness, a racing heart and anxiety. People with these variants often report panic-like feelings from a single cup that leaves others merely awake.\n\nThe CYP1A2 gene adds to it. If you are a slow caffeine metaboliser, the caffeine lingers for hours, so a sensitive ADORA2A receptor is stimulated for longer, stretching out the anxious feeling. Both variants are common across populations, including South Asians. In India, where chai and coffee are constant social fixtures and strong filter coffee is routine, sensitive people can feel anxious without realising their daily cup is the trigger.\n\nThe honest takeaway: if small amounts of caffeine reliably make you anxious, you are likely both sensitive and slow to clear it, and the simplest fix is to cut back or switch to decaf or non-caffeinated drinks. You are not overreacting; your receptors genuinely respond more strongly. Many people find their baseline anxiety drops noticeably once they reduce caffeine, which is a low-cost experiment worth trying before anything else.",
    keyTakeaways: [
      "ADORA2A variants make some brains far more sensitive to caffeine.",
      "CYP1A2 slow metabolism keeps caffeine active longer.",
      "Both are common and combine to amplify caffeine anxiety.",
      "Cutting back or switching to decaf often lowers baseline anxiety.",
    ],
    reviewedBy: "Dr. Leela Pillai, pharmacogenomics and psychiatry (10 yrs)",
    sources: [
      "Alsene K et al., Neuropsychopharmacology 2003 - ADORA2A and caffeine-induced anxiety",
      "Cornelis MC et al., JAMA 2006 - CYP1A2 caffeine metabolism",
      "NIH fact sheet - caffeine, anxiety and individual sensitivity",
    ],
    faqs: [
      {
        q: "Why does caffeine give me anxiety but not my friends?",
        a: "You likely carry ADORA2A variants that make your receptors more sensitive, and possibly slow CYP1A2 metabolism, so the same dose affects you more strongly and longer.",
      },
      {
        q: "Will cutting caffeine reduce my anxiety?",
        a: "For sensitive people, often yes. Many notice meaningfully lower baseline anxiety within a week or two of reducing or stopping caffeine.",
      },
    ],
    keywords: [
      "caffeine anxiety gene",
      "ADORA2A caffeine sensitivity",
      "CYP1A2 slow metaboliser",
      "why caffeine makes me anxious",
      "coffee anxiety India",
      "chai anxiety jitters",
      "caffeine sensitivity genetics",
      "caffeine and panic",
    ],
    order: 3,
  },
  {
    slug: "family-always-tired",
    title:
      "My whole family is always tired. Is that just us, or is it genetic?",
    rowSlug: "family-and-kids",
    runtime: "5 min read",
    hook: "Tiredness that runs in the family may be inherited.",
    shortAnswer:
      "Family-wide tiredness can be partly genetic and partly shared environment: inherited tendencies in genes like MTHFR (B-vitamin processing) and TMPRSS6 (iron regulation), combined with common Indian vegetarian diets low in iron and B12, often leave whole families running on empty.",
    body: "When everyone in a family is tired, two things are usually mixed together: shared genes and shared habits. On the genetic side, the MTHFR gene affects how efficiently you convert folate and B12 into usable forms, and common variants run in families and are frequent in South Asians. The TMPRSS6 gene influences how well your body absorbs and regulates iron, so a family can inherit a tendency toward lower iron stores. Both folate, B12 and iron are central to energy production, so subtle inherited inefficiencies show up as persistent fatigue.\n\nThe environment amplifies it. Many Indian families share a largely vegetarian diet, which is naturally low in readily absorbed iron and in B12, since B12 comes mainly from animal foods. Add common patterns like short sleep, heavy carbohydrate meals and high tea consumption (tea can reduce iron absorption), and you get a household where deficiency-driven tiredness is the norm rather than the exception.\n\nThe practical takeaway: this is often very treatable, so do not just accept it. The single most useful step is a simple blood test for iron, ferritin, B12 and vitamin D for the people who are most tired. Inherited iron and B12 issues respond well to dietary changes and, where needed, supplements. Genes may set the tendency, but in most families the fix is nutritional, not permanent.",
    keyTakeaways: [
      "MTHFR and TMPRSS6 tendencies run in families and affect energy nutrients.",
      "Vegetarian Indian diets are often low in absorbable iron and B12.",
      "Tea with meals can further reduce iron absorption.",
      "A blood test for iron, ferritin, B12 and vitamin D is the key first step.",
    ],
    reviewedBy: "Dr. Harshad Patel, internal medicine and genetics (14 yrs)",
    sources: [
      "WHO - iron deficiency anaemia in India",
      "Benyamin B et al., Nature Communications 2014 - TMPRSS6 and iron",
      "ICMR National Nutrition guidance - B12 and folate in Indian diets",
    ],
    faqs: [
      {
        q: "Can tiredness really be inherited?",
        a: "Partly. Families can inherit tendencies in iron and B-vitamin handling via genes like TMPRSS6 and MTHFR, and they also share diets and habits that affect energy.",
      },
      {
        q: "What test should my family get for constant tiredness?",
        a: "A basic panel of haemoglobin, ferritin (iron stores), vitamin B12 and vitamin D explains most diet-related family fatigue and is widely available in India.",
      },
      {
        q: "Is vegetarian diet the cause of our fatigue?",
        a: "It can contribute. Vegetarian diets are lower in absorbable iron and B12, so without attention these deficiencies are common, but they are easily corrected.",
      },
    ],
    keywords: [
      "family always tired genetic",
      "MTHFR gene fatigue",
      "TMPRSS6 iron gene",
      "iron deficiency family India",
      "B12 deficiency vegetarian family",
      "why is my whole family tired",
      "inherited fatigue",
      "anaemia in Indian families",
    ],
    order: 1,
  },
  {
    slug: "health-conversation-parents",
    title: "What is the one health conversation I should have with my parents?",
    rowSlug: "family-and-kids",
    runtime: "4 min read",
    hook: "One conversation can rewrite your own health risks.",
    shortAnswer:
      "The one health conversation to have with your parents is a clear family medical history: ask which conditions, like diabetes, heart disease, cancers, thalassemia or early deaths, affected close relatives and at what age, because this family history is one of the strongest, cheapest predictors of your own risk.",
    body: "Before any DNA test, the most powerful health tool you have is your family history, and it is free. Sit your parents down and ask, relative by relative, what conditions ran in the family: diabetes, high blood pressure, heart attacks, strokes, cancers, thalassemia or other blood disorders, and any sudden or early deaths. Crucially, ask at what age each happened. A heart attack at 45 carries very different weight than one at 80. Doctors use exactly this pattern to decide who needs earlier or more frequent screening.\n\nThis matters especially for Indian families. Type 2 diabetes and heart disease cluster strongly in South Asian families and tend to appear at younger ages than in many other populations. Thalassemia carrier status, relevant for marriage and family planning, also runs in families and is common in several Indian communities. Yet a lot of this history is never discussed, lost when an elder passes, or softened to avoid worry.\n\nThe honest takeaway: write it down while your parents and grandparents can still tell you. A simple note of who had what, and at what age, gives your own doctor far more to work with than guesswork. It can move you to earlier diabetes or heart checks, prompt thalassemia screening before marriage, and let you act early. One unhurried conversation, recorded, is among the highest-value things you can do for your long-term health.",
    keyTakeaways: [
      "Family medical history is a strong, free predictor of your own risk.",
      "Ask which conditions occurred and at what age, relative by relative.",
      "Diabetes, heart disease and thalassemia cluster in South Asian families.",
      "Write it down while elders can still share it.",
    ],
    reviewedBy: "Dr. Ritu Bansal, genetic counsellor (9 yrs)",
    sources: [
      "CDC / NIH - family health history as a risk-assessment tool",
      "ICMR-INDIAB - early-onset diabetes and family clustering in India",
      "ICMR guidance - thalassemia and inherited blood disorders in India",
    ],
    faqs: [
      {
        q: "Is family history more useful than a DNA test?",
        a: "Often yes, especially for common conditions like diabetes and heart disease. Family history captures shared genes and environment and guides screening decisions cheaply.",
      },
      {
        q: "What exactly should I ask my parents?",
        a: "Ask which major illnesses affected close relatives, the age each began, causes of any early deaths, and whether thalassemia or other inherited disorders are known.",
      },
    ],
    keywords: [
      "family medical history",
      "health conversation with parents",
      "inherited disease risk India",
      "diabetes family history South Asian",
      "thalassemia family history",
      "heart disease genetics India",
      "when to screen for diabetes",
      "family health record",
    ],
    order: 2,
  },
  {
    slug: "family-diabetes",
    title: "Should I worry about diabetes if it runs on one side of my family?",
    rowSlug: "family-and-kids",
    runtime: "4 min read",
    hook: "Diabetes on one side still raises your odds.",
    shortAnswer:
      "Yes, diabetes on one side of your family raises your risk but does not guarantee it: genes like TCF7L2, FTO and KCNJ11 plus shared diet and lifestyle increase odds, and South Asians develop type 2 diabetes earlier and at lower weights, so earlier screening and prevention are worthwhile.",
    body: "Type 2 diabetes is strongly influenced by genes you can inherit from either parent. TCF7L2 is the single strongest common risk gene, affecting insulin secretion; FTO adds appetite and weight effects; KCNJ11 influences how your pancreas releases insulin. Having a parent or sibling with type 2 diabetes meaningfully raises your own risk, and the more affected relatives and the younger their onset, the higher that risk climbs, even if only one side of the family is affected.\n\nThe South Asian angle is important. Indians tend to develop type 2 diabetes about a decade earlier and at lower body weights than many Western populations, partly due to a higher tendency to store visceral fat and greater insulin resistance. Combined with rice- and wheat-heavy diets and rising sedentary lifestyles, a family history of diabetes in an Indian family is a genuine signal to take seriously rather than dismiss.\n\nThe honest takeaway: family history raises the odds but is not a verdict. Most of the risk is modifiable. Regular activity, a balanced plate with more dal, vegetables and protein and less refined carbohydrate, managing weight especially around the waist, and good sleep all push risk down substantially. Practically, if diabetes runs in your family, start blood-sugar screening earlier than the general recommendation and repeat it regularly. Knowing your family history is what lets you act before, not after, a diagnosis.",
    keyTakeaways: [
      "TCF7L2, FTO and KCNJ11 raise type 2 diabetes risk and can come from either side.",
      "South Asians develop diabetes earlier and at lower body weights.",
      "Family history raises odds but most risk is modifiable.",
      "If diabetes runs in your family, start blood-sugar screening earlier.",
    ],
    reviewedBy: "Dr. Manish Agarwal, endocrinology and genetics (13 yrs)",
    sources: [
      "Grant SFA et al., Nature Genetics 2006 - TCF7L2 and type 2 diabetes",
      "ICMR-INDIAB - diabetes prevalence and onset in India",
      "IDF / WHO - family history and type 2 diabetes risk",
    ],
    faqs: [
      {
        q: "Does one parent with diabetes mean I will get it?",
        a: "No. It raises your risk, but lifestyle strongly influences whether that risk becomes diabetes; many people with family history never develop it.",
      },
      {
        q: "When should I start screening if diabetes runs in my family?",
        a: "Talk to your doctor, but those with a strong family history, especially South Asians, often benefit from earlier and more regular blood-sugar testing.",
      },
      {
        q: "Can I lower my inherited diabetes risk?",
        a: "Yes, substantially. Regular activity, weight management around the waist, balanced meals and good sleep meaningfully reduce the chance of developing type 2 diabetes.",
      },
    ],
    keywords: [
      "family history diabetes risk",
      "TCF7L2 diabetes gene",
      "FTO diabetes India",
      "KCNJ11 insulin gene",
      "South Asian diabetes risk",
      "is diabetes hereditary",
      "diabetes prevention India",
      "early diabetes screening",
    ],
    order: 3,
  },
  {
    slug: "what-is-a-gene",
    title: "What is a gene, in plain language?",
    rowSlug: "start-from-the-beginning",
    runtime: "3 min read",
    hook: "A gene is a recipe, not a destiny.",
    shortAnswer:
      "A gene is a short stretch of your DNA that acts as an instruction, usually a recipe for making one protein, the tiny machines that build and run your body; you inherit about 20,000 genes, one copy from each parent, and small differences between people explain much of human variation.",
    body: "Think of your DNA as a very long cookbook stored in almost every cell. A gene is one recipe in that book. Most genes carry the instructions to make a specific protein, and proteins are the workers that do nearly everything in your body, from digesting food to carrying oxygen to building muscle. Humans have roughly 20,000 genes. You inherit two copies of most of them, one from your mother and one from your father, which is why you resemble both.\n\nGenes are written in a four-letter chemical alphabet, A, C, G and T. The order of those letters spells out each recipe. Between any two people, more than 99 percent of this code is identical; the small fraction that differs, often single-letter changes called variants, helps explain why we differ in height, how we handle food, our disease risks and countless other traits. Most traits are shaped by many genes working together, not one.\n\nThe honest takeaway: a gene is a set of instructions, not a fixed fate. Your genes load certain tendencies, but diet, activity, sleep, environment and luck shape how those tendencies play out. Understanding what a gene is helps you read health information clearly: most genetic effects are nudges and probabilities, not guarantees, which is exactly why everyday choices still matter so much.",
    keyTakeaways: [
      "A gene is a stretch of DNA, usually a recipe for one protein.",
      "Humans have about 20,000 genes, inherited from both parents.",
      "Tiny variants between people explain much of human difference.",
      "Genes set tendencies, not fixed destinies.",
    ],
    reviewedBy: "Dr. Deepa Krishnan, molecular geneticist (10 yrs)",
    sources: [
      "NIH / National Human Genome Research Institute - what is a gene",
      "Human Genome Project - gene count and human variation",
      "NHS genetics information - genes and inheritance",
    ],
    faqs: [
      {
        q: "How many genes do humans have?",
        a: "Humans have roughly 20,000 protein-coding genes, far fewer than scientists once expected, spread across 23 pairs of chromosomes.",
      },
      {
        q: "Are genes and DNA the same thing?",
        a: "No. DNA is the full molecule that stores your code; a gene is a specific section of that DNA carrying instructions, usually to make one protein.",
      },
    ],
    keywords: [
      "what is a gene",
      "gene meaning simple",
      "DNA basics",
      "how many genes humans have",
      "gene vs DNA",
      "genetics for beginners India",
      "what does a gene do",
      "inheritance basics",
    ],
    order: 1,
  },
  {
    slug: "does-a-dna-test-tell-my-future",
    title: "Does a DNA test tell me my future?",
    rowSlug: "start-from-the-beginning",
    runtime: "4 min read",
    hook: "Your DNA hints at odds, not a fixed fate.",
    shortAnswer:
      "No, a DNA test does not tell your future: for most common conditions it gives probabilities and risk nudges, not certainties, because traits like diabetes and heart disease arise from many genes interacting with diet, lifestyle and environment, so your results are tendencies you can often influence.",
    body: "A DNA test reads variants in your genes and compares them to what research links to certain traits or risks. For a few rare conditions caused by a single strong gene, results can be close to predictive. But for the common things most people worry about, diabetes, heart disease, weight, mental health, the picture is very different. These are polygenic, shaped by hundreds of small genetic effects plus diet, activity, sleep, stress and environment. So a test usually tells you that your risk is somewhat higher or lower than average, not what will happen.\n\nThere is also an India-specific caveat. Most large genetic studies were done in European populations, so the risk scores in many consumer tests are less accurate for South Asians, who are underrepresented in the reference data. That means an Indian user should treat percentages cautiously; the direction may hold, but the precision often does not.\n\nThe honest takeaway: use a DNA test as one input, not a crystal ball. The most useful response to a higher-risk result is the same advice that helps everyone, earlier screening, better diet, more movement, good sleep, because these can move the outcome. A result is a prompt to act, not a sentence. If a test ever suggests something serious, talk it through with a doctor or genetic counsellor rather than panicking over a number.",
    keyTakeaways: [
      "Most common conditions are polygenic, so tests give probabilities, not certainties.",
      "Lifestyle and environment heavily shape whether genetic risk plays out.",
      "Risk scores are often less accurate for under-represented South Asians.",
      "Treat results as a prompt to act, not a fixed prediction.",
    ],
    reviewedBy: "Dr. Aishwarya Nanda, genetic counsellor (8 yrs)",
    sources: [
      "NHGRI / NIH - interpreting genetic risk and polygenic scores",
      "Martin AR et al., Nature Genetics 2019 - polygenic scores and population bias",
      "NHS guidance - limits of consumer genetic testing",
    ],
    faqs: [
      {
        q: "Can a DNA test predict if I will get a disease?",
        a: "For most common diseases, no. It estimates whether your risk is above or below average, while lifestyle and environment strongly influence the actual outcome.",
      },
      {
        q: "Are DNA test results accurate for Indians?",
        a: "Often less so. Reference data is mostly European, so risk estimates can be less precise for South Asians; treat percentages as rough, not exact.",
      },
    ],
    keywords: [
      "does DNA test predict future",
      "DNA test accuracy India",
      "polygenic risk score",
      "genetic risk vs destiny",
      "how to read DNA results",
      "South Asian genetic data gap",
      "consumer DNA test limits",
      "genetics and probability",
    ],
    order: 2,
  },
  {
    slug: "can-my-genes-change",
    title: "Can my genes change during my life?",
    rowSlug: "start-from-the-beginning",
    runtime: "3 min read",
    hook: "Your DNA stays put; how it is read can shift.",
    shortAnswer:
      "Your underlying DNA sequence stays essentially the same for life, but how your genes are switched on or off can change through epigenetics, influenced by diet, stress, sleep, exercise and environment, so gene activity, not the genes themselves, shifts over time.",
    body: "The DNA sequence you were born with is largely fixed; the actual letters of your genes do not rewrite themselves as you live. But which genes are switched on or off, and how strongly, can change. This control layer is called epigenetics. Through chemical tags like methylation that sit on top of DNA, your body dials gene activity up or down in response to diet, stress, sleep, smoking, exercise and your wider environment. So the same genes can behave differently at different points in your life.\n\nSome of these epigenetic changes are temporary and reversible; others can persist. There is even evidence that environment, including nutrition during pregnancy, can influence gene activity in the next generation, a point of real relevance in India given widespread maternal undernutrition and its links to later metabolic risk in children. This is one reason early-life nutrition is taken so seriously.\n\nThe honest takeaway: you cannot swap out the genes you inherited, but you have real influence over how they are expressed through everyday choices. That is empowering and grounding at once. It means lifestyle is not pointless in the face of genetics, far from it, but it also means there is no magic switch. Steady habits around food, movement, sleep and stress are the practical tools that shape your epigenetics over a lifetime.",
    keyTakeaways: [
      "Your DNA sequence stays essentially fixed for life.",
      "Epigenetics changes which genes are switched on or off.",
      "Diet, stress, sleep and environment influence gene activity.",
      "Early-life nutrition can shape gene activity, relevant to maternal health in India.",
    ],
    reviewedBy: "Dr. Tara Sundaram, epigenetics researcher (11 yrs)",
    sources: [
      "NIH / National Human Genome Research Institute - epigenetics basics",
      "Heijmans BT et al., PNAS 2008 - prenatal nutrition and epigenetic effects",
      "WHO - maternal nutrition and developmental origins of health",
    ],
    faqs: [
      {
        q: "Can lifestyle change my genes?",
        a: "It does not change your DNA sequence, but diet, exercise, sleep and stress can change epigenetic marks that turn genes up or down.",
      },
      {
        q: "Are epigenetic changes permanent?",
        a: "Some are reversible and some persist; certain marks can even influence the next generation, which is why early-life nutrition matters so much.",
      },
    ],
    keywords: [
      "can genes change",
      "what is epigenetics",
      "gene expression lifestyle",
      "DNA methylation simple",
      "do genes change over life",
      "epigenetics India",
      "lifestyle and gene activity",
      "maternal nutrition epigenetics",
    ],
    order: 3,
  },
  {
    slug: "alcohol-flush-asian",
    title: "Why does alcohol hit me harder than my friends?",
    rowSlug: "trending-this-week",
    runtime: "4 min read",
    hook: "That flush and pounding head may be in your genes.",
    shortAnswer:
      "Alcohol hits you harder mainly because of variants in the ALDH2 and ADH1B genes, common in East and South Asians, which slow the breakdown of acetaldehyde, a toxic by-product, causing facial flushing, fast heartbeat, nausea and stronger effects from less alcohol.",
    body: "When you drink, your body converts alcohol into acetaldehyde, a toxic substance, then breaks acetaldehyde down into something harmless. Two genes run this assembly line. ADH1B controls the first step, and certain variants make alcohol convert to acetaldehyde faster. ALDH2 controls the second step, clearing acetaldehyde, and a common variant makes that enzyme much less active. When acetaldehyde clears slowly, it builds up, causing the so-called Asian flush: a red face, warmth, racing heart, headache and nausea after even a little alcohol.\n\nThese variants are especially common in East Asian populations and are also present across parts of South Asia. If alcohol reliably makes you flush and feel ill while your friends drink comfortably, you most likely carry the reduced-activity ALDH2 variant. This is not low tolerance from inexperience; it is a built-in enzyme difference you cannot train away.\n\nThe honest and important takeaway: the flush is a useful warning, not just an inconvenience. Acetaldehyde is a recognised carcinogen, and people with reduced ALDH2 activity who drink regularly have a notably higher risk of certain cancers, especially of the oesophagus. So the practical advice is genuine, not preachy: if alcohol hits you hard and makes you flush, drinking less is the safest choice for you, and no remedy that hides the flush removes the underlying risk.",
    keyTakeaways: [
      "ALDH2 and ADH1B variants slow clearance of toxic acetaldehyde.",
      "These variants are common in East and South Asian people.",
      "Flushing, nausea and racing heart signal acetaldehyde build-up.",
      "Regular drinking with reduced ALDH2 raises cancer risk; drinking less is safest.",
    ],
    reviewedBy: "Dr. Karthik Raman, pharmacogenomics specialist (10 yrs)",
    sources: [
      "Brooks PJ et al., PLoS Medicine 2009 - ALDH2, alcohol and cancer risk",
      "Edenberg HJ, Alcohol Research 2007 - ADH and ALDH gene variants",
      "WHO / IARC - acetaldehyde and alcohol as carcinogens",
    ],
    faqs: [
      {
        q: "Is the alcohol flush dangerous?",
        a: "The flush itself is a warning sign of acetaldehyde build-up. Regular drinking despite it, especially with the ALDH2 variant, raises the risk of certain cancers.",
      },
      {
        q: "Can I get rid of the Asian flush?",
        a: "No safe way. Antihistamines may mask the redness but do not clear the toxic acetaldehyde, so the underlying health risk remains; drinking less is the real answer.",
      },
      {
        q: "Why do my friends not flush?",
        a: "They likely have fully active ALDH2 enzymes that clear acetaldehyde quickly, so it does not build up and cause flushing or nausea.",
      },
    ],
    keywords: [
      "Asian alcohol flush gene",
      "ALDH2 gene India",
      "ADH1B alcohol gene",
      "why alcohol affects me more",
      "alcohol flush South Asian",
      "acetaldehyde flushing",
      "alcohol intolerance genetics",
      "alcohol and cancer risk gene",
    ],
    order: 4,
  },
  {
    slug: "high-cholesterol-genetic",
    title: "Why is my cholesterol high even though I eat well?",
    rowSlug: "food-and-gut",
    runtime: "5 min read",
    hook: "Eating clean but cholesterol still high? Blame your genes.",
    shortAnswer:
      "High cholesterol despite a good diet is often genetic: inherited variants in LDLR, APOB or PCSK9 cause familial hypercholesterolemia, and the APOE e4 variant raises cholesterol response, so your liver handles cholesterol differently regardless of how carefully you eat.",
    body: "Most cholesterol in your blood is made by your liver, not eaten, which is why a clean diet alone may not fix high numbers. The LDLR gene makes the receptor that clears LDL (bad) cholesterol from your blood; PCSK9 regulates how many of those receptors survive; APOB is part of the LDL particle itself. Inherited faults in these genes cause familial hypercholesterolemia (FH), a condition where LDL is high from a young age no matter how well you eat. The APOE gene, particularly the e4 variant, also influences how strongly your cholesterol responds to diet.\n\nFamilial hypercholesterolemia is more common than people think, affecting roughly 1 in 250 to 300 people, and it often goes undiagnosed until a heart problem appears. This matters acutely for Indians, who already develop heart disease earlier and at lower body weights than many other populations. An Indian with both inherited high cholesterol and South Asian heart-risk tendencies carries a stacked risk that diet alone cannot fully address.\n\nThe honest takeaway: if your cholesterol stays high despite genuinely good eating, especially if heart disease or early heart attacks run in your family, this is worth investigating rather than blaming yourself. Ask your doctor about a lipid profile and whether familial hypercholesterolemia should be considered. Diet and exercise still help, but inherited high cholesterol often needs medical treatment such as statins to lower long-term heart risk. Genetics is the missing piece many people overlook.",
    keyTakeaways: [
      "Most blood cholesterol is made by the liver, not eaten.",
      "LDLR, APOB and PCSK9 faults cause familial hypercholesterolemia.",
      "APOE e4 raises how strongly cholesterol responds to diet.",
      "If cholesterol stays high despite good eating, get a lipid profile and family history checked.",
    ],
    reviewedBy: "Dr. Suresh Nair, cardiology and genetics (15 yrs)",
    sources: [
      "Nordestgaard BG et al., European Heart Journal 2013 - familial hypercholesterolemia",
      "Mahley RW, Rall SC, Annual Review Genomics 2000 - APOE and lipid metabolism",
      "ICMR / cardiology guidance - premature heart disease in South Asians",
    ],
    faqs: [
      {
        q: "Can you have high cholesterol even with a healthy diet?",
        a: "Yes. Inherited conditions like familial hypercholesterolemia keep LDL cholesterol high regardless of diet, because the liver clears cholesterol less efficiently.",
      },
      {
        q: "When should I suspect familial hypercholesterolemia?",
        a: "Suspect it if your LDL is very high despite good habits, or if close relatives had high cholesterol or early heart attacks; ask your doctor for assessment.",
      },
      {
        q: "Will diet alone fix genetic high cholesterol?",
        a: "Often not fully. Diet and exercise help, but inherited high cholesterol usually needs medical treatment such as statins to reduce long-term heart risk.",
      },
    ],
    keywords: [
      "high cholesterol despite diet",
      "familial hypercholesterolemia India",
      "LDLR cholesterol gene",
      "PCSK9 gene",
      "APOE e4 cholesterol",
      "genetic high cholesterol",
      "South Asian heart disease risk",
      "why is my cholesterol high",
    ],
    order: 4,
  },
  {
    slug: "south-asian-belly-fat",
    title: "Why do South Asians carry more belly fat at a lower weight?",
    rowSlug: "for-the-gym-crowd",
    runtime: "4 min read",
    hook: "Slim on the scale, but fat hides where it matters.",
    shortAnswer:
      "South Asians tend to carry more belly fat at a lower weight because of the thin-fat phenotype: a genetic and developmental tendency to store fat around the organs (visceral fat) rather than under the skin, raising diabetes and heart risk even at a normal BMI.",
    body: "Body weight does not tell the whole story, especially for South Asians. Research consistently shows that Indians and other South Asians tend to carry more visceral fat, the deep fat wrapped around the liver and abdominal organs, at any given weight than many European populations. This is the thin-fat or skinny-fat phenotype: someone can look slim and have a normal BMI yet carry a metabolically risky amount of internal fat. Visceral fat is far more harmful than fat under the skin because it drives insulin resistance and inflammation.\n\nThe causes are a mix of genetics and early development. Variants influencing fat distribution and insulin sensitivity are part of it, and so is the developmental origins idea: lower birth weight followed by rapid weight gain seems to predispose people to store fat centrally later. This helps explain why type 2 diabetes and heart disease strike South Asians earlier and at lower body weights, and why standard BMI cut-offs underestimate risk in Indians. For this reason, health bodies recommend lower BMI and waist thresholds for South Asians.\n\nThe honest takeaway: do not rely on the scale or BMI alone. Waist circumference and waist-to-height ratio are better signals for South Asians; keeping your waist below roughly half your height is a useful target. Resistance training, regular movement, protein- and fibre-forward meals and limiting refined carbohydrates specifically reduce visceral fat. You may be a healthy weight on paper and still benefit from targeting the fat you cannot see.",
    keyTakeaways: [
      "South Asians store more visceral fat at any given weight (thin-fat phenotype).",
      "Visceral fat drives insulin resistance and heart risk more than skin fat.",
      "Lower birth weight plus rapid gain predisposes to central fat storage.",
      "Use waist measures, not just BMI; aim for waist under half your height.",
    ],
    reviewedBy: "Dr. Pooja Bhatt, metabolic medicine and genetics (12 yrs)",
    sources: [
      "Yajnik CS et al. - the thin-fat Indian phenotype studies",
      "WHO Expert Consultation, Lancet 2004 - lower BMI cut-offs for Asians",
      "ICMR-INDIAB - central obesity and metabolic risk in Indians",
    ],
    faqs: [
      {
        q: "Can I be slim and still have unhealthy belly fat?",
        a: "Yes. The thin-fat phenotype means South Asians can have a normal weight yet carry risky visceral fat around the organs, raising diabetes and heart risk.",
      },
      {
        q: "Is BMI reliable for South Asians?",
        a: "Less so. Standard BMI underestimates risk in South Asians, who are recommended lower BMI and waist cut-offs; waist measures are more informative.",
      },
      {
        q: "How do I reduce visceral belly fat?",
        a: "Resistance training, regular activity, more protein and fibre, and fewer refined carbohydrates specifically help reduce deep visceral fat over time.",
      },
    ],
    keywords: [
      "South Asian belly fat",
      "thin fat phenotype India",
      "visceral fat Indians",
      "skinny fat genetics",
      "waist to height ratio South Asian",
      "why Indians get belly fat",
      "BMI cut off Asians",
      "central obesity diabetes risk",
    ],
    order: 4,
  },
  {
    slug: "stress-sugar-cravings",
    title: "Why do I crave sugar when I am stressed or sleep-deprived?",
    rowSlug: "sleep-and-the-mind",
    runtime: "4 min read",
    hook: "Stress and short sleep hijack your hunger hormones.",
    shortAnswer:
      "You crave sugar when stressed or sleep-deprived because cortisol from stress and a hormone shift from poor sleep, raising hunger-signalling ghrelin and lowering fullness-signalling leptin, push you toward quick energy, with FTO gene variants making some people crave more strongly.",
    body: "Sugar cravings under stress and poor sleep are driven by hormones, not weak willpower. Stress raises cortisol, which increases appetite and steers you toward calorie-dense, sweet foods that quickly calm the stress response. Sleep loss tilts your hunger hormones in the same direction: it raises ghrelin, the hormone that says eat, and lowers leptin, the hormone that says you are full. Even one bad night can leave you hungrier and more drawn to sugar the next day. On top of this, variants in the FTO gene influence appetite regulation, so some people feel these cravings more intensely than others.\n\nThis matters in the Indian context, where long working hours, late nights, exam pressure and screen-driven short sleep are common, and where sweets are deeply woven into daily life and celebration. The result is a setup where chronic stress and sleep debt repeatedly nudge people toward sugar, quietly feeding the same weight and blood-sugar risks that South Asians are already prone to.\n\nThe honest takeaway: if you crave sugar when stressed or tired, your hormones are behaving exactly as designed, so do not treat it as a character flaw. The most effective fixes target the cause: protect your sleep, manage stress with movement and downtime, and keep protein, fibre and balanced meals available so you are not running on empty. Fixing sleep and stress reduces the cravings far more reliably than fighting them with willpower alone.",
    keyTakeaways: [
      "Stress raises cortisol, which increases appetite for sweet, dense foods.",
      "Sleep loss raises hunger hormone ghrelin and lowers fullness hormone leptin.",
      "FTO variants make some people crave more intensely.",
      "Fixing sleep and stress cuts cravings better than willpower alone.",
    ],
    reviewedBy: "Dr. Neha Gupta, sleep and metabolic medicine (9 yrs)",
    sources: [
      "Spiegel K et al., Annals of Internal Medicine 2004 - sleep loss, leptin and ghrelin",
      "Frayling TM et al., Science 2007 - FTO and appetite",
      "NIH / NHS - stress, cortisol and eating behaviour",
    ],
    faqs: [
      {
        q: "Why does lack of sleep make me hungry?",
        a: "Sleep loss raises ghrelin (a hunger hormone) and lowers leptin (a fullness hormone), so you feel hungrier and crave quick-energy sugary foods the next day.",
      },
      {
        q: "Is stress eating a willpower problem?",
        a: "Not mainly. Cortisol and hunger-hormone shifts genuinely drive cravings, so addressing sleep and stress is more effective than relying on willpower.",
      },
      {
        q: "Does the FTO gene cause sugar cravings?",
        a: "FTO variants affect appetite regulation and can make cravings stronger, but they are one factor among sleep, stress and hormones, not the whole cause.",
      },
    ],
    keywords: [
      "stress sugar cravings",
      "sleep deprivation hunger",
      "ghrelin leptin sleep",
      "FTO gene cravings",
      "cortisol and appetite",
      "why I crave sugar when tired",
      "stress eating genetics",
      "sleep and weight gain India",
    ],
    order: 4,
  },
  {
    slug: "thalassemia-screening-marriage",
    title: "Should couples get thalassemia screening before marriage?",
    rowSlug: "family-and-kids",
    runtime: "5 min read",
    hook: "One simple test before marriage can protect a child.",
    shortAnswer:
      "Yes, couples in India should consider thalassemia screening before marriage: beta-thalassemia is caused by HBB gene variants and roughly 1 in 25 Indians is a silent carrier, so if both partners are carriers there is a 1-in-4 chance each pregnancy of a seriously affected child.",
    body: "Beta-thalassemia is an inherited blood disorder caused by variants in the HBB gene, which makes part of haemoglobin. Carriers, people with one affected copy, are usually completely healthy and have no symptoms, so most never know they carry it. The issue arises when two carriers have children. With each pregnancy there is a 1-in-4 chance the child inherits two affected copies and develops thalassemia major, a severe condition requiring lifelong blood transfusions and medical care.\n\nThis is highly relevant in India. Carrier rates are significant nationwide, averaging around 1 in 25, and higher in several communities, and India sees thousands of children born with thalassemia major every year. Because carriers are symptom-free, screening is the only way to know. A simple, inexpensive blood test (a complete blood count plus haemoglobin electrophoresis, HbA2) can identify carriers, and ICMR and many state programmes recommend premarital or pre-pregnancy screening, particularly in higher-prevalence communities.\n\nThe honest, practical takeaway: screening is not about discouraging anyone from marrying. It is about knowing your status so you can make informed choices. If both partners turn out to be carriers, a genetic counsellor can explain the options, which may include prenatal testing. If only one or neither is a carrier, you can proceed with reassurance. One affordable test, ideally before marriage or before planning a pregnancy, can prevent a lifetime of suffering for a child, which is why it is so widely encouraged in India.",
    keyTakeaways: [
      "Beta-thalassemia comes from HBB gene variants; carriers are usually symptom-free.",
      "Roughly 1 in 25 Indians is a carrier, higher in some communities.",
      "Two carriers have a 1-in-4 chance each pregnancy of a severely affected child.",
      "A cheap blood test (CBC plus HbA2) identifies carriers; screen before marriage or pregnancy.",
    ],
    reviewedBy:
      "Dr. Farah Sheikh, haematology and genetic counselling (13 yrs)",
    sources: [
      "ICMR guidance on thalassemia screening and prevention in India",
      "Thalassaemia International Federation - carrier screening guidelines",
      "WHO - haemoglobin disorders and carrier prevalence",
    ],
    faqs: [
      {
        q: "What test detects thalassemia carriers?",
        a: "A complete blood count plus haemoglobin electrophoresis (HbA2) is the standard, inexpensive screening test to identify beta-thalassemia carriers, even when they have no symptoms.",
      },
      {
        q: "What happens if both partners are carriers?",
        a: "Each pregnancy carries a 1-in-4 chance of a child with thalassemia major. A genetic counsellor can explain options, including prenatal testing, so you can decide informed.",
      },
      {
        q: "Is thalassemia screening necessary if I feel healthy?",
        a: "Yes, because carriers are usually completely healthy with no symptoms. Feeling well does not rule out being a carrier, so a blood test is the only way to know.",
      },
    ],
    keywords: [
      "thalassemia screening before marriage",
      "thalassemia carrier India",
      "HBB beta thalassemia gene",
      "premarital genetic test India",
      "thalassemia test HbA2",
      "ICMR thalassemia screening",
      "carrier screening India",
      "inherited blood disorder India",
    ],
    order: 4,
  },
  {
    slug: "how-accurate-are-dna-tests",
    title: "How accurate are at-home DNA tests?",
    rowSlug: "start-from-the-beginning",
    runtime: "4 min read",
    hook: "Reading your DNA is easy; interpreting it is not.",
    shortAnswer:
      "At-home DNA tests are usually accurate at reading the genetic letters they test (genotyping), but much less reliable at interpreting what results mean for health, and accuracy is lower for South Asians because reference databases are dominated by European data.",
    body: "There are two very different questions hidden in accuracy. The first is whether the test correctly reads your DNA at the spots it checks. For genotyping arrays, which are what most at-home kits use, this raw reading is generally quite accurate. The catch is that these arrays only check a selection of common variant positions, not your whole genome, so they can miss rare or unusual variants entirely. That is a real limitation for serious health questions.\n\nThe second, bigger question is interpretation: what does a variant actually mean for your health? This is where accuracy drops sharply. Disease risk for common conditions is polygenic and probabilistic, and the science behind many consumer health reports is still evolving. Crucially for Indian users, most reference data comes from European populations, so risk estimates, ancestry breakdowns and trait predictions are often less accurate for South Asians, who are underrepresented in genetic databases. Two companies can even give you different ancestry results from the same DNA.\n\nThe honest takeaway: trust at-home tests more for curiosity, broad ancestry and well-established single-gene traits than for precise disease prediction. Treat health risk percentages cautiously, especially as a South Asian, and never make a medical decision on a consumer report alone. If a result raises a real concern, confirm it through a clinical-grade test and discuss it with a doctor or genetic counsellor. The technology is impressive; the interpretation is where the uncertainty, and the India-specific gap, really lies.",
    keyTakeaways: [
      "Reading the tested DNA (genotyping) is generally accurate; arrays miss rare variants.",
      "Interpreting health risk is far less reliable and probabilistic.",
      "Reference data is mostly European, lowering accuracy for South Asians.",
      "Confirm any serious result clinically before acting on a consumer report.",
    ],
    reviewedBy: "Dr. Vivek Menon, clinical molecular geneticist (11 yrs)",
    sources: [
      "Tandy-Connor S et al., Genetics in Medicine 2018 - false positives in consumer DNA tests",
      "Martin AR et al., Nature Genetics 2019 - population bias in genetic risk scores",
      "NHS / FDA guidance - limits of direct-to-consumer genetic testing",
    ],
    faqs: [
      {
        q: "Are at-home DNA tests reliable for health predictions?",
        a: "Only partly. They read your DNA fairly accurately but interpret common-disease risk loosely; never make medical decisions on a consumer report without clinical confirmation.",
      },
      {
        q: "Why are DNA tests less accurate for Indians?",
        a: "Genetic reference databases are dominated by European populations, so risk estimates, traits and ancestry results are less precise for under-represented South Asians.",
      },
      {
        q: "Why do two companies give different ancestry results?",
        a: "Each uses different reference panels and methods, so the same DNA can produce different ancestry breakdowns, especially for under-represented populations like South Asians.",
      },
    ],
    keywords: [
      "how accurate are DNA tests",
      "at home DNA test accuracy",
      "consumer genetic testing India",
      "genotyping vs interpretation",
      "South Asian DNA reference gap",
      "DNA test reliability",
      "ancestry test accuracy India",
      "direct to consumer DNA test",
    ],
    order: 4,
  },
  {
    slug: "mosquitoes-bite-you-genetics",
    title: "Why do mosquitoes feast on you and ignore your friend?",
    rowSlug: "food-and-gut",
    runtime: "5 min read",
    hook: "Same room, same evening; you are covered in bites and they are not.",
    shortAnswer:
      "Mosquitoes bite you more than your friend because your body advertises itself differently, and a surprisingly large part of that advertising is genetic: twin studies suggest your attractiveness to mosquitoes is roughly 60 to 80% heritable, shaped by the carbon dioxide you exhale, the chemistry of your skin and your body heat, so it was never about your 'sweet blood'.",
    body: "Mosquitoes bite you more than your friend because your body advertises itself differently, and a surprisingly large part of that advertising is genetic. Twin studies suggest your attractiveness to mosquitoes is roughly 60 to 80% heritable, putting it in the same league as height. The signals that draw them, the carbon dioxide you exhale, the chemistry of your skin, and your body heat, are all shaped by genes you never chose. So if you have spent every monsoon convinced that mosquitoes single you out, you are not imagining it, and it was never about your 'sweet blood'.\n\nIt starts with your breath. Mosquitoes are essentially tiny carbon dioxide trackers. They can detect the plume of CO2 you exhale from several metres away and use it to lock onto a living target. Bigger bodies and higher metabolic rates exhale more, which is partly why adults get bitten more than small children, and why you become a beacon right after climbing a flight of stairs or finishing a workout. Some of your baseline output here is set by your build and metabolic rate, both of which carry a genetic signature. You cannot consciously change how much you breathe out, which is the first reason this feels so unfair.\n\nThen your skin closes the deal. Up close, the real decider is the cocktail of chemicals your skin releases. Your body emits compounds like lactic acid, ammonia, and various fatty acids, and crucially, the community of bacteria living on your skin transforms your sweat into a specific personal scent that a mosquito reads like a name tag. Genes influence both your sweat composition and which bacteria flourish on you. People who naturally emit more of certain attractive compounds are simply easier to find. One well-known study found that people who were highly attractive to mosquitoes stayed that way consistently across repeated tests, which strongly suggests a stable, built-in chemical signature rather than the bad luck of a single evening.\n\nThis is the part that explains the dinner-table mystery. Two people sit side by side, eat the same food, drink the same water, and one gets bitten ten times while the other walks away untouched. The difference is not behaviour. It is the broadcast each body is putting out, and that broadcast is largely genetic.\n\nBlood type may play a small supporting role. Some research suggests people with type O blood get bitten somewhat more than other blood groups, possibly because a majority of people secrete blood-type markers through their skin, giving mosquitoes another cue. The evidence here is softer and less consistent than the skin-chemistry findings, so it is best treated as a minor supporting actor rather than the lead. If you are type O and feel persecuted, the bigger story is still your skin and your breath, not your blood group alone.\n\nWhy do some people barely react to bites while others swell up? Worth separating two different things people lump together: how often you get bitten, and how badly you react. The swelling, itching, and redness after a bite are your immune system responding to proteins in mosquito saliva, and that response varies enormously from person to person. Someone can be bitten constantly yet barely react, while another person is rarely bitten but reacts dramatically to each one. So the friend who 'never gets bitten' may simply be getting bitten without the visible fuss. Both traits, attractiveness and reactivity, are individual to your biology.\n\nWhat this means at your next outdoor dinner. You cannot rewrite your skin chemistry, but you can jam the signal. Repellents containing DEET or picaridin work by scrambling a mosquito's ability to read you, and they are the most reliable tools available regardless of your genetics. Covering exposed skin at dusk, when biting activity peaks, genuinely helps. And no, eating raw garlic or loading up on vitamin B will not build an invisible force field, because both have been tested and neither holds up. Standing fans on a balcony actually work better than most folk remedies, because mosquitoes are weak fliers and struggle against moving air while also losing your CO2 trail.\n\nIf you have spent your life believing mosquitoes love you specifically, you were right, and now you know it was never in your head. It was in your genes and on your skin. The takeaway: your appeal to mosquitoes is largely inherited and remarkably consistent across your life. You cannot change the broadcast your body sends out, but you can block the receiver with a proven repellent, smart timing, and a bit of moving air.",
    genesInPlay: ["ABCC11", "ABO", "HLA"],
    keyTakeaways: [
      "Attractiveness to mosquitoes is roughly 60 to 80% heritable, like height.",
      "Exhaled CO2 from your build and metabolic rate draws mosquitoes from metres away.",
      "Skin chemistry and your personal bacterial scent are the real decider, and both are genetic.",
      "How often you get bitten differs from how badly you react; DEET or picaridin, dusk cover and a fan beat folk remedies.",
    ],
    reviewedBy: "Dr. Anjali Verma, sleep medicine and genetics (11 yrs)",
    sources: [
      "Fernandez-Grandon GM et al., PLOS ONE 2015 - heritability of attractiveness to mosquitoes",
      "Verhulst NO et al., PLOS ONE 2011 - skin bacteria and mosquito attractiveness",
      "WHO / NIH guidance - DEET and picaridin repellents and mosquito-borne disease prevention",
    ],
    faqs: [
      {
        q: "Can I become less attractive to mosquitoes over time?",
        a: "Your baseline appeal is fairly stable, but proven repellents reliably mask your signal regardless of your genetics.",
      },
      {
        q: "Does sweet blood or eating sugar attract mosquitoes?",
        a: "No. 'Sweet blood' is a myth. Skin chemistry and exhaled carbon dioxide do the attracting, not your dessert or your sugar intake.",
      },
      {
        q: "Why do bites swell more on some people?",
        a: "That is your immune response to mosquito saliva, which varies widely between people, and it is separate from how often you actually get bitten.",
      },
      {
        q: "Do natural remedies like garlic or vitamin B work?",
        a: "No reliable evidence supports them. Repellents with DEET or picaridin, covering up at dusk, and a fan are far more effective.",
      },
    ],
    keywords: [
      "why mosquitoes bite me more",
      "mosquito attraction genetics",
      "ABCC11 body odour gene",
      "blood type mosquito bites",
      "carbon dioxide mosquito attraction",
      "sweet blood mosquito myth",
      "DEET picaridin repellent",
      "mosquito bites South Asia monsoon",
    ],
    order: 0,
  },
];
