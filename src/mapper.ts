import * as fs from 'fs';
import * as path from 'path';

const maslachInputPath = path.resolve(__dirname, '../data/questions-maslach.json');
const pssInputPath = path.resolve(__dirname, '../data/echelle-pss.json');
const maslachOutputPath = path.resolve(__dirname, '../mapping/mapped-maslach.json');
const pssOutputPath = path.resolve(__dirname, '../mapping/mapped-pss.json');

const maslachData = JSON.parse(fs.readFileSync(maslachInputPath, { encoding: 'utf-8' }));
const pssData = JSON.parse(fs.readFileSync(pssInputPath, { encoding: 'utf-8' }));

const mapMaslachValue = (val: string): number => {
  if (!val) return 0;
  val = val.trim().toLowerCase();
  switch (val) {
    case 'jamais': return 0;
    case 'quelques fois par an au moins': return 1;
    case 'une fois par mois au moins': return 2;
    case 'quelques fois par mois': return 3;
    case 'une fois par semaine': return 4;
    case 'quelques fois par semaine': return 5;
    case 'chaque jours': return 6;
    default: return 0;
  }
};

const mapPssValue = (val: string, inversed: boolean): number => {
  if (!val) return inversed ? 4 : 0;
  val = val.trim().toLowerCase();
  let baseVal = 0;
  if (val === 'jamais') baseVal = 0;
  else if (val === 'presque jamais') baseVal = 1;
  else if (val === 'parfois') baseVal = 2;
  else if (val === 'assez souvent') baseVal = 3;
  else if (val === 'souvent' || val === 'très souvent') baseVal = 4;
  
  return inversed ? (4 - baseVal) : baseVal;
};

const eeKeys = [
  "je me sens émotionnellement vidé(e) par mon travail",
  "Je me sens à bout à la fin de ma journée de travail",
  "Je me sens fatigué(e) lorsque je me lève le matin et que jai à affronter une autre journée de travail",
  "Travailler avec des gens tout au long de la journée me demande beaucoup d’efforts",
  "Je sens que je craque à cause de mon travail",
  "Je me sens frustré par mon travail",
  "Je sens que je travaille «trop dur»",
  "Travailler en contact direct avec les gens me stresse trop",
  "Je me sens au bout du rouleau"
];

const dpKeys = [
  "Je sens que je m’occupe de certains patients de façon impersonnelle, comme s’ils étaient des objets",
  "Je suis devenu moins sensible aux gens depuis que j’ai ce travail",
  "Je crains que ce travail ne m’endurcisse émotionnellement",
  "Je ne me soucie pas vraiment de ce qui arrive à certains de mes patients",
  "J’ai l’impression que mes patients me rendent responsable de certains de leurs problèmes"
];

const apKeys = [
  "Je peux comprendre facilement ce que mes patients ressentent",
  "Je m’occupe très efficacement des problèmes de mes patients",
  "J’ai l’impression, à travers mon travail, d’avoir une influence positive sur les gens",
  "Je me sens plein d’énergie",
  "J’arrive facilement à créer une atmosphère détendue avec mes patients",
  "Je me sens ragaillardi lorsque dans mon travail j’ai été proche de patients",
  "J’ai accompli beaucoup de choses qui en valent la peine dans ce travail",
  "Dans mon travail, je traite les problèmes émotionnels très calmement"
];

const mappedMaslach = maslachData.map((row: any) => {
  const mappedRow: any = { ...row };
  let scoreEE = 0;
  let scoreDP = 0;
  let scoreAP = 0;
  
  eeKeys.forEach(key => {
    if (row[key]) {
      const val = mapMaslachValue(row[key]);
      mappedRow[key + "_score"] = val;
      scoreEE += val;
      delete mappedRow[key];
    }
  });
  
  dpKeys.forEach(key => {
    if (row[key]) {
      const val = mapMaslachValue(row[key]);
      mappedRow[key + "_score"] = val;
      scoreDP += val;
      delete mappedRow[key];
    }
  });
  
  apKeys.forEach(key => {
    if (row[key]) {
      const val = mapMaslachValue(row[key]);
      mappedRow[key + "_score"] = val;
      scoreAP += val;
      delete mappedRow[key];
    }
  });

  mappedRow.scoreEE = scoreEE;
  mappedRow.scoreDP = scoreDP;
  mappedRow.scoreAP = scoreAP;

  return mappedRow;
});

const pssStandardKeys = [
  "Au cours du dernier mois combien de fois, avez-vous été dérangé (e) par un évènement inattendu ?",
  "Au cours du dernier mois combien de fois vous a t-il semblé difficile de contrôler les choses importantes de votre vie ?",
  "Au cours du dernier mois combien de fois vous êtes-vous senti(e) nerveux (se) ou stressé(e) ?",
  "Au cours du dernier mois combien de fois avez-vous pensé que vous ne pouviez pas assumer toutes les choses que vous deviez faire ?",
  "Au cours du dernier mois combien de fois vous êtes-vous senti(e) irrité(e) parce que évènements échappaient à vôtre contrôle ?",
  "Au cours du dernier mois combien de fois avez-vous trouvé que les difficultés s’accumulaient à un tel point que vous ne pouviez les contrôler ?"
];

const pssInversedKeys = [
  "Au cours du dernier mois combien de fois vous êtes-vous senti(e) confiant(e) à prendre en main vos problèmes personnels ?",
  "Au cours du dernier mois combien de fois avez-vous senti que les choses allaient comme vous le vouliez ?",
  "Au cours du dernier mois combien de fois avez-vous été capable de maîtriser votre énervement ?",
  "Au cours du dernier mois combien de fois avez-vous senti que vous dominiez la situation ?"
];

const mappedPss = pssData.map((row: any) => {
  const mappedRow: any = { ...row };
  let scoreTotal = 0;

  pssStandardKeys.forEach(key => {
    if (row[key]) {
      const val = mapPssValue(row[key], false);
      mappedRow[key + "_score"] = val;
      scoreTotal += val;
      delete mappedRow[key];
    }
  });

  pssInversedKeys.forEach(key => {
    if (row[key]) {
      const val = mapPssValue(row[key], true);
      mappedRow[key + "_score"] = val;
      scoreTotal += val;
      delete mappedRow[key];
    }
  });

  mappedRow.scoreTotal = scoreTotal;

  return mappedRow;
});

fs.writeFileSync(maslachOutputPath, JSON.stringify(mappedMaslach, null, 2), 'utf-8');
fs.writeFileSync(pssOutputPath, JSON.stringify(mappedPss, null, 2), 'utf-8');

console.log('Mapping effectué et sauvegardé :');
console.log(`- ${maslachOutputPath}`);
console.log(`- ${pssOutputPath}`);
