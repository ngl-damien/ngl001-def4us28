import { useState, useEffect, useRef } from "react";

const IMAGES = {
  "cover_a": `${import.meta.env.BASE_URL}images/cover_a.jpg`,
  "cover_b": `${import.meta.env.BASE_URL}images/cover_b.jpg`,
  "p2": `${import.meta.env.BASE_URL}images/p2.jpg`,
  "p3": `${import.meta.env.BASE_URL}images/p3.jpg`,
  "p4": `${import.meta.env.BASE_URL}images/p4.jpg`,
  "p5": `${import.meta.env.BASE_URL}images/p5.jpg`,
  "earth_5r": `${import.meta.env.BASE_URL}images/earth_5r.jpg`,
  "s537": `${import.meta.env.BASE_URL}images/s537.jpg`,
  "featherstone_shift": `${import.meta.env.BASE_URL}images/featherstone_shift.jpg`,
  "romeo": `${import.meta.env.BASE_URL}images/romeo.jpg`,
  "arbitration": `${import.meta.env.BASE_URL}images/arbitration.jpg`,
  "p13": `${import.meta.env.BASE_URL}images/p13.jpg`,
  "p10": `${import.meta.env.BASE_URL}images/p10.jpg`,
  "p15": `${import.meta.env.BASE_URL}images/p15.jpg`,
  "p18": `${import.meta.env.BASE_URL}images/p18.jpg`,
  "p19": `${import.meta.env.BASE_URL}images/p19.jpg`,
  "p20": `${import.meta.env.BASE_URL}images/p20.jpg`,
  "p23": `${import.meta.env.BASE_URL}images/p23.jpg`,
  "p24": `${import.meta.env.BASE_URL}images/p24.jpg`,
  "p25": `${import.meta.env.BASE_URL}images/p25.jpg`,
  "p28": `${import.meta.env.BASE_URL}images/p28.jpg`,
  "p29": `${import.meta.env.BASE_URL}images/p29.jpg`,
  "p30": `${import.meta.env.BASE_URL}images/p30.jpg`,
  "p33": `${import.meta.env.BASE_URL}images/p33.jpg`,
  "p34": `${import.meta.env.BASE_URL}images/p34.jpg`,
  "p35": `${import.meta.env.BASE_URL}images/p35.jpg`,
  "p38": `${import.meta.env.BASE_URL}images/p38.jpg`,
  "p39": `${import.meta.env.BASE_URL}images/p39.jpg`,
  "p40": `${import.meta.env.BASE_URL}images/p40.jpg`,
};

// ─── DATA ────────────────────────────────────────────────────────────────────

const ACTS = [
  { id: "cold-open", label: "COLD OPEN", time: "0:00–1:30", domain: null },
  { id: "title-sequence", label: "TITLE SEQUENCE", time: "1:30–2:00", domain: null },
  { id: "act1", label: "ACT I: LEGAL LABYRINTH", time: "2:00–5:30", domain: "LEGAL" },
  { id: "act2", label: "ACT II: CIVIC TRAP", time: "5:30–8:30", domain: "CIVIC" },
  { id: "act3", label: "ACT III: OFFICIAL MAZE", time: "8:30–11:30", domain: "CIVIL/OFFICIAL" },
  { id: "act4", label: "ACT IV: END-USER ILLUSION", time: "11:30–14:00", domain: "END-USER" },
  { id: "top3", label: "TOP 3 BLINDSPOTS", time: "14:00–16:30", domain: "ACTIVATION" },
  { id: "outro", label: "OUTRO", time: "16:30–17:00", domain: null },
];

const MANIFESTO = {
  "title": "DEF4US'28 UNIFIED MANIFESTO",
  "author": "Damien Edward Featherstone",
  "modules": [
    {
      "id": "MODULE 01",
      "title": "THE FAMILY COURT PROTECTION ACT",
      "content": "A Special Federal Family Court where judges are legally required to ensure pro se parents fully understand their rights. No relinquishment valid unless signed 72 hours prior before an independent notary and two neutral witnesses. No child may be held under a fictitious name.",
      "case": "Case No. 2020-JC-000046"
    },
    {
      "id": "MODULE 02",
      "title": "THE AMERICAN LEARNING LIBERATION ACT",
      "content": "American Learning Liberation Compounds: Artisan Mastery, Trade Mastery, and Autodidactic Learning Centers under one roof. Mastery-based progression, mentored, not standardized."
    },
    {
      "id": "MODULE 03",
      "title": "THE TREASURY TRANSPARENCY BLOCKCHAIN INITIATIVE",
      "content": "A United States Digital Dollar (TTT) pegged 1:1 with the physical dollar on a public immutable blockchain ledger. Every transaction permanently and publicly recorded in real time."
    },
    {
      "id": "MODULE 04",
      "title": "THE UNIVERSAL DIGNITY STIPEND",
      "content": "A monthly payment in TTT delivered directly to the digital wallet of every registered American. No means-testing, no gatekeeping. Tethered to baseline caloric and shelter costs."
    },
    {
      "id": "MODULE 05",
      "title": "THE RIGHTS OF THE RESIDENTIALLY CHALLENGED ACT",
      "content": "Deeded Housing: Repurposing underutilized federal land and buildings into permanent modular residential property. Assets deeded directly to the person, non-lienable."
    }
  ]
};

const SCENES = [
  {
    id: "earth_5r", act: "cold-open", pg: null,
    title: "SIGNAL INTERCEPT — EARTH-5R",
    image: "earth_5r",
    caption: "RECOVERY LOG — EARTH-5R — THE SIGNAL DIDN'T LEAK. IT WAS SENT.",
    dialogue: [
      { speaker: "MTF PSI-7 LOG", text: "At approximately [REDACTED], Signal Interception Array 7 detected an anomalous broadcast signal originating from outside baseline reality." },
      { speaker: "DR. [REDACTED]", text: "The signal didn't leak. It was sent. And given that Featherstone apparently produced this on a broken phone from a tent, I'm forced to conclude that either the Fifth Realm has infrastructure we don't understand — or Featherstone himself is the infrastructure." },
    ],
    smallprint: null,
  },
  {
    id: "s537", act: "cold-open", pg: null,
    title: "537 AGREEMENTS",
    image: "s537",
    caption: "YOU CLICKED 'I AGREE' 537 TIMES LAST YEAR. YOU DIDN'T READ A SINGLE ONE.",
    dialogue: [
      { speaker: "DAMIEN (V.O.)", text: "You clicked 'I Agree' five hundred and thirty-seven times last year. Five hundred and thirty-seven legally binding contracts. You didn't read a single one." },
      { speaker: "DAMIEN (V.O.)", text: "But here's the thing most people never think about — it's not just online. You've been agreeing to things since the day you were born. Your parents signed your birth certificate. That was agreement number one. Your Social Security number? Agreement number two. And it never stopped." },
      { speaker: "DAMIEN (V.O.)", text: "Welcome to America. You've got problems. And today... we're going to count every single one. My name is Damien Featherstone. I'm a homeless juggalo on house arrest. I've been reading the fine print for twenty-four years. And I'm about to show you what I found." },
    ],
    smallprint: null,
  },
  {
    id: "cover_a", act: "cold-open", pg: null,
    title: "AMERICA'S GOT PROBLEMS — NGL-001",
    image: "cover_a",
    caption: "NGL-001 / NO GAS LABS / BY DAMIEN FEATHERSTONE",
    dialogue: [
      { speaker: "TITLE CARD", text: "AMERICA'S GOT PROBLEMS" },
      { speaker: "SUBTITLE", text: "Season 1, Episode 1: THE FINE PRINT OF BEING ALIVE" },
      { speaker: "RECOVERY NOTE — FICTION/SATIRE", text: "The Earth-5R (The Fifth Realm) anomalous-media premise is fictional satire. Director of Record: Damien Featherstone. No budget. All heart." },
    ],
    smallprint: null,
  },
  {
    id: "p2", act: "act1", pg: 2,
    title: "THE REVIVAL TENT",
    image: "p2",
    caption: "DAMIEN FEATHERSTONE. SERVANT. SPEAKER. TROUBLEMAKER.",
    dialogue: [
      { speaker: "DAMIEN", text: "You wake up. You check your phone. You have no idea what you've already agreed to." },
      { speaker: "CAPTION", text: "God Bless The Troubled." },
    ],
    smallprint: null,
  },
  {
    id: "p3", act: "act1", pg: 3,
    title: "TERMS OF SERVICE",
    image: "p3",
    caption: "TERMS OF SERVICE. NOBODY READS THEM. EVERYONE AGREES TO THEM.",
    dialogue: [
      { speaker: "DAMIEN", text: "Let's start with the obvious one. Terms of Service. You know — that thing you scroll past faster than you scroll past a GoFundMe you don't want to donate to." },
    ],
    smallprint: "The average Terms of Service agreement is 7,500 words long. Apple's is over 19,000 words. That's longer than Romeo and Juliet. And nobody's reading Shakespeare either, but at least Shakespeare didn't include a mandatory binding arbitration clause.",
  },
  {
    id: "romeo", act: "act1", pg: 4,
    title: "19,000 WORDS",
    image: "romeo",
    caption: "THE AVERAGE TERMS OF SERVICE IS 7,500 WORDS. APPLE'S IS OVER 19,000 WORDS. THAT'S LONGER THAN ROMEO AND JULIET.",
    dialogue: [
      { speaker: "DAMIEN #1", text: "Terms of Service are legally binding contracts. The average person would need 76 work days per year just to read the privacy policies they encounter. Seventy-six days. That's more vacation than any of us will ever get." },
    ],
    smallprint: "76 work days per year. That's more vacation than any of us will ever get.",
  },
  {
    id: "p4", act: "act1", pg: 5,
    title: "26,000 WORDS",
    image: "p4",
    caption: "THE AVERAGE TERMS OF SERVICE IS 26,000 WORDS. THE AVERAGE PERSON SPENDS 6 SECONDS READING THEM. IGNORANCE IS NOT CONSENT.",
    dialogue: [
      { speaker: "DAMIEN #2", text: "Mandatory binding arbitration. Found in 81 percent of the top 100 consumer-facing companies. You waived your right to a trial by jury. The Seventh Amendment? Gone. You clicked it away between checking your email and ordering dinner." },
      { speaker: "DAMIEN #3", text: "Class action waivers. Buried inside those arbitration clauses. You cannot join other consumers in a lawsuit, even when millions of people are affected by the same scam. They isolated you. Legally. And you helped them do it." },
    ],
    smallprint: null,
  },
  {
    id: "arbitration", act: "act1", pg: 6,
    title: "MANDATORY BINDING ARBITRATION",
    image: "arbitration",
    caption: "MANDATORY BINDING ARBITRATION. FOUND IN 81% OF TOP 100 CONSUMER COMPANIES. THE SEVENTH AMENDMENT? GONE.",
    dialogue: [
      { speaker: "DAMIEN #4", text: "EULAs. You don't own the software you paid for. You license it. And that license? They can revoke it whenever they want." },
      { speaker: "DAMIEN #5", text: "Unilateral modification clauses. The company can change the terms at any time. Your continued use equals acceptance. They moved the goalposts and called it an update." },
    ],
    smallprint: "Non-disparagement. Liability caps. Forum selection. Jury trial waivers. Auto-renewal. Your continued use equals acceptance.",
  },
  {
    id: "p5", act: "act1", pg: 7,
    title: "FIVE AGREEMENTS",
    image: "p5",
    caption: "THAT'S FIVE AGREEMENTS. FIVE LEGALLY BINDING CONTRACTS. AND YOU HAVEN'T EVEN LEFT YOUR BEDROOM.",
    dialogue: [
      { speaker: "DAMIEN #11-12", text: "When you post on social media, you grant a perpetual, worldwide, royalty-free license to your content. Some platforms claim derivative work rights — they take what you made and make something new. Your art. Your words. Your face. Licensed. For free. Forever." },
      { speaker: "DAMIEN", text: "That's twenty-five legally binding agreements you didn't know you made. And we haven't even left the internet yet. Stay with me." },
    ],
    smallprint: "Perpetual. Worldwide. Royalty-free. Your content. Their license. Forever.",
  },
  {
    id: "p10", act: "act1", pg: 10,
    title: "25 LEGAL AGREEMENTS",
    image: "p10",
    caption: "THAT'S TWENTY-FIVE LEGALLY BINDING AGREEMENTS YOU DIDN'T KNOW YOU MADE. AND WE HAVEN'T EVEN LEFT THE INTERNET YET.",
    dialogue: [
      { speaker: "DAMIEN", text: "That's twenty-five legally binding agreements you didn't know you made. And we haven't even left the internet yet. Stay with me." },
    ],
    smallprint: null,
  },
  {
    id: "p13", act: "act1", pg: 13,
    title: "ACCELERATION",
    image: "p13",
    caption: "MISS ONE PAYMENT AND THE ENTIRE BALANCE BECOMES DUE. CROSS-DEFAULT TRIGGERS ALL OTHER AGREEMENTS.",
    dialogue: [
      { speaker: "DAMIEN #21", text: "Acceleration — miss one mortgage payment and the entire balance becomes due." },
      { speaker: "DAMIEN #22", text: "Cross-default triggers all other agreements. Default on one — they all fall." },
    ],
    smallprint: "Trigger. Acceleration. Cross-default.",
  },
  {
    id: "p15", act: "act2", pg: 15,
    title: "ACT II: THE CIVIC TRAP",
    image: "p15",
    caption: "NOW LET'S TALK ABOUT THE AGREEMENTS YOU MADE JUST BY BEING AMERICAN. NOBODY ASKED YOU.",
    dialogue: [
      { speaker: "DAMIEN", text: "Now let's talk about the agreements you made just by being American. Nobody asked you. Nobody handed you a contract. But you're bound all the same." },
      { speaker: "DAMIEN #26", text: "The social contract. By living in society, you implicitly agree to its governance. Locke, Rousseau, Hobbes wrote about it. Your kindergarten teacher enforced it. You never signed anything." },
      { speaker: "DAMIEN #27", text: "Implied consent laws. In all fifty states — ALL fifty — accepting a driver's license means you've already consented to chemical testing if suspected of DUI. Blood, breath, urine. You agreed when you smiled for that photo." },
    ],
    smallprint: "Selective Service: mandatory. Failure to register: felony. Five years. $250,000 fine.",
  },
  {
    id: "p18", act: "act2", pg: 18,
    title: "EMINENT DOMAIN",
    image: "p18",
    caption: "EMINENT DOMAIN. CIVIL ASSET FORFEITURE. YOUR PROPERTY. THEIR DECISION.",
    dialogue: [
      { speaker: "DAMIEN #32", text: "Eminent domain — government takes property for 'public use.'" },
      { speaker: "DAMIEN #33", text: "Civil asset forfeiture — $3.3 billion seized in 2019 without charges." },
    ],
    smallprint: "$3.3 billion seized in 2019. Without charges.",
  },
  {
    id: "p19", act: "act2", pg: 19,
    title: "HOA COVENANTS",
    image: "p19",
    caption: "HOA COVENANTS RUN WITH THE LAND. YOU'RE BOUND BY RULES YOU NEVER VOTED ON.",
    dialogue: [
      { speaker: "DAMIEN #39", text: "HOA covenants run with the land. Thousands of municipal codes govern grass height to fence color." },
      { speaker: "VIOLATION", text: "Grass 0.3 inches too tall. Fine: $150." },
    ],
    smallprint: "Freedom has footnotes.",
  },
  {
    id: "p20", act: "act2", pg: 20,
    title: "SMALL BUSINESS DROWNING",
    image: "p20",
    caption: "PUBLIC ACCOMMODATION LAWS ACTIVATE WHEN YOU OPEN A BUSINESS.",
    dialogue: [
      { speaker: "DAMIEN #41", text: "Public accommodation laws activate when you open a business. Environmental regulations restrict private land. Noise ordinances limit when you can exist loudly." },
    ],
    smallprint: "ADA compliance. Environmental regulations. Noise ordinances. Pet licensing. School enrollment requirements.",
  },
  {
    id: "p23", act: "act3", pg: 23,
    title: "MEDICAL DEBT",
    image: "p23",
    caption: "MEDICAL DEBT IS THE #1 CAUSE OF BANKRUPTCY IN AMERICA. SURPRISE BILLS: 1 IN 4 AMERICANS.",
    dialogue: [
      { speaker: "DAMIEN", text: "Surprise medical bills affect 1 in 4 Americans. Average: $1,000–$5,000 per incident. Medical debt is the #1 cause of bankruptcy in America." },
      { speaker: "DAMIEN", text: "Your insurance company can deny claims. Providers bill separately. Hospitals can place liens on your home." },
    ],
    smallprint: "DENIED. Prior authorization required. Lifetime maximum.",
  },
  {
    id: "p24", act: "act3", pg: 24,
    title: "30-YEAR MORTGAGE",
    image: "p24",
    caption: "A 30-YEAR MORTGAGE MEANS 30 YEARS OF PAYMENTS. ADJUSTABLE RATES CAN SPIKE. ONE MISSED PAYMENT AND THE ENTIRE BALANCE IS DUE.",
    dialogue: [
      { speaker: "DAMIEN", text: "30-year mortgages mean decades of payments. Adjustable rates can spike. Prepayment penalties trap you in the loan. One missed payment triggers acceleration." },
    ],
    smallprint: "Amortization. Interest-only period. Adjustable rate. Prepayment penalty. Acceleration clause. DUE IN FULL.",
  },
  {
    id: "p25", act: "act3", pg: 25,
    title: "45 AGREEMENTS",
    image: "p25",
    caption: "THAT'S FORTY-FIVE AGREEMENTS. FORTY-FIVE LEGALLY BINDING CONTRACTS YOU MADE WITHOUT READING. WITHOUT UNDERSTANDING. WITHOUT CHOICE.",
    dialogue: [
      { speaker: "DAMIEN", text: "That's forty-five legally binding contracts you made without reading. Without understanding. Without choice. And we're just getting started." },
    ],
    smallprint: "Employment. Rental. Insurance. Utilities. Apps. Subscriptions. Streaming. Cloud storage. And we're just getting started.",
  },
  {
    id: "p28", act: "act4", pg: 28,
    title: "APP PERMISSIONS",
    image: "p28",
    caption: "EVERY APP YOU INSTALL REQUIRES YOU TO GRANT PERMISSIONS. THEY'RE HARVESTING YOUR DATA.",
    dialogue: [
      { speaker: "DAMIEN #72", text: "App permissions give continuous surveillance. Camera, mic, location — continuous." },
      { speaker: "ACCEPT ALL", text: "By accepting, you consent to data collection, tracking, and sharing with third parties." },
    ],
    smallprint: "Camera. Microphone. Location. Contacts. Health data. Financial data. And more...",
  },
  {
    id: "p29", act: "act4", pg: 29,
    title: "BIOMETRIC SURVEILLANCE",
    image: "p29",
    caption: "BIOMETRIC DATA IS COLLECTED WITHOUT CONSENT. STORED INDEFINITELY. SHARED BETWEEN AGENCIES.",
    dialogue: [
      { speaker: "DAMIEN", text: "Facial recognition, fingerprints, iris scans, voice prints, gait analysis — all collected without consent. Stored indefinitely. Shared between agencies. There's no regulation. There's no oversight." },
    ],
    smallprint: "Facial recognition. Fingerprint scan. Iris scan. Voice print. Gait analysis. Government databases. Corporate databases. Law enforcement.",
  },
  {
    id: "p30", act: "act4", pg: 30,
    title: "FEES GENERATE FEES",
    image: "p30",
    caption: "FEES GENERATE FEES. BANKS CHARGE OVERDRAFT FEES ON OVERDRAFT FEES. THEY PROFIT FROM YOUR POVERTY.",
    dialogue: [
      { speaker: "DAMIEN", text: "Banks charge overdraft fees on overdraft fees. They reorder your transactions to maximize overdrafts. They profit from your poverty. Not a glitch. A game plan." },
    ],
    smallprint: "Convenience fee $35. Processing fee $29. Administrative fee $25. Late fee $39. Returned check fee $45. Overdraft fee $38. FEE GENERATED. FEE GENERATED. FEE GENERATED.",
  },
  {
    id: "p33", act: "act4", pg: 33,
    title: "YOUR IDENTITY IS NOT YOURS",
    image: "p33",
    caption: "YOUR DATA IS COMMODIFIED. IT'S SOLD. IT'S TRADED. IT'S USED AGAINST YOU.",
    dialogue: [
      { speaker: "DAMIEN", text: "Your social security number, credit score, criminal record, employment history, financial history, and medical history are all commodified and sold." },
    ],
    smallprint: "No Gas Labs. Warehouse Associate. Gig Worker. Freelance Artist. Credit score: 612. FAIR.",
  },
  {
    id: "p34", act: "act4", pg: 34,
    title: "VOTING IS RESTRICTED",
    image: "p34",
    caption: "VOTING IS YOUR RIGHT. BUT IT'S ALSO RESTRICTED. THE SYSTEM MAKES IT HARD TO VOTE.",
    dialogue: [
      { speaker: "DAMIEN #34b", text: "Voter ID laws. Registration deadlines. Polling place closures. Provisional ballots. Ballot rejection. The system makes it hard to vote." },
    ],
    smallprint: "Voter ID required. Registration deadline. Polling place closed. Provisional ballot. Ballot rejection.",
  },
  {
    id: "p35", act: "act4", pg: 35,
    title: "YOU CAN'T SUE",
    image: "p35",
    caption: "YOU CAN'T SUE. YOU CAN'T APPEAL. YOU CAN'T EVEN GET YOUR DAY IN COURT. THE SYSTEM IS RIGGED AGAINST YOU. AND THAT'S BY DESIGN.",
    dialogue: [
      { speaker: "DAMIEN", text: "You can't sue. You can't appeal. You can't even get your day in court. The system is rigged against you. And that's by design." },
    ],
    smallprint: "Arbitration. Forced mediation. Mandatory settlement conferences. Class action waivers. Forum selection clauses.",
  },
  {
    id: "featherstone_shift", act: "top3", pg: null,
    title: "THE FEATHERSTONE SHIFT",
    image: "featherstone_shift",
    caption: "PERMANENT COGNITIVE RESTRUCTURING. I CAN'T UNSEE IT.",
    dialogue: [
      { speaker: "DAMIEN", text: "Alright. We just covered eighty items in the fictional 100-entry index. But these last three? These are the ones that keep me up at night. And I've had twenty-four years of nights to think about them." },
    ],
    smallprint: null,
  },
  {
    id: "p38", act: "top3", pg: 38,
    title: "#3: CONSTRUCTIVE NOTICE",
    image: "p38",
    caption: "YOU HAVE POWER. YOU CAN NEGOTIATE. YOU CAN REFUSE UNFAIR TERMS. YOU CAN DEMAND TRANSPARENCY.",
    dialogue: [
      { speaker: "DAMIEN — TOP 3, #3", text: "Constructive notice. Once a law is published — any federal register, any state code, any municipal ordinance — you are legally presumed to know it. Ignorance of the law is not a defense. Over 300,000 federal regulations alone. You are legally bound by millions of pages no human could read in a lifetime. You agreed to all of it. Just by being here." },
    ],
    smallprint: "300,000 federal regulations. Tens of thousands of state statutes per state. Thousands of municipal codes per city.",
  },
  {
    id: "p39", act: "top3", pg: 39,
    title: "#2: UNCONSCIONABILITY",
    image: "p39",
    caption: "LEARN YOUR RIGHTS. UNDERSTAND THE SYSTEM. TEACH OTHERS. KNOWLEDGE IS POWER. IGNORANCE IS EXPENSIVE.",
    dialogue: [
      { speaker: "DAMIEN — TOP 3, #2", text: "You might think if a contract is really unfair, a court throws it out. Wrong. Unconscionability requires proving BOTH procedural AND substantive unconscionability simultaneously. Courts almost never find both. The deck wasn't just stacked. The deck was designed by the house. And the house always wins. Unless you stop playing their game." },
    ],
    smallprint: "Consumer rights. Legal literacy. Financial literacy. Digital privacy. Knowledge is power.",
  },
  {
    id: "p40", act: "top3", pg: 40,
    title: "#1: THE METADATA COMPOSITE IDENTITY",
    image: "p40",
    caption: "AMERICA'S GOT PROBLEMS. BUT AMERICA IS PEOPLE. AND PEOPLE CAN CHANGE THINGS. WE THE PEOPLE. NOT THE PROBLEM. THE SOLUTION.",
    dialogue: [
      { speaker: "DAMIEN — TOP 3, #1", text: "You can read every Terms of Service. Opt out of every cookie. Use a VPN. Live off the grid. And it won't matter. Because the combination of your birth certificate, your Social Security Number, your driver's license, your voter registration, your property records, your employment history — they create something I call a metadata composite identity. A shadow version of you that you never explicitly consented to." },
      { speaker: "DAMIEN", text: "We've covered eighty items in the fictional 100-entry index. You agreed to each individual piece. But you never agreed to the whole. And no law in America protects you from the composite. The whole is greater than the sum of its parts. And the whole... belongs to the system." },
      { speaker: "DAMIEN", text: "[Looks directly at camera. Fourth wall shattered.] But if you're the kind of person who made it to minute sixteen of a show hosted by a homeless juggalo running for president from a cracked Android... I think you already know what the next step is." },
    ],
    smallprint: null,
  },
  {
    id: "cover_b", act: "outro", pg: null,
    title: "OUTRO — NO GAS LABS",
    image: "cover_b",
    caption: "READ THE FINE PRINT. OR DON'T. THEY'RE COUNTING ON IT.",
    dialogue: [
      { speaker: "DAMIEN", text: "This has been Episode One of America's Got Problems. A No Gas Labs production. I'm Damien Featherstone — your neophyte founder, your Judeo-Christian folk majick wizard, your friendly neighborhood homeless juggalo, and your 2028 presidential candidate. This show was produced at campaign headquarters." },
      { speaker: "DAMIEN", text: "Read the fine print. Or don't. They're counting on it." },
      { speaker: "END CARD", text: "AMERICA'S GOT PROBLEMS | A No Gas Labs Production | Created and Directed by Damien Featherstone | Fifth Realm Digital Identity | No budget. All heart." },
    ],
    smallprint: null,
  },
];

const INDEX_100 = [
  { n:1,  domain:"LEGAL", text:"Terms of Service — legally binding; 76 work days/year to read all" },
  { n:2,  domain:"LEGAL", text:"Mandatory Binding Arbitration — jury trial waived; 81% of top 100 companies" },
  { n:3,  domain:"LEGAL", text:"Class Action Waivers — cannot join group lawsuits even when millions affected" },
  { n:4,  domain:"LEGAL", text:"EULAs — software licensed not owned; revocable anytime" },
  { n:5,  domain:"LEGAL", text:"Unilateral Modification — terms change anytime; continued use = acceptance" },
  { n:6,  domain:"LEGAL", text:"Non-Disparagement — some contracts prohibit negative reviews" },
  { n:7,  domain:"LEGAL", text:"Liability Caps — max liability limited to 12 months of payment" },
  { n:8,  domain:"LEGAL", text:"Forum Selection — must sue in company's home jurisdiction" },
  { n:9,  domain:"LEGAL", text:"Jury Trial Waivers — explicit waivers outside arbitration" },
  { n:10, domain:"LEGAL", text:"Auto-Renewal/Negative Option — subscriptions auto-renew; burden on you" },
  { n:11, domain:"LEGAL", text:"Data Licensing — perpetual worldwide royalty-free license to your content" },
  { n:12, domain:"LEGAL", text:"Content Ownership Transfer — platforms claim derivative work rights" },
  { n:13, domain:"LEGAL", text:"Indemnification — you pay the company's legal costs" },
  { n:14, domain:"LEGAL", text:"Choice of Law — disputes governed by foreign jurisdictions" },
  { n:15, domain:"LEGAL", text:"Browsewrap — visiting a website can constitute agreement" },
  { n:16, domain:"LEGAL", text:"Force Majeure — service suspended with zero liability" },
  { n:17, domain:"LEGAL", text:"Severability — strike one clause, the rest survive" },
  { n:18, domain:"LEGAL", text:"Integration Clauses — verbal promises legally meaningless" },
  { n:19, domain:"LEGAL", text:"Waiver of Subrogation — insurer waives right to recover from third parties" },
  { n:20, domain:"LEGAL", text:"Confession of Judgment — pre-authorize lender to win without trial" },
  { n:21, domain:"LEGAL", text:"Acceleration — one missed payment makes entire balance due" },
  { n:22, domain:"LEGAL", text:"Cross-Default — default on one agreement triggers all others" },
  { n:23, domain:"LEGAL", text:"Assignment — contract sold without your consent" },
  { n:24, domain:"LEGAL", text:"Liquidated Damages — pre-set penalties regardless of actual harm" },
  { n:25, domain:"LEGAL", text:"Third-Party Beneficiary — non-parties can enforce contract against you" },
  { n:26, domain:"CIVIC", text:"Social Contract — living in society = implicit consent to governance" },
  { n:27, domain:"CIVIC", text:"Implied Consent Laws — driver's license = consent to chemical testing, all 50 states" },
  { n:28, domain:"CIVIC", text:"Selective Service — mandatory; failure is felony (5 years, $250K fine)" },
  { n:29, domain:"CIVIC", text:"Jury Duty — not optional; failure = contempt of court" },
  { n:30, domain:"CIVIC", text:"Tax Obligations — SSN creates lifelong federal tax obligation" },
  { n:31, domain:"CIVIC", text:"Compulsory Education — legal requirement; violation = misdemeanor" },
  { n:32, domain:"CIVIC", text:"Eminent Domain — government takes property for 'public use'" },
  { n:33, domain:"CIVIC", text:"Civil Asset Forfeiture — property seized without charges ($3.3B in 2019)" },
  { n:34, domain:"CIVIC", text:"Zoning Laws — cannot use property however you wish" },
  { n:35, domain:"CIVIC", text:"Building Permits — cannot modify own home without approval" },
  { n:36, domain:"CIVIC", text:"Mandatory Reporting — professionals must report, overriding confidentiality" },
  { n:37, domain:"CIVIC", text:"Voter Registration — registering enters you into jury selection pool" },
  { n:38, domain:"CIVIC", text:"Census — required under Title 13; refusal = fines" },
  { n:39, domain:"CIVIC", text:"HOA Covenants — run with land; bound by rules you never voted on" },
  { n:40, domain:"CIVIC", text:"Municipal Codes — thousands of ordinances govern daily life" },
  { n:41, domain:"CIVIC", text:"Public Accommodation — opening a business triggers ADA/civil rights" },
  { n:42, domain:"CIVIC", text:"Environmental Regulations — cannot disturb protected species on private land" },
  { n:43, domain:"CIVIC", text:"Noise Ordinances — time-of-day restrictions on property use" },
  { n:44, domain:"CIVIC", text:"Pet Licensing — registration, vaccination, liability acceptance" },
  { n:45, domain:"CIVIC", text:"School Enrollment — immunization records and residency proof required" },
  { n:46, domain:"CIVIL", text:"Assumption of Risk — recreational activities = accepting injury risk" },
  { n:47, domain:"CIVIL", text:"Gym/Activity Waivers — eliminate facility liability even for negligence" },
  { n:48, domain:"CIVIL", text:"Good Samaritan Limits — protection doesn't cover gross negligence" },
  { n:49, domain:"CIVIL", text:"Reasonable Person Standard — judged against hypothetical perfect decision-maker" },
  { n:50, domain:"CIVIL", text:"Strict Liability — liable regardless of fault for certain activities" },
  { n:51, domain:"CIVIL", text:"Attractive Nuisance — liable for trespassing children injured on property" },
  { n:52, domain:"CIVIL", text:"Statute of Limitations — right to sue silently expires" },
  { n:53, domain:"CIVIL", text:"Res Judicata — case decided once, never brought again" },
  { n:54, domain:"CIVIL", text:"Implied Warranty Waivers — buying as-is eliminates warranties" },
  { n:55, domain:"CIVIL", text:"Premises Liability — liable for injuries on your property" },
  { n:56, domain:"CIVIL", text:"Comparative Negligence — any % of fault reduces recovery" },
  { n:57, domain:"CIVIL", text:"Insurance Subrogation — your company sues and keeps recovery" },
  { n:58, domain:"CIVIL", text:"Spousal Liability — spouse's debts become yours (community property)" },
  { n:59, domain:"CIVIL", text:"Parental Liability — parents pay for damage by minor children" },
  { n:60, domain:"OFFICIAL", text:"Passport — government owns it; revocable for unpaid taxes >$59K" },
  { n:61, domain:"OFFICIAL", text:"SSN as Tax Identifier — permanent obligation from moment assigned" },
  { n:62, domain:"OFFICIAL", text:"Birth Certificate — system entry point creating citizenship obligations" },
  { n:63, domain:"OFFICIAL", text:"Marriage License — subjects both to state family law" },
  { n:64, domain:"OFFICIAL", text:"FAFSA — requires comprehensive financial disclosure to federal govt" },
  { n:65, domain:"OFFICIAL", text:"Tax Filing Under Perjury — every return is a sworn statement" },
  { n:66, domain:"END-USER", text:"Professional Licensing — boards revoke livelihood via admin proceedings" },
  { n:67, domain:"END-USER", text:"REAL ID — links license to multiple federal databases" },
  { n:68, domain:"END-USER", text:"Vehicle Registration — enables automated plate reader tracking" },
  { n:69, domain:"END-USER", text:"Property Tax as Perpetual Rent — stop paying, government takes it" },
  { n:70, domain:"END-USER", text:"Workers' Comp — accepting waives right to sue employer" },
  { n:71, domain:"END-USER", text:"Cookies/Tracking — 'Accept All' enables dozens of third-party trackers" },
  { n:72, domain:"END-USER", text:"App Permissions — camera, mic, location = continuous surveillance" },
  { n:73, domain:"END-USER", text:"Smart Device Listening — always on; human reviewers confirmed" },
  { n:74, domain:"END-USER", text:"Doorbell Cameras — footage shared with law enforcement 2,000+ times" },
  { n:75, domain:"END-USER", text:"Social Media Content License — worldwide, perpetual, royalty-free" },
  { n:76, domain:"END-USER", text:"Cloud Storage Scanning — Google, Microsoft, Apple scan files" },
  { n:77, domain:"END-USER", text:"Email Scanning — free email analyzes content for ad targeting" },
  { n:78, domain:"END-USER", text:"DNA Testing Data — 23andMe terms allow sharing; bankruptcy questions" },
  { n:79, domain:"END-USER", text:"Fitness/Health Tracker — data used as court evidence" },
  { n:80, domain:"END-USER", text:"Smart TV Tracking — viewing habits sold; Vizio $17M settlement" },
  { n:81, domain:"EXTENDED", text:"Browser Fingerprinting — unique identification without cookies" },
  { n:82, domain:"EXTENDED", text:"WiFi ToS — public network terms include data collection" },
  { n:83, domain:"EXTENDED", text:"Location Data Sales — phone location sold to brokers" },
  { n:84, domain:"EXTENDED", text:"Voice Assistant Human Review — recordings reviewed by contractors" },
  { n:85, domain:"EXTENDED", text:"AI Training Data — your interactions train future AI models" },
  { n:86, domain:"EXTENDED", text:"Facial Recognition Opt-In — some stores use facial recognition" },
  { n:87, domain:"EXTENDED", text:"Credit Card Reward Programs — data sharing with partners" },
  { n:88, domain:"EXTENDED", text:"Loyalty Programs — detailed purchase behavior tracking" },
  { n:89, domain:"EXTENDED", text:"Genetic Data Post-Bankruptcy — ownership uncertain when DNA companies fail" },
  { n:90, domain:"EXTENDED", text:"Hospital Admission Forms — blanket consent for treatment protocols" },
  { n:91, domain:"EXTENDED", text:"HIPAA Authorization Gaps — HIPAA doesn't prevent all sharing" },
  { n:92, domain:"EXTENDED", text:"Pharmacy Benefit Managers — drug purchase data aggregation" },
  { n:93, domain:"EXTENDED", text:"Insurance Telematics — driving monitoring for 'discounts'" },
  { n:94, domain:"EXTENDED", text:"Student Loan Servicer Terms — repayment terms can change" },
  { n:95, domain:"EXTENDED", text:"Rental Application Data — landlord screening companies retain data" },
  { n:96, domain:"EXTENDED", text:"Background Check Consent — employers retain authorization" },
  { n:97, domain:"EXTENDED", text:"Subscription Box Auto-Shipping — ongoing purchase obligations" },
  { n:98, domain:"EXTENDED", text:"Digital Inheritance — what happens to accounts when you die" },
  { n:99, domain:"EXTENDED", text:"Biometric Data Collection — Face ID, fingerprint, voice print" },
  { n:100,domain:"EXTENDED", text:"Invisible Social Credit Score — aggregated behavioral data creates reputation" },
];

const DOMAIN_COLORS = {
  LEGAL:    "#c8860a",
  CIVIC:    "#8b0000",
  CIVIL:    "#1a4a6e",
  OFFICIAL: "#2a5a2a",
  "END-USER": "#5a2a5a",
  EXTENDED: "#3a3a3a",
};

// ─── COMPONENT ───────────────────────────────────────────────────────────────

const SmallPrint = ({ text }) => {
  if (!text) return null;
  return (
    <div style={{
      fontFamily: "monospace",
      fontSize: "0.6rem",
      lineHeight: 1.2,
      color: "rgba(200,134,10,0.6)",
      padding: "6px 10px",
      borderLeft: "2px solid rgba(200,134,10,0.3)",
      marginTop: 8,
      animation: "scuttle 0.3s infinite alternate ease-in-out",
      letterSpacing: "-0.02em",
    }}>
      {text}
    </div>
  );
};

const SignalNoise = () => (
  <div style={{
    position: "fixed", inset: 0, pointerEvents: "none", zIndex: 999,
    background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
    animation: "scanlines 8s linear infinite",
  }} />
);

export default function App() {
  const [phase, setPhase] = useState("intercept"); 
  // phases: intercept | transmission | comic | debrief | aware | pitch | manifesto
  const [sceneIdx, setSceneIdx] = useState(0);
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState("INDEX");
  const [indexDomain, setIndexDomain] = useState("LEGAL");
  const [awareChosen, setAwareChosen] = useState(false);
  const [signalPct, setSignalPct] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);
  const timerRef = useRef(null);

  // Signal acquisition animation
  useEffect(() => {
    if (phase !== "intercept") return;
    let pct = 0;
    timerRef.current = setInterval(() => {
      pct += Math.random() * 3 + 1;
      if (pct >= 100) { pct = 100; clearInterval(timerRef.current); }
      setSignalPct(Math.min(pct, 100));
    }, 60);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  // Glitch on scene change
  useEffect(() => {
    const start = setTimeout(() => setGlitchActive(true), 0);
    const end = setTimeout(() => setGlitchActive(false), 400);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, [sceneIdx]);

  const scene = SCENES[sceneIdx];
  const totalScenes = SCENES.length;
  const progress = Math.round(((sceneIdx + 1) / totalScenes) * 100);

  const nextScene = () => {
    if (dialogueIdx < (scene.dialogue?.length || 0) - 1) {
      setDialogueIdx(d => d + 1);
    } else if (sceneIdx < totalScenes - 1) {
      setSceneIdx(s => s + 1);
      setDialogueIdx(0);
    } else {
      setPhase("debrief");
    }
  };

  const prevScene = () => {
    if (dialogueIdx > 0) {
      setDialogueIdx(d => d - 1);
    } else if (sceneIdx > 0) {
      setSceneIdx(s => s - 1);
      setDialogueIdx(0);
    }
  };

  const jumpToScene = (idx) => {
    setSceneIdx(idx);
    setDialogueIdx(0);
    setPhase("comic");
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Oswald:wght@400;600;700&family=Share+Tech+Mono&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #080808; color: #e8dcc8; font-family: 'Special Elite', serif; overflow: hidden; }
    @keyframes scuttle {
      0%   { transform: translate(0,0) skewX(0deg); opacity: 0.6; }
      50%  { transform: translate(0.4px,-0.4px) skewX(0.8deg); opacity: 0.7; }
      100% { transform: translate(-0.4px,0.4px) skewX(-0.8deg); opacity: 0.5; }
    }
    @keyframes scanlines {
      0% { background-position: 0 0; }
      100% { background-position: 0 100px; }
    }
    @keyframes flicker {
      0%,100% { opacity: 1; } 92% { opacity: 1; } 93% { opacity: 0.4; } 94% { opacity: 1; }
      96% { opacity: 0.6; } 97% { opacity: 1; }
    }
    @keyframes glitch {
      0%   { transform: translate(0); filter: none; }
      20%  { transform: translate(-3px, 1px); filter: hue-rotate(90deg); }
      40%  { transform: translate(3px, -1px); filter: hue-rotate(-90deg); }
      60%  { transform: translate(-2px, 2px); filter: none; }
      80%  { transform: translate(2px, -2px); filter: hue-rotate(45deg); }
      100% { transform: translate(0); filter: none; }
    }
    @keyframes pulse {
      0%,100% { opacity: 1; } 50% { opacity: 0.5; }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes signalBar {
      0%   { width: 0%; }
      100% { width: var(--w); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    .glitch-active { animation: glitch 0.4s steps(2) forwards; }
    .flicker       { animation: flicker 4s infinite; }
    .fade-in       { animation: fadeIn 0.5s ease forwards; }
    ::-webkit-scrollbar { width: 4px; background: #111; }
    ::-webkit-scrollbar-thumb { background: #c8860a44; border-radius: 2px; }
  `;

  // ── PHASE: INTERCEPT ──────────────────────────────────────────────────────
  if (phase === "intercept") return (
    <>
      <style>{styles}</style>
      <SignalNoise />
      <div style={{
        height: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        background: "radial-gradient(ellipse at center, #0a0a14 0%, #020202 100%)",
        padding: 32, position: "relative", overflow: "hidden",
      }}>
        {/* Background grid */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.06,
          backgroundImage: "linear-gradient(#c8860a 1px, transparent 1px), linear-gradient(90deg, #c8860a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <div style={{ textAlign: "center", maxWidth: 560, position: "relative", zIndex: 1 }}>
          {/* NGL Foundation badge */}
          <div style={{
            display: "inline-block", border: "1px solid #8b000088",
            padding: "4px 16px", marginBottom: 24,
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
            color: "#8b0000", letterSpacing: "0.2em",
          }}>
            NGL FOUNDATION ▸ SIGNAL INTERCEPTION ARRAY 7
          </div>

          <div style={{
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem",
            color: "#c8860a88", letterSpacing: "0.15em", marginBottom: 8,
          }}>
            MOBILE TASK FORCE PSI-7 — HOME VIEWERS
          </div>

          <div style={{
            fontSize: "2.8rem", fontFamily: "'Oswald', sans-serif", fontWeight: 700,
            color: "#e8dcc8", letterSpacing: "0.05em", lineHeight: 1.1,
            marginBottom: 4, animation: "flicker 6s infinite",
          }}>
            SIGNAL DETECTED
          </div>
          <div style={{
            fontSize: "1rem", fontFamily: "'Oswald', sans-serif", fontWeight: 400,
            color: "#8b0000", letterSpacing: "0.3em", marginBottom: 32,
          }}>
            ORIGIN: EARTH-5R
          </div>

          {/* Signal acquisition bar */}
          <div style={{ marginBottom: 8 }}>
            <div style={{
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
              color: "#c8860a88", letterSpacing: "0.1em", marginBottom: 6,
              display: "flex", justifyContent: "space-between",
            }}>
              <span>ACQUIRING TRANSMISSION</span>
              <span>{Math.round(signalPct)}%</span>
            </div>
            <div style={{ height: 3, background: "#1a1a1a", borderRadius: 2 }}>
              <div style={{
                height: "100%", borderRadius: 2,
                width: `${signalPct}%`, transition: "width 0.1s",
                background: "linear-gradient(90deg, #8b0000, #c8860a)",
              }} />
            </div>
          </div>

          {/* Classification notice */}
          <div style={{
            border: "1px solid #c8860a22", padding: "12px 16px", marginTop: 24,
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem",
            color: "#c8860a66", lineHeight: 1.6, textAlign: "left",
          }}>
            <div style={{ color: "#8b0000", marginBottom: 4 }}>▸ CLASSIFICATION: APOLLYON</div>
            <div>OBJECT: NGL-001 — AMERICA'S GOT PROBLEMS</div>
            <div>SPECTRAL ANALYSIS — FICTION/SATIRE: DELIBERATE CROSS-DIMENSIONAL TRANSMISSION</div>
            <div style={{ marginTop: 4, color: "#c8860a44" }}>
              NOTE: The signal didn't leak. It was sent.
            </div>
          </div>

          {signalPct >= 100 && (
            <div style={{ marginTop: 32, animation: "fadeIn 0.8s ease forwards" }}>
              <div style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
                color: "#c8860a", marginBottom: 16, animation: "pulse 1.5s infinite",
              }}>
                ▸ TRANSMISSION READY — FULL 17-MINUTE ARTIFACT CAPTURED
              </div>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => setPhase("comic")} style={{
                  background: "#8b0000", border: "none", color: "#e8dcc8",
                  fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                  fontSize: "0.9rem", letterSpacing: "0.15em",
                  padding: "12px 28px", cursor: "pointer",
                  transition: "all 0.2s",
                }}>
                  ▸ BEGIN TRANSMISSION
                </button>
                <button onClick={() => setPhase("pitch")} style={{
                  background: "transparent", border: "1px solid #c8860a66",
                  color: "#c8860a", fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "0.65rem", letterSpacing: "0.1em",
                  padding: "12px 20px", cursor: "pointer",
                }}>
                  PRODUCER / PITCH MODE
                </button>
              </div>
            </div>
          )}
        </div>
      
        <div style={{ position: "fixed", bottom: 10, right: 10, zIndex: 1000, pointerEvents: "none", opacity: 0.3, fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", color: "#8b0000" }}>
          CASE NO. 2020-JC-000046 | DEF4US'28
        </div>
    </div>
    </>
  );

  // ── PHASE: PITCH MODE ─────────────────────────────────────────────────────
  if (phase === "pitch") return (
    <>
      <style>{styles}</style>
      <div style={{
        height: "100vh", overflow: "auto",
        background: "#0a0a0a", padding: "32px 24px",
        maxWidth: 800, margin: "0 auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem",
            color: "#c8860a88", letterSpacing: "0.15em",
          }}>NGL-001 ▸ PRODUCER EXTRACT</div>
          <button onClick={() => setPhase("intercept")} style={{
            background: "none", border: "1px solid #333", color: "#666",
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem",
            padding: "4px 10px", cursor: "pointer",
          }}>← BACK</button>
        </div>

        {[
          { label: "LOGLINE", content: "A homeless juggalo on house arrest for 24 years exposes 100 hidden legal agreements Americans unknowingly sign every day — just by being alive — from a cracked Android screen at a homeless encampment that doubles as his 2028 presidential campaign headquarters." },
          { label: "FORMAT", content: "17-minute animated podcast pilot. Pixar-adjacent animation. Folk-art stained glass aesthetic. Revival tent energy meets law library precision. Interactive hybrid experience." },
          { label: "TONE", content: '"What if a Judeo-Christian folk majick wizard who happened to be a homeless juggalo created the most important civic education show in American history from a cracked phone screen — and it actually worked."' },
          { label: "TARGET", content: "Everyone. Especially the people the system forgot about. Broad civic appeal with cult-franchise backbone." },
          { label: "THE HOOK", content: "FICTION/SATIRE — The fictional Featherstone Shift depicts viewers undergoing cognitive restructuring through a 17-minute narrative. The 100% and 73% figures are invented story elements, not measured results." },
        ].map(({ label, content }) => (
          <div key={label} style={{ marginBottom: 24, borderLeft: "3px solid #c8860a44", paddingLeft: 16 }}>
            <div style={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              fontSize: "0.7rem", color: "#c8860a", letterSpacing: "0.2em",
              marginBottom: 6,
            }}>{label}</div>
            <div style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "#b8a888" }}>{content}</div>
          </div>
        ))}

        <div style={{ marginBottom: 24 }}>
          <div style={{
            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
            fontSize: "0.7rem", color: "#c8860a", letterSpacing: "0.2em", marginBottom: 12,
          }}>EPISODE STRUCTURE</div>
          {[
            ["0:00–1:30", "COLD OPEN", "537 agreements. The cracked phone. The hook."],
            ["1:30–2:00", "TITLE SEQUENCE", "Folk-art montage. Stained glass legal docs."],
            ["2:00–5:30", "ACT I: LEGAL LABYRINTH", "25 agreements. ToS, arbitration, EULAs."],
            ["5:30–8:30", "ACT II: CIVIC TRAP", "20 obligations. Birth to adulthood."],
            ["8:30–11:30", "ACT III: OFFICIAL MAZE", "20 items. Passports, liability, perjury."],
            ["11:30–14:00", "ACT IV: END-USER ILLUSION", "15 digital agreements. Smart devices, DNA."],
            ["14:00–16:30", "TOP 3 BLINDSPOTS", "The activation sequence. Three revelations."],
            ["16:30–17:00", "OUTRO", "Meta-recruitment close. Read the fine print."],
          ].map(([time, title, desc]) => (
            <div key={title} style={{
              display: "grid", gridTemplateColumns: "90px 1fr 1fr",
              gap: 8, marginBottom: 6, fontSize: "0.75rem",
              borderBottom: "1px solid #1a1a1a", paddingBottom: 6,
            }}>
              <span style={{ fontFamily: "'Share Tech Mono', monospace", color: "#c8860a66", fontSize: "0.65rem" }}>{time}</span>
              <span style={{ color: "#e8dcc8", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "0.75rem" }}>{title}</span>
              <span style={{ color: "#666" }}>{desc}</span>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 32 }}>
          <div style={{
            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
            fontSize: "0.7rem", color: "#c8860a", letterSpacing: "0.2em", marginBottom: 12,
          }}>CHARACTER BIBLE</div>
          {[
            ["THE DIRECTOR", "Damien Featherstone", "The only named character. Curly hair, Adidas jacket, orange beanie. Breaks fourth wall constantly. Speaks as if across a campfire. Never asks you to join anything. Shows truth and lets you decide."],
            ["THE MACHINE", "UNNAMED", "Systemic bureaucracy made visual. Beige walls. Fluorescent lighting. Filing cabinets. Not sinister — mundane. The mundanity is the horror."],
            ["THE EVERYPERSON", "UNNAMED", "Appears in vignettes unknowingly signing, clicking, agreeing. No names. They are the viewer."],
            ["THE SMALL PRINT", "UNNAMED", "Tiny text that comes alive. Speaks rapid legalese. Scurries away before anyone can read it. Comic relief that is exactly what happens in real life."],
          ].map(([role, name, desc]) => (
            <div key={role} style={{ marginBottom: 12, paddingLeft: 12, borderLeft: "2px solid #2a2a2a" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline", marginBottom: 4 }}>
                <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.75rem", color: "#c8860a" }}>{role}</span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "#666" }}>{name}</span>
              </div>
              <div style={{ fontSize: "0.8rem", color: "#888", lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button onClick={() => { setPhase("comic"); setSceneIdx(0); setDialogueIdx(0); }} style={{
            background: "#8b0000", border: "none", color: "#e8dcc8",
            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
            fontSize: "0.85rem", letterSpacing: "0.15em",
            padding: "12px 24px", cursor: "pointer",
          }}>
            ▸ EXPERIENCE THE ARTIFACT
          </button>
        </div>
      
        <div style={{ position: "fixed", bottom: 10, right: 10, zIndex: 1000, pointerEvents: "none", opacity: 0.3, fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", color: "#8b0000" }}>
          CASE NO. 2020-JC-000046 | DEF4US'28
        </div>
    </div>
    </>
  );

  // ── PHASE: DEBRIEF ────────────────────────────────────────────────────────
  if (phase === "debrief") return (
    <>
      <style>{styles}</style>
      <SignalNoise />
      <div style={{
        height: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        background: "radial-gradient(ellipse at center, #0a0a14 0%, #020202 100%)",
        padding: 32, position: "relative",
      }}>
        <div style={{ textAlign: "center", maxWidth: 520, position: "relative", zIndex: 1 }}>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
            color: "#c8860a", letterSpacing: "0.15em", marginBottom: 16,
            animation: "pulse 2s infinite",
          }}>
            ▸ NGL-001 TRANSMISSION COMPLETE
          </div>

          <div style={{
            border: "1px solid #c8860a44", padding: 24, marginBottom: 24,
            textAlign: "left", fontFamily: "'Share Tech Mono', monospace",
            fontSize: "0.65rem", lineHeight: 1.8, color: "#c8860a88",
          }}>
            <div style={{ color: "#8b0000", marginBottom: 8 }}>FOUNDATION NOTICE</div>
            <div>EXPOSURE STATUS: <span style={{ color: "#e8dcc8" }}>COMPLETE</span></div>
            <div>MATERIALS REVIEWED: <span style={{ color: "#e8dcc8" }}>ALL RECOVERED</span></div>
            <div>FEATHERSTONE SHIFT: <span style={{ color: "#c8860a" }}>INDICATORS PRESENT</span></div>
            <div style={{ marginTop: 8, borderTop: "1px solid #333", paddingTop: 8 }}>
              DIRECTIVE 5R-FEATHERSTONE STATUS: <span style={{ color: "#c8860a" }}>REVIEW IN PROGRESS</span>
            </div>
            <div style={{ marginTop: 4 }}>
              RECLASSIFICATION: <span style={{ color: "#c8860a" }}>EUCLID → THAUMIEL PENDING</span>
            </div>
          </div>

          <div style={{
            fontSize: "0.85rem", color: "#b8a888", lineHeight: 1.7,
            marginBottom: 24, fontStyle: "italic",
          }}>
            "FICTION/SATIRE: In this invented scenario, the artifact doesn't function as a traditional memetic agent. It doesn't implant false beliefs or compulsive behaviors. It simply presents story framing in a structure that makes it impossible to compartmentalize. The anomaly isn't the content — it's the architecture. Featherstone didn't create a weapon. He created a key."
          </div>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem",
            color: "#666", marginBottom: 32,
          }}>— Dr. [REDACTED], Memetics Division</div>

          {!awareChosen ? (
            <div>
              <div style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
                color: "#c8860a66", marginBottom: 16,
              }}>
                SUBJECT ELIGIBLE FOR NGL-001-AWARE CLASSIFICATION
              </div>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button onClick={() => { setAwareChosen(true); setPhase("aware"); }} style={{
                  background: "#8b0000", border: "none", color: "#e8dcc8",
                  fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                  fontSize: "0.85rem", letterSpacing: "0.1em",
                  padding: "12px 24px", cursor: "pointer",
                }}>
                  ACCEPT DESIGNATION
                </button>
                <button onClick={() => setPhase("intercept")} style={{
                  background: "transparent", border: "1px solid #333",
                  color: "#555", fontFamily: "'Share Tech Mono', monospace",
                  fontSize: "0.6rem", padding: "12px 16px", cursor: "pointer",
                }}>
                  RETURN TO INTERCEPT
                </button>
              </div>
            </div>
          ) : null}
        </div>
      
        <div style={{ position: "fixed", bottom: 10, right: 10, zIndex: 1000, pointerEvents: "none", opacity: 0.3, fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", color: "#8b0000" }}>
          CASE NO. 2020-JC-000046 | DEF4US'28
        </div>
    </div>
    </>
  );

  // ── PHASE: AWARE ──────────────────────────────────────────────────────────
  if (phase === "aware") return (
    <>
      <style>{styles}</style>
      <SignalNoise />
      <div style={{
        height: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        background: "#020202", padding: 32, textAlign: "center",
      }}>
        <div style={{ maxWidth: 480 }}>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "0.6rem", color: "#8b0000",
            letterSpacing: "0.2em", marginBottom: 24,
          }}>NGL-001-AWARE DESIGNATION CONFIRMED</div>

          <div style={{
            fontSize: "1.6rem", fontFamily: "'Special Elite', serif",
            color: "#e8dcc8", lineHeight: 1.4, marginBottom: 24,
          }}>
            America's got problems.<br />
            But America is people.<br />
            And people can change things.
          </div>

          <div style={{
            fontSize: "1.1rem", fontFamily: "'Oswald', sans-serif",
            fontWeight: 700, color: "#c8860a", letterSpacing: "0.1em",
            marginBottom: 32,
          }}>
            WE THE PEOPLE. NOT THE PROBLEM. THE SOLUTION.
          </div>

          <div style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "0.6rem", color: "#444",
            marginBottom: 32, lineHeight: 1.8,
          }}>
            YOU ARE READING THIS.<br />
            THIS IS ALREADY LOGGED.<br />
            NO GAS LABS | NGL-001 | FIFTH REALM DIGITAL IDENTITY
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => { setSceneIdx(0); setDialogueIdx(0); setPhase("comic"); }} style={{
              background: "transparent", border: "1px solid #c8860a44",
              color: "#c8860a66", fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.6rem", letterSpacing: "0.1em",
              padding: "10px 16px", cursor: "pointer",
            }}>
              ← RETURN TO ARTIFACT
            </button>
          </div>
        </div>
      
        <div style={{ position: "fixed", bottom: 10, right: 10, zIndex: 1000, pointerEvents: "none", opacity: 0.3, fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", color: "#8b0000" }}>
          CASE NO. 2020-JC-000046 | DEF4US'28
        </div>
    </div>
    </>
  );

  // ── PHASE: COMIC ──────────────────────────────────────────────────────────
  const actScenes = ACTS.map(act => ({
    ...act,
    scenes: SCENES.filter(s => s.act === act.id),
  }));

  const currentDialogue = scene.dialogue?.[dialogueIdx];

  return (
    <>
      <style>{styles}</style>
      <SignalNoise />
      <div style={{
        height: "100vh", display: "flex", flexDirection: "column",
        background: "#080808", overflow: "hidden", position: "relative",
      }}>

        {/* TOP BAR */}
        <div style={{
          background: "#0a0a0a", borderBottom: "1px solid #1a1a1a",
          padding: "6px 12px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setPhase("intercept")} style={{
              background: "none", border: "none", color: "#555",
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem",
              cursor: "pointer", letterSpacing: "0.1em",
            }}>◀ NGL-001</button>
            <div style={{
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem",
              color: "#333",
            }}>|</div>
            <div style={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              fontSize: "0.75rem", color: "#c8860a", letterSpacing: "0.1em",
            }}>
              {scene.act.toUpperCase().replace("-", " ")}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Progress */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 80, height: 2, background: "#1a1a1a", borderRadius: 1 }}>
                <div style={{
                  height: "100%", borderRadius: 1,
                  width: `${progress}%`, transition: "width 0.3s",
                  background: "linear-gradient(90deg, #8b0000, #c8860a)",
                }} />
              </div>
              <span style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "#444",
              }}>{sceneIdx + 1}/{totalScenes}</span>
            </div>

            <button onClick={() => setSidebarOpen(o => !o)} style={{
              background: sidebarOpen ? "#c8860a22" : "none",
              border: "1px solid " + (sidebarOpen ? "#c8860a44" : "#2a2a2a"),
              color: sidebarOpen ? "#c8860a" : "#555",
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem",
              padding: "3px 10px", cursor: "pointer", letterSpacing: "0.1em",
            }}>
              {sidebarOpen ? "✕ CLOSE" : "≡ INDEX"}
            </button>

            <button onClick={() => setPhase("pitch")} style={{
              background: "none", border: "1px solid #2a2a2a",
              color: "#555", fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.55rem", padding: "3px 8px", cursor: "pointer",
            }}>PITCH</button>
          </div>
        </div>

        {/* MAIN AREA */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>

          {/* COMIC PANEL */}
          <div style={{
            flex: 1, display: "flex", flexDirection: "column",
            overflow: "hidden", position: "relative", minWidth: 0,
          }}>
            {/* Image */}
            <div style={{
              flex: 1, position: "relative", overflow: "hidden", minHeight: 0,
            }}>
              {IMAGES[scene.image] ? (
                <img
                  src={IMAGES[scene.image]}
                  alt={scene.title}
                  className={glitchActive ? "glitch-active" : ""}
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "contain", objectPosition: "center",
                    display: "block",
                    filter: "contrast(1.05) saturate(1.1)",
                  }}
                />
              ) : (
                <div style={{
                  width: "100%", height: "100%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "#0a0a0a",
                }}>
                  <div style={{ textAlign: "center", color: "#333" }}>
                    <div style={{ fontSize: "2rem", marginBottom: 8 }}>▸</div>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem" }}>{scene.title}</div>
                  </div>
                </div>
              )}

              {/* Stained glass overlay effect */}
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: "linear-gradient(135deg, rgba(200,134,10,0.04) 0%, transparent 50%, rgba(139,0,0,0.04) 100%)",
              }} />
            </div>

            {/* Caption bar */}
            <div style={{
              background: "#0a0a0a", borderTop: "2px solid #c8860a33",
              padding: "6px 16px",
              flexShrink: 0,
            }}>
              <div style={{
                fontFamily: "'Special Elite', serif",
                fontSize: "0.7rem", color: "#c8860a88",
                letterSpacing: "0.08em", lineHeight: 1.3,
              }}>
                {scene.caption}
              </div>
            </div>
          </div>

          {/* DIALOGUE + CONTROLS PANEL */}
          <div style={{
            width: 280, background: "#080808", borderLeft: "1px solid #1a1a1a",
            display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden",
          }}>
            {/* Scene title */}
            <div style={{
              padding: "10px 14px", borderBottom: "1px solid #1a1a1a",
              background: "#0a0a0a",
            }}>
              <div style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem",
                color: "#444", marginBottom: 2,
                letterSpacing: "0.1em",
              }}>
                {scene.pg ? `PAGE ${scene.pg}` : scene.act.toUpperCase().replace("-", " ")}
              </div>
              <div style={{
                fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                fontSize: "0.85rem", color: "#e8dcc8", letterSpacing: "0.05em",
              }}>
                {scene.title}
              </div>
            </div>

            {/* Dialogue */}
            <div style={{ flex: 1, overflow: "auto", padding: "12px 14px" }}>
              {currentDialogue && (
                <div key={`${sceneIdx}-${dialogueIdx}`} style={{ animation: "fadeIn 0.4s ease" }}>
                  <div style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "0.6rem", color: "#c8860a",
                    letterSpacing: "0.1em", marginBottom: 6,
                  }}>
                    {currentDialogue.speaker}
                  </div>
                  <div style={{
                    fontFamily: "'Special Elite', serif",
                    fontSize: "0.85rem", color: "#e8dcc8",
                    lineHeight: 1.6,
                  }}>
                    "{currentDialogue.text}"
                  </div>
                  {dialogueIdx === (scene.dialogue?.length || 0) - 1 && (
                    <SmallPrint text={scene.smallprint} />
                  )}
                </div>
              )}

              {/* Dialogue dots */}
              {scene.dialogue && scene.dialogue.length > 1 && (
                <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
                  {scene.dialogue.map((_, i) => (
                    <div key={i} onClick={() => setDialogueIdx(i)} style={{
                      width: i === dialogueIdx ? 16 : 6, height: 3,
                      borderRadius: 2, cursor: "pointer",
                      background: i === dialogueIdx ? "#c8860a" : "#2a2a2a",
                      transition: "all 0.2s",
                    }} />
                  ))}
                </div>
              )}
            </div>

            {/* Nav controls */}
            <div style={{
              padding: "10px 14px", borderTop: "1px solid #1a1a1a",
              display: "flex", gap: 8, flexShrink: 0,
            }}>
              <button onClick={prevScene} disabled={sceneIdx === 0 && dialogueIdx === 0} style={{
                flex: 1, background: "none",
                border: "1px solid #2a2a2a", color: "#555",
                fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem",
                padding: "8px", cursor: "pointer",
                opacity: (sceneIdx === 0 && dialogueIdx === 0) ? 0.3 : 1,
              }}>◀</button>
              <button onClick={nextScene} style={{
                flex: 2, background: "#8b0000",
                border: "none", color: "#e8dcc8",
                fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                fontSize: "0.8rem", letterSpacing: "0.1em",
                padding: "8px", cursor: "pointer",
              }}>
                {sceneIdx === totalScenes - 1 && dialogueIdx === (scene.dialogue?.length || 0) - 1
                  ? "DEBRIEF ▸"
                  : "NEXT ▸"
                }
              </button>
            </div>

            {/* Act nav */}
            <div style={{
              borderTop: "1px solid #1a1a1a", padding: "8px 14px",
              flexShrink: 0,
            }}>
              <div style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem",
                color: "#333", letterSpacing: "0.1em", marginBottom: 6,
              }}>JUMP TO ACT</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {actScenes.filter(a => a.scenes.length > 0).map((act) => (
                  <button key={act.id} onClick={() => {
                    const idx = SCENES.findIndex(s => s.act === act.id);
                    if (idx >= 0) jumpToScene(idx);
                  }} style={{
                    background: scene.act === act.id ? "#c8860a22" : "none",
                    border: "1px solid " + (scene.act === act.id ? "#c8860a44" : "#1a1a1a"),
                    color: scene.act === act.id ? "#c8860a" : "#444",
                    fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem",
                    padding: "2px 6px", cursor: "pointer", letterSpacing: "0.05em",
                  }}>
                    {act.id === "cold-open" ? "OPEN" :
                     act.id === "act1" ? "I" :
                     act.id === "act2" ? "II" :
                     act.id === "act3" ? "III" :
                     act.id === "act4" ? "IV" :
                     act.id === "top3" ? "TOP3" : "END"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR: INDEX */}
          {sidebarOpen && (
            <div style={{
              width: 300, background: "#060606", borderLeft: "1px solid #1a1a1a",
              display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden",
            }}>
              {/* Sidebar tabs */}
              <div style={{
                display: "flex", borderBottom: "1px solid #1a1a1a", flexShrink: 0,
              }}>
                {["INDEX", "SCENES", "BIBLE"].map(tab => (
                  <button key={tab} onClick={() => setSidebarTab(tab)} style={{
                    flex: 1, background: sidebarTab === tab ? "#0a0a0a" : "none",
                    border: "none", borderBottom: sidebarTab === tab ? "2px solid #c8860a" : "2px solid transparent",
                    color: sidebarTab === tab ? "#c8860a" : "#444",
                    fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem",
                    padding: "8px 4px", cursor: "pointer", letterSpacing: "0.1em",
                  }}>{tab}</button>
                ))}
              </div>

              <div style={{ flex: 1, overflow: "auto", padding: "12px" }}>

                {sidebarTab === "INDEX" && (
                  <div>
                    <div style={{
                      fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem",
                      color: "#555", marginBottom: 10, lineHeight: 1.5,
                    }}>
                      FICTION/SATIRE: 100-ENTRY STORY INDEX — NOT CROSS-DIMENSIONALLY VERIFIED
                    </div>
                    {/* Domain filter */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>
                      {Object.keys(DOMAIN_COLORS).map(d => (
                        <button key={d} onClick={() => setIndexDomain(d)} style={{
                          background: indexDomain === d ? DOMAIN_COLORS[d] + "33" : "none",
                          border: "1px solid " + (indexDomain === d ? DOMAIN_COLORS[d] + "88" : "#1a1a1a"),
                          color: indexDomain === d ? DOMAIN_COLORS[d] : "#444",
                          fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem",
                          padding: "2px 6px", cursor: "pointer",
                        }}>{d}</button>
                      ))}
                    </div>
                    {INDEX_100.filter(i => i.domain === indexDomain).map(item => (
                      <div key={item.n} style={{
                        display: "flex", gap: 8, marginBottom: 8,
                        paddingBottom: 8, borderBottom: "1px solid #111",
                        alignItems: "flex-start",
                      }}>
                        <div style={{
                          fontFamily: "'Share Tech Mono', monospace",
                          fontSize: "0.6rem", color: DOMAIN_COLORS[item.domain],
                          minWidth: 24, paddingTop: 1,
                        }}>#{item.n}</div>
                        <div style={{
                          fontSize: "0.72rem", color: "#888", lineHeight: 1.4,
                        }}>{item.text}</div>
                      </div>
                    ))}
                  </div>
                )}

                {sidebarTab === "SCENES" && (
                  <div>
                    <div style={{
                      fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem",
                      color: "#555", marginBottom: 10,
                    }}>31 RECOVERED SCENES</div>
                    {SCENES.map((s, i) => (
                      <button key={s.id} onClick={() => jumpToScene(i)} style={{
                        width: "100%", background: i === sceneIdx ? "#c8860a11" : "none",
                        border: "1px solid " + (i === sceneIdx ? "#c8860a33" : "#1a1a1a"),
                        color: i === sceneIdx ? "#c8860a" : "#666",
                        fontFamily: "'Special Elite', serif",
                        fontSize: "0.7rem", padding: "6px 8px",
                        cursor: "pointer", textAlign: "left",
                        marginBottom: 4, lineHeight: 1.3,
                      }}>
                        <span style={{
                          fontFamily: "'Share Tech Mono', monospace",
                          fontSize: "0.55rem", color: "#444", marginRight: 6,
                        }}>
                          {s.pg ? `p${s.pg}` : s.act.slice(0,4).toUpperCase()}
                        </span>
                        {s.title}
                      </button>
                    ))}
                  </div>
                )}

                
          {sidebarTab === "MANIFESTO" && (
            <div className="fade-in" style={{ padding: 20 }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "1.2rem", fontWeight: 700, color: "#8b0000", marginBottom: 4 }}>{MANIFESTO.title}</div>
              <div style={{ fontSize: "0.6rem", color: "#666", letterSpacing: "0.1em", marginBottom: 20 }}>BY {MANIFESTO.author}</div>
              
              {MANIFESTO.modules.map((m) => (
                <div key={m.id} style={{ marginBottom: 24, borderLeft: "2px solid #8b000044", paddingLeft: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "#8b0000" }}>{m.id}</span>
                    {m.case && <span style={{ fontSize: "0.5rem", color: "#444" }}>{m.case}</span>}
                  </div>
                  <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.8rem", color: "#e8dcc8", margin: "4px 0" }}>{m.title}</div>
                  <div style={{ fontSize: "0.7rem", lineHeight: 1.5, color: "#888" }}>{m.content}</div>
                </div>
              ))}
              
              <div style={{ marginTop: 40, padding: 16, border: "1px dashed #333", textAlign: "center" }}>
                <div style={{ fontSize: "0.6rem", color: "#c8860a", letterSpacing: "0.1em", marginBottom: 8 }}>2028 PRESIDENTIAL CAMPAIGN HQ</div>
                <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.9rem", color: "#e8dcc8" }}>MAKE THE AMERICAN DREAM REAL AGAIN</div>
              </div>
            </div>
          )}
    
          {sidebarTab === "MANIFESTO" && (
            <div className="fade-in" style={{ padding: 20 }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "1.2rem", fontWeight: 700, color: "#8b0000", marginBottom: 4 }}>{MANIFESTO.title}</div>
              <div style={{ fontSize: "0.6rem", color: "#666", letterSpacing: "0.1em", marginBottom: 20 }}>BY {MANIFESTO.author}</div>
              
              {MANIFESTO.modules.map((m) => (
                <div key={m.id} style={{ marginBottom: 24, borderLeft: "2px solid #8b000044", paddingLeft: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "#8b0000" }}>{m.id}</span>
                    {m.case && <span style={{ fontSize: "0.5rem", color: "#444" }}>{m.case}</span>}
                  </div>
                  <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.8rem", color: "#e8dcc8", margin: "4px 0" }}>{m.title}</div>
                  <div style={{ fontSize: "0.7rem", lineHeight: 1.5, color: "#888" }}>{m.content}</div>
                </div>
              ))}
              
              <div style={{ marginTop: 40, padding: 16, border: "1px dashed #333", textAlign: "center" }}>
                <div style={{ fontSize: "0.6rem", color: "#c8860a", letterSpacing: "0.1em", marginBottom: 8 }}>2028 PRESIDENTIAL CAMPAIGN HQ</div>
                <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.9rem", color: "#e8dcc8" }}>MAKE THE AMERICAN DREAM REAL AGAIN</div>
              </div>
            </div>
          )}
    
          {sidebarTab === "BIBLE" && (
                  <div style={{ fontSize: "0.72rem", color: "#888", lineHeight: 1.6 }}>
                    {[
                      { head: "OBJECT CLASS — FICTION", body: "EUCLID (THAUMIEL RECLASSIFICATION PENDING; SATIRICAL SCP-STYLE LABEL)" },
                      { head: "RUNTIME", body: "17:00 — Season 1, Episode 1" },
                      { head: "FORMAT", body: "Animated Podcast / Hybrid Interactive Experience" },
                      { head: "PRODUCTION", body: "Filmed at Campaign Headquarters — a homeless encampment somewhere in America. Shot on a cracked Android screen. No budget. All heart." },
                      { head: "FEATHERSTONE SHIFT — FICTION", body: "Fictional cognitive-restructuring premise. The 100% and 73% figures are invented and are not survey or scientific results." },
                      { head: "CROSS-DIMENSIONAL VERIFICATION — FICTION", body: "The Earth-5R/baseline-reality verification claim is fictional satire. No 100% factual-accuracy claim is made or independently verified." },
                      { head: "DIRECTIVE 5R-FEATHERSTONE — FICTION", body: "Satirical SCP-style fictional directive; no real controlled-dissemination status or containment classification is asserted." },
                      { head: "CREATOR", body: "Damien Featherstone. Neophyte Founder, No Gas Labs. Judeo-Christian Folk Majick Wizard of the Fifth Realm. 2028 Presidential Candidate." },
                    ].map(({ head, body }) => (
                      <div key={head} style={{ marginBottom: 14, borderLeft: "2px solid #c8860a22", paddingLeft: 10 }}>
                        <div style={{
                          fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem",
                          color: "#c8860a88", letterSpacing: "0.1em", marginBottom: 3,
                        }}>{head}</div>
                        <div>{body}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      
        <div style={{ position: "fixed", bottom: 10, right: 10, zIndex: 1000, pointerEvents: "none", opacity: 0.3, fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", color: "#8b0000" }}>
          CASE NO. 2020-JC-000046 | DEF4US'28
        </div>
    </div>
    </>
  );
}
