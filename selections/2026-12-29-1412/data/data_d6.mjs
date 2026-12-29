// D6 欧洲平台销售榜（Cdiscount）数据池（v1.9.0 规则）——由 .d6_run/rows_final.json 自动生成，链接均为实抓
// 类目（法国偏好，取 Cdiscount 首页 Les incontournables）：Canapé convertible / Nourriture chien / LEGO
// 口径：真实浏览器 UI 点击 Meilleures ventes 排序（nav= 仅浏览器会话到达，未脚本构造、未翻页）；每类目榜单第一页；2026-12-29 快照
// 榜单代理三档：榜位≤10 或 评论≥50 → 入表+重点查看；不过门槛不入表；缺失打 /

export const RUN_TIME = "2026-12-29 14:12";
export const WINDOW = "2024-12-29 ~ 2026-12-29（近2年：产品上架时间未取得，全打 /）";
export const CATS = [
  ["Canapé convertible（沙发）", "https://www.cdiscount.com/maison/canape-canapes/canapes-convertibles/l-1170106.html"],
  ["Nourriture chien（狗粮）", "https://www.cdiscount.com/animalerie/chiens/nourriture-pour-chien/l-1621001.html"],
  ["LEGO（玩具/收藏拼搭）", "https://www.cdiscount.com/marques/r-lego.html"],
];

export const ROWS = [
  { rank: 1, title: "Canapé convertible express - AGATHE - Tissu Rouge - matelas 14cm - 175 x 100 x 87 cm", price: 789.99, priceOrig: 1187, rating: "4,8", avis: 20, judge200: "是", path: "/f-11701-bl0093ltbrbord.html", cat: "Canapé convertible" },
  { rank: 2, title: "Canapé convertible express - AGATHE - Tissu Bleu - matelas 14cm - 175 x 100 x 87 cm", price: 799.99, priceOrig: 1187, rating: "4,8", avis: 20, judge200: "是", path: "/f-11701-bl0093ltbrocean.html", cat: "Canapé convertible" },
  { rank: 3, title: "Canapé d'angle convertible réversible - 4/5 places - KELIO - Velours côtelé beige - 245 x 184 x 77/87cm", price: 789.99, priceOrig: 1109, rating: "4,3", avis: 301, judge200: "是", path: "/f-11701-kelioa138236.html", cat: "Canapé convertible" },
  { rank: 4, title: "Canapé d'angle convertible réversible - 4/5 places - KELIO - Tissu Anthracite/Gris - 3 tétières - 245 x 184 x ", price: 711.99, priceOrig: 1199, rating: "4,3", avis: 301, judge200: "是", path: "/f-11701-kelioa133444.html", cat: "Canapé convertible" },
  { rank: 5, title: "Canapé convertible express - MARIUS - Tissu Gris clair - matelas 14cm - 3 places", price: 699.99, priceOrig: 1088, rating: "4,6", avis: 130, judge200: "是", path: "/f-11701-bl0013ltmal83.html", cat: "Canapé convertible" },
  { rank: 6, title: "Plus responsableCanapé convertible express - 3 places - TOM - Velours côtelé beige - 185 x 100 x 87 cm", price: 749.99, priceOrig: null, rating: "4,6", avis: 27, judge200: "是", path: "/f-11701-tom3ltlinc3cd.html", cat: "Canapé convertible" },
  { rank: 7, title: "Plus responsableCanapé convertible express - MARIUS - Tissu Anthracite - matelas 14cm - 3 places", price: 729.99, priceOrig: null, rating: "4,6", avis: 130, judge200: "是", path: "/f-11701-bl0013ltmal94.html", cat: "Canapé convertible" },
  { rank: 8, title: "Canapé d'angle convertible réversible 4 places - Tissu gris - L 244 x P 151 x H 90 - HAMILTON - Fabriqué en Uk", price: 499.99, priceOrig: 891, rating: "4,3", avis: 772, judge200: "是", path: "/f-11701-hamiltonancvbl.html", cat: "Canapé convertible" },
  { rank: 9, title: "Canapé d'angle convertible réversible - 4/5 places - KELIO - Tissu Beige - 3 tétières - 245 x 184 x 77/87 cm", price: 749.99, priceOrig: 1199, rating: "4,3", avis: 301, judge200: "是", path: "/f-11701-kelioa133459.html", cat: "Canapé convertible" },
  { rank: 10, title: "Canapé d'angle convertible réversible - 4/5 places - KELIO - Tissu Gris - 3 tétières - 245 x 184 x 77/87 cm", price: 699.99, priceOrig: 1199, rating: "4,3", avis: 301, judge200: "是", path: "/f-11701-kelioa133453.html", cat: "Canapé convertible" },
  { rank: 1, title: "PRO PLAN Chien All Sizes Adult Light/Sterilised Agneau 14KG", price: 118.53, priceOrig: null, rating: "4,5", avis: 6, judge200: "否", path: "/f-162-pro1698809657837.html", cat: "Nourriture chien" },
  { rank: 2, title: "DOG CHOW Chien Sensitive Saumon 14KG", price: 49.79, priceOrig: null, rating: "4,7", avis: 23, judge200: "否", path: "/f-162-dog7613034488244.html", cat: "Nourriture chien" },
  { rank: 3, title: "PRO PLAN Chien Large Adult Robust Everyday Nutrition Poulet 14KG", price: 66.9, priceOrig: null, rating: "4,9", avis: 76, judge200: "否", path: "/f-162-pur7613035120426.html", cat: "Nourriture chien" },
  { rank: 4, title: "PRO PLAN Chien Medium Adult Sensitive Digestion Agneau 14KG", price: 74.9, priceOrig: null, rating: "4,6", avis: 136, judge200: "否", path: "/f-162-pro7613035214774.html", cat: "Nourriture chien" },
  { rank: 5, title: "PRO PLAN Chien All Sizes Adult Light/Sterilised Poulet 14KG", price: 72.9, priceOrig: null, rating: "4,6", avis: 116, judge200: "否", path: "/f-162-pur7613035122819.html", cat: "Nourriture chien" },
  { rank: 6, title: "PRO PLAN Chien Medium Adult Sensitive Skin Saumon 14KG", price: 74.9, priceOrig: null, rating: "4,6", avis: 286, judge200: "否", path: "/f-162-pur7613035120464.html", cat: "Nourriture chien" },
  { rank: 7, title: "PRO PLAN Chien Large Adult Robust Sensitive Skin Riche en Saumon - 14 KG - Croquettes pour chiens adultes de g", price: 80.39, priceOrig: null, rating: "4,5", avis: 41, judge200: "否", path: "/f-162-pro7613035417298.html", cat: "Nourriture chien" },
  { rank: 8, title: "PRO PLAN Medium Puppy Sensitive Digestion Riche en Agneau - 12 KG - Croquettes pour chiots", price: 70.04, priceOrig: null, rating: "4,8", avis: 91, judge200: "否", path: "/f-162-pro7613035214767.html", cat: "Nourriture chien" },
  { rank: 9, title: "vidaXL Nourriture sèche pour chiens Adult Sensitive Lamb & Rice 15 kg 170491Taille de l'animal : MoyenAge de l", price: 42.99, priceOrig: null, rating: "/", avis: "/", judge200: "否", path: "/f-162-vid8718475569305.html", cat: "Nourriture chien" },
  { rank: 10, title: "PRO PLAN Chien Small&Mini Adult Everyday Nutrition Poulet 14KG", price: 78.6, priceOrig: null, rating: "4,5", avis: 88, judge200: "否", path: "/f-162-pur7613035122314.html", cat: "Nourriture chien" },
  { rank: 12, title: "PRO PLAN Chien Medium Puppy Healthy Start Poulet 12KG", price: 56.99, priceOrig: 66.9, rating: "4,5", avis: 159, judge200: "否", path: "/f-162-pur7613035120402.html", cat: "Nourriture chien" },
  { rank: 1, title: "LEGO Jurassic World 76968 Exclu Cdiscount Les Fossiles de Dinosaures : le Tyrannosaurus Rex - Pour Adult", price: 189.99, priceOrig: null, rating: "4,9", avis: 361, judge200: "否", path: "/f-12083-lego76968.html", cat: "LEGO" },
  { rank: 2, title: "LEGO Ideas 21367 La Fusée de Tintin - Set de Construction Adulte - Maquette DIY - Cadeau", price: 114.99, priceOrig: 159.99, rating: "4,8", avis: 268, judge200: "否", path: "/f-12083-lego21367.html", cat: "LEGO" },
  { rank: 3, title: "LEGO Icons 11370 Stranger Things : la Maison Creel - Exclusivité Cdiscount - Set de Construction Adulte - Cade", price: 209.99, priceOrig: 279.99, rating: "4,5", avis: 319, judge200: "是", path: "/f-12083-lego11370.html", cat: "LEGO" },
  { rank: 4, title: "LEGO® 21330 Exclu Cdiscount Ideas Maman, J’ai Raté L’Avion ! Set pour Adultes, Maquette Maison Kevin McCallist", price: 379.99, priceOrig: null, rating: "4,8", avis: 522, judge200: "是", path: "/f-12083-leg5702017006178.html", cat: "LEGO" },
  { rank: 5, title: "LEGO Icons 72306 - Console PlayStation et Manette - Set Collector Gaming - Set pour Adulte - A partir de 18 an", price: 139.99, priceOrig: 159.99, rating: "4,8", avis: 94, judge200: "否", path: "/f-12083-lego72306.html", cat: "LEGO" },
  { rank: 6, title: "LEGO Star Wars 75461 Exclu Cdiscount Minifigurine de Dark Vador Grand Format 28cm de Haut - Jouet Collector dè", price: 74.99, priceOrig: 99.99, rating: "4,7", avis: 88, judge200: "否", path: "/f-12083-lego75461.html", cat: "LEGO" },
  { rank: 7, title: "LEGO® Architecture 21061 Notre-Dame de Paris - Set de Construction pour Adultes", price: 164.16, priceOrig: null, rating: "4,7", avis: 364, judge200: "否", path: "/f-12083-lego21061.html", cat: "LEGO" },
  { rank: 8, title: "LEGO® Icons 10360 Exclu Cdiscount L’aéronef de transport de navette", price: 179.99, priceOrig: null, rating: "4,5", avis: 127, judge200: "否", path: "/f-12083-lego10360.html", cat: "LEGO" },
  { rank: 9, title: "PromoLEGO Icons 11381 - Jaguar E-Type - Set de Construction pour Adulte - Maquette de Voiture4 /", price: 107.9, priceOrig: null, rating: "4,0", avis: 88, judge200: "否", path: "/f-12083-lego11381.html", cat: "LEGO" },
  { rank: 10, title: "LEGO Icons 11378 - Exclu Cdiscount - Avion de Ligne Douglas DC-3 de la PAN AM - Set Adulte - Maquette Rétro", price: 174.99, priceOrig: 219.99, rating: "4,7", avis: 84, judge200: "否", path: "/f-12083-lego11378.html", cat: "LEGO" },
  { rank: 11, title: "LEGO Harry Potter 76466 L’École des Sorciers – Édition Collector - Set DIY pour Adulte", price: 127.99, priceOrig: null, rating: "4,8", avis: 63, judge200: "否", path: "/f-12083-lego76466.html", cat: "LEGO" },
  { rank: 12, title: "LEGO Technic 42207 F1 Ferrari SF-24 - Voiture collector avec moteur V6 pour adulte", price: 164.99, priceOrig: null, rating: "4,7", avis: 180, judge200: "否", path: "/f-12083-lego42207.html", cat: "LEGO" },
];

export const EDGE = [
  { cat: "Canapé convertible（沙发）", rank: 11, title: "Canapé convertible express - 3 places - LINCOLN - Velours côtelé Beige - 175 x 100 x 87 cm - MONDO", price: 699.99, rating: "4,3", avis: 14, reason: "榜位>10 且评论<50 → 不过门槛" },
  { cat: "Canapé convertible（沙发）", rank: 12, title: "Camille - Canapé d'angle droit 5 places convertible avec têtières et coffre en velours texturé - Beige", price: 1199, rating: "4,9", avis: 25, reason: "榜位>10 且评论<50 → 不过门槛" },
  { cat: "Nourriture chien（狗粮）", rank: 11, title: "DOG CHOW Chien Complet/Classic Poulet 14KG", price: 75.49, rating: "4,9", avis: 16, reason: "榜位>10 且评论<50 → 不过门槛" },
];

export const GATES = [
  ["类目数（法国偏好，Cdiscount 首页 Les incontournables）", 3, "Canapé convertible（沙发）、Nourriture chien（狗粮）、LEGO（玩具/收藏拼搭）"],
  ["实抓候选卡/类目（榜单第一页）", "约 47~48", "真实浏览器 UI 点击 Meilleures ventes；nav= 仅浏览器会话到达，未脚本构造、未翻页（robots）"],
  ["入表（TOP10 + 榜位11~12 门槛特例）", 33, "沙发 10 + 狗粮 11 + LEGO 12，全部标「重点查看」"],
  ["不过门槛 → 边界对照", 3, "沙发 LINCOLN（14 评）、Camille（25 评）、狗粮 DOG CHOW Classic（16 评）"],
  ["榜位 13+ 未入表", 107, "留原始抓取数据（data/），按榜单 TOP10 口径不进主表"],
  ["窗口判定", "/", "产品上架时间未取得，全打 /（不臆补）"],
];
