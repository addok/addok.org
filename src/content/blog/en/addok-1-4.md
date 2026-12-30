---
title: Addok 1.4 is out
description: Closer results, better correction of typos and 87% more searches per minute. What changes, with the measurements.
date: 2026-12-30
author: Jérôme Desboeufs
---

Addok 1.4 is better at finding addresses around a position, corrects more typos, and answers nearly twice as many searches on the same machine. Four plugins also have a new version.

The figures in this article compare 1.3.2 and 1.4 on all the addresses in France, from the Base Adresse Nationale, the national address database.

## Nearby results first

An application can give a position to Addok: where the user is, or the center of a map. When a name exists all over France, 1.3.2 sometimes returned a street at the other end of the country. Here is the first result of each version:

| Search | Position | 1.3.2 | 1.4 |
|---|---|---|---|
| rue vic | Lyon | Grand Rue, Vic-la-Gardiole (265 km) | Rue Victor Hugo, Lyon (400 m) |
| rue de la m | Annecy | Rue de la M, Laurabuc (441 km) | Rue de la Minoterie, Annecy (3.5 km) |
| rue du moulin | Rodez | Rue du Moulin, Amiens (615 km) | Rue du Moulin, Olemps (1.9 km) |
| rue victor huggo | Nevers | Rue Victor Hugo, Tours (192 km) | Rue Victor Hugo, Garchizy (6.6 km) |

![Map of France. For the four searches of the table, a line goes from the position given to the first result of 1.3.2, 192 to 615 km away. Those of 1.4 are all less than 7 km away.](../../../assets/blog/addok-1-4-map-en.svg)

The difference shows most while someone is typing. Over 1,182 names of streets and localities, the right one is in the first five results after a median of 4 letters, instead of 9. 1.3.2 never found 13% of these names, even typed in full. 1.4 finds them all.

![Curves of the share of names that are in the first five results, by number of letters typed. Half of the names are found after 4 letters with 1.4, after 9 with 1.3.2. After 20 letters: 100% with 1.4, 86% with 1.3.2.](../../../assets/blog/addok-1-4-letters-en.svg)

## Common names and typos

“Rue de la Loire” is made only of very frequent words. Without the city, 1.3.2 answered “Rue de la Flore”, in Orléans. 1.4 finds streets named Rue de la Loire.

A typo is also corrected when the other words are common: “rue de tinseua” gives Rue de Tinseau.

![Right answer as the first result, with 1.3.2 then 1.4. Name made of very frequent words, without the city: 20% then 75%. Misspelled name, without the city: 8% then 66%. Misspelled name, around a position: 9% then 90%.](../../../assets/blog/addok-1-4-answers-en.svg)

These cases were chosen because they are difficult. With the postcode, a misspelled name was already found 97 times out of 100.

One case gets worse: a very frequent name followed by a word that does not exist is found 68 times out of 100, down from 82. Overall, over 4,331 searches whose answer is known, 1.4 finds 473 more addresses and loses 10.

## Reverse geocoding up to 10 km

To find the address nearest to a point, 1.3.2 only looked a few hundred meters around it. On the high plateaus of the Vercors, it found nothing. 1.4 gives the nearest address, 4 km away. The maximum distance can be set in the configuration or in each request.

![Diagram, to scale. Around a point of the Vercors high plateaus, 1.3.2 looks a few hundred meters away, where there is no address. 1.4 looks up to 10 km away and finds the nearest one at 4 km.](../../../assets/blog/addok-1-4-reverse-en.svg)

If you ask for several results, you get the nearest house numbers, even along a single street.

It is also faster: a median of 0.7 ms for the nearest address, instead of 2.8 ms.

## Nearly twice as many searches

![Searches per minute, with 1.3.2 then 1.4. 1 process: 5,600 then 8,300. 8 processes: 17,300 then 32,400.](../../../assets/blog/addok-1-4-throughput-en.svg)

This test replays a variety of searches, 40% of them typed letter by letter, on an M1 Pro Mac with Python 3.13 and Redis 8.10. With 8 processes, 99% of the answers arrive in under 61 ms, instead of 378 ms with 1.3.2.

The slowest searches gain the most. A misspelled name, without the city, took a median of 135 ms. It now takes 20.

Not everything is faster:

- a complete, well-written address still takes a little under 5 ms;
- around a position, each letter typed often takes 1 to 5 ms more, because Addok searches further. The test above does not include these searches: their throughput does not increase.

The [benchmark](/docs/benchmarks/) comes with the code. You can run these measurements again, or run it on your own data.

## In production

- **Redis**: the connection can be encrypted (TLS), with a user and a client certificate.
- **Health check**: `/health` answers 503, with the reason, when searches cannot work.
- **Results**: every process returns the same ones, in the same order.
- **Filters**: a filtered search sees the documents that were just imported.
- **Import**: a document without valid coordinates is refused, and the import goes on.
- **Versions**: Addok runs on Python 3.10 to 3.15, with Redis 7.2 or later.

## The plugins

**[addok-france](https://github.com/addok/addok-france) 1.3.0** reads French addresses better:

- it tells the house number from the name of the street: “7 iles montfermeil” finds Avenue des 7 Iles, and “12 4 vents” finds number 12 of a locality named Les 4 Vents;
- “8 bis”, “8bis” and “8 b” are always the same house number;
- it knows many more types of streets and places, including Basque, Breton, Catalan, Corsican and Occitan names;
- a CEDEX code, used for business mail, no longer lowers the score of the right city.

**[addok-fr](https://github.com/addok/addok-fr) 1.2.0** uses up to 84 MB less memory per process.

**[addok-csv](https://github.com/addok/addok-csv) 1.2.0** fixes filters, which had been failing since Addok 1.3.1. It accepts files of 10 MB instead of 1, and this limit can be changed.

**[addok-sqlite-store](https://github.com/addok/addok-sqlite-store) 1.2.0** fixes the import of a file that updates or deletes several documents: it failed, or never ended.

The measurements in this article use the same versions of addok-fr and addok-france on both sides. They show what Addok alone gains.

## Upgrading

```bash
pip install --upgrade addok addok-fr addok-france
```

Then your data must be indexed again: `addok reset`, followed by your usual import. The index takes about 4% more memory in Redis.

The scores change. If your application leaves out the results below some score, check this value. The [upgrade guide](/docs/upgrading-1.4/) lists everything to check.

You can try 1.4 on the [home page](/).

## Thanks

This version also builds on the code and the issues of other contributors:

- **Code**: [@elfelli](https://github.com/elfelli) for the house numbers, the types of streets and the buildings in addok-france, [@AlexGacon](https://github.com/AlexGacon) for the health check, [@EarvinKayonga](https://github.com/EarvinKayonga) for the connection to Redis, and [@cquest](https://github.com/cquest) for a fix in addok-france.
- **Issues**: [@AdrienVH-c2c](https://github.com/AdrienVH-c2c), [@batrox](https://github.com/batrox), [@blegros-exte](https://github.com/blegros-exte), [@cquest](https://github.com/cquest), [@davidbgk](https://github.com/davidbgk), [@frodrigo](https://github.com/frodrigo), [@mtournay](https://github.com/mtournay) and [@pjjmunier](https://github.com/pjjmunier).

Feedback is welcome on the [forum](https://forum.geocommuns.fr/c/adresses/addok-le-geocodeur/17), in French, or on [GitHub](https://github.com/addok/addok/issues).
