import fs from 'fs';
import path from 'path';

// Liste des questions communes à conserver
const commonKeys = [
  "Horodateur",
  "Quel est votre statut actuel ?",
  "Depuis combien d'année(s) travaillez-vous au bloc opératoire ?",
  "quel est votre âge ?",
  "quel est votre genre ?",
  "Dans quel structure travaillez vous ?",
  "combien d'heure travaillez vous en moyenne par semaine ?",
  "avez vous déjà été en arrêt maladie pour burnout ou stress professionnel ?",
  "Pensez vous manquez de reconnaissance dans votre travail ?",
  "Que diriez vous sur la surcharge de travail ?",
  "Avez vous été exposé à un décès d'un patient ?",
  "Souffrez-vous ou avez-vous déjà souffert de trouble musculosquelettique lié à votre travail ?",
  "Lorsqu'une urgence est ajoutée comment réagissez vous ?"
];

function simplifyData(inputFile: string, outputFile: string) {
  if (!fs.existsSync(inputFile)) {
    console.error(`Fichier introuvable : ${inputFile}`);
    return;
  }

  const rawData = fs.readFileSync(inputFile, 'utf-8');
  const data = JSON.parse(rawData);

  const simplifiedData = data.map((entry: any) => {
    const simplifiedEntry: any = {};
    
    // 1. Conserver les questions communes
    for (const key of commonKeys) {
      if (entry[key] !== undefined) {
        simplifiedEntry[key] = entry[key];
      }
    }

    // 2. Conserver les scores (tout champ contenant "score" mais pas "_score")
    for (const key of Object.keys(entry)) {
      if (key.toLowerCase().includes('score') && !key.toLowerCase().includes('_score')) {
        simplifiedEntry[key] = entry[key];
      }
    }

    return simplifiedEntry;
  });

  fs.writeFileSync(outputFile, JSON.stringify(simplifiedData, null, 2), 'utf-8');
  console.log(`Données simplifiées générées et sauvegardées dans : ${outputFile}`);
}

const clientDir = path.join(__dirname, '../client');
if (!fs.existsSync(clientDir)) {
  fs.mkdirSync(clientDir, { recursive: true });
}

// Traitement des deux questionnaires
simplifyData(
  path.join(__dirname, '../mapping/mapped-maslach.json'),
  path.join(__dirname, '../client/simplified-maslach.json')
);

simplifyData(
  path.join(__dirname, '../mapping/mapped-pss.json'),
  path.join(__dirname, '../client/simplified-pss.json')
);
