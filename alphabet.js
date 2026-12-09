/* Niveau 0 — Alphabet et voyelles (préparation au Tome 1)
 * [lettre, nom arabe, nom latin, translittération, se lie à gauche ?, conseil de prononciation]
 */
(window.MEDINE = window.MEDINE || { tomes: [] }).alphabet = [
  ["ا", "أَلِف", "alif", "ā", false, "Support de la hamza ou voyelle longue « a »."],
  ["ب", "بَاء", "bā'", "b", true, "Comme le « b » français."],
  ["ت", "تَاء", "tā'", "t", true, "Comme le « t » français."],
  ["ث", "ثَاء", "thā'", "th", true, "Comme le « th » anglais de « think »."],
  ["ج", "جِيم", "jīm", "j", true, "Comme « dj » dans « djinn »."],
  ["ح", "حَاء", "ḥā'", "ḥ", true, "Souffle fort et sec du fond de la gorge."],
  ["خ", "خَاء", "khā'", "kh", true, "Comme la « jota » espagnole ou le « ch » allemand."],
  ["د", "دَال", "dāl", "d", false, "Comme le « d » français."],
  ["ذ", "ذَال", "dhāl", "dh", false, "Comme le « th » anglais de « this »."],
  ["ر", "رَاء", "rā'", "r", false, "« r » roulé."],
  ["ز", "زَاي", "zāy", "z", false, "Comme le « z » français."],
  ["س", "سِين", "sīn", "s", true, "Comme le « s » de « sel »."],
  ["ش", "شِين", "shīn", "sh", true, "Comme le « ch » de « chat »."],
  ["ص", "صَاد", "ṣād", "ṣ", true, "« s » emphatique, langue basse et arrière."],
  ["ض", "ضَاد", "ḍād", "ḍ", true, "« d » emphatique, la lettre propre à l'arabe."],
  ["ط", "طَاء", "ṭā'", "ṭ", true, "« t » emphatique."],
  ["ظ", "ظَاء", "ẓā'", "ẓ", true, "« dh » emphatique."],
  ["ع", "عَيْن", "'ayn", "'", true, "Contraction du milieu de la gorge, sans équivalent français."],
  ["غ", "غَيْن", "ghayn", "gh", true, "Comme le « r » grasseyé parisien."],
  ["ف", "فَاء", "fā'", "f", true, "Comme le « f » français."],
  ["ق", "قَاف", "qāf", "q", true, "« k » prononcé très au fond de la gorge."],
  ["ك", "كَاف", "kāf", "k", true, "Comme le « k » français."],
  ["ل", "لَام", "lām", "l", true, "Comme le « l » français."],
  ["م", "مِيم", "mīm", "m", true, "Comme le « m » français."],
  ["ن", "نُون", "nūn", "n", true, "Comme le « n » français."],
  ["ه", "هَاء", "hā'", "h", true, "« h » expiré, comme en anglais « house »."],
  ["و", "وَاو", "wāw", "w / ū", false, "« w » ou voyelle longue « ou »."],
  ["ي", "يَاء", "yā'", "y / ī", true, "« y » ou voyelle longue « i »."]
];

window.MEDINE.vowels = [
  ["بَ", "Fatḥa", "son « a » court"],
  ["بِ", "Kasra", "son « i » court"],
  ["بُ", "Ḍamma", "son « ou » court"],
  ["بْ", "Sukûn", "absence de voyelle"],
  ["بّ", "Chadda", "consonne doublée"],
  ["بًا", "Tanwîn fatḥa", "« an » (indéfini, accusatif)"],
  ["بٍ", "Tanwîn kasra", "« in » (indéfini, génitif)"],
  ["بٌ", "Tanwîn ḍamma", "« oun » (indéfini, nominatif)"],
  ["بَا", "Alif de prolongation", "« ā » long"],
  ["بِي", "Yâ' de prolongation", "« ī » long"],
  ["بُو", "Wâw de prolongation", "« ū » long"],
  ["ة", "Tâ' marbûṭa", "marque du féminin (« a » / « at »)"]
];
