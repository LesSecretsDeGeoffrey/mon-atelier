/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "581ee9028bfd";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "Sf137VEYLvTYZmuxdP-UY";
const COMPILEE_LE = "2026-12-25T19:04:10.493Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"f878a6b17259","/mon-atelier/404/":"f878a6b17259","/mon-atelier/__next.__PAGE__.txt":"1cf2bca187c9","/mon-atelier/__next._tree.txt":"ceff858108bd","/mon-atelier/_next/static/Sf137VEYLvTYZmuxdP-UY/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/Sf137VEYLvTYZmuxdP-UY/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/Sf137VEYLvTYZmuxdP-UY/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/chunks/0-4drv8bfdrf2.js":"5259733f4497","/mon-atelier/_next/static/chunks/00652ot0wo91_.js":"7061902c6e2e","/mon-atelier/_next/static/chunks/00ki0xpzetc2p.js":"3e077ed7bd12","/mon-atelier/_next/static/chunks/03wo_j3v11-xd.js":"2eff60e43f6f","/mon-atelier/_next/static/chunks/08-mnxpp9y6b2.js":"17ecd513dfd2","/mon-atelier/_next/static/chunks/09g42ijwz6ex1.js":"fd71a93cd8ac","/mon-atelier/_next/static/chunks/0a2ca_box00ao.js":"a66faccc7247","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0aqb46322fj-n.js":"daa33bfd2de5","/mon-atelier/_next/static/chunks/0cnt4pod977k9.js":"8e0850dac340","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0dh9xbb84wl19.js":"a90b9001dbfa","/mon-atelier/_next/static/chunks/0eyhanc6nzh4o.js":"e3b7ea47bff9","/mon-atelier/_next/static/chunks/0g3vb7f6faav6.js":"2b863fa17d93","/mon-atelier/_next/static/chunks/0i6ubr0z83tec.js":"c7ab43c4b877","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0k5rm4t80ei_d.js":"1cd91f34c235","/mon-atelier/_next/static/chunks/0khfzz96-321i.js":"587d67e89b64","/mon-atelier/_next/static/chunks/0kut64sz9rn3r.js":"233c805c9127","/mon-atelier/_next/static/chunks/0qqi9chmrs8dr.js":"db15597fab54","/mon-atelier/_next/static/chunks/0xzcx79l28-_y.js":"b8444eaad9e3","/mon-atelier/_next/static/chunks/11s2rs6kws46l.js":"fa64d5151d10","/mon-atelier/_next/static/chunks/15lst1l66u3p7.js":"b9aa828d4369","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/16ol9nav1wdb6.js":"e648c1e6a030","/mon-atelier/_next/static/chunks/198btobkvw1ng.js":"a26e70f53ff4","/mon-atelier/_next/static/chunks/1_tf7r1r1qcbb.js":"8547d92a7b9d","/mon-atelier/_next/static/chunks/1_zc180_dw5fo.js":"f5d74d7153b8","/mon-atelier/_next/static/chunks/1chlumfi9bxh1.js":"7554b5341ae0","/mon-atelier/_next/static/chunks/1cjxvc6hs6ib4.js":"f3c14c7286e8","/mon-atelier/_next/static/chunks/1durrdsuz20i0.js":"d037f0bf0a1c","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1elx50a726_xl.js":"3738d05fd15c","/mon-atelier/_next/static/chunks/1g7fmmr4ufxve.js":"5073e61d1c20","/mon-atelier/_next/static/chunks/1g84jjl_kz4q-.js":"ebff19fd1fdf","/mon-atelier/_next/static/chunks/1lm9zja-a7jma.js":"8b64ae2ed8d1","/mon-atelier/_next/static/chunks/1lnxd5o46-5n0.js":"d59725077b36","/mon-atelier/_next/static/chunks/1p3wulg1vbkke.js":"ca71b4e53567","/mon-atelier/_next/static/chunks/1pj1l3qqmwce1.js":"152c1d1d8876","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1vm_by75olvg1.js":"74d72fece6b8","/mon-atelier/_next/static/chunks/1wn3xlbedwof_.js":"2fec99faaf88","/mon-atelier/_next/static/chunks/1z-i34hra5310.js":"e16ff6506e21","/mon-atelier/_next/static/chunks/2-0-sztwqzy9s.js":"53e4ce6a99c5","/mon-atelier/_next/static/chunks/20poxgpo7tcn6.js":"3b3b95b0e950","/mon-atelier/_next/static/chunks/20xlpt30172ua.js":"14afc8b4efef","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/21dw7tg7kwcgt.js":"c6721216599d","/mon-atelier/_next/static/chunks/239f_wc4q65-r.js":"621f2c2ebbf1","/mon-atelier/_next/static/chunks/239jlr68b_tha.js":"4e8fd9c1061d","/mon-atelier/_next/static/chunks/23nn-lxz0ed3m.js":"72c0cd8f5db0","/mon-atelier/_next/static/chunks/270v9c6hld_eq.js":"f911728543c4","/mon-atelier/_next/static/chunks/29eay9fthrkh1.js":"c2102c842756","/mon-atelier/_next/static/chunks/2d-7o6guerkos.js":"b7b15364fe6e","/mon-atelier/_next/static/chunks/2i6h2_m1c0bca.js":"150f631ec9fb","/mon-atelier/_next/static/chunks/2jgh7-vao-gdg.js":"86eeabde3520","/mon-atelier/_next/static/chunks/2louq9b9f3ouc.js":"46a698eda825","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2o5c9j8fen-2s.js":"9192540e6134","/mon-atelier/_next/static/chunks/2p8gnae9nykgf.js":"fbd2535d8cb7","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2uxvuehu4ovfa.js":"00cd2155c13d","/mon-atelier/_next/static/chunks/2w81z8_w8nj2n.js":"e4f766d0c4e2","/mon-atelier/_next/static/chunks/2wf9xe-hf1r0_.js":"cb9a49792f71","/mon-atelier/_next/static/chunks/2y4gqpgomrwsl.js":"60c572d23bf9","/mon-atelier/_next/static/chunks/2yq5m99f0-y78.js":"f8e9ba34cf27","/mon-atelier/_next/static/chunks/2za6zvnudhog9.js":"9f7de48b3dd0","/mon-atelier/_next/static/chunks/3-my9d31kka2c.js":"f3670c487cdf","/mon-atelier/_next/static/chunks/3037emcbdl64o.js":"9c657700d9d5","/mon-atelier/_next/static/chunks/30xshaj7vlbi2.js":"84e2c33e9133","/mon-atelier/_next/static/chunks/311tlhjpnhl6g.js":"baa35fec47c7","/mon-atelier/_next/static/chunks/329qd77r5t2dn.js":"bd09c09cd269","/mon-atelier/_next/static/chunks/359veqpmob6f_.js":"3bad448c01d1","/mon-atelier/_next/static/chunks/35ajibcaniba7.js":"ab44d4b10e5f","/mon-atelier/_next/static/chunks/39lufynl3eaqo.js":"2aa2ea569511","/mon-atelier/_next/static/chunks/3_a_vd4mywo78.js":"1fe99aa70264","/mon-atelier/_next/static/chunks/3bb-hdcchuc7z.js":"349d1215f06c","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3i-9u90uhxwqy.js":"2a7c11d1d3c8","/mon-atelier/_next/static/chunks/3jieuz-zq269_.js":"4dd60ff8c7ba","/mon-atelier/_next/static/chunks/3k2qdqni-bwx_.js":"0d85455f9ab6","/mon-atelier/_next/static/chunks/3n2un8-u37ggr.css":"b880b378dfb6","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3qk99w3i49toh.js":"c367b77b08d5","/mon-atelier/_next/static/chunks/3u-0t1k3wpdod.js":"314a9bb20921","/mon-atelier/_next/static/chunks/3u157excskzyb.js":"dfd7df3fb4d7","/mon-atelier/_next/static/chunks/3ve-99l3r74jr.js":"54a94a9de166","/mon-atelier/_next/static/chunks/3xdpe-kqyz2np.js":"631c5742f86f","/mon-atelier/_next/static/chunks/3xgnap_co64el.js":"b8262ee0aee0","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/3ype7ebkhu0hf.js":"7a7f086feb6f","/mon-atelier/_next/static/chunks/3zeyldivjqz4k.js":"c2cfcfd070e1","/mon-atelier/_next/static/chunks/406zkmxe7gtu8.js":"9449fb290d53","/mon-atelier/_next/static/chunks/40tjhvwems3q8.js":"bc4beda9a2fa","/mon-atelier/_next/static/chunks/413qod27he_-v.js":"4a6ee7e4ac64","/mon-atelier/_next/static/chunks/425uce7rsstjy.js":"351129c2b6a2","/mon-atelier/_next/static/chunks/44ec-a3duh_tt.js":"672d96bda7f6","/mon-atelier/_next/static/chunks/455g9sykfjc-j.js":"a657ce4ad772","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"c3199a4069c8","/mon-atelier/_not-found/__next._tree.txt":"fedb0cf7fd0f","/mon-atelier/_not-found/":"f878a6b17259","/mon-atelier/_not-found/index.txt":"8f9bc29ed1dd","/mon-atelier/dessert/__next._tree.txt":"8729c08371a7","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"bb3b030d5b47","/mon-atelier/dessert/bilan/__next._tree.txt":"dc80240f243b","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"0dc6512618e0","/mon-atelier/dessert/bilan/":"9e804371ecee","/mon-atelier/dessert/bilan/index.txt":"e0804d4885cf","/mon-atelier/dessert/comprendre/__next._tree.txt":"cd107a21b9fc","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"ae39f66f352b","/mon-atelier/dessert/comprendre/":"b1ba94dcad58","/mon-atelier/dessert/comprendre/index.txt":"d6375569ca69","/mon-atelier/dessert/courses/__next._tree.txt":"299b03b0e55f","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"a26a2ef67222","/mon-atelier/dessert/courses/":"473bfd8bacd1","/mon-atelier/dessert/courses/index.txt":"9584c297407e","/mon-atelier/dessert/cout/__next._tree.txt":"fa88d4597b14","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"2c525f9b0fbd","/mon-atelier/dessert/cout/":"e317a99b0cad","/mon-atelier/dessert/cout/index.txt":"c08e6a2ebb3b","/mon-atelier/dessert/cuisine/__next._tree.txt":"f063fc28972a","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"3d197bf1289a","/mon-atelier/dessert/cuisine/":"3474a9ea6af3","/mon-atelier/dessert/cuisine/index.txt":"2eee56b10290","/mon-atelier/dessert/":"88ed0c2480dc","/mon-atelier/dessert/index.txt":"b396b487771c","/mon-atelier/dessert/planning/__next._tree.txt":"1d6e9ee4491d","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"7440a8ccf3d8","/mon-atelier/dessert/planning/":"66f4815e09b9","/mon-atelier/dessert/planning/index.txt":"076ac3dcc2ec","/mon-atelier/dessert/quantites/__next._tree.txt":"5e3992c23277","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"a6b01dabcdad","/mon-atelier/dessert/quantites/":"4a70eb717c73","/mon-atelier/dessert/quantites/index.txt":"e3432c50999a","/mon-atelier/formateur/__next._tree.txt":"f467ce102486","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"f4316e1d5a98","/mon-atelier/formateur/":"9ec98d9b3fd4","/mon-atelier/formateur/index.txt":"c89809c4620c","/mon-atelier/four/__next._tree.txt":"b13f787edbf8","/mon-atelier/four/__next.four.__PAGE__.txt":"bb66194164d2","/mon-atelier/four/":"380cfd1c1544","/mon-atelier/four/index.txt":"e4248d728f7a","/mon-atelier/":"32854dd514c5","/mon-atelier/index.txt":"6dd39e2b1d7b","/mon-atelier/livre/__next._tree.txt":"ae0cd43c884c","/mon-atelier/livre/__next.livre.__PAGE__.txt":"03fe4d02eaac","/mon-atelier/livre/ajouter/__next._tree.txt":"b3933dc11db4","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"9ce4e8354b30","/mon-atelier/livre/ajouter/":"7b78b5f84b3f","/mon-atelier/livre/ajouter/index.txt":"44f60412e3a1","/mon-atelier/livre/fiche/__next._tree.txt":"2981298ec63e","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"a8549eb29470","/mon-atelier/livre/fiche/":"bfdb0acfec16","/mon-atelier/livre/fiche/index.txt":"a03f069a1aa5","/mon-atelier/livre/":"773034a21c40","/mon-atelier/livre/index.txt":"cc83393f50a7","/mon-atelier/livre/lire/__next._tree.txt":"02eaf0a8a99e","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"eea9ac48d375","/mon-atelier/livre/lire/":"946e19f6f793","/mon-atelier/livre/lire/index.txt":"4d52a51284de","/mon-atelier/materiel/__next._tree.txt":"83a9975a6386","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"67ee50b93cc7","/mon-atelier/materiel/":"5f2d52850828","/mon-atelier/materiel/index.txt":"71e65869bc96","/mon-atelier/moi/__next._tree.txt":"7c53a4e2d62b","/mon-atelier/moi/__next.moi.__PAGE__.txt":"69b959c9298f","/mon-atelier/moi/":"3c6c1de4e668","/mon-atelier/moi/index.txt":"e4ffeb6c1295","/mon-atelier/outils/__next._tree.txt":"06e54f08d5cf","/mon-atelier/outils/__next.outils.__PAGE__.txt":"6b2aa65608ca","/mon-atelier/outils/chocolats/__next._tree.txt":"3e75949498a4","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"f5a8fc1e77ce","/mon-atelier/outils/chocolats/":"605af3d42772","/mon-atelier/outils/chocolats/index.txt":"f5f27e6b030e","/mon-atelier/outils/compositions/__next._tree.txt":"76d101c2cf3c","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"88695bc163a2","/mon-atelier/outils/compositions/":"a82a6a315694","/mon-atelier/outils/compositions/index.txt":"ca2533a0f9aa","/mon-atelier/outils/coupe/__next._tree.txt":"e6ffc6efb881","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"dae3529fb58c","/mon-atelier/outils/coupe/":"4d3248db6dba","/mon-atelier/outils/coupe/index.txt":"93dd681a58d2","/mon-atelier/outils/echelle/__next._tree.txt":"f976312e2647","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"438fdb79f0bd","/mon-atelier/outils/echelle/":"25023da88b00","/mon-atelier/outils/echelle/index.txt":"e43b96f106b3","/mon-atelier/outils/ganache-montee/__next._tree.txt":"211868b6a3bf","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"4a8c430861e2","/mon-atelier/outils/ganache-montee/":"568ee9c0ad66","/mon-atelier/outils/ganache-montee/index.txt":"dfc2677fccd9","/mon-atelier/outils/ganache/__next._tree.txt":"38bf6163b16c","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"2705537ea50a","/mon-atelier/outils/ganache/":"a79e1a143291","/mon-atelier/outils/ganache/index.txt":"bd57b9f51d89","/mon-atelier/outils/gelatine/__next._tree.txt":"38082cee44e1","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"ce1f650f8450","/mon-atelier/outils/gelatine/":"3600bdd69d11","/mon-atelier/outils/gelatine/index.txt":"21004583c62b","/mon-atelier/outils/":"b36a51ffae4c","/mon-atelier/outils/index.txt":"314cff490c9e","/mon-atelier/outils/moule/__next._tree.txt":"ddc46239d1fc","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"e7fc291fcce8","/mon-atelier/outils/moule/":"2523b0d0733d","/mon-atelier/outils/moule/index.txt":"d4f1581ca856","/mon-atelier/outils/saveurs/__next._tree.txt":"413d20860857","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"9baa5f926eb1","/mon-atelier/outils/saveurs/":"1b1112c48800","/mon-atelier/outils/saveurs/index.txt":"3b7d556a6a95","/mon-atelier/outils/substitutions/__next._tree.txt":"0f902aea71ad","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"cf0ec3314d53","/mon-atelier/outils/substitutions/":"609f1498821e","/mon-atelier/outils/substitutions/index.txt":"28be50305cce","/mon-atelier/outils/sur-mesure/__next._tree.txt":"2edb2124fcfa","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"2e5b880d1c71","/mon-atelier/outils/sur-mesure/":"4b9c2619420b","/mon-atelier/outils/sur-mesure/index.txt":"49f2aa7fb051","/mon-atelier/placard/__next._tree.txt":"0a4b97c69607","/mon-atelier/placard/__next.placard.__PAGE__.txt":"b34c3ef39301","/mon-atelier/placard/":"3303b7561be3","/mon-atelier/placard/index.txt":"07d44a056a3c","/mon-atelier/planning/__next._tree.txt":"11ed59051b52","/mon-atelier/planning/__next.planning.__PAGE__.txt":"e16b46afcd94","/mon-atelier/planning/":"7ef6665fef37","/mon-atelier/planning/index.txt":"707e26239f51","/mon-atelier/prix/__next._tree.txt":"78cc959bdd02","/mon-atelier/prix/__next.prix.__PAGE__.txt":"07def9cc5768","/mon-atelier/prix/":"05f82ec54224","/mon-atelier/prix/index.txt":"aea612329862","/mon-atelier/progression/__next._tree.txt":"448bbc4e523f","/mon-atelier/progression/__next.progression.__PAGE__.txt":"102df82c6938","/mon-atelier/progression/comparer/__next._tree.txt":"5d723e50ea32","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"444f377346b0","/mon-atelier/progression/comparer/":"8637ab747eca","/mon-atelier/progression/comparer/index.txt":"6ba83c10fed5","/mon-atelier/progression/":"fc5b8baa68b9","/mon-atelier/progression/index.txt":"c7e33ab69c21","/mon-atelier/progression/passeport/__next._tree.txt":"7ef55673361a","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"606eaf3d0139","/mon-atelier/progression/passeport/":"5f2b6887d5ed","/mon-atelier/progression/passeport/index.txt":"0ea2c45e2f41","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"66a6b741e91b","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"87e7cbc1dd62","/mon-atelier/r/buche-framboise-sesame-noir/":"65d0dafbc5e3","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"d79e05adcbed","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"f52cecd92a7f","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"d3270a0f1500","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"a90f20f7807b","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"f5ffcd03f237","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"823f3aceb26a","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"3e212975f641","/mon-atelier/r/buche-vanille-dulcey-pecan/":"58c41c903955","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"337195a9dee9","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"cad83d9e0db1","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"a53332cdb438","/mon-atelier/r/charlotte-framboise-pistache/":"3e93664c9a27","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"c732b615c51f","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"58b8d0fd7eb2","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"456d95bc965a","/mon-atelier/r/ganache-chocolat-noir-65/":"93cd8d7f7721","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"bbce0d77edd5","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"0f34f9d3b392","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"bec631efcad2","/mon-atelier/r/macarons-meringue-italienne/":"71f8d744902d","/mon-atelier/r/macarons-meringue-italienne/index.txt":"3131efad0577","/mon-atelier/r/madeleines/__next._tree.txt":"1290a1f4e0d8","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"f86f28e7c018","/mon-atelier/r/madeleines/":"d5beaf0a9711","/mon-atelier/r/madeleines/index.txt":"3f69b64d28fd","/mon-atelier/r/paris-brest/__next._tree.txt":"1df3fdf2ae80","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"955ac0d357da","/mon-atelier/r/paris-brest/":"0f36fcc92ed3","/mon-atelier/r/paris-brest/index.txt":"0933fc130b16","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"b292cb357f5e","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"5f350b05bde3","/mon-atelier/r/pate-sucree-amande/":"5796f81bfc41","/mon-atelier/r/pate-sucree-amande/index.txt":"c99a9c03e9d9","/mon-atelier/r/pate-sucree/__next._tree.txt":"b6fd6d1c6485","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"c9934850af00","/mon-atelier/r/pate-sucree/":"1796356a4f8a","/mon-atelier/r/pate-sucree/index.txt":"ab3279e9cc79","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"742325e41207","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"11ee4713a7c7","/mon-atelier/r/tartelette-3-citrons/":"e87455130f81","/mon-atelier/r/tartelette-3-citrons/index.txt":"6d3803a2f6bf","/mon-atelier/rates/__next._tree.txt":"84dc1d651661","/mon-atelier/rates/__next.rates.__PAGE__.txt":"559697aff5bf","/mon-atelier/rates/":"a043bffe56ae","/mon-atelier/rates/index.txt":"24b7a2e510c6","/mon-atelier/recettes/__next._tree.txt":"1366e45263db","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"a35973da5be0","/mon-atelier/recettes/cout/__next._tree.txt":"b4b54ca221ac","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"89174487e9b7","/mon-atelier/recettes/cout/":"706d99369382","/mon-atelier/recettes/cout/index.txt":"430a6b339417","/mon-atelier/recettes/fiche/__next._tree.txt":"5f2cd03ba60e","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"b0c19859f725","/mon-atelier/recettes/fiche/":"d41d8ba01a6a","/mon-atelier/recettes/fiche/index.txt":"ede5469fd2db","/mon-atelier/recettes/":"392ccedbd7a3","/mon-atelier/recettes/index.txt":"55ac501b88e7","/mon-atelier/recettes/modifier/__next._tree.txt":"f059d25a9c64","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"0a2e95cc5098","/mon-atelier/recettes/modifier/":"69aa32870e1a","/mon-atelier/recettes/modifier/index.txt":"36993f0b55a7","/mon-atelier/recettes/nouvelle/__next._tree.txt":"d561af01545a","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"c164d1f9c5ce","/mon-atelier/recettes/nouvelle/":"9507abeab702","/mon-atelier/recettes/nouvelle/index.txt":"57c478e8059a","/mon-atelier/recettes/scanner/__next._tree.txt":"2547ebae64b3","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"31ec8a8d27e1","/mon-atelier/recettes/scanner/":"c9f6e8123c6d","/mon-atelier/recettes/scanner/index.txt":"e9a84aec4534","/mon-atelier/recherche/__next._tree.txt":"99bea1cc969a","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"42ea0fd55d10","/mon-atelier/recherche/":"83a5d0e413cd","/mon-atelier/recherche/index.txt":"b18e490ead8e","/mon-atelier/reglages/__next._tree.txt":"31ee056557fc","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"c212d9fa834e","/mon-atelier/reglages/":"fd8e27edbe76","/mon-atelier/reglages/index.txt":"608560360011","/mon-atelier/restes/__next._tree.txt":"a4eb675815a6","/mon-atelier/restes/__next.restes.__PAGE__.txt":"cb64e2699b7e","/mon-atelier/restes/":"6846bdf244dd","/mon-atelier/restes/index.txt":"5325ce025924"};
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
