// ```javascript
// // ==========================================
// // EXERCICES : FONCTIONS JAVASCRIPT
// // ==========================================


// // ==========================================
// // 1. INVERSER UNE CHAÎNE
// // ==========================================

// function inverserChaine(chaine) {
//     let resultat = "";

//     for (let i = chaine.length - 1; i >= 0; i--) {
//         resultat = resultat + chaine[i];
//     }

//     return resultat;
// }


// // ==========================================
// // 2. COMPTER LES CARACTÈRES
// // ==========================================

// function compterCaracteres(chaine) {
//     return chaine.length;
// }


// // ==========================================
// // 3. METTRE LA PREMIÈRE LETTRE DE CHAQUE
// //    MOT EN MAJUSCULE
// // ==========================================

// function mettreMajuscules(phrase) {
//     let mots = phrase.split(" ");

//     for (let i = 0; i < mots.length; i++) {
//         if (mots[i].length > 0) {
//             mots[i] =
//                 mots[i][0].toUpperCase() +
//                 mots[i].slice(1);
//         }
//     }

//     return mots.join(" ");
// }


// // ==========================================
// // 4. TROUVER LE MAXIMUM D'UN TABLEAU
// // ==========================================

// function trouverMaximum(tableau) {

//     if (tableau.length === 0) {
//         return null;
//     }

//     let maximum = tableau[0];

//     for (let i = 1; i < tableau.length; i++) {

//         if (tableau[i] > maximum) {
//             maximum = tableau[i];
//         }

//     }

//     return maximum;
// }


// // ==========================================
// // 5. TROUVER LE MINIMUM D'UN TABLEAU
// // ==========================================

// function trouverMinimum(tableau) {

//     if (tableau.length === 0) {
//         return null;
//     }

//     let minimum = tableau[0];

//     for (let i = 1; i < tableau.length; i++) {

//         if (tableau[i] < minimum) {
//             minimum = tableau[i];
//         }

//     }

//     return minimum;
// }


// // ==========================================
// // 6. CALCULER LA SOMME D'UN TABLEAU
// // ==========================================

// function sommeTableau(tableau) {

//     let somme = 0;

//     for (let i = 0; i < tableau.length; i++) {

//         somme = somme + tableau[i];

//     }

//     return somme;
// }


// // ==========================================
// // 7. FILTRER UN TABLEAU SELON UNE CONDITION
// // ==========================================

// function filtrer(tableau, condition) {

//     let resultat = [];

//     for (let i = 0; i < tableau.length; i++) {

//         if (condition(tableau[i])) {
//             resultat.push(tableau[i]);
//         }

//     }

//     return resultat;
// }


// // ==========================================
// // 8. CALCULER LA FACTORIELLE
// // ==========================================

// function factorielle(nombre) {

//     if (nombre < 0) {
//         return null;
//     }

//     let resultat = 1;

//     for (let i = 1; i <= nombre; i++) {

//         resultat = resultat * i;

//     }

//     return resultat;
// }


// // ==========================================
// // 9. VÉRIFIER SI UN NOMBRE EST PREMIER
// // ==========================================

// function estPremier(nombre) {

//     if (nombre < 2) {
//         return false;
//     }

//     for (let i = 2; i < nombre; i++) {

//         if (nombre % i === 0) {
//             return false;
//         }

//     }

//     return true;
// }


// // ==========================================
// // 10. SUITE DE FIBONACCI
// // ==========================================

// function fibonacci(nombreTermes) {

//     let suite = [];

//     if (nombreTermes <= 0) {
//         return suite;
//     }

//     if (nombreTermes >= 1) {
//         suite.push(0);
//     }

//     if (nombreTermes >= 2) {
//         suite.push(1);
//     }

//     for (let i = 2; i < nombreTermes; i++) {

//         let suivant =
//             suite[i - 1] + suite[i - 2];

//         suite.push(suivant);
//     }

//     return suite;
// }


// // ==========================================
// // TEST DE TOUTES LES FONCTIONS
// // ==========================================


// // ---------- CHAÎNES ----------

// console.log("===== FONCTIONS DE CHAÎNES =====");

// console.log(
//     "Chaîne inversée :",
//     inverserChaine("bonjour")
// );

// console.log(
//     "Nombre de caractères :",
//     compterCaracteres("bonjour")
// );

// console.log(
//     "Majuscules :",
//     mettreMajuscules("bonjour tout le monde")
// );


// // ---------- TABLEAUX ----------

// console.log("===== FONCTIONS DE TABLEAUX =====");

// let nombres = [12, 5, 30, 8, 17, 2];

// console.log(
//     "Tableau :",
//     nombres
// );

// console.log(
//     "Maximum :",
//     trouverMaximum(nombres)
// );

// console.log(
//     "Minimum :",
//     trouverMinimum(nombres)
// );

// console.log(
//     "Somme :",
//     sommeTableau(nombres)
// );


// // Filtrer les nombres pairs

// let nombresPairs = filtrer(
//     nombres,
//     function(nombre) {
//         return nombre % 2 === 0;
//     }
// );

// console.log(
//     "Nombres pairs :",
//     nombresPairs
// );


// // ---------- MATHÉMATIQUES ----------

// console.log("===== FONCTIONS MATHÉMATIQUES =====");

// console.log(
//     "Factorielle de 5 :",
//     factorielle(5)
// );

// console.log(
//     "7 est premier ?",
//     estPremier(7)
// );

// console.log(
//     "10 est premier ?",
//     estPremier(10)
// );

// console.log(
//     "Fibonacci :",
//     fibonacci(10)
// );
// ```
