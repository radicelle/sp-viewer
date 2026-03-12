# Spécification de Mapping : Test de Maslach (MBI)

Ce document décrit la structure des données issues du questionnaire de Maslach (Maslach Burnout Inventory - MBI) présent dans le fichier `questions-maslach.json`. Il servira de référence pour le mapping des données.

## 1. Métadonnées et Informations Démographiques / Professionnelles

Ce bloc rassemble le contexte du répondant ainsi que l'horodatage.

| Champ Source (JSON) | Type / Valeurs possibles observées | Description |
| :--- | :--- | :--- |
| `Horodateur` | Date/Heure (ex: `02/02/2026 19:32:02`) | Date et heure de soumission du formulaire |
| `Quel est votre statut actuel ?` | `IDE`, `IBODE`, `IDE avec les mesures transitoire` | Statut professionnel de l'infirmier(e) |
| `Depuis combien d'année(s) travaillez-vous au bloc opératoire ?` | `1 à 5 ans`, `5 à 10 ans`, `plus de 10 ans` | Expérience au bloc opératoire |
| `quel est votre âge ?` | `31 - 40 ans`, `41 - 50 ans`, `plus de 50 ans` | Tranche d'âge |
| `quel est votre genre ?` | `Femme`, `Homme` (supposé) | Genre du répondant |
| `Dans quel structure travaillez vous ?` | `Privé`, `Public` | Type de structure de santé |
| `combien d'heure travaillez vous en moyenne par semaine ?` | `moins de 35H`, `35H - 40H` | Temps de travail hebdomadaire |
| `avez vous déjà été en arrêt maladie pour burnout ou stress...`| `Oui`, `Non` | Antécédent d'arrêt de travail lié au stress |
| `Pensez vous manquez de reconnaissance dans votre travail ?` | `Oui`, `Non` | Sentiment de reconnaissance |
| `Que diriez vous sur la surcharge de travail ?` | Champ texte libre / Catégories | Perception de la charge de travail |
| `Avez vous été exposé à un décès d'un patient ?` | `Oui`, `Non` | Choc traumatique lié au décès |
| `Souffrez-vous ou avez-vous déjà souffert de trouble...` | `Oui`, `Non` | Troubles musculosquelettiques (TMS) |
| `Lorsqu'une urgence est ajoutée comment réagissez vous ?` | Champ texte libre (`Stress`, `Angoisse`, etc.) | Tolérance et gestion des urgences |

---

## 2. Échelle de mesure (Likert)

Les questions spécifiques au test de Maslach utilisent une échelle de fréquence à 7 niveaux. Pour le calcul des scores, ces valeurs textuelles devront être mappées en valeurs numériques (standards MBI : 0 à 6) :

*   `jamais` -> **0**
*   `quelques fois par an au moins` -> **1**
*   `une fois par mois au moins` -> **2**
*   `quelques fois par mois` -> **3**
*   `une fois par semaine` -> **4**
*   `quelques fois par semaine` -> **5**
*   `chaque jours` -> **6**

---

## 3. Les 22 Items du Test de Maslach (MBI)

Les réponses à ces questions doivent être regroupées dans 3 sous-dimensions : **Epuisement Émotionnel (EE)**, **Dépersonnalisation (DP)**, et **Accomplissement Personnel (AP)**.

### Dimension : Épuisement Émotionnel (EE)
*Score total sur 54*
1. `je me sens émotionnellement vidé(e) par mon travail`
2. `Je me sens à bout à la fin de ma journée de travail`
3. `Je me sens fatigué(e) lorsque je me lève le matin et que jai à affronter une autre journée de travail`
4. `Travailler avec des gens tout au long de la journée me demande beaucoup d’efforts`
5. `Je sens que je craque à cause de mon travail`
6. `Je me sens frustré par mon travail`
7. `Je sens que je travaille «trop dur»`
8. `Travailler en contact direct avec les gens me stresse trop`
9. `Je me sens au bout du rouleau`

### Dimension : Dépersonnalisation (DP)
*Score total sur 30*
1. `Je sens que je m’occupe de certains patients de façon impersonnelle, comme s’ils étaient des objets`
2. `Je suis devenu moins sensible aux gens depuis que j’ai ce travail`
3. `Je crains que ce travail ne m’endurcisse émotionnellement`
4. `Je ne me soucie pas vraiment de ce qui arrive à certains de mes patients`
5. `J’ai l’impression que mes patients me rendent responsable de certains de leurs problèmes`

### Dimension : Accomplissement Personnel (AP)
*Score total sur 48* (Attention: échelle positive, un score faible indique un burnout)
1. `Je peux comprendre facilement ce que mes patients ressentent`
2. `Je m’occupe très efficacement des problèmes de mes patients`
3. `J’ai l’impression, à travers mon travail, d’avoir une influence positive sur les gens`
4. `Je me sens plein d’énergie`
5. `J’arrive facilement à créer une atmosphère détendue avec mes patients`
6. `Je me sens ragaillardi lorsque dans mon travail j’ai été proche de patients`
7. `J’ai accompli beaucoup de choses qui en valent la peine dans ce travail`
8. `Dans mon travail, je traite les problèmes émotionnels très calmement`
