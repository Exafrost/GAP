
export const CALCULATORS = {
  'wonders-total': SevenWonders,
  'miams': Miams,
  'scoville': Scoville,
  'harmonie': Harmonie,
  'somme': Somme
};

const NumberOrZero = (x) => Number(x) || 0;

function sciences(t, c, g, jokers) {
  let best = 0;
  for (let a = 0; a <= jokers; a++)
    for (let b = 0; b <= jokers - a; b++) {
      const x = t + a, y = c + b, z = g + (jokers - a - b);
      best = Math.max(best, x * x + y * y + z * z + 7 * Math.min(x, y, z));
    }
  return best;
}

export function SevenWonders(valueDict = {}) {
  const parts = {
    Militaire: NumberOrZero(valueDict.militaire),
    Pièces: Math.floor(NumberOrZero(valueDict.pieces) / 3),
    Merveille: NumberOrZero(valueDict.merveille),
    Civil: NumberOrZero(valueDict.civil),
    Commerce: NumberOrZero(valueDict.commerce),
    Guildes: NumberOrZero(valueDict.guildes),
    Sciences: sciences(NumberOrZero(valueDict.tablette), NumberOrZero(valueDict.compas), NumberOrZero(valueDict.rouage), NumberOrZero(valueDict.joker)),
  };
  return { total: Object.values(parts).reduce((a, b) => a + b, 0), parts };
}

export function Miams(valueDict = {}){
  const parts = {};
  return {total: NumberOrZero(valueDict.coeurs) + NumberOrZero(valueDict.etoiles), parts}
}

export function Scoville(valueDict = {}){
  const parts = {
    Recettes: NumberOrZero(valueDict.recettes),
    Marche: NumberOrZero(valueDict.marche),
    TuileBonus: NumberOrZero(valueDict.tuilebonus),
    Pieces: NumberOrZero(valueDict.piece),
    Plaques: NumberOrZero(valueDict.plaques)
  };
  return {total: Object.values(parts).reduce((a, b) => a + b, 0), parts }
}

export function Harmonie(valueDict = {}){
  const parts = {
    Arbre: NumberOrZero(valueDict.arbre),
    Rocher: NumberOrZero(valueDict.rocher),
    Champ: NumberOrZero(valueDict.champ),
    Batiment: NumberOrZero(valueDict.batiment),
    Riviere: NumberOrZero(valueDict.riviere),
    Animal1 : NumberOrZero(valueDict.animal1),
    Animal2 : NumberOrZero(valueDict.animal2),
    Animal3 : NumberOrZero(valueDict.animal3),
    Animal4 : NumberOrZero(valueDict.animal4),
    Animal5 : NumberOrZero(valueDict.animal5),
    Animal6 : NumberOrZero(valueDict.animal6),
    Animal7 : NumberOrZero(valueDict.animal7),
    Animal8 : NumberOrZero(valueDict.animal8),
  };
  return {total: Object.values(parts).reduce((a, b) => a + b, 0), parts }
}

export function Somme(valueDict = {}){
  return {total: Object.values(valueDict).reduce((a, b) => a + b, 0), valueDict }
}