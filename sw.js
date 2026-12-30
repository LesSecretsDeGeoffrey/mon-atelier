/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "00edbef6fc3f";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "HKSfUWsBkzY4SnuukaO-K";
const COMPILEE_LE = "2026-12-30T11:40:25.551Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"444b0b6ce22f","/mon-atelier/404/":"444b0b6ce22f","/mon-atelier/__next.__PAGE__.txt":"29dc6e2b1b47","/mon-atelier/__next._tree.txt":"f61f7ad7de32","/mon-atelier/_next/static/HKSfUWsBkzY4SnuukaO-K/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/HKSfUWsBkzY4SnuukaO-K/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/HKSfUWsBkzY4SnuukaO-K/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/chunks/00-jb4-catiee.js":"c5236cdb0bcd","/mon-atelier/_next/static/chunks/00rt22z_z-jq4.js":"7a9471b2ee81","/mon-atelier/_next/static/chunks/015wd5jn-pzhp.js":"51918376a236","/mon-atelier/_next/static/chunks/01pq9-afxb97b.js":"5d7f90146080","/mon-atelier/_next/static/chunks/01s5dd5z873qq.js":"289df09da7d7","/mon-atelier/_next/static/chunks/035nr0o4ozt_1.js":"f944a9eaa5bb","/mon-atelier/_next/static/chunks/03jrkmq1mx4eq.js":"53b152034a6d","/mon-atelier/_next/static/chunks/0705qi5tq41bp.js":"8fcf60a2f68a","/mon-atelier/_next/static/chunks/074smeib4-bi_.js":"9fa711059415","/mon-atelier/_next/static/chunks/076onhmakmptq.js":"d7d8c79571a6","/mon-atelier/_next/static/chunks/08w4-20msnka-.js":"8060dcc55d75","/mon-atelier/_next/static/chunks/099bfwrf_ov4a.js":"13496d0dda4d","/mon-atelier/_next/static/chunks/0_5z5st1uuzdt.js":"5fa6fb755753","/mon-atelier/_next/static/chunks/0_zoudh2srpat.js":"ecb35d2a195e","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0d11l5y-emyf3.js":"c2cc79f19a84","/mon-atelier/_next/static/chunks/0dgfqkomaf68h.js":"f6760c9b554d","/mon-atelier/_next/static/chunks/0fi418zr044gl.js":"f53582379142","/mon-atelier/_next/static/chunks/0itcg4papttit.js":"fcb6209f2f72","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0j18sgszl853h.js":"270f7ffb2d0f","/mon-atelier/_next/static/chunks/0jl7smei9ue0x.js":"14363b2e7b3b","/mon-atelier/_next/static/chunks/0ke8vn6c1ug0o.js":"f963eed40ad8","/mon-atelier/_next/static/chunks/0lolpnlxv5b56.js":"88c763783c88","/mon-atelier/_next/static/chunks/0lsnyi34ohu7s.js":"2fc0c57190f1","/mon-atelier/_next/static/chunks/0ngyyr0-uvh5p.js":"8f892987bd3e","/mon-atelier/_next/static/chunks/0nitbpgpx4n08.js":"1c20b7fc0294","/mon-atelier/_next/static/chunks/0o8lwessr3sl1.js":"97db19e4819f","/mon-atelier/_next/static/chunks/0ptlol1h0ekmt.js":"e9e0f235892c","/mon-atelier/_next/static/chunks/0pw5k74-k2rd0.js":"c92a76103a97","/mon-atelier/_next/static/chunks/0uaxf2ik2cjfy.js":"6377c52e039b","/mon-atelier/_next/static/chunks/0v5notrstzv8_.js":"2c652a986cd7","/mon-atelier/_next/static/chunks/0vontgv4khadf.js":"fb25b09fba84","/mon-atelier/_next/static/chunks/0wef4ssda4igw.js":"d6ab83c0c169","/mon-atelier/_next/static/chunks/0y__b3i9ttg88.js":"4413cca1b8fe","/mon-atelier/_next/static/chunks/1--69_s9jvqju.js":"5a7b3b38ba16","/mon-atelier/_next/static/chunks/1-3i5jzalgikn.js":"c8cc455a215c","/mon-atelier/_next/static/chunks/1-qxny0pzlabv.js":"4a6b1de8513d","/mon-atelier/_next/static/chunks/10y7wlhvrfb77.js":"1e6fd16f17ac","/mon-atelier/_next/static/chunks/11if27sx38-mu.js":"1d61bab8188e","/mon-atelier/_next/static/chunks/11sf9f2uc-akw.js":"dd2759b208ff","/mon-atelier/_next/static/chunks/12wp-zb-tflno.js":"b16c67ebc6b3","/mon-atelier/_next/static/chunks/13c3u8fpesi6g.js":"1a1071780958","/mon-atelier/_next/static/chunks/13ib4v1hw6alj.js":"772703c68276","/mon-atelier/_next/static/chunks/14lp8e-8ii3tr.js":"3863b82accb4","/mon-atelier/_next/static/chunks/157_cgkydt5wc.js":"ffeb0599fa3e","/mon-atelier/_next/static/chunks/15xl4yw6e6ba5.js":"6145643c7cc4","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/168kco7_-kaj1.js":"9ee8df379599","/mon-atelier/_next/static/chunks/18-s2j52trytb.js":"298deb267998","/mon-atelier/_next/static/chunks/189ddcitpqqeo.js":"89ae7758888a","/mon-atelier/_next/static/chunks/18wggaozdmard.js":"a7100be65e2a","/mon-atelier/_next/static/chunks/1_0j0svqwu-0f.js":"2b1cc220bbcb","/mon-atelier/_next/static/chunks/1_52rw1ewhyem.js":"957394eccc4a","/mon-atelier/_next/static/chunks/1_aa4m3m0lgjs.js":"bb036a170dea","/mon-atelier/_next/static/chunks/1_junl1jpf229.js":"eba90788d64b","/mon-atelier/_next/static/chunks/1brnj0wb3i036.js":"6d2bf4daf975","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1g70ylegclpi7.js":"8c538986ab87","/mon-atelier/_next/static/chunks/1gx8k-e7fuowb.js":"29f51b6b321f","/mon-atelier/_next/static/chunks/1hj2jfr77afyk.js":"6a659b268fb9","/mon-atelier/_next/static/chunks/1kbaw4lix9xla.js":"df6df7a6ea2e","/mon-atelier/_next/static/chunks/1ko7ngzq725s-.js":"2170c573f210","/mon-atelier/_next/static/chunks/1lsl19mq3sd1z.js":"d4f13649a561","/mon-atelier/_next/static/chunks/1m-yv4ob26591.js":"cb7d53510980","/mon-atelier/_next/static/chunks/1n4nomrqlqgt9.js":"41fe7c7b8a5d","/mon-atelier/_next/static/chunks/1pcc92j45tde3.js":"54a4fb6cd336","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1tbc6u0pbo_p0.js":"e31edfa64db4","/mon-atelier/_next/static/chunks/1ujht89v5gjuz.js":"866ed785f3f4","/mon-atelier/_next/static/chunks/1ww4kpjoswbfo.js":"4f71771c1526","/mon-atelier/_next/static/chunks/1x2jgr4oxlyux.js":"2a1078081abb","/mon-atelier/_next/static/chunks/1xdnh4zrqkukt.js":"ec48a619620d","/mon-atelier/_next/static/chunks/2-odthhdjkv8q.js":"2b827c0c4c73","/mon-atelier/_next/static/chunks/2038dgprue7oh.js":"ba3c105ef12d","/mon-atelier/_next/static/chunks/2168m-qt3yu0c.js":"8c57b0eba734","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/22n0a1kq8e5t-.js":"6f824aaa1237","/mon-atelier/_next/static/chunks/23aidt0fw_t49.js":"962d2e185533","/mon-atelier/_next/static/chunks/24dz2i39-kqrd.js":"3cefd71b2fe1","/mon-atelier/_next/static/chunks/24eh06xsbizee.js":"33c9a8c1654b","/mon-atelier/_next/static/chunks/257r-ns6ag872.js":"654af47d3167","/mon-atelier/_next/static/chunks/2_c48b7ftcnsn.js":"0f972358774e","/mon-atelier/_next/static/chunks/2cn12cry4rqn0.js":"c3db374b30c3","/mon-atelier/_next/static/chunks/2d3q4cqg40yj6.js":"c8b37dcc2557","/mon-atelier/_next/static/chunks/2eaa9zvo5y3gi.js":"b07a2f37e29c","/mon-atelier/_next/static/chunks/2eb0edc-ebmve.js":"623a8c836a77","/mon-atelier/_next/static/chunks/2ek1jbzd39mi_.js":"d331132b6a90","/mon-atelier/_next/static/chunks/2f66tylpj_36s.js":"af3409deb2ca","/mon-atelier/_next/static/chunks/2h1dtamig7_w5.js":"dc4aa653fb3b","/mon-atelier/_next/static/chunks/2hga1aibfa_w5.js":"214d5300530b","/mon-atelier/_next/static/chunks/2i9276sw0951z.js":"4aa2113b5aba","/mon-atelier/_next/static/chunks/2kvb_glf1hgku.js":"c7839ba95541","/mon-atelier/_next/static/chunks/2l3oe1yehpo7f.js":"9880005ae268","/mon-atelier/_next/static/chunks/2lamob_hk0p_3.js":"74dd636cbf70","/mon-atelier/_next/static/chunks/2nrp3qler1iu5.js":"b00f9b8503c2","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2o1m1e2xaedhf.js":"b55b02a0d306","/mon-atelier/_next/static/chunks/2q9a2ukhfnwb3.js":"14389f0805cb","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2r8zt7ukai-bx.js":"2954a00374e4","/mon-atelier/_next/static/chunks/2s18f4htb_8mg.js":"568b34a012d4","/mon-atelier/_next/static/chunks/2sl2w_jllod50.js":"0c7f712ca48a","/mon-atelier/_next/static/chunks/2tmj8ymyi2hrk.js":"9c18f297b995","/mon-atelier/_next/static/chunks/2u97bmypra-t-.css":"86d728edcc18","/mon-atelier/_next/static/chunks/2ufgktdsavfks.js":"babc16650a0b","/mon-atelier/_next/static/chunks/2ums65263affz.js":"bf8e1c3099f1","/mon-atelier/_next/static/chunks/2vrz7i5hu9hhq.js":"388d1deb0087","/mon-atelier/_next/static/chunks/2xmt36fl49ns2.js":"2b1a91f9114e","/mon-atelier/_next/static/chunks/2y83pw7rtswq_.js":"a3a7f408701d","/mon-atelier/_next/static/chunks/33kw-778j35wb.js":"314c96c6d436","/mon-atelier/_next/static/chunks/36sfd-lgve4jq.js":"a9747d0a489b","/mon-atelier/_next/static/chunks/3789wx5a1-_nm.js":"5726f359e57a","/mon-atelier/_next/static/chunks/37pncwaa4zb18.js":"9e9fbd9e48cc","/mon-atelier/_next/static/chunks/38h8hxp2jr4ho.js":"2a5b318a5166","/mon-atelier/_next/static/chunks/38s8yt3yirknj.js":"c85967c46131","/mon-atelier/_next/static/chunks/397oevk0645eq.js":"690a147544bd","/mon-atelier/_next/static/chunks/3afn_4n73b-dk.js":"7f01487afffb","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3ikn9810ks-zp.js":"1117c4f51bc5","/mon-atelier/_next/static/chunks/3k2ole0zccso3.js":"08158abd7200","/mon-atelier/_next/static/chunks/3kf7887o5-214.js":"c2ad09709fcb","/mon-atelier/_next/static/chunks/3n64db4bc5y54.js":"e8d6c31f40c2","/mon-atelier/_next/static/chunks/3n7mgy4hf1hmb.js":"69e27b2af696","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3pbhf4_4_341z.js":"67eb6e833b0e","/mon-atelier/_next/static/chunks/3pe_g7dyxj--6.js":"449d54a508fe","/mon-atelier/_next/static/chunks/3pmeof20xu0n5.js":"2a2ff7aea0ec","/mon-atelier/_next/static/chunks/3q4fbt2gvf02k.js":"fc8e3c2ef457","/mon-atelier/_next/static/chunks/3qdgxjybbwkhm.js":"340a64ed8af4","/mon-atelier/_next/static/chunks/3v9emzskn-iqo.js":"fc6c68a8293f","/mon-atelier/_next/static/chunks/3x2_o4kzu-6fc.js":"8428c323fab3","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/41pzck5qvz6rf.js":"c65e0e5ef8dc","/mon-atelier/_next/static/chunks/42k61j-48l-x2.js":"c6bf9bb42289","/mon-atelier/_next/static/chunks/4322-7-_ckp54.js":"21227b9a414b","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"4f4777fa61e6","/mon-atelier/_not-found/__next._tree.txt":"a58fe9adcb51","/mon-atelier/_not-found/":"444b0b6ce22f","/mon-atelier/_not-found/index.txt":"b351173b6807","/mon-atelier/commandes/__next._tree.txt":"28133b5612fa","/mon-atelier/commandes/__next.commandes.__PAGE__.txt":"6f3da6181132","/mon-atelier/commandes/bon/__next._tree.txt":"10dfd334ed59","/mon-atelier/commandes/bon/__next.commandes.bon.__PAGE__.txt":"ca79b31179ff","/mon-atelier/commandes/bon/":"5830399f1639","/mon-atelier/commandes/bon/index.txt":"081f7054e0a1","/mon-atelier/commandes/":"814461d564f5","/mon-atelier/commandes/index.txt":"ffe224ac2455","/mon-atelier/confidentialite/__next._tree.txt":"dcbc19e3c95a","/mon-atelier/confidentialite/__next.confidentialite.__PAGE__.txt":"d4401cf43518","/mon-atelier/confidentialite/":"680045ae990c","/mon-atelier/confidentialite/index.txt":"613318f96d3d","/mon-atelier/dessert/__next._tree.txt":"43fb156dce2b","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"2f355cb90b70","/mon-atelier/dessert/bilan/__next._tree.txt":"3c677db94746","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"b56e605cba51","/mon-atelier/dessert/bilan/":"c7f8aeaad92c","/mon-atelier/dessert/bilan/index.txt":"62e46f039520","/mon-atelier/dessert/comprendre/__next._tree.txt":"5e7fb8c649a7","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"1311e3ea6d23","/mon-atelier/dessert/comprendre/":"318db1ad657b","/mon-atelier/dessert/comprendre/index.txt":"2e82d0cd575b","/mon-atelier/dessert/courses/__next._tree.txt":"9792905ad9a9","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"e9c57a052f36","/mon-atelier/dessert/courses/":"cea67d1126d6","/mon-atelier/dessert/courses/index.txt":"b5e27b9f9bcc","/mon-atelier/dessert/cout/__next._tree.txt":"01e4e6ca98a1","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"3cdf8be4b5f8","/mon-atelier/dessert/cout/":"af344eee96f5","/mon-atelier/dessert/cout/index.txt":"77ec22b6415b","/mon-atelier/dessert/cuisine/__next._tree.txt":"a9db8db01e5c","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"dcdfd1b4c561","/mon-atelier/dessert/cuisine/":"e48395b1062a","/mon-atelier/dessert/cuisine/index.txt":"850554c5e0f8","/mon-atelier/dessert/":"0d7a83439002","/mon-atelier/dessert/index.txt":"0762ff8b4e63","/mon-atelier/dessert/planning/__next._tree.txt":"f1c5a06300c4","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"65c963f8208e","/mon-atelier/dessert/planning/":"17ef565238ea","/mon-atelier/dessert/planning/index.txt":"22c9810ecf22","/mon-atelier/dessert/quantites/__next._tree.txt":"f9f3ff1a7128","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"0a1eb34ff957","/mon-atelier/dessert/quantites/":"773f349e6bcd","/mon-atelier/dessert/quantites/index.txt":"0a6eed6e787b","/mon-atelier/formateur/__next._tree.txt":"748957d1f033","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"014fe680e013","/mon-atelier/formateur/":"a99bae4e9f1e","/mon-atelier/formateur/index.txt":"6607f1d3b5ca","/mon-atelier/four/__next._tree.txt":"4c9089248586","/mon-atelier/four/__next.four.__PAGE__.txt":"d3cd209bb0f5","/mon-atelier/four/":"3c7416ddbf3d","/mon-atelier/four/index.txt":"d16e2420c90d","/mon-atelier/galerie/__next._tree.txt":"dd6ebc0566f4","/mon-atelier/galerie/__next.galerie.__PAGE__.txt":"3da274166681","/mon-atelier/galerie/":"4dd4dc82fa8d","/mon-atelier/galerie/index.txt":"711765ad9aa0","/mon-atelier/galerie/montage/__next._tree.txt":"9e7f4f575dd3","/mon-atelier/galerie/montage/__next.galerie.montage.__PAGE__.txt":"42e4ee074be1","/mon-atelier/galerie/montage/":"717d2c0ceca8","/mon-atelier/galerie/montage/index.txt":"d1c04fa6fd49","/mon-atelier/":"e2e6d06ac720","/mon-atelier/index.txt":"94dafb564fe9","/mon-atelier/livre/__next._tree.txt":"246d3f469a0f","/mon-atelier/livre/__next.livre.__PAGE__.txt":"ce74a4ca12e4","/mon-atelier/livre/ajouter/__next._tree.txt":"efd60f1c4304","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"0019dde65b76","/mon-atelier/livre/ajouter/":"352aa245cc36","/mon-atelier/livre/ajouter/index.txt":"ff055b6ecbe2","/mon-atelier/livre/fiche/__next._tree.txt":"6a741bbd2de0","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"8eb3fbe11845","/mon-atelier/livre/fiche/":"4b22f61994be","/mon-atelier/livre/fiche/index.txt":"41a3c77be5c7","/mon-atelier/livre/":"fb5fb67873e2","/mon-atelier/livre/index.txt":"36d3b626d40e","/mon-atelier/livre/lire/__next._tree.txt":"79bed1305f2a","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"20f5401c313e","/mon-atelier/livre/lire/":"c2ca3dfda600","/mon-atelier/livre/lire/index.txt":"0214bef39461","/mon-atelier/materiel/__next._tree.txt":"717a0f1dcc3d","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"4c6c36e70818","/mon-atelier/materiel/":"d6465f112d37","/mon-atelier/materiel/index.txt":"22cacaa1c726","/mon-atelier/moi/__next._tree.txt":"800d1fd8c94b","/mon-atelier/moi/__next.moi.__PAGE__.txt":"894ba102cdaf","/mon-atelier/moi/":"bfb734fdf564","/mon-atelier/moi/index.txt":"3c0489614da4","/mon-atelier/outils/__next._tree.txt":"8e93f325bab7","/mon-atelier/outils/__next.outils.__PAGE__.txt":"f347ab3a8051","/mon-atelier/outils/chocolats/__next._tree.txt":"8b1e3a2005df","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"f7f414e71bd6","/mon-atelier/outils/chocolats/":"f72e4568c76d","/mon-atelier/outils/chocolats/index.txt":"2cddc6d9c864","/mon-atelier/outils/compositions/__next._tree.txt":"58853fa70354","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"b24ccce70f2b","/mon-atelier/outils/compositions/":"2b6ebad59177","/mon-atelier/outils/compositions/index.txt":"dd3a6ffd360e","/mon-atelier/outils/conservation/__next._tree.txt":"81d91c838382","/mon-atelier/outils/conservation/__next.outils.conservation.__PAGE__.txt":"4d34966d73ae","/mon-atelier/outils/conservation/":"c7633216c78d","/mon-atelier/outils/conservation/index.txt":"1afabe407839","/mon-atelier/outils/coupe/__next._tree.txt":"4ccf4fc6d684","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"59f0271273e7","/mon-atelier/outils/coupe/":"ba3a499411ca","/mon-atelier/outils/coupe/index.txt":"9747d4335e08","/mon-atelier/outils/echelle/__next._tree.txt":"e32d9dfed62b","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"da8508f91a53","/mon-atelier/outils/echelle/":"97fab32260ce","/mon-atelier/outils/echelle/index.txt":"2a1db662f247","/mon-atelier/outils/farines/__next._tree.txt":"3cae688cfd0a","/mon-atelier/outils/farines/__next.outils.farines.__PAGE__.txt":"84c50ad79fc2","/mon-atelier/outils/farines/":"948aec3168d5","/mon-atelier/outils/farines/index.txt":"84cb34d00d75","/mon-atelier/outils/fournisseurs/__next._tree.txt":"aef01b08a16b","/mon-atelier/outils/fournisseurs/__next.outils.fournisseurs.__PAGE__.txt":"89f544f50153","/mon-atelier/outils/fournisseurs/":"91a3dfcef088","/mon-atelier/outils/fournisseurs/index.txt":"cefc0d2b4a45","/mon-atelier/outils/ganache-montee/__next._tree.txt":"f090be78076c","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"51221899082a","/mon-atelier/outils/ganache-montee/":"c944788dbd7a","/mon-atelier/outils/ganache-montee/index.txt":"6f5321549faa","/mon-atelier/outils/ganache/__next._tree.txt":"67e9e508c715","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"4b7553d49a6c","/mon-atelier/outils/ganache/":"9640952cee58","/mon-atelier/outils/ganache/index.txt":"6710b0fe6521","/mon-atelier/outils/gelatine/__next._tree.txt":"d338d5bf8254","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"ab0a97db461f","/mon-atelier/outils/gelatine/":"ebc257be85ea","/mon-atelier/outils/gelatine/index.txt":"3dc56178d321","/mon-atelier/outils/gelifiants/__next._tree.txt":"f7b523f89b5e","/mon-atelier/outils/gelifiants/__next.outils.gelifiants.__PAGE__.txt":"1012afe3a558","/mon-atelier/outils/gelifiants/":"57e1dc97323e","/mon-atelier/outils/gelifiants/index.txt":"f1a633a77961","/mon-atelier/outils/glossaire/__next._tree.txt":"af8d0168f9cc","/mon-atelier/outils/glossaire/__next.outils.glossaire.__PAGE__.txt":"bac094082f9c","/mon-atelier/outils/glossaire/":"7e6271a71e3a","/mon-atelier/outils/glossaire/index.txt":"1a8796836a3e","/mon-atelier/outils/":"545705d4985c","/mon-atelier/outils/index.txt":"4f0ac2e1b2f3","/mon-atelier/outils/materiel-conseille/__next._tree.txt":"da4205b2a2c6","/mon-atelier/outils/materiel-conseille/__next.outils.materiel-conseille.__PAGE__.txt":"9d920ffddef4","/mon-atelier/outils/materiel-conseille/":"6d91da42478a","/mon-atelier/outils/materiel-conseille/index.txt":"1c74bc323302","/mon-atelier/outils/moule/__next._tree.txt":"fbcc68832f78","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"5a74e5197757","/mon-atelier/outils/moule/":"ce007ab1fa83","/mon-atelier/outils/moule/index.txt":"41184fd6c9cd","/mon-atelier/outils/saveurs/__next._tree.txt":"5a1c0fbca805","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"b382a6175f77","/mon-atelier/outils/saveurs/":"861b4e3c1d33","/mon-atelier/outils/saveurs/index.txt":"19ea0c07f5bf","/mon-atelier/outils/substitutions/__next._tree.txt":"1d17438cec15","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"efa9ec06a988","/mon-atelier/outils/substitutions/":"5f177d9450c3","/mon-atelier/outils/substitutions/index.txt":"8d9d5c56c4c4","/mon-atelier/outils/sucres/__next._tree.txt":"842dfd6f6636","/mon-atelier/outils/sucres/__next.outils.sucres.__PAGE__.txt":"e0787de57c86","/mon-atelier/outils/sucres/":"f3271cb839e7","/mon-atelier/outils/sucres/index.txt":"efbe9cc73858","/mon-atelier/outils/sur-mesure/__next._tree.txt":"ae23180359cd","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"237c6664e758","/mon-atelier/outils/sur-mesure/":"3be9bd0b4c5b","/mon-atelier/outils/sur-mesure/index.txt":"52d91847369d","/mon-atelier/outils/temperatures/__next._tree.txt":"e636af96aa40","/mon-atelier/outils/temperatures/__next.outils.temperatures.__PAGE__.txt":"45f42d168440","/mon-atelier/outils/temperatures/":"bb3bb135b22e","/mon-atelier/outils/temperatures/index.txt":"d10802098877","/mon-atelier/placard/__next._tree.txt":"b0dbf91dc534","/mon-atelier/placard/__next.placard.__PAGE__.txt":"a65b0eab25be","/mon-atelier/placard/":"eb3746a106fe","/mon-atelier/placard/index.txt":"676742afdd20","/mon-atelier/planning/__next._tree.txt":"8f69d1c06097","/mon-atelier/planning/__next.planning.__PAGE__.txt":"169c2f8b87ff","/mon-atelier/planning/":"b1a047adbac7","/mon-atelier/planning/index.txt":"e9f9f7ef8894","/mon-atelier/prix/__next._tree.txt":"41882e45a04f","/mon-atelier/prix/__next.prix.__PAGE__.txt":"ce52efc2fe11","/mon-atelier/prix/":"1cd859d45344","/mon-atelier/prix/index.txt":"c30cbcf15042","/mon-atelier/progression/__next._tree.txt":"4b321acc926d","/mon-atelier/progression/__next.progression.__PAGE__.txt":"8f7967ed7bf5","/mon-atelier/progression/bilan/__next._tree.txt":"85a5b0b750ed","/mon-atelier/progression/bilan/__next.progression.bilan.__PAGE__.txt":"4564eaf6bb81","/mon-atelier/progression/bilan/":"1f28189cc85c","/mon-atelier/progression/bilan/index.txt":"36d9d7775014","/mon-atelier/progression/bilan/story/__next._tree.txt":"04f179aa503c","/mon-atelier/progression/bilan/story/__next.progression.bilan.story.__PAGE__.txt":"b9392a997e23","/mon-atelier/progression/bilan/story/":"d48029770723","/mon-atelier/progression/bilan/story/index.txt":"2b10f3693a4f","/mon-atelier/progression/comparer/__next._tree.txt":"c276e288bae2","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"36d8693dc215","/mon-atelier/progression/comparer/":"fb5653aaab80","/mon-atelier/progression/comparer/index.txt":"74e52f1266a5","/mon-atelier/progression/":"29b8dd423998","/mon-atelier/progression/index.txt":"f5bc3f00b040","/mon-atelier/progression/passeport/__next._tree.txt":"c5d105eee344","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"57a6a1e3c2b0","/mon-atelier/progression/passeport/":"ae16ff1e8cbd","/mon-atelier/progression/passeport/index.txt":"e56b838501e0","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"cd11834283de","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"b0775a84997e","/mon-atelier/r/buche-framboise-sesame-noir/":"30deb54380c1","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"c1dda00d15c7","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"e3f4114494c8","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"f8129cbfb3f3","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"3ab738484fdd","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"e0d4004de8a5","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"26d248f830f1","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"26a4d6ba987f","/mon-atelier/r/buche-vanille-dulcey-pecan/":"4c5f8460a455","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"c9dede8e7bf2","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"655d2546aae6","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"a64fe4739f2c","/mon-atelier/r/charlotte-framboise-pistache/":"148d35b9db4f","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"ed5a5658954b","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"40f28d37b12b","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"29a501bfe0c3","/mon-atelier/r/ganache-chocolat-noir-65/":"a432f58b4ceb","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"497d0c402ad4","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"193d733a9c40","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"212336c0e996","/mon-atelier/r/macarons-meringue-italienne/":"225d38ad9d21","/mon-atelier/r/macarons-meringue-italienne/index.txt":"7e6b89e645e4","/mon-atelier/r/madeleines/__next._tree.txt":"b64c566c6c46","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"3b9e50711b48","/mon-atelier/r/madeleines/":"32adb363302e","/mon-atelier/r/madeleines/index.txt":"1ab308bd43b7","/mon-atelier/r/paris-brest/__next._tree.txt":"b166b7efaf7f","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"93ee88fe03ac","/mon-atelier/r/paris-brest/":"e3f33f36198e","/mon-atelier/r/paris-brest/index.txt":"8a0118adc498","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"df75db2f769d","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"a601f9eec431","/mon-atelier/r/pate-sucree-amande/":"fb13d90baf5a","/mon-atelier/r/pate-sucree-amande/index.txt":"9ab4df640adf","/mon-atelier/r/pate-sucree/__next._tree.txt":"54f47d7b3ebb","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"258878dba7e4","/mon-atelier/r/pate-sucree/":"3ffeae1d0350","/mon-atelier/r/pate-sucree/index.txt":"891f1a206e2c","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"890616ccf736","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"1a3d2f98c8aa","/mon-atelier/r/tartelette-3-citrons/":"84c75bfa37c8","/mon-atelier/r/tartelette-3-citrons/index.txt":"f5610407a45a","/mon-atelier/rates/__next._tree.txt":"83f317300e33","/mon-atelier/rates/__next.rates.__PAGE__.txt":"637cb5a44cf0","/mon-atelier/rates/":"6da597276a16","/mon-atelier/rates/index.txt":"0dcc9c5d16fc","/mon-atelier/realisations/__next._tree.txt":"1bb8bdec16f3","/mon-atelier/realisations/__next.realisations.__PAGE__.txt":"76e45fd5d99b","/mon-atelier/realisations/essai/__next._tree.txt":"bece2f8a6a5d","/mon-atelier/realisations/essai/__next.realisations.essai.__PAGE__.txt":"55812a2d3239","/mon-atelier/realisations/essai/":"49ebb205d15b","/mon-atelier/realisations/essai/index.txt":"d3406a49caac","/mon-atelier/realisations/":"a28ff5f6235c","/mon-atelier/realisations/index.txt":"5a2807859556","/mon-atelier/realisations/nouvelle/__next._tree.txt":"64bac1ad7a9f","/mon-atelier/realisations/nouvelle/__next.realisations.nouvelle.__PAGE__.txt":"61f4ced81447","/mon-atelier/realisations/nouvelle/":"c460983f172f","/mon-atelier/realisations/nouvelle/index.txt":"0909a1a2b2c2","/mon-atelier/recettes/__next._tree.txt":"d23fd11f3a0d","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"2bfb1a6e4b90","/mon-atelier/recettes/cout/__next._tree.txt":"00e297865de8","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"4d54cd710cb7","/mon-atelier/recettes/cout/":"167e0caa56a4","/mon-atelier/recettes/cout/index.txt":"ade679d7ebf5","/mon-atelier/recettes/fiche/__next._tree.txt":"ad441f69a1e2","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"ddccd4b54012","/mon-atelier/recettes/fiche/":"31b3851ba317","/mon-atelier/recettes/fiche/index.txt":"ca9c6ab72a98","/mon-atelier/recettes/":"ecef84a59d58","/mon-atelier/recettes/index.txt":"475d4cbd28fa","/mon-atelier/recettes/modifier/__next._tree.txt":"54bc0918061c","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"02f3335d44d9","/mon-atelier/recettes/modifier/":"c99ad4425551","/mon-atelier/recettes/modifier/index.txt":"d8f502caf146","/mon-atelier/recettes/nouvelle/__next._tree.txt":"b7a9c303da05","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"852e6d978cac","/mon-atelier/recettes/nouvelle/":"e29bcd402247","/mon-atelier/recettes/nouvelle/index.txt":"0a048c457a5f","/mon-atelier/recettes/scanner/__next._tree.txt":"b52068032b92","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"77104ceefac8","/mon-atelier/recettes/scanner/":"ad8544a8cf32","/mon-atelier/recettes/scanner/index.txt":"c414f6e69695","/mon-atelier/recherche/__next._tree.txt":"4e1db3c7a702","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"2f8bad8c83c3","/mon-atelier/recherche/":"1e74226dea8e","/mon-atelier/recherche/index.txt":"d5ef901a3861","/mon-atelier/reglages/__next._tree.txt":"1c43338dbb92","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"02a0a29effcf","/mon-atelier/reglages/":"b27d6da710fd","/mon-atelier/reglages/index.txt":"e70aa7f73ae6","/mon-atelier/restes/__next._tree.txt":"a1162627bf67","/mon-atelier/restes/__next.restes.__PAGE__.txt":"f79efccefad4","/mon-atelier/restes/":"cdb26742803c","/mon-atelier/restes/index.txt":"400ce2752173","/mon-atelier/vente/__next._tree.txt":"0474a47b5a0c","/mon-atelier/vente/__next.vente.__PAGE__.txt":"eeb9110c850a","/mon-atelier/vente/":"780687f17285","/mon-atelier/vente/index.txt":"c3d6052c734c","/mon-atelier/vente/prix/__next._tree.txt":"6adc062d643b","/mon-atelier/vente/prix/__next.vente.prix.__PAGE__.txt":"d7942f922c21","/mon-atelier/vente/prix/":"7c5f13b3ec76","/mon-atelier/vente/prix/index.txt":"bbb74e3785b6"};
const FACULTATIFS = {"/mon-atelier/favicon.ico":"c28fdd2a4f31","/mon-atelier/icones/apple-touch-icon.png":"fd184bb88b40","/mon-atelier/icones/icone-192.png":"df964dc43187","/mon-atelier/icones/icone-512.png":"61bd68b452af","/mon-atelier/icones/icone-masquable-512.png":"5e4b1da3ea5f","/mon-atelier/manifest.webmanifest":"5b306d994e04","/mon-atelier/photos/atelier-entremets-matcha-framboise-c.webp":"f4cdfedd0d73","/mon-atelier/photos/atelier-entremets-matcha-framboise-v.webp":"143b81364fb2","/mon-atelier/photos/atelier-entremets-matcha-framboise.webp":"de1d9f991d58","/mon-atelier/photos/atelier-tartelette-mojito-c.webp":"e496bca6f58c","/mon-atelier/photos/atelier-tartelette-mojito-v.webp":"e8363233b639","/mon-atelier/photos/atelier-tartelette-mojito.webp":"0c440f20af14","/mon-atelier/photos/buche-buche-citron-et-miel-c.webp":"c19dccd5d46c","/mon-atelier/photos/buche-buche-citron-et-miel-coupe.webp":"5b1c387990a9","/mon-atelier/photos/buche-buche-citron-et-miel-v.webp":"13131086aac5","/mon-atelier/photos/buche-buche-citron-et-miel.webp":"59fcea074be8","/mon-atelier/photos/buche-buche-des-tropiques-c.webp":"7933d2fe7ddb","/mon-atelier/photos/buche-buche-des-tropiques-coupe.webp":"3c4a318acb28","/mon-atelier/photos/buche-buche-des-tropiques-v.webp":"5d7fd28abe51","/mon-atelier/photos/buche-buche-des-tropiques.webp":"4b9bfcc1135c","/mon-atelier/photos/buche-buche-facon-pain-depices-c.webp":"aa33ec411196","/mon-atelier/photos/buche-buche-facon-pain-depices-coupe.webp":"1e339c4665d4","/mon-atelier/photos/buche-buche-facon-pain-depices-v.webp":"47a8d7d9a72b","/mon-atelier/photos/buche-buche-facon-pain-depices.webp":"8bc83add2842","/mon-atelier/photos/buche-buche-facon-snickers-c.webp":"b322ac2ba728","/mon-atelier/photos/buche-buche-facon-snickers-coupe.webp":"720f17907487","/mon-atelier/photos/buche-buche-facon-snickers-v.webp":"9329bf8ef414","/mon-atelier/photos/buche-buche-facon-snickers.webp":"eba35e2e5598","/mon-atelier/photos/buche-buche-noisette-intense-c.webp":"0544446b401e","/mon-atelier/photos/buche-buche-noisette-intense-coupe.webp":"fae173b558d7","/mon-atelier/photos/buche-buche-noisette-intense-v.webp":"2d5a285fbc1e","/mon-atelier/photos/buche-buche-noisette-intense.webp":"06f96f49bd5b","/mon-atelier/photos/buche-buche-pistache-fleur-doranger-c.webp":"74fc05286839","/mon-atelier/photos/buche-buche-pistache-fleur-doranger-coupe.webp":"e9eb7cf3f343","/mon-atelier/photos/buche-buche-pistache-fleur-doranger-v.webp":"3ed7479da1fe","/mon-atelier/photos/buche-buche-pistache-fleur-doranger.webp":"8d67b73ef32e","/mon-atelier/photos/buche-buche-rose-framboise-et-citron-c.webp":"d3c070cc30c0","/mon-atelier/photos/buche-buche-rose-framboise-et-citron-v.webp":"1fe4312aeb00","/mon-atelier/photos/buche-buche-rose-framboise-et-citron.webp":"ef71055d3c71","/mon-atelier/photos/cookie-le-cookie-aux-pepites-de-chocolat-c.webp":"0191099e6c81","/mon-atelier/photos/cookie-le-cookie-aux-pepites-de-chocolat-v.webp":"4a3f3de36dc9","/mon-atelier/photos/cookie-le-cookie-aux-pepites-de-chocolat.webp":"2760f20cff0c","/mon-atelier/photos/cookie-le-cookie-cacahuete-c.webp":"504dea934077","/mon-atelier/photos/cookie-le-cookie-cacahuete-v.webp":"be3c5edd9bb5","/mon-atelier/photos/cookie-le-cookie-cacahuete.webp":"da41169a0b01","/mon-atelier/photos/cookie-le-cookie-framboise-c.webp":"929693dd7a13","/mon-atelier/photos/cookie-le-cookie-framboise-v.webp":"ed8f552ac947","/mon-atelier/photos/cookie-le-cookie-framboise.webp":"190be2cebdc4","/mon-atelier/photos/croissants-pains-au-chocolat-c.webp":"94a82a6e4846","/mon-atelier/photos/croissants-pains-au-chocolat-v.webp":"96dc8f27c5a9","/mon-atelier/photos/croissants-pains-au-chocolat.webp":"a0ab3f46db94","/mon-atelier/photos/macaron-signature-citron-c.webp":"167fad132766","/mon-atelier/photos/macaron-signature-citron-v.webp":"b7f93e65c3d9","/mon-atelier/photos/macaron-signature-citron.webp":"25f34ba584b4","/mon-atelier/photos/macaron-signature-mojito-c.webp":"54faabba9147","/mon-atelier/photos/macaron-signature-mojito-v.webp":"417fda574681","/mon-atelier/photos/macaron-signature-mojito.webp":"1034687cd359","/mon-atelier/photos/macaron-signature-noisette-c.webp":"688d8964e730","/mon-atelier/photos/macaron-signature-noisette-v.webp":"e99ef507630f","/mon-atelier/photos/macaron-signature-noisette.webp":"dbc45bb90bb5","/mon-atelier/photos/macaron-signature-piment-c.webp":"23421d127eab","/mon-atelier/photos/macaron-signature-piment-v.webp":"71f119ba31eb","/mon-atelier/photos/macaron-signature-piment.webp":"af5ac344170f","/mon-atelier/photos/macaron-signature-pistache-c.webp":"f5592042df57","/mon-atelier/photos/macaron-signature-pistache-v.webp":"526235d9173b","/mon-atelier/photos/macaron-signature-pistache.webp":"e3f54da1ebf5","/mon-atelier/photos/macaron-signature-sesame-c.webp":"a32a82eb15aa","/mon-atelier/photos/macaron-signature-sesame-v.webp":"9dd459bbf842","/mon-atelier/photos/macaron-signature-sesame.webp":"f2b3ddf66814","/mon-atelier/photos/macaron-signature-vanille-c.webp":"a71958235e31","/mon-atelier/photos/macaron-signature-vanille-v.webp":"4aa520fac02e","/mon-atelier/photos/macaron-signature-vanille.webp":"82e8ce67e2b4","/mon-atelier/photos/site-buche-framboise-sesame-noir-c.webp":"d3c2219595be","/mon-atelier/photos/site-buche-framboise-sesame-noir-coupe.webp":"89f889a89245","/mon-atelier/photos/site-buche-framboise-sesame-noir-v.webp":"daf1042cbef7","/mon-atelier/photos/site-buche-framboise-sesame-noir.webp":"6ac6ae5f77a2","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco-c.webp":"70eb5efe6201","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco-coupe.webp":"824e69fd4f4d","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco-v.webp":"b6f89e748f5d","/mon-atelier/photos/site-buche-tropiques-passion-mangue-coco.webp":"cdda0c73e1e9","/mon-atelier/photos/site-buche-vanille-dulcey-pecan-c.webp":"8b299f2ff0ca","/mon-atelier/photos/site-buche-vanille-dulcey-pecan-v.webp":"e0f1ba3030f5","/mon-atelier/photos/site-buche-vanille-dulcey-pecan.webp":"25a48b580ad5","/mon-atelier/photos/site-charlotte-framboise-pistache-c.webp":"979a126c32ed","/mon-atelier/photos/site-charlotte-framboise-pistache-v.webp":"93d2154f5a77","/mon-atelier/photos/site-charlotte-framboise-pistache.webp":"3f04f68e4de0","/mon-atelier/photos/site-macarons-meringue-italienne-c.webp":"81ac245834ab","/mon-atelier/photos/site-macarons-meringue-italienne-v.webp":"b6f36fe6b4ff","/mon-atelier/photos/site-macarons-meringue-italienne.webp":"86f41c9ba9e6","/mon-atelier/photos/site-madeleines-c.webp":"b9063244f445","/mon-atelier/photos/site-madeleines-v.webp":"2a89a97e01a7","/mon-atelier/photos/site-madeleines.webp":"9cd724cf5737","/mon-atelier/photos/site-paris-brest-c.webp":"73979c0d8f8d","/mon-atelier/photos/site-paris-brest-v.webp":"639b2512a708","/mon-atelier/photos/site-paris-brest.webp":"4ccfa0439cad","/mon-atelier/photos/site-pate-sucree-c.webp":"0561a76fcabc","/mon-atelier/photos/site-pate-sucree-v.webp":"a581470e937a","/mon-atelier/photos/site-pate-sucree.webp":"966594618b87","/mon-atelier/photos/site-tartelette-3-citrons-c.webp":"5416fb6fe2b1","/mon-atelier/photos/site-tartelette-3-citrons-v.webp":"b3c2f72ca564","/mon-atelier/photos/site-tartelette-3-citrons.webp":"eda089d60d16"};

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
