// Saved hall arrangement from the 3D editor (floorplan3d_v2.html?edit=1).
// One key per edition ('2026', '2027'), written from the editor's
// "Изтегли файл" JSON: { items, added, stands, addedStands, segs, solids }.
// 2026-12-08: walls, glass, columns and added walls from the organizer's
// 2027 file (saved 14:21) — the building is the same in both editions, so
// both get them. Stand moves from that file were left out on purpose: the
// stands stay where they stood in 2026.
// 2026-12-15 (owner: "неадекватни продължения", "стакнати"): the lift-lobby
// north wall west of stand 5 was two 2 m walls on top of each other plus a 1.65 m
// piece sticking out into the foyer. Now one wall, flush with the lobby wall
// (x 81790..84250 mm, 350 mm thick like it); the piece and the double are gone.
// 2026-12-21 (owner, chosen over the no-move rule): stands 20-23 moved 1.06 m east,
// backs against the wall pillars, so the walkway behind them is gone. Their
// screens and roll-ups that faced that walkway now face the aisle (west).
(function () {
  var hall = {
 "items": {
  "table-20": { "x": 99336, "y": -21707, "rot": -90 },
  "table-22": { "x": 99336, "y": -27489, "rot": -90 },
  "roll-20": { "x": 100236, "y": -19794, "rot": -90 },
  "roll-23": { "x": 99450, "y": -29600, "rot": -90 },
  "table-23": { "x": 99280, "y": -31300, "rot": -90 },
  "add-wall-mxeryg51": {
   "x": 83020,
   "y": -22725,
   "params": {
    "w": 2460,
    "d": 350
   }
  }
 },
 "added": [
  {
   "id": "add-wall-vip1-lining2",
   "type": "wall",
   "params": { "w": 4350, "d": 40, "h": 3200 },
   "x": 39310,
   "y": -20225,
   "rot": 90
  },
  {
   "id": "add-wall-vip1-lining",
   "type": "wall",
   "params": { "w": 2700, "d": 40, "h": 3200 },
   "x": 38140,
   "y": -19400,
   "rot": 90
  },
  {
   "id": "add-wall-vip1-gap",
   "type": "wall",
   "params": { "w": 1030, "d": 150, "h": 3200 },
   "x": 39815,
   "y": -22525,
   "rot": 0
  },
  {
   "id": "add-wall-varna-gap2",
   "type": "wall",
   "params": { "w": 1740, "d": 400, "h": 3200 },
   "x": 92185,
   "y": -12048,
   "rot": 0
  },
  {
   "id": "add-wall-varna-gap",
   "type": "wall",
   "params": { "w": 1740, "d": 400, "h": 3200 },
   "x": 100195,
   "y": -12048,
   "rot": 0
  },
  {
   "id": "add-wall-mxeryg51",
   "type": "wall",
   "params": {
    "w": 2000,
    "d": 200,
    "h": 3200
   },
   "x": 83640,
   "y": -27708,
   "rot": 0
  }
 ],
 "segs": {
  "wall|86195,-17240,87445,-17240": {
   "del": true
  },
  "wall|87295,-17610,87445,-17610": {
   "del": true
  },
  "wall|87445,-17610,87445,-17240": {
   "del": true
  },
  "wall|86195,-17610,86195,-17240": {
   "del": true
  },
  "wall|84250,-17610,85295,-17610": {
   "del": true
  },
  "wall|85295,-17610,85295,-17240": {
   "del": true
  },
  "wall|90545,-21875,90995,-21875": {
   "del": true
  },
  "wall|60250,-18730,63485,-18730": {
   "a": [
    60250,
    -18780
   ],
   "b": [
    63485,
    -18780
   ]
  },
  "wall|59750,-18730,55675,-18730": {
   "a": [
    59750,
    -18780
   ],
   "b": [
    55675,
    -18780
   ]
  },
  "wall|55325,-18880,56230,-18880": {
   "a": [
    55325,
    -18930
   ],
   "b": [
    56230,
    -18930
   ]
  },
  "wall|55675,-18730,55675,-17450": {
   "del": true
  },
  "wall|55575,-17450,55575,-18880": {
   "del": true
  },
  "glaz|35825,-33738,35825,-33365": {
   "del": true
  },
  "glaz|35825,-35516,35825,-35138": {
   "del": true
  },
  "glaz|35860,-35516,35860,-35138": {
   "del": true
  },
  "glaz|35860,-33738,35860,-33365": {
   "a": [
    35860,
    -33638
   ],
   "b": [
    35860,
    -33265
   ],
   "del": true
  },
  "glaz|35895,-33738,35895,-33365": {
   "del": true
  },
  "glaz|35895,-35516,35895,-35138": {
   "del": true
  },
  "glaz|35895,-33738,35825,-33738": {
   "del": true
  },
  "glaz|35895,-35138,35825,-35138": {
   "del": true
  },
  "glaz|29950,-36625,29890,-36625": {
   "del": true
  },
  "glaz|33000,-36250,34140,-36250": {
   "a": [
    33000,
    -36300
   ],
   "b": [
    34140,
    -36300
   ],
   "del": true
  },
  "glaz|35350,-36250,34140,-36250": {
   "del": true
  },
  "glaz|34240,-36220,35250,-36220": {
   "del": true
  },
  "glaz|35350,-36190,34140,-36190": {
   "del": true
  },
  "glaz|35250,-36190,35250,-36250": {
   "del": true
  },
  "glaz|35250,-36250,35350,-36250": {
   "del": true
  },
  "glaz|35350,-36190,35350,-36250": {
   "del": true
  },
  "glaz|35350,-36190,35350,-36250+": {
   "del": true
  },
  "glaz|35350,-36250,35350,-36190": {
   "del": true
  },
  "glaz|33100,-36220,34040,-36220": {
   "del": true
  },
  "glaz|34140,-36190,33000,-36190": {
   "del": true
  },
  "glaz|31860,-36250,33000,-36250": {
   "a": [
    31910,
    -36250
   ],
   "b": [
    33050,
    -36250
   ],
   "del": true
  },
  "glaz|34140,-36190,34040,-36190": {
   "del": true
  },
  "glaz|34140,-36250,34240,-36250": {
   "del": true
  },
  "glaz|34240,-36190,34240,-36250": {
   "del": true
  },
  "glaz|34240,-36250,34240,-36190": {
   "del": true
  },
  "glaz|34140,-36190,34140,-36250": {
   "del": true
  },
  "glaz|34140,-36250,34140,-36190": {
   "del": true
  },
  "glaz|34040,-36190,34040,-36250": {
   "del": true
  },
  "glaz|33100,-36250,33100,-36190": {
   "del": true
  },
  "glaz|33100,-36190,33000,-36190": {
   "del": true
  },
  "glaz|33000,-36250,33000,-36190": {
   "del": true
  },
  "glaz|33000,-36190,33000,-36250": {
   "del": true
  },
  "glaz|31960,-36220,32900,-36220": {
   "del": true
  },
  "glaz|33000,-36190,31860,-36190": {
   "del": true
  },
  "glaz|33000,-36190,33000,-36250+": {
   "del": true
  },
  "glaz|32900,-36190,32900,-36250": {
   "del": true
  },
  "glaz|33000,-36190,32900,-36190": {
   "del": true
  },
  "glaz|31860,-36190,31860,-36250": {
   "del": true
  },
  "glaz|30650,-36250,31860,-36250": {
   "del": true
  },
  "glaz|31860,-36190,31860,-36250+": {
   "del": true
  },
  "glaz|31860,-36250,31860,-36190": {
   "del": true
  },
  "glaz|31960,-36250,31960,-36190": {
   "del": true
  },
  "glaz|31960,-36190,31860,-36190": {
   "del": true
  },
  "glaz|31760,-36220,30750,-36220": {
   "del": true
  },
  "glaz|30650,-36190,31860,-36190": {
   "del": true
  },
  "glaz|31860,-36190,31860,-36250++": {
   "del": true
  },
  "glaz|31860,-36250,31760,-36250": {
   "del": true
  },
  "glaz|31760,-36250,31760,-36190": {
   "del": true
  },
  "glaz|31760,-36190,31760,-36250": {
   "del": true
  },
  "glaz|30750,-36190,30750,-36250": {
   "del": true
  },
  "glaz|30750,-36250,30750,-36190": {
   "del": true
  },
  "glaz|30650,-36190,30650,-36250": {
   "del": true
  },
  "glaz|30650,-36250,30650,-36190": {
   "del": true
  },
  "glaz|30650,-36190,30650,-36250+": {
   "del": true
  },
  "glaz|30750,-36250,30650,-36250": {
   "del": true
  },
  "env|26775,3225,26775,-5725": {
   "del": true
  },
  "env|30250,-12417,30250,-13767": {
   "del": true
  },
  "env|30250,-13767,30375,-12546": {
   "del": true
  },
  "env|30850,-13767,30850,-12417": {
   "del": true
  },
  "env|30250,-13767,30850,-13767": {
   "del": true
  },
  "env|30375,-12546,30850,-12417": {
   "del": true
  },
  "env|29925,-5875,29925,-11825": {
   "del": true
  },
  "env|32651,-7564,32701,-7214": {
   "del": true
  },
  "env|32851,-7164,32851,-7564": {
   "del": true
  },
  "env|32651,-7164,32851,-7164": {
   "a": [
    32601,
    -7164
   ],
   "b": [
    32801,
    -7164
   ],
   "del": true
  },
  "env|32701,-7214,32851,-7164": {
   "del": true
  },
  "env|32851,-7564,32651,-7564": {
   "del": true
  },
  "env|37750,-5875,30000,-5875": {
   "del": true
  },
  "env|30000,-5875,29925,-5875": {
   "a": [
    30000,
    -5925
   ],
   "b": [
    29925,
    -5925
   ],
   "del": true
  },
  "wall|80175,-9950,83850,-9950": {
   "del": true
  },
  "wall|80175,-10250,81800,-10250": {
   "del": true
  },
  "wall|82175,-22900,82175,-22700": {
   "del": true
  }
 },
 "solids": {
  "col|72000,-18200": {
   "dx": 50,
   "dy": -1750,
   "sz": 4
  },
  "col|78000,-18200": {
   "dx": 50,
   "dy": -3750,
   "sz": 6.666666666666667
  }
 },
 "stands": {
  "20": { "x": 100550 },
  "21": { "x": 100550 },
  "22": { "x": 100550 },
  "23": { "x": 100550 }
 },
 "addedStands": []
};
  window.CX_LAYOUT = { '2026': hall, '2027': JSON.parse(JSON.stringify(hall)) };
})();
