/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "ab6fdcbbb95a";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "5-EXXEvZI13UKGsam_NA-";
const COMPILEE_LE = "2026-12-26T17:59:44.901Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"f842d1c11274","/mon-atelier/404/":"f842d1c11274","/mon-atelier/__next.__PAGE__.txt":"00b72a2d7737","/mon-atelier/__next._tree.txt":"5a07d1718516","/mon-atelier/_next/static/5-EXXEvZI13UKGsam_NA-/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/5-EXXEvZI13UKGsam_NA-/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/5-EXXEvZI13UKGsam_NA-/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/chunks/0-a15yqjk0ekm.js":"bb814ee7b686","/mon-atelier/_next/static/chunks/01h9388wxn1p9.js":"16d19f8074e6","/mon-atelier/_next/static/chunks/0440qhl4iuwdn.js":"5ae203276462","/mon-atelier/_next/static/chunks/04ynz3_3ccdo6.js":"e6748f8dd2e3","/mon-atelier/_next/static/chunks/0619xpk1_o258.js":"a0683bb427ec","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0arnke3585aq8.js":"ce1c2789dd60","/mon-atelier/_next/static/chunks/0cn3zv53qvx67.js":"dc418d606d00","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0f2swa_yudlxs.js":"5f566ea03660","/mon-atelier/_next/static/chunks/0fo_w64vc1r45.js":"eead6a83d8ec","/mon-atelier/_next/static/chunks/0g3vb7f6faav6.js":"2b863fa17d93","/mon-atelier/_next/static/chunks/0ha8sfyda1404.js":"a58ca589adfa","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0kwur0owyaegh.js":"7add9c3ab607","/mon-atelier/_next/static/chunks/0lka_3sbes2gd.js":"12749212beac","/mon-atelier/_next/static/chunks/0lolpnlxv5b56.js":"88c763783c88","/mon-atelier/_next/static/chunks/0mfjpi5bbzkr0.css":"7b9fad7e4591","/mon-atelier/_next/static/chunks/0moza22sewgli.js":"f9f73d31f43e","/mon-atelier/_next/static/chunks/0qqi9chmrs8dr.js":"db15597fab54","/mon-atelier/_next/static/chunks/0rdo_5-o_yph3.js":"79983351ac88","/mon-atelier/_next/static/chunks/0vc_h2ktn5rrm.js":"5ffb5c664222","/mon-atelier/_next/static/chunks/0wgu87hjrhcze.js":"519b4dda5669","/mon-atelier/_next/static/chunks/0x55cvtlseu52.js":"b481e8cce43b","/mon-atelier/_next/static/chunks/0xno7d-elejtb.js":"e9ce27e1a1d0","/mon-atelier/_next/static/chunks/0y91z7kd9s919.js":"81b689099029","/mon-atelier/_next/static/chunks/1065agnyau12x.js":"ab54920e0721","/mon-atelier/_next/static/chunks/11if27sx38-mu.js":"1d61bab8188e","/mon-atelier/_next/static/chunks/11s2rs6kws46l.js":"fa64d5151d10","/mon-atelier/_next/static/chunks/11w703bka1_11.js":"28243005939e","/mon-atelier/_next/static/chunks/12g19s31wf11d.js":"c80f2e008484","/mon-atelier/_next/static/chunks/13ib4v1hw6alj.js":"772703c68276","/mon-atelier/_next/static/chunks/14k_jto-rb63w.js":"548643931093","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/17l9xwxlmixsn.js":"9754a7b98c45","/mon-atelier/_next/static/chunks/18-7_5yk89j-f.js":"97e5d632c393","/mon-atelier/_next/static/chunks/1_aa4m3m0lgjs.js":"bb036a170dea","/mon-atelier/_next/static/chunks/1a1jh6j50sz04.js":"0a6823d6fb5a","/mon-atelier/_next/static/chunks/1bbndab_i6im_.js":"d2ded62f8923","/mon-atelier/_next/static/chunks/1c-c25f_6uunc.js":"1fac4e2b201d","/mon-atelier/_next/static/chunks/1chlumfi9bxh1.js":"7554b5341ae0","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1ex74-osuuo0x.js":"c2268f16c0e3","/mon-atelier/_next/static/chunks/1g84jjl_kz4q-.js":"ebff19fd1fdf","/mon-atelier/_next/static/chunks/1h8dpah2o21k-.js":"83b81bb6eb77","/mon-atelier/_next/static/chunks/1hpl9b15y2xga.js":"2ce99ab5a264","/mon-atelier/_next/static/chunks/1hxs396yzh_q0.js":"26da9ecd7248","/mon-atelier/_next/static/chunks/1jptacpqk4jhi.js":"850de182f8fa","/mon-atelier/_next/static/chunks/1knwro4ywairx.js":"419f568e4435","/mon-atelier/_next/static/chunks/1lnxd5o46-5n0.js":"d59725077b36","/mon-atelier/_next/static/chunks/1lzei6gh8_zrg.js":"e264d3995dc6","/mon-atelier/_next/static/chunks/1q3pwjrhqbyka.js":"aadf5cac3248","/mon-atelier/_next/static/chunks/1r862-u5wpf50.js":"3b63064bc09f","/mon-atelier/_next/static/chunks/1sedknrdcu7e5.js":"8e2710a9271d","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1ta_o_jhy_ey5.js":"840463f5ec3f","/mon-atelier/_next/static/chunks/2-1e6vv_byxqe.js":"ba8b2ad398be","/mon-atelier/_next/static/chunks/202zcl8v62hih.js":"16b4bba090ea","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/23ayxsl8jpy08.js":"c7a443d88268","/mon-atelier/_next/static/chunks/23hzbxedhat39.js":"bf743934483d","/mon-atelier/_next/static/chunks/24ozza-vdcsnb.js":"dc42260f2be6","/mon-atelier/_next/static/chunks/25c8dn0ctvlml.js":"aee3f1957b0d","/mon-atelier/_next/static/chunks/25n0sb_bc50w6.js":"aa4dd6baf1a8","/mon-atelier/_next/static/chunks/28q5uqr5voxqa.js":"f06f832bbc91","/mon-atelier/_next/static/chunks/29eay9fthrkh1.js":"c2102c842756","/mon-atelier/_next/static/chunks/2d-7o6guerkos.js":"b7b15364fe6e","/mon-atelier/_next/static/chunks/2e-ey0oxq4lrs.js":"17abb4374113","/mon-atelier/_next/static/chunks/2jj5qehteij58.js":"59a817f2623e","/mon-atelier/_next/static/chunks/2lkmbowc6qpaw.js":"f7b583d6fc19","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2ocka9l96zlnq.js":"1b40c6d76b9d","/mon-atelier/_next/static/chunks/2pjuhbgsvl3mg.js":"8a80877e58eb","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2qd_xllt5_6z7.js":"376fce17c9b4","/mon-atelier/_next/static/chunks/2sl2w_jllod50.js":"0c7f712ca48a","/mon-atelier/_next/static/chunks/2wxl0lokx-5fx.js":"ed78be06e124","/mon-atelier/_next/static/chunks/2x6fsnh8amqk_.js":"b57e66b3fffb","/mon-atelier/_next/static/chunks/2yq5m99f0-y78.js":"f8e9ba34cf27","/mon-atelier/_next/static/chunks/2zv269vvajqeu.js":"8611e9c5d352","/mon-atelier/_next/static/chunks/303ksn0hlcb3d.js":"0d5b705ff2c1","/mon-atelier/_next/static/chunks/34sy7zw6qc-mw.js":"d1226867042f","/mon-atelier/_next/static/chunks/36q341v4h2y8h.js":"fd4ea30fd239","/mon-atelier/_next/static/chunks/38z-km_tref7n.js":"240e2fa352d9","/mon-atelier/_next/static/chunks/397oevk0645eq.js":"690a147544bd","/mon-atelier/_next/static/chunks/3_n4x7wlff9oy.js":"b6e84629bcc1","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3c2kecj3azjzy.js":"0e89c32f1cb4","/mon-atelier/_next/static/chunks/3c7g_n7evyt6c.js":"124ee164b73c","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3euscvqjtyx4h.js":"635c09e4cf9a","/mon-atelier/_next/static/chunks/3fkhrczarueq8.js":"27fac3678a04","/mon-atelier/_next/static/chunks/3fywclqr1_gau.js":"7e8a6f6b3f2f","/mon-atelier/_next/static/chunks/3gotqahfuqupd.js":"61b1d25cdc55","/mon-atelier/_next/static/chunks/3h196s9n334ov.js":"51016972dcd9","/mon-atelier/_next/static/chunks/3h2r4_qq9pm98.js":"94f308d86677","/mon-atelier/_next/static/chunks/3hdznyt6oe-bq.js":"d572a050937c","/mon-atelier/_next/static/chunks/3kf7887o5-214.js":"c2ad09709fcb","/mon-atelier/_next/static/chunks/3khh0qw25-mjp.js":"5f1e39b9c22f","/mon-atelier/_next/static/chunks/3loew4960_ilk.js":"a72c62519ecd","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3pk71ssl75tvz.js":"8e9cb7e4888f","/mon-atelier/_next/static/chunks/3qox5wtz7_iko.js":"2da84a3c6b01","/mon-atelier/_next/static/chunks/3r7fmz2_jj9gt.js":"d09f28fc0aa7","/mon-atelier/_next/static/chunks/3rvt9d_o12ps1.js":"1583c5257a74","/mon-atelier/_next/static/chunks/3v0yn90kwmiqw.js":"7ebcc0d458f0","/mon-atelier/_next/static/chunks/3v2qkbq-ql26_.js":"2eb3a557e9c8","/mon-atelier/_next/static/chunks/3ve-99l3r74jr.js":"54a94a9de166","/mon-atelier/_next/static/chunks/3vjlc0-dh7sen.js":"adda05a21c1b","/mon-atelier/_next/static/chunks/3x_a2i5c-ozrl.js":"d389d3b1af4e","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/3zj1f6pi-eefv.js":"66db9ee6da24","/mon-atelier/_next/static/chunks/3zj4_u0buj8yp.js":"b1248e194fad","/mon-atelier/_next/static/chunks/40ynpva5jx990.js":"90c60c706599","/mon-atelier/_next/static/chunks/439fdq05hrshc.js":"7b1923107fe9","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"8de3d868e19b","/mon-atelier/_not-found/__next._tree.txt":"1853f36442ca","/mon-atelier/_not-found/":"f842d1c11274","/mon-atelier/_not-found/index.txt":"248ecb9d6f13","/mon-atelier/commandes/__next._tree.txt":"265ece2cf6bb","/mon-atelier/commandes/__next.commandes.__PAGE__.txt":"d4cf7ffd2e66","/mon-atelier/commandes/bon/__next._tree.txt":"f6979fa6cbd3","/mon-atelier/commandes/bon/__next.commandes.bon.__PAGE__.txt":"f8ada06d56b4","/mon-atelier/commandes/bon/":"b75115854140","/mon-atelier/commandes/bon/index.txt":"fb57ab4edd0b","/mon-atelier/commandes/":"5d0774f8ad69","/mon-atelier/commandes/index.txt":"cb1ae6463648","/mon-atelier/dessert/__next._tree.txt":"3303b7da50ad","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"957d38bed283","/mon-atelier/dessert/bilan/__next._tree.txt":"04166a90c9b6","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"37dce6a15f6a","/mon-atelier/dessert/bilan/":"9071405697b0","/mon-atelier/dessert/bilan/index.txt":"ecbcb9438b03","/mon-atelier/dessert/comprendre/__next._tree.txt":"320b5f73c2c6","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"5c6d1109809e","/mon-atelier/dessert/comprendre/":"8ff79eac02a9","/mon-atelier/dessert/comprendre/index.txt":"88afc35ffb79","/mon-atelier/dessert/courses/__next._tree.txt":"fd311bd546ee","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"d7598f789def","/mon-atelier/dessert/courses/":"6b5b5bdfe291","/mon-atelier/dessert/courses/index.txt":"6a8c072c5cd8","/mon-atelier/dessert/cout/__next._tree.txt":"f9e935d69d35","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"94d4780a666a","/mon-atelier/dessert/cout/":"1e9635c8feb5","/mon-atelier/dessert/cout/index.txt":"05c5c2204571","/mon-atelier/dessert/cuisine/__next._tree.txt":"cfef7845264f","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"e502519c0567","/mon-atelier/dessert/cuisine/":"87d6c686e2af","/mon-atelier/dessert/cuisine/index.txt":"6cefdc0d59a3","/mon-atelier/dessert/":"e6dbdf314178","/mon-atelier/dessert/index.txt":"ce4515e49f48","/mon-atelier/dessert/planning/__next._tree.txt":"d5d8027bba59","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"8fad075acab6","/mon-atelier/dessert/planning/":"29bbe4d3bc0d","/mon-atelier/dessert/planning/index.txt":"649fa125aec1","/mon-atelier/dessert/quantites/__next._tree.txt":"81ee08ba41f2","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"979a5fbc9d46","/mon-atelier/dessert/quantites/":"f7c433dc7f34","/mon-atelier/dessert/quantites/index.txt":"0b2bab3149ce","/mon-atelier/formateur/__next._tree.txt":"1966566aa952","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"3e757df48544","/mon-atelier/formateur/":"8cebc06c2948","/mon-atelier/formateur/index.txt":"c9b6346e8685","/mon-atelier/four/__next._tree.txt":"0188ae8f05ea","/mon-atelier/four/__next.four.__PAGE__.txt":"40199a76a852","/mon-atelier/four/":"62b9a52f9d72","/mon-atelier/four/index.txt":"0f2ba2d93713","/mon-atelier/galerie/__next._tree.txt":"7eea48eeb32b","/mon-atelier/galerie/__next.galerie.__PAGE__.txt":"80317a0984e7","/mon-atelier/galerie/":"fd79bb8f542c","/mon-atelier/galerie/index.txt":"b8307e4c6864","/mon-atelier/galerie/montage/__next._tree.txt":"37fa3fab2fe5","/mon-atelier/galerie/montage/__next.galerie.montage.__PAGE__.txt":"ff9f914c932b","/mon-atelier/galerie/montage/":"49753427f9c5","/mon-atelier/galerie/montage/index.txt":"2c2870d01dd6","/mon-atelier/":"3d38f56709f4","/mon-atelier/index.txt":"5ae4817793b8","/mon-atelier/livre/__next._tree.txt":"26d255a27fdc","/mon-atelier/livre/__next.livre.__PAGE__.txt":"0227b2cb03d7","/mon-atelier/livre/ajouter/__next._tree.txt":"7e9e7692f490","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"145801e82d8f","/mon-atelier/livre/ajouter/":"58584d9060eb","/mon-atelier/livre/ajouter/index.txt":"50f912546519","/mon-atelier/livre/fiche/__next._tree.txt":"a686fb5658b3","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"4ee9091de6a4","/mon-atelier/livre/fiche/":"0a47af10d213","/mon-atelier/livre/fiche/index.txt":"e4e1b6c7d87d","/mon-atelier/livre/":"7307348d428d","/mon-atelier/livre/index.txt":"610f589f90c0","/mon-atelier/livre/lire/__next._tree.txt":"548208ca2e2a","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"8dca88e490ad","/mon-atelier/livre/lire/":"09a1d98c9b5d","/mon-atelier/livre/lire/index.txt":"ad581068a61a","/mon-atelier/materiel/__next._tree.txt":"1831100f20e2","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"ed185935f049","/mon-atelier/materiel/":"b357318b244c","/mon-atelier/materiel/index.txt":"fba98684f7ee","/mon-atelier/moi/__next._tree.txt":"a1b6e888e2b6","/mon-atelier/moi/__next.moi.__PAGE__.txt":"2de66c50d46f","/mon-atelier/moi/":"91d48cad1fbe","/mon-atelier/moi/index.txt":"e548a8f29401","/mon-atelier/outils/__next._tree.txt":"f63f57c5ba2b","/mon-atelier/outils/__next.outils.__PAGE__.txt":"450e0b61ca1c","/mon-atelier/outils/chocolats/__next._tree.txt":"f0390786adce","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"43114dd1803e","/mon-atelier/outils/chocolats/":"3f3adba43ae7","/mon-atelier/outils/chocolats/index.txt":"b381a9770624","/mon-atelier/outils/compositions/__next._tree.txt":"10f8898134be","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"f2d8e62dca94","/mon-atelier/outils/compositions/":"6eb4cd48f518","/mon-atelier/outils/compositions/index.txt":"412e01f43b06","/mon-atelier/outils/coupe/__next._tree.txt":"21f54f552415","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"3cb736d6f21e","/mon-atelier/outils/coupe/":"7837a3538c22","/mon-atelier/outils/coupe/index.txt":"59a6b34fa418","/mon-atelier/outils/echelle/__next._tree.txt":"ed9e5e70c5fe","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"e6add01a1afd","/mon-atelier/outils/echelle/":"4d5ed6d91e5f","/mon-atelier/outils/echelle/index.txt":"72bcccfb7065","/mon-atelier/outils/ganache-montee/__next._tree.txt":"f03117e6a0b5","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"beb6484b54b7","/mon-atelier/outils/ganache-montee/":"d13ccb8c48d0","/mon-atelier/outils/ganache-montee/index.txt":"24d2d2a7ec02","/mon-atelier/outils/ganache/__next._tree.txt":"d3336321d502","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"ce8dbaafe516","/mon-atelier/outils/ganache/":"3276f3ba394b","/mon-atelier/outils/ganache/index.txt":"cbebaf113cc5","/mon-atelier/outils/gelatine/__next._tree.txt":"63ff2cbb97b3","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"5497d80da7d7","/mon-atelier/outils/gelatine/":"c6dd9b422d71","/mon-atelier/outils/gelatine/index.txt":"a8b34bb78f04","/mon-atelier/outils/":"cf2ccec585c4","/mon-atelier/outils/index.txt":"40cb5dd9e05d","/mon-atelier/outils/moule/__next._tree.txt":"eefaaaf2b3af","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"cfc620a68833","/mon-atelier/outils/moule/":"6571caeed3b0","/mon-atelier/outils/moule/index.txt":"764ff9ecef2c","/mon-atelier/outils/saveurs/__next._tree.txt":"346d35d067ae","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"add604d2e472","/mon-atelier/outils/saveurs/":"cf71a405e595","/mon-atelier/outils/saveurs/index.txt":"d4e9f738a20c","/mon-atelier/outils/substitutions/__next._tree.txt":"79afd1720667","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"c606ce029041","/mon-atelier/outils/substitutions/":"5bd197f50e1a","/mon-atelier/outils/substitutions/index.txt":"22d810037f5f","/mon-atelier/outils/sur-mesure/__next._tree.txt":"9088a83d328a","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"93868e6d9b67","/mon-atelier/outils/sur-mesure/":"416db051bd9f","/mon-atelier/outils/sur-mesure/index.txt":"9590b30cfddb","/mon-atelier/placard/__next._tree.txt":"15ec3f6dd9ca","/mon-atelier/placard/__next.placard.__PAGE__.txt":"9f4009c928cb","/mon-atelier/placard/":"465c083e189c","/mon-atelier/placard/index.txt":"fb49dfd173de","/mon-atelier/planning/__next._tree.txt":"53e20f13d194","/mon-atelier/planning/__next.planning.__PAGE__.txt":"4758adc5a0ed","/mon-atelier/planning/":"15b72f3d416c","/mon-atelier/planning/index.txt":"ef1e3ba40d03","/mon-atelier/prix/__next._tree.txt":"02bb650e3ba1","/mon-atelier/prix/__next.prix.__PAGE__.txt":"c8e8f8316900","/mon-atelier/prix/":"65e1724f314b","/mon-atelier/prix/index.txt":"73460c7a1741","/mon-atelier/progression/__next._tree.txt":"556c447ad3de","/mon-atelier/progression/__next.progression.__PAGE__.txt":"1866cf823d98","/mon-atelier/progression/bilan/__next._tree.txt":"2c1e8dbf0bb5","/mon-atelier/progression/bilan/__next.progression.bilan.__PAGE__.txt":"1e8f2c7cf079","/mon-atelier/progression/bilan/":"75114a4bb9e1","/mon-atelier/progression/bilan/index.txt":"32365cbe6cde","/mon-atelier/progression/bilan/story/__next._tree.txt":"6ba64ffb9165","/mon-atelier/progression/bilan/story/__next.progression.bilan.story.__PAGE__.txt":"4d17592d33de","/mon-atelier/progression/bilan/story/":"32b254bea00c","/mon-atelier/progression/bilan/story/index.txt":"592dd19acfd5","/mon-atelier/progression/comparer/__next._tree.txt":"61890094449b","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"52324ddc67bb","/mon-atelier/progression/comparer/":"e1a403843345","/mon-atelier/progression/comparer/index.txt":"10b082818b2d","/mon-atelier/progression/":"87911b8c6b05","/mon-atelier/progression/index.txt":"b1ab9ef22091","/mon-atelier/progression/passeport/__next._tree.txt":"ce4f7559630a","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"19c6cfef9ec6","/mon-atelier/progression/passeport/":"b0d9b1f06816","/mon-atelier/progression/passeport/index.txt":"89a93eb30a1d","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"a16712af60c6","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"d6ce6bf855dd","/mon-atelier/r/buche-framboise-sesame-noir/":"50a0c9042432","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"b24dc2b1a97f","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"ae6038675b6f","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"eac199ca0192","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"5b5398ad1183","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"b0e5f5e78489","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"1aaaabd49ce8","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"626fb873a3c2","/mon-atelier/r/buche-vanille-dulcey-pecan/":"fcd668c01af8","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"19ab578ccb4c","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"960964f24012","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"839a8dc4d032","/mon-atelier/r/charlotte-framboise-pistache/":"6b4910858355","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"34704c12c952","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"7079cff36005","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"cbfbccac8329","/mon-atelier/r/ganache-chocolat-noir-65/":"5dd53cbd5cf4","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"5b1c1faee634","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"3f7bbb7008c6","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"2e376f3ccba0","/mon-atelier/r/macarons-meringue-italienne/":"9b8179955e4c","/mon-atelier/r/macarons-meringue-italienne/index.txt":"3ad52358a9e2","/mon-atelier/r/madeleines/__next._tree.txt":"f1afc886e54f","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"8e6be8470533","/mon-atelier/r/madeleines/":"df53d2cf9399","/mon-atelier/r/madeleines/index.txt":"fce8a89b48d4","/mon-atelier/r/paris-brest/__next._tree.txt":"18e6b06c923b","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"8c5b0d396219","/mon-atelier/r/paris-brest/":"66c0f604e7cf","/mon-atelier/r/paris-brest/index.txt":"a6b0630bbe6c","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"624aab57168e","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"ff0f977f7b48","/mon-atelier/r/pate-sucree-amande/":"8ecbebc1b801","/mon-atelier/r/pate-sucree-amande/index.txt":"4d5f4082e91e","/mon-atelier/r/pate-sucree/__next._tree.txt":"a8a9fb95ddbd","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"5783b37883ad","/mon-atelier/r/pate-sucree/":"f7ad71771e9f","/mon-atelier/r/pate-sucree/index.txt":"140772d03033","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"a2667f7eb00a","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"973275577316","/mon-atelier/r/tartelette-3-citrons/":"e35d34c9741e","/mon-atelier/r/tartelette-3-citrons/index.txt":"03f025a89f09","/mon-atelier/rates/__next._tree.txt":"b756976ea838","/mon-atelier/rates/__next.rates.__PAGE__.txt":"11de40482c3e","/mon-atelier/rates/":"0c7c850be67a","/mon-atelier/rates/index.txt":"b3cda547de9f","/mon-atelier/realisations/__next._tree.txt":"349f5b688248","/mon-atelier/realisations/__next.realisations.__PAGE__.txt":"df591f8fb91b","/mon-atelier/realisations/essai/__next._tree.txt":"039c86298909","/mon-atelier/realisations/essai/__next.realisations.essai.__PAGE__.txt":"f248492202ce","/mon-atelier/realisations/essai/":"c02426fb0202","/mon-atelier/realisations/essai/index.txt":"7b970bc5b5b5","/mon-atelier/realisations/":"ba481abb899f","/mon-atelier/realisations/index.txt":"846bd7e0f8c9","/mon-atelier/realisations/nouvelle/__next._tree.txt":"ac1eaf7a18d8","/mon-atelier/realisations/nouvelle/__next.realisations.nouvelle.__PAGE__.txt":"97432bf1dc9e","/mon-atelier/realisations/nouvelle/":"46836961bc41","/mon-atelier/realisations/nouvelle/index.txt":"846f7c6fcd2f","/mon-atelier/recettes/__next._tree.txt":"3a9ee2974675","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"e6696d1ea889","/mon-atelier/recettes/cout/__next._tree.txt":"3cd3791ff53e","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"7c69cc1bf9c3","/mon-atelier/recettes/cout/":"df9fe29d23ff","/mon-atelier/recettes/cout/index.txt":"cb0ce72502de","/mon-atelier/recettes/fiche/__next._tree.txt":"233cca8348a0","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"39f07a06359c","/mon-atelier/recettes/fiche/":"873e3fbbad81","/mon-atelier/recettes/fiche/index.txt":"023171c2167d","/mon-atelier/recettes/":"356448587f0f","/mon-atelier/recettes/index.txt":"3a3917dadd8f","/mon-atelier/recettes/modifier/__next._tree.txt":"392ba192fca8","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"5c7f2e828706","/mon-atelier/recettes/modifier/":"cb7a3b14dee1","/mon-atelier/recettes/modifier/index.txt":"2dd2077817b9","/mon-atelier/recettes/nouvelle/__next._tree.txt":"978a51ae0551","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"35ce61bd3ae3","/mon-atelier/recettes/nouvelle/":"8fdabdefc2bc","/mon-atelier/recettes/nouvelle/index.txt":"bddf2acf4145","/mon-atelier/recettes/scanner/__next._tree.txt":"42b583b1d83f","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"a0442ca035e1","/mon-atelier/recettes/scanner/":"e6bed4bd3c4f","/mon-atelier/recettes/scanner/index.txt":"6c172ba5daba","/mon-atelier/recherche/__next._tree.txt":"04c20d830069","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"4f271157e5a8","/mon-atelier/recherche/":"bbd9c6cadc5e","/mon-atelier/recherche/index.txt":"b3016634f331","/mon-atelier/reglages/__next._tree.txt":"4fe22e032a9a","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"0a48294d7f1f","/mon-atelier/reglages/":"d5bab25cb6a1","/mon-atelier/reglages/index.txt":"9a9314f6fc36","/mon-atelier/restes/__next._tree.txt":"8ca20764c712","/mon-atelier/restes/__next.restes.__PAGE__.txt":"8da79a2094a5","/mon-atelier/restes/":"ba3f169c4b55","/mon-atelier/restes/index.txt":"a7e46d2d8564","/mon-atelier/vente/__next._tree.txt":"c38ae96506bd","/mon-atelier/vente/__next.vente.__PAGE__.txt":"5a0b3d6b568d","/mon-atelier/vente/":"0cae0f359e95","/mon-atelier/vente/index.txt":"1635ea01dd19","/mon-atelier/vente/prix/__next._tree.txt":"ddd4f70eb7a7","/mon-atelier/vente/prix/__next.vente.prix.__PAGE__.txt":"197e78a0c98a","/mon-atelier/vente/prix/":"63237160d523","/mon-atelier/vente/prix/index.txt":"c88d154aa119"};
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
