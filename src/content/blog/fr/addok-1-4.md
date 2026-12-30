---
title: Addok 1.4 est disponible
description: Des résultats plus proches, des fautes de frappe mieux corrigées et 87 % de recherches en plus par minute. Ce qui change, avec les mesures.
date: 2026-12-30
author: Jérôme Desboeufs
---

Addok 1.4 trouve mieux les adresses autour d’une position, corrige plus de fautes de frappe et répond à presque deux fois plus de recherches sur la même machine. Quatre plugins ont aussi une nouvelle version.

Les chiffres de cet article comparent la 1.3.2 et la 1.4 sur toutes les adresses de France, celles de la Base Adresse Nationale.

## Les résultats proches d’abord

Une application peut donner une position à Addok : celle de l’utilisateur, ou le centre d’une carte. Quand un nom existe partout en France, la 1.3.2 renvoyait parfois une rue à l’autre bout du pays. Voici le premier résultat de chaque version :

| Recherche | Position | 1.3.2 | 1.4 |
|---|---|---|---|
| rue vic | Lyon | Grand Rue, Vic-la-Gardiole (265 km) | Rue Victor Hugo, Lyon (400 m) |
| rue de la m | Annecy | Rue de la M, Laurabuc (441 km) | Rue de la Minoterie, Annecy (3,5 km) |
| rue du moulin | Rodez | Rue du Moulin, Amiens (615 km) | Rue du Moulin, Olemps (1,9 km) |
| rue victor huggo | Nevers | Rue Victor Hugo, Tours (192 km) | Rue Victor Hugo, Garchizy (6,6 km) |

![Carte de France. Pour les quatre recherches du tableau, une ligne va de la position donnée au premier résultat de la 1.3.2, à une distance de 192 à 615 km. Ceux de la 1.4 sont tous à moins de 7 km.](../../../assets/blog/addok-1-4-map-fr.svg)

La différence se voit surtout pendant la frappe. Sur 1 182 noms de rues et de lieux-dits, le bon apparaît dans les cinq premiers résultats après 4 lettres en médiane, contre 9 auparavant. La 1.3.2 ne trouvait jamais 13 % de ces noms, même tapés en entier. La 1.4 les trouve tous.

![Courbes de la part des noms présents dans les cinq premiers résultats, selon le nombre de lettres tapées. La moitié des noms est trouvée après 4 lettres avec la 1.4, après 9 avec la 1.3.2. Après 20 lettres : 100 % avec la 1.4, 86 % avec la 1.3.2.](../../../assets/blog/addok-1-4-letters-fr.svg)

## Les noms courants et les fautes de frappe

« Rue de la Loire » n’est faite que de mots très fréquents. Sans la ville, la 1.3.2 répondait « Rue de la Flore », à Orléans. La 1.4 trouve des rues de la Loire.

Une faute est aussi corrigée quand les autres mots sont courants : « rue de tinseua » donne la Rue de Tinseau.

![Bonne réponse en premier résultat, avec la 1.3.2 puis la 1.4. Nom fait de mots très fréquents, sans la ville : 20 % puis 75 %. Nom avec une faute, sans la ville : 8 % puis 66 %. Nom avec une faute, autour d’une position : 9 % puis 90 %.](../../../assets/blog/addok-1-4-answers-fr.svg)

Ces cas sont choisis parce qu’ils sont difficiles. Avec le code postal, un nom mal tapé était déjà trouvé 97 fois sur 100.

Un cas recule : un nom très fréquent suivi d’un mot qui n’existe pas est trouvé 68 fois sur 100, contre 82 auparavant. Au total, sur 4 331 recherches dont la réponse est connue, la 1.4 trouve 473 adresses de plus et en perd 10.

## Le géocodage inverse jusqu’à 10 km

Pour trouver l’adresse la plus proche d’un point, la 1.3.2 ne regardait qu’à quelques centaines de mètres. Sur les hauts plateaux du Vercors, elle ne trouvait rien. La 1.4 donne l’adresse la plus proche, à 4 km. La distance maximale se règle dans la configuration ou à chaque requête.

![Schéma à l’échelle. Autour d’un point des hauts plateaux du Vercors, la 1.3.2 cherche à quelques centaines de mètres, où il n’y a aucune adresse. La 1.4 cherche jusqu’à 10 km et trouve la plus proche à 4 km.](../../../assets/blog/addok-1-4-reverse-fr.svg)

Si vous demandez plusieurs résultats, vous obtenez les numéros les plus proches, même dans une seule rue.

C’est aussi plus rapide : 0,7 ms en médiane pour l’adresse la plus proche, contre 2,8 ms.

## Presque deux fois plus de recherches

![Recherches par minute, avec la 1.3.2 puis la 1.4. 1 processus : 5 600 puis 8 300. 8 processus : 17 300 puis 32 400.](../../../assets/blog/addok-1-4-throughput-fr.svg)

Ce test rejoue des recherches variées, dont 40 % tapées lettre par lettre, sur un Mac M1 Pro avec Python 3.13 et Redis 8.10. Avec 8 processus, 99 % des réponses arrivent en moins de 61 ms, contre 378 ms avec la 1.3.2.

Les recherches les plus lentes gagnent le plus. Un nom mal tapé, sans la ville, prenait 135 ms en médiane. Il en prend maintenant 20.

Tout n’est pas plus rapide :

- une adresse complète et bien écrite prend toujours un peu moins de 5 ms ;
- autour d’une position, chaque lettre tapée demande souvent 1 à 5 ms de plus, car Addok y cherche davantage. Le test ci-dessus ne contient pas ces recherches : leur débit n’augmente pas.

Le [benchmark](/fr/docs/benchmarks/) est livré avec le code. Vous pouvez refaire ces mesures, ou le lancer sur vos propres données.

## En production

- **Redis** : la connexion peut être chiffrée (TLS), avec un utilisateur et un certificat client.
- **Healthcheck** : `/health` répond 503, avec la raison, quand les recherches ne peuvent pas fonctionner.
- **Résultats** : tous les processus renvoient les mêmes, dans le même ordre.
- **Filtres** : une recherche filtrée voit les documents qui viennent d’être importés.
- **Import** : un document sans coordonnées valides est refusé, sans arrêter l’import.
- **Versions** : Addok fonctionne avec Python 3.10 à 3.15, et Redis 7.2 ou plus récent.

## Les plugins

**[addok-france](https://github.com/addok/addok-france) 1.3.0** lit mieux les adresses françaises :

- il distingue le numéro du nom de la rue : « 7 iles montfermeil » trouve l’Avenue des 7 Iles, et « 12 4 vents » le numéro 12 d’un lieu-dit Les 4 Vents ;
- « 8 bis », « 8bis » et « 8 b » sont toujours le même numéro ;
- il connaît beaucoup plus de types de voies et de lieux, dont des noms basques, bretons, catalans, corses et occitans ;
- un code CEDEX ne pénalise plus la bonne ville.

**[addok-fr](https://github.com/addok/addok-fr) 1.2.0** utilise jusqu’à 84 Mo de mémoire en moins par processus.

**[addok-csv](https://github.com/addok/addok-csv) 1.2.0** répare les filtres, qui échouaient depuis Addok 1.3.1. Il accepte des fichiers de 10 Mo au lieu de 1, et cette limite se règle.

**[addok-sqlite-store](https://github.com/addok/addok-sqlite-store) 1.2.0** corrige l’import d’un fichier qui modifie ou supprime plusieurs documents : il échouait, ou ne se terminait jamais.

Les mesures de cet article utilisent les mêmes versions d’addok-fr et d’addok-france des deux côtés. Elles montrent donc les gains d’Addok seul.

## Mettre à jour

```bash
pip install --upgrade addok addok-fr addok-france
```

Il faut ensuite réindexer vos données : `addok reset`, puis votre import habituel. L’index prend environ 4 % de mémoire en plus dans Redis.

Les scores changent. Si votre application écarte les résultats sous un certain score, vérifiez ce seuil. Le [guide de migration](/fr/docs/upgrading-1.4/) donne tout ce qu’il faut contrôler.

Vous pouvez essayer la 1.4 sur la [page d’accueil](/fr/).

## Merci

Cette version s’appuie aussi sur le code et les issues d’autres contributeurs :

- **Code** : [@elfelli](https://github.com/elfelli) pour les numéros, les types de voies et les bâtiments dans addok-france, [@AlexGacon](https://github.com/AlexGacon) pour le healthcheck, [@EarvinKayonga](https://github.com/EarvinKayonga) pour la connexion à Redis, et [@cquest](https://github.com/cquest) pour une correction dans addok-france.
- **Issues** : [@AdrienVH-c2c](https://github.com/AdrienVH-c2c), [@batrox](https://github.com/batrox), [@blegros-exte](https://github.com/blegros-exte), [@cquest](https://github.com/cquest), [@davidbgk](https://github.com/davidbgk), [@frodrigo](https://github.com/frodrigo), [@mtournay](https://github.com/mtournay) et [@pjjmunier](https://github.com/pjjmunier).

Vos retours sont les bienvenus sur le [forum](https://forum.geocommuns.fr/c/adresses/addok-le-geocodeur/17) ou sur [GitHub](https://github.com/addok/addok/issues).
