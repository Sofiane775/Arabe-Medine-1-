/* Tome 1 — Les bases.
 * Format d'une leçon :
 *  t  : titre (français)        ar : titre (arabe)
 *  g  : points de grammaire (texte, **gras** autorisé, l'arabe est détecté automatiquement)
 *  ex : exemples [arabe, traduction]
 *  v  : vocabulaire [arabe, traduction]
 *  q  : questions de grammaire [question, [bonne réponse, mauvaise, mauvaise]]  (la 1re option est toujours la bonne, elles sont mélangées à l'affichage)
 */
(window.MEDINE = window.MEDINE || { tomes: [] }).tomes.push({
  id: 1,
  title: "Tome 1",
  subtitle: "Les fondations",
  desc: "Démonstratifs, article, annexion, pronoms, passé, présent, nombres de base.",
  color: "#0e7c5a",
  lessons: [
    {
      t: "Ceci : هٰذَا — Qu'est-ce que c'est ?", ar: "هٰذَا",
      g: [
        "**هٰذَا** = « ceci / voici » pour un objet ou une personne **proche** (masculin).",
        "**مَا هٰذَا؟** = « Qu'est-ce que c'est ? » (objet) ; **مَنْ هٰذَا؟** = « Qui est-ce ? » (personne).",
        "La particule **أَ** placée devant une phrase en fait une question fermée : أَهٰذَا بَيْتٌ؟ → نَعَمْ (oui) / لَا (non).",
        "Le **tanwîn** (ـٌ, « un ») marque le nom **indéfini** : كِتَابٌ = « un livre ».",
        "Il n'y a pas de verbe « être » au présent : هٰذَا كِتَابٌ = « ceci (est) un livre »."
      ],
      ex: [
        ["هٰذَا كِتَابٌ.", "Ceci est un livre."],
        ["مَا هٰذَا؟ هٰذَا قَلَمٌ.", "Qu'est-ce que c'est ? C'est un stylo."],
        ["مَنْ هٰذَا؟ هٰذَا طَالِبٌ.", "Qui est-ce ? C'est un étudiant."],
        ["أَهٰذَا بَيْتٌ؟ نَعَمْ، هٰذَا بَيْتٌ.", "Est-ce une maison ? Oui, c'est une maison."],
        ["أَهٰذَا بَابٌ؟ لَا، هٰذَا مَكْتَبٌ.", "Est-ce une porte ? Non, c'est un bureau."]
      ],
      v: [
        ["كِتَابٌ", "livre"], ["قَلَمٌ", "stylo"], ["بَيْتٌ", "maison"], ["بَابٌ", "porte"],
        ["مَسْجِدٌ", "mosquée"], ["مِفْتَاحٌ", "clé"], ["كُرْسِيٌّ", "chaise"], ["سَرِيرٌ", "lit"],
        ["مَكْتَبٌ", "bureau"], ["طَالِبٌ", "étudiant"], ["مُدَرِّسٌ", "enseignant"], ["طَبِيبٌ", "médecin"]
      ],
      q: [
        ["Comment demande-t-on « Qui est-ce ? »", ["مَنْ هٰذَا؟", "مَا هٰذَا؟", "أَهٰذَا؟"]],
        ["Que marque le tanwîn dans كِتَابٌ ?", ["Le nom indéfini (un livre)", "Le nom défini (le livre)", "Le pluriel (des livres)"]],
        ["Comment répond-on « non » ?", ["لَا", "نَعَمْ", "مَا"]]
      ]
    },
    {
      t: "Cela : ذٰلِكَ", ar: "ذٰلِكَ",
      g: [
        "**ذٰلِكَ** = « cela / voilà » pour un objet ou une personne **éloigné(e)** (masculin).",
        "**مَا ذٰلِكَ؟** = « Qu'est-ce que c'est (là-bas) ? »",
        "On peut combiner les deux : هٰذَا … وَذٰلِكَ … = « ceci est … et cela est … ».",
        "**وَ** (« et ») s'écrit attaché au mot suivant : وَذٰلِكَ."
      ],
      ex: [
        ["ذٰلِكَ نَجْمٌ.", "Cela est une étoile."],
        ["مَا ذٰلِكَ؟ ذٰلِكَ جَمَلٌ.", "Qu'est-ce que c'est (là-bas) ? C'est un chameau."],
        ["هٰذَا حِصَانٌ وَذٰلِكَ حِمَارٌ.", "Ceci est un cheval et cela est un âne."],
        ["أَذٰلِكَ كَلْبٌ؟ لَا، ذٰلِكَ قِطٌّ.", "Est-ce un chien là-bas ? Non, c'est un chat."],
        ["هٰذَا بَيْتٌ وَذٰلِكَ مَسْجِدٌ.", "Ceci est une maison et cela est une mosquée."]
      ],
      v: [
        ["نَجْمٌ", "étoile"], ["قَمَرٌ", "lune"], ["جَمَلٌ", "chameau"], ["حِصَانٌ", "cheval"],
        ["حِمَارٌ", "âne"], ["كَلْبٌ", "chien"], ["قِطٌّ", "chat"], ["دِيكٌ", "coq"],
        ["حَجَرٌ", "pierre"], ["جَبَلٌ", "montagne"]
      ],
      q: [
        ["Quel mot désigne un objet éloigné ?", ["ذٰلِكَ", "هٰذَا", "مَنْ"]],
        ["Traduire : هٰذَا حِصَانٌ وَذٰلِكَ حِمَارٌ", ["Ceci est un cheval et cela est un âne", "Ceci est un âne et cela est un cheval", "Cela est un cheval"]],
        ["Comment s'écrit « et cela » ?", ["وَذٰلِكَ", "وَ ذٰلِكَ هٰذَا", "ذٰلِكَوَ"]]
      ]
    },
    {
      t: "L'article الـ et la phrase nominale", ar: "الْـ",
      g: [
        "**الْـ** rend le nom **défini** et supprime le tanwîn : بَيْتٌ (une maison) → الْبَيْتُ (la maison).",
        "Lettres **lunaires** : le ل se prononce (الْقَمَرُ). Lettres **solaires** : le ل s'assimile et la lettre suivante prend une chadda (الشَّمْسُ).",
        "Les 14 lettres solaires : ت ث د ذ ر ز س ش ص ض ط ظ ل ن.",
        "**Phrase nominale** : sujet défini + attribut indéfini = phrase complète : الْبَيْتُ كَبِيرٌ (La maison est grande)."
      ],
      ex: [
        ["الْبَابُ مَفْتُوحٌ.", "La porte est ouverte."],
        ["الْكِتَابُ جَدِيدٌ.", "Le livre est neuf."],
        ["الْقَمَرُ جَمِيلٌ.", "La lune est belle."],
        ["الْمَسْجِدُ قَرِيبٌ وَالْبَيْتُ بَعِيدٌ.", "La mosquée est proche et la maison est loin."],
        ["الْمُدَرِّسُ جَالِسٌ وَالطَّالِبُ وَاقِفٌ.", "L'enseignant est assis et l'étudiant est debout."]
      ],
      v: [
        ["جَدِيدٌ", "neuf, nouveau"], ["قَدِيمٌ", "ancien, vieux"], ["قَرِيبٌ", "proche"], ["بَعِيدٌ", "loin"],
        ["مَفْتُوحٌ", "ouvert"], ["مُغْلَقٌ", "fermé"], ["جَالِسٌ", "assis"], ["وَاقِفٌ", "debout"],
        ["كَبِيرٌ", "grand"], ["صَغِيرٌ", "petit"], ["الشَّمْسُ", "le soleil"], ["الْقَمَرُ", "la lune"]
      ],
      q: [
        ["Dans الشَّمْسُ, le ل de l'article…", ["s'assimile (lettre solaire)", "se prononce (lettre lunaire)", "est une erreur"]],
        ["« La maison est grande » se dit :", ["الْبَيْتُ كَبِيرٌ", "بَيْتٌ كَبِيرٌ", "الْبَيْتُ الْكَبِيرُ"]],
        ["Laquelle est une lettre lunaire ?", ["ق", "ش", "س"]]
      ]
    },
    {
      t: "Les prépositions et le génitif", ar: "حُرُوفُ الْجَرِّ",
      g: [
        "Prépositions : **فِي** (dans), **عَلَى** (sur), **مِنْ** (de, depuis), **إِلَى** (vers, à).",
        "Le nom après une préposition est au **génitif** (majrûr) : kasra ـِ (défini) ou ـٍ (indéfini) : فِي الْبَيْتِ / فِي بَيْتٍ.",
        "**أَيْنَ؟** = « Où ? » : أَيْنَ مُحَمَّدٌ؟ هُوَ فِي الْفَصْلِ.",
        "**هُوَ** = il ; **هِيَ** = elle.",
        "Devant الـ, مِنْ prend une fatha : مِنَ الْبَيْتِ."
      ],
      ex: [
        ["الْكِتَابُ عَلَى الْمَكْتَبِ.", "Le livre est sur le bureau."],
        ["أَيْنَ الْمُدَرِّسُ؟ هُوَ فِي الْفَصْلِ.", "Où est l'enseignant ? Il est dans la classe."],
        ["أَنَا مِنَ الْيَابَانِ.", "Je viens du Japon."],
        ["الْقِطُّ تَحْتَ السَّرِيرِ.", "Le chat est sous le lit."],
        ["أَيْنَ عَلِيٌّ؟ هُوَ فِي الْمَطْبَخِ.", "Où est Ali ? Il est dans la cuisine."]
      ],
      v: [
        ["فِي", "dans"], ["عَلَى", "sur"], ["مِنْ", "de, depuis"], ["إِلَى", "vers, à"],
        ["أَيْنَ", "où"], ["تَحْتَ", "sous"], ["فَصْلٌ", "classe"], ["مَطْبَخٌ", "cuisine"],
        ["سُوقٌ", "marché"], ["حَمَّامٌ", "salle de bain, toilettes"], ["هُوَ", "il, lui"], ["هِيَ", "elle"]
      ],
      q: [
        ["Après فِي, le nom est au…", ["génitif (kasra)", "nominatif (damma)", "accusatif (fatha)"]],
        ["Choisis la bonne forme : الْكِتَابُ عَلَى …", ["الْمَكْتَبِ", "الْمَكْتَبُ", "الْمَكْتَبَ"]],
        ["« Où ? » se dit :", ["أَيْنَ", "مَنْ", "مَا"]]
      ]
    },
    {
      t: "L'annexion (iḍâfa) et لِمَنْ", ar: "الْإِضَافَةُ",
      g: [
        "L'**annexion (iḍâfa)** relie deux noms : كِتَابُ مُحَمَّدٍ = « le livre de Mohammed ».",
        "Le 1er nom (muḍâf) ne prend **ni الـ ni tanwîn** ; il est défini par le second.",
        "Le 2e nom (muḍâf ilayh) est toujours au **génitif** : بَابُ الْبَيْتِ.",
        "**لِمَنْ هٰذَا؟** = « À qui est ceci ? » → هٰذَا لِحَامِدٍ / هٰذَا لِلْمُدَرِّسِ (لِـ + الـ = لِلْـ)."
      ],
      ex: [
        ["هٰذَا كِتَابُ الطَّالِبِ.", "Ceci est le livre de l'étudiant."],
        ["بَابُ الْبَيْتِ مَفْتُوحٌ.", "La porte de la maison est ouverte."],
        ["لِمَنْ هٰذَا الْقَلَمُ؟ هُوَ لِحَامِدٍ.", "À qui est ce stylo ? Il est à Hamid."],
        ["اسْمُ الْمُدَرِّسِ مُحَمَّدٌ.", "Le nom de l'enseignant est Mohammed."],
        ["هٰذَا ابْنُ الْمُدِيرِ.", "Voici le fils du directeur."]
      ],
      v: [
        ["اسْمٌ", "nom"], ["ابْنٌ", "fils"], ["مُدِيرٌ", "directeur"], ["إِمَامٌ", "imam"],
        ["لِمَنْ", "à qui"], ["عَمٌّ", "oncle paternel"], ["خَالٌ", "oncle maternel"], ["ثَوْبٌ", "vêtement, tunique"],
        ["مِنْدِيلٌ", "mouchoir"], ["دَفْتَرٌ", "cahier"]
      ],
      q: [
        ["Dans كِتَابُ مُحَمَّدٍ, pourquoi كِتَابُ n'a pas de tanwîn ?", ["C'est le 1er terme d'une annexion", "C'est un pluriel", "C'est un verbe"]],
        ["« La porte de la mosquée » :", ["بَابُ الْمَسْجِدِ", "الْبَابُ الْمَسْجِدُ", "بَابٌ مَسْجِدٌ"]],
        ["« À qui est ceci ? »", ["لِمَنْ هٰذَا؟", "مَنْ هٰذَا؟", "مَا هٰذَا؟"]]
      ]
    },
    {
      t: "Le féminin : هٰذِهِ", ar: "هٰذِهِ",
      g: [
        "**هٰذِهِ** = « ceci / voici » pour un nom **féminin** proche.",
        "La plupart des noms féminins finissent par **ة (tâ' marbûṭa)** : سَيَّارَةٌ، نَافِذَةٌ.",
        "Certains noms sont féminins sans ة : أُمٌّ، بِنْتٌ، أُخْتٌ، شَمْسٌ، أَرْضٌ، عَيْنٌ، يَدٌ، رِجْلٌ.",
        "L'adjectif attribut s'accorde : الْبَابُ مَفْتُوحٌ / النَّافِذَةُ مَفْتُوحَةٌ."
      ],
      ex: [
        ["هٰذِهِ سَيَّارَةٌ.", "Ceci est une voiture."],
        ["هٰذِهِ بِنْتٌ وَهٰذَا وَلَدٌ.", "Voici une fille et voici un garçon."],
        ["النَّافِذَةُ مُغْلَقَةٌ.", "La fenêtre est fermée."],
        ["هٰذِهِ أُمُّ حَامِدٍ.", "Voici la mère de Hamid."],
        ["الْمُدَرِّسَةُ فِي الْفَصْلِ.", "L'enseignante est dans la classe."]
      ],
      v: [
        ["سَيَّارَةٌ", "voiture"], ["نَافِذَةٌ", "fenêtre"], ["مِلْعَقَةٌ", "cuillère"], ["طَاوِلَةٌ", "table"],
        ["أُمٌّ", "mère"], ["بِنْتٌ", "fille"], ["أُخْتٌ", "sœur"], ["يَدٌ", "main"],
        ["أَرْضٌ", "terre, sol"], ["وَلَدٌ", "garçon, enfant"], ["مُدَرِّسَةٌ", "enseignante"], ["مُمَرِّضَةٌ", "infirmière"]
      ],
      q: [
        ["Quel démonstratif pour سَيَّارَةٌ ?", ["هٰذِهِ", "هٰذَا", "ذٰلِكَ"]],
        ["Lequel est féminin sans ة ?", ["أُمٌّ", "بَابٌ", "قَلَمٌ"]],
        ["« La fenêtre est ouverte » :", ["النَّافِذَةُ مَفْتُوحَةٌ", "النَّافِذَةُ مَفْتُوحٌ", "هٰذَا النَّافِذَةُ"]]
      ]
    },
    {
      t: "تِلْكَ et les pronoms personnels", ar: "تِلْكَ",
      g: [
        "**تِلْكَ** = « cela » pour un nom **féminin éloigné**.",
        "Pronoms : **أَنَا** (je), **أَنْتَ** (tu, masc.), **أَنْتِ** (tu, fém.), **هُوَ** (il), **هِيَ** (elle).",
        "Une chose féminine se reprend par هِيَ : أَيْنَ السَّاعَةُ؟ هِيَ عَلَى الْمَكْتَبِ.",
        "Pas de verbe « être » au présent : أَنَا طَالِبٌ = « je suis étudiant »."
      ],
      ex: [
        ["تِلْكَ شَجَرَةٌ.", "Cela est un arbre."],
        ["مَنْ أَنْتِ؟ أَنَا مَرْيَمُ.", "Qui es-tu ? Je suis Maryam."],
        ["أَيْنَ السَّاعَةُ؟ هِيَ عَلَى الْمَكْتَبِ.", "Où est la montre ? Elle est sur le bureau."],
        ["أَنْتَ مُهَنْدِسٌ وَأَنَا طَبِيبٌ.", "Tu es ingénieur et je suis médecin."],
        ["تِلْكَ الْبِنْتُ أُخْتُ حَامِدٍ.", "Cette fille-là est la sœur de Hamid."]
      ],
      v: [
        ["تِلْكَ", "cela (fém.)"], ["أَنَا", "je, moi"], ["أَنْتَ", "tu (masc.)"], ["أَنْتِ", "tu (fém.)"],
        ["شَجَرَةٌ", "arbre"], ["سَاعَةٌ", "montre, heure"], ["بَقَرَةٌ", "vache"], ["دَجَاجَةٌ", "poule"],
        ["مُهَنْدِسٌ", "ingénieur"], ["أَمَامَ", "devant"]
      ],
      q: [
        ["« Tu » pour une femme :", ["أَنْتِ", "أَنْتَ", "أَنَا"]],
        ["Démonstratif pour un arbre (شَجَرَةٌ) éloigné :", ["تِلْكَ", "ذٰلِكَ", "هٰذِهِ"]],
        ["« Je suis étudiant » :", ["أَنَا طَالِبٌ", "أَنْتَ طَالِبٌ", "هُوَ طَالِبٌ"]]
      ]
    },
    {
      t: "L'adjectif épithète (an-na't)", ar: "النَّعْتُ",
      g: [
        "L'adjectif **suit** le nom et s'accorde en **genre, définition et cas** : بَيْتٌ كَبِيرٌ (une grande maison) / الْبَيْتُ الْكَبِيرُ (la grande maison).",
        "Attention : الْبَيْتُ كَبِيرٌ (phrase : « la maison est grande ») ≠ الْبَيْتُ الْكَبِيرُ (« la grande maison »).",
        "Au génitif, l'adjectif suit aussi : فِي الْبَيْتِ الْكَبِيرِ.",
        "Féminin : سَيَّارَةٌ جَدِيدَةٌ / السَّيَّارَةُ الْجَدِيدَةُ."
      ],
      ex: [
        ["هٰذَا قَمِيصٌ نَظِيفٌ.", "Ceci est une chemise propre."],
        ["الْكِتَابُ الْجَدِيدُ عَلَى الْمَكْتَبِ الْكَبِيرِ.", "Le nouveau livre est sur le grand bureau."],
        ["هٰذِهِ مَدِينَةٌ جَمِيلَةٌ.", "Ceci est une belle ville."],
        ["الطَّالِبُ الْجَدِيدُ مِنْ فَرَنْسَا.", "Le nouvel étudiant vient de France."],
        ["الْمَاءُ الْبَارِدُ فِي الْكُوبِ.", "L'eau froide est dans le verre."]
      ],
      v: [
        ["طَوِيلٌ", "long, grand (taille)"], ["قَصِيرٌ", "court, petit (taille)"], ["جَمِيلٌ", "beau"], ["نَظِيفٌ", "propre"],
        ["وَسِخٌ", "sale"], ["حَارٌّ", "chaud"], ["بَارِدٌ", "froid"], ["ثَقِيلٌ", "lourd"],
        ["خَفِيفٌ", "léger"], ["قَمِيصٌ", "chemise"], ["مَاءٌ", "eau"], ["كُوبٌ", "verre, gobelet"], ["مَدِينَةٌ", "ville"]
      ],
      q: [
        ["« La grande maison » :", ["الْبَيْتُ الْكَبِيرُ", "الْبَيْتُ كَبِيرٌ", "بَيْتُ الْكَبِيرِ"]],
        ["« Une belle voiture » :", ["سَيَّارَةٌ جَمِيلَةٌ", "سَيَّارَةٌ جَمِيلٌ", "السَّيَّارَةُ جَمِيلَةٌ"]],
        ["Complète : فِي الْبَيْتِ …", ["الْكَبِيرِ", "الْكَبِيرُ", "كَبِيرٌ"]]
      ]
    },
    {
      t: "Les pronoms suffixes (possessifs)", ar: "الضَّمَائِرُ الْمُتَّصِلَةُ",
      g: [
        "Suffixes possessifs : **ـِي** (mon), **ـكَ** (ton, m.), **ـكِ** (ton, f.), **ـهُ** (son, à lui), **ـهَا** (son, à elle).",
        "Le nom suffixé est défini, sans الـ ni tanwîn : كِتَابُهُ = son livre.",
        "ـهُ devient ـهِ après une kasra ou un ي : فِي بَيْتِهِ.",
        "Le ة devient ت devant un suffixe : سَيَّارَةٌ → سَيَّارَتُهَا."
      ],
      ex: [
        ["هٰذَا كِتَابِي.", "C'est mon livre."],
        ["مَا اسْمُكَ؟ اسْمِي خَالِدٌ.", "Comment t'appelles-tu ? Je m'appelle Khalid."],
        ["مَا اسْمُكِ؟ اسْمِي آمِنَةُ.", "Comment t'appelles-tu (f.) ? Je m'appelle Amina."],
        ["أَيْنَ أُمُّكَ؟ هِيَ فِي الْمَطْبَخِ.", "Où est ta mère ? Elle est dans la cuisine."],
        ["سَيَّارَتُهَا جَدِيدَةٌ.", "Sa voiture (à elle) est neuve."]
      ],
      v: [
        ["أَبٌ", "père"], ["أَخٌ", "frère"], ["جَدٌّ", "grand-père"], ["جَدَّةٌ", "grand-mère"],
        ["زَوْجٌ", "mari"], ["زَوْجَةٌ", "épouse"], ["صَدِيقٌ", "ami"], ["حَقِيبَةٌ", "sac"],
        ["وَجْهٌ", "visage"], ["رَأْسٌ", "tête"]
      ],
      q: [
        ["« Son livre (à elle) » :", ["كِتَابُهَا", "كِتَابُهُ", "كِتَابُكِ"]],
        ["« Comment t'appelles-tu ? » (à un homme)", ["مَا اسْمُكَ؟", "مَا اسْمُكِ؟", "مَا اسْمُهُ؟"]],
        ["سَيَّارَةٌ + ـِي donne :", ["سَيَّارَتِي", "سَيَّارَةِي", "سَيَّارِي"]]
      ]
    },
    {
      t: "Le pluriel : هٰؤُلَاءِ et أُولٰئِكَ", ar: "الْجَمْعُ",
      g: [
        "**هٰؤُلَاءِ** = ceux-ci, **أُولٰئِكَ** = ceux-là (pluriel de personnes).",
        "Pluriel **externe masculin** : مُسْلِمٌ → مُسْلِمُونَ (génitif/accusatif : مُسْلِمِينَ).",
        "Pluriel **interne (brisé)** : le schéma du mot change : كِتَابٌ → كُتُبٌ، طَالِبٌ → طُلَّابٌ، وَلَدٌ → أَوْلَادٌ.",
        "**هُمْ** = ils. Un pluriel de **choses** se traite comme un **féminin singulier** : هٰذِهِ كُتُبٌ، الْكُتُبُ جَدِيدَةٌ."
      ],
      ex: [
        ["هٰؤُلَاءِ طُلَّابٌ.", "Ceux-ci sont des étudiants."],
        ["أُولٰئِكَ مُدَرِّسُونَ.", "Ceux-là sont des enseignants."],
        ["هُمْ مُسْلِمُونَ.", "Ils sont musulmans."],
        ["هٰذِهِ كُتُبٌ جَدِيدَةٌ.", "Ce sont des livres neufs."],
        ["أَيْنَ الْأَوْلَادُ؟ هُمْ فِي الْمَدْرَسَةِ.", "Où sont les enfants ? Ils sont à l'école."]
      ],
      v: [
        ["كُتُبٌ", "livres"], ["أَقْلَامٌ", "stylos"], ["بُيُوتٌ", "maisons"], ["طُلَّابٌ", "étudiants"],
        ["أَوْلَادٌ", "garçons, enfants"], ["رِجَالٌ", "hommes"], ["مُسْلِمُونَ", "musulmans"], ["مُدَرِّسُونَ", "enseignants"],
        ["مَدْرَسَةٌ", "école"], ["هُمْ", "ils, eux"]
      ],
      q: [
        ["Pluriel de كِتَابٌ :", ["كُتُبٌ", "كِتَابُونَ", "كِتَابَاتٌ"]],
        ["Pour dire « ce sont des livres » :", ["هٰذِهِ كُتُبٌ", "هٰؤُلَاءِ كُتُبٌ", "هٰذَا كُتُبٌ"]],
        ["Pluriel de مُسْلِمٌ :", ["مُسْلِمُونَ", "مَسَالِمُ", "مُسْلِمَةٌ"]]
      ]
    },
    {
      t: "Nous, vous et les suffixes pluriels", ar: "نَحْنُ وَأَنْتُمْ",
      g: [
        "**نَحْنُ** = nous ; **أَنْتُمْ** = vous (masc. pluriel).",
        "Suffixes pluriels : **ـنَا** (notre), **ـكُمْ** (votre), **ـهُمْ** (leur) : كِتَابُنَا، بَيْتُكُمْ، مَدْرَسَتُهُمْ.",
        "ـهُمْ devient ـهِمْ après une kasra ou un ي : فِي بُيُوتِهِمْ.",
        "Certains adjectifs ont un pluriel brisé pour les personnes : كَبِيرٌ → كِبَارٌ، صَغِيرٌ → صِغَارٌ."
      ],
      ex: [
        ["نَحْنُ طُلَّابٌ وَأَنْتُمْ مُدَرِّسُونَ.", "Nous sommes étudiants et vous êtes enseignants."],
        ["مِنْ أَيْنَ أَنْتُمْ؟ نَحْنُ مِنَ الْهِنْدِ.", "D'où venez-vous ? Nous venons d'Inde."],
        ["هٰذَا بَيْتُنَا.", "Voici notre maison."],
        ["أَيْنَ كُتُبُكُمْ؟", "Où sont vos livres ?"],
        ["الطُّلَّابُ فِي فُصُولِهِمْ.", "Les étudiants sont dans leurs classes."]
      ],
      v: [
        ["نَحْنُ", "nous"], ["أَنْتُمْ", "vous (masc. pl.)"], ["فُصُولٌ", "classes"], ["إِخْوَةٌ", "frères"],
        ["أَصْدِقَاءُ", "amis"], ["بِلَادٌ", "pays"], ["أَطِبَّاءُ", "médecins"], ["كِبَارٌ", "grands (personnes)"],
        ["صِغَارٌ", "petits (personnes)"], ["الْهِنْدُ", "l'Inde"]
      ],
      q: [
        ["« Notre maison » :", ["بَيْتُنَا", "بَيْتُكُمْ", "بَيْتُهُمْ"]],
        ["« Vous » (masc. pl.) :", ["أَنْتُمْ", "نَحْنُ", "هُمْ"]],
        ["« Dans leurs maisons » :", ["فِي بُيُوتِهِمْ", "فِي بُيُوتُهُمْ", "فِي بُيُوتِهُمْ"]]
      ]
    },
    {
      t: "Le passé (1) : il, je, tu", ar: "الْفِعْلُ الْمَاضِي",
      g: [
        "Le **passé (al-mâḍî)** : la forme de base est « il » : ذَهَبَ = il est allé.",
        "أَنَا → **ـْتُ** : ذَهَبْتُ (je suis allé) ; أَنْتَ → **ـْتَ** : ذَهَبْتَ (tu es allé).",
        "La phrase verbale commence souvent par le verbe : خَرَجَ الْمُدَرِّسُ (l'enseignant est sorti).",
        "**مَتَى؟** = quand ? ; **مَاذَا؟** = quoi ? (devant un verbe)."
      ],
      ex: [
        ["ذَهَبْتُ إِلَى الْمَسْجِدِ.", "Je suis allé à la mosquée."],
        ["أَيْنَ ذَهَبْتَ؟", "Où es-tu allé ?"],
        ["خَرَجَ الْمُدَرِّسُ مِنَ الْفَصْلِ.", "L'enseignant est sorti de la classe."],
        ["مَاذَا أَكَلْتَ؟ أَكَلْتُ خُبْزًا.", "Qu'as-tu mangé ? J'ai mangé du pain."],
        ["مَتَى رَجَعْتَ مِنَ السُّوقِ؟", "Quand es-tu revenu du marché ?"]
      ],
      v: [
        ["ذَهَبَ", "aller (il est allé)"], ["خَرَجَ", "sortir"], ["دَخَلَ", "entrer"], ["رَجَعَ", "revenir"],
        ["جَلَسَ", "s'asseoir"], ["أَكَلَ", "manger"], ["شَرِبَ", "boire"], ["كَتَبَ", "écrire"],
        ["قَرَأَ", "lire"], ["فَتَحَ", "ouvrir"], ["مَتَى", "quand"], ["مَاذَا", "que, quoi"]
      ],
      q: [
        ["« Je suis sorti » :", ["خَرَجْتُ", "خَرَجْتَ", "خَرَجَ"]],
        ["« Tu (m.) as écrit » :", ["كَتَبْتَ", "كَتَبْتُ", "كَتَبَتْ"]],
        ["La forme de base d'un verbe (dans le dictionnaire) est :", ["le passé à la personne « il »", "le présent « je »", "l'infinitif"]]
      ]
    },
    {
      t: "Le passé (2) : elle, tu (fém.)", ar: "الْمَاضِي لِلْمُؤَنَّثِ",
      g: [
        "هِيَ → **ـَتْ** : ذَهَبَتْ (elle est allée).",
        "أَنْتِ → **ـْتِ** : ذَهَبْتِ (tu es allée).",
        "Si le sujet féminin suit le verbe, le verbe garde ـَتْ : خَرَجَتْ فَاطِمَةُ.",
        "Devant الـ, le sukûn de ـتْ devient kasra : ذَهَبَتِ الْبِنْتُ.",
        "**هَلْ** pose une question fermée comme أَ : هَلْ ذَهَبْتِ؟ — **يَا** sert à interpeller : يَا مَرْيَمُ."
      ],
      ex: [
        ["ذَهَبَتْ آمِنَةُ إِلَى الْمَدْرَسَةِ.", "Amina est allée à l'école."],
        ["أَيْنَ ذَهَبْتِ يَا مَرْيَمُ؟", "Où es-tu allée, Maryam ?"],
        ["خَرَجَتِ الْمُدَرِّسَةُ مِنَ الْفَصْلِ.", "L'enseignante est sortie de la classe."],
        ["هَلْ شَرِبْتِ الْحَلِيبَ؟ نَعَمْ، شَرِبْتُهُ.", "As-tu bu le lait ? Oui, je l'ai bu."],
        ["رَجَعَتْ أُمِّي مِنَ السُّوقِ.", "Ma mère est revenue du marché."]
      ],
      v: [
        ["هَلْ", "est-ce que"], ["يَا", "ô (pour appeler)"], ["حَلِيبٌ", "lait"], ["غَسَلَ", "laver"],
        ["سَأَلَ", "demander"], ["ضَحِكَ", "rire"], ["نَزَلَ", "descendre"], ["سَمِعَ", "entendre"],
        ["لَبِسَ", "s'habiller, porter"], ["عَرَفَ", "connaître, savoir"]
      ],
      q: [
        ["« Elle est sortie » :", ["خَرَجَتْ", "خَرَجْتِ", "خَرَجْتُ"]],
        ["« Tu (f.) as lu » :", ["قَرَأْتِ", "قَرَأَتْ", "قَرَأْتَ"]],
        ["Complète : … الْبِنْتُ إِلَى الْبَيْتِ", ["رَجَعَتِ", "رَجَعَ", "رَجَعْتُ"]]
      ]
    },
    {
      t: "Le passé (3) : ils, vous, nous", ar: "الْمَاضِي لِلْجَمْعِ",
      g: [
        "هُمْ → **ـُوا** : ذَهَبُوا (ils sont allés) — le ا final ne se prononce pas.",
        "أَنْتُمْ → **ـْتُمْ** : ذَهَبْتُمْ ; نَحْنُ → **ـْنَا** : ذَهَبْنَا.",
        "Quand le sujet pluriel **suit** le verbe, le verbe reste **au singulier** : ذَهَبَ الطُّلَّابُ.",
        "Devant الـ, ـتُمْ devient ـتُمُ : هَلْ فَهِمْتُمُ الدَّرْسَ؟"
      ],
      ex: [
        ["ذَهَبُوا إِلَى الْجَامِعَةِ.", "Ils sont allés à l'université."],
        ["مَتَى رَجَعْتُمْ؟ رَجَعْنَا أَمْسِ.", "Quand êtes-vous revenus ? Nous sommes revenus hier."],
        ["خَرَجَ الطُّلَّابُ مِنَ الْفَصْلِ.", "Les étudiants sont sortis de la classe."],
        ["جَلَسْنَا فِي الْمَسْجِدِ.", "Nous nous sommes assis dans la mosquée."],
        ["هَلْ فَهِمْتُمُ الدَّرْسَ؟", "Avez-vous compris la leçon ?"]
      ],
      v: [
        ["فَهِمَ", "comprendre"], ["حَضَرَ", "être présent, assister"], ["أَمْسِ", "hier"], ["الْيَوْمَ", "aujourd'hui"],
        ["دَرْسٌ", "leçon, cours"], ["صَلَاةٌ", "prière"], ["سَافَرَ", "voyager"], ["وَصَلَ", "arriver"],
        ["نَجَحَ", "réussir"], ["جَامِعَةٌ", "université"]
      ],
      q: [
        ["« Nous sommes allés » :", ["ذَهَبْنَا", "ذَهَبُوا", "ذَهَبْتُمْ"]],
        ["« Les étudiants sont sortis » :", ["خَرَجَ الطُّلَّابُ", "خَرَجُوا الطُّلَّابُ", "خَرَجْنَا الطُّلَّابُ"]],
        ["Terminaison de « vous êtes allés » :", ["ـْتُمْ", "ـُوا", "ـْنَا"]]
      ]
    },
    {
      t: "Le féminin pluriel : هُنَّ et أَنْتُنَّ", ar: "جَمْعُ الْمُؤَنَّثِ",
      g: [
        "**هُنَّ** = elles ; **أَنْتُنَّ** = vous (fém. pluriel).",
        "Passé : هُنَّ → **ـْنَ** : ذَهَبْنَ ; أَنْتُنَّ → **ـْتُنَّ** : ذَهَبْتُنَّ.",
        "Pluriel externe féminin : **ـَاتٌ** : مُسْلِمَةٌ → مُسْلِمَاتٌ ; هٰؤُلَاءِ sert aussi au féminin.",
        "Suffixes : ـهُنَّ (leur, f.), ـكُنَّ (votre, f.) : بُيُوتُهُنَّ."
      ],
      ex: [
        ["الطَّالِبَاتُ ذَهَبْنَ إِلَى الْمَكْتَبَةِ.", "Les étudiantes sont allées à la bibliothèque."],
        ["أَيْنَ ذَهَبْتُنَّ؟", "Où êtes-vous allées ?"],
        ["هٰؤُلَاءِ مُدَرِّسَاتٌ.", "Celles-ci sont des enseignantes."],
        ["هُنَّ فِي بُيُوتِهِنَّ.", "Elles sont chez elles."],
        ["خَرَجَتِ الْبَنَاتُ مِنَ الْمَدْرَسَةِ.", "Les filles sont sorties de l'école."]
      ],
      v: [
        ["هُنَّ", "elles"], ["أَنْتُنَّ", "vous (fém. pl.)"], ["بَنَاتٌ", "filles"], ["أَخَوَاتٌ", "sœurs"],
        ["طَالِبَاتٌ", "étudiantes"], ["مُسْلِمَاتٌ", "musulmanes"], ["مَكْتَبَةٌ", "bibliothèque, librairie"], ["نِسَاءٌ", "femmes"]
      ],
      q: [
        ["« Elles sont allées » :", ["ذَهَبْنَ", "ذَهَبُوا", "ذَهَبَتْ"]],
        ["Pluriel de طَالِبَةٌ :", ["طَالِبَاتٌ", "طُلَّابٌ", "طَالِبُونَ"]],
        ["« Vous » (fém. pl.) :", ["أَنْتُنَّ", "أَنْتُمْ", "هُنَّ"]]
      ]
    },
    {
      t: "Le complément d'objet (accusatif)", ar: "الْمَفْعُولُ بِهِ",
      g: [
        "Le **complément d'objet** est à l'**accusatif** : ـَ (défini) ou ـًا (indéfini) : قَرَأْتُ الْكِتَابَ / قَرَأْتُ كِتَابًا.",
        "Avec ة, pas d'alif ajouté : شَرِبْتُ قَهْوَةً.",
        "Les 3 cas : **nominatif** ـُ (marfû'), **accusatif** ـَ (manṣûb), **génitif** ـِ (majrûr).",
        "Pluriel externe masculin : ـُونَ (nominatif) → ـِينَ (accusatif et génitif) : رَأَيْتُ الْمُسْلِمِينَ."
      ],
      ex: [
        ["كَتَبَ الطَّالِبُ الدَّرْسَ.", "L'étudiant a écrit la leçon."],
        ["أَكَلْتُ تُفَّاحَةً.", "J'ai mangé une pomme."],
        ["فَتَحَ الْوَلَدُ الْبَابَ.", "Le garçon a ouvert la porte."],
        ["رَأَيْتُ الْمُدَرِّسِينَ فِي الْمَسْجِدِ.", "J'ai vu les enseignants à la mosquée."],
        ["هَلْ شَرِبْتَ مَاءً؟", "As-tu bu de l'eau ?"]
      ],
      v: [
        ["رَأَى", "voir"], ["أَخَذَ", "prendre"], ["تُفَّاحَةٌ", "pomme"], ["قَهْوَةٌ", "café"],
        ["شَايٌ", "thé"], ["خُبْزٌ", "pain"], ["لَحْمٌ", "viande"], ["رِسَالَةٌ", "lettre"],
        ["طَعَامٌ", "nourriture"], ["سَمَكٌ", "poisson"]
      ],
      q: [
        ["« J'ai lu un livre » :", ["قَرَأْتُ كِتَابًا", "قَرَأْتُ كِتَابٌ", "قَرَأْتُ كِتَابٍ"]],
        ["Cas du complément d'objet direct :", ["accusatif (manṣûb)", "nominatif (marfû')", "génitif (majrûr)"]],
        ["Complète : رَأَيْتُ …", ["الْمُسْلِمِينَ", "الْمُسْلِمُونَ", "الْمُسْلِمُ"]]
      ]
    },
    {
      t: "Les diptotes (mamnû' min aṣ-ṣarf)", ar: "الْمَمْنُوعُ مِنَ الصَّرْفِ",
      g: [
        "Les **diptotes** ne prennent jamais de tanwîn, et leur génitif se fait en **ـَ** (quand ils n'ont ni الـ ni annexion).",
        "Concernés : noms propres féminins (فَاطِمَةُ، مَرْيَمُ), noms propres étrangers (إِبْرَاهِيمُ), schéma أَفْعَلُ (أَحْمَدُ).",
        "Aussi : pluriels de schéma مَفَاعِلُ / مَفَاعِيلُ (مَسَاجِدُ، مَفَاتِيحُ), finales ـَاءُ (أَصْدِقَاءُ) et noms propres en ـَانُ (عُثْمَانُ).",
        "Avec الـ ou en annexion, ils reprennent la kasra : فِي الْمَسَاجِدِ."
      ],
      ex: [
        ["هٰذَا كِتَابُ فَاطِمَةَ.", "C'est le livre de Fatima."],
        ["ذَهَبْتُ مَعَ أَحْمَدَ إِلَى السُّوقِ.", "Je suis allé au marché avec Ahmad."],
        ["فِي الْمَدِينَةِ مَسَاجِدُ كَثِيرَةٌ.", "Il y a beaucoup de mosquées en ville."],
        ["صَلَّيْتُ فِي مَسَاجِدَ كَبِيرَةٍ.", "J'ai prié dans de grandes mosquées."],
        ["هٰؤُلَاءِ أَصْدِقَاءُ إِبْرَاهِيمَ.", "Ce sont les amis d'Ibrahim."]
      ],
      v: [
        ["كَثِيرٌ", "nombreux, beaucoup"], ["قَلِيلٌ", "peu, rare"], ["مَسَاجِدُ", "mosquées"], ["مَكَاتِبُ", "bureaux"],
        ["شَوَارِعُ", "rues"], ["فَنَادِقُ", "hôtels"], ["مَفَاتِيحُ", "clés"], ["عُلَمَاءُ", "savants"],
        ["مَعَ", "avec"], ["صَلَّى", "prier"]
      ],
      q: [
        ["Génitif de أَحْمَدُ (nom propre) :", ["أَحْمَدَ", "أَحْمَدٍ", "أَحْمَدِ"]],
        ["Lequel est diptote ?", ["مَسَاجِدُ", "كُتُبٌ", "طُلَّابٌ"]],
        ["« Dans les mosquées » :", ["فِي الْمَسَاجِدِ", "فِي الْمَسَاجِدَ", "فِي مَسَاجِدٍ"]]
      ]
    },
    {
      t: "Avoir : عِنْدَ، لِـ، مَعَ", ar: "عِنْدِي",
      g: [
        "**عِنْدَ** + nom ou suffixe = « avoir » (litt. « chez ») : عِنْدِي سَيَّارَةٌ = j'ai une voiture.",
        "**لِـ** exprime aussi la possession : لِي أَخٌ = j'ai un frère ; لَهُ، لَهَا، لَكَ، لَنَا.",
        "**مَعَ** = avec (sur soi) : مَعِي قَلَمٌ = j'ai un stylo sur moi.",
        "La chose possédée est un nom indéfini au **nominatif**, placé après : عِنْدِي سُؤَالٌ."
      ],
      ex: [
        ["عِنْدِي سُؤَالٌ.", "J'ai une question."],
        ["هَلْ عِنْدَكَ قَلَمٌ؟ نَعَمْ، عِنْدِي قَلَمٌ.", "As-tu un stylo ? Oui, j'ai un stylo."],
        ["لِلْمُدِيرِ ابْنٌ وَبِنْتٌ.", "Le directeur a un fils et une fille."],
        ["هَلْ مَعَكَ نُقُودٌ؟", "As-tu de l'argent sur toi ?"],
        ["لَنَا بَيْتٌ فِي الْمَدِينَةِ.", "Nous avons une maison en ville."]
      ],
      v: [
        ["عِنْدَ", "chez, avoir"], ["سُؤَالٌ", "question"], ["نُقُودٌ", "argent"], ["رِيَالٌ", "riyal"],
        ["هَاتِفٌ", "téléphone"], ["عَمَلٌ", "travail"], ["وَقْتٌ", "temps"], ["مُشْكِلَةٌ", "problème"]
      ],
      q: [
        ["« J'ai une voiture » :", ["عِنْدِي سَيَّارَةٌ", "أَنَا سَيَّارَةٌ", "سَيَّارَتِي عِنْدَ"]],
        ["« Nous avons » (avec لِـ) :", ["لَنَا", "لَهُمْ", "لَكُمْ"]],
        ["« As-tu un stylo sur toi ? »", ["هَلْ مَعَكَ قَلَمٌ؟", "هَلْ أَنْتَ قَلَمٌ؟", "هَلْ قَلَمُكَ؟"]]
      ]
    },
    {
      t: "Les nombres de 1 à 10 et كَمْ", ar: "الْأَعْدَادُ",
      g: [
        "Nombres : وَاحِدٌ، اثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ.",
        "1 et 2 se placent **après** le nom comme des adjectifs : كِتَابٌ وَاحِدٌ.",
        "De 3 à 10, le nombre prend le **genre inverse** du nom singulier, et le nom est au **pluriel génitif** : ثَلَاثَةُ كُتُبٍ / ثَلَاثُ سَيَّارَاتٍ.",
        "**كَمْ؟** (combien) est suivi d'un nom **singulier à l'accusatif** : كَمْ كِتَابًا عِنْدَكَ؟"
      ],
      ex: [
        ["عِنْدِي ثَلَاثَةُ إِخْوَةٍ.", "J'ai trois frères."],
        ["كَمْ طَالِبًا فِي الْفَصْلِ؟", "Combien d'étudiants y a-t-il dans la classe ?"],
        ["فِي الْبَيْتِ خَمْسُ غُرَفٍ.", "Il y a cinq pièces dans la maison."],
        ["قَرَأْتُ أَرْبَعَةَ كُتُبٍ.", "J'ai lu quatre livres."],
        ["عِنْدَهَا بِنْتٌ وَاحِدَةٌ.", "Elle a une seule fille."]
      ],
      v: [
        ["وَاحِدٌ", "un"], ["اثْنَانِ", "deux"], ["ثَلَاثَةٌ", "trois"], ["أَرْبَعَةٌ", "quatre"],
        ["خَمْسَةٌ", "cinq"], ["سِتَّةٌ", "six"], ["سَبْعَةٌ", "sept"], ["ثَمَانِيَةٌ", "huit"],
        ["تِسْعَةٌ", "neuf"], ["عَشَرَةٌ", "dix"], ["كَمْ", "combien"], ["غُرْفَةٌ", "chambre, pièce"]
      ],
      q: [
        ["« Trois livres » :", ["ثَلَاثَةُ كُتُبٍ", "ثَلَاثُ كُتُبٍ", "ثَلَاثَةُ كِتَابٍ"]],
        ["Après كَمْ, le nom est :", ["singulier à l'accusatif", "pluriel au génitif", "au duel"]],
        ["« Cinq chambres » (غُرْفَةٌ est féminin) :", ["خَمْسُ غُرَفٍ", "خَمْسَةُ غُرَفٍ", "خَمْسَةٌ غُرْفَةٌ"]]
      ]
    },
    {
      t: "Le présent (1) : préfixes et voyelles", ar: "الْفِعْلُ الْمُضَارِعُ",
      g: [
        "Le **présent (al-muḍâri')** se forme avec des préfixes : **يَـ** (il), **تَـ** (elle / tu), **أَ** (je), **نَـ** (nous).",
        "يَذْهَبُ (il va), تَذْهَبُ (elle va / tu vas), أَذْهَبُ (je vais), نَذْهَبُ (nous allons).",
        "La voyelle du milieu varie selon le verbe et s'apprend : كَتَبَ → يَكْتُبُ، جَلَسَ → يَجْلِسُ، فَتَحَ → يَفْتَحُ.",
        "Négation au présent : **لَا** : لَا أَعْرِفُ (je ne sais pas)."
      ],
      ex: [
        ["أَذْهَبُ إِلَى الْجَامِعَةِ كُلَّ يَوْمٍ.", "Je vais à l'université chaque jour."],
        ["مَاذَا تَقْرَأُ؟ أَقْرَأُ الْقُرْآنَ.", "Que lis-tu ? Je lis le Coran."],
        ["يَكْتُبُ الْمُدَرِّسُ عَلَى السَّبُّورَةِ.", "L'enseignant écrit au tableau."],
        ["نَحْنُ نَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.", "Nous étudions la langue arabe."],
        ["لَا أَفْهَمُ هٰذَا السُّؤَالَ.", "Je ne comprends pas cette question."]
      ],
      v: [
        ["يَذْهَبُ", "il va"], ["يَكْتُبُ", "il écrit"], ["يَجْلِسُ", "il s'assoit"], ["يَفْتَحُ", "il ouvre"],
        ["يَدْرُسُ", "il étudie"], ["يَعْرِفُ", "il sait, connaît"], ["يَعْمَلُ", "il travaille"], ["يَشْرَبُ", "il boit"],
        ["كُلَّ يَوْمٍ", "chaque jour"], ["سَبُّورَةٌ", "tableau"], ["اللُّغَةُ الْعَرَبِيَّةُ", "la langue arabe"]
      ],
      q: [
        ["« Je comprends » :", ["أَفْهَمُ", "يَفْهَمُ", "نَفْهَمُ"]],
        ["Préfixe de « nous » au présent :", ["نَـ", "أَ", "يَـ"]],
        ["Présent de كَتَبَ (il) :", ["يَكْتُبُ", "يَكْتِبُ", "يَكَتَبُ"]]
      ]
    },
    {
      t: "Le présent (2) : toutes les personnes et le futur", ar: "تَصْرِيفُ الْمُضَارِعِ",
      g: [
        "هُمْ : **يَذْهَبُونَ** ; أَنْتُمْ : **تَذْهَبُونَ** ; أَنْتِ : **تَذْهَبِينَ**.",
        "هُنَّ : **يَذْهَبْنَ** ; أَنْتُنَّ : **تَذْهَبْنَ**.",
        "هِيَ et أَنْتَ partagent la même forme : تَذْهَبُ.",
        "**سَـ / سَوْفَ** devant le présent = futur : سَأَذْهَبُ (j'irai)."
      ],
      ex: [
        ["أَيْنَ تَسْكُنِينَ يَا فَاطِمَةُ؟", "Où habites-tu, Fatima ?"],
        ["الطُّلَّابُ يَدْرُسُونَ فِي الْمَكْتَبَةِ.", "Les étudiants étudient à la bibliothèque."],
        ["الْبَنَاتُ يَلْعَبْنَ فِي الْحَدِيقَةِ.", "Les filles jouent dans le jardin."],
        ["هَلْ تَعْرِفُونَ الطَّرِيقَ؟", "Connaissez-vous le chemin ?"],
        ["سَنُسَافِرُ غَدًا إِنْ شَاءَ اللّٰهُ.", "Nous voyagerons demain, si Allah le veut."]
      ],
      v: [
        ["يَسْكُنُ", "habiter"], ["يَلْعَبُ", "jouer"], ["حَدِيقَةٌ", "jardin"], ["طَرِيقٌ", "chemin, route"],
        ["غَدًا", "demain"], ["سَوْفَ", "(marque du futur)"], ["الْآنَ", "maintenant"], ["يَنَامُ", "dormir"],
        ["يَرْجِعُ", "revenir"], ["يَخْرُجُ", "sortir"]
      ],
      q: [
        ["« Tu habites » (à une femme) :", ["تَسْكُنِينَ", "تَسْكُنُ", "يَسْكُنَّ"]],
        ["« Ils étudient » :", ["يَدْرُسُونَ", "يَدْرُسْنَ", "تَدْرُسُونَ"]],
        ["« J'irai » :", ["سَأَذْهَبُ", "ذَهَبْتُ", "أَذْهَبُ"]]
      ]
    },
    {
      t: "إِنَّ, pourquoi et parce que", ar: "إِنَّ وَلِأَنَّ",
      g: [
        "**إِنَّ** (« certes ») se place en tête de phrase nominale : le sujet passe à l'**accusatif**, l'attribut reste au nominatif : إِنَّ اللّٰهَ غَفُورٌ.",
        "Avec un pronom : إِنَّهُ، إِنَّهَا، إِنَّكَ، إِنِّي.",
        "**لِمَاذَا؟** = pourquoi ? ; **لِأَنَّ** = parce que (même effet que إِنَّ) : لِأَنَّ الْبَابَ مُغْلَقٌ.",
        "Après le verbe قَالَ (dire), on emploie إِنَّ : قَالَ إِنَّ…"
      ],
      ex: [
        ["إِنَّ الْمُدَرِّسَ فِي الْفَصْلِ.", "L'enseignant est bien dans la classe."],
        ["لِمَاذَا رَجَعْتَ؟ لِأَنَّ الْمَكْتَبَةَ مُغْلَقَةٌ.", "Pourquoi es-tu revenu ? Parce que la bibliothèque est fermée."],
        ["إِنَّ اللّٰهَ عَلِيمٌ.", "Certes, Allah est Omniscient."],
        ["لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟ لِأَنَّهَا لُغَةُ الْقُرْآنِ.", "Pourquoi étudies-tu l'arabe ? Parce que c'est la langue du Coran."],
        ["قَالَ الطَّبِيبُ إِنَّ الْوَلَدَ مَرِيضٌ.", "Le médecin a dit que l'enfant est malade."]
      ],
      v: [
        ["إِنَّ", "certes"], ["لِمَاذَا", "pourquoi"], ["لِأَنَّ", "parce que"], ["قَالَ", "dire"],
        ["مَرِيضٌ", "malade"], ["غَائِبٌ", "absent"], ["حَاضِرٌ", "présent"], ["مَشْغُولٌ", "occupé"],
        ["جَائِعٌ", "affamé"], ["عَطْشَانُ", "assoiffé"]
      ],
      q: [
        ["Après إِنَّ, le sujet est :", ["à l'accusatif", "au nominatif", "au génitif"]],
        ["Complète : إِنَّ … مَفْتُوحٌ", ["الْبَابَ", "الْبَابُ", "الْبَابِ"]],
        ["« Parce que » :", ["لِأَنَّ", "لِمَاذَا", "لِمَنْ"]]
      ]
    },
    {
      t: "La négation : لَيْسَ، مَا et جِدًّا", ar: "لَيْسَ",
      g: [
        "**لَيْسَ** nie une phrase nominale ; l'attribut passe à l'**accusatif** : لَيْسَ الْبَيْتُ كَبِيرًا.",
        "Conjugaison : لَسْتُ، لَسْتَ، لَسْتِ، لَيْسَ، لَيْسَتْ، لَسْنَا، لَسْتُمْ، لَيْسُوا.",
        "**مَا** + passé = négation du passé : مَا ذَهَبْتُ (je ne suis pas allé).",
        "**جِدًّا** = « très », se place après l'adjectif : جَمِيلٌ جِدًّا."
      ],
      ex: [
        ["لَسْتُ مُدَرِّسًا، أَنَا طَالِبٌ.", "Je ne suis pas enseignant, je suis étudiant."],
        ["لَيْسَتِ السَّيَّارَةُ جَدِيدَةً.", "La voiture n'est pas neuve."],
        ["هٰذَا الدَّرْسُ سَهْلٌ جِدًّا.", "Cette leçon est très facile."],
        ["مَا ذَهَبْتُ إِلَى السُّوقِ الْيَوْمَ.", "Je ne suis pas allé au marché aujourd'hui."],
        ["لَيْسُوا فِي الْبَيْتِ.", "Ils ne sont pas à la maison."]
      ],
      v: [
        ["لَيْسَ", "ne pas être"], ["جِدًّا", "très"], ["سَهْلٌ", "facile"], ["صَعْبٌ", "difficile"],
        ["غَنِيٌّ", "riche"], ["فَقِيرٌ", "pauvre"], ["سَعِيدٌ", "heureux"], ["حَزِينٌ", "triste"],
        ["رَخِيصٌ", "bon marché"], ["غَالٍ", "cher"]
      ],
      q: [
        ["« Je ne suis pas malade » :", ["لَسْتُ مَرِيضًا", "لَيْسَ مَرِيضٌ", "لَسْتَ مَرِيضًا"]],
        ["Après لَيْسَ, l'attribut est :", ["à l'accusatif", "au génitif", "au nominatif"]],
        ["« Très beau » :", ["جَمِيلٌ جِدًّا", "جِدًّا جَمِيلٌ", "جَمِيلٌ كَثِيرٌ"]]
      ]
    }
  ]
});
