window.CODE_LYRIC_PRESETS = {
  kok_masih_rindu: {
    renderMode: "cute",
    defaultAudio: "audio/kok-masih-rindu.mp4",
    audioLabel: "Kok Masih Rindu — Cute Light (Bawaan)",
    glTitle: "Kok Masih Rindu",
    glSubtitle: "Koplo Code Edition",
    tabMain: "Kok_Masih_Rindu.js",
    tabSecond: "koplo.css",
    bcSymbol: "tanpaKu",
    bcPrefix: "koplo › src › Kok_Masih_Rindu.js",
    termPrompt: "~/koplo (main) $",
    termCmd: "node Kok_Masih_Rindu.js",
    termOut: "▶ running koplo.js ...",
    termErr: "♥ still missing you: while(true)",
    totalDuration: 30.5,
    zoomOutAt: 31.0,
    cues: [
      { start: 0.0, dur: 0.25, mode: "type", text: "// Kok Masih Rindu", errors: "", acTrigger: "", acItems: "" },
      { start: 0.0, dur: 0.35, mode: "type", text: "import { rindu } from 'hati';", errors: "", acTrigger: "", acItems: "" },
      {
        start: 0.4, dur: 0.9, mode: "type",
        text: "const tanpaKu = {",
        errors: "", acTrigger: "tanp", acItems: "tanpaKu|const, ternyata|let, tetap|const",
        tooltipTop: "(const) tanpaKu", tooltipSub: "🙈 malu-malu"
      },
      { start: 1.3, dur: 0.7, mode: "type", text: '  malu: "malu",', errors: "", acTrigger: "", acItems: "" },
      { start: 2.0, dur: 0.4, mode: "type", text: "};", errors: "", acTrigger: "", acItems: "", badge: "▶ { malu: 'malu' } 🙈", badgeTone: "blue" },
      {
        start: 2.4, dur: 1.0, mode: "type",
        text: "let ternyata = aku;",
        errors: "", acTrigger: "terny", acItems: "ternyata|let, tanpaKu|const, tetap|const"
      },
      {
        start: 3.4, dur: 0.7, mode: "type",
        text: "function aduh() {",
        errors: "", acTrigger: "", acItems: "",
        tooltipTop: "(function) aduh", tooltipSub: "😫 aduh"
      },
      { start: 4.1, dur: 0.9, mode: "type", text: "  enggak.mau(", errors: "", acTrigger: "", acItems: "" },
      { start: 5.0, dur: 1.0, mode: "type", text: "    jauh.jauh,", errors: "", acTrigger: "", acItems: "" },
      {
        start: 6.0, dur: 1.2, mode: "type",
        text: "    dari.kamu",
        errors: "", acTrigger: "da", acItems: "dari|prop, dibebani|fn, await|kw"
      },
      { start: 7.2, dur: 0.4, mode: "type", text: "  );", errors: "", acTrigger: "", acItems: "" },
      { start: 7.6, dur: 0.4, mode: "type", text: "}", errors: "", acTrigger: "", acItems: "", badge: "▶ ✓ function aduh() siap", badgeTone: "green" },
      {
        start: 8.0, dur: 1.4, mode: "type",
        text: "aduh(enggak.kuat);",
        errors: "", acTrigger: "ad", acItems: "aduh|fn, aku|const, ada|let",
        tooltipTop: "(const) aduh", tooltipSub: "😫 aduh"
      },
      {
        start: 9.4, dur: 2.0, mode: "type",
        text: "aku.dibebani(rindu);",
        errors: "", acTrigger: "rind", acItems: "rindu|const, rindu|let, sayang|const"
      },
      {
        start: 11.4, dur: 1.6, mode: "type",
        text: "if (!enggakMau) {",
        errors: "", acTrigger: "engg", acItems: "enggakMau|const, enggak|let, const|kw"
      },
      {
        start: 13.0, dur: 2.8, mode: "type",
        text: "  kalau(enggak.ada, kamu);",
        errors: "", acTrigger: "kal", acItems: "kalau|fn, kamu|const, kuat|prop",
        badge: "▶ ✗ kamu: undefined 😳", badgeTone: "red"
      },
      { start: 15.8, dur: 0.4, mode: "type", text: "}", errors: "", acTrigger: "", acItems: "" },
      { start: 16.2, dur: 1.3, mode: "type", text: "const cinta = cinta;", errors: "", acTrigger: "", acItems: "" },
      {
        start: 17.5, dur: 1.8, mode: "type",
        text: "aku.nilai(sepuluh);",
        errors: "", acTrigger: "nil", acItems: "nilai|fn, await|kw, const|kw",
        badge: "★ nilai: 10/10", badgeTone: "amber",
        tooltipTop: "(const) sepuluh", tooltipSub: "💯 10/10 💘"
      },
      { start: 19.3, dur: 0.9, mode: "type", text: "while (true) {", errors: "", acTrigger: "", acItems: "" },
      {
        start: 20.2, dur: 1.6, mode: "type",
        text: "  ka.kamu(buat.candu);",
        errors: "", acTrigger: "bu", acItems: "buat|prop, bertemu|fn, await|kw"
      },
      {
        start: 21.8, dur: 1.8, mode: "type",
        text: "  ka.kamu(yang, kutunggu);",
        errors: "", acTrigger: "kutung", acItems: "kutunggu|var, kamu|const, kuat|prop"
      },
      {
        start: 23.6, dur: 2.3, mode: "type",
        text: "  tetap.rindu(walau,",
        errors: "", acTrigger: "", acItems: "",
        tooltipTop: "(const) rindu", tooltipSub: "💓 kangen"
      },
      {
        start: 25.9, dur: 1.8, mode: "type",
        text: "    terus.bertemu);",
        errors: "", acTrigger: "", acItems: "",
        badge: "▶ ⟳ rindu terus... ∞ 💞", badgeTone: "pink",
        tooltipTop: "(const) bertemu", tooltipSub: "💛 ketemu terus"
      },
      {
        start: 27.7, dur: 1.6, mode: "type",
        text: "  tu.tujuh(hari, seminggu);",
        errors: "", acTrigger: "seming", acItems: "seminggu|var, sepuluh|const, async|kw"
      },
      { start: 29.3, dur: 1.0, mode: "type", text: '  console.log("masih", gak);', errors: "", acTrigger: "", acItems: "" },
      { start: 30.3, dur: 0.2, mode: "type", text: "}", errors: "", acTrigger: "", acItems: "" }
    ]
  },

  ade_su_nikah: {
    renderMode: "cute",
    defaultAudio: "audio/ade-su-nikah.mp4",
    audioLabel: "Ade Su Nikah — Tunggu Kaka Datang (Bawaan)",
    glTitle: "Ade Su Nikah",
    glSubtitle: "Tunggu Kaka Datang",
    tabMain: "Ade_Su_Nikah.js",
    tabSecond: "maso_minta.css",
    bcSymbol: "tunggu",
    bcPrefix: "timur › src › Ade_Su_Nikah.js",
    termPrompt: "~/maso-minta (main) $",
    termCmd: "node Ade_Su_Nikah.js",
    termOut: "Checking src/Ade_Su_Nikah.js...",
    termErr: "error TS2322: Type 'harta' is too late for 'ade su nikah'.",
    totalDuration: 36.8,
    zoomOutAt: 37.5,
    cues: [
      { start: 0.0, dur: 0.25, mode: "type", text: "// Ade Su Nikah", errors: "", acTrigger: "", acItems: "" },
      { start: 0.0, dur: 0.25, mode: "type", text: "import { cinta } from 'hati';", errors: "", acTrigger: "", acItems: "" },
      {
        start: 0.3, dur: 0.7, mode: "type",
        text: "const tunggu = {",
        errors: "", acTrigger: "tung", acItems: "tunggu|const, ternyata|let, cinta|let",
        tooltipTop: "(const) tunggu", tooltipSub: "🚶 otw ke rumah"
      },
      { start: 1.0, dur: 0.75, mode: "type", text: '  kaka: "datang"', errors: "", acTrigger: "", acItems: "" },
      { start: 1.75, dur: 0.2, mode: "type", text: "};", errors: "", acTrigger: "", acItems: "", badge: "▶ { kaka: 'datang' }", badgeTone: "blue" },
      {
        start: 2.0, dur: 2.1, mode: "type",
        text: 'await kaka.moMaso("minta");',
        errors: "", acTrigger: "moMa", acItems: "moMaso|async, tunggu|const, cinta|let",
        badge: "▶ 💍 siap melamar", badgeTone: "blue"
      },
      {
        start: 4.2, dur: 2.25, mode: "type",
        text: "let ternyata = ade.balaeng;",
        errors: "", acTrigger: "bala", acItems: "balaeng|prop, ternyata|let, cinta|const",
        tooltipTop: "(let) ternyata", tooltipSub: "😳 plot twist"
      },
      {
        start: 6.55, dur: 1.8, mode: "type",
        text: 'ade.suCari("laeng");',
        errors: "", acTrigger: "suCa", acItems: "suCari|fn, balaeng|prop, cinta|let",
        badge: "▶ 💔 ade su cari laeng", badgeTone: "red"
      },
      {
        start: 8.5, dur: 2.1, mode: "type",
        text: "padahal(kaka.puCinta);",
        errors: "", acTrigger: "puCi", acItems: "puCinta|prop, ternyata|let, tetap|const",
        tooltipTop: "(const) puCinta", tooltipSub: "❤️ tulus banget"
      },
      {
        start: 10.65, dur: 1.8, mode: "type",
        text: 'kaka.tra("maeng-maeng");',
        errors: "", acTrigger: "", acItems: "",
        badge: "★ serius: 100%", badgeTone: "amber"
      },
      {
        start: 12.6, dur: 2.1, mode: "type",
        text: "jaoJao(kaka.datang);",
        errors: "", acTrigger: "dat", acItems: "datang|prop, cinta|let, await|kw"
      },
      { start: 14.8, dur: 1.85, mode: "type", text: 'let jawab = ade.pung("jawaban");', errors: "", acTrigger: "", acItems: "" },
      { start: 16.8, dur: 1.65, mode: "type", text: '// "O" nya apa? 🤔', errors: "", acTrigger: "", acItems: "" },
      { start: 18.55, dur: 2.05, mode: "type", text: 'ouw("ouw", "ouw", "ouw...");', errors: "", acTrigger: "", acItems: "" },
      {
        start: 20.7, dur: 2.35, mode: "type",
        text: 'if (ade.su("nikah")) {',
        errors: "", acTrigger: "nik", acItems: "nikah|string, balaeng|Error, tunggu|never",
        badge: "▶ ✗ ade: su nikah 😭", badgeTone: "red",
        tooltipTop: "(const) nikah", tooltipSub: "💍 terlambat..."
      },
      { start: 23.15, dur: 1.65, mode: "type", text: "  kaka.gayaLambat();", errors: "", acTrigger: "", acItems: "" },
      {
        start: 24.9, dur: 3.3, mode: "type",
        text: "  ade.sudeng(dia);",
        errors: "", acTrigger: "", acItems: "",
        badge: "▶ 💑 ade sudeng dia", badgeTone: "pink",
        tooltipTop: "(const) dia", tooltipSub: "😔 bukan kaka"
      },
      { start: 28.25, dur: 0.25, mode: "type", text: "}", errors: "", acTrigger: "", acItems: "" },
      {
        start: 28.6, dur: 2.3, mode: "type",
        text: "padahal(kaka);",
        errors: "", acTrigger: "", acItems: "",
        tooltipTop: "(const) kaka", tooltipSub: "😔 sudah berusaha"
      },
      {
        start: 31.05, dur: 1.85, mode: "type",
        text: 'kaka.suSiap("harta");',
        errors: "", acTrigger: "har", acItems: "harta|string, cinta|let, tunggu|const",
        badge: "★ modal: siap 💯", badgeTone: "amber"
      },
      { start: 32.9, dur: 0.6, mode: "type", text: "while (true) {", errors: "", acTrigger: "", acItems: "" },
      {
        start: 33.5, dur: 2.5, mode: "type",
        text: '  par.moMaso("minta");',
        errors: "", acTrigger: "moMa", acItems: "moMaso|fn, cinta|const, tunggu|let",
        badge: "▶ ⟳ telat datang... 💔", badgeTone: "pink"
      },
      { start: 36.1, dur: 0.4, mode: "type", text: "}", errors: "", acTrigger: "", acItems: "" }
    ]
  },

  ade_su_nikah_dark: {
    renderMode: "vscode",
    defaultAudio: "audio/ade-su-nikah.mp4",
    audioLabel: "Ade Su Nikah — Tunggu Kaka Datang (Bawaan)",
    glTitle: "Ade Su Nikah",
    glSubtitle: "Tunggu Kaka Datang",
    tabMain: "maso_minta.ts",
    tabSecond: "harta.d.ts",
    bcSymbol: "masoMinta",
    termPrompt: "~/maso-minta (main) $",
    termCmd: "npx tsc --noEmit maso_minta.ts",
    termOut: "Checking src/maso_minta.ts (TypeScript 5.8)",
    termErr: "error TS2322: Type 'harta' is too late for 'ade su nikah'.",
    totalDuration: 36.8,
    zoomOutAt: 34.8,
    cues: [
      {
        start: 0.0,
        dur: 0.35,
        mode: "type",
        text: "async function masoMinta(kaka: Cinta) {",
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 0.4,
        dur: 3.6,
        mode: "type",
        text: '  tunggu(kaka.datang).moMaso("minta");',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 4.2,
        dur: 4.1,
        mode: "type",
        text: '  ternyata(ade.balaeng).suCari("laeng");',
        errors: "balaeng",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 8.5,
        dur: 3.9,
        mode: "type",
        text: '  padahal(kaka.puCinta).tra("maeng-maeng");',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 12.6,
        dur: 4.0,
        mode: "type",
        text: '  jaoJao(kaka.datang, ade.pung("jawaban"));',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 16.8,
        dur: 1.6,
        mode: "type",
        text: '  // "O" nya apa?',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 18.6,
        dur: 4.3,
        mode: "type",
        text: '  ouw("ouw...").adeSu("nikah");',
        errors: '"nikah"',
        acTrigger: "nik",
        acItems: "nikah|void, balaeng|Error, tunggu|never"
      },
      {
        start: 23.2,
        dur: 4.8,
        mode: "type",
        text: "  kaka.gayaLambat(); ade.sudeng(dia);",
        errors: "dia",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 28.6,
        dur: 2.3,
        mode: "type",
        text: '  padahal(kaka.suSiap("harta"));',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 31.1,
        dur: 3.5,
        mode: "type",
        text: '  par.moMaso("minta");',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 34.7,
        dur: 0.4,
        mode: "type",
        text: "}",
        errors: "",
        acTrigger: "",
        acItems: ""
      }
    ]
  },

  ade_su_nikah_google: {
    renderMode: "google",
    defaultAudio: "audio/ade-su-nikah.mp4",
    audioLabel: "Ade Su Nikah — Tunggu Kaka Datang (Bawaan)",
    glTitle: "Ade Su Nikah",
    glSubtitle: "Tunggu Kaka Datang",
    tabMain: "maso_minta.ts",
    tabSecond: "harta.d.ts",
    bcSymbol: "masoMinta",
    termPrompt: "~/maso-minta (main) $",
    termCmd: "npx tsc --noEmit maso_minta.ts",
    termOut: "Checking src/maso_minta.ts...",
    termErr: "error TS2322: Type 'harta' is too late for 'ade su nikah'.",
    totalDuration: 36.8,
    zoomOutAt: 34.8,
    cues: [
      { start: 0.2, dur: 1.8, mode: "type", breakAfter: false, text: "Tunggu kaka datang" },
      { start: 2.0, dur: 2.1, mode: "type", breakAfter: true, text: "Mo maso minta" },
      { start: 4.2, dur: 2.3, mode: "type", breakAfter: false, text: "Ternyata ade balaeng" },
      { start: 6.6, dur: 1.8, mode: "type", breakAfter: true, text: "Su cari laeng" },
      { start: 8.5, dur: 2.1, mode: "type", breakAfter: false, text: "Padahal kaka pu cinta" },
      { start: 10.7, dur: 1.8, mode: "type", breakAfter: true, text: "Tra maeng maeng" },
      { start: 12.6, dur: 2.1, mode: "type", breakAfter: false, text: "Jao jao kaka datang" },
      { start: 14.8, dur: 1.9, mode: "type", breakAfter: true, text: "Ade pung jawaban" },
      { start: 16.8, dur: 1.7, mode: "type", breakAfter: true, text: '"O" nya apa?' },
      { start: 18.6, dur: 2.0, mode: "type", breakAfter: true, text: "Ouw ouw ouw ouw ouw ouw" },
      { start: 20.7, dur: 2.3, mode: "type", breakAfter: true, text: "Ouw ouw ade su nikah" },
      { start: 23.2, dur: 1.6, mode: "type", breakAfter: false, text: "Kaka gaya lambat" },
      { start: 24.9, dur: 3.4, mode: "type", breakAfter: true, text: "Ade sudeng dia" },
      { start: 28.6, dur: 2.3, mode: "type", breakAfter: false, text: "O ouw padahal kaka" },
      { start: 31.1, dur: 1.8, mode: "type", breakAfter: false, text: "Su siap harta" },
      { start: 33.0, dur: 3.5, mode: "type", breakAfter: true, text: "Par mo maso minta" }
    ]
  },

  the_cure_google: {
    renderMode: "google",
    defaultAudio: "audio/the-cure.mp4",
    glTitle: "The Cure",
    glSubtitle: "Song by Olivia Rodrigo",
    tabMain: "the_cure.ts",
    tabSecond: "antidote.d.ts",
    bcSymbol: "the_cure",
    termPrompt: "~/the-cure (main) $",
    termCmd: "npx tsc --noEmit the_cure.ts",
    termOut: "Checking src/the_cure.ts (TypeScript 5.8)",
    termErr: "error TS2345: Type 'love' is not assignable to type 'cure'.",
    totalDuration: 35.6,
    zoomOutAt: 33.8,
    cues: [
      { start: 0.7, dur: 6.1, mode: "type", breakAfter: true, text: "It's not enough" },
      { start: 6.8, dur: 0.1, mode: "type", breakAfter: true, text: "" },
      { start: 7.0, dur: 1.7, mode: "type", breakAfter: false, text: "All because my head" },
      { start: 8.7, dur: 2.1, mode: "type", breakAfter: true, text: "is full of poison" },
      { start: 10.9, dur: 1.6, mode: "type", breakAfter: false, text: "And my heart" },
      { start: 12.5, dur: 2.1, mode: "type", breakAfter: true, text: "is full of doubt" },
      { start: 14.7, dur: 1.4, mode: "type", breakAfter: false, text: "I got toxins" },
      { start: 16.1, dur: 1.8, mode: "type", breakAfter: true, text: "in my bloodstream" },
      { start: 18.0, dur: 1.5, mode: "type", breakAfter: false, text: "You tried so hard" },
      { start: 19.5, dur: 1.7, mode: "type", breakAfter: true, text: "to suck out" },
      { start: 21.3, dur: 1.4, mode: "type", breakAfter: false, text: "And it feels like" },
      { start: 22.7, dur: 1.9, mode: "type", breakAfter: true, text: "medication" },
      { start: 24.7, dur: 1.2, mode: "type", breakAfter: false, text: "And it's good" },
      { start: 25.9, dur: 1.7, mode: "type", breakAfter: true, text: "for me, I'm sure" },
      { start: 27.7, dur: 0.7, mode: "type", breakAfter: false, text: "But it" },
      { start: 28.4, dur: 1.1, mode: "type", breakAfter: false, text: "don't matter" },
      { start: 29.5, dur: 1.6, mode: "type", breakAfter: false, text: "how your love feels" },
      { start: 31.1, dur: 2.0, mode: "type", breakAfter: true, text: "anymore" },
      { start: 33.2, dur: 2.4, mode: "type", breakAfter: true, text: "It'll never be the cure" },
      { start: 36.0, dur: 2.0, mode: "type", breakAfter: true, text: "It'll never be the cure" },
      { start: 38.0, dur: 2.0, mode: "type", breakAfter: true, text: "It'll never be" }
    ]
  },

  the_cure: {
    renderMode: "vscode",
    defaultAudio: "audio/the-cure.mp4",
    glTitle: "The Cure",
    glSubtitle: "Song by Olivia Rodrigo",
    tabMain: "the_cure.ts",
    tabSecond: "antidote.d.ts",
    bcSymbol: "the_cure",
    termPrompt: "~/the-cure (main) $",
    termCmd: "npx tsc --noEmit the_cure.ts",
    termOut: "Checking src/the_cure.ts (TypeScript 5.8)",
    termErr: "error TS2345: Type 'love' is not assignable to type 'cure'.",
    totalDuration: 35.8,
    zoomOutAt: 34.0,
    cues: [
      {
        start: 0.0,
        dur: 0.7,
        mode: "type",
        text: "async function the_cure(love: Remedy) {",
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 0.8,
        dur: 4.5,
        mode: "type",
        text: '  // "it\'s not enough..."',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 7.0,
        dur: 3.7,
        mode: "type",
        text: '  all.because(my.head.is("full of poison"));',
        errors: "poison",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 10.9,
        dur: 3.6,
        mode: "type",
        text: '  and(my.heart.is("full of doubt"));',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 14.7,
        dur: 3.1,
        mode: "type",
        text: "  i.got(toxins.in(my.bloodstream));",
        errors: "toxins",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 18.0,
        dur: 3.1,
        mode: "type",
        text: '  await you.triedHard(toSuck("them out"));',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 21.3,
        dur: 3.2,
        mode: "type",
        text: '  and(it.feelsLike("medication"));',
        errors: "",
        acTrigger: "medica",
        acItems: "medication|Remedy, antidote|Option, placebo|boolean"
      },
      {
        start: 24.7,
        dur: 2.8,
        mode: "type",
        text: '  and(its.goodFor(me), "i\'m sure");',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 27.7,
        dur: 4.8,
        mode: "type",
        text: '  but.dontMatter(how, your.love.feels("anymore"));',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 32.7,
        dur: 1.5,
        mode: "type",
        text: '  itll.neverBe("the cure");',
        errors: '"the cure"',
        acTrigger: "never",
        acItems: "neverBe|void, alwaysBe|never, beTheCure|false"
      },
      {
        start: 34.3,
        dur: 0.4,
        mode: "type",
        text: "}",
        errors: "",
        acTrigger: "",
        acItems: ""
      }
    ]
  },

  midnight_api: {
    renderMode: "vscode",
    defaultAudio: "",
    glTitle: "Midnight Call",
    glSubtitle: "Custom Track",
    tabMain: "midnight.ts",
    tabSecond: "memories.d.ts",
    bcSymbol: "lateNightCall",
    termPrompt: "~/midnight (main) $",
    termCmd: "npx tsc --noEmit midnight.ts",
    termOut: "Compiling src/midnight.ts...",
    termErr: "error TS2532: Object 'us' is possibly 'undefined'.",
    totalDuration: 22,
    zoomOutAt: 19.0,
    cues: [
      {
        start: 0.0,
        dur: 0.9,
        mode: "type",
        text: "export async function lateNightCall(time: '02:00') {",
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 1.1,
        dur: 3.0,
        mode: "type",
        text: '  if (phone.rings && i.stillPickUp("again")) {',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 4.3,
        dur: 3.2,
        mode: "type",
        text: '    await promise.keep("stay till morning");',
        errors: "",
        acTrigger: "morn",
        acItems: "morning|Promise, forever|never, goodbye|void"
      },
      {
        start: 7.7,
        dur: 3.0,
        mode: "erase",
        text: "    // maybe_this_time_is_different",
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 10.9,
        dur: 3.4,
        mode: "type",
        text: '    throw new Error("still missing you");',
        errors: "Error",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 14.5,
        dur: 2.8,
        mode: "type",
        text: "    return silence.as(Memory);",
        errors: "silence",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 17.5,
        dur: 0.8,
        mode: "type",
        text: "  }",
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 18.4,
        dur: 0.4,
        mode: "type",
        text: "}",
        errors: "",
        acTrigger: "",
        acItems: ""
      }
    ]
  },

  blank_starter: {
    renderMode: "vscode",
    defaultAudio: "",
    glTitle: "My Song",
    glSubtitle: "Artist Name",
    tabMain: "my_song.ts",
    tabSecond: "types.d.ts",
    bcSymbol: "my_song",
    termPrompt: "~/lyrics (main) $",
    termCmd: "npx tsc --noEmit my_song.ts",
    termOut: "Checking src/my_song.ts...",
    termErr: "error TS2304: Cannot find name 'you'.",
    totalDuration: 15,
    zoomOutAt: 12.0,
    cues: [
      {
        start: 0.0,
        dur: 0.8,
        mode: "type",
        text: "async function my_song(feelings: Heart) {",
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 1.0,
        dur: 3.0,
        mode: "type",
        text: '  i.wrote("your name in every line");',
        errors: "",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 4.5,
        dur: 3.0,
        mode: "type",
        text: '  but.neverSent("the draft");',
        errors: "neverSent",
        acTrigger: "",
        acItems: ""
      },
      {
        start: 11.2,
        dur: 0.4,
        mode: "type",
        text: "}",
        errors: "",
        acTrigger: "",
        acItems: ""
      }
    ]
  }
};
