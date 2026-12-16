V15.22 — NETTOYAGE DE LA TRAÇABILITÉ
- Traçabilité > « 🧹 Nettoyer la traçabilité » (Fondateur uniquement) : export CSV automatique, confirmation par le mot SUPPRIMER, puis effacement du journal sur tous les appareils. Une entrée « Traçabilité nettoyée » est ajoutée pour garder la trace du nettoyage.
- Aucune republication de firestore.rules nécessaire (suppression déjà autorisée au Fondateur).

V15.21 — MONTANTS EN ENTIER
- Tous les montants s'affichent en toutes lettres chiffrées (ex. 69 100 000 au lieu de 69,1 M).

V15.20 — IMPORT AUTOMATIQUE
- La liste des 888 élèves est intégrée : elle s'importe seule à la première connexion (avec Internet) d'un Fondateur, Directeur ou Secrétariat, une seule fois. Le bouton « Importer » du menu Élèves reste disponible.

V15.19 — CORRECTIF IMPORT ÉLÈVES
- Corrige la normalisation des noms (échappements) : les 19 classes sont maintenant bien distinguées (avant, 2ème à 12ème étaient fusionnées).
- Les homonymes d'une même classe sont tous importés.

V15.17 — TRAÇABILITÉ
- Nouvelle page « Traçabilité » (Fondateur et Directeur) : date/heure, utilisateur, profil, action, détail. Filtres par utilisateur et par période, recherche, export CSV, impression.
- Chaque action est signée : connexion/déconnexion, ajout/modification/suppression de fiches (avec l'ancienne et la nouvelle valeur de chaque champ), notes, paiements, paie, présences, comptes, paramètres.
- Journal protégé : aucune entrée modifiable, chacun ne peut écrire que sous sa propre identité. Les 3000 dernières actions sont conservées.
- Le bloc « Activités récentes » du tableau de bord n'est plus visible que pour le Fondateur et le Directeur.
- À FAIRE : republier firestore.rules (Firebase Console > Firestore > Règles > Publier). Sans cela, les entrées signées sont refusées par le serveur.

V15.16 — APERÇU DES PHOTOS ÉLÈVES
- Clic sur la photo d'un élève (liste Élèves, ou aperçu dans la fiche) : agrandissement avec nom, matricule et classe. Clic ou Échap pour fermer.
- Les nouvelles photos sont enregistrées en meilleure qualité (480 px au lieu de 260). Les anciennes photos restent en 260 px : les rechoisir pour les améliorer.

V15.15 — INVITATION À LA CRÉATION D'UN COMPTE
- Paramètres > Comptes : case « Envoyer un e-mail d'invitation » (cochée par défaut) : l'utilisateur reçoit un lien Firebase pour choisir son mot de passe.
- Après création : message prêt à envoyer (lien de l'application, e-mail, mot de passe initial) avec boutons WhatsApp et Copier.
- E-mails Firebase en français. Pensez à vérifier les courriers indésirables ; modèle modifiable dans Firebase Console > Authentication > Modèles.

V15.14 — DEUX EXEMPLAIRES + COMPTES DANS PARAMÈTRES (republier firestore.rules !)
- Reçus, fiches de paie, factures et reçus des « Documents à imprimer » : ORIGINAL + DUPLICATA.
- Paramètres > Comptes et autorisations (Fondateur) : créer un accès (nom, e-mail, profil, mot de passe initial, fiche Personnel liée pour un enseignant), changer le profil, suspendre/réactiver, envoyer un e-mail de réinitialisation du mot de passe, retirer l'accès. Tableau des autorisations par profil.
- Prérequis : firestore.rules V15.14 publiées ; connexion par e-mail/mot de passe activée dans Firebase Authentication. Un compte suspendu ou retiré perd l'accès aux données immédiatement (règles serveur).
- Le Fondateur ne peut pas modifier, suspendre ni retirer son propre compte. Si l'e-mail existe déjà dans Firebase Authentication sans profil, créez le profil dans Firestore (users/UID) ou supprimez cet utilisateur dans la console.
- Un changement de profil s'applique côté serveur tout de suite ; l'utilisateur doit se reconnecter pour voir ses nouveaux menus.

V15.13 — CARTE SCOLAIRE
- QR code : généré en local (qrcode.js, plus de dépendance Internet), en SVG net à l'impression ; contenu raccourci (matricule, nom, classe, année) pour un code plus gros et facile à scanner.
- Mise en page recalculée au millimètre : plus de chevauchement du code-barres avec « Date de naissance », ligne « Sexe » visible, bandeau bas affiché, cachet décalé hors du QR. Le faux code-barres (non scannable) est supprimé. Date de naissance au format JJ/MM/AAAA.

V15.12 — CORRECTIFS DE L'AUDIT (republier firestore.rules !)
- Sécurité : images (photo, logo, cachet, signature) validées avant affichage (faille XSS fermée).
- Synchronisation : un refus du serveur ne bloque plus les autres fiches du lot ; les écritures interdites au profil (ex. Secrétariat modifiant un paiement) ne sont plus envoyées. Rechargez la page pour retenter une fiche refusée.
- Règles : montants contrôlés (nombre > 0) ; journal d'activité non modifiable ni supprimable sauf Fondateur.
- Journal : 200 entrées ; suppressions de paiements, élèves, etc. tracées. Un élève ayant des paiements ne peut être supprimé que par le Fondateur.
- Réinitialiser / Démo / Restaurer : saisie du mot SUPPRIMER + sauvegarde automatique avant ; la restauration ne fait plus reculer les compteurs de reçus/matricules.
- Paie : une seule fiche par employé et par mois (pas de double paiement entre appareils).
- Dashboard et reçus : plus de montants faux pour les profils sans droit de lecture des paiements.
- Années : paiements et dépenses portent l'année scolaire (« annee ») ; recettes, impayés et soldes ne comptent que l'année en cours. Les anciennes fiches sont rattachées à l'année actuelle au premier chargement du Fondateur. AVANT de changer l'année dans Paramètres : sauvegarde JSON. Notes et présences ne sont PAS encore archivées par année.
- Stockage local : photos déjà synchronisées non dupliquées ; données locales effacées à la déconnexion (avertissement si saisies non envoyées).
- PWA : délai maximal de 5 s avant repli sur le cache ; icônes PNG + apple-touch-icon.
RESTE À FAIRE : numérotation des reçus par transaction, archivage notes/présences par année, CSP, liaison enseignant par staffId, App Check / clé API restreinte.

GSP DIVINE GRÂCE — V15

Une fiche = un document Firestore ; droits par rôle ; photos stockées à part ; mises à jour PWA corrigées.

MISE EN SERVICE (dans cet ordre)
1. Sur l'appareil à jour : Paramètres > sauvegarde JSON.
2. Demander à tous les utilisateurs de se connecter une dernière fois avec Internet, puis de fermer l'ancienne version (les saisies non synchronisées seraient perdues).
3. Publier firestore.rules (Firebase Console > Firestore > Règles).
4. Héberger ce dossier.
5. Le Fondateur se connecte EN PREMIER, avec Internet, et attend la fin du chargement : les données V14 sont copiées automatiquement (l'ancien document est conservé).
6. Les autres peuvent ensuite se connecter.

NOUVEAUTÉ — MODULE COMMUNICATION (SMS / WhatsApp)
- Relances de scolarité, absences et retards du jour, convocations, messages libres, SMS de confirmation de paiement (bouton 📱 dans Comptabilité).
- Les boutons ouvrent l'appli SMS ou WhatsApp du téléphone, message prérempli : l'envoi est validé à la main. Journal des envois (500 derniers).
- Modèles modifiables par le Fondateur. Accès : Fondateur, Directeur, Comptable, Secrétariat.
- IMPORTANT : republier firestore.rules (nouvelle collection "comm") AVANT de s'en servir.

NOUVEAUTÉ — ÉCHÉANCIER DE SCOLARITÉ
- Paramètres > Échéancier : tranches (nom, date limite, % des frais, total = 100 %). Bouton « 3 tranches 40/30/30 » pour démarrer.
- Comptabilité > Échéancier : état par élève (soldé / partiel / à venir / en retard). Un paiement règle d'abord l'inscription, puis les tranches dans l'ordre.
- Communication > Relances : par défaut, le montant échu (retards d'échéance) ; l'option « Solde total » reste disponible.

NOUVEAUTÉ — DROITS DES ENSEIGNANTS
- Un enseignant ne voit et ne modifie que les notes des matières qui lui sont affectées (Emploi du temps) et les classes dont il est titulaire (toutes matières) ; présences : ses classes.
- Le compte est relié à la fiche Personnel par le nom (identique), ou par le champ « staffId » du document users/{uid} s'il est renseigné.
- Sans fiche reliée ni affectation, l'enseignant ne voit aucune classe.

NOUVEAUTÉ — CLÔTURE DES TRIMESTRES
- Paramètres > Clôture des périodes (Fondateur) : 🔒 Clôturer / 🔓 Rouvrir chaque trimestre. Avertissement si des élèves n'ont aucune note.
- Trimestre clôturé : notes verrouillées pour enseignants et Directeur (dans l'application ET dans firestore.rules) ; le Fondateur peut encore corriger.
- IMPORTANT : republier firestore.rules (règle grades mise à jour).

RAFRAÎCHISSEMENT DE LA PAGE
- Un rafraîchissement (F5 / tirer pour actualiser) garde la même page, le même onglet et les mêmes filtres, et reprend la session sans redemander le mot de passe (la session Firebase reste ouverte tant que « Quitter » n'est pas cliqué).
- Sur un ordinateur partagé, toujours cliquer sur « Quitter ».

NOUVEAUTÉ — PAIE DU PERSONNEL
- Menu « Paie du personnel » (Fondateur et Comptable uniquement). Par mois : salaire de base (repris de la fiche Personnel), primes, retenues, avances ; net = base + primes − retenues − avances.
- « Payer » (ou « Tout payer ») crée automatiquement une dépense « Salaires » ; « ↩ » annule le paiement et supprime cette dépense. Fiche de paie imprimable avec montant en lettres, cachet et signature. Export CSV.
- IMPORTANT : republier firestore.rules (nouvelle collection "paie").

MISE EN PAGE DES IMPRESSIONS
- Tous les documents sortent en A4 avec marges (avant, ils partaient au format « carte » 85×54 mm, ce qui donnait des dizaines de pages). Seule la carte d'élève garde son format carte.
- Bulletins : un élève par page ; reçus, factures, fiches de paie : une page ; formulaires vierges : en-têtes de tableau répétés, pied de page en fin de document.
- Bouton « Imprimer » des pages de liste (soldes, échéancier, palmarès, rapports…) : génère un état propre avec en-tête de l'école, filtres choisis et date, sans boutons ; passage automatique en paysage si le tableau est large. Fiche de présence et relevé de notes vierges : paysage.
- Dans la fenêtre d'impression du navigateur, cocher « Graphiques d'arrière-plan » n'est plus nécessaire (couleurs forcées).

TABLEAU DE BORD — PILOTAGE
- Nouveau bloc « Pilotage » : recouvrement par classe et retards d'échéance (avec bouton de relance), assiduité des 30 derniers jours et élèves à surveiller (5 absences et plus), résultats du dernier trimestre saisi (moyenne par classe, meilleurs élèves, élèves en difficulté).
- Chaque profil ne voit que les blocs qu'il a le droit de consulter.

LIMITES
- Droits enseignants : limités à leurs classes/matières dans l'application seulement (pas côté serveur Firestore) ; un utilisateur technique pourrait encore écrire ailleurs.
- Deux reçus ou matricules créés au même instant, ou hors ligne, peuvent avoir le même numéro.
- Le journal d'activité est visible par tous les profils.


IMPORT INITIAL DES ELEVES 2026-2027 — V15.19
- Ouvrir l'application et se connecter avec un compte Fondateur, Directeur ou Secrétariat.
- Ouvrir le menu « Élèves », puis cliquer « Importer les 888 élèves (2026-2027) ».
- Confirmer l'opération. Les classes manquantes seront créées et les fiches existantes reconnues seront ignorées.
- L'import est synchronisé via le mécanisme Firebase existant. Il faut une connexion et les droits Firestore de création/modification sur schools/gsp-divine-grace/classes et students.
- Le fichier Excel source contient 19 feuilles/classes et 888 noms d'élèves. Les colonnes inscription, 4 versements, contacts et totaux sont vides : aucun montant, téléphone, sexe ou responsable n'est inventé.
- Les noms complets sont conservés tels qu'ils figurent dans le classeur, dans le champ Nom de la fiche élève. Les autres renseignements peuvent être complétés ensuite.
