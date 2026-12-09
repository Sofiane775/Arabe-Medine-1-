/* Tome 3 — Niveau avancé. Même format que tome1.js */
(window.MEDINE = window.MEDINE || { tomes: [] }).tomes.push({
  id: 3,
  title: "Tome 3",
  subtitle: "Maîtriser la langue",
  desc: "Passif, formes verbales II à X, participes, maṣdar, compléments, verbes faibles, conditionnel.",
  color: "#a4442b",
  lessons: [
    {
      t: "Le passif au passé", ar: "الْمَبْنِيُّ لِلْمَجْهُولِ (الْمَاضِي)",
      g: [
        "Le **passif** (al-mabnî lil-majhûl) au passé suit le schéma **فُعِلَ** : كَتَبَ → كُتِبَ (a été écrit).",
        "Le complément devient sujet (**nâ'ib al-fâ'il**) au **nominatif** : كُتِبَ الدَّرْسُ.",
        "L'agent n'est pas mentionné : on l'ignore ou on ne veut pas le dire.",
        "Verbes creux : قَالَ → قِيلَ، بَاعَ → بِيعَ. Né : وُلِدَ."
      ],
      ex: [
        ["كُتِبَتِ الرِّسَالَةُ بِالْقَلَمِ.", "La lettre a été écrite au stylo."],
        ["فُتِحَ الْبَابُ.", "La porte a été ouverte."],
        ["سُرِقَتْ سَيَّارَةُ جَارِي.", "La voiture de mon voisin a été volée."],
        ["قِيلَ إِنَّ الِامْتِحَانَ سَهْلٌ.", "On a dit que l'examen était facile."],
        ["خُلِقَ الْإِنْسَانُ ضَعِيفًا.", "L'homme a été créé faible."]
      ],
      v: [
        ["سَرَقَ", "voler (dérober)"], ["خَلَقَ", "créer"], ["جَارٌ", "voisin"], ["إِنْسَانٌ", "être humain"],
        ["ضَعِيفٌ", "faible"], ["وُلِدَ", "il est né"], ["كُسِرَ", "il a été cassé"], ["قِيلَ", "on a dit"]
      ],
      q: [
        ["Passif de فَتَحَ :", ["فُتِحَ", "فَتِحَ", "يَفْتَحُ"]],
        ["« La lettre a été écrite » :", ["كُتِبَتِ الرِّسَالَةُ", "كَتَبَتِ الرِّسَالَةَ", "كُتِبَ الرِّسَالَةَ"]],
        ["Cas du nâ'ib al-fâ'il :", ["nominatif", "accusatif", "génitif"]]
      ]
    },
    {
      t: "Le passif au présent", ar: "الْمَبْنِيُّ لِلْمَجْهُولِ (الْمُضَارِعُ)",
      g: [
        "Au présent, schéma **يُفْعَلُ** : يَكْتُبُ → يُكْتَبُ (est écrit).",
        "Verbes creux : يَقُولُ → يُقَالُ ; يَبِيعُ → يُبَاعُ.",
        "Formes augmentées : أَرْسَلَ → أُرْسِلَ / يُرْسَلُ ; اسْتَخْدَمَ → اُسْتُخْدِمَ / يُسْتَخْدَمُ.",
        "Tournures fréquentes : **يُقَالُ** (on dit), **يُمْكِنُ** (il est possible), **يُسْمَحُ** (il est permis)."
      ],
      ex: [
        ["يُكْتَبُ الْقُرْآنُ بِخَطٍّ جَمِيلٍ.", "Le Coran est écrit d'une belle calligraphie."],
        ["تُفْتَحُ الْمَكْتَبَةُ فِي السَّاعَةِ الثَّامِنَةِ.", "La bibliothèque ouvre à huit heures."],
        ["يُقَالُ إِنَّ الْعَرَبِيَّةَ صَعْبَةٌ.", "On dit que l'arabe est difficile."],
        ["أُرْسِلَتِ الرَّسَائِلُ أَمْسِ.", "Les lettres ont été envoyées hier."],
        ["لَا يُسْمَحُ بِالتَّدْخِينِ هُنَا.", "Il n'est pas permis de fumer ici."]
      ],
      v: [
        ["يُقَالُ", "on dit"], ["يُمْكِنُ", "il est possible"], ["سَمَحَ", "permettre"], ["تَدْخِينٌ", "le fait de fumer"],
        ["خَطٌّ", "écriture, calligraphie"], ["هُنَا", "ici"], ["يُسْتَخْدَمُ", "est utilisé"], ["يُبَاعُ", "est vendu"]
      ],
      q: [
        ["Passif présent de يَشْرَبُ :", ["يُشْرَبُ", "يَشْرِبُ", "شُرِبَ"]],
        ["« On dit » :", ["يُقَالُ", "يَقُولُ", "قَالَ"]],
        ["Passif passé de أَرْسَلَ :", ["أُرْسِلَ", "أَرْسَلَ", "يُرْسِلُ"]]
      ]
    },
    {
      t: "Forme IV : أَفْعَلَ", ar: "أَفْعَلَ",
      g: [
        "Les **verbes augmentés** ajoutent des lettres à la racine. Forme IV : **أَفْعَلَ – يُفْعِلُ – إِفْعَالٌ**.",
        "Sens souvent **factitif** (faire faire) : خَرَجَ (sortir) → أَخْرَجَ (faire sortir).",
        "Le présent commence par **يُـ** (damma) : أَرْسَلَ → يُرْسِلُ.",
        "Maṣdar : إِسْلَامٌ، إِرْسَالٌ، إِكْرَامٌ، إِغْلَاقٌ."
      ],
      ex: [
        ["أَسْلَمَ الرَّجُلُ.", "L'homme a embrassé l'islam."],
        ["أَخْرَجَ الطَّالِبُ كِتَابَهُ مِنَ الْحَقِيبَةِ.", "L'étudiant a sorti son livre du sac."],
        ["أُرْسِلُ رِسَالَةً إِلَى أُمِّي كُلَّ أُسْبُوعٍ.", "J'envoie une lettre à ma mère chaque semaine."],
        ["أَحْسِنْ إِلَى جِيرَانِكَ.", "Fais du bien à tes voisins."],
        ["أَغْلَقَ الْحَارِسُ الْبَابَ.", "Le gardien a fermé la porte."]
      ],
      v: [
        ["أَسْلَمَ", "embrasser l'islam"], ["أَخْرَجَ", "faire sortir"], ["أَغْلَقَ", "fermer"], ["أَحْسَنَ", "bien faire"],
        ["أَكْرَمَ", "honorer"], ["أَعْطَى", "donner"], ["أَجَابَ", "répondre"], ["حَارِسٌ", "gardien"]
      ],
      q: [
        ["Présent de أَكْرَمَ :", ["يُكْرِمُ", "يَكْرُمُ", "يُكْرَمُ"]],
        ["Maṣdar de أَرْسَلَ :", ["إِرْسَالٌ", "رِسَالَةٌ", "مُرْسَلٌ"]],
        ["أَخْرَجَ signifie :", ["faire sortir", "sortir", "être sorti"]]
      ]
    },
    {
      t: "Formes II et III : فَعَّلَ، فَاعَلَ", ar: "فَعَّلَ وَفَاعَلَ",
      g: [
        "Forme II : **فَعَّلَ – يُفَعِّلُ – تَفْعِيلٌ** (intensif ou factitif) : عَلِمَ (savoir) → عَلَّمَ (enseigner).",
        "Forme III : **فَاعَلَ – يُفَاعِلُ – مُفَاعَلَةٌ / فِعَالٌ** (action dirigée vers quelqu'un) : سَاعَدَ، شَاهَدَ، جَاهَدَ.",
        "Exemples : دَرَّسَ / تَدْرِيسٌ ; سَافَرَ / مُسَافَرَةٌ ; قَاتَلَ / قِتَالٌ.",
        "Au présent, préfixe **يُـ** : يُعَلِّمُ، يُسَاعِدُ."
      ],
      ex: [
        ["يُعَلِّمُنَا الْأُسْتَاذُ النَّحْوَ.", "Le professeur nous enseigne la grammaire."],
        ["سَاعَدَنِي صَدِيقِي فِي الْوَاجِبِ.", "Mon ami m'a aidé pour le devoir."],
        ["نُشَاهِدُ الْمُبَارَاةَ مَعًا.", "Nous regardons le match ensemble."],
        ["كَسَّرَ الْوَلَدُ الْأَكْوَابَ.", "Le garçon a brisé les verres."],
        ["التَّدْرِيسُ مِهْنَةٌ شَرِيفَةٌ.", "L'enseignement est un noble métier."]
      ],
      v: [
        ["عَلَّمَ", "enseigner"], ["دَرَّسَ", "enseigner (un cours)"], ["كَلَّمَ", "parler à"], ["سَاعَدَ", "aider"],
        ["قَابَلَ", "rencontrer"], ["نَحْوٌ", "grammaire"], ["وَاجِبٌ", "devoir"], ["مُبَارَاةٌ", "match"], ["مِهْنَةٌ", "métier"]
      ],
      q: [
        ["Forme II de عَلِمَ :", ["عَلَّمَ", "أَعْلَمَ", "عَالَمَ"]],
        ["Présent de سَاعَدَ :", ["يُسَاعِدُ", "يَسْعَدُ", "يُسَعِّدُ"]],
        ["Maṣdar de دَرَّسَ :", ["تَدْرِيسٌ", "دَرْسٌ", "مُدَرِّسٌ"]]
      ]
    },
    {
      t: "Formes V et VI : تَفَعَّلَ، تَفَاعَلَ", ar: "تَفَعَّلَ وَتَفَاعَلَ",
      g: [
        "Forme V : **تَفَعَّلَ – يَتَفَعَّلُ – تَفَعُّلٌ** (réfléchi de la forme II) : عَلَّمَ → تَعَلَّمَ (apprendre).",
        "Forme VI : **تَفَاعَلَ – يَتَفَاعَلُ – تَفَاعُلٌ** (réciprocité) : تَعَاوَنَ (coopérer), تَقَابَلَ (se rencontrer).",
        "Le présent commence par **يَتَـ** (fatha).",
        "Exemples : تَكَلَّمَ / تَكَلُّمٌ ; تَعَارَفَ / تَعَارُفٌ."
      ],
      ex: [
        ["تَعَلَّمْتُ الْعَرَبِيَّةَ فِي الْمَدِينَةِ.", "J'ai appris l'arabe à Médine."],
        ["يَتَكَلَّمُ الْأُسْتَاذُ بِبُطْءٍ.", "Le professeur parle lentement."],
        ["تَعَاوَنُوا عَلَى الْبِرِّ.", "Entraidez-vous dans la bonté."],
        ["تَقَابَلْنَا فِي الْمَطَارِ.", "Nous nous sommes rencontrés à l'aéroport."],
        ["تَخَرَّجَ أَخِي مِنَ الْجَامِعَةِ.", "Mon frère a obtenu son diplôme universitaire."]
      ],
      v: [
        ["تَعَلَّمَ", "apprendre"], ["تَكَلَّمَ", "parler"], ["تَخَرَّجَ", "obtenir son diplôme"], ["تَوَضَّأَ", "faire les ablutions"],
        ["تَعَاوَنَ", "coopérer"], ["تَقَابَلَ", "se rencontrer"], ["تَشَاوَرَ", "se consulter"], ["بِبُطْءٍ", "lentement"]
      ],
      q: [
        ["Forme V de عَلَّمَ :", ["تَعَلَّمَ", "تَعَالَمَ", "اِعْتَلَمَ"]],
        ["Présent de تَعَاوَنَ :", ["يَتَعَاوَنُ", "يُعَاوِنُ", "يَتَعَوَّنُ"]],
        ["La forme VI exprime souvent :", ["la réciprocité", "le passif", "l'intensité"]]
      ]
    },
    {
      t: "Formes VII et VIII : اِنْفَعَلَ، اِفْتَعَلَ", ar: "اِنْفَعَلَ وَاِفْتَعَلَ",
      g: [
        "Forme VII : **اِنْفَعَلَ – يَنْفَعِلُ – اِنْفِعَالٌ** (sens passif ou résultatif) : كَسَرَ → اِنْكَسَرَ (se briser).",
        "Forme VIII : **اِفْتَعَلَ – يَفْتَعِلُ – اِفْتِعَالٌ** : جَمَعَ → اِجْتَمَعَ (se réunir).",
        "Assimilations en VIII : وَصَلَ → اِتَّصَلَ ; صَبَرَ → اِصْطَبَرَ ; زَحَمَ → اِزْدَحَمَ.",
        "L'alif initial est un **alif de liaison** (hamzat al-waṣl) : il ne se prononce pas en liaison."
      ],
      ex: [
        ["اِنْكَسَرَ الزُّجَاجُ.", "La vitre s'est brisée."],
        ["اِنْطَلَقَتِ السَّيَّارَةُ بِسُرْعَةٍ.", "La voiture est partie vite."],
        ["اِجْتَمَعَ الطُّلَّابُ فِي الْقَاعَةِ.", "Les étudiants se sont réunis dans la salle."],
        ["اِسْتَمَعْنَا إِلَى الْمُحَاضَرَةِ.", "Nous avons écouté la conférence."],
        ["اِتَّصَلْتُ بِأَبِي بِالْهَاتِفِ.", "J'ai appelé mon père au téléphone."]
      ],
      v: [
        ["اِنْكَسَرَ", "se briser"], ["اِنْطَلَقَ", "partir, s'élancer"], ["اِنْقَطَعَ", "être coupé, s'interrompre"], ["اِجْتَمَعَ", "se réunir"],
        ["اِسْتَمَعَ", "écouter"], ["اِتَّصَلَ", "contacter, appeler"], ["اِخْتَارَ", "choisir"], ["قَاعَةٌ", "salle"], ["مُحَاضَرَةٌ", "conférence, cours magistral"]
      ],
      q: [
        ["Forme VIII de جَمَعَ :", ["اِجْتَمَعَ", "اِنْجَمَعَ", "تَجَمَّعَ"]],
        ["Forme VII de كَسَرَ :", ["اِنْكَسَرَ", "كَسَّرَ", "تَكَاسَرَ"]],
        ["Forme VIII de وَصَلَ :", ["اِتَّصَلَ", "اِوْتَصَلَ", "اِنْوَصَلَ"]]
      ]
    },
    {
      t: "Formes X et IX : اِسْتَفْعَلَ، اِفْعَلَّ", ar: "اِسْتَفْعَلَ وَاِفْعَلَّ",
      g: [
        "Forme X : **اِسْتَفْعَلَ – يَسْتَفْعِلُ – اِسْتِفْعَالٌ** (demander / considérer comme) : غَفَرَ → اِسْتَغْفَرَ (demander pardon).",
        "Exemples : اِسْتَقْبَلَ (accueillir), اِسْتَخْدَمَ (utiliser), اِسْتَطَاعَ (pouvoir), اِسْتَيْقَظَ (se réveiller).",
        "Forme IX : **اِفْعَلَّ – يَفْعَلُّ – اِفْعِلَالٌ**, pour les couleurs et défauts : اِحْمَرَّ (rougir), اِصْفَرَّ (jaunir).",
        "Avec les formes I à X, tu peux reconnaître la grande majorité des verbes arabes."
      ],
      ex: [
        ["أَسْتَغْفِرُ اللّٰهَ.", "Je demande pardon à Allah."],
        ["اِسْتَقْبَلْنَا الضُّيُوفَ فِي الْمَطَارِ.", "Nous avons accueilli les invités à l'aéroport."],
        ["هَلْ تَسْتَطِيعُ أَنْ تُسَاعِدَنِي؟", "Peux-tu m'aider ?"],
        ["اِحْمَرَّ وَجْهُهُ خَجَلًا.", "Son visage a rougi de honte."],
        ["نَسْتَخْدِمُ الْحَاسُوبَ كُلَّ يَوْمٍ.", "Nous utilisons l'ordinateur chaque jour."]
      ],
      v: [
        ["اِسْتَغْفَرَ", "demander pardon"], ["اِسْتَقْبَلَ", "accueillir"], ["اِسْتَخْدَمَ", "utiliser"], ["اِسْتَطَاعَ", "pouvoir"],
        ["اِسْتَيْقَظَ", "se réveiller"], ["اِحْمَرَّ", "rougir"], ["ضَيْفٌ", "invité"], ["حَاسُوبٌ", "ordinateur"]
      ],
      q: [
        ["Forme X de غَفَرَ :", ["اِسْتَغْفَرَ", "أَغْفَرَ", "تَغَافَرَ"]],
        ["Présent actif de اِسْتَقْبَلَ :", ["يَسْتَقْبِلُ", "يُسْتَقْبَلُ", "يَسْتَقْبَلُ"]],
        ["La forme IX sert surtout pour :", ["les couleurs et défauts", "la réciprocité", "le passif"]]
      ]
    },
    {
      t: "Participes actif et passif", ar: "اسْمُ الْفَاعِلِ وَاسْمُ الْمَفْعُولِ",
      g: [
        "**Participe actif** (celui qui fait) — forme I : **فَاعِلٌ** : كَاتِبٌ (écrivain), قَارِئٌ (lecteur).",
        "**Participe passif** (ce qui subit) — forme I : **مَفْعُولٌ** : مَكْتُوبٌ (écrit), مَفْتُوحٌ (ouvert).",
        "Formes augmentées : préfixe **مُـ**, kasra avant la dernière lettre (actif) / fatha (passif) : مُعَلِّمٌ / مُعَلَّمٌ، مُسْتَخْدِمٌ / مُسْتَخْدَمٌ.",
        "Verbes creux : قَالَ → قَائِلٌ / مَقُولٌ ; بَاعَ → بَائِعٌ / مَبِيعٌ."
      ],
      ex: [
        ["الْبَابُ مَفْتُوحٌ.", "La porte est ouverte."],
        ["أَبِي مُدَرِّسٌ وَعَمِّي مُهَنْدِسٌ.", "Mon père est enseignant et mon oncle est ingénieur."],
        ["هٰذَا كِتَابٌ مَشْهُورٌ.", "C'est un livre célèbre."],
        ["الْبَائِعُ وَاقِفٌ أَمَامَ الدُّكَّانِ.", "Le vendeur est debout devant la boutique."],
        ["الْمُسْتَشْفَى مُزْدَحِمٌ بِالْمَرْضَى.", "L'hôpital est bondé de malades."]
      ],
      v: [
        ["كَاتِبٌ", "écrivain"], ["بَائِعٌ", "vendeur"], ["مَشْهُورٌ", "célèbre"], ["مَعْرُوفٌ", "connu"],
        ["مُزْدَحِمٌ", "bondé"], ["مُسْتَعْمَلٌ", "usagé, d'occasion"], ["دُكَّانٌ", "boutique"], ["مَرْضَى", "malades"]
      ],
      q: [
        ["Participe actif de كَتَبَ :", ["كَاتِبٌ", "مَكْتُوبٌ", "كِتَابٌ"]],
        ["Participe passif de عَرَفَ :", ["مَعْرُوفٌ", "عَارِفٌ", "مَعْرِفَةٌ"]],
        ["Participe actif de عَلَّمَ :", ["مُعَلِّمٌ", "مُعَلَّمٌ", "عَالِمٌ"]]
      ]
    },
    {
      t: "Le maṣdar (nom d'action)", ar: "الْمَصْدَرُ",
      g: [
        "Le **maṣdar** exprime l'action sans notion de temps : كِتَابَةٌ (écriture), دِرَاسَةٌ (étude).",
        "Forme I : schémas variés, à apprendre avec le verbe : فَهْمٌ، دُخُولٌ، ذَهَابٌ، كِتَابَةٌ، عَمَلٌ.",
        "Formes augmentées : schémas réguliers : تَفْعِيلٌ (II), إِفْعَالٌ (IV), اِفْتِعَالٌ (VIII), اِسْتِفْعَالٌ (X)…",
        "Il remplace souvent أَنْ + verbe : أُرِيدُ السَّفَرَ = أُرِيدُ أَنْ أُسَافِرَ."
      ],
      ex: [
        ["الْقِرَاءَةُ مُفِيدَةٌ.", "La lecture est utile."],
        ["أُحِبُّ السِّبَاحَةَ فِي الْبَحْرِ.", "J'aime nager dans la mer."],
        ["طَلَبُ الْعِلْمِ فَرِيضَةٌ.", "La recherche du savoir est une obligation."],
        ["بَعْدَ الْوُصُولِ اتَّصِلْ بِي.", "Après ton arrivée, appelle-moi."],
        ["الِاسْتِمَاعُ أَهَمُّ مِنَ الْكَلَامِ أَحْيَانًا.", "Écouter est parfois plus important que parler."]
      ],
      v: [
        ["قِرَاءَةٌ", "lecture"], ["كِتَابَةٌ", "écriture"], ["سِبَاحَةٌ", "natation"], ["سَفَرٌ", "voyage"],
        ["وُصُولٌ", "arrivée"], ["طَلَبٌ", "demande, recherche"], ["مُفِيدٌ", "utile"], ["أَحْيَانًا", "parfois"], ["بَحْرٌ", "mer"]
      ],
      q: [
        ["Maṣdar de دَخَلَ :", ["دُخُولٌ", "مَدْخَلٌ", "دَاخِلٌ"]],
        ["Maṣdar de اِسْتَقْبَلَ :", ["اِسْتِقْبَالٌ", "مُسْتَقْبَلٌ", "تَقْبِيلٌ"]],
        ["أُرِيدُ السَّفَرَ équivaut à :", ["أُرِيدُ أَنْ أُسَافِرَ", "سَافَرْتُ", "أُرِيدُ مُسَافِرًا"]]
      ]
    },
    {
      t: "Le complément d'état (al-ḥâl)", ar: "الْحَالُ",
      g: [
        "Le **ḥâl** décrit l'état du sujet ou du complément au moment de l'action : جَاءَ الطَّالِبُ مُسْرِعًا.",
        "Il est **indéfini** et à l'**accusatif**.",
        "Il répond à la question **كَيْفَ؟** : كَيْفَ رَجَعَ؟ رَجَعَ فَرِحًا.",
        "Il peut être une phrase introduite par **وَ** : دَخَلَ الْمُدَرِّسُ وَهُوَ يَبْتَسِمُ."
      ],
      ex: [
        ["رَجَعَ الْجُنْدِيُّ مُنْتَصِرًا.", "Le soldat est revenu victorieux."],
        ["دَخَلَتِ الْبِنْتُ الْفَصْلَ مُبْتَسِمَةً.", "La fille est entrée en classe en souriant."],
        ["لَا تَأْكُلْ وَأَنْتَ وَاقِفٌ.", "Ne mange pas debout."],
        ["جَاءَ الطُّلَّابُ مُسْرِعِينَ.", "Les étudiants sont venus en se dépêchant."],
        ["نَامَ الطِّفْلُ وَهُوَ جَائِعٌ.", "L'enfant s'est endormi affamé."]
      ],
      v: [
        ["مُسْرِعٌ", "pressé, en hâte"], ["مُبْتَسِمٌ", "souriant"], ["مُنْتَصِرٌ", "victorieux"], ["رَاكِبٌ", "monté (sur)"],
        ["مَاشِيًا", "à pied"], ["غَضْبَانُ", "en colère"], ["جُنْدِيٌّ", "soldat"], ["طِفْلٌ", "enfant"]
      ],
      q: [
        ["« Il est venu en hâte » :", ["جَاءَ مُسْرِعًا", "جَاءَ مُسْرِعٌ", "جَاءَ الْمُسْرِعُ"]],
        ["Le ḥâl est :", ["indéfini, à l'accusatif", "défini, au nominatif", "indéfini, au génitif"]],
        ["Quelle question appelle un ḥâl ?", ["كَيْفَ؟", "مَتَى؟", "أَيْنَ؟"]]
      ]
    },
    {
      t: "Le complément de spécification (at-tamyîz)", ar: "التَّمْيِيزُ",
      g: [
        "Le **tamyîz** précise un terme vague (quantité, mesure, nombre). Il est **indéfini, à l'accusatif**.",
        "Après les nombres de 11 à 99 : عِشْرُونَ طَالِبًا.",
        "Après une mesure : اشْتَرَيْتُ كِيلُو لَحْمًا (un kilo de viande).",
        "Après un élatif ou كَمْ : هُوَ أَكْثَرُ مِنْكَ عِلْمًا ; كَمْ كِتَابًا؟"
      ],
      ex: [
        ["اشْتَرَيْتُ كِيلُو تُفَّاحًا.", "J'ai acheté un kilo de pommes."],
        ["هُوَ أَحْسَنُ مِنِّي خَطًّا.", "Il a une meilleure écriture que moi."],
        ["اِمْتَلَأَ الْكُوبُ مَاءً.", "Le verre s'est rempli d'eau."],
        ["كَمْ سَاعَةً تَدْرُسُ فِي الْيَوْمِ؟", "Combien d'heures étudies-tu par jour ?"],
        ["فِي الْفَصْلِ ثَلَاثُونَ طَالِبًا.", "Il y a trente étudiants dans la classe."]
      ],
      v: [
        ["كِيلُو", "kilo"], ["لِتْرٌ", "litre"], ["مِتْرٌ", "mètre"], ["اِمْتَلَأَ", "se remplir"],
        ["زَيْتٌ", "huile"], ["أَرُزٌّ", "riz"], ["سُكَّرٌ", "sucre"], ["قِطْعَةٌ", "morceau"]
      ],
      q: [
        ["Complète : اشْتَرَيْتُ كِيلُو …", ["لَحْمًا", "لَحْمٌ", "اللَّحْمُ"]],
        ["Le tamyîz est :", ["indéfini, à l'accusatif", "défini, au génitif", "un verbe"]],
        ["« Il est plus savant que toi » :", ["هُوَ أَكْثَرُ مِنْكَ عِلْمًا", "هُوَ أَكْثَرُ عِلْمٌ مِنْكَ", "هُوَ عِلْمًا أَكْثَرُ"]]
      ]
    },
    {
      t: "Le complément absolu (al-maf'ûl al-muṭlaq)", ar: "الْمَفْعُولُ الْمُطْلَقُ",
      g: [
        "Le **maf'ûl muṭlaq** est le **maṣdar du verbe lui-même**, à l'accusatif, pour insister : فَرِحْتُ فَرَحًا.",
        "Pour préciser la manière, on le qualifie : نِمْتُ نَوْمًا عَمِيقًا (j'ai dormi profondément).",
        "Pour le nombre : طَرَقْتُ الْبَابَ طَرْقَتَيْنِ (j'ai frappé deux coups).",
        "Fréquent avec شَدِيدًا، كَثِيرًا، قَلِيلًا : أُحِبُّهُ حُبًّا شَدِيدًا."
      ],
      ex: [
        ["فَرِحْتُ بِنَجَاحِكَ فَرَحًا كَبِيرًا.", "Je me suis énormément réjoui de ta réussite."],
        ["نِمْتُ نَوْمًا عَمِيقًا.", "J'ai dormi d'un sommeil profond."],
        ["اِحْتَرِمْ وَالِدَيْكَ اِحْتِرَامًا.", "Respecte vraiment tes parents."],
        ["اِشْتَقْتُ إِلَيْكَ اِشْتِيَاقًا شَدِيدًا.", "Tu m'as énormément manqué."],
        ["وَكَلَّمَ اللّٰهُ مُوسَى تَكْلِيمًا.", "Et Allah a réellement parlé à Moïse."]
      ],
      v: [
        ["فَرَحٌ", "joie"], ["نَوْمٌ", "sommeil"], ["عَمِيقٌ", "profond"], ["اِحْتِرَامٌ", "respect"],
        ["اِشْتَاقَ", "avoir la nostalgie de"], ["شَدِيدٌ", "intense, fort"], ["نَجَاحٌ", "réussite"], ["طَرَقَ", "frapper (à la porte)"]
      ],
      q: [
        ["Complète : نِمْتُ … عَمِيقًا", ["نَوْمًا", "نَائِمًا", "نَوْمٌ"]],
        ["Le maf'ûl muṭlaq est :", ["le maṣdar du verbe à l'accusatif", "un participe actif", "un adverbe de lieu"]],
        ["« Je l'aime intensément » :", ["أُحِبُّهُ حُبًّا شَدِيدًا", "أُحِبُّهُ حُبٌّ شَدِيدٌ", "أُحِبُّهُ شَدِيدٌ"]]
      ]
    },
    {
      t: "Complément de cause et d'accompagnement", ar: "الْمَفْعُولُ لِأَجْلِهِ وَالْمَفْعُولُ مَعَهُ",
      g: [
        "Le **maf'ûl li-ajlihi** donne la **cause** : un maṣdar à l'accusatif qui répond à لِمَاذَا؟ : وَقَفْتُ احْتِرَامًا لِلْمُدَرِّسِ.",
        "Il équivaut à لِـ + maṣdar : جِئْتُ طَلَبًا لِلْعِلْمِ = جِئْتُ لِطَلَبِ الْعِلْمِ.",
        "Souvent des maṣdars de sentiment : خَوْفًا، حُبًّا، رَغْبَةً، شُكْرًا.",
        "Le **maf'ûl ma'ahu** suit un **وَ** qui signifie « avec, le long de » : سِرْتُ وَالنَّهْرَ."
      ],
      ex: [
        ["قُمْتُ احْتِرَامًا لِلْعَالِمِ.", "Je me suis levé par respect pour le savant."],
        ["سَافَرْتُ إِلَى الْمَدِينَةِ طَلَبًا لِلْعِلْمِ.", "J'ai voyagé à Médine pour chercher le savoir."],
        ["صُمْتُ رَغْبَةً فِي الْأَجْرِ.", "J'ai jeûné par désir de récompense."],
        ["لَمْ أَخْرُجْ خَوْفًا مِنَ الْمَطَرِ.", "Je ne suis pas sorti par peur de la pluie."],
        ["سِرْتُ وَالشَّاطِئَ.", "J'ai marché le long du rivage."]
      ],
      v: [
        ["خَوْفٌ", "peur"], ["رَغْبَةٌ", "désir"], ["أَجْرٌ", "récompense"], ["صَامَ", "jeûner"],
        ["عَالِمٌ", "savant"], ["سَارَ", "marcher, avancer"], ["شَاطِئٌ", "rivage, plage"], ["نَهْرٌ", "fleuve"]
      ],
      q: [
        ["Le maf'ûl li-ajlihi répond à :", ["لِمَاذَا؟", "كَيْفَ؟", "مَتَى؟"]],
        ["« Par respect » :", ["احْتِرَامًا", "احْتِرَامٌ", "مُحْتَرَمًا"]],
        ["جِئْتُ طَلَبًا لِلْعِلْمِ équivaut à :", ["جِئْتُ لِطَلَبِ الْعِلْمِ", "جِئْتُ وَطَلَبْتُ", "طَلَبْتُ الْعِلْمَ"]]
      ]
    },
    {
      t: "Le vocatif (an-nidâ')", ar: "النِّدَاءُ",
      g: [
        "Avec **يَا**, un nom propre ou un nom interpellé directement prend **ـُ sans tanwîn** : يَا مُحَمَّدُ، يَا رَجُلُ.",
        "Un nom en annexion est à l'**accusatif** : يَا عَبْدَ اللّٰهِ، يَا طَالِبَ الْعِلْمِ.",
        "Devant un nom avec الـ, on utilise **أَيُّهَا / أَيَّتُهَا** : يَا أَيُّهَا النَّاسُ، يَا أَيَّتُهَا الطَّالِبَةُ.",
        "**اللّٰهُمَّ** = Ô Allah ; **يَا رَبِّ** = Ô mon Seigneur."
      ],
      ex: [
        ["يَا خَالِدُ، تَعَالَ هُنَا.", "Khalid, viens ici."],
        ["يَا عَبْدَ الرَّحْمٰنِ، أَيْنَ كِتَابُكَ؟", "Abd ar-Rahman, où est ton livre ?"],
        ["يَا أَيُّهَا الطُّلَّابُ، اسْمَعُوا.", "Ô étudiants, écoutez."],
        ["يَا رَبِّ اغْفِرْ لِي.", "Ô mon Seigneur, pardonne-moi."],
        ["اللّٰهُمَّ عَلِّمْنَا مَا يَنْفَعُنَا.", "Ô Allah, enseigne-nous ce qui nous est utile."]
      ],
      v: [
        ["أَيُّهَا", "ô (devant الـ, masc.)"], ["أَيَّتُهَا", "ô (devant الـ, fém.)"], ["اللّٰهُمَّ", "Ô Allah"], ["رَبٌّ", "Seigneur"],
        ["تَعَالَ", "viens"], ["النَّاسُ", "les gens"], ["يَنْفَعُ", "être utile"], ["اِغْفِرْ", "pardonne"]
      ],
      q: [
        ["« Ô Abdallah » :", ["يَا عَبْدَ اللّٰهِ", "يَا عَبْدُ اللّٰهِ", "يَا عَبْدِ اللّٰهِ"]],
        ["Devant un nom avec الـ, on dit :", ["يَا أَيُّهَا", "يَا seul", "أَيْ"]],
        ["« Ô Zayd » :", ["يَا زَيْدُ", "يَا زَيْدًا", "يَا زَيْدٍ"]]
      ]
    },
    {
      t: "L'exception (al-istithnâ')", ar: "الِاسْتِثْنَاءُ",
      g: [
        "**إِلَّا** (sauf) : dans une phrase **affirmative complète**, l'exclu est à l'**accusatif** : حَضَرَ الطُّلَّابُ إِلَّا خَالِدًا.",
        "Phrase **négative complète** : accusatif, ou même cas que le terme général : مَا حَضَرَ الطُّلَّابُ إِلَّا خَالِدٌ / خَالِدًا.",
        "Phrase négative **sans terme général** : إِلَّا n'a pas d'effet (restriction) : مَا حَضَرَ إِلَّا خَالِدٌ (seul Khalid est venu).",
        "**غَيْرُ / سِوَى** + génitif : حَضَرَ الطُّلَّابُ غَيْرَ خَالِدٍ."
      ],
      ex: [
        ["نَجَحَ الطُّلَّابُ إِلَّا طَالِبًا وَاحِدًا.", "Les étudiants ont réussi, sauf un seul."],
        ["مَا جَاءَ إِلَّا الْمُدِيرُ.", "Seul le directeur est venu."],
        ["لَا إِلٰهَ إِلَّا اللّٰهُ.", "Il n'y a de divinité qu'Allah."],
        ["قَرَأْتُ الْكِتَابَ إِلَّا صَفْحَتَيْنِ.", "J'ai lu le livre sauf deux pages."],
        ["زُرْتُ الْمُدُنَ كُلَّهَا غَيْرَ مَكَّةَ.", "J'ai visité toutes les villes sauf La Mecque."]
      ],
      v: [
        ["إِلَّا", "sauf"], ["غَيْرَ", "sauf, excepté"], ["سِوَى", "sauf, hormis"], ["صَفْحَةٌ", "page"],
        ["مُدُنٌ", "villes"], ["إِلٰهٌ", "divinité"], ["فَقَطْ", "seulement"], ["جَمِيعٌ", "tous, l'ensemble"]
      ],
      q: [
        ["Complète : حَضَرَ الطُّلَّابُ إِلَّا …", ["خَالِدًا", "خَالِدٌ", "خَالِدٍ"]],
        ["Après غَيْرُ (exception), le nom est :", ["au génitif", "à l'accusatif", "au nominatif"]],
        ["مَا جَاءَ إِلَّا عَلِيٌّ signifie :", ["Seul Ali est venu", "Ali n'est pas venu", "Personne n'est venu"]]
      ]
    },
    {
      t: "Le لَا de négation absolue", ar: "لَا النَّافِيَةُ لِلْجِنْسِ",
      g: [
        "Ce **لَا** nie toute l'espèce : لَا رَجُلَ فِي الْبَيْتِ (il n'y a aucun homme dans la maison).",
        "Son nom est **indéfini, sans tanwîn, avec une fatha** : لَا شَكَّ، لَا بَأْسَ.",
        "Si son nom est en annexion, il prend l'accusatif normal : لَا طَالِبَ عِلْمٍ كَسْلَانُ.",
        "Expressions courantes : لَا شَكَّ فِيهِ، لَا بَأْسَ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ."
      ],
      ex: [
        ["لَا شَكَّ فِي ذٰلِكَ.", "Il n'y a aucun doute là-dessus."],
        ["لَا بَأْسَ عَلَيْكَ.", "Ce n'est rien, ne t'inquiète pas."],
        ["لَا طَالِبَ فِي الْفَصْلِ.", "Il n'y a aucun étudiant dans la classe."],
        ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ.", "Il n'y a de force ni de puissance qu'en Allah."],
        ["لَا عِلْمَ لِي بِهٰذَا.", "Je n'en sais rien."]
      ],
      v: [
        ["شَكٌّ", "doute"], ["بَأْسٌ", "mal, inconvénient"], ["حَوْلٌ", "force, changement"], ["قُوَّةٌ", "puissance"],
        ["كَسْلَانُ", "paresseux"], ["فَائِدَةٌ", "utilité, bénéfice"], ["ضَرَرٌ", "dommage"], ["مَانِعٌ", "empêchement"]
      ],
      q: [
        ["« Aucun doute » :", ["لَا شَكَّ", "لَا شَكٌّ", "لَا شَكًّا"]],
        ["Le nom de ce لَا est :", ["indéfini, sans tanwîn, avec fatha", "au nominatif avec tanwîn", "au génitif"]],
        ["لَا بَأْسَ signifie :", ["Pas de problème", "Aucun doute", "Aucune force"]]
      ]
    },
    {
      t: "ظَنَّ et ses sœurs (verbes à deux objets)", ar: "ظَنَّ وَأَخَوَاتُهَا",
      g: [
        "Ces verbes ont **deux compléments à l'accusatif** (l'ancien sujet et l'ancien attribut) : ظَنَنْتُ الْجَوَّ بَارِدًا.",
        "Doute : **ظَنَّ، حَسِبَ، خَالَ** ; certitude : **عَلِمَ، وَجَدَ، رَأَى** (estimer).",
        "Transformation : **جَعَلَ، اتَّخَذَ، صَيَّرَ** : جَعَلَ اللّٰهُ الْأَرْضَ فِرَاشًا.",
        "D'autres verbes ont aussi deux objets : أَعْطَى، مَنَحَ، سَأَلَ : أَعْطَيْتُ الْفَقِيرَ دِرْهَمًا."
      ],
      ex: [
        ["ظَنَنْتُ الِامْتِحَانَ صَعْبًا.", "Je pensais que l'examen était difficile."],
        ["وَجَدْتُ الْعَرَبِيَّةَ سَهْلَةً.", "J'ai trouvé l'arabe facile."],
        ["حَسِبْتُكَ مُسَافِرًا.", "Je te croyais en voyage."],
        ["أَعْطَى الْمُدِيرُ الطَّالِبَ جَائِزَةً.", "Le directeur a donné un prix à l'étudiant."],
        ["جَعَلْتُ الْغُرْفَةَ مَكْتَبَةً.", "J'ai transformé la chambre en bibliothèque."]
      ],
      v: [
        ["ظَنَّ", "penser, supposer"], ["حَسِبَ", "croire"], ["جَعَلَ", "rendre, faire de"], ["اتَّخَذَ", "prendre comme"],
        ["مَنَحَ", "octroyer"], ["جَائِزَةٌ", "prix, récompense"], ["فِرَاشٌ", "tapis, couche"], ["دِرْهَمٌ", "dirham"]
      ],
      q: [
        ["Complète : ظَنَنْتُ الْجَوَّ …", ["بَارِدًا", "بَارِدٌ", "بَارِدٍ"]],
        ["Ces verbes ont :", ["deux compléments à l'accusatif", "un sujet au génitif", "aucun complément"]],
        ["Lequel exprime le doute ?", ["ظَنَّ", "عَلِمَ", "جَعَلَ"]]
      ]
    },
    {
      t: "L'exclamation, نِعْمَ et بِئْسَ", ar: "التَّعَجُّبُ وَنِعْمَ وَبِئْسَ",
      g: [
        "Exclamation : **مَا أَفْعَلَ + accusatif** : مَا أَجْمَلَ السَّمَاءَ! (Que le ciel est beau !).",
        "Autre forme : **أَفْعِلْ بِـ** : أَجْمِلْ بِالسَّمَاءِ!",
        "**نِعْمَ** (quel excellent…) et **بِئْسَ** (quel mauvais…) + nom défini au nominatif : نِعْمَ الرَّجُلُ خَالِدٌ.",
        "Pour une couleur ou un verbe augmenté : مَا أَشَدَّ + maṣdar : مَا أَشَدَّ بَيَاضَ الثَّلْجِ!"
      ],
      ex: [
        ["مَا أَجْمَلَ هٰذِهِ الْحَدِيقَةَ!", "Que ce jardin est beau !"],
        ["مَا أَكْرَمَ أَهْلَ الْمَدِينَةِ!", "Que les gens de Médine sont généreux !"],
        ["نِعْمَ الصَّدِيقُ الْكِتَابُ.", "Quel excellent ami que le livre !"],
        ["بِئْسَ الْخُلُقُ الْكَذِبُ.", "Quel vilain trait que le mensonge !"],
        ["مَا أَشَدَّ حَرَارَةَ الصَّيْفِ!", "Que la chaleur de l'été est intense !"]
      ],
      v: [
        ["نِعْمَ", "quel excellent…"], ["بِئْسَ", "quel mauvais…"], ["أَهْلٌ", "gens, famille"], ["صَيْفٌ", "été"],
        ["شِتَاءٌ", "hiver"], ["حَرَارَةٌ", "chaleur"], ["ثَلْجٌ", "neige"], ["بَيَاضٌ", "blancheur"]
      ],
      q: [
        ["« Que le ciel est beau ! »", ["مَا أَجْمَلَ السَّمَاءَ!", "مَا أَجْمَلُ السَّمَاءُ!", "مَا جَمِيلٌ السَّمَاءُ!"]],
        ["Après نِعْمَ, le nom est :", ["défini, au nominatif", "indéfini, à l'accusatif", "au génitif"]],
        ["Le contraire de نِعْمَ :", ["بِئْسَ", "لَيْسَ", "لَيْتَ"]]
      ]
    },
    {
      t: "Le verbe assimilé (al-mithâl)", ar: "الْفِعْلُ الْمِثَالُ",
      g: [
        "Verbe **assimilé** : 1re radicale **و** ou **ي** : وَصَلَ، وَجَدَ، يَبِسَ.",
        "Au présent, le و tombe souvent : وَصَلَ → يَصِلُ، وَعَدَ → يَعِدُ، وَقَفَ → يَقِفُ.",
        "Impératif : صِلْ، عِدْ، قِفْ ; maṣdar fréquent en ـَة : صِلَةٌ، عِدَةٌ.",
        "Le و reste dans certains verbes (وَجِلَ → يَوْجَلُ) et dans les formes augmentées (أَوْصَلَ)."
      ],
      ex: [
        ["يَصِلُ الْقِطَارُ فِي السَّاعَةِ الْخَامِسَةِ.", "Le train arrive à cinq heures."],
        ["قِفْ هُنَا مِنْ فَضْلِكَ.", "Arrête-toi ici, s'il te plaît."],
        ["وَعَدْتُكَ وَسَأَفِي بِوَعْدِي.", "Je t'ai promis et je tiendrai ma promesse."],
        ["أَضَعُ الْكُتُبَ عَلَى الرَّفِّ.", "Je pose les livres sur l'étagère."],
        ["لَا أَجِدُ مِفْتَاحِي.", "Je ne trouve pas ma clé."]
      ],
      v: [
        ["يَصِلُ", "il arrive"], ["وَعَدَ", "promettre"], ["يَقِفُ", "il s'arrête"], ["يَضَعُ", "il pose"],
        ["يَجِدُ", "il trouve"], ["وَزَنَ", "peser"], ["وَعْدٌ", "promesse"], ["وَفَى", "tenir (sa parole)"]
      ],
      q: [
        ["Présent de وَصَلَ :", ["يَصِلُ", "يَوْصِلُ", "يُوصِلُ"]],
        ["Impératif de وَقَفَ :", ["قِفْ", "اُوْقُفْ", "وَقِّفْ"]],
        ["Un verbe assimilé a comme 1re radicale :", ["و ou ي", "une hamza", "une lettre redoublée"]]
      ]
    },
    {
      t: "Le verbe creux (al-ajwaf)", ar: "الْفِعْلُ الْأَجْوَفُ",
      g: [
        "Verbe **creux** : 2e radicale **و** ou **ي**, devenue ا au passé : قَالَ (ق-و-ل), بَاعَ (ب-ي-ع), نَامَ (ن-و-م).",
        "Au présent, la voyelle longue réapparaît : يَقُولُ، يَبِيعُ، يَنَامُ.",
        "Avec un suffixe à consonne, la voyelle s'abrège : قُلْتُ، بِعْتُ، نِمْتُ.",
        "Apocopé et impératif : لَمْ يَقُلْ، قُلْ ; بِعْ ; نَمْ."
      ],
      ex: [
        ["قُلْتُ لَهُ الْحَقَّ.", "Je lui ai dit la vérité."],
        ["يَبِيعُ التَّاجِرُ التَّمْرَ.", "Le commerçant vend des dattes."],
        ["نِمْتُ مُبَكِّرًا الْبَارِحَةَ.", "J'ai dormi tôt hier soir."],
        ["زُرْنَا الْمَسْجِدَ النَّبَوِيَّ.", "Nous avons visité la Mosquée du Prophète."],
        ["قُمْ وَصَلِّ.", "Lève-toi et prie."]
      ],
      v: [
        ["بَاعَ", "vendre"], ["نَامَ", "dormir"], ["زَارَ", "visiter"], ["قَامَ", "se lever"],
        ["عَاشَ", "vivre"], ["خَافَ", "avoir peur"], ["تَمْرٌ", "dattes"], ["الْبَارِحَةَ", "hier soir"], ["حَقٌّ", "vérité, droit"]
      ],
      q: [
        ["« J'ai dit » :", ["قُلْتُ", "قَالْتُ", "قِلْتُ"]],
        ["Présent de بَاعَ :", ["يَبِيعُ", "يَبُوعُ", "يَبَاعُ"]],
        ["« Dors ! » :", ["نَمْ", "نَامْ", "نِمْ"]]
      ]
    },
    {
      t: "Le verbe défectueux (an-nâqiṣ)", ar: "الْفِعْلُ النَّاقِصُ",
      g: [
        "Verbe **défectueux** : 3e radicale **و** ou **ي** : دَعَا (د-ع-و), مَشَى (م-ش-ي), نَسِيَ.",
        "Présent : يَدْعُو، يَمْشِي، يَنْسَى.",
        "Apocopé et impératif : la voyelle finale tombe : لَمْ يَدْعُ، اُدْعُ ; لَمْ يَمْشِ، اِمْشِ ; لَا تَنْسَ.",
        "Pluriel : دَعَوْا، مَشَوْا، نَسُوا ; يَدْعُونَ، يَمْشُونَ، يَنْسَوْنَ."
      ],
      ex: [
        ["أَدْعُو اللّٰهَ كُلَّ يَوْمٍ.", "J'invoque Allah chaque jour."],
        ["مَشَيْنَا إِلَى الْمَسْجِدِ.", "Nous avons marché jusqu'à la mosquée."],
        ["لَا تَنْسَ وَاجِبَكَ.", "N'oublie pas ton devoir."],
        ["اُدْعُ صَدِيقَكَ إِلَى الْعَشَاءِ.", "Invite ton ami au dîner."],
        ["رَمَى الْوَلَدُ الْكُرَةَ.", "Le garçon a lancé le ballon."]
      ],
      v: [
        ["دَعَا", "invoquer, inviter"], ["مَشَى", "marcher"], ["نَسِيَ", "oublier"], ["رَمَى", "lancer"],
        ["بَكَى", "pleurer"], ["رَضِيَ", "être satisfait"], ["كُرَةٌ", "ballon"], ["عَشَاءٌ", "dîner"]
      ],
      q: [
        ["Présent de مَشَى :", ["يَمْشِي", "يَمْشُو", "يَمْشَى"]],
        ["« N'oublie pas » (à un homme) :", ["لَا تَنْسَ", "لَا تَنْسَى", "لَا تَنْسُ"]],
        ["Impératif de دَعَا (à un homme) :", ["اُدْعُ", "اُدْعُو", "دَعْ"]]
      ]
    },
    {
      t: "Verbes sourds et verbes hamzés", ar: "الْمُضَعَّفُ وَالْمَهْمُوزُ",
      g: [
        "Verbe **sourd (muḍa''af)** : 2e et 3e radicales identiques : مَدَّ، رَدَّ، ظَنَّ → يَمُدُّ، يَرُدُّ.",
        "Devant un suffixe à consonne, la chadda se défait : رَدَدْتُ، ظَنَنْتُ.",
        "Verbe **hamzé (mahmûz)** : une hamza dans la racine : أَكَلَ، سَأَلَ، قَرَأَ.",
        "Impératifs abrégés : كُلْ، خُذْ، مُرْ ; et سَلْ à côté de اِسْأَلْ."
      ],
      ex: [
        ["رَدَدْتُ عَلَى رِسَالَتِهِ.", "J'ai répondu à sa lettre."],
        ["هَلْ تَظُنُّ أَنَّهُ سَيَأْتِي؟", "Penses-tu qu'il viendra ?"],
        ["سَأَلْتُ الْأُسْتَاذَ عَنْ مَعْنَى الْكَلِمَةِ.", "J'ai demandé au professeur le sens du mot."],
        ["خُذْ قَلَمِي وَاكْتُبْ.", "Prends mon stylo et écris."],
        ["يَمُرُّ النَّهْرُ بِالْمَدِينَةِ.", "Le fleuve traverse la ville."]
      ],
      v: [
        ["رَدَّ", "répondre, rendre"], ["مَرَّ", "passer"], ["شَدَّ", "serrer, tirer"], ["أَمَرَ", "ordonner"],
        ["يَأْتِي", "il vient"], ["يَأْخُذُ", "il prend"], ["مَعْنًى", "sens, signification"], ["مَدَّ", "étendre"]
      ],
      q: [
        ["« J'ai répondu » (رَدَّ) :", ["رَدَدْتُ", "رَدَّتُ", "رَدْتُ"]],
        ["Impératif de أَخَذَ :", ["خُذْ", "اُؤْخُذْ", "أَخِذْ"]],
        ["Présent de مَرَّ :", ["يَمُرُّ", "يَمْرُرُ", "يَمِيرُ"]]
      ]
    },
    {
      t: "Le conditionnel : إِنْ، إِذَا، لَوْ", ar: "الشَّرْطُ",
      g: [
        "**إِنْ** (si) + deux verbes à l'**apocopé** (ou au passé) : إِنْ تَدْرُسْ تَنْجَحْ.",
        "**إِذَا** (quand, si — probable) + passé : إِذَا جَاءَ الْمُدِيرُ فَأَخْبِرْنِي.",
        "**لَوْ** (si — irréel) + passé, réponse souvent avec **لَـ** : لَوْ دَرَسْتَ لَنَجَحْتَ.",
        "La réponse prend **فَـ** si c'est un impératif, une phrase nominale, لَنْ, etc. : مَنْ يَجْتَهِدْ فَلَهُ الْجَائِزَةُ."
      ],
      ex: [
        ["إِنْ تَجْتَهِدْ تَنْجَحْ.", "Si tu fais des efforts, tu réussiras."],
        ["إِذَا دَخَلْتَ الْمَسْجِدَ فَصَلِّ رَكْعَتَيْنِ.", "Quand tu entres dans la mosquée, prie deux rak'as."],
        ["لَوْ كَانَ عِنْدِي وَقْتٌ لَزُرْتُكَ.", "Si j'avais du temps, je te rendrais visite."],
        ["مَنْ يَزْرَعْ يَحْصُدْ.", "Qui sème récolte."],
        ["إِنْ شَاءَ اللّٰهُ سَأُسَافِرُ غَدًا.", "Si Allah le veut, je voyagerai demain."]
      ],
      v: [
        ["إِنْ", "si"], ["إِذَا", "quand, si"], ["لَوْ", "si (irréel)"], ["اِجْتَهَدَ", "s'efforcer"],
        ["زَرَعَ", "semer"], ["حَصَدَ", "récolter"], ["رَكْعَةٌ", "unité de prière"], ["أَخْبَرَ", "informer"]
      ],
      q: [
        ["Complète : إِنْ تَدْرُسْ …", ["تَنْجَحْ", "تَنْجَحُ", "نَجَاحٌ"]],
        ["Pour une hypothèse irréelle, on utilise :", ["لَوْ", "إِذَا", "إِنْ"]],
        ["« Quand tu entres, salue » :", ["إِذَا دَخَلْتَ فَسَلِّمْ", "إِذَا دَخَلْتَ سَلَّمْتَ", "لَوْ دَخَلْتَ سَلِّمْ"]]
      ]
    },
    {
      t: "Noms maqṣûr, manqûṣ et mamdûd", ar: "الْمَقْصُورُ وَالْمَنْقُوصُ وَالْمَمْدُودُ",
      g: [
        "**Maqṣûr** : finit par un alif (ـَى / ـَا) ; les cas ne se voient pas : مُسْتَشْفًى، الْهُدَى، مُوسَى.",
        "**Manqûṣ** : finit par ـِي ; indéfini au nominatif/génitif → **ـٍ** : قَاضٍ، مُحَامٍ ; accusatif : قَاضِيًا ; défini : الْقَاضِي.",
        "**Mamdûd** : finit par **ـَاءُ** : سَمَاءٌ ; diptote si ـَاءُ est une marque du féminin : صَحْرَاءُ.",
        "Au duel : مُسْتَشْفَيَانِ، قَاضِيَانِ، سَمَاءَانِ."
      ],
      ex: [
        ["أَبِي قَاضٍ فِي الْمَحْكَمَةِ.", "Mon père est juge au tribunal."],
        ["رَأَيْتُ مُحَامِيًا فِي الْمَكْتَبِ.", "J'ai vu un avocat au bureau."],
        ["ذَهَبْتُ إِلَى الْمُسْتَشْفَى.", "Je suis allé à l'hôpital."],
        ["الصَّحْرَاءُ وَاسِعَةٌ.", "Le désert est vaste."],
        ["سَلَّمْتُ عَلَى الْقَاضِي.", "J'ai salué le juge."]
      ],
      v: [
        ["قَاضٍ", "juge"], ["مُحَامٍ", "avocat"], ["نَادٍ", "club"], ["وَادٍ", "vallée"],
        ["هُدًى", "guidée, bonne direction"], ["صَحْرَاءُ", "désert"], ["مَحْكَمَةٌ", "tribunal"], ["وَاسِعٌ", "vaste"]
      ],
      q: [
        ["« Un juge » (nominatif, indéfini) :", ["قَاضٍ", "قَاضِيٌ", "قَاضِيُ"]],
        ["« J'ai vu un avocat » :", ["رَأَيْتُ مُحَامِيًا", "رَأَيْتُ مُحَامٍ", "رَأَيْتُ مُحَامِي"]],
        ["مُسْتَشْفًى est un nom :", ["maqṣûr", "manqûṣ", "mamdûd"]]
      ]
    },
    {
      t: "La nisba et le diminutif", ar: "النَّسَبُ وَالتَّصْغِيرُ",
      g: [
        "La **nisba** forme un adjectif de relation avec **ـِيٌّ / ـِيَّةٌ** : عَرَبٌ → عَرَبِيٌّ، مِصْرُ → مِصْرِيٌّ.",
        "On retire ة et الـ du nom de base : مَكَّةُ → مَكِّيٌّ ; الْمَدِينَةُ → مَدَنِيٌّ.",
        "Le **diminutif (taṣghîr)** suit le schéma **فُعَيْلٌ** : كَلْبٌ → كُلَيْبٌ، جَبَلٌ → جُبَيْلٌ.",
        "Pour 4 lettres : **فُعَيْعِلٌ** : مَسْجِدٌ → مُسَيْجِدٌ ; avec ة : شَجَرَةٌ → شُجَيْرَةٌ."
      ],
      ex: [
        ["أَنَا فَرَنْسِيٌّ وَصَدِيقِي مَغْرِبِيٌّ.", "Je suis français et mon ami est marocain."],
        ["الْقَهْوَةُ الْعَرَبِيَّةُ لَذِيذَةٌ.", "Le café arabe est délicieux."],
        ["هٰذِهِ سُورَةٌ مَكِّيَّةٌ.", "C'est une sourate mecquoise."],
        ["رَأَيْتُ جُبَيْلًا قُرْبَ الْقَرْيَةِ.", "J'ai vu une colline près du village."],
        ["فِي الْبَيْتِ كُتَيِّبٌ صَغِيرٌ.", "Il y a un petit livret dans la maison."]
      ],
      v: [
        ["عَرَبِيٌّ", "arabe"], ["فَرَنْسِيٌّ", "français"], ["مَغْرِبِيٌّ", "marocain"], ["جَزَائِرِيٌّ", "algérien"],
        ["تُونِسِيٌّ", "tunisien"], ["سُورَةٌ", "sourate"], ["قَرْيَةٌ", "village"], ["لَذِيذٌ", "délicieux"]
      ],
      q: [
        ["Nisba de مِصْرُ :", ["مِصْرِيٌّ", "مِصْرَوِيٌّ", "مُصَيْرٌ"]],
        ["Diminutif de كَلْبٌ :", ["كُلَيْبٌ", "كِلَابٌ", "كَالِبٌ"]],
        ["Nisba de الْمَدِينَةُ :", ["مَدَنِيٌّ", "مَدُونِيٌّ", "الْمَدِينَتِيُّ"]]
      ]
    }
  ]
});
