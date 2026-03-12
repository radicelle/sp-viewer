import * as fs from 'fs';
import * as path from 'path';

// Chemin vers votre fichier CSV
const csvFilePath = path.resolve(
  __dirname,
  '../data/Formulaire sans titre (réponses) - Réponses au formulaire 1.csv'
);

// Fonction asynchrone pour lire et abstraire les données
async function readAndParseCSV() {
  try {
    const fileContent = fs.readFileSync(csvFilePath, { encoding: 'utf-8' });
    const parsedData = parseCSV(fileContent);

    const questionsMaslach: any[] = [];
    const echellePss: any[] = [];

    parsedData.forEach((row) => {
      const commonData: Record<string, string> = {};
      const maslachQuestions: Record<string, string> = {};
      const pssQuestions: Record<string, string> = {};

      Object.keys(row).forEach((key) => {
        // Nettoyage de la clé : suppression des crochets, du préfixe PSS, des guillemets et des espaces en trop
        const cleanedKey = key
          .replace(/^questionnaire sur le stress\s*/i, '')
          .replace(/[\[\]"]/g, '')
          .trim();

        // Les questions de l'échelle PSS sont préfixées par "questionnaire sur le stress"
        if (key.includes('questionnaire sur le stress')) {
          pssQuestions[cleanedKey] = row[key];
        } 
        // Les 22 questions de Maslach sont souvent entre crochets ou sont les autres questions
        else if (key.startsWith('[') || key.includes('Je me sens') || key.includes('Travailler') || key.includes('J’ai') || key.includes('Dans mon travail') || key.includes('Je sens')) {
          maslachQuestions[cleanedKey] = row[key];
        } 
        // Le reste correspond aux données démographiques (Horodateur, âge, genre, etc.)
        else {
          commonData[cleanedKey] = row[key];
        }
      });

      questionsMaslach.push({ ...commonData, ...maslachQuestions });
      echellePss.push({ ...commonData, ...pssQuestions });
    });

    const maslachPath = path.resolve(__dirname, '../data/questions-maslach.json');
    const pssPath = path.resolve(__dirname, '../data/echelle-pss.json');

    fs.writeFileSync(maslachPath, JSON.stringify(questionsMaslach, null, 2), 'utf-8');
    fs.writeFileSync(pssPath, JSON.stringify(echellePss, null, 2), 'utf-8');

    console.log(`\nFichiers JSON générés avec succès dans le dossier /data :`);
    console.log(`- ${maslachPath} (${questionsMaslach.length} entrées)`);
    console.log(`- ${pssPath} (${echellePss.length} entrées)`);

  } catch (error) {
    console.error('Erreur lors de la lecture du fichier:', error);
  }
}

// Fonction utilitaire pour parser le CSV en gérant les guillemets
function parseCSV(csvText: string): Record<string, string>[] {
  // Séparer les lignes (gère les retours à la ligne Windows et Linux)
  const rows = csvText.split(/\r?\n/).filter(row => row.trim().length > 0);
  
  if (rows.length === 0) return [];
  
  // Extraire les en-têtes
  const headers = splitCSVRow(rows[0]);
  const data: Record<string, string>[] = [];

  // Parcourir chaque ligne de données
  for (let i = 1; i < rows.length; i++) {
    const values = splitCSVRow(rows[i]);
    const rowData: Record<string, string> = {};
    
    headers.forEach((header, index) => {
      rowData[header.trim()] = values[index] ? values[index].trim() : '';
    });
    
    data.push(rowData);
  }
  
  return data;
}

// Sépare une ligne CSV en respectant les champs entre guillemets
function splitCSVRow(row: string): string[] {
  const regex = /(?:^|,)(?:"([^"]*)"|([^,]*))/g;
  let match;
  const values: string[] = [];
  
  while ((match = regex.exec(row)) !== null) {
      // Pour éviter de looper indéfiniment sur les chaînes vides
      if (match.index === regex.lastIndex) {
          regex.lastIndex++;
      }
      values.push(match[1] !== undefined ? match[1] : match[2]);
  }
  
  return values;
}

// Lancement du script
readAndParseCSV();
