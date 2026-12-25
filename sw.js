/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "de447be332e4";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "gti9F4VUT1pknaKI_cA_c";
const COMPILEE_LE = "2026-12-25T13:42:37.841Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"80e549010443","/mon-atelier/404/":"80e549010443","/mon-atelier/__next.__PAGE__.txt":"1532f5be0e12","/mon-atelier/__next._tree.txt":"2c43b4e8383a","/mon-atelier/_next/static/chunks/00652ot0wo91_.js":"7061902c6e2e","/mon-atelier/_next/static/chunks/00ki0xpzetc2p.js":"3e077ed7bd12","/mon-atelier/_next/static/chunks/02y0ejr3bz02e.js":"57784996c57c","/mon-atelier/_next/static/chunks/04mz11-_fx7nm.js":"8cfbca3d46ee","/mon-atelier/_next/static/chunks/08-mnxpp9y6b2.js":"17ecd513dfd2","/mon-atelier/_next/static/chunks/08e3mfav25mrm.js":"2b6c6108d52a","/mon-atelier/_next/static/chunks/08tequr6_11zq.js":"2bd48b3498c3","/mon-atelier/_next/static/chunks/0a2ca_box00ao.js":"a66faccc7247","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0bc1te0ygkong.js":"5c40703625b2","/mon-atelier/_next/static/chunks/0bst_u458qhzv.js":"78d56088dd2d","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0czxshn0z2_um.js":"9aafbfc156ed","/mon-atelier/_next/static/chunks/0g3vb7f6faav6.js":"2b863fa17d93","/mon-atelier/_next/static/chunks/0g_pi7xd0z1q4.js":"6bd3ac9e461e","/mon-atelier/_next/static/chunks/0i6ubr0z83tec.js":"c7ab43c4b877","/mon-atelier/_next/static/chunks/0idkxltkand84.css":"59111b7b3733","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0k5rm4t80ei_d.js":"1cd91f34c235","/mon-atelier/_next/static/chunks/0ke46cutzpbd_.js":"14a39f5e68fe","/mon-atelier/_next/static/chunks/0kgip4uxa99bj.js":"ee3680d0f34e","/mon-atelier/_next/static/chunks/0khfzz96-321i.js":"587d67e89b64","/mon-atelier/_next/static/chunks/0kut64sz9rn3r.js":"233c805c9127","/mon-atelier/_next/static/chunks/0qqi9chmrs8dr.js":"db15597fab54","/mon-atelier/_next/static/chunks/0ru0yw_s3g235.js":"bf88703f4e10","/mon-atelier/_next/static/chunks/0tyfg_qn-sxww.js":"cc363ad4f286","/mon-atelier/_next/static/chunks/0vkf3mt4s-n63.js":"4429d732aad3","/mon-atelier/_next/static/chunks/0y4_iocu7r8vx.js":"41d1e277e8b5","/mon-atelier/_next/static/chunks/0yl36k04vl_tl.js":"38ab797bce74","/mon-atelier/_next/static/chunks/1-ahm-wesxrjd.js":"2273b01895a9","/mon-atelier/_next/static/chunks/13-jw_uckdjmw.js":"417d8a3f30d0","/mon-atelier/_next/static/chunks/13429na5xac-j.js":"6204ac48783b","/mon-atelier/_next/static/chunks/15gb1g7j7ugac.js":"deab7f52ca76","/mon-atelier/_next/static/chunks/15lst1l66u3p7.js":"b9aa828d4369","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/16ol9nav1wdb6.js":"e648c1e6a030","/mon-atelier/_next/static/chunks/1cgrpwmg1dx_w.js":"720d5210c74d","/mon-atelier/_next/static/chunks/1e7d4iff5706v.js":"72ec6b374d59","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1g84jjl_kz4q-.js":"ebff19fd1fdf","/mon-atelier/_next/static/chunks/1kwdpe_owy1es.js":"f986fd2dfde9","/mon-atelier/_next/static/chunks/1n-ntw75nbe0r.js":"bb022050b044","/mon-atelier/_next/static/chunks/1pyw4f9utk7s8.js":"bcd6e84ebae8","/mon-atelier/_next/static/chunks/1s2indjdvnec0.js":"1c9306ae3b18","/mon-atelier/_next/static/chunks/1sy7y3mx-4wq_.js":"f14a888263b6","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1zjc4qedb7ylh.js":"b93c196d1604","/mon-atelier/_next/static/chunks/1zyhqj7fbq67l.js":"8fb0836a1e1e","/mon-atelier/_next/static/chunks/2--vj_kwa_q4e.js":"cd2f0717593f","/mon-atelier/_next/static/chunks/2-mw9x7vii0ml.js":"0ede6966ba56","/mon-atelier/_next/static/chunks/20poxgpo7tcn6.js":"3b3b95b0e950","/mon-atelier/_next/static/chunks/20xlpt30172ua.js":"14afc8b4efef","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/239jlr68b_tha.js":"4e8fd9c1061d","/mon-atelier/_next/static/chunks/29eay9fthrkh1.js":"c2102c842756","/mon-atelier/_next/static/chunks/29jfxarsqqtbt.js":"595e904c895d","/mon-atelier/_next/static/chunks/2asdv8s4fn6s0.js":"a58353ed98e7","/mon-atelier/_next/static/chunks/2d-7o6guerkos.js":"b7b15364fe6e","/mon-atelier/_next/static/chunks/2e7dza35e7_nu.js":"28ef471347fb","/mon-atelier/_next/static/chunks/2f_t_e202ln6-.js":"e49cb769a499","/mon-atelier/_next/static/chunks/2h24ta76sylnk.js":"107774165bb3","/mon-atelier/_next/static/chunks/2nrr31eb00b8v.js":"089449e3b1da","/mon-atelier/_next/static/chunks/2nvzjosp3rkgm.js":"49dcb32990b5","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2o5c9j8fen-2s.js":"9192540e6134","/mon-atelier/_next/static/chunks/2onmdyluwr785.js":"f02227a562c6","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2qrs5f_4635se.js":"28659ee94e29","/mon-atelier/_next/static/chunks/2sqw-5x3n04oi.js":"adfad1de7777","/mon-atelier/_next/static/chunks/2uxvuehu4ovfa.js":"00cd2155c13d","/mon-atelier/_next/static/chunks/2y0tpo5ri88y-.js":"cea5ce533af3","/mon-atelier/_next/static/chunks/2yq5m99f0-y78.js":"f8e9ba34cf27","/mon-atelier/_next/static/chunks/3-buj-uof5bwp.js":"ebd56ec1133d","/mon-atelier/_next/static/chunks/3037emcbdl64o.js":"9c657700d9d5","/mon-atelier/_next/static/chunks/33fnrdf7j9wl-.js":"f8b04ded88bc","/mon-atelier/_next/static/chunks/359veqpmob6f_.js":"3bad448c01d1","/mon-atelier/_next/static/chunks/35h64zxx8y7iz.js":"c14330670485","/mon-atelier/_next/static/chunks/3718d6qhmlsnr.js":"b587ceaabe30","/mon-atelier/_next/static/chunks/3__0vnxh5oozr.js":"21628be577d0","/mon-atelier/_next/static/chunks/3_a_vd4mywo78.js":"1fe99aa70264","/mon-atelier/_next/static/chunks/3a6djlgdyp0_w.js":"b242d32d98fb","/mon-atelier/_next/static/chunks/3bu9dwj6znte7.js":"cbd166e37883","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3fu1ctwivhn_o.js":"587fbb57968d","/mon-atelier/_next/static/chunks/3i-9u90uhxwqy.js":"2a7c11d1d3c8","/mon-atelier/_next/static/chunks/3i0j0728q3lh7.js":"06b622c9e8c5","/mon-atelier/_next/static/chunks/3k2qdqni-bwx_.js":"0d85455f9ab6","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3ptfw8allin77.js":"6b9d6706304a","/mon-atelier/_next/static/chunks/3qk99w3i49toh.js":"c367b77b08d5","/mon-atelier/_next/static/chunks/3r6pxri8hixt7.js":"fdfb48a447fd","/mon-atelier/_next/static/chunks/3ve-99l3r74jr.js":"54a94a9de166","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/3ype7ebkhu0hf.js":"7a7f086feb6f","/mon-atelier/_next/static/chunks/4098dx565kqvk.js":"45b4b51c595d","/mon-atelier/_next/static/chunks/413qod27he_-v.js":"4a6ee7e4ac64","/mon-atelier/_next/static/chunks/425uce7rsstjy.js":"351129c2b6a2","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/gti9F4VUT1pknaKI_cA_c/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/gti9F4VUT1pknaKI_cA_c/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/gti9F4VUT1pknaKI_cA_c/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"1773b0895244","/mon-atelier/_not-found/__next._tree.txt":"516cb228925e","/mon-atelier/_not-found/":"80e549010443","/mon-atelier/_not-found/index.txt":"38ff7bee8063","/mon-atelier/dessert/__next._tree.txt":"5bb8e8401590","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"2fbc44c5d610","/mon-atelier/dessert/bilan/__next._tree.txt":"8e571f624a4b","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"ac682eeead44","/mon-atelier/dessert/bilan/":"456b36c62837","/mon-atelier/dessert/bilan/index.txt":"ade26bc314c1","/mon-atelier/dessert/comprendre/__next._tree.txt":"7309115bf2b7","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"fb4ad94383e9","/mon-atelier/dessert/comprendre/":"7d0d9c6d8990","/mon-atelier/dessert/comprendre/index.txt":"eb37214284a3","/mon-atelier/dessert/courses/__next._tree.txt":"65a889565a84","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"b6fc9232b74a","/mon-atelier/dessert/courses/":"b2396e9b2dfa","/mon-atelier/dessert/courses/index.txt":"ad7dcbe67cf4","/mon-atelier/dessert/cout/__next._tree.txt":"ed099eab95a2","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"1caa109dd173","/mon-atelier/dessert/cout/":"e1c37dfcc957","/mon-atelier/dessert/cout/index.txt":"8a982690375b","/mon-atelier/dessert/cuisine/__next._tree.txt":"e669a031c5a7","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"9a4d566d782c","/mon-atelier/dessert/cuisine/":"bb013a34817e","/mon-atelier/dessert/cuisine/index.txt":"381316ed430e","/mon-atelier/dessert/":"7869baffb88d","/mon-atelier/dessert/index.txt":"7c0d98c8e38c","/mon-atelier/dessert/planning/__next._tree.txt":"bf814e4cd219","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"5430a9df83c0","/mon-atelier/dessert/planning/":"0f6972a125f7","/mon-atelier/dessert/planning/index.txt":"c8adeb2c3e4f","/mon-atelier/dessert/quantites/__next._tree.txt":"ec786af8def1","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"4d222e146b8f","/mon-atelier/dessert/quantites/":"27ad2c77a15b","/mon-atelier/dessert/quantites/index.txt":"6f67eca5f55e","/mon-atelier/formateur/__next._tree.txt":"43e7a46bf5f6","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"da01ecb3030d","/mon-atelier/formateur/":"3de87b2c239d","/mon-atelier/formateur/index.txt":"8a29a708ff95","/mon-atelier/four/__next._tree.txt":"0226b9c6693f","/mon-atelier/four/__next.four.__PAGE__.txt":"2c169b9c2d9d","/mon-atelier/four/":"42c1fbfcbc1c","/mon-atelier/four/index.txt":"a327296bf0b2","/mon-atelier/":"de836bd9826b","/mon-atelier/index.txt":"1190d30120d9","/mon-atelier/livre/__next._tree.txt":"60105a01dc42","/mon-atelier/livre/__next.livre.__PAGE__.txt":"469848b06856","/mon-atelier/livre/ajouter/__next._tree.txt":"31c671571d91","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"68594fadc24c","/mon-atelier/livre/ajouter/":"dc1beb15f7e7","/mon-atelier/livre/ajouter/index.txt":"6ef6342def93","/mon-atelier/livre/fiche/__next._tree.txt":"abc63e71b324","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"7d64521d6297","/mon-atelier/livre/fiche/":"3e1a16653b91","/mon-atelier/livre/fiche/index.txt":"a8864c417b13","/mon-atelier/livre/":"e26c5936d8e6","/mon-atelier/livre/index.txt":"d55d8321359d","/mon-atelier/livre/lire/__next._tree.txt":"eeb2157f9544","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"b7f94dcfbda0","/mon-atelier/livre/lire/":"7f1b402c112a","/mon-atelier/livre/lire/index.txt":"d5e5dc41f242","/mon-atelier/materiel/__next._tree.txt":"acd1b395e768","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"7c4d6fa058c8","/mon-atelier/materiel/":"8a054f913c94","/mon-atelier/materiel/index.txt":"9dd54cef27ce","/mon-atelier/moi/__next._tree.txt":"4da4a09fa325","/mon-atelier/moi/__next.moi.__PAGE__.txt":"2404ec9ee16d","/mon-atelier/moi/":"e32c4bde6a91","/mon-atelier/moi/index.txt":"28165005387c","/mon-atelier/outils/__next._tree.txt":"6e164d67343f","/mon-atelier/outils/__next.outils.__PAGE__.txt":"25359f570d62","/mon-atelier/outils/chocolats/__next._tree.txt":"3184494c0800","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"978e22182661","/mon-atelier/outils/chocolats/":"579062212cb7","/mon-atelier/outils/chocolats/index.txt":"aba36184aa12","/mon-atelier/outils/compositions/__next._tree.txt":"85df026bbfb4","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"75792c7e0dd4","/mon-atelier/outils/compositions/":"67e9682656a6","/mon-atelier/outils/compositions/index.txt":"1971d6ce06bd","/mon-atelier/outils/coupe/__next._tree.txt":"653fde22b779","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"0d6e9959c61f","/mon-atelier/outils/coupe/":"1d138bf01ed5","/mon-atelier/outils/coupe/index.txt":"45e3fd765e76","/mon-atelier/outils/echelle/__next._tree.txt":"ff421ca17b9f","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"a4920b1cb89c","/mon-atelier/outils/echelle/":"e94ad1436e04","/mon-atelier/outils/echelle/index.txt":"d429e48fb453","/mon-atelier/outils/ganache-montee/__next._tree.txt":"9d95909c5410","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"bc9c58efb69e","/mon-atelier/outils/ganache-montee/":"b01a3e69d37a","/mon-atelier/outils/ganache-montee/index.txt":"8fb6dd635f5b","/mon-atelier/outils/ganache/__next._tree.txt":"00c29700ba11","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"ed82d0d86289","/mon-atelier/outils/ganache/":"f4f1363777c8","/mon-atelier/outils/ganache/index.txt":"50719d27de26","/mon-atelier/outils/gelatine/__next._tree.txt":"2676d4c7052f","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"7cb8bcfac7d7","/mon-atelier/outils/gelatine/":"4ea115db10c1","/mon-atelier/outils/gelatine/index.txt":"dec42c5283c4","/mon-atelier/outils/":"cf6d57646453","/mon-atelier/outils/index.txt":"fc2839221c59","/mon-atelier/outils/moule/__next._tree.txt":"2c1ef4b4fb3b","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"508dd0bec515","/mon-atelier/outils/moule/":"7ef423dea12f","/mon-atelier/outils/moule/index.txt":"05167a1a0cb4","/mon-atelier/outils/saveurs/__next._tree.txt":"d9ccc7065e5e","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"c51909ff6bc8","/mon-atelier/outils/saveurs/":"82f1639a7575","/mon-atelier/outils/saveurs/index.txt":"f24b75df204e","/mon-atelier/outils/substitutions/__next._tree.txt":"50e229fdb9cc","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"373e63b168fb","/mon-atelier/outils/substitutions/":"9e9945abe777","/mon-atelier/outils/substitutions/index.txt":"6056915cfc16","/mon-atelier/outils/sur-mesure/__next._tree.txt":"6300c723e291","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"647047f56f5a","/mon-atelier/outils/sur-mesure/":"22c255e7e70d","/mon-atelier/outils/sur-mesure/index.txt":"aace75a78c96","/mon-atelier/placard/__next._tree.txt":"d5c0ae0ba491","/mon-atelier/placard/__next.placard.__PAGE__.txt":"c715f924cc5a","/mon-atelier/placard/":"9e668765fdde","/mon-atelier/placard/index.txt":"a3606294979e","/mon-atelier/planning/__next._tree.txt":"001be5b86b5d","/mon-atelier/planning/__next.planning.__PAGE__.txt":"e9c7f1ef68b8","/mon-atelier/planning/":"32bcbdfec754","/mon-atelier/planning/index.txt":"8e6bfe1703d5","/mon-atelier/prix/__next._tree.txt":"d300b06db636","/mon-atelier/prix/__next.prix.__PAGE__.txt":"5e62945d5da3","/mon-atelier/prix/":"dd55d791513a","/mon-atelier/prix/index.txt":"bbc54f030354","/mon-atelier/progression/__next._tree.txt":"a87c471899e1","/mon-atelier/progression/__next.progression.__PAGE__.txt":"cc4eb6ae1513","/mon-atelier/progression/comparer/__next._tree.txt":"9046d0848c29","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"c5d53bd79543","/mon-atelier/progression/comparer/":"1662a742bf25","/mon-atelier/progression/comparer/index.txt":"2171d7e28641","/mon-atelier/progression/":"d3bddf8023df","/mon-atelier/progression/index.txt":"b8e7645f8379","/mon-atelier/progression/passeport/__next._tree.txt":"16ab44545ab4","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"0374e64c0526","/mon-atelier/progression/passeport/":"a18bccee225b","/mon-atelier/progression/passeport/index.txt":"ba27a254c3c2","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"ddc126109817","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"c99523a9013c","/mon-atelier/r/buche-framboise-sesame-noir/":"84209e51fa62","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"c6e6da4548c3","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"9a5137f84ee0","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"d5c62e8a3e5d","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"eff7ac21225a","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"b0cf4d18054a","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"712a8cea766a","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"4f50ed1beb22","/mon-atelier/r/buche-vanille-dulcey-pecan/":"810d59272dde","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"b205adba5882","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"be94bdd6b326","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"19cc9868d312","/mon-atelier/r/charlotte-framboise-pistache/":"a53104c2f4c5","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"1476b399319b","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"34c2242758be","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"22dfa8b660bb","/mon-atelier/r/ganache-chocolat-noir-65/":"eac6f8e2a9fe","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"80af286b046a","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"16b8a84e1edb","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"88409b288bbc","/mon-atelier/r/macarons-meringue-italienne/":"dc71d3695de9","/mon-atelier/r/macarons-meringue-italienne/index.txt":"3f8ae646d298","/mon-atelier/r/madeleines/__next._tree.txt":"a5a848141773","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"60494701dbba","/mon-atelier/r/madeleines/":"3d653ebb331a","/mon-atelier/r/madeleines/index.txt":"3a495a3df8cd","/mon-atelier/r/paris-brest/__next._tree.txt":"00dd8955e684","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"a228a297ed42","/mon-atelier/r/paris-brest/":"679dccaf65ef","/mon-atelier/r/paris-brest/index.txt":"2c0765ae4b41","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"b63f4bc7cef1","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"f27edeb8bb94","/mon-atelier/r/pate-sucree-amande/":"6fd90e10173e","/mon-atelier/r/pate-sucree-amande/index.txt":"97a308bf9081","/mon-atelier/r/pate-sucree/__next._tree.txt":"4181018e09e9","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"de59c6159a9c","/mon-atelier/r/pate-sucree/":"f193c07c4875","/mon-atelier/r/pate-sucree/index.txt":"af1c6d9f4e1f","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"8c4a2a88ab64","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"923e9ab59aee","/mon-atelier/r/tartelette-3-citrons/":"3be267745766","/mon-atelier/r/tartelette-3-citrons/index.txt":"ed4990833f89","/mon-atelier/rates/__next._tree.txt":"013e16486899","/mon-atelier/rates/__next.rates.__PAGE__.txt":"558a4468647c","/mon-atelier/rates/":"7636b2a81713","/mon-atelier/rates/index.txt":"349a16b2c391","/mon-atelier/recettes/__next._tree.txt":"f5bd9116016c","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"7311e348908c","/mon-atelier/recettes/cout/__next._tree.txt":"6f74fc34ba7e","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"8ca2866a2ee5","/mon-atelier/recettes/cout/":"73cfe97ac12f","/mon-atelier/recettes/cout/index.txt":"feef32a4efb4","/mon-atelier/recettes/fiche/__next._tree.txt":"948bb5969fd1","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"c473a53fceb0","/mon-atelier/recettes/fiche/":"2cd4ecfc5425","/mon-atelier/recettes/fiche/index.txt":"251783d35589","/mon-atelier/recettes/":"4335b9c0f5e3","/mon-atelier/recettes/index.txt":"17f15702c4fa","/mon-atelier/recettes/modifier/__next._tree.txt":"3e0da7d3ba01","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"c99aece8e20c","/mon-atelier/recettes/modifier/":"5634a8ef3161","/mon-atelier/recettes/modifier/index.txt":"6337c8c3623d","/mon-atelier/recettes/nouvelle/__next._tree.txt":"ba8de8e24562","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"ec8f9570956c","/mon-atelier/recettes/nouvelle/":"d790cd3c7b8f","/mon-atelier/recettes/nouvelle/index.txt":"16ebf8af9a35","/mon-atelier/recettes/scanner/__next._tree.txt":"2b5ceabc865e","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"48103ca1c6f2","/mon-atelier/recettes/scanner/":"adbc9e059cf9","/mon-atelier/recettes/scanner/index.txt":"469fba558071","/mon-atelier/recherche/__next._tree.txt":"3e081516f9de","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"5c2c5bed49e1","/mon-atelier/recherche/":"003cd40b0273","/mon-atelier/recherche/index.txt":"11a9234df2d4","/mon-atelier/reglages/__next._tree.txt":"e441da024c23","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"8380689fd649","/mon-atelier/reglages/":"cdbbe9845cf8","/mon-atelier/reglages/index.txt":"1dc2e8bf8af9","/mon-atelier/restes/__next._tree.txt":"57dacfb35ed3","/mon-atelier/restes/__next.restes.__PAGE__.txt":"59fd09b65d12","/mon-atelier/restes/":"19f53e12d7a6","/mon-atelier/restes/index.txt":"fe49fc94ecc7"};
const FACULTATIFS = {"/mon-atelier/favicon.ico":"c28fdd2a4f31","/mon-atelier/icones/apple-touch-icon.png":"fd184bb88b40","/mon-atelier/icones/icone-192.png":"df964dc43187","/mon-atelier/icones/icone-512.png":"61bd68b452af","/mon-atelier/icones/icone-masquable-512.png":"5e4b1da3ea5f","/mon-atelier/manifest.webmanifest":"5b306d994e04","/mon-atelier/photos/atelier-entremets-matcha-framboise-c.webp":"f4cdfedd0d73","/mon-atelier/photos/atelier-entremets-matcha-framboise-v.webp":"143b81364fb2","/mon-atelier/photos/atelier-entremets-matcha-framboise.webp":"de1d9f991d58","/mon-atelier/photos/atelier-tartelette-mojito-c.webp":"e496bca6f58c","/mon-atelier/photos/atelier-tartelette-mojito-v.webp":"e8363233b639","/mon-atelier/photos/atelier-tartelette-mojito.webp":"0c440f20af14","/mon-atelier/photos/buche-buche-citron-et-miel-c.webp":"c19dccd5d46c","/mon-atelier/photos/buche-buche-citron-et-miel-coupe.webp":"5b1c387990a9","/mon-atelier/photos/buche-buche-citron-et-miel-v.webp":"13131086aac5","/mon-atelier/photos/buche-buche-citron-et-miel.webp":"59fcea074be8","/mon-atelier/photos/buche-buche-des-tropiques-c.webp":"7933d2fe7ddb","/mon-atelier/photos/buche-buche-des-tropiques-coupe.webp":"3c4a318acb28","/mon-atelier/photos/buche-buche-des-tropiques-v.webp":"5d7fd28abe51","/mon-atelier/photos/buche-buche-des-tropiques.webp":"4b9bfcc1135c","/mon-atelier/photos/buche-buche-facon-pain-depices-c.webp":"aa33ec411196","/mon-atelier/photos/buche-buche-facon-pain-depices-coupe.webp":"1e339c4665d4","/mon-atelier/photos/buche-buche-facon-pain-depices-v.webp":"47a8d7d9a72b","/mon-atelier/photos/buche-buche-facon-pain-depices.webp":"8bc83add2842","/mon-atelier/photos/buche-buche-facon-snickers-c.webp":"b322ac2ba728","/mon-atelier/photos/buche-buche-facon-snickers-coupe.webp":"720f17907487","/mon-atelier/photos/buche-buche-facon-snickers-v.webp":"9329bf8ef414","/mon-atelier/photos/buche-buche-facon-snickers.webp":"eba35e2e5598","/mon-atelier/photos/buche-buche-noisette-intense-c.webp":"0544446b401e","/mon-atelier/photos/buche-buche-noisette-intense-coupe.webp":"fae173b558d7","/mon-atelier/photos/buche-buche-noisette-intense-v.webp":"2d5a285fbc1e","/mon-atelier/photos/buche-buche-noisette-intense.webp":"06f96f49bd5b","/mon-atelier/photos/buche-buche-pistache-fleur-doranger-c.webp":"74fc05286839","/mon-atelier/photos/buche-buche-pistache-fleur-doranger-coupe.webp":"e9eb7cf3f343","/mon-atelier/photos/buche-buche-pistache-fleur-doranger-v.webp":"3ed7479da1fe","/mon-atelier/photos/buche-buche-pistache-fleur-doranger.webp":"8d67b73ef32e","/mon-atelier/photos/buche-buche-rose-framboise-et-citron-c.webp":"d3c070cc30c0","/mon-atelier/photos/buche-buche-rose-framboise-et-citron-v.webp":"1fe4312aeb00","/mon-atelier/photos/buche-buche-rose-framboise-et-citron.webp":"ef71055d3c71","/mon-atelier/photos/cookie-le-cookie-aux-pepites-de-chocolat-c.webp":"0191099e6c81","/mon-atelier/photos/cookie-le-cookie-aux-pepites-de-chocolat-v.webp":"4a3f3de36dc9","/mon-atelier/photos/cookie-le-cookie-aux-pepites-de-chocolat.webp":"2760f20cff0c","/mon-atelier/photos/cookie-le-cookie-cacahuete-c.webp":"504dea934077","/mon-atelier/photos/cookie-le-cookie-cacahuete-v.webp":"be3c5edd9bb5","/mon-atelier/photos/cookie-le-cookie-cacahuete.webp":"da41169a0b01","/mon-atelier/photos/cookie-le-cookie-framboise-c.webp":"929693dd7a13","/mon-atelier/photos/cookie-le-cookie-framboise-v.webp":"ed8f552ac947","/mon-atelier/photos/cookie-le-cookie-framboise.webp":"190be2cebdc4","/mon-atelier/photos/macaron-signature-citron-c.webp":"167fad132766","/mon-atelier/photos/macaron-signature-citron-v.webp":"b7f93e65c3d9","/mon-atelier/photos/macaron-signature-citron.webp":"25f34ba584b4","/mon-atelier/photos/macaron-signature-mojito-c.webp":"54faabba9147","/mon-atelier/photos/macaron-signature-mojito-v.webp":"417fda574681","/mon-atelier/photos/macaron-signature-mojito.webp":"1034687cd359","/mon-atelier/photos/macaron-signature-noisette-c.webp":"688d8964e730","/mon-atelier/photos/macaron-signature-noisette-v.webp":"e99ef507630f","/mon-atelier/photos/macaron-signature-noisette.webp":"dbc45bb90bb5","/mon-atelier/photos/macaron-signature-piment-c.webp":"23421d127eab","/mon-atelier/photos/macaron-signature-piment-v.webp":"71f119ba31eb","/mon-atelier/photos/macaron-signature-piment.webp":"af5ac344170f","/mon-atelier/photos/macaron-signature-pistache-c.webp":"f5592042df57","/mon-atelier/photos/macaron-signature-pistache-v.webp":"526235d9173b","/mon-atelier/photos/macaron-signature-pistache.webp":"e3f54da1ebf5","/mon-atelier/photos/macaron-signature-sesame-c.webp":"a32a82eb15aa","/mon-atelier/photos/macaron-signature-sesame-v.webp":"9dd459bbf842","/mon-atelier/photos/macaron-signature-sesame.webp":"f2b3ddf66814","/mon-atelier/photos/macaron-signature-vanille-c.webp":"a71958235e31","/mon-atelier/photos/macaron-signature-vanille-v.webp":"4aa520fac02e","/mon-atelier/photos/macaron-signature-vanille.webp":"82e8ce67e2b4","/mon-atelier/photos/site-buche-framboise-sesame-noir-c.webp":"d3c2219595be","/mon-atelier/photos/site-buche-framboise-sesame-noir-coupe.webp":"89f889a89245","/mon-atelier/photos/site-buche-framboise-sesame-noir-v.webp":"daf1042cbef7","/mon-atelier/photos/site-buche-framboise-sesame-noir.webp":"6ac6ae5f77a2","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco-c.webp":"70eb5efe6201","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco-coupe.webp":"824e69fd4f4d","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco-v.webp":"b6f89e748f5d","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco.webp":"cdda0c73e1e9","/mon-atelier/photos/site-buche-vanille-dulcey-pecan-c.webp":"8b299f2ff0ca","/mon-atelier/photos/site-buche-vanille-dulcey-pecan-v.webp":"e0f1ba3030f5","/mon-atelier/photos/site-buche-vanille-dulcey-pecan.webp":"25a48b580ad5","/mon-atelier/photos/site-charlotte-framboise-pistache-c.webp":"979a126c32ed","/mon-atelier/photos/site-charlotte-framboise-pistache-v.webp":"93d2154f5a77","/mon-atelier/photos/site-charlotte-framboise-pistache.webp":"3f04f68e4de0","/mon-atelier/photos/site-macarons-meringue-italienne-c.webp":"81ac245834ab","/mon-atelier/photos/site-macarons-meringue-italienne-v.webp":"b6f36fe6b4ff","/mon-atelier/photos/site-macarons-meringue-italienne.webp":"86f41c9ba9e6","/mon-atelier/photos/site-madeleines-c.webp":"b9063244f445","/mon-atelier/photos/site-madeleines-v.webp":"2a89a97e01a7","/mon-atelier/photos/site-madeleines.webp":"9cd724cf5737","/mon-atelier/photos/site-paris-brest-c.webp":"73979c0d8f8d","/mon-atelier/photos/site-paris-brest-v.webp":"639b2512a708","/mon-atelier/photos/site-paris-brest.webp":"4ccfa0439cad","/mon-atelier/photos/site-pate-sucree-c.webp":"0561a76fcabc","/mon-atelier/photos/site-pate-sucree-v.webp":"a581470e937a","/mon-atelier/photos/site-pate-sucree.webp":"966594618b87","/mon-atelier/photos/site-tartelette-3-citrons-c.webp":"5416fb6fe2b1","/mon-atelier/photos/site-tartelette-3-citrons-v.webp":"b3c2f72ca564","/mon-atelier/photos/site-tartelette-3-citrons.webp":"eda089d60d16"};

/*
 * Le corps du service worker de Mon Atelier. service-worker.mjs met devant les réglages de la version
 * (BASE, VERSION, VERSION_MOTEUR, COMPILATION, COMPILEE_LE, OBLIGATOIRES, FACULTATIFS), puis l'ensemble devient out/sw.js.
 *
 * Les règles, dans l'ordre où elles comptent :
 *  1. Une page et ses morceaux viennent toujours de la MÊME version. Quand la réserve est complète, tout en sort.
 *     Une nouvelle version se range à côté, puis attend que l'élève l'accepte ou ferme l'application.
 *  2. Une réponse porte toujours l'adresse demandée, avec ses « ?id=…&a=… » (voir rendre()).
 *  3. Une seule réserve précédente, complète, est gardée : un onglet resté ouvert y retrouve ses anciens morceaux.
 *  4. Rien n'est effacé tant que la nouvelle réserve n'est pas complète, et rien de déjà rangé n'est redemandé.
 *  5. Les données de l'élève (IndexedDB) ne sont jamais lues ni écrites ici.
 */

const ORIGINE = self.location.origin;
/* Le chemin de base est dans le nom : la version à la racine et celle du sous-dossier ne s'effacent pas l'une l'autre. */
const PREFIXE = `mon-atelier-appli|${BASE || "/"}|`;
const RESERVE = PREFIXE + VERSION;
/* Le moteur de lecture du scanner pèse plusieurs Mo : il n'est pas téléchargé à l'installation. Il entre dans cette
   réserve la première fois que l'élève s'en sert, puis il marche hors connexion. Son nom n'a pas changé depuis la
   première version de l'application : personne ne le retélécharge. */
const PREFIXE_MOTEUR = "mon-atelier-ocr-";
const RESERVE_MOTEUR = PREFIXE_MOTEUR + VERSION_MOTEUR;
const MOTEUR = `${BASE}/ocr/`;

/* Des repères rangés dans la réserve elle-même : « tout est là », « cette version a déjà servi », « le ménage est fait ». */
const REPERE_COMPLETE = `${ORIGINE}${BASE}/__reserve-complete`;
const REPERE_SERVIE = `${ORIGINE}${BASE}/__reserve-servie`;
const REPERE_MENAGE = `${ORIGINE}${BASE}/__reserve-menage`;

const EN_PARALLELE = 6;
const PAUSES = [500, 1500]; // avant la deuxième, puis la troisième tentative
const ECHECS_DE_SUITE = 8; // au-delà, le réseau est coupé : on s'arrête, la suite reprendra
const DELAI_RESEAU = 4000;
const DELAI_FICHIER = 45000;
const ENTRE_DEUX_REPRISES = 60000;

const parChemin = (liste) => new Map(Object.entries(liste).map(([adresse, empreinte]) => [new URL(adresse, ORIGINE).pathname, empreinte]));
const FICHES_OBLIGATOIRES = parChemin(OBLIGATOIRES);
const FICHES_FACULTATIVES = parChemin(FACULTATIFS);
const empreinteVoulue = (chemin) => FICHES_OBLIGATOIRES.get(chemin) ?? FICHES_FACULTATIVES.get(chemin);

/** Une page ou ses données de navigation : même adresse d'une version à l'autre, contenu différent. */
const estPage = (chemin) => chemin.endsWith("/") || chemin.endsWith(".html") || chemin.endsWith(".txt");
const attendre = (ms) => new Promise((suite) => setTimeout(suite, ms));

/* ───────── Les réserves de cette adresse ───────── */

async function cheminsRanges(reserve) {
  return new Set((await reserve.keys()).map((requete) => new URL(requete.url).pathname));
}

/** Les réserves posées par la première version du service worker (« mon-atelier-<empreinte> »), pour cette adresse seulement. */
async function reservesDOrigine() {
  const noms = (await caches.keys()).filter((n) => n.startsWith("mon-atelier-") && !n.startsWith("mon-atelier-appli|") && !n.startsWith(PREFIXE_MOTEUR));
  const miennes = [];
  for (const nom of noms) {
    const chemins = await cheminsRanges(await caches.open(nom));
    if ([...chemins].some((c) => c.startsWith(`${BASE}/_next/`))) miennes.push(nom);
  }
  return miennes;
}

async function lireRepere(reserve, repere) {
  const garde = await reserve.match(repere);
  return garde ? garde.text() : null;
}

/** Les autres versions complètes de l'application rangées sur cet appareil, avec le moment où elles ont servi. */
async function autresCompletes() {
  const completes = [];
  for (const nom of (await caches.keys()).filter((n) => n.startsWith(PREFIXE) && n !== RESERVE)) {
    const reserve = await caches.open(nom);
    if (await lireRepere(reserve, REPERE_COMPLETE)) completes.push({ nom, servie: Number(await lireRepere(reserve, REPERE_SERVIE)) || 0 });
  }
  return completes;
}

let nomPrecedente; // undefined : pas encore cherché
/** La version qui servait juste avant celle-ci, complète, ou null. */
async function precedente() {
  if (nomPrecedente === undefined) {
    const servies = (await autresCompletes()).filter((r) => r.servie > 0).sort((a, b) => b.servie - a.servie);
    // La première version du service worker effaçait toutes les autres réserves en prenant la main :
    // la plus ancienne qui reste est donc la sienne, les suivantes sont des installations ratées.
    nomPrecedente = servies[0]?.nom ?? (await reservesDOrigine())[0] ?? null;
  }
  // Une autre application du même hôte peut l'avoir effacée entre-temps : on ne la recrée pas vide.
  return nomPrecedente && (await caches.has(nomPrecedente)) ? caches.open(nomPrecedente) : null;
}

/**
 * Efface les versions dépassées. Jamais avant que celle-ci soit complète ET en service, ni pendant qu'une autre s'installe.
 * Une seule fois par version : plus tard, une réserve incomplète est celle de la version SUIVANTE, dont l'installation reprendra.
 */
async function nettoyer() {
  const reserve = await caches.open(RESERVE);
  if (!(await lireRepere(reserve, REPERE_COMPLETE)) || !(await lireRepere(reserve, REPERE_SERVIE))) return;
  if (self.registration.installing || self.registration.waiting || (await lireRepere(reserve, REPERE_MENAGE))) return;
  nomPrecedente = undefined;
  await precedente();
  const noms = await caches.keys();
  const miennes = [...noms.filter((n) => n.startsWith(PREFIXE)), ...(await reservesDOrigine())];
  await Promise.all(miennes.filter((n) => n !== RESERVE && n !== nomPrecedente).map((n) => caches.delete(n)));
  for (const nom of noms.filter((n) => n.startsWith(PREFIXE_MOTEUR) && n !== RESERVE_MOTEUR)) {
    const ancien = await caches.open(nom);
    const requetes = await ancien.keys();
    const aMoi = requetes.filter((r) => new URL(r.url).pathname.startsWith(MOTEUR));
    await Promise.all(aMoi.map((r) => ancien.delete(r)));
    if (aMoi.length === requetes.length) await caches.delete(nom);
  }
  await reserve.put(REPERE_MENAGE, new Response("fait"));
}

/* ───────── Remplir la réserve ───────── */

async function empreinteDe(octets) {
  const calcul = new Uint8Array(await crypto.subtle.digest("SHA-256", octets));
  return [...calcul.subarray(0, 6)].map((o) => o.toString(16).padStart(2, "0")).join("");
}

/** Le contenu est-il bien celui de cette version ? Une page un peu réécrite en route (antivirus) reste acceptée si elle est de la bonne compilation. */
async function estLeBon(chemin, octets) {
  if ((await empreinteDe(octets)) === empreinteVoulue(chemin)) return true;
  return estPage(chemin) && new TextDecoder().decode(octets).includes(COMPILATION);
}

/** Les en-têtes d'un contenu déjà décompressé. */
function entetes(reponse) {
  const copie = new Headers(reponse.headers);
  copie.delete("content-encoding");
  copie.delete("content-length");
  return copie;
}

const ranger = (reserve, chemin, octets, reponse) => reserve.put(ORIGINE + chemin, new Response(octets, { status: 200, headers: entetes(reponse) }));

/** Le même fichier, à l'octet près, dans une autre réserve de l'appareil. */
async function copier(reserve, chemin, sources) {
  if (estPage(chemin)) return false; // une page porte le nom de sa compilation : elle change à chaque version
  for (const source of sources) {
    const garde = await source.match(ORIGINE + chemin, { ignoreVary: true });
    if (!garde) continue;
    const octets = await garde.arrayBuffer();
    if ((await empreinteDe(octets)) !== empreinteVoulue(chemin)) continue;
    await ranger(reserve, chemin, octets, garde);
    return true;
  }
  return false;
}

async function telecharger(reserve, chemin) {
  for (let essai = 0; essai <= PAUSES.length; essai++) {
    if (essai > 0) await attendre(PAUSES[essai - 1]);
    try {
      // Premier essai : ce que le navigateur vient de charger suffit, l'empreinte dit s'il est à jour. Ensuite : le réseau.
      const cache = essai > 0 ? "reload" : estPage(chemin) ? "no-cache" : "default";
      const signal = typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(DELAI_FICHIER) : undefined;
      const reponse = await fetch(new Request(ORIGINE + chemin, { cache, signal }));
      if (!reponse.ok) continue;
      const octets = await reponse.arrayBuffer();
      if (!(await estLeBon(chemin, octets))) continue;
      await ranger(reserve, chemin, octets, reponse);
      return true;
    } catch {
      // Réseau coupé, réponse interrompue, mémoire pleine : on réessaie.
    }
  }
  return false;
}

/** Ce qui manque dans la réserve de cette version, l'indispensable d'abord. */
async function manquants(reserve) {
  const ranges = await cheminsRanges(reserve);
  return {
    obligatoires: [...FICHES_OBLIGATOIRES.keys()].filter((c) => !ranges.has(c)),
    facultatifs: [...FICHES_FACULTATIVES.keys()].filter((c) => !ranges.has(c)),
  };
}

async function remplir() {
  const reserve = await caches.open(RESERVE);
  let reste = await manquants(reserve);
  const file = [...reste.obligatoires, ...reste.facultatifs];
  if (file.length > 0) {
    const noms = [...(await caches.keys()).filter((n) => n.startsWith(PREFIXE) && n !== RESERVE), ...(await reservesDOrigine())];
    const sources = await Promise.all(noms.map((n) => caches.open(n)));
    let echecs = 0;
    const ouvrier = async () => {
      while (file.length > 0 && echecs < ECHECS_DE_SUITE) {
        const chemin = file.shift();
        const range = (await copier(reserve, chemin, sources).catch(() => false)) || (await telecharger(reserve, chemin));
        echecs = range ? 0 : echecs + 1;
      }
    };
    await Promise.all(Array.from({ length: EN_PARALLELE }, ouvrier));
    reste = await manquants(reserve);
  }
  complete = reste.obligatoires.length === 0;
  if (complete) {
    await reserve.put(REPERE_COMPLETE, new Response(COMPILEE_LE));
    await nettoyer();
  }
  return complete;
}

let enCours = null;
/** Complète la réserve. Deux demandes en même temps n'en font qu'une. */
function completer() {
  enCours ??= remplir().finally(() => {
    enCours = null;
  });
  return enCours;
}

let complete; // undefined : pas encore vérifié depuis le réveil du service worker
/** Tout l'indispensable est-il vraiment dans la réserve ? On compte, on ne se fie pas au seul repère. */
async function estComplete() {
  if (complete === undefined) {
    const reserve = await caches.open(RESERVE);
    complete = Boolean(await lireRepere(reserve, REPERE_COMPLETE)) && (await manquants(reserve)).obligatoires.length === 0;
  }
  return complete;
}

let derniereReprise = 0;
/** À chaque ouverture : si la réserve a été vidée ou n'est pas finie, on la complète. */
async function entretenir() {
  if (enCours) return enCours;
  const reserve = await caches.open(RESERVE);
  const reste = await manquants(reserve);
  const repere = await lireRepere(reserve, REPERE_COMPLETE);
  complete = Boolean(repere) && reste.obligatoires.length === 0;
  if (complete && reste.facultatifs.length === 0) return nettoyer();
  if (Date.now() - derniereReprise < ENTRE_DEUX_REPRISES) return undefined;
  derniereReprise = Date.now();
  // Le repère « a servi » a pu partir avec le reste.
  await reserve.put(REPERE_SERVIE, new Response(String(Date.now())));
  return completer();
}

/* ───────── Installation et prise de main ───────── */

/** Le passage depuis la première version du service worker : elle est en service, et aucune version d'aujourd'hui n'est complète. */
async function estUnPassage() {
  return Boolean(self.registration.active) && (await autresCompletes()).length === 0 && (await reservesDOrigine()).length > 0;
}

/**
 * Cette version prend-elle la main sans attendre l'accord de l'élève ? Oui tant qu'aucune version complète n'est sur
 * l'appareil : le passage, ou une version précédente jamais finie de ranger. C'est la règle de `installer`, redite ici.
 */
async function prendSeule() {
  return (await autresCompletes()).length === 0;
}

async function installer() {
  const dejaUneComplete = (await autresCompletes()).length > 0;
  // Le passage depuis la première version du service worker. Elle rend des adresses sans leurs « ?id=… » :
  // plus vite elle est remplacée, moins l'élève risque de le voir. On prend la main tout de suite, la réserve
  // se remplit ensuite, et en attendant l'ancienne sert encore hors connexion.
  if (await estUnPassage()) {
    await self.skipWaiting();
    return;
  }
  if (!(await completer())) throw new Error("Il manque des fichiers : l'installation reprendra où elle s'est arrêtée");
  // Personne ne se sert d'une version précédente complète : rien à attendre.
  if (!dejaUneComplete) await self.skipWaiting();
}

self.addEventListener("install", (evenement) => evenement.waitUntil(installer()));

async function prendreLaMain() {
  const reserve = await caches.open(RESERVE);
  await reserve.put(REPERE_SERVIE, new Response(String(Date.now())));
  await reserve.delete(REPERE_MENAGE);
  if (await estComplete()) await nettoyer();
  await self.clients.claim();
}

self.addEventListener("activate", (evenement) =>
  evenement.waitUntil(
    prendreLaMain().then(() => {
      // Sans l'attendre : tant que l'activation n'est pas finie, les pages attendent leurs fichiers.
      if (!complete) completer().catch(() => {});
    }),
  ),
);

/* ───────── Répondre ───────── */

/** Une réponse gardée, rendue SANS son adresse d'origine : le navigateur lui donne alors l'adresse demandée, « ?id=…&a=… » compris. */
const rendre = (garde) => new Response(garde.body, { status: garde.status, statusText: garde.statusText, headers: entetes(garde) });

async function dans(reserve, chemin) {
  const garde = reserve && (await reserve.match(ORIGINE + chemin, { ignoreVary: true }));
  return garde ? rendre(garde) : null;
}

/** Le réseau, avec un repli après quelques secondes si on en a un. */
async function reseauOuRepli(demande, repli) {
  let reponse = null;
  demande.catch(() => {}); // une panne qui arrive après le repli n'intéresse plus personne
  try {
    reponse = await Promise.race([demande, attendre(DELAI_RESEAU).then(() => Promise.reject(new Error("trop long")))]);
    if (reponse.ok || reponse.type === "opaqueredirect") return reponse;
  } catch {
    // Pas de réponse, ou trop lente.
  }
  return (await repli()) ?? reponse ?? (await demande.catch(() => null));
}

async function page(requete, url) {
  const chemin = url.pathname;
  // « /recettes?x=1 » : on ajoute la barre nous-mêmes, sans rien perdre de l'adresse.
  if (!chemin.endsWith("/") && FICHES_OBLIGATOIRES.has(`${chemin}/`)) return Response.redirect(`${ORIGINE}${chemin}/${url.search}`, 302);
  const reserve = await caches.open(RESERVE);
  if (await estComplete()) {
    const gardee = await dans(reserve, chemin);
    if (gardee) return gardee;
  }
  const demande = fetch(requete.url, { cache: "no-cache", credentials: "same-origin", redirect: "manual" });
  const reponse = await reseauOuRepli(demande, async () => (await dans(await precedente(), chemin)) ?? (await dans(reserve, chemin)));
  if (reponse) return reponse;
  // Hors connexion, une adresse inconnue dit qu'elle n'existe pas, au lieu d'afficher l'accueil à sa place.
  const absente = (await reserve.match(`${ORIGINE}${BASE}/404.html`)) ?? (await (await precedente())?.match(`${ORIGINE}${BASE}/404.html`));
  return absente ? new Response(absente.body, { status: 404, headers: entetes(absente) }) : Response.error();
}

async function fichier(evenement, url) {
  const chemin = url.pathname;
  const reserve = await caches.open(RESERVE);
  const tout = await estComplete();
  // Les données d'une page doivent être de la même version que la page : tant que la réserve n'est pas
  // complète, les pages viennent du réseau, donc leurs données aussi.
  if (tout || !estPage(chemin)) {
    const garde = await dans(reserve, chemin);
    if (garde) return garde;
  }
  // Un morceau d'une version précédente, demandé par un onglet resté ouvert. Une photo qui manque à une réserve
  // par ailleurs complète, elle, se demande d'abord au réseau : elle a pu changer.
  if (!estPage(chemin) && !(tout && FICHES_FACULTATIVES.has(chemin))) {
    const ancien = await dans(await precedente(), chemin);
    if (ancien) return ancien;
  }
  const demande = fetch(evenement.request);
  const reponse = await reseauOuRepli(demande, async () => (await dans(await precedente(), chemin)) ?? (await dans(reserve, chemin)));
  if (!reponse) return Response.error();
  // Une photo qui manquait se range à son premier affichage.
  if (reponse.ok && FICHES_FACULTATIVES.has(chemin)) {
    const copie = reponse.clone();
    evenement.waitUntil(
      copie
        .arrayBuffer()
        .then(async (octets) => ((await estLeBon(chemin, octets)) ? ranger(reserve, chemin, octets, copie) : undefined))
        .catch(() => {}),
    );
  }
  return reponse;
}

/** Un fichier du moteur de lecture : la réserve d'abord, sinon le réseau, et on le garde pour la suite. */
async function moteur(evenement) {
  const requete = evenement.request;
  const reserve = await caches.open(RESERVE_MOTEUR);
  const garde = await reserve.match(requete.url);
  if (garde) return garde;
  try {
    const reponse = await fetch(requete);
    if (reponse.ok) {
      // La copie se range pendant que la réponse part : la lecture n'attend pas.
      evenement.waitUntil(reserve.put(requete.url, reponse.clone()).catch(() => {}));
    }
    return reponse;
  } catch {
    return Response.error();
  }
}

self.addEventListener("fetch", (evenement) => {
  const requete = evenement.request;
  if (requete.method !== "GET") return;
  const url = new URL(requete.url);
  if (url.origin !== ORIGINE || !url.pathname.startsWith(`${BASE}/`)) return;
  if (url.pathname.startsWith(MOTEUR)) {
    evenement.respondWith(moteur(evenement));
    return;
  }
  if (requete.mode !== "navigate") {
    evenement.respondWith(fichier(evenement, url));
    return;
  }
  const reponse = page(requete, url);
  evenement.respondWith(reponse);
  evenement.waitUntil(reponse.then(entretenir, entretenir).catch(() => {}));
});

/* ───────── Ce que l'application demande (src/modules/mise-a-jour.tsx) ───────── */

async function etat() {
  const reste = await manquants(await caches.open(RESERVE));
  const total = FICHES_OBLIGATOIRES.size + FICHES_FACULTATIVES.size;
  return {
    version: VERSION,
    compileeLe: COMPILEE_LE,
    total,
    ranges: total - reste.obligatoires.length - reste.facultatifs.length,
    indispensablesManquants: reste.obligatoires.length,
    photosManquantes: reste.facultatifs.length,
    enCours: enCours !== null,
  };
}

/**
 * La page demande si cette version prend la main sans attendre l'élève et, avec `prendre`, lui redemande de la prendre. Chrome peut refuser la main demandée à l'installation, quand l'ancien service worker reçoit une demande à
 * l'instant où il s'arrête : cette version reste alors en attente tant que la page est ouverte, et la page ouverte
 * ensuite risque de se perdre. Redemandée une fois la page au calme, la main est donnée en une seconde.
 */
async function passer(evenement) {
  const oui = await prendSeule();
  evenement.ports[0]?.postMessage(oui);
  if (oui && evenement.data.prendre) await self.skipWaiting();
}

self.addEventListener("message", (evenement) => {
  const type = evenement.data?.type;
  if (type === "prendre-la-main") evenement.waitUntil(self.skipWaiting());
  if (type === "passage") evenement.waitUntil(passer(evenement).catch(() => {}));
  if (type === "completer") evenement.waitUntil(entretenir().catch(() => {}));
  if (type === "etat") evenement.waitUntil(etat().then((e) => evenement.ports[0]?.postMessage(e)));
});
