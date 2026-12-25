/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "c04013718927";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "rKWZXWLyvDcypsBxkWboI";
const COMPILEE_LE = "2026-12-25T06:15:27.252Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"7ef29157c38f","/mon-atelier/404/":"7ef29157c38f","/mon-atelier/__next.__PAGE__.txt":"2bd4354d0f59","/mon-atelier/__next._tree.txt":"6f69ed935482","/mon-atelier/_next/static/chunks/0-njycd204vmb.js":"cdc693406f5c","/mon-atelier/_next/static/chunks/029nonraci_qy.js":"17aa114b6187","/mon-atelier/_next/static/chunks/02ym3d2ak80gh.js":"95f7c99733d1","/mon-atelier/_next/static/chunks/08woo2quw0ckw.js":"bf6b12ffbc37","/mon-atelier/_next/static/chunks/0_4uhaw22lwbs.js":"9f9fa2fd5f3c","/mon-atelier/_next/static/chunks/0a2ca_box00ao.js":"a66faccc7247","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0ddppbdpvri9z.js":"495fac905225","/mon-atelier/_next/static/chunks/0f4uwzlxysq02.js":"bc2b4c655eb9","/mon-atelier/_next/static/chunks/0hmy0vg_fsh0o.js":"ac405777c678","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0kao8l6hgfj29.js":"5b7c6574dc63","/mon-atelier/_next/static/chunks/0menfspa92fel.js":"37773ed91ff2","/mon-atelier/_next/static/chunks/0mf9wc_ftefnu.js":"a2a28c8ed71d","/mon-atelier/_next/static/chunks/0ptlol1h0ekmt.js":"e9e0f235892c","/mon-atelier/_next/static/chunks/0q9y807oy1xo6.js":"5906644ebb21","/mon-atelier/_next/static/chunks/0qqi9chmrs8dr.js":"db15597fab54","/mon-atelier/_next/static/chunks/0shmgetsr18tj.js":"9cf864064a6a","/mon-atelier/_next/static/chunks/0shvyd5d2bn6f.js":"5988564d10fa","/mon-atelier/_next/static/chunks/0yq5yazpuvmk7.js":"88a517e3c238","/mon-atelier/_next/static/chunks/0ysv39lna-96b.js":"6b099b908d9d","/mon-atelier/_next/static/chunks/1-g162u5v0k8u.js":"d476943a681f","/mon-atelier/_next/static/chunks/10pcvbq_7jnmv.js":"da813eee99af","/mon-atelier/_next/static/chunks/123w2o5n40hog.js":"9c3d135afde2","/mon-atelier/_next/static/chunks/13ib4v1hw6alj.js":"772703c68276","/mon-atelier/_next/static/chunks/15lst1l66u3p7.js":"b9aa828d4369","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/19c1poboqd551.js":"63f14231d547","/mon-atelier/_next/static/chunks/19kzeh_1hq3c_.js":"c96f967935d3","/mon-atelier/_next/static/chunks/1at_r8sata4k-.js":"53e829c31449","/mon-atelier/_next/static/chunks/1c-c25f_6uunc.js":"1fac4e2b201d","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1hiv7mf--89c6.js":"d01a522918ed","/mon-atelier/_next/static/chunks/1pw_ayy9p7e1i.js":"53d662b92db9","/mon-atelier/_next/static/chunks/1q0ses_0-9i6t.js":"360f47e7ebc8","/mon-atelier/_next/static/chunks/1rgxmm3te-miq.js":"da6daf3005ef","/mon-atelier/_next/static/chunks/1rifbr0sntfza.js":"4f1e4fe68718","/mon-atelier/_next/static/chunks/1rk4wpx-kk604.js":"4fdc75d4c499","/mon-atelier/_next/static/chunks/1ta_o_jhy_ey5.js":"840463f5ec3f","/mon-atelier/_next/static/chunks/1wqrx7ufz2sl5.js":"474f09cdeb0e","/mon-atelier/_next/static/chunks/1xn9_x20k_5xu.js":"deec67c0ef96","/mon-atelier/_next/static/chunks/20poxgpo7tcn6.js":"3b3b95b0e950","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/22f7mzj0_a8r4.js":"51f3ec960044","/mon-atelier/_next/static/chunks/254wht833un1v.js":"34946e0a21b1","/mon-atelier/_next/static/chunks/27lj1n6jqu3cp.css":"523b921f27e3","/mon-atelier/_next/static/chunks/285r-c9wnm3t_.js":"2075d4580ba3","/mon-atelier/_next/static/chunks/2__5vq1y_rmxe.js":"1560a2294778","/mon-atelier/_next/static/chunks/2_jnr_becxhk9.js":"6c5936ebbc31","/mon-atelier/_next/static/chunks/2c-evqdhb1grb.js":"ae53f855e4fa","/mon-atelier/_next/static/chunks/2ii2zbia84kq1.js":"87e4b6ab5ba8","/mon-atelier/_next/static/chunks/2j3smyo5we01c.js":"98ab3e6fb161","/mon-atelier/_next/static/chunks/2j73ip2ca8rxu.js":"2d2a24aae3c3","/mon-atelier/_next/static/chunks/2jld6mf0j5kfs.js":"5d02e378ffef","/mon-atelier/_next/static/chunks/2k3asbigly_5j.js":"763d8caf48aa","/mon-atelier/_next/static/chunks/2m81bhcppk87d.js":"07fcb2cf9917","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2o_5uje72y_qm.js":"ee13bf99c6a9","/mon-atelier/_next/static/chunks/2odgu1mcrl2aw.js":"52042cfe2c98","/mon-atelier/_next/static/chunks/2pummy05v_rx6.js":"f3c0fb2844d6","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2rhros6joxsi0.js":"0cbe7c1bfbad","/mon-atelier/_next/static/chunks/2uat9wd4x-xyu.js":"2556fa4f8040","/mon-atelier/_next/static/chunks/2ufwp13gc820d.js":"ce970646122e","/mon-atelier/_next/static/chunks/2vuydml0o2rc_.js":"19d7f8dae4a4","/mon-atelier/_next/static/chunks/2xy36gjgxm_kp.js":"c3252eaa2615","/mon-atelier/_next/static/chunks/2yq5m99f0-y78.js":"f8e9ba34cf27","/mon-atelier/_next/static/chunks/2zfg-xca2x8_e.js":"99b0ccf1debc","/mon-atelier/_next/static/chunks/3-bw_aeup9-hh.js":"45d7b3422b90","/mon-atelier/_next/static/chunks/304yn9z7cc_0u.js":"2cd20449ec54","/mon-atelier/_next/static/chunks/311f0yr1nfryw.js":"17ba49e66ae1","/mon-atelier/_next/static/chunks/314hktoeal0uw.js":"d95f9ab492c6","/mon-atelier/_next/static/chunks/32us8h78iteei.js":"4070f2f93fa0","/mon-atelier/_next/static/chunks/33-85we9et_k8.js":"2cef2cf83bde","/mon-atelier/_next/static/chunks/33ujc9c8h8wb0.js":"cf13747c9bbd","/mon-atelier/_next/static/chunks/34bijkap3ii54.js":"125ac75b7f5e","/mon-atelier/_next/static/chunks/34bsrwfyyva2_.js":"8a5f4a82c19b","/mon-atelier/_next/static/chunks/35mgp26ltafk5.js":"367199e29e5a","/mon-atelier/_next/static/chunks/37pncwaa4zb18.js":"9e9fbd9e48cc","/mon-atelier/_next/static/chunks/38mybjxxybkfj.js":"42a5cd10afa3","/mon-atelier/_next/static/chunks/3_h--fcm0ez60.js":"6d6cfff78ff2","/mon-atelier/_next/static/chunks/3b0sffzlo-fir.js":"bec37c14904f","/mon-atelier/_next/static/chunks/3d6nz9p6x1--2.js":"7f70886c4b78","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3ezie47lsn12-.js":"24fc1df98e8b","/mon-atelier/_next/static/chunks/3faxdig13hffi.js":"b173ba4ce568","/mon-atelier/_next/static/chunks/3lelosz9sfiai.js":"b28b86d4f7cd","/mon-atelier/_next/static/chunks/3lmhvhloxl2_y.js":"637ca5db67d5","/mon-atelier/_next/static/chunks/3nufodder6o9_.js":"14d8a2f5cf62","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3r8xybfwec-zm.js":"8d6359bbe1da","/mon-atelier/_next/static/chunks/44w0u6afak7va.js":"2b428c06047e","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_next/static/rKWZXWLyvDcypsBxkWboI/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/rKWZXWLyvDcypsBxkWboI/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/rKWZXWLyvDcypsBxkWboI/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"4e370b185759","/mon-atelier/_not-found/__next._tree.txt":"629b2f038e9b","/mon-atelier/_not-found/":"7ef29157c38f","/mon-atelier/_not-found/index.txt":"429517700f25","/mon-atelier/dessert/__next._tree.txt":"a124aed0e5ac","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"83d28e838566","/mon-atelier/dessert/bilan/__next._tree.txt":"188e121bbbc0","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"e8e3710e1dd9","/mon-atelier/dessert/bilan/":"80e601edd868","/mon-atelier/dessert/bilan/index.txt":"28bebb0bc68f","/mon-atelier/dessert/comprendre/__next._tree.txt":"daa73ca25c5e","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"4c9a63518e21","/mon-atelier/dessert/comprendre/":"3333dc0ba4cb","/mon-atelier/dessert/comprendre/index.txt":"bad4a657e332","/mon-atelier/dessert/courses/__next._tree.txt":"da2e44cbbc8d","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"a76805478a7c","/mon-atelier/dessert/courses/":"26e46ae7ee02","/mon-atelier/dessert/courses/index.txt":"408424749cb1","/mon-atelier/dessert/cout/__next._tree.txt":"fd37955c4c95","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"6e199ad943d1","/mon-atelier/dessert/cout/":"49eb93712559","/mon-atelier/dessert/cout/index.txt":"0dd1cb82ee08","/mon-atelier/dessert/cuisine/__next._tree.txt":"4f723ded6a7e","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"81e0ede257f7","/mon-atelier/dessert/cuisine/":"8d4d8de1d8f3","/mon-atelier/dessert/cuisine/index.txt":"bfd03c5e8c56","/mon-atelier/dessert/":"002cbf1afdac","/mon-atelier/dessert/index.txt":"68c3177929bb","/mon-atelier/dessert/planning/__next._tree.txt":"1e160e773855","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"c129d8c0aab5","/mon-atelier/dessert/planning/":"fcc1a1560def","/mon-atelier/dessert/planning/index.txt":"22386ffa3169","/mon-atelier/dessert/quantites/__next._tree.txt":"3781ba4a55cb","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"5e1336e0bc62","/mon-atelier/dessert/quantites/":"62c5816b693d","/mon-atelier/dessert/quantites/index.txt":"40e11984705b","/mon-atelier/formateur/__next._tree.txt":"3b50361a0b42","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"f4ab089d07f0","/mon-atelier/formateur/":"62c84fb65ae7","/mon-atelier/formateur/index.txt":"4318a4ffbaa2","/mon-atelier/four/__next._tree.txt":"03df8f2d4cfd","/mon-atelier/four/__next.four.__PAGE__.txt":"8a8ab51c7e70","/mon-atelier/four/":"1c7e4e1c5bd3","/mon-atelier/four/index.txt":"987bd002b346","/mon-atelier/":"60bab911077c","/mon-atelier/index.txt":"834e9fc717ec","/mon-atelier/livre/__next._tree.txt":"5480e9c346bc","/mon-atelier/livre/__next.livre.__PAGE__.txt":"7ecc8aaed879","/mon-atelier/livre/ajouter/__next._tree.txt":"6b27657bcf50","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"714c35326c80","/mon-atelier/livre/ajouter/":"751bc6c1417a","/mon-atelier/livre/ajouter/index.txt":"006d6246721e","/mon-atelier/livre/fiche/__next._tree.txt":"6b624285664a","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"4b6a1c65ff1a","/mon-atelier/livre/fiche/":"4d53f611488d","/mon-atelier/livre/fiche/index.txt":"b207529105e0","/mon-atelier/livre/":"d6761857a541","/mon-atelier/livre/index.txt":"574e6a1b2934","/mon-atelier/livre/lire/__next._tree.txt":"c64ec93e72ca","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"8f99960ca4d4","/mon-atelier/livre/lire/":"6633dd925ded","/mon-atelier/livre/lire/index.txt":"b5628653c707","/mon-atelier/materiel/__next._tree.txt":"fbe3839e47eb","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"b38ee3cb9e50","/mon-atelier/materiel/":"59d97e837efa","/mon-atelier/materiel/index.txt":"4be1994172b9","/mon-atelier/outils/__next._tree.txt":"c40fefe4fb12","/mon-atelier/outils/__next.outils.__PAGE__.txt":"3e6b72be02cb","/mon-atelier/outils/chocolats/__next._tree.txt":"92a95ec36e31","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"20f10fc85d34","/mon-atelier/outils/chocolats/":"dfbb2b32b7b0","/mon-atelier/outils/chocolats/index.txt":"0cb9ddfc89dc","/mon-atelier/outils/compositions/__next._tree.txt":"682fae1751f5","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"e05cb9173554","/mon-atelier/outils/compositions/":"34965eef3606","/mon-atelier/outils/compositions/index.txt":"b7249bc44215","/mon-atelier/outils/coupe/__next._tree.txt":"9c3c1069f599","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"50baea65029f","/mon-atelier/outils/coupe/":"3cd337d6ae4c","/mon-atelier/outils/coupe/index.txt":"50a68fb6eab5","/mon-atelier/outils/echelle/__next._tree.txt":"92c53e2d7d1c","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"6e45141cfa04","/mon-atelier/outils/echelle/":"6f9931401f34","/mon-atelier/outils/echelle/index.txt":"01a903b48ee1","/mon-atelier/outils/ganache-montee/__next._tree.txt":"59d68fd095e5","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"1e674e3a7a31","/mon-atelier/outils/ganache-montee/":"d636f4151d3e","/mon-atelier/outils/ganache-montee/index.txt":"6ab1ec4c4a09","/mon-atelier/outils/ganache/__next._tree.txt":"2c92d4181384","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"a44f9ef4ded7","/mon-atelier/outils/ganache/":"d5a0a84c1ca4","/mon-atelier/outils/ganache/index.txt":"c8faefae7c95","/mon-atelier/outils/gelatine/__next._tree.txt":"08f43d9969c5","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"4e361833e9b3","/mon-atelier/outils/gelatine/":"14b1dd64467f","/mon-atelier/outils/gelatine/index.txt":"3b9d87f93506","/mon-atelier/outils/":"04b1b9e39ea1","/mon-atelier/outils/index.txt":"beb132a3e7e6","/mon-atelier/outils/moule/__next._tree.txt":"084c1c9bfe95","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"4e9010d4662d","/mon-atelier/outils/moule/":"15d1b05a231a","/mon-atelier/outils/moule/index.txt":"0c4d7f78db65","/mon-atelier/outils/saveurs/__next._tree.txt":"52d29587d896","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"8d5dd9a5da15","/mon-atelier/outils/saveurs/":"05dd18e9cab6","/mon-atelier/outils/saveurs/index.txt":"a73963167678","/mon-atelier/outils/substitutions/__next._tree.txt":"d702855fe7cb","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"635264746525","/mon-atelier/outils/substitutions/":"a4225dc8dd3a","/mon-atelier/outils/substitutions/index.txt":"b28a5d6a785c","/mon-atelier/outils/sur-mesure/__next._tree.txt":"fc304f578585","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"9c552b621aa8","/mon-atelier/outils/sur-mesure/":"da1a3b80d035","/mon-atelier/outils/sur-mesure/index.txt":"78a7eab9795c","/mon-atelier/placard/__next._tree.txt":"8b3df4b9837a","/mon-atelier/placard/__next.placard.__PAGE__.txt":"c45c5bfb88a4","/mon-atelier/placard/":"17e3e6bf3900","/mon-atelier/placard/index.txt":"03d1ffe7b7d7","/mon-atelier/planning/__next._tree.txt":"f614a56e532f","/mon-atelier/planning/__next.planning.__PAGE__.txt":"ffcd454937fc","/mon-atelier/planning/":"a41e74fcd863","/mon-atelier/planning/index.txt":"d2cc9424d8b7","/mon-atelier/prix/__next._tree.txt":"d946ba0e0264","/mon-atelier/prix/__next.prix.__PAGE__.txt":"5ca8ecf09708","/mon-atelier/prix/":"43227240b21f","/mon-atelier/prix/index.txt":"b032f92d1892","/mon-atelier/progression/__next._tree.txt":"7f2ab7e4b9ee","/mon-atelier/progression/__next.progression.__PAGE__.txt":"628a66eaa01c","/mon-atelier/progression/comparer/__next._tree.txt":"536e9102cddb","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"a234f4598167","/mon-atelier/progression/comparer/":"c1e5024eecd1","/mon-atelier/progression/comparer/index.txt":"68387c01eab5","/mon-atelier/progression/":"3ca4f83ef969","/mon-atelier/progression/index.txt":"bdeb7254365b","/mon-atelier/progression/passeport/__next._tree.txt":"010cf2f56d5c","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"e468ec05766f","/mon-atelier/progression/passeport/":"a200769a0369","/mon-atelier/progression/passeport/index.txt":"57ec53101afb","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"e5d500581f24","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"2d7d03de3cd9","/mon-atelier/r/buche-framboise-sesame-noir/":"793680573e91","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"1cc9e7c4a375","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"b6d0fd6e0915","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"5989d01cf123","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"fcd65c0d517c","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"aa5139f54c41","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"624e2b0423a2","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"822f595899a5","/mon-atelier/r/buche-vanille-dulcey-pecan/":"1059a5a809be","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"4d6606cd2be1","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"ce362e740983","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"b54c6470b0f8","/mon-atelier/r/charlotte-framboise-pistache/":"3cdc18bffbc1","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"a6c282cbf5e8","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"8b3eb5cdc6bd","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"e7413c220d7d","/mon-atelier/r/ganache-chocolat-noir-65/":"4cec253eaaa1","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"474e4227eca6","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"6903ff38072d","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"ff527c17df85","/mon-atelier/r/macarons-meringue-italienne/":"7a70be1edf02","/mon-atelier/r/macarons-meringue-italienne/index.txt":"e8a0f2cfece5","/mon-atelier/r/madeleines/__next._tree.txt":"0f6da164d69a","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"d9b1e471162e","/mon-atelier/r/madeleines/":"9344d6dc639b","/mon-atelier/r/madeleines/index.txt":"6340b1b3aecb","/mon-atelier/r/paris-brest/__next._tree.txt":"73376026c19d","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"fc6bef855b1d","/mon-atelier/r/paris-brest/":"49a8dda7e465","/mon-atelier/r/paris-brest/index.txt":"ab4364edecbb","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"8a0c002e4275","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"a22664ba22a6","/mon-atelier/r/pate-sucree-amande/":"ac0260803880","/mon-atelier/r/pate-sucree-amande/index.txt":"ee0f77523be3","/mon-atelier/r/pate-sucree/__next._tree.txt":"8922ab76921f","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"b958a9c2bf15","/mon-atelier/r/pate-sucree/":"b180a8d26d80","/mon-atelier/r/pate-sucree/index.txt":"d38ead7283e4","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"0e649c9a1108","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"48e318a70b59","/mon-atelier/r/tartelette-3-citrons/":"f233c57004b9","/mon-atelier/r/tartelette-3-citrons/index.txt":"8a9ffb761ebd","/mon-atelier/rates/__next._tree.txt":"e1c5bc9c1b28","/mon-atelier/rates/__next.rates.__PAGE__.txt":"19799c301dd4","/mon-atelier/rates/":"2c973b663b10","/mon-atelier/rates/index.txt":"98f1fc5d695e","/mon-atelier/recettes/__next._tree.txt":"4791d69687d8","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"5024821362c8","/mon-atelier/recettes/cout/__next._tree.txt":"1cc5b060b439","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"96229f7f9176","/mon-atelier/recettes/cout/":"42cbbf96d11e","/mon-atelier/recettes/cout/index.txt":"eec3c81249c1","/mon-atelier/recettes/fiche/__next._tree.txt":"43fd7a753a07","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"aab92d6a5135","/mon-atelier/recettes/fiche/":"f11e8a383d86","/mon-atelier/recettes/fiche/index.txt":"1e657761fb49","/mon-atelier/recettes/":"43c698df28a0","/mon-atelier/recettes/index.txt":"4c039ed18310","/mon-atelier/recettes/modifier/__next._tree.txt":"ca2c24de5f6f","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"9f47375e1187","/mon-atelier/recettes/modifier/":"069307ce8790","/mon-atelier/recettes/modifier/index.txt":"305ea62f5680","/mon-atelier/recettes/nouvelle/__next._tree.txt":"c4f9c90dc5ed","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"a6e3d92bdca8","/mon-atelier/recettes/nouvelle/":"077d3235b7c8","/mon-atelier/recettes/nouvelle/index.txt":"beec0f532978","/mon-atelier/recettes/scanner/__next._tree.txt":"087a07529ab2","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"85b911db8189","/mon-atelier/recettes/scanner/":"150d9b3c9ff4","/mon-atelier/recettes/scanner/index.txt":"01488a94e7a6","/mon-atelier/recherche/__next._tree.txt":"555941e2178a","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"ad925a2f0362","/mon-atelier/recherche/":"200b623b7d1e","/mon-atelier/recherche/index.txt":"b87e9278ca27","/mon-atelier/reglages/__next._tree.txt":"b9713d5b8464","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"5ef7bf7d2642","/mon-atelier/reglages/":"34bfd122f10c","/mon-atelier/reglages/index.txt":"407b68aa74b7","/mon-atelier/restes/__next._tree.txt":"4928c21a5512","/mon-atelier/restes/__next.restes.__PAGE__.txt":"af7dbd626016","/mon-atelier/restes/":"f6cc3c83845b","/mon-atelier/restes/index.txt":"56638ae91bc5"};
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
