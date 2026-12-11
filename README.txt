GSP DIVINE GRÂCE — V15

Une fiche = un document Firestore ; droits par rôle ; photos stockées à part ; mises à jour PWA corrigées.

MISE EN SERVICE (dans cet ordre)
1. Sur l'appareil à jour : Paramètres > sauvegarde JSON.
2. Demander à tous les utilisateurs de se connecter une dernière fois avec Internet, puis de fermer l'ancienne version (les saisies non synchronisées seraient perdues).
3. Publier firestore.rules (Firebase Console > Firestore > Règles).
4. Héberger ce dossier.
5. Le Fondateur se connecte EN PREMIER, avec Internet, et attend la fin du chargement : les données V14 sont copiées automatiquement (l'ancien document est conservé).
6. Les autres peuvent ensuite se connecter.

LIMITES
- Un enseignant peut modifier les notes et présences de toutes les classes.
- Deux reçus ou matricules créés au même instant, ou hors ligne, peuvent avoir le même numéro.
- Le journal d'activité est visible par tous les profils.
