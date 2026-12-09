/* Tome 2 — Niveau intermédiaire. Même format que tome1.js */
(window.MEDINE = window.MEDINE || { tomes: [] }).tomes.push({
  id: 2,
  title: "Tome 2",
  subtitle: "Consolider la grammaire",
  desc: "Duel, impératif, كان et إنّ, élatif, relatifs, nombres, subjonctif et apocopé.",
  color: "#2563a8",
  lessons: [
    {
      t: "Le duel (1) : forme de base", ar: "الْمُثَنَّى",
      g: [
        "Le **duel** (deux) ajoute **ـَانِ** au nominatif : كِتَابٌ → كِتَابَانِ ; سَيَّارَةٌ → سَيَّارَتَانِ.",
        "Démonstratifs : **هٰذَانِ** (m.), **هَاتَانِ** (f.).",
        "Pronoms : **هُمَا** (eux deux / elles deux), **أَنْتُمَا** (vous deux).",
        "L'adjectif s'accorde aussi au duel : طَالِبَانِ جَدِيدَانِ."
      ],
      ex: [
        ["هٰذَانِ طَالِبَانِ.", "Ce sont deux étudiants."],
        ["هَاتَانِ بِنْتَانِ صَغِيرَتَانِ.", "Ce sont deux petites filles."],
        ["فِي الْفَصْلِ مُدَرِّسَانِ.", "Il y a deux enseignants dans la classe."],
        ["هُمَا أَخَوَانِ.", "Ils sont deux frères."],
        ["عِنْدِي سَيَّارَتَانِ.", "J'ai deux voitures."]
      ],
      v: [
        ["هٰذَانِ", "ces deux (m.)"], ["هَاتَانِ", "ces deux (f.)"], ["هُمَا", "eux deux"], ["أَنْتُمَا", "vous deux"],
        ["عَيْنَانِ", "deux yeux"], ["يَدَانِ", "deux mains"], ["وَالِدَانِ", "parents"], ["يَوْمَانِ", "deux jours"]
      ],
      q: [
        ["Duel de كِتَابٌ :", ["كِتَابَانِ", "كُتُبٌ", "كِتَابُونَ"]],
        ["« Ces deux filles » :", ["هَاتَانِ الْبِنْتَانِ", "هٰذَانِ الْبِنْتَانِ", "هٰؤُلَاءِ الْبِنْتَانِ"]],
        ["Duel de سَيَّارَةٌ :", ["سَيَّارَتَانِ", "سَيَّارَةَانِ", "سَيَّارَاتٌ"]]
      ]
    },
    {
      t: "Le duel (2) : cas et verbes", ar: "إِعْرَابُ الْمُثَنَّى",
      g: [
        "À l'accusatif et au génitif, le duel prend **ـَيْنِ** : رَأَيْتُ طَالِبَيْنِ، فِي يَوْمَيْنِ.",
        "En annexion, le ن tombe : كِتَابَا الطَّالِبِ ; يَدَايَ / يَدَيَّ (mes deux mains).",
        "Verbes au duel — passé : ذَهَبَا (ils deux), ذَهَبَتَا (elles deux), ذَهَبْتُمَا (vous deux).",
        "Présent : يَذْهَبَانِ، تَذْهَبَانِ."
      ],
      ex: [
        ["قَرَأْتُ كِتَابَيْنِ.", "J'ai lu deux livres."],
        ["سَافَرْتُ مَعَ صَدِيقَيْنِ.", "J'ai voyagé avec deux amis."],
        ["الطَّالِبَانِ يَدْرُسَانِ مَعًا.", "Les deux étudiants étudient ensemble."],
        ["ذَهَبَتَا إِلَى الْمَدْرَسَةِ.", "Elles (deux) sont allées à l'école."],
        ["غَسَلْتُ يَدَيَّ.", "Je me suis lavé les mains."]
      ],
      v: [
        ["مَعًا", "ensemble"], ["أُسْبُوعٌ", "semaine"], ["شَهْرٌ", "mois"], ["سَنَةٌ", "année"],
        ["لُغَةٌ", "langue"], ["أُذُنَانِ", "deux oreilles"], ["رِجْلَانِ", "deux pieds"], ["سَاعَتَانِ", "deux heures"]
      ],
      q: [
        ["« J'ai vu deux enfants » :", ["رَأَيْتُ وَلَدَيْنِ", "رَأَيْتُ وَلَدَانِ", "رَأَيْتُ أَوْلَادٌ"]],
        ["« Ils (deux) étudient » :", ["يَدْرُسَانِ", "يَدْرُسُونَ", "يَدْرُسُ"]],
        ["« Les deux livres de l'étudiant » :", ["كِتَابَا الطَّالِبِ", "كِتَابَانِ الطَّالِبِ", "الْكِتَابَانِ الطَّالِبِ"]]
      ]
    },
    {
      t: "Les pronoms compléments", ar: "ضَمَائِرُ النَّصْبِ وَالْجَرِّ",
      g: [
        "Les suffixes s'attachent aux verbes comme complément : رَأَيْتُهُ (je l'ai vu), سَأَلْتُهَا (je l'ai interrogée).",
        "« Me » s'écrit **ـنِي** après un verbe : سَأَلَنِي (il m'a demandé), سَاعِدْنِي (aide-moi).",
        "Avec les prépositions : مِنِّي، عَنْهُ، إِلَيْهِ، عَلَيْكَ، فِيهَا، لَهُمْ.",
        "Devant un suffixe, ـتُمْ devient ـتُمُو : رَأَيْتُمُوهُ (vous l'avez vu)."
      ],
      ex: [
        ["هَلْ رَأَيْتَ الْمُدِيرَ؟ نَعَمْ، رَأَيْتُهُ.", "As-tu vu le directeur ? Oui, je l'ai vu."],
        ["سَأَلَنِي الْمُدَرِّسُ سُؤَالًا.", "L'enseignant m'a posé une question."],
        ["أَرْسَلْتُ إِلَيْهِ رِسَالَةً.", "Je lui ai envoyé une lettre."],
        ["أَيْنَ الْكِتَابُ؟ وَضَعْتُهُ عَلَى الرَّفِّ.", "Où est le livre ? Je l'ai posé sur l'étagère."],
        ["السَّلَامُ عَلَيْكُمْ.", "Que la paix soit sur vous."]
      ],
      v: [
        ["سَأَلَ", "demander, interroger"], ["وَضَعَ", "poser"], ["زَارَ", "rendre visite"], ["أَرْسَلَ", "envoyer"],
        ["نَصَحَ", "conseiller"], ["شَكَرَ", "remercier"], ["عَنْ", "au sujet de"], ["رَفٌّ", "étagère"]
      ],
      q: [
        ["« Je l'ai vu » :", ["رَأَيْتُهُ", "رَأَيْتُ هُوَ", "رَآنِي"]],
        ["« Il m'a interrogé » :", ["سَأَلَنِي", "سَأَلِي", "سَأَلْتُهُ"]],
        ["إِلَى + ـهِ donne :", ["إِلَيْهِ", "إِلَاهُ", "إِلَهُ"]]
      ]
    },
    {
      t: "L'impératif", ar: "فِعْلُ الْأَمْرِ",
      g: [
        "L'**impératif** se tire du présent : on enlève le préfixe et la finale : تَكْتُبُ → اُكْتُبْ (écris !).",
        "Si la lettre restante est sans voyelle, on ajoute un alif : **اِـ** (اِجْلِسْ، اِفْتَحْ) ou **اُـ** si la voyelle du milieu est ـُ (اُدْخُلْ).",
        "Formes : اُكْتُبْ (m.), اُكْتُبِي (f.), اُكْتُبُوا (pl. m.), اُكْتُبْنَ (pl. f.), اُكْتُبَا (duel).",
        "Impératifs courts à connaître : كُلْ (mange), خُذْ (prends), قُلْ (dis), قُمْ (lève-toi)."
      ],
      ex: [
        ["اِجْلِسْ يَا خَالِدُ.", "Assieds-toi, Khalid."],
        ["اِفْتَحِي النَّافِذَةَ يَا آمِنَةُ.", "Ouvre la fenêtre, Amina."],
        ["اُكْتُبُوا الدَّرْسَ فِي دَفَاتِرِكُمْ.", "Écrivez la leçon dans vos cahiers."],
        ["خُذْ هٰذَا الْكِتَابَ.", "Prends ce livre."],
        ["قُلْ: بِسْمِ اللّٰهِ.", "Dis : Au nom d'Allah."]
      ],
      v: [
        ["اِجْلِسْ", "assieds-toi"], ["اُدْخُلْ", "entre"], ["اُخْرُجْ", "sors"], ["اِسْمَعْ", "écoute"],
        ["اِقْرَأْ", "lis"], ["قُمْ", "lève-toi"], ["كُلْ", "mange"], ["مِنْ فَضْلِكَ", "s'il te plaît"]
      ],
      q: [
        ["Impératif de تَفْتَحُ :", ["اِفْتَحْ", "اُفْتُحْ", "فَتَحَ"]],
        ["« Écrivez » (pl. m.) :", ["اُكْتُبُوا", "اُكْتُبِي", "كَتَبُوا"]],
        ["« Entre ! » (à une femme) :", ["اُدْخُلِي", "اُدْخُلْ", "اُدْخُلْنَ"]]
      ]
    },
    {
      t: "La défense : لَا + apocopé", ar: "لَا النَّاهِيَةُ",
      g: [
        "**لَا** + présent **apocopé (majzûm)** = défense : لَا تَذْهَبْ (ne va pas !).",
        "Le ـُ final devient **sukûn** : تَكْتُبُ → لَا تَكْتُبْ.",
        "Les formes en ـُونَ / ـِينَ perdent leur ن : لَا تَذْهَبُوا، لَا تَذْهَبِي.",
        "À distinguer de لَا + indicatif = simple négation : لَا يَذْهَبُ (il ne va pas)."
      ],
      ex: [
        ["لَا تَنَمْ فِي الْفَصْلِ.", "Ne dors pas en classe."],
        ["لَا تَأْكُلُوا فِي الْمَكْتَبَةِ.", "Ne mangez pas dans la bibliothèque."],
        ["لَا تَحْزَنْ، إِنَّ اللّٰهَ مَعَنَا.", "Ne sois pas triste, Allah est avec nous."],
        ["لَا تَتَكَلَّمِي بِصَوْتٍ عَالٍ.", "Ne parle pas fort."],
        ["لَا تَنْسَ كِتَابَكَ.", "N'oublie pas ton livre."]
      ],
      v: [
        ["يَنْسَى", "oublier"], ["يَحْزَنُ", "s'attrister"], ["يَتَكَلَّمُ", "parler"], ["يَكْذِبُ", "mentir"],
        ["يَتَأَخَّرُ", "être en retard"], ["يَخَافُ", "avoir peur"], ["صَوْتٌ", "voix, son"], ["عَالٍ", "haut, élevé"]
      ],
      q: [
        ["« Ne mangez pas » :", ["لَا تَأْكُلُوا", "لَا تَأْكُلُونَ", "لَا يَأْكُلُونَ"]],
        ["« Ne dors pas » :", ["لَا تَنَمْ", "لَا تَنَامُ", "لَا نَامَ"]],
        ["لَا يَذْهَبُ signifie :", ["il ne va pas", "ne va pas !", "il n'est pas allé"]]
      ]
    },
    {
      t: "La phrase verbale et l'accord du verbe", ar: "الْجُمْلَةُ الْفِعْلِيَّةُ",
      g: [
        "Phrase verbale : **verbe + sujet (fâ'il, nominatif) + complément (maf'ûl bihi, accusatif)** : قَرَأَ الطَّالِبُ الْكِتَابَ.",
        "Verbe en tête : il reste **au singulier** mais s'accorde en genre : جَاءَ الرِّجَالُ / جَاءَتِ النِّسَاءُ.",
        "Si le sujet est placé **avant**, le verbe s'accorde en nombre : الرِّجَالُ جَاؤُوا.",
        "Le complément peut être avancé pour insister : إِيَّاكَ نَعْبُدُ (c'est Toi que nous adorons)."
      ],
      ex: [
        ["كَتَبَ الْمُدَرِّسُ الْجُمْلَةَ.", "L'enseignant a écrit la phrase."],
        ["جَاءَ الطُّلَّابُ الْجُدُدُ.", "Les nouveaux étudiants sont arrivés."],
        ["الطُّلَّابُ جَاؤُوا مِنَ الْمَطَارِ.", "Les étudiants sont venus de l'aéroport."],
        ["حَضَرَتِ الطَّالِبَاتُ الدَّرْسَ.", "Les étudiantes ont assisté au cours."],
        ["يُحِبُّ الْأَبُ أَوْلَادَهُ.", "Le père aime ses enfants."]
      ],
      v: [
        ["جَاءَ", "venir"], ["يُحِبُّ", "aimer"], ["جُمْلَةٌ", "phrase"], ["كَلِمَةٌ", "mot"],
        ["فَاعِلٌ", "sujet (agent)"], ["مَطَارٌ", "aéroport"], ["طَائِرَةٌ", "avion"], ["جُدُدٌ", "nouveaux"]
      ],
      q: [
        ["« Les femmes sont venues » :", ["جَاءَتِ النِّسَاءُ", "جِئْنَ النِّسَاءُ", "جَاؤُوا النِّسَاءُ"]],
        ["Cas du fâ'il (sujet) :", ["nominatif", "accusatif", "génitif"]],
        ["« Les hommes sont venus » (sujet en tête) :", ["الرِّجَالُ جَاؤُوا", "الرِّجَالُ جَاءَ", "الرِّجَالَ جَاؤُوا"]]
      ]
    },
    {
      t: "كَانَ et ses sœurs", ar: "كَانَ وَأَخَوَاتُهَا",
      g: [
        "**كَانَ** (était) : le sujet reste au nominatif, l'attribut passe à l'**accusatif** : كَانَ الْجَوُّ جَمِيلًا.",
        "Conjugaison : كُنْتُ، كُنْتَ، كُنْتِ، كَانَ، كَانَتْ، كُنَّا، كُنْتُمْ، كَانُوا ; présent : يَكُونُ.",
        "Sœurs de كَانَ : **صَارَ** (devenir), **أَصْبَحَ** (devenir, au matin), **مَا زَالَ** (être encore), **لَيْسَ**.",
        "كَانَ + présent = imparfait (habitude, durée) : كَانَ يَدْرُسُ (il étudiait)."
      ],
      ex: [
        ["كَانَ الْجَوُّ حَارًّا أَمْسِ.", "Il faisait chaud hier."],
        ["كُنْتُ مَرِيضًا فَذَهَبْتُ إِلَى الطَّبِيبِ.", "J'étais malade, alors je suis allé chez le médecin."],
        ["أَصْبَحَ الْوَلَدُ طَبِيبًا.", "Le garçon est devenu médecin."],
        ["مَا زَالَ الْمَطَرُ نَازِلًا.", "La pluie tombe encore."],
        ["كُنَّا نَلْعَبُ فِي الْحَدِيقَةِ.", "Nous jouions dans le jardin."]
      ],
      v: [
        ["كَانَ", "être (passé)"], ["صَارَ", "devenir"], ["أَصْبَحَ", "devenir"], ["مَا زَالَ", "être encore"],
        ["جَوٌّ", "temps (météo)"], ["مَطَرٌ", "pluie"], ["سَمَاءٌ", "ciel"], ["صَافٍ", "clair, pur"]
      ],
      q: [
        ["Après كَانَ, l'attribut est :", ["à l'accusatif", "au nominatif", "au génitif"]],
        ["« J'étais malade » :", ["كُنْتُ مَرِيضًا", "كَانَ مَرِيضٌ", "كُنْتَ مَرِيضٌ"]],
        ["« Il étudiait » :", ["كَانَ يَدْرُسُ", "يَكُونُ دَرَسَ", "كَانَ دَرْسٌ"]]
      ]
    },
    {
      t: "إِنَّ et ses sœurs", ar: "إِنَّ وَأَخَوَاتُهَا",
      g: [
        "Sœurs de إِنَّ (sujet à l'accusatif, attribut au nominatif) : **أَنَّ** (que), **لٰكِنَّ** (mais), **كَأَنَّ** (comme si), **لَيْتَ** (si seulement), **لَعَلَّ** (peut-être).",
        "**أَنَّ** s'emploie au milieu de la phrase, après un verbe : عَرَفْتُ أَنَّ الْمُدِيرَ مُسَافِرٌ.",
        "**لٰكِنْ** (sans chadda) n'a aucun effet : الْبَيْتُ صَغِيرٌ لٰكِنْ جَمِيلٌ.",
        "Avec un pronom : لٰكِنَّهُ، كَأَنَّهَا، لَعَلَّكَ، لَيْتَنِي."
      ],
      ex: [
        ["سَمِعْتُ أَنَّ الِامْتِحَانَ غَدًا.", "J'ai entendu que l'examen est demain."],
        ["الْبَيْتُ قَدِيمٌ لٰكِنَّ الْأَثَاثَ جَدِيدٌ.", "La maison est ancienne mais les meubles sont neufs."],
        ["كَأَنَّ الْقَمَرَ مِصْبَاحٌ.", "On dirait que la lune est une lampe."],
        ["لَيْتَ الشَّبَابَ يَعُودُ.", "Si seulement la jeunesse revenait."],
        ["لَعَلَّ الْمُدَرِّسَ مَرِيضٌ.", "Peut-être que l'enseignant est malade."]
      ],
      v: [
        ["أَنَّ", "que"], ["لٰكِنَّ", "mais"], ["كَأَنَّ", "comme si"], ["لَيْتَ", "si seulement"],
        ["لَعَلَّ", "peut-être"], ["امْتِحَانٌ", "examen"], ["أَثَاثٌ", "meubles"], ["مِصْبَاحٌ", "lampe"]
      ],
      q: [
        ["« Peut-être » :", ["لَعَلَّ", "لَيْتَ", "كَأَنَّ"]],
        ["Complète : لَيْتَ … حَاضِرٌ", ["الْمُدِيرَ", "الْمُدِيرُ", "الْمُدِيرِ"]],
        ["Quel mot signifie « comme si » ?", ["كَأَنَّ", "لٰكِنَّ", "أَنَّ"]]
      ]
    },
    {
      t: "Comparatif et superlatif (élatif)", ar: "اسْمُ التَّفْضِيلِ",
      g: [
        "L'**élatif** se forme sur le schéma **أَفْعَلُ** : كَبِيرٌ → أَكْبَرُ (plus grand). C'est un diptote.",
        "Comparatif : **أَفْعَلُ + مِنْ** : خَالِدٌ أَطْوَلُ مِنْ أَخِيهِ.",
        "Superlatif : **الْأَفْعَلُ** ou **أَفْعَلُ + nom au génitif** : الطَّالِبُ الْأَكْبَرُ / أَكْبَرُ طَالِبٍ.",
        "Féminin du superlatif : **فُعْلَى** : الْكُبْرَى، الصُّغْرَى. Racines à lettre double : شَدِيدٌ → أَشَدُّ، قَلِيلٌ → أَقَلُّ."
      ],
      ex: [
        ["الشَّمْسُ أَكْبَرُ مِنَ الْأَرْضِ.", "Le soleil est plus grand que la Terre."],
        ["هٰذَا أَجْمَلُ مَسْجِدٍ فِي الْمَدِينَةِ.", "C'est la plus belle mosquée de la ville."],
        ["أَيُّهُمَا أَرْخَصُ؟", "Lequel des deux est le moins cher ?"],
        ["أُخْتِي الْكُبْرَى طَبِيبَةٌ.", "Ma sœur aînée est médecin."],
        ["الْقِطَارُ أَسْرَعُ مِنَ السَّيَّارَةِ.", "Le train est plus rapide que la voiture."]
      ],
      v: [
        ["أَكْبَرُ", "plus grand"], ["أَصْغَرُ", "plus petit"], ["أَحْسَنُ", "meilleur"], ["أَكْثَرُ", "plus (nombreux)"],
        ["أَقَلُّ", "moins"], ["أَسْرَعُ", "plus rapide"], ["قِطَارٌ", "train"], ["الْكُبْرَى", "la plus grande, l'aînée"]
      ],
      q: [
        ["« Plus beau que » :", ["أَجْمَلُ مِنْ", "جَمِيلٌ مِنْ", "الْجَمِيلُ مِنْ"]],
        ["Élatif de قَلِيلٌ :", ["أَقَلُّ", "أَقْلَلُ", "قُلْيَى"]],
        ["Féminin de الْأَكْبَرُ :", ["الْكُبْرَى", "الْكَبِيرَةُ", "الْأَكْبَرَةُ"]]
      ]
    },
    {
      t: "Les pronoms relatifs", ar: "الْأَسْمَاءُ الْمَوْصُولَةُ",
      g: [
        "**الَّذِي** (m.), **الَّتِي** (f.), **الَّذِينَ** (pl. m.), **اللَّاتِي** (pl. f.) = qui / que.",
        "On les emploie seulement après un nom **défini** : الطَّالِبُ الَّذِي نَجَحَ.",
        "Après un nom indéfini, pas de relatif : رَأَيْتُ رَجُلًا يَقْرَأُ (j'ai vu un homme qui lisait).",
        "Si le relatif est complément, on ajoute un pronom de rappel : الْكِتَابُ الَّذِي قَرَأْتُهُ.",
        "**مَنْ** (celui qui) et **مَا** (ce que) : مَنْ جَدَّ وَجَدَ."
      ],
      ex: [
        ["الرَّجُلُ الَّذِي جَاءَ أَمْسِ عَمِّي.", "L'homme qui est venu hier est mon oncle."],
        ["أَيْنَ الْقِصَّةُ الَّتِي اشْتَرَيْتَهَا؟", "Où est l'histoire que tu as achetée ?"],
        ["الطُّلَّابُ الَّذِينَ نَجَحُوا فَرِحُونَ.", "Les étudiants qui ont réussi sont contents."],
        ["رَأَيْتُ رَجُلًا يَقْرَأُ الْقُرْآنَ.", "J'ai vu un homme qui lisait le Coran."],
        ["مَنْ جَدَّ وَجَدَ.", "Qui persévère trouve."]
      ],
      v: [
        ["الَّذِي", "qui, que (m.)"], ["الَّتِي", "qui, que (f.)"], ["الَّذِينَ", "qui, que (pl. m.)"], ["اشْتَرَى", "acheter"],
        ["قِصَّةٌ", "histoire, récit"], ["فَرِحٌ", "content"], ["وَجَدَ", "trouver"], ["رَجُلٌ", "homme"]
      ],
      q: [
        ["« La fille qui… » :", ["الْبِنْتُ الَّتِي", "الْبِنْتُ الَّذِي", "بِنْتٌ الَّتِي"]],
        ["« Les hommes qui… » :", ["الرِّجَالُ الَّذِينَ", "الرِّجَالُ الَّذِي", "الرِّجَالُ الَّتِي"]],
        ["« Le livre que j'ai lu » :", ["الْكِتَابُ الَّذِي قَرَأْتُهُ", "الْكِتَابُ الَّتِي قَرَأْتُ", "كِتَابٌ الَّذِي قَرَأْتُهُ"]]
      ]
    },
    {
      t: "Le pluriel féminin externe et ses cas", ar: "جَمْعُ الْمُؤَنَّثِ السَّالِمُ",
      g: [
        "Pluriel féminin : **ـَاتٌ** : مُسْلِمَةٌ → مُسْلِمَاتٌ، سَيَّارَةٌ → سَيَّارَاتٌ.",
        "Particularité : l'**accusatif** prend une **kasra**, comme le génitif : رَأَيْتُ الطَّالِبَاتِ / رَأَيْتُ طَالِبَاتٍ.",
        "Beaucoup de noms masculins non humains font aussi ـَاتٌ : امْتِحَانٌ → امْتِحَانَاتٌ، مُسْتَشْفًى → مُسْتَشْفَيَاتٌ.",
        "L'adjectif d'un pluriel non humain est au féminin singulier : سَيَّارَاتٌ جَدِيدَةٌ."
      ],
      ex: [
        ["زُرْتُ الْمُسْتَشْفَيَاتِ الْكَبِيرَةَ.", "J'ai visité les grands hôpitaux."],
        ["الْمُدَرِّسَاتُ فِي الْمَكْتَبِ.", "Les enseignantes sont au bureau."],
        ["أَكْمَلْتُ الِامْتِحَانَاتِ.", "J'ai terminé les examens."],
        ["فِي الشَّارِعِ سَيَّارَاتٌ كَثِيرَةٌ.", "Il y a beaucoup de voitures dans la rue."],
        ["شَاهَدْنَا حَيَوَانَاتٍ غَرِيبَةً.", "Nous avons vu des animaux étranges."]
      ],
      v: [
        ["مُسْتَشْفًى", "hôpital"], ["حَيَوَانٌ", "animal"], ["غَرِيبٌ", "étrange, étranger"], ["أَكْمَلَ", "terminer"],
        ["شَاهَدَ", "regarder, voir"], ["شَارِعٌ", "rue"], ["سَاعَاتٌ", "heures, montres"], ["جَامِعَاتٌ", "universités"]
      ],
      q: [
        ["Accusatif de الطَّالِبَاتُ :", ["الطَّالِبَاتِ", "الطَّالِبَاتَ", "الطَّالِبَاتُ"]],
        ["Pluriel de امْتِحَانٌ :", ["امْتِحَانَاتٌ", "امْتِحَانُونَ", "أَمَاتِحُ"]],
        ["« Des voitures neuves » :", ["سَيَّارَاتٌ جَدِيدَةٌ", "سَيَّارَاتٌ جَدِيدٌ", "سَيَّارَاتٌ جَدِيدُونَ"]]
      ]
    },
    {
      t: "Les cinq noms", ar: "الْأَسْمَاءُ الْخَمْسَةُ",
      g: [
        "Cinq noms allongent leur finale en annexion : **أَبٌ، أَخٌ، حَمٌ، فَمٌ (فُو), ذُو**.",
        "Nominatif **ـُو**, accusatif **ـَا**, génitif **ـِي** : أَبُوكَ / أَبَاكَ / أَبِيكَ.",
        "**ذُو** + nom = « doté de » : رَجُلٌ ذُو عِلْمٍ ; féminin : **ذَاتُ**.",
        "Avec ـِي (mon), on dit simplement : أَبِي، أَخِي."
      ],
      ex: [
        ["أَبُوهُ تَاجِرٌ.", "Son père est commerçant."],
        ["رَأَيْتُ أَخَاكَ فِي الْمَسْجِدِ.", "J'ai vu ton frère à la mosquée."],
        ["سَلِّمْ عَلَى أَبِيكَ.", "Salue ton père de ma part."],
        ["هُوَ رَجُلٌ ذُو خُلُقٍ.", "C'est un homme de bonne moralité."],
        ["افْتَحْ فَاكَ.", "Ouvre la bouche."]
      ],
      v: [
        ["ذُو", "doté de (m.)"], ["ذَاتُ", "dotée de (f.)"], ["فَمٌ", "bouche"], ["حَمٌ", "beau-père"],
        ["عِلْمٌ", "science, savoir"], ["خُلُقٌ", "caractère, moralité"], ["مَالٌ", "argent, richesse"], ["تَاجِرٌ", "commerçant"]
      ],
      q: [
        ["« J'ai vu ton père » :", ["رَأَيْتُ أَبَاكَ", "رَأَيْتُ أَبُوكَ", "رَأَيْتُ أَبِيكَ"]],
        ["« Avec son frère » :", ["مَعَ أَخِيهِ", "مَعَ أَخُوهُ", "مَعَ أَخَاهُ"]],
        ["« Une femme dotée de savoir » :", ["امْرَأَةٌ ذَاتُ عِلْمٍ", "امْرَأَةٌ ذُو عِلْمٍ", "امْرَأَةٌ ذَا عِلْمٍ"]]
      ]
    },
    {
      t: "Les nombres de 11 à 19", ar: "الْأَعْدَادُ الْمُرَكَّبَةُ",
      g: [
        "**11 et 12** s'accordent en genre avec le nom : أَحَدَ عَشَرَ كِتَابًا / إِحْدَى عَشْرَةَ سَيَّارَةً ; اثْنَا عَشَرَ / اثْنَتَا عَشْرَةَ.",
        "**13 à 19** : l'unité prend le genre **inverse**, la dizaine (عَشَرَ / عَشْرَةَ) le **même** genre : ثَلَاثَةَ عَشَرَ طَالِبًا / ثَلَاثَ عَشْرَةَ طَالِبَةً.",
        "De 11 à 99, le nom compté est **singulier à l'accusatif** (tamyîz).",
        "Les nombres 11–19 sont invariables (fatha), sauf اثْنَا / اثْنَتَا."
      ],
      ex: [
        ["فِي الْفَصْلِ خَمْسَةَ عَشَرَ طَالِبًا.", "Il y a quinze étudiants dans la classe."],
        ["قَرَأْتُ أَحَدَ عَشَرَ كِتَابًا.", "J'ai lu onze livres."],
        ["فِي السَّنَةِ اثْنَا عَشَرَ شَهْرًا.", "Il y a douze mois dans l'année."],
        ["عُمْرِي سَبْعَ عَشْرَةَ سَنَةً.", "J'ai dix-sept ans."],
        ["حَضَرَتْ تِسْعَ عَشْرَةَ طَالِبَةً.", "Dix-neuf étudiantes étaient présentes."]
      ],
      v: [
        ["أَحَدَ عَشَرَ", "onze"], ["اثْنَا عَشَرَ", "douze"], ["ثَلَاثَةَ عَشَرَ", "treize"], ["خَمْسَةَ عَشَرَ", "quinze"],
        ["تِسْعَةَ عَشَرَ", "dix-neuf"], ["عُمْرٌ", "âge"], ["كَمْ عُمْرُكَ؟", "quel âge as-tu ?"], ["رَقْمٌ", "numéro, chiffre"]
      ],
      q: [
        ["« Douze mois » :", ["اثْنَا عَشَرَ شَهْرًا", "اثْنَا عَشَرَ أَشْهُرٍ", "اثْنَتَا عَشْرَةَ شَهْرًا"]],
        ["« Treize étudiantes » :", ["ثَلَاثَ عَشْرَةَ طَالِبَةً", "ثَلَاثَةَ عَشَرَ طَالِبَةً", "ثَلَاثَ عَشَرَ طَالِبَاتٍ"]],
        ["De 11 à 99, le nom compté est :", ["singulier à l'accusatif", "pluriel au génitif", "au duel"]]
      ]
    },
    {
      t: "Dizaines, cent, mille et ordinaux", ar: "الْعُقُودُ وَالْأَعْدَادُ التَّرْتِيبِيَّةُ",
      g: [
        "Dizaines : **عِشْرُونَ، ثَلَاثُونَ، أَرْبَعُونَ، خَمْسُونَ… تِسْعُونَ** (ـُونَ / ـِينَ selon le cas).",
        "Nombres composés : unité + وَ + dizaine : خَمْسَةٌ وَعِشْرُونَ (25).",
        "**مِائَةٌ** (100) et **أَلْفٌ** (1000) sont suivis d'un nom **singulier au génitif** : مِائَةُ رِيَالٍ، أَلْفُ سَنَةٍ.",
        "Ordinaux : الْأَوَّلُ، الثَّانِي، الثَّالِثُ، الرَّابِعُ، الْخَامِسُ… الْعَاشِرُ ; féminin : الْأُولَى، الثَّانِيَةُ…"
      ],
      ex: [
        ["فِي الْجَامِعَةِ ثَلَاثُونَ أُسْتَاذًا.", "Il y a trente professeurs à l'université."],
        ["ثَمَنُ الْكِتَابِ خَمْسَةٌ وَعِشْرُونَ رِيَالًا.", "Le prix du livre est de vingt-cinq riyals."],
        ["فِي الْمَكْتَبَةِ أَلْفُ كِتَابٍ.", "Il y a mille livres à la bibliothèque."],
        ["هٰذَا الدَّرْسُ الْخَامِسُ.", "C'est la cinquième leçon."],
        ["أَسْكُنُ فِي الطَّابِقِ الثَّالِثِ.", "J'habite au troisième étage."]
      ],
      v: [
        ["عِشْرُونَ", "vingt"], ["ثَلَاثُونَ", "trente"], ["خَمْسُونَ", "cinquante"], ["مِائَةٌ", "cent"],
        ["أَلْفٌ", "mille"], ["الْأَوَّلُ", "le premier"], ["الثَّانِي", "le deuxième"], ["ثَمَنٌ", "prix"], ["طَابِقٌ", "étage"], ["أُسْتَاذٌ", "professeur"]
      ],
      q: [
        ["« Cent riyals » :", ["مِائَةُ رِيَالٍ", "مِائَةُ رِيَالَاتٍ", "مِائَةُ رِيَالًا"]],
        ["« La première leçon » :", ["الدَّرْسُ الْأَوَّلُ", "الدَّرْسُ الْأُولَى", "الدَّرْسُ وَاحِدٌ"]],
        ["45 se dit :", ["خَمْسَةٌ وَأَرْبَعُونَ", "أَرْبَعُونَ وَخَمْسَةٌ", "خَمْسَةَ أَرْبَعُونَ"]]
      ]
    },
    {
      t: "L'heure et les jours de la semaine", ar: "السَّاعَةُ وَالْأَيَّامُ",
      g: [
        "**كَمِ السَّاعَةُ؟** = Quelle heure est-il ? → السَّاعَةُ الْوَاحِدَةُ، الثَّانِيَةُ، الثَّالِثَةُ… (ordinaux féminins).",
        "**وَالنِّصْفُ** (et demie), **وَالرُّبْعُ** (et quart), **إِلَّا رُبْعًا** (moins le quart).",
        "Jours : الْأَحَدُ، الِاثْنَيْنِ، الثُّلَاثَاءُ، الْأَرْبِعَاءُ، الْخَمِيسُ، الْجُمُعَةُ، السَّبْتُ (souvent précédés de يَوْمُ).",
        "Moments : صَبَاحًا (le matin), ظُهْرًا (à midi), مَسَاءً (le soir), لَيْلًا (la nuit)."
      ],
      ex: [
        ["كَمِ السَّاعَةُ الْآنَ؟ السَّاعَةُ الرَّابِعَةُ وَالنِّصْفُ.", "Quelle heure est-il ? Quatre heures et demie."],
        ["يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا.", "Le cours commence à huit heures du matin."],
        ["يَوْمُ الْجُمُعَةِ عُطْلَةٌ.", "Le vendredi est un jour de repos."],
        ["سَافَرْتُ يَوْمَ الْخَمِيسِ.", "J'ai voyagé jeudi."],
        ["رَجَعْتُ فِي السَّاعَةِ الْعَاشِرَةِ إِلَّا رُبْعًا.", "Je suis rentré à dix heures moins le quart."]
      ],
      v: [
        ["الْأَحَدُ", "dimanche"], ["الِاثْنَيْنِ", "lundi"], ["الثُّلَاثَاءُ", "mardi"], ["الْأَرْبِعَاءُ", "mercredi"],
        ["الْخَمِيسُ", "jeudi"], ["الْجُمُعَةُ", "vendredi"], ["السَّبْتُ", "samedi"], ["نِصْفٌ", "moitié, demi"],
        ["رُبْعٌ", "quart"], ["عُطْلَةٌ", "congé, vacances"]
      ],
      q: [
        ["« Quelle heure est-il ? »", ["كَمِ السَّاعَةُ؟", "كَمْ سَاعَةً؟", "أَيْنَ السَّاعَةُ؟"]],
        ["« Vendredi » :", ["الْجُمُعَةُ", "الْخَمِيسُ", "السَّبْتُ"]],
        ["« Il est trois heures » :", ["السَّاعَةُ الثَّالِثَةُ", "السَّاعَةُ ثَلَاثَةٌ", "ثَلَاثُ السَّاعَةِ"]]
      ]
    },
    {
      t: "Le subjonctif : أَنْ، لَنْ، لِـ، حَتَّى", ar: "الْمُضَارِعُ الْمَنْصُوبُ",
      g: [
        "Le présent passe au **subjonctif (manṣûb)** après : **أَنْ** (que), **لَنْ** (ne… pas, au futur), **كَيْ / لِـ** (pour que), **حَتَّى** (jusqu'à ce que, afin de).",
        "Le ـُ final devient **ـَ** : أُرِيدُ أَنْ أَذْهَبَ.",
        "Les formes en ـُونَ / ـِينَ / ـَانِ perdent leur ن : لَنْ يَذْهَبُوا، تُرِيدِينَ أَنْ تَأْكُلِي.",
        "**لَنْ** + subjonctif = négation du futur : لَنْ أَنْسَاكَ (je ne t'oublierai pas)."
      ],
      ex: [
        ["أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ.", "Je veux apprendre l'arabe."],
        ["لَنْ أَتَأَخَّرَ غَدًا.", "Je ne serai pas en retard demain."],
        ["جِئْتُ إِلَى الْمَدِينَةِ لِأَدْرُسَ فِي الْجَامِعَةِ.", "Je suis venu à Médine pour étudier à l'université."],
        ["يَجِبُ أَنْ تَنَامُوا مُبَكِّرًا.", "Vous devez dormir tôt."],
        ["اِنْتَظِرْ حَتَّى يَرْجِعَ الْمُدِيرُ.", "Attends que le directeur revienne."]
      ],
      v: [
        ["يُرِيدُ", "vouloir"], ["أَنْ", "que"], ["لَنْ", "ne… pas (futur)"], ["كَيْ", "pour que"],
        ["حَتَّى", "jusqu'à ce que"], ["يَجِبُ", "il faut"], ["يَسْتَطِيعُ", "pouvoir"], ["اِنْتَظَرَ", "attendre"], ["مُبَكِّرًا", "tôt"]
      ],
      q: [
        ["« Je veux aller » :", ["أُرِيدُ أَنْ أَذْهَبَ", "أُرِيدُ أَنْ أَذْهَبُ", "أُرِيدُ ذَهَبْتُ"]],
        ["« Ils n'iront pas » :", ["لَنْ يَذْهَبُوا", "لَنْ يَذْهَبُونَ", "لَا ذَهَبُوا"]],
        ["Après لَنْ, le verbe est :", ["au subjonctif (manṣûb)", "à l'apocopé (majzûm)", "au passé"]]
      ]
    },
    {
      t: "L'apocopé : لَمْ et l'ordre", ar: "الْمُضَارِعُ الْمَجْزُومُ",
      g: [
        "Le présent passe à l'**apocopé (majzûm)** après : **لَمْ** (négation du passé), **لَا** de défense, **لِـ / فَلْـ** d'ordre à la 3e personne.",
        "Le ـُ final devient **sukûn** : لَمْ يَذْهَبْ (il n'est pas allé).",
        "Les formes en ـُونَ / ـِينَ perdent leur ن : لَمْ يَفْهَمُوا.",
        "Verbes creux : la voyelle longue s'abrège : يَقُولُ → لَمْ يَقُلْ، يَنَامُ → لَمْ يَنَمْ."
      ],
      ex: [
        ["لَمْ أَذْهَبْ إِلَى الْجَامِعَةِ أَمْسِ.", "Je ne suis pas allé à l'université hier."],
        ["لِمَاذَا لَمْ تَحْضُرُوا الدَّرْسَ؟", "Pourquoi n'avez-vous pas assisté au cours ?"],
        ["لَمْ يَقُلْ شَيْئًا.", "Il n'a rien dit."],
        ["لِيَذْهَبْ كُلُّ طَالِبٍ إِلَى فَصْلِهِ.", "Que chaque étudiant aille dans sa classe."],
        ["لَمْ أَنَمْ جَيِّدًا.", "Je n'ai pas bien dormi."]
      ],
      v: [
        ["لَمْ", "ne… pas (passé)"], ["شَيْءٌ", "chose"], ["جَيِّدًا", "bien"], ["بَعْدُ", "encore (لَمْ… بَعْدُ : pas encore)"],
        ["يَقُولُ", "dire"], ["يَزُورُ", "rendre visite"], ["يَكُونُ", "être"], ["يَصِلُ", "arriver"]
      ],
      q: [
        ["« Il n'a pas compris » :", ["لَمْ يَفْهَمْ", "لَمْ يَفْهَمُ", "لَا فَهِمَ"]],
        ["« Ils ne sont pas venus » (يَحْضُرُونَ) :", ["لَمْ يَحْضُرُوا", "لَمْ يَحْضُرُونَ", "لَنْ يَحْضُرُوا"]],
        ["Apocopé de يَقُولُ :", ["يَقُلْ", "يَقُولْ", "يَقُولَ"]]
      ]
    },
    {
      t: "Les cinq verbes", ar: "الْأَفْعَالُ الْخَمْسَةُ",
      g: [
        "Les **cinq verbes** sont les formes du présent en **ـَانِ، ـُونَ، ـِينَ** : يَفْعَلَانِ، تَفْعَلَانِ، يَفْعَلُونَ، تَفْعَلُونَ، تَفْعَلِينَ.",
        "À l'indicatif, ils gardent le **ن** ; au subjonctif et à l'apocopé, le ن **tombe**.",
        "Exemple : أَنْتُمْ تَكْتُبُونَ → لَنْ تَكْتُبُوا → لَمْ تَكْتُبُوا.",
        "Un alif muet s'écrit après le و final : يَكْتُبُوا."
      ],
      ex: [
        ["أَنْتِ تَسْكُنِينَ قَرِيبًا مِنَ الْجَامِعَةِ.", "Tu habites près de l'université."],
        ["لَنْ تَنْجَحُوا إِلَّا بِالْجِدِّ.", "Vous ne réussirez que par l'effort."],
        ["لَمْ يَرْجِعَا بَعْدُ.", "Ils (deux) ne sont pas encore revenus."],
        ["يَجِبُ أَنْ تَحْفَظِي هٰذِهِ الْكَلِمَاتِ.", "Tu dois mémoriser ces mots."],
        ["هَلْ تَفْهَمُونَ مَا أَقُولُ؟", "Comprenez-vous ce que je dis ?"]
      ],
      v: [
        ["يَحْفَظُ", "mémoriser"], ["جِدٌّ", "sérieux, effort"], ["إِلَّا", "sauf, ne… que"], ["يَتَعَلَّمُ", "apprendre"],
        ["يَنْجَحُ", "réussir"], ["يُجِيبُ", "répondre"], ["يَبْحَثُ", "chercher"], ["يَسْأَلُ", "demander"]
      ],
      q: [
        ["Subjonctif de تَكْتُبِينَ (après أَنْ) :", ["تَكْتُبِي", "تَكْتُبِينَ", "تَكْتُبْ"]],
        ["Lequel fait partie des cinq verbes ?", ["يَدْرُسُونَ", "يَدْرُسُ", "دَرَسُوا"]],
        ["« Ils (deux) n'ont pas compris » :", ["لَمْ يَفْهَمَا", "لَمْ يَفْهَمَانِ", "لَمْ يَفْهَمُ"]]
      ]
    },
    {
      t: "Adverbes de temps et de lieu", ar: "ظَرْفُ الزَّمَانِ وَالْمَكَانِ",
      g: [
        "Lieu : **فَوْقَ** (au-dessus), **تَحْتَ** (sous), **أَمَامَ** (devant), **خَلْفَ / وَرَاءَ** (derrière), **بَيْنَ** (entre), **حَوْلَ** (autour).",
        "Temps : **قَبْلَ** (avant), **بَعْدَ** (après), **عِنْدَ** (au moment de), **دَائِمًا** (toujours).",
        "Ces adverbes sont à l'**accusatif** et le nom qui suit est au **génitif** : قَبْلَ الصَّلَاةِ، بَيْنَ الْبَيْتِ وَالْمَسْجِدِ.",
        "Employés seuls : مِنْ قَبْلُ (auparavant), مِنْ بَعْدُ (ensuite)."
      ],
      ex: [
        ["الطَّائِرَةُ فَوْقَ السَّحَابِ.", "L'avion est au-dessus des nuages."],
        ["جَلَسْتُ بَيْنَ أَخِي وَصَدِيقِي.", "Je me suis assis entre mon frère et mon ami."],
        ["نَدْرُسُ بَعْدَ صَلَاةِ الْفَجْرِ.", "Nous étudions après la prière de l'aube."],
        ["وَقَفَتِ السَّيَّارَةُ أَمَامَ الْبَابِ.", "La voiture s'est arrêtée devant la porte."],
        ["يَجْلِسُ الطُّلَّابُ حَوْلَ الْمُدَرِّسِ.", "Les étudiants s'assoient autour de l'enseignant."]
      ],
      v: [
        ["فَوْقَ", "au-dessus"], ["خَلْفَ", "derrière"], ["بَيْنَ", "entre"], ["حَوْلَ", "autour"],
        ["قَبْلَ", "avant"], ["بَعْدَ", "après"], ["دَائِمًا", "toujours"], ["سَحَابٌ", "nuages"], ["الْفَجْرُ", "l'aube"]
      ],
      q: [
        ["« Avant la prière » :", ["قَبْلَ الصَّلَاةِ", "قَبْلُ الصَّلَاةُ", "قَبْلَ الصَّلَاةَ"]],
        ["« Derrière » :", ["خَلْفَ", "أَمَامَ", "فَوْقَ"]],
        ["Le nom qui suit un adverbe (ẓarf) est :", ["au génitif", "au nominatif", "à l'accusatif"]]
      ]
    },
    {
      t: "Les mots interrogatifs", ar: "أَدَوَاتُ الِاسْتِفْهَامِ",
      g: [
        "**كَيْفَ** (comment), **مَتَى** (quand), **كَمْ** (combien), **أَيُّ** (quel), **لِمَاذَا** (pourquoi), **مَاذَا** (que), **مَنْ** (qui).",
        "**أَيُّ** est suivi d'un nom au génitif et se décline : فِي أَيِّ سَنَةٍ؟",
        "**بِكَمْ؟** = à combien ? (prix) : بِكَمْ هٰذَا الْقَمِيصُ؟",
        "**مَا** devant un nom, **مَاذَا** devant un verbe : مَا اسْمُكَ؟ / مَاذَا تُرِيدُ؟"
      ],
      ex: [
        ["كَيْفَ حَالُكَ؟ بِخَيْرٍ، وَالْحَمْدُ لِلّٰهِ.", "Comment vas-tu ? Bien, louange à Allah."],
        ["فِي أَيِّ كُلِّيَّةٍ تَدْرُسُ؟", "Dans quelle faculté étudies-tu ?"],
        ["بِكَمْ هٰذَا الْقَلَمُ؟ بِخَمْسَةِ رِيَالَاتٍ.", "Combien coûte ce stylo ? Cinq riyals."],
        ["مَتَى تَبْدَأُ الْعُطْلَةُ؟", "Quand commencent les vacances ?"],
        ["مَاذَا تَفْعَلُ فِي الْمَسَاءِ؟", "Que fais-tu le soir ?"]
      ],
      v: [
        ["كَيْفَ", "comment"], ["أَيُّ", "quel, lequel"], ["بِكَمْ", "à combien"], ["حَالٌ", "état"],
        ["بِخَيْرٍ", "bien"], ["كُلِّيَّةٌ", "faculté"], ["يَفْعَلُ", "faire"], ["يَبْدَأُ", "commencer"]
      ],
      q: [
        ["« Comment vas-tu ? »", ["كَيْفَ حَالُكَ؟", "مَتَى حَالُكَ؟", "أَيْنَ حَالُكَ؟"]],
        ["« À combien ? » (prix)", ["بِكَمْ؟", "كَمْ؟", "لِمَنْ؟"]],
        ["Complète : فِي أَيِّ … ؟", ["سَنَةٍ", "سَنَةٌ", "سَنَةً"]]
      ]
    },
    {
      t: "كُلُّ، بَعْضُ، غَيْرُ، نَفْسُ", ar: "كُلٌّ وَبَعْضٌ",
      g: [
        "**كُلُّ** + singulier indéfini = « chaque » : كُلُّ طَالِبٍ ; + pluriel défini = « tous » : كُلُّ الطُّلَّابِ.",
        "**بَعْضُ** = quelques, certains : بَعْضُ الطُّلَّابِ.",
        "**غَيْرُ** = autre que, non- : غَيْرُ مُسْلِمٍ، غَيْرُ صَحِيحٍ.",
        "**نَفْسُ** = même / soi-même : نَفْسُ الْكِتَابِ (le même livre), جَاءَ الْمُدِيرُ نَفْسُهُ (le directeur en personne)."
      ],
      ex: [
        ["كُلُّ طَالِبٍ عِنْدَهُ كِتَابٌ.", "Chaque étudiant a un livre."],
        ["حَضَرَ كُلُّ الطُّلَّابِ.", "Tous les étudiants étaient présents."],
        ["بَعْضُ الْأَسْئِلَةِ صَعْبَةٌ.", "Certaines questions sont difficiles."],
        ["هٰذَا الْجَوَابُ غَيْرُ صَحِيحٍ.", "Cette réponse n'est pas correcte."],
        ["قَرَأْنَا نَفْسَ الْكِتَابِ.", "Nous avons lu le même livre."]
      ],
      v: [
        ["كُلُّ", "chaque, tout"], ["بَعْضُ", "certains, quelques"], ["غَيْرُ", "autre que, non-"], ["نَفْسُ", "même, soi-même"],
        ["صَحِيحٌ", "correct, vrai"], ["خَطَأٌ", "erreur"], ["جَوَابٌ", "réponse"], ["أَسْئِلَةٌ", "questions"]
      ],
      q: [
        ["« Chaque jour » :", ["كُلَّ يَوْمٍ", "كُلُّ الْيَوْمِ", "بَعْضُ يَوْمٍ"]],
        ["« Incorrect » :", ["غَيْرُ صَحِيحٍ", "لَيْسَ صَحِيحٌ", "بَعْضُ صَحِيحٍ"]],
        ["« Certains étudiants » :", ["بَعْضُ الطُّلَّابِ", "كُلُّ طَالِبٍ", "نَفْسُ الطُّلَّابِ"]]
      ]
    },
    {
      t: "Synthèse des négations", ar: "أَدَوَاتُ النَّفْيِ",
      g: [
        "**مَا** + passé : مَا ذَهَبْتُ (je ne suis pas allé).",
        "**لَمْ** + apocopé : لَمْ أَذْهَبْ (même sens, très courant à l'écrit).",
        "**لَا** + présent : لَا أَذْهَبُ (je ne vais pas) ; **لَنْ** + subjonctif : لَنْ أَذْهَبَ (je n'irai pas).",
        "**لَيْسَ** nie la phrase nominale ; **لَا** + apocopé = défense (لَا تَذْهَبْ)."
      ],
      ex: [
        ["مَا رَأَيْتُهُ مُنْذُ سَنَةٍ.", "Je ne l'ai pas vu depuis un an."],
        ["لَمْ يَصِلِ الْقِطَارُ بَعْدُ.", "Le train n'est pas encore arrivé."],
        ["لَا أُحِبُّ الْكَذِبَ.", "Je n'aime pas le mensonge."],
        ["لَنْ نَنْسَى هٰذَا الْيَوْمَ.", "Nous n'oublierons pas ce jour."],
        ["لَيْسَ الطَّرِيقُ طَوِيلًا.", "Le chemin n'est pas long."]
      ],
      v: [
        ["مُنْذُ", "depuis"], ["أَبَدًا", "jamais"], ["قَطُّ", "jamais (au passé)"], ["كَذِبٌ", "mensonge"],
        ["صِدْقٌ", "sincérité, vérité"], ["أَحَدٌ", "quelqu'un"], ["لَا أَحَدَ", "personne"], ["مَا زِلْتُ", "je suis encore"]
      ],
      q: [
        ["« Je n'irai pas » :", ["لَنْ أَذْهَبَ", "لَمْ أَذْهَبْ", "مَا ذَهَبْتُ"]],
        ["« Il n'a pas écrit » :", ["لَمْ يَكْتُبْ", "لَنْ يَكْتُبَ", "لَا يَكْتُبُ"]],
        ["Pour nier une phrase nominale :", ["لَيْسَ", "لَنْ", "لَمْ"]]
      ]
    },
    {
      t: "Les couleurs : أَفْعَلُ / فَعْلَاءُ", ar: "الْأَلْوَانُ",
      g: [
        "Couleurs (et traits physiques) : masc. **أَفْعَلُ**, fém. **فَعْلَاءُ**, pluriel **فُعْلٌ** : أَحْمَرُ / حَمْرَاءُ / حُمْرٌ.",
        "أَبْيَضُ / بَيْضَاءُ، أَسْوَدُ / سَوْدَاءُ، أَخْضَرُ / خَضْرَاءُ، أَزْرَقُ / زَرْقَاءُ، أَصْفَرُ / صَفْرَاءُ.",
        "Ce sont des **diptotes** : pas de tanwîn : قَمِيصٌ أَحْمَرُ، فِي سَيَّارَةٍ بَيْضَاءَ.",
        "Même schéma pour : أَعْمَى (aveugle), أَصَمُّ (sourd), أَعْرَجُ (boiteux)."
      ],
      ex: [
        ["لَبِسْتُ قَمِيصًا أَبْيَضَ.", "J'ai mis une chemise blanche."],
        ["السَّمَاءُ زَرْقَاءُ.", "Le ciel est bleu."],
        ["رَكِبْنَا سَيَّارَةً حَمْرَاءَ.", "Nous sommes montés dans une voiture rouge."],
        ["أَوْرَاقُ الشَّجَرِ خَضْرَاءُ.", "Les feuilles des arbres sont vertes."],
        ["عِنْدَهُ قِطَّةٌ سَوْدَاءُ.", "Il a une chatte noire."]
      ],
      v: [
        ["أَبْيَضُ", "blanc"], ["أَسْوَدُ", "noir"], ["أَحْمَرُ", "rouge"], ["أَخْضَرُ", "vert"],
        ["أَزْرَقُ", "bleu"], ["أَصْفَرُ", "jaune"], ["لَوْنٌ", "couleur"], ["وَرَقَةٌ", "feuille, papier"], ["رَكِبَ", "monter (véhicule)"]
      ],
      q: [
        ["Féminin de أَحْمَرُ :", ["حَمْرَاءُ", "أَحْمَرَةٌ", "حُمْرَى"]],
        ["« Une voiture blanche » :", ["سَيَّارَةٌ بَيْضَاءُ", "سَيَّارَةٌ أَبْيَضُ", "سَيَّارَةٌ بَيْضَاءٌ"]],
        ["Pourquoi أَحْمَرُ n'a-t-il pas de tanwîn ?", ["C'est un diptote", "Il est défini", "C'est un verbe"]]
      ]
    },
    {
      t: "Expressions du quotidien", ar: "عِبَارَاتٌ يَوْمِيَّةٌ",
      g: [
        "Saluer : **السَّلَامُ عَلَيْكُمْ** → وَعَلَيْكُمُ السَّلَامُ.",
        "**صَبَاحَ الْخَيْرِ** → صَبَاحَ النُّورِ ; **مَسَاءَ الْخَيْرِ** → مَسَاءَ النُّورِ.",
        "Remercier : **شُكْرًا** / جَزَاكَ اللّٰهُ خَيْرًا → **عَفْوًا** / وَإِيَّاكَ.",
        "Prendre congé : **مَعَ السَّلَامَةِ**، إِلَى اللِّقَاءِ. Accueillir : أَهْلًا وَسَهْلًا."
      ],
      ex: [
        ["السَّلَامُ عَلَيْكُمْ. وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللّٰهِ.", "Paix sur vous. Et sur vous la paix et la miséricorde d'Allah."],
        ["صَبَاحَ الْخَيْرِ يَا أُسْتَاذُ.", "Bonjour, professeur."],
        ["شُكْرًا جَزِيلًا. عَفْوًا.", "Merci beaucoup. De rien."],
        ["تَشَرَّفْنَا بِمَعْرِفَتِكَ.", "Enchanté de faire ta connaissance."],
        ["مَعَ السَّلَامَةِ، إِلَى اللِّقَاءِ.", "Au revoir, à bientôt."]
      ],
      v: [
        ["أَهْلًا وَسَهْلًا", "bienvenue"], ["شُكْرًا", "merci"], ["عَفْوًا", "de rien, pardon"], ["آسِفٌ", "désolé"],
        ["مَبْرُوكٌ", "félicitations"], ["إِنْ شَاءَ اللّٰهُ", "si Allah le veut"], ["مَعَ السَّلَامَةِ", "au revoir"], ["تَفَضَّلْ", "je t'en prie, vas-y"]
      ],
      q: [
        ["Réponse à صَبَاحَ الْخَيْرِ :", ["صَبَاحَ النُّورِ", "مَسَاءَ الْخَيْرِ", "عَفْوًا"]],
        ["« Merci » :", ["شُكْرًا", "آسِفٌ", "تَفَضَّلْ"]],
        ["« Au revoir » :", ["مَعَ السَّلَامَةِ", "أَهْلًا وَسَهْلًا", "مَبْرُوكٌ"]]
      ]
    }
  ]
});
