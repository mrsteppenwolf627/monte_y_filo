import type { EditorialMap } from "./types";

/**
 * Capa editorial en inglés. Mismos criterios que la española: nada inventado, normativa citada y datos de fabricante con fecha.
 * Las guías con equivalente en inglés se enlazan en /en; la normativa y el resto del catálogo solo existen en español y se marcan «(in Spanish)».
 */
export const EN: EditorialMap = {
  "en:home": {
    sections: [
      {
        h: "What this site is, and what it is not",
        p: [
          "Bushcraft España is an independent information site about bushcraft, knives and mountain gear, written in Spanish with a smaller English section. It collects long, practical guides, interactive tools, printable sheets and, in Spanish, directories of gear models. The rule behind everything is simple: published data comes from the manufacturer and carries the date it was checked, regulations are cited, and nothing is presented as tested unless it was.",
          "The English section currently covers the essentials: how to start in bushcraft, how to choose a knife and how to sharpen it, plus three free tools. The rest of the catalogue, including the Spanish knife-law guide and the gear directories, is in Spanish only for now, and links to it are marked.",
        ],
      },
      {
        h: "Where to start",
        ul: [
          "New to bushcraft: read [Bushcraft for beginners](/en/bushcraft-tips/getting-started/bushcraft-for-beginners), which sets out an eight-step learning plan, a minimum kit and a realistic first year.",
          "Choosing a knife: [How to choose a bushcraft knife without overpaying](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife) explains grind, length, thickness, tang, steel, handle and sheath.",
          "Keeping it sharp: [How to sharpen a knife on a stone](/en/knives/sharpening/how-to-sharpen-a-knife) teaches the burr, the angle and how to check the edge.",
          "Quick answers: the [tools](/en/tools) run in your browser with no sign-up.",
        ],
      },
      {
        h: "How the content is checked",
        p: [
          "Each guide is written to be practised near home before it is relied on, and it ends with a plain summary and a list of common mistakes. Safety advice is conservative on purpose: outdoor activities and cutting tools carry real risk, and the site does not replace a first-aid course, a qualified professional or the emergency services (112 in Spain). Spanish rules on fire, camping, cutting wood and carrying knives change by region and season, so the guides point you to official sources rather than giving one-size answers.",
        ],
      },
    ],
  },

  "en:guides": {
    sections: [
      {
        h: "Three guides, in a sensible reading order",
        p: [
          "The English section is small on purpose: three long guides that cover the foundations. They are written to be read in order, because each one rests on the one before it.",
        ],
        ol: [
          "[Bushcraft for beginners](/en/bushcraft-tips/getting-started/bushcraft-for-beginners): what bushcraft is and is not, an eight-step learning plan, the minimum kit, what to buy first, respect for the environment and the rules in Spain, and how to practise safely.",
          "[How to choose a bushcraft knife without overpaying](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife): what you will do with it, the grind, length, thickness and weight, full or partial tang, carbon or stainless steel, handle and sheath, and how to try it before you buy.",
          "[How to sharpen a knife on a stone, step by step](/en/knives/sharpening/how-to-sharpen-a-knife): what sharpening is, the angle, the method, the burr, how to check the edge, common mistakes and how to restore a damaged edge.",
        ],
      },
      {
        h: "What the three guides agree on",
        ul: [
          "Buy little and buy well, then learn to use it before buying more.",
          "Practise close to home, with safety and respect for the rules, and make your first night out short and nearby.",
          "A well-maintained, well-sharpened knife of a decent steel beats a neglected one of a high-end steel.",
          "Master shelter and warmth before fire: cold and damp are a bigger risk than lacking a flame.",
        ],
      },
      {
        h: "The Spanish catalogue",
        p: [
          "Most of the site is in Spanish: many further guides on knives, bushcraft kit, camping gear and field skills, directories of gear and model data sheets. They are not translated yet, but they follow the same rules, and the [Spanish guide index](/guias) lists them all. If you read Spanish, the guide on knife law in Spain is the most useful one for anyone planning to carry a knife in the country.",
        ],
      },
      {
        h: "Free companions to the guides",
        p: [
          "Three [tools](/en/tools) apply the guides interactively, and the [downloads](/en/downloads) page offers printable checklists. The sheets are currently available in Spanish only, but they are mostly lists of items and are easy to follow with a dictionary.",
        ],
      },
    ],
    faq: [
      { q: "Are the guides free?", a: "Yes. All guides on the site are free to read, with no sign-up." },
      { q: "Is there a guide to Spanish knife law in English?", a: "Not yet. The [Spanish guide](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley) covers it, and the English [knife law checker](/en/tools/spanish-knife-law-checker) applies the main rules." },
      { q: "Do you test the products you mention?", a: "We do not claim to. Where we show model data, it comes from the manufacturer with the date it was checked." },
    ],
  },

  "en:tools": {
    sections: [
      {
        h: "Four small tools that run in your browser",
        p: [
          "These calculators and checkers solve one concrete question each, without sign-up and without sending your data to a server. Everything runs in your browser. Each one applies, interactively, something a guide explains in text.",
        ],
        ul: [
          "[Spanish knife law checker](/en/tools/spanish-knife-law-checker): gives an orientative classification of a knife under Spain's Weapons Regulation, from its type, blade length and number of edges.",
          "[Sharpening angle calculator](/en/tools/sharpening-angle): translates an angle into the millimetres you need to raise the spine of the blade on the stone.",
          "[Pack weight and checklist](/en/tools/pack-weight): adds up the weight of your list, breaks it down by category and compares it with your body weight.",
          "[Knife selector](/en/tools/knife-selector): three questions give you the features to look for in a field knife.",
        ],
      },
      {
        h: "What they are and are not",
        p: [
          "They are aids to a decision, not verdicts. The knife law checker is orientative and is not legal advice; the selector does not score models, it proposes features; the angle calculator gives a height, not a technique; and the pack tool shows a percentage, not how much you ought to carry. Each tool page explains the rules it uses so you can compare them with the guides: [how to choose a bushcraft knife](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife) and [how to sharpen a knife](/en/knives/sharpening/how-to-sharpen-a-knife).",
        ],
      },
      {
        h: "Privacy",
        p: [
          "None of the tools asks you to register. The pack tool keeps your list in your browser's local storage, not on a server, and it disappears if you clear the site's data, as the [cookie policy](/en/cookies) explains. The other tools store nothing.",
        ],
      },
      {
        h: "Which tool for which moment",
        ol: [
          "Before buying a knife: the knife selector for features and the knife law checker for the legal side.",
          "Before sharpening: the angle calculator alongside the sharpening guide.",
          "Before heading out: the pack weight tool to see what you are really carrying.",
          "After each trip: revise your list and trim what you did not use.",
        ],
      },
    ],
    faq: [
      { q: "Do the tools need an account?", a: "No. They work in your browser without registration." },
      { q: "Is anything stored?", a: "Only the pack list, in your browser's local storage. It is never sent to a server." },
      { q: "Can I rely on the knife law checker?", a: "It is orientative and based on the Weapons Regulation, but it is not legal advice. Check official sources for a real case." },
    ],
  },

  "en:downloads": {
    sections: [
      {
        h: "Five printable sheets",
        p: [
          "The downloads are checklists and logs meant to be used on paper, at home or in your pack. They are free and need no sign-up. They are written in Spanish for now, but they are made of short lists that are easy to follow, and each one comes from a guide on the site.",
        ],
        ul: [
          "**Mountain pack list**: a checklist for day trips and nights out.",
          "**Bivouac list**: kit and checks for spending the night outside.",
          "**Camping knots sheet**: the four basic knots and what each is for. It is for camping only and must not be used to secure people.",
          "**Sharpening log**: a place to note the angle, stones and result for each knife; it pairs with the [sharpening guide](/en/knives/sharpening/how-to-sharpen-a-knife).",
          "**Trip and emergency sheet**: to leave at home before you go, with route, times and contacts.",
        ],
      },
      {
        h: "How to get the most out of them",
        ol: [
          "Print the list and tick it off while packing at home, not on the trail.",
          "After each trip, note what you did not use and what you missed; the list improves with repetition.",
          "Leave the trip sheet with someone you trust: telling people your route is the first line of safety.",
          "Practise the knots ten minutes a day for a month before relying on them.",
          "Use the sharpening log to find which angle and grit work best for each knife.",
        ],
      },
      {
        h: "Digital alternatives",
        p: [
          "If you prefer an editable list, the [pack weight tool](/en/tools/pack-weight) lets you build one in your browser and see the total weight. For learning the basics in order, the [beginner's guide](/en/bushcraft-tips/getting-started/bushcraft-for-beginners) sets out a minimum kit list for a first night out.",
        ],
      },
    ],
    faq: [
      { q: "Are the sheets free?", a: "Yes, and they need no registration." },
      { q: "Are they available in English?", a: "Not yet; they are in Spanish only for now." },
      { q: "In what format?", a: "PDF, ready to print on A4." },
    ],
  },

  "en:hub:cuchillos": {
    sections: [
      {
        h: "What the knives section covers",
        p: [
          "This section collects what the site publishes about field knives and sharpening in English. Two subtopics have English pages: [bushcraft knives](/en/knives/bushcraft) and [sharpening](/en/knives/sharpening). The rest of the knives material, such as survival knives, folding knives, kitchen knives and Spanish knife law, exists in Spanish only for now and is reached through the [Spanish knives hub](/cuchillos).",
        ],
      },
      {
        h: "Three ideas that run through every knife guide",
        ul: [
          "**Geometry before steel**: blade thickness, grind and edge angle decide what a knife does well, long before hardness figures do.",
          "**Maintenance beats metallurgy**: a medium steel that is well heat-treated, sharpened and cared for outperforms a premium one that is neglected.",
          "**A dull knife is a dangerous knife**: it makes you press harder and slip sooner, so learning to sharpen is the best first investment.",
        ],
      },
      {
        h: "Carbon or stainless, in two lines",
        p: [
          "Carbon steels sharpen easily and rust if you do not dry them; stainless steels ask for less care and usually take a little more effort to sharpen. Between them sit semi-stainless steels, and above them powder steels, which hold an edge longer at the price of a harder sharpening. None is the best one: choose according to use, to the maintenance you will actually do and to your experience.",
        ],
      },
      {
        h: "The law comes first, in Spain",
        p: [
          "In Spain nearly all knives and folding knives can be owned freely by adults, with exceptions: daggers, automatic knives and sword-sticks are prohibited, and manually opened folding knives may not exceed 11 cm of blade, measured from the handle stop. Carrying a bladed weapon outside the home requires a justifiable need that officers assess in context, so the sensible practice is to carry it stowed in your pack and only for an activity that justifies it. The full explanation, with article numbers, is in the Spanish guide [Cuchillos y navajas en España: qué dice la ley](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley) (in Spanish); the [Spanish knife law checker](/en/tools/spanish-knife-law-checker) applies the main rules in English. This is general information, not legal advice.",
        ],
      },
    ],
    faq: [
      { q: "What is a good first knife for bushcraft?", a: "A fixed blade of roughly 9 to 11 cm, 3 to 4 mm thick, with a straight spine and a scandi or convex grind. The [guide](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife) explains each criterion." },
      { q: "Is it legal to carry a knife in the countryside in Spain?", a: "It depends on the type of knife and on whether there is a need that justifies carrying it. Keep it stowed and carry it only for a suitable activity." },
      { q: "Should I learn to sharpen before buying a better knife?", a: "Yes. A well-formed edge on a modest knife beats a poor edge on an expensive one; see the [sharpening guide](/en/knives/sharpening/how-to-sharpen-a-knife)." },
    ],
  },

  "en:hub:consejos-bushcraft": {
    sections: [
      {
        h: "What the tips section covers",
        p: [
          "The tips section gathers the habits and techniques of bushcraft: where to begin, how to build up skills in a sensible order and how to practise safely. The English edition has one subtopic so far, [getting started](/en/bushcraft-tips/getting-started), built around a single long guide. The Spanish edition goes further, with guides on fire, shelter, knots and safety, which you can find through the [Spanish tips hub](/consejos-bushcraft).",
        ],
      },
      {
        h: "Shelter and warmth before fire",
        p: [
          "One of the most repeated ideas in the beginner's guide is to master shelter before fire. Cold and damp are a bigger risk than lacking a flame, and layered clothing, a reasonable shelter, and enough food and water solve more situations than any firelighting technique. Fire comes afterwards, and always after a check: is it allowed here and now? In many areas and seasons in Spain, fire is prohibited because of wildfire risk, and a stove is the first choice for cooking.",
        ],
      },
      {
        h: "How to learn without hurting yourself",
        ol: [
          "Buy little and buy well, and learn to use it before buying more.",
          "Practise near home, with safety and respect for the rules.",
          "Make your first night out short and close, and review it afterwards.",
          "Train in stages and write down what happened; it works better than attempting hard techniques in the field.",
          "Get training: books, courses, clubs and practice with other people.",
        ],
      },
      {
        h: "Respect for the land and the rules",
        p: [
          "Practising bushcraft in Spain means complying with rules on fire, camping, cutting wood and protected areas, which vary by region, municipality and time of year. The guides point you to official sources and ask you to check before you leave. They also ask you to leave the place better than you found it and not to cut living trees.",
          "The content is educational and is not a substitute for in-person training or professional medical advice; a first-aid course for mountain use teaches by practice what a text can only summarise. In an emergency in Spain, call 112.",
        ],
      },
    ],
    faq: [
      { q: "Where do I start?", a: "With planning, clothing, knots, shelter and basic tools, following the eight-step plan in [Bushcraft for beginners](/en/bushcraft-tips/getting-started/bushcraft-for-beginners)." },
      { q: "Can I light a fire anywhere?", a: "No. Check that it is legal and safe where you are and at that time of year." },
      { q: "Is the English section complete?", a: "Not yet. The Spanish edition has more guides, and the English one will grow." },
    ],
  },

  "en:sub:cuchillos/bushcraft-y-monte": {
    sections: [
      {
        h: "Choosing a bushcraft knife",
        p: [
          "A bushcraft knife is a fixed blade designed for carving, preparing tinder and working around camp. The guide [How to choose a bushcraft knife without overpaying](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife) starts from a question rather than a product: what are you going to do with it? From there it works through the details that matter.",
        ],
      },
      {
        h: "The criteria that keep coming up",
        ul: [
          "**Blade**: fixed, around 9 to 11 cm so you can control the work, 3 to 4 mm thick, with a straight spine at 90 degrees.",
          "**Grind**: scandi or convex; the scandi is easy to sharpen in the field.",
          "**Tang**: full tang if you intend to baton, that is, to strike the spine to split small logs.",
          "**Steel**: a known, maintainable steel. Carbon steels sharpen easily and rust; good stainless simplifies upkeep.",
          "**Handle and sheath**: comfortable, secure and reliable. The sheath is part of the safety.",
        ],
      },
      {
        h: "Practise safely, and learn to sharpen",
        p: [
          "The guide recommends learning to sharpen before spending more, and learning the safe techniques first: the safety circle, short cuts and a stable support. A knife works best combined with a saw and an axe, each for its own job, and used within the rules on carrying it. Spanish law on knives is covered in Spanish in [Cuchillos y navajas en España](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley); the [law checker](/en/tools/spanish-knife-law-checker) gives an orientative answer in English.",
        ],
      },
      {
        h: "Tools to narrow your choice",
        p: [
          "The [knife selector](/en/tools/knife-selector) asks three questions and returns the features to look for, and the [sharpening guide](/en/knives/sharpening/how-to-sharpen-a-knife) takes you from there. Directories of specific models exist in Spanish only for now; they explain each model, for whom it fits and what to check, using manufacturer data and no invented reviews.",
        ],
      },
    ],
    faq: [
      { q: "Do I need a full tang?", a: "Only if you will strike the spine to split small logs. For carving and light work it is not essential." },
      { q: "Carbon or stainless?", a: "Carbon sharpens easily and rusts if not dried; stainless needs less upkeep. Choose by the care you will give it." },
      { q: "What blade length is best?", a: "Around 9 to 11 cm helps you control the work." },
    ],
  },

  "en:sub:cuchillos/aceros-y-afilado": {
    sections: [
      {
        h: "Sharpening is most of the story",
        p: [
          "A good steel badly sharpened cuts worse than a modest one with a well-formed edge. The guide [How to sharpen a knife on a stone](/en/knives/sharpening/how-to-sharpen-a-knife) explains that sharpening means forming a burr along the whole edge and then removing it, and that the central skill is holding a constant angle.",
        ],
      },
      {
        h: "The method in outline",
        ol: [
          "Choose an angle, usually the one the maker recommends, and keep it constant.",
          "Work one side with a medium stone until a burr forms along the entire edge.",
          "Repeat on the other side to move the burr across, then reduce your pressure with alternating strokes.",
          "Finish with a fine stone and strop on leather or card.",
          "Check the edge on paper or a tomato, and correct what you find.",
        ],
      },
      {
        h: "Stones, grits and angle",
        p: [
          "A medium and a fine stone cover almost every use; coarse grit is for repairing chips or restoring very dull edges. Respect the manufacturer's angle and use visual references. The [sharpening angle calculator](/en/tools/sharpening-angle) turns an angle into the height at which to hold the spine, so you have something to see instead of guessing.",
        ],
      },
      {
        h: "Common problems",
        ul: [
          "A wobbling angle rounds the edge; use a visual reference.",
          "Too much pressure tears the stone and the burr; use light pressure and long strokes.",
          "Skipping the burr check means you never know whether you finished a side.",
          "Practise first on cheap knives before working on one you value.",
        ],
        p: [
          "The Spanish edition goes deeper on stones and steels, including a guide to damascus steel and a directory of sharpening gear; start from the [Spanish sharpening hub](/cuchillos/aceros-y-afilado).",
        ],
      },
    ],
    faq: [
      { q: "What angle should I sharpen at?", a: "The one the maker recommends, held constant. The [calculator](/en/tools/sharpening-angle) helps you set a visual reference." },
      { q: "Which grits do I need?", a: "One medium and one fine stone cover almost every use." },
      { q: "How do I know it is sharp?", a: "Check on paper or a tomato; the guide explains how to detect the burr." },
    ],
  },

  "en:sub:consejos-bushcraft/iniciacion": {
    sections: [
      {
        h: "Getting started in bushcraft",
        p: [
          "This page is the English entry point for beginners. It is built around one long guide, [Bushcraft for beginners: where to start](/en/bushcraft-tips/getting-started/bushcraft-for-beginners), which defines what bushcraft is and is not and turns it into a learning plan you can follow.",
        ],
      },
      {
        h: "The plan in eight steps",
        p: [
          "The guide organises learning as eight steps, from planning and clothing to knots, shelter, tools and fire, ending in a first short night out. The order is deliberate: each step reduces the risk of the next. It also offers a realistic calendar for your first year, with one or two outings a month, so you do not attempt everything at once.",
        ],
      },
      {
        h: "Minimum kit and what to buy first",
        ul: [
          "Suitable clothing, which is the most important and least showy part of the kit.",
          "A simple shelter: tarp, hammock or tent.",
          "A reasonable fixed knife, chosen with the [knife guide](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife).",
          "Water and a way to treat it.",
          "A reliable way to light a fire, used only where fire is allowed.",
        ],
      },
      {
        h: "Practise safely and legally",
        p: [
          "Practise close to home, check the rules for fire, camping and protected areas before every trip, and leave the place cleaner than you found it. The guide has a section on where to practise legally in Spain. The content is educational and does not replace a course or a medical professional; in an emergency in Spain, call 112.",
        ],
      },
    ],
    faq: [
      { q: "What should I buy first?", a: "Little and well chosen: suitable clothing, a simple shelter and a reasonable fixed knife." },
      { q: "How long does it take to learn?", a: "The guide proposes a first year with one or two outings a month; progress comes from repetition." },
      { q: "Where can I practise?", a: "Where the local rules allow it. Check regional and protected-area rules first." },
    ],
  },

  "en:tool:knife-checker": {
    sections: [
      {
        h: "What the checker does",
        p: [
          "The Spanish knife law checker gives an orientative classification of a knife under Spain's Weapons Regulation (Real Decreto 137/1993). You tell it whether the knife is fixed, folding or automatic, how long the blade is in centimetres and whether it is double-edged and pointed. It answers whether the knife falls among the prohibited items, is freely owned but restricted when carried, or does not clearly fit either.",
          "It runs entirely in your browser and nothing you type is sent to a server. It is an aid to understanding the rule, not a ruling, and it is not legal advice.",
        ],
      },
      {
        h: "The rule behind it",
        p: [
          "The classification uses the consolidated text of the Regulation published in the BOE, consulted on 17 December 2026, and three articles: 4.1.f, which lists daggers and automatic knives among the prohibited weapons; 5.3, which prohibits folding knives with a blade over 11 cm; and 146, which regulates carrying bladed weapons outside the home.",
        ],
      },
      {
        h: "Reading the result",
        ul: [
          "**Prohibited**: automatic knives of any size; daggers (blade under 11 cm, two edges and pointed); and manually opened folding knives over 11 cm.",
          "**Freely owned, restricted to carry**: adults may own it, but carrying it outside the home requires a justifiable need that officers assess in context.",
          "**Unclear**: a double-edged pointed knife over 11 cm does not clearly fit either category; consult official sources.",
        ],
        p: [
          "The 11 cm limit for folding knives is measured from the handle stop to the tip. When in doubt between two measurements, use the longer one.",
        ],
      },
      {
        h: "What it cannot tell you",
        p: [
          "It does not know regional or municipal rules, the rules of a particular protected area, a transport company or another country, and it cannot judge the need that justifies carrying a knife on a given day. The practical rule is to carry a knife stowed in your pack and only for an activity that justifies it, avoiding leisure venues, gatherings and events. The full legal explanation is in the Spanish guide [Cuchillos y navajas en España: qué dice la ley](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley) (in Spanish).",
        ],
      },
    ],
    faq: [
      { q: "Is this legal advice?", a: "No. It is an orientative classification; check official sources or a professional for a real case." },
      { q: "Is what I type saved?", a: "No. It runs in your browser and nothing is sent to a server." },
      { q: "How is the blade measured?", a: "From the handle stop to the tip, with a ruler or calipers on the knife itself." },
    ],
  },

  "en:tool:sharpening-angle": {
    sections: [
      {
        h: "What the calculator is for",
        p: [
          "When you sharpen by hand on a stone, the angle is the central skill: hold it constant and you form a clean edge; let it wander and the edge rounds off. This calculator turns an angle into something you can see: how many millimetres to raise the spine of the blade above the stone to sharpen at that angle, on each side. You can then use a visual reference, such as a coin or a spacer, instead of guessing.",
        ],
      },
      {
        h: "The formula",
        p: [
          "The spine height is the width of the blade, from the edge to the spine, multiplied by the sine of the angle. It is right-triangle trigonometry: the blade width is the hypotenuse and the height is the side opposite the angle. For a blade 25 mm wide sharpened at 15 degrees per side, the spine should sit about 6.5 mm above the stone; at 20 degrees, about 8.5 mm.",
        ],
        ol: [
          "Measure the blade width in millimetres, from edge to spine, at the place you will sharpen.",
          "Enter the angle you want per side.",
          "Prop the spine at the height shown and keep that reference on every stroke.",
          "Repeat on the other side at the same height.",
        ],
      },
      {
        h: "Which angle to choose",
        p: [
          "The right angle depends on the knife and its use: finer edges cut better and wear faster; more obtuse edges stand up to harder work. The general advice in [How to sharpen a knife on a stone](/en/knives/sharpening/how-to-sharpen-a-knife) is to respect the maker's angle and hold it constant, and for scandi-ground bushcraft knives to follow the existing bevel.",
        ],
      },
      {
        h: "Limits",
        p: [
          "The calculation gives a height, not a technique. A blade that narrows toward the tip needs the height recalculated along the edge, and an uneven spine needs extra attention. The tool does not replace checking the result: the guide explains how to detect the burr and test the edge on paper or a tomato.",
        ],
      },
    ],
    faq: [
      { q: "What if the blade width changes along the edge?", a: "The spine height changes with it. Recalculate for the area you are sharpening, especially near the tip." },
      { q: "Is the height per side?", a: "Yes, and you keep the same height on both sides." },
      { q: "Which angle if I do not know?", a: "Use the maker's recommendation; if it is not published, start from the angle the edge already has." },
    ],
  },

  "en:tool:pack-weight": {
    sections: [
      {
        h: "A list, a total and a percentage",
        p: [
          "The pack weight tool does one concrete thing: it tells you how much you are really carrying. You add each item with its category and weight in grams, tick those already packed, and the tool totals the weight, breaks it down by category and, if you enter your body weight, shows what percentage of it the load represents. It also counts the items still to pack.",
          "Everything is kept in your browser's local storage and nothing is sent to a server, as the [cookie policy](/en/cookies) explains. If you clear the site's data, the list is gone.",
        ],
      },
      {
        h: "How to get the most from it",
        ol: [
          "Start with the ten mountain essentials: navigation, sun protection, insulation, illumination, first aid, fire, repairs, food, water and emergency shelter.",
          "Weigh each item on a kitchen scale; a published weight is approximate and sometimes leaves out cases or accessories.",
          "Group items by category, such as shelter, clothing, cooking, water and food, and safety, to see where the weight goes.",
          "Check the percentage of your body weight and decide what can be lightened.",
          "Revise the list after every trip: whatever you did not use is a candidate to stay at home.",
        ],
      },
      {
        h: "What is a reasonable weight?",
        p: [
          "There is no single figure. It depends on your fitness, the terrain, the number of days and the season, which is why the tool shows a percentage rather than a recommendation. The guides repeat one priority: lighten what is surplus, but never safety. Water and food also change weight along the route, so it helps to calculate both the departure and the arrival load.",
        ],
      },
      {
        h: "Packing the weight well",
        p: [
          "Calculating is not the same as packing well. Keep heavy items close to your back, what you need at hand at the top or in pockets, and everything grouped in bags. If the total seems high, check the empty weight of the pack and of the heaviest pieces, usually the shelter and sleeping bag, before you strip the list. The [beginner's guide](/en/bushcraft-tips/getting-started/bushcraft-for-beginners) includes a basic kit list for a first night out.",
        ],
      },
    ],
    faq: [
      { q: "Are my lists stored on a server?", a: "No. They are kept in your browser and never sent to a server." },
      { q: "What percentage of my weight should I carry?", a: "It depends on fitness, terrain and duration. The tool calculates it; the decision is yours." },
      { q: "Should I include water and food?", a: "Yes, as items. Remember their weight falls along the route." },
    ],
  },

  "en:tool:knife-selector": {
    sections: [
      {
        h: "Three questions, a list of features",
        p: [
          "The knife selector does not recommend a model: it tells you which features to look for. Answer three questions and it returns the type of knife (fixed or folding), a blade length range, the steel type (carbon or stainless) and, where relevant, a thickness. It runs in your browser and does not save your answers.",
        ],
        ul: [
          "**What you will do**: carving and woodwork, hiking, or heavy work.",
          "**Whether it will often be wet**.",
          "**Whether you are a beginner** or already sharpen and maintain knives.",
        ],
      },
      {
        h: "How the result is decided",
        p: [
          "The rules are simple and explainable, and you can check them against the guide [How to choose a bushcraft knife without overpaying](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife). For hiking it suggests a folding knife with a 60 to 90 mm blade; for carving, a fixed knife of 80 to 110 mm and 2.5 to 3.5 mm thick; and for heavy work, a fixed knife of 100 to 130 mm and 3 to 4 mm. For steel, wet conditions suggest stainless; beginners and carving suggest carbon, because it sharpens easily; and otherwise stainless.",
          "These are general criteria, not universal truths. What matters most is the maintenance you are prepared to do.",
        ],
      },
      {
        h: "Using the result",
        ol: [
          "Check the suggested blade length against the law: in Spain manually opened folding knives may not exceed 11 cm; use the [knife law checker](/en/tools/spanish-knife-law-checker).",
          "Look for models with those features; directories of models are in Spanish for now, starting from the [Spanish knives hub](/cuchillos).",
          "Learn to sharpen before spending more, using [How to sharpen a knife on a stone](/en/knives/sharpening/how-to-sharpen-a-knife).",
        ],
      },
      {
        h: "Limits",
        p: [
          "A three-question tool does not replace holding a knife in your hand or thinking about your real use. It does not score models or compare brands, and it ignores personal preferences such as handle type. It exists to narrow the search and keep you from being led by appearance.",
        ],
      },
    ],
    faq: [
      { q: "Does it recommend a specific model?", a: "No. It returns features to look for: type, blade length, steel and an approximate thickness." },
      { q: "Why stainless when it is wet?", a: "Because it needs less protection against corrosion. Carbon sharpens more easily but rusts if not dried." },
      { q: "Are my answers saved?", a: "No. Everything happens in your browser." },
    ],
  },

  "en:info:about": {
    sections: [
      {
        h: "What Bushcraft España is",
        p: [
          "Bushcraft España is an information site about bushcraft, knives and mountain gear, written mainly in Spanish with an English section. It brings together long practical guides, interactive tools, printable sheets, ebooks and, in Spanish, directories of gear. The owner's details and contact information are in the [legal notice](/en/legal-notice).",
        ],
      },
      {
        h: "How we work",
        ul: [
          "**Cited regulations**: when we discuss the law, we cite the text and the articles, and we remind you that the information is educational, not legal advice.",
          "**Dated manufacturer data**: model sheets record what the manufacturer publishes, with the date it was checked; what is not published is marked as such and never filled in from memory.",
          "**No invented reviews**: we do not say we tested a product we did not test, and we publish no scores, ratings or prices.",
          "**Labelled images**: photos are open-licence with their author credited, or AI-generated images, always marked as such.",
          "**Visible update dates** on guides and sheets.",
        ],
      },
      {
        h: "What you will find",
        ul: [
          "[Guides](/en/guides) on knives, sharpening and getting started in bushcraft.",
          "[Tools](/en/tools) that run in your browser.",
          "[Downloads](/en/downloads): free printable sheets.",
          "A much larger [Spanish edition](/guias) with more guides and gear directories.",
        ],
      },
      {
        h: "How the site is funded, and a caution",
        p: [
          "The site is free to read. Some purchase links are Amazon affiliate links: if you buy through them we may earn a commission at no extra cost to you, which does not change the data published or buy recommendations (see the [affiliate disclosure](/en/affiliates)). Outdoor activities and cutting tools carry risks, and nothing here replaces a course, a medical professional or the emergency services (112 in Spain). If you find an error, you can report it using the contact details in the legal notice.",
        ],
      },
    ],
  },

  "en:info:affiliates": {
    sections: [
      {
        h: "How the affiliate links work",
        p: [
          "Some links on this site lead to Amazon and are affiliate links. If you buy after clicking one, Amazon may pay us a commission on a qualifying purchase and you pay nothing extra. These links are marked on the page itself, usually with the \"See on Amazon\" button in the directories, and they carry the attribute that tells search engines they are advertising.",
          "A link opens the search for the model on Amazon España, not a specific listing. Which product and which seller you choose is up to you.",
        ],
      },
      {
        h: "What the commission does not change",
        ul: [
          "**The data**: model sheets record what the manufacturer publishes, with the date it was checked, whether or not the product has a link.",
          "**The recommendations**: we do not rank models by commission or publish scores. Each directory explains for whom a model fits and what to check.",
          "**The guides**: the buying criteria are written independently of the products. If a guide says a knife does not need certain features, it says so even if a product with those features carries a link.",
          "**Prices**: we do not publish them, because they change and a commission must not influence them.",
        ],
      },
      {
        h: "Where you will see the links",
        p: [
          "Mainly in the gear directories and model sheets, which are in Spanish for now. The guides and tools do not depend on purchase links. More about the project is in the [About page](/en/about).",
        ],
      },
    ],
  },
};
