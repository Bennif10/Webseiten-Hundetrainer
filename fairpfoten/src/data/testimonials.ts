import type { Testimonial } from "@/types";

/**
 * Veröffentlichte Bewertungen aus dem Feedback-Formular (/feedback).
 *
 * Regeln:
 *   - NUR echtes Feedback eintragen, bei dem „Darf mein Feedback auf der Website
 *     erscheinen? Ja …“ angekreuzt wurde. Die Original-E-Mails bleiben als Nachweis
 *     im Postfach der Trainerin (eigener Ordner „Feedback“).
 *   - `comment`: vollständiger Kommentar, Absätze durch eine Leerzeile ("\n\n") trennen.
 *   - `highlight`: ein besonders treffender Satz – WÖRTLICH aus dem Kommentar –
 *     für die Karten zum Durchklicken. Fehlt er, wird der ganze Kommentar gezeigt.
 *   - `author`: Anzeigename aus der E-Mail; weglassen = „Anonym“.
 *   - `date`: Monat des Eingangs als "YYYY-MM".
 *   - Nur Tipp- und Leerzeichenfehler korrigieren, nichts inhaltlich ändern.
 *
 * Durchschnitt und Anzahl auf der Website werden automatisch berechnet.
 */
export const testimonials: Testimonial[] = [
  {
    author: "Silvia mit Sandy, Josy, Maggie, Mirela, Miruna, Penny und Wheels",
    date: "2026-11",
    ratings: { knowhow: 5, progress: 4, care: 5 },
    comment:
      "Sehr kompetent und vor allem auch sympathisch; geht auf individuelle Themen mit viel Wissen auf eine freundliche Art ein.",
  },
  {
    author: "Simon mit Mütze",
    date: "2026-11",
    ratings: { knowhow: 5, progress: 5, care: 5 },
    highlight:
      "Besonders schätzen wir, dass es ihr nicht einfach um einen funktionierenden Hund geht, sondern um gegenseitiges Verständnis und eine vertrauensvolle Beziehung.",
    comment: [
      "Steffi ist eine Hundetrainerin, die wirklich mit Leib und Seele bei ihrer Arbeit ist. Mit unglaublich viel Herz, Leidenschaft, Fachwissen und einem tollen Gespür für Mensch und Hund begleitet sie jedes Mensch-Hund-Team ganz individuell.",
      "Besonders schätzen wir, dass es ihr nicht einfach um einen funktionierenden Hund geht, sondern um gegenseitiges Verständnis und eine vertrauensvolle Beziehung. Sie hat uns dabei geholfen, unsere Hunde noch besser zu verstehen und ihre Persönlichkeiten bewusster wahrzunehmen.",
      "Für uns ist sie ganz klar die beste Hundetrainerin in der Umgebung. Wer eine Trainerin sucht, die ihren Beruf nicht nur ausübt, sondern wirklich lebt, ist bei Steffi genau richtig. Eine absolute Herzensempfehlung!",
    ].join("\n\n"),
  },
  {
    author: "Carola mit Emy",
    date: "2026-11",
    ratings: { knowhow: 5, progress: 3, care: 5 },
    comment:
      "Ich fühle mich sehr verstanden, es wird ehrlich und fair mit mir und dem Hund gearbeitet. Jeder Fortschritt wird honoriert und ich werde sehr bestärkt.",
  },
  {
    author: "Miri mit Kali",
    date: "2026-11",
    ratings: { knowhow: 5, progress: 5, care: 5 },
    highlight:
      "Sie hat uns dabei geholfen, eine wunderschöne Beziehung zu unserer Hündin aufzubauen, die auf gegenseitigem Vertrauen, Verständnis und Respekt basiert.",
    comment: [
      "Steffi hat uns auf dem Weg der Ausbildung unserer Junghündin begleitet und war dabei eine unglaublich große Bereicherung für uns. Durch ihre Arbeit haben wir nicht nur viel gelernt, sondern auch unseren Blick auf unsere Hunde, ihre Persönlichkeiten und individuellen Bedürfnisse noch einmal geschärft.",
      "Sie hat uns dabei geholfen, eine wunderschöne Beziehung zu unserer Hündin aufzubauen, die auf gegenseitigem Vertrauen, Verständnis und Respekt basiert.",
      "Steffi steht einem mit viel Herz, Leidenschaft und Fachwissen zur Seite. Man spürt, wie wichtig ihr jeder einzelne Hund und das Miteinander von Mensch und Hund sind.",
      "Wir sind sehr dankbar für die gemeinsame Zeit, all die wertvollen Impulse und freuen uns, auch weiterhin bei ihren Walk & Talks dabei zu sein.",
      "Eine Hundetrainerin, die wir von Herzen weiterempfehlen können! ❤️",
    ].join("\n\n"),
  },
  {
    // Anonym (Person hat „Ja – anonym“ gewählt)
    date: "2026-11",
    ratings: { knowhow: 5, progress: 5, care: 5 },
    highlight:
      "Wir sind durch nur eine Beratung bis jetzt schon so viel vorwärtsgekommen. Man fühlt sich wohl, wird ernst genommen und bekommt kompetente Hilfe angeboten.",
    comment:
      "Steffi hat super zugehört und unsere Probleme verstanden. Sie hat nicht einfach ein Programm abgespult, sondern sich auf unsere Probleme voll eingelassen und Hilfestellungen angeboten. Wir sind durch nur eine Beratung bis jetzt schon so viel vorwärtsgekommen. Man fühlt sich wohl, wird ernst genommen und bekommt kompetente Hilfe angeboten.",
  },
  {
    author: "Linda mit Smartie",
    date: "2026-12",
    ratings: { knowhow: 5, progress: 5, care: 5 },
    comment:
      "Steffi ist unheimlich wertschätzend und bringt mir bei, meiner Hündin Grenzen zu setzen ohne sie klein zu machen, sodass mein Hundeschulmuffel wieder Spaß an Gruppenstunden hat.",
  },
];
