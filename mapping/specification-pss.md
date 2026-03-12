# Spécification de Mapping : Échelle de Stress Perçu (PSS-10)

Ce document décrit la structure des données issues du questionnaire d'Évaluation du Stress Perçu (Perceived Stress Scale - PSS-10) présent dans le fichier `echelle-pss.json`. Il servira de référence pour le mapping des données.

## 1. Métadonnées et Informations Démographiques / Professionnelles

Ce bloc rassemble le contexte du répondant ainsi que l'horodatage. Ces champs sont partagés avec les autres questionnaires.

| Champ Source (JSON) | Type / Valeurs possibles observées | Description |
| :--- | :--- | :--- |
| `Horodateur` | Date/Heure (ex: `02/02/2026 19:32:02`) | Date et heure de soumission du formulaire |
| `Quel est votre statut actuel ?` | `IDE`, `IBODE`, `IDE avec les mesures transitoire` | Statut professionnel de l'infirmier(e) |
| `Depuis combien d'année(s) travaillez-vous au bloc opératoire ?` | `1 à 5 ans`, `5 à 10 ans`, `plus de 10 ans` | Expérience au bloc opératoire |
| `quel est votre âge ?` | `31 - 40 ans`, `41 - 50 ans`, `plus de 50 ans` | Tranche d'âge |
| `quel est votre genre ?` | `Femme`, `Homme` | Genre du répondant |
| `Dans quel structure travaillez vous ?` | `Privé`, `Public` | Type de structure de santé |
| `combien d'heure travaillez vous en moyenne par semaine ?` | `moins de 35H`, `35H - 40H` | Temps de travail hebdomadaire |
| `avez vous déjà été en arrêt maladie pour burnout ou stress...`| `Oui`, `Non` | Antécédent d'arrêt de travail lié au stress |
| `Pensez vous manquez de reconnaissance dans votre travail ?` | `Oui`, `Non` | Sentiment de reconnaissance |
| `Que diriez vous sur la surcharge de travail ?` | Champ texte libre / Catégories | Perception de la charge de travail |
| `Avez vous été exposé à un décès d'un patient ?` | `Oui`, `Non` | Choc traumatique lié au décès |
| `Souffrez-vous ou avez-vous déjà souffert de trouble...` | `Oui`, `Non` | Troubles musculosquelettiques (TMS) |
| `Lorsqu'une urgence est ajoutée comment réagissez vous ?` | Champ texte libre | Tolérance et gestion des urgences |

---

## 2. Échelle de mesure (Likert)

Les questions du PSS-10 évaluent la fréquence des sentiments et pensées au cours du dernier mois sur une échelle à 5 niveaux pointant de 0 à 4.

*Note : Certaines questions sont formulées de manière positive (score inversé), voir la section 3 pour le détail.*

**Échelle standard (Questions négatives) :**
*   `jamais` -> **0**
*   `presque jamais` -> **1**
*   `parfois` -> **2**
*   `assez souvent` -> **3**
*   `souvent` / `très souvent` -> **4**

**Échelle inversée (Questions positives) :**
*   `jamais` -> **4**
*   `presque jamais` -> **3**
*   `parfois` -> **2**
*   `assez souvent` -> **1**
*   `souvent` / `très souvent` -> **0**

---

## 3. Les 10 Items de l'échelle PSS-10

Le score total (allant de 0 à 40) s'obtient en additionnant les scores des 10 questions, en appliquant bien l'échelle inversée pour les 4 items positifs.

### Questions à cotation standard (0 à 4)
Ces questions décrivent un manque de contrôle ou des sentiments de stress.
1. `Au cours du dernier mois combien de fois, avez-vous été dérangé (e) par un évènement inattendu ?`
2. `Au cours du dernier mois combien de fois vous a t-il semblé difficile de contrôler les choses importantes de votre vie ?`
3. `Au cours du dernier mois combien de fois vous êtes-vous senti(e) nerveux (se) ou stressé(e) ?`
6. `Au cours du dernier mois combien de fois avez-vous pensé que vous ne pouviez pas assumer toutes les choses que vous deviez faire ?`
9. `Au cours du dernier mois combien de fois vous êtes-vous senti(e) irrité(e) parce que évènements échappaient à vôtre contrôle ?`
10. `Au cours du dernier mois combien de fois avez-vous trouvé que les difficultés s’accumulaient à un tel point que vous ne pouviez les contrôler ?`

### Questions à cotation inversée (4 à 0)
Ces questions décrivent une capacité d'adaptation et un sentiment de maîtrise.
4. `Au cours du dernier mois combien de fois vous êtes-vous senti(e) confiant(e) à prendre en main vos problèmes personnels ?`
5. `Au cours du dernier mois combien de fois avez-vous senti que les choses allaient comme vous le vouliez ?`
7. `Au cours du dernier mois combien de fois avez-vous été capable de maîtriser votre énervement ?`
8. `Au cours du dernier mois combien de fois avez-vous senti que vous dominiez la situation ?`
