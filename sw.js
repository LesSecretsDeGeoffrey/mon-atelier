/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "ff9987267472";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "cMDpQ2LgOXbQ2M_8qgqC_";
const COMPILEE_LE = "2026-12-25T09:38:58.461Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"f72c46480cfb","/mon-atelier/404/":"f72c46480cfb","/mon-atelier/__next.__PAGE__.txt":"93917f84ff50","/mon-atelier/__next._tree.txt":"845ec67f772f","/mon-atelier/_next/static/cMDpQ2LgOXbQ2M_8qgqC_/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/cMDpQ2LgOXbQ2M_8qgqC_/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/cMDpQ2LgOXbQ2M_8qgqC_/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/chunks/0-1hxw3m_vzzg.js":"8d6988b8ea4d","/mon-atelier/_next/static/chunks/00652ot0wo91_.js":"7061902c6e2e","/mon-atelier/_next/static/chunks/00cjikx_tyka3.js":"88da08348d99","/mon-atelier/_next/static/chunks/00ki0xpzetc2p.js":"3e077ed7bd12","/mon-atelier/_next/static/chunks/02f-n8di4mptf.js":"44df58e1e215","/mon-atelier/_next/static/chunks/02y0ejr3bz02e.js":"57784996c57c","/mon-atelier/_next/static/chunks/02ym3d2ak80gh.js":"95f7c99733d1","/mon-atelier/_next/static/chunks/030131n_g5q6_.js":"30f5b1090018","/mon-atelier/_next/static/chunks/04mz11-_fx7nm.js":"8cfbca3d46ee","/mon-atelier/_next/static/chunks/07_dk529-2o7y.js":"226e7cb6e1ec","/mon-atelier/_next/static/chunks/07ivvts3eknp4.js":"ac8d34fe5358","/mon-atelier/_next/static/chunks/07y0znuecvmx2.js":"fbc566a9e322","/mon-atelier/_next/static/chunks/08-mnxpp9y6b2.js":"17ecd513dfd2","/mon-atelier/_next/static/chunks/08q3aa8dr3gi_.js":"c81ad3554283","/mon-atelier/_next/static/chunks/094uoe-bla-b9.js":"cdafdd93e9ac","/mon-atelier/_next/static/chunks/0_30v3-3g4j80.js":"f5fc93a2a90d","/mon-atelier/_next/static/chunks/0a2ca_box00ao.js":"a66faccc7247","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0g3vb7f6faav6.js":"2b863fa17d93","/mon-atelier/_next/static/chunks/0gbxhcltfh4lh.js":"d14059ad4dae","/mon-atelier/_next/static/chunks/0i6ubr0z83tec.js":"c7ab43c4b877","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0jrupdlsjphmf.js":"f03391ad06ae","/mon-atelier/_next/static/chunks/0k5rm4t80ei_d.js":"1cd91f34c235","/mon-atelier/_next/static/chunks/0kao8l6hgfj29.js":"5b7c6574dc63","/mon-atelier/_next/static/chunks/0khfzz96-321i.js":"587d67e89b64","/mon-atelier/_next/static/chunks/0nzjqnxtst98q.js":"2410eadd5f74","/mon-atelier/_next/static/chunks/0qqi9chmrs8dr.js":"db15597fab54","/mon-atelier/_next/static/chunks/0tyfg_qn-sxww.js":"cc363ad4f286","/mon-atelier/_next/static/chunks/0yq5yazpuvmk7.js":"88a517e3c238","/mon-atelier/_next/static/chunks/1-z46cs_kvxh0.js":"6245363e06ce","/mon-atelier/_next/static/chunks/10rjv3yligmya.js":"0c81db138c3c","/mon-atelier/_next/static/chunks/127athqritptt.css":"685ac1ee773e","/mon-atelier/_next/static/chunks/14m8ihzpsie2a.js":"f8385e805ed5","/mon-atelier/_next/static/chunks/15-u9y-fk-5tm.js":"16b60dbfabb7","/mon-atelier/_next/static/chunks/15lst1l66u3p7.js":"b9aa828d4369","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/174105vl3xiwi.js":"ef636a15c9ff","/mon-atelier/_next/static/chunks/1c-c25f_6uunc.js":"1fac4e2b201d","/mon-atelier/_next/static/chunks/1c2qcrh77supv.js":"87893f9ca9ea","/mon-atelier/_next/static/chunks/1e4bj2n7rg4xz.js":"a7a1e57cfa12","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1g84jjl_kz4q-.js":"ebff19fd1fdf","/mon-atelier/_next/static/chunks/1h4nznu7jtken.js":"eb136cdb4882","/mon-atelier/_next/static/chunks/1iu99dulx-2q4.js":"a30ee4606a6e","/mon-atelier/_next/static/chunks/1l3kjgx-1kx-g.js":"8b539abc5415","/mon-atelier/_next/static/chunks/1q7hn-fkg_8i8.js":"836cf265959d","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1uhohbrrk-pj-.js":"0d3ac8e51bf7","/mon-atelier/_next/static/chunks/1xu7l645_-joh.js":"a8109340ca3f","/mon-atelier/_next/static/chunks/1ztsdo39d770q.js":"2306c99a8695","/mon-atelier/_next/static/chunks/20poxgpo7tcn6.js":"3b3b95b0e950","/mon-atelier/_next/static/chunks/20xlpt30172ua.js":"14afc8b4efef","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/21fi8nthivkdt.js":"3b7b7605b905","/mon-atelier/_next/static/chunks/285r-c9wnm3t_.js":"2075d4580ba3","/mon-atelier/_next/static/chunks/29eay9fthrkh1.js":"c2102c842756","/mon-atelier/_next/static/chunks/2_xyepsublyj4.js":"e20ce3276ecb","/mon-atelier/_next/static/chunks/2b-5u8u8tzkir.js":"c3281b1a701e","/mon-atelier/_next/static/chunks/2d-7o6guerkos.js":"b7b15364fe6e","/mon-atelier/_next/static/chunks/2fcvbael5xibu.js":"66898089d668","/mon-atelier/_next/static/chunks/2gtkz-h_7vyx8.js":"641f3bb8e0f0","/mon-atelier/_next/static/chunks/2j73ip2ca8rxu.js":"2d2a24aae3c3","/mon-atelier/_next/static/chunks/2miiansytuxj-.js":"2822a0826889","/mon-atelier/_next/static/chunks/2npenamoaug2u.js":"f9b118c08d51","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2q-y2gket913f.js":"8a4e173bc9cf","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2rde5ypiafta5.js":"62f45fc6af2f","/mon-atelier/_next/static/chunks/2y0fe5zt_czvp.js":"d0a3572698b6","/mon-atelier/_next/static/chunks/2yq5m99f0-y78.js":"f8e9ba34cf27","/mon-atelier/_next/static/chunks/3-g7xaptn0zl-.js":"45c626adc792","/mon-atelier/_next/static/chunks/304yn9z7cc_0u.js":"2cd20449ec54","/mon-atelier/_next/static/chunks/34u_xxiky65ru.js":"8457dd47aa1a","/mon-atelier/_next/static/chunks/38_-8objkaa1l.js":"892338690c6e","/mon-atelier/_next/static/chunks/38mybjxxybkfj.js":"42a5cd10afa3","/mon-atelier/_next/static/chunks/39-1o1y3glbhb.js":"6becad5a46c5","/mon-atelier/_next/static/chunks/3bkh5zi-tlav2.js":"6f1c872fb67b","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3ezie47lsn12-.js":"24fc1df98e8b","/mon-atelier/_next/static/chunks/3faxdig13hffi.js":"b173ba4ce568","/mon-atelier/_next/static/chunks/3fg8_5_q4szk1.js":"158422c1df66","/mon-atelier/_next/static/chunks/3j_5ja7j98gek.js":"d912a97201a0","/mon-atelier/_next/static/chunks/3k7ryixn8qomp.js":"26810823ce19","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3qdgxjybbwkhm.js":"340a64ed8af4","/mon-atelier/_next/static/chunks/3tswoeba1ucgn.js":"55fe2ba2ee53","/mon-atelier/_next/static/chunks/3ve-99l3r74jr.js":"54a94a9de166","/mon-atelier/_next/static/chunks/3ype7ebkhu0hf.js":"7a7f086feb6f","/mon-atelier/_next/static/chunks/42f8e5yz1cxd-.js":"2105061d4ea2","/mon-atelier/_next/static/chunks/42gsppckfpy00.js":"fe59ed294541","/mon-atelier/_next/static/chunks/43aof39wu_zzl.js":"8ff739363d40","/mon-atelier/_next/static/chunks/44w0u6afak7va.js":"2b428c06047e","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"2acfe7fb8856","/mon-atelier/_not-found/__next._tree.txt":"2ca46ef52d63","/mon-atelier/_not-found/":"f72c46480cfb","/mon-atelier/_not-found/index.txt":"33ed8fa87e9a","/mon-atelier/dessert/__next._tree.txt":"154e41e5b045","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"06cdb77b520a","/mon-atelier/dessert/bilan/__next._tree.txt":"42a48f5d17cb","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"f1c7f33430eb","/mon-atelier/dessert/bilan/":"d24208111f3c","/mon-atelier/dessert/bilan/index.txt":"adf096993c2b","/mon-atelier/dessert/comprendre/__next._tree.txt":"4273beabf1a8","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"1d0dde644ca5","/mon-atelier/dessert/comprendre/":"e15d329b50f4","/mon-atelier/dessert/comprendre/index.txt":"886ee88bd3ae","/mon-atelier/dessert/courses/__next._tree.txt":"f8d0d693d9a9","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"8b01f8a9caa8","/mon-atelier/dessert/courses/":"e5b7d9701e61","/mon-atelier/dessert/courses/index.txt":"53365bc185f2","/mon-atelier/dessert/cout/__next._tree.txt":"2a198e50620e","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"b1f6ac4ddd10","/mon-atelier/dessert/cout/":"7e2952ca98f0","/mon-atelier/dessert/cout/index.txt":"8440d18508ea","/mon-atelier/dessert/cuisine/__next._tree.txt":"336a917ceb4c","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"16216f936c97","/mon-atelier/dessert/cuisine/":"9ec6cf0c126e","/mon-atelier/dessert/cuisine/index.txt":"0d8e3e6f840d","/mon-atelier/dessert/":"1e65248603e4","/mon-atelier/dessert/index.txt":"80c401ffadb0","/mon-atelier/dessert/planning/__next._tree.txt":"0169948522b0","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"223d7976242d","/mon-atelier/dessert/planning/":"c41e096fa4b1","/mon-atelier/dessert/planning/index.txt":"21049d68c8d1","/mon-atelier/dessert/quantites/__next._tree.txt":"39aaa968e767","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"08ae51d7c6f8","/mon-atelier/dessert/quantites/":"8a5bb06833af","/mon-atelier/dessert/quantites/index.txt":"7da9fa8f64d2","/mon-atelier/formateur/__next._tree.txt":"bee6478d4cf7","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"39eb3cf00697","/mon-atelier/formateur/":"757f68133a37","/mon-atelier/formateur/index.txt":"05464f12a7a3","/mon-atelier/four/__next._tree.txt":"28da80abc6a9","/mon-atelier/four/__next.four.__PAGE__.txt":"037d84e27916","/mon-atelier/four/":"77f6327fbec2","/mon-atelier/four/index.txt":"fc9618ea5d2f","/mon-atelier/":"2bb4c285f79f","/mon-atelier/index.txt":"7b0020ed8ea4","/mon-atelier/livre/__next._tree.txt":"ac8344b66179","/mon-atelier/livre/__next.livre.__PAGE__.txt":"94cff498c2c1","/mon-atelier/livre/ajouter/__next._tree.txt":"beeca1776ed7","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"6223cc0cbc19","/mon-atelier/livre/ajouter/":"e6bd25bee485","/mon-atelier/livre/ajouter/index.txt":"acd22691309d","/mon-atelier/livre/fiche/__next._tree.txt":"5e96aa8c1830","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"d52749438c0a","/mon-atelier/livre/fiche/":"a57b1c11a3a6","/mon-atelier/livre/fiche/index.txt":"3d1b63e8078c","/mon-atelier/livre/":"c04410a5a021","/mon-atelier/livre/index.txt":"ed6c3c86b349","/mon-atelier/livre/lire/__next._tree.txt":"da8310c3cc08","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"7a067d4e2f8e","/mon-atelier/livre/lire/":"ce29a9a831f9","/mon-atelier/livre/lire/index.txt":"95cb8d189bcc","/mon-atelier/materiel/__next._tree.txt":"aa6d6c7c9ef0","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"aac059cd0ab2","/mon-atelier/materiel/":"b70965b54dc5","/mon-atelier/materiel/index.txt":"7412ad7cefa9","/mon-atelier/outils/__next._tree.txt":"81e5538b5e7e","/mon-atelier/outils/__next.outils.__PAGE__.txt":"a1421a589256","/mon-atelier/outils/chocolats/__next._tree.txt":"43d664942142","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"f73122d605ad","/mon-atelier/outils/chocolats/":"eb0518368e0f","/mon-atelier/outils/chocolats/index.txt":"dd05bd5ba400","/mon-atelier/outils/compositions/__next._tree.txt":"fadaac25d99d","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"e6d02d3e820c","/mon-atelier/outils/compositions/":"13cefab3d78d","/mon-atelier/outils/compositions/index.txt":"bb3ec2411b18","/mon-atelier/outils/coupe/__next._tree.txt":"0d7b11fbde31","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"a77f84d1efe8","/mon-atelier/outils/coupe/":"5ce9f8e590c2","/mon-atelier/outils/coupe/index.txt":"324309e0307a","/mon-atelier/outils/echelle/__next._tree.txt":"ac62b63eff99","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"9d283b3270d6","/mon-atelier/outils/echelle/":"03205c07e40e","/mon-atelier/outils/echelle/index.txt":"b09a362b3486","/mon-atelier/outils/ganache-montee/__next._tree.txt":"8f34940d0a79","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"7d44f9ae4aad","/mon-atelier/outils/ganache-montee/":"291afc2bab4e","/mon-atelier/outils/ganache-montee/index.txt":"ca4e970122e5","/mon-atelier/outils/ganache/__next._tree.txt":"41682778d550","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"9f0c325ba634","/mon-atelier/outils/ganache/":"4c8b2653a698","/mon-atelier/outils/ganache/index.txt":"649b285e5556","/mon-atelier/outils/gelatine/__next._tree.txt":"4ebfb6d3bf1f","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"9b2a1d8f168b","/mon-atelier/outils/gelatine/":"3b9b825f69d1","/mon-atelier/outils/gelatine/index.txt":"f3dd467cc1ea","/mon-atelier/outils/":"ac5e4a549100","/mon-atelier/outils/index.txt":"a072b2139a82","/mon-atelier/outils/moule/__next._tree.txt":"faff609d68bc","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"0d090b816997","/mon-atelier/outils/moule/":"7c3c6364ee19","/mon-atelier/outils/moule/index.txt":"bb363b43db4d","/mon-atelier/outils/saveurs/__next._tree.txt":"1a0af60e53af","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"f4510bf825d8","/mon-atelier/outils/saveurs/":"6a28011d2e63","/mon-atelier/outils/saveurs/index.txt":"c6508ecc93cc","/mon-atelier/outils/substitutions/__next._tree.txt":"5b5cd690f2f3","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"52f4e806523e","/mon-atelier/outils/substitutions/":"9746da6944bb","/mon-atelier/outils/substitutions/index.txt":"e3e2f545fe05","/mon-atelier/outils/sur-mesure/__next._tree.txt":"ce1d79fb2101","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"77b006a61648","/mon-atelier/outils/sur-mesure/":"e9564d139206","/mon-atelier/outils/sur-mesure/index.txt":"a9c9d958ff4a","/mon-atelier/placard/__next._tree.txt":"07688da8ac19","/mon-atelier/placard/__next.placard.__PAGE__.txt":"c4622d20d093","/mon-atelier/placard/":"92508c1a7ffe","/mon-atelier/placard/index.txt":"9e0e5ae77fba","/mon-atelier/planning/__next._tree.txt":"b0c83917a7da","/mon-atelier/planning/__next.planning.__PAGE__.txt":"df45941cd2f8","/mon-atelier/planning/":"c30d425f2591","/mon-atelier/planning/index.txt":"0dab16a90f71","/mon-atelier/prix/__next._tree.txt":"4923b37a77ba","/mon-atelier/prix/__next.prix.__PAGE__.txt":"e96d38311128","/mon-atelier/prix/":"04fef23fd4a1","/mon-atelier/prix/index.txt":"ca609cfc8838","/mon-atelier/progression/__next._tree.txt":"3e1b27f974ff","/mon-atelier/progression/__next.progression.__PAGE__.txt":"2b419f9a4c41","/mon-atelier/progression/comparer/__next._tree.txt":"bcdb5263e8cf","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"d91bdb23f21f","/mon-atelier/progression/comparer/":"d9f20ca6183a","/mon-atelier/progression/comparer/index.txt":"392ebbd1637e","/mon-atelier/progression/":"81b3081ea3da","/mon-atelier/progression/index.txt":"fedc1570d78e","/mon-atelier/progression/passeport/__next._tree.txt":"877d98281bba","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"003e9410d9ac","/mon-atelier/progression/passeport/":"4881091e7ffb","/mon-atelier/progression/passeport/index.txt":"e8096bb40cd2","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"31494b945393","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"baf62562dc60","/mon-atelier/r/buche-framboise-sesame-noir/":"1308f12fe4d6","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"f86239c4661e","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"9562292de7c6","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"73d167bcad0f","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"b771047756c6","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"2a815dff55c6","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"380b42195f94","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"5b3cca643945","/mon-atelier/r/buche-vanille-dulcey-pecan/":"da2b0bac3448","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"36f58ec388e0","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"6488cd337577","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"c2af413201c3","/mon-atelier/r/charlotte-framboise-pistache/":"48e0f5f9c753","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"c2ab6e432419","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"98173ea6f60d","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"1a29ac2149e3","/mon-atelier/r/ganache-chocolat-noir-65/":"4eb9d88e49a0","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"9a2741fa56bd","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"c10b2a025008","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"6fd926632c02","/mon-atelier/r/macarons-meringue-italienne/":"846bb6ffd61f","/mon-atelier/r/macarons-meringue-italienne/index.txt":"4562ae8bf56d","/mon-atelier/r/madeleines/__next._tree.txt":"c521185acfd4","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"d37616c594b1","/mon-atelier/r/madeleines/":"9be90ed2b0c8","/mon-atelier/r/madeleines/index.txt":"661907cb529a","/mon-atelier/r/paris-brest/__next._tree.txt":"377484ad60f2","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"10acc5448317","/mon-atelier/r/paris-brest/":"515a4361bfb3","/mon-atelier/r/paris-brest/index.txt":"5d47ca911866","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"e63c5d0d1f42","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"ea61a5614d52","/mon-atelier/r/pate-sucree-amande/":"748c4917b16d","/mon-atelier/r/pate-sucree-amande/index.txt":"3d036d42600e","/mon-atelier/r/pate-sucree/__next._tree.txt":"a9ea06b95782","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"2630c67ec860","/mon-atelier/r/pate-sucree/":"47cb0afa0bb8","/mon-atelier/r/pate-sucree/index.txt":"73727c417047","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"9842b8115fe8","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"219ba72e0e28","/mon-atelier/r/tartelette-3-citrons/":"8e153d936253","/mon-atelier/r/tartelette-3-citrons/index.txt":"4e2954331d68","/mon-atelier/rates/__next._tree.txt":"d02fa3e0f842","/mon-atelier/rates/__next.rates.__PAGE__.txt":"56b02257b24d","/mon-atelier/rates/":"c87a26a77807","/mon-atelier/rates/index.txt":"e84ef9d0983e","/mon-atelier/recettes/__next._tree.txt":"e4e812204ab3","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"f75670846098","/mon-atelier/recettes/cout/__next._tree.txt":"a61bc4971abb","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"0a416c41bc7b","/mon-atelier/recettes/cout/":"490e30d75492","/mon-atelier/recettes/cout/index.txt":"89fd53dfffc0","/mon-atelier/recettes/fiche/__next._tree.txt":"3c51350728fe","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"87249768eda0","/mon-atelier/recettes/fiche/":"3ffab0aa6b68","/mon-atelier/recettes/fiche/index.txt":"a208b4b4bd1e","/mon-atelier/recettes/":"357d8ea49a56","/mon-atelier/recettes/index.txt":"52090b4ee86c","/mon-atelier/recettes/modifier/__next._tree.txt":"c3eeb464f824","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"7eed99cff165","/mon-atelier/recettes/modifier/":"7bd63928c957","/mon-atelier/recettes/modifier/index.txt":"ed56aceb7c9e","/mon-atelier/recettes/nouvelle/__next._tree.txt":"1b6370b586dd","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"1f4817101cfe","/mon-atelier/recettes/nouvelle/":"d896a1bc8911","/mon-atelier/recettes/nouvelle/index.txt":"3faa7ee0b485","/mon-atelier/recettes/scanner/__next._tree.txt":"796e0e005a73","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"ba93fdf878c7","/mon-atelier/recettes/scanner/":"7a479c4e3967","/mon-atelier/recettes/scanner/index.txt":"25d9545b9afc","/mon-atelier/recherche/__next._tree.txt":"f56005281d19","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"741e2e5ca448","/mon-atelier/recherche/":"ce18e386623a","/mon-atelier/recherche/index.txt":"b73f3c10fab6","/mon-atelier/reglages/__next._tree.txt":"ec6cfe8cd94c","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"1e44759805c8","/mon-atelier/reglages/":"dc02a041fac2","/mon-atelier/reglages/index.txt":"d97d3bc427fd","/mon-atelier/restes/__next._tree.txt":"5b2ef53eaea6","/mon-atelier/restes/__next.restes.__PAGE__.txt":"ff42cd73aebd","/mon-atelier/restes/":"15f17aa8b4ec","/mon-atelier/restes/index.txt":"9a00691148a4"};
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
