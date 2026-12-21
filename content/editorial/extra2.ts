import type { Section } from "./types";

/** Segunda tanda de secciones adicionales (se concatena tras EXTRA). */
export const EXTRA2: Record<string, Section[]> = {
  "es:tools": [
    {
      h: "Cómo se mantienen las herramientas",
      p: [
        "Cada herramienta tiene pruebas automáticas sobre su lógica: el cálculo del ángulo, la suma del peso, las reglas del selector y la clasificación del comprobador. Cuando una norma o un criterio cambia, se actualiza la regla, la prueba y la guía a la vez.",
      ],
    },
  ],
  "es:ebooks": [
    {
      h: "Formato y lectura",
      p: [
        "Son archivos PDF, de modo que se leen sin conexión en el móvil, la tableta o el ordenador y también se pueden imprimir. Eso resulta útil cuando vas a una zona sin cobertura. Puedes descargar antes la muestra gratuita de cada uno para ver cómo se lee.",
      ],
    },
  ],
  "es:sub:equipamiento-bushcraft/fuego": [
    {
      h: "Seguridad con el fuego, resumida",
      ul: [
        "Elige un sitio despejado, lejos de ramas, hojarasca y raíces.",
        "Mantén agua o tierra a mano para controlar y apagar.",
        "No dejes el fuego sin vigilancia ni siquiera unos minutos.",
        "Apaga hasta que no quede calor: remueve, moja y comprueba con la mano.",
        "Retira los restos y deja el lugar como lo encontraste.",
      ],
    },
  ],
  "es:ebook:manual-de-afilado": [
    {
      h: "Cómo usar el manual en la práctica",
      ol: [
        "Lee primero la parte de método, con el cuchillo y la piedra al lado.",
        "Practica con un cuchillo barato antes de afilar el que más valoras.",
        "Apunta ángulo, granos y resultado en el registro de afilado.",
        "Relee los aceros cuando vayas a comprar un cuchillo nuevo.",
      ],
    },
  ],
  "en:guides": [
    {
      h: "What each guide gives you",
      ul: [
        "A short answer at the top, so you know whether the page is what you need.",
        "A structured body with tables and step-by-step methods.",
        "A list of common mistakes and a section of frequently asked questions.",
        "A take-away summary and pointers on where to go next.",
      ],
    },
  ],
  "en:tools": [
    {
      h: "Accessibility and devices",
      p: [
        "The tools are designed to work on phones, tablets and computers, with large controls and no need to install anything. They need no account and no connection once the page has loaded, which helps when you plan a trip with poor signal.",
      ],
    },
  ],
  "en:downloads": [
    {
      h: "How the sheets relate to the guides",
      p: [
        "The sheets are the printable end of the guides. The pack list comes from the guide on what to carry in the mountains, the bivouac list from the guide on sleeping out, the knots card from the guide on camping knots, the sharpening log from the [sharpening guide](/en/knives/sharpening/how-to-sharpen-a-knife) and the trip sheet from the safety guide. The Spanish originals have the full explanation; the English guides cover the sharpening and beginner material.",
      ],
    },
    {
      h: "How to use them with a group",
      p: [
        "If you go out with other people, print one list per person and compare. Differences usually reveal what someone forgot or carries in duplicate, and make it easy to share the weight of group items such as the shelter, the stove and the first-aid kit.",
      ],
    },
  ],
  "en:hub:consejos-bushcraft": [
    {
      h: "A note on safety",
      p: [
        "Bushcraft involves sharp tools, fire and unforgiving weather, and the guides treat risk conservatively. They recommend telling someone your route and return time, carrying warm clothing and water, and turning back in time if conditions worsen.",
      ],
    },
  ],
  "en:sub:cuchillos/bushcraft-y-monte": [
    {
      h: "Combining tools",
      p: [
        "The guide suggests thinking of the knife, a saw and an axe as a team rather than as rivals. The knife handles fine work, the saw cuts branches with little effort and little risk, and the axe is worth its weight only for heavier wood. On most short outings, a knife and a folding saw are plenty.",
      ],
    },
    {
      h: "Care and storage",
      p: [
        "Keep the knife clean, dry and sharp. After use, wipe the blade, dry it and, if it is carbon steel, apply a thin film of oil. Store it in a sheath that does not trap moisture and check it before every outing. These habits matter more than the exact steel.",
      ],
    },
  ],
  "en:sub:cuchillos/aceros-y-afilado": [
    {
      h: "Safety while sharpening",
      ul: [
        "Work on a stable surface, with the stone held firmly on a damp cloth or a holder.",
        "Keep your fingers behind the edge and move the blade away from your body.",
        "Check progress by looking and feeling the burr, never by running your thumb along the edge.",
        "Wash and dry the knife afterwards, and clean the stone according to its type.",
      ],
    },
    {
      h: "When to go further",
      p: [
        "When you can raise a burr evenly, remove it and test the edge on paper, you are ready to try finer stones, strop on leather or restore damaged edges. The guide covers each of those steps. If a blade is badly damaged, a professional sharpener can do what a stone at home cannot.",
      ],
    },
  ],
  "en:sub:consejos-bushcraft/iniciacion": [
    {
      h: "Respect for the land",
      p: [
        "Leave no trace is not a slogan here but a rule of practice: pack out what you carry in, keep fires small and legal, do not cut living trees and keep a respectful distance from wildlife and from other people.",
      ],
    },
    {
      h: "A realistic first-year shape",
      p: [
        "The calendar in the guide assumes one or two outings a month. Early outings are short and close to home, and the focus is clothing, shelter and knots. Later outings add a night out, then fire where it is allowed, then more ambitious plans. It is slow on purpose: good habits form faster when each step is easy to repeat.",
      ],
    },
    {
      h: "What the guide does not claim",
      p: [
        "It does not promise survival skills in a weekend, and it does not replace a course. It aims to help you start in an orderly, safe and legal way, and it points to training for the rest.",
      ],
    },
  ],
};
