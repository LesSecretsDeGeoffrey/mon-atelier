/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "5e6a427e9bc3";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "M8ePkg3mxcMorzi329mNM";
const COMPILEE_LE = "2026-12-30T09:02:46.802Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"88d33eff9b30","/mon-atelier/404/":"88d33eff9b30","/mon-atelier/__next.__PAGE__.txt":"d71a08b3fda0","/mon-atelier/__next._tree.txt":"6cfe2c1967c4","/mon-atelier/_next/static/M8ePkg3mxcMorzi329mNM/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/M8ePkg3mxcMorzi329mNM/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/M8ePkg3mxcMorzi329mNM/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/chunks/00-jb4-catiee.js":"c5236cdb0bcd","/mon-atelier/_next/static/chunks/00rt22z_z-jq4.js":"7a9471b2ee81","/mon-atelier/_next/static/chunks/015wd5jn-pzhp.js":"51918376a236","/mon-atelier/_next/static/chunks/01pq9-afxb97b.js":"5d7f90146080","/mon-atelier/_next/static/chunks/01s5dd5z873qq.js":"289df09da7d7","/mon-atelier/_next/static/chunks/01xihqzjpiudd.js":"f6f49b82ccc4","/mon-atelier/_next/static/chunks/035nr0o4ozt_1.js":"f944a9eaa5bb","/mon-atelier/_next/static/chunks/03jrkmq1mx4eq.js":"53b152034a6d","/mon-atelier/_next/static/chunks/05d9o_yiqickf.js":"910fe7abe13a","/mon-atelier/_next/static/chunks/0705qi5tq41bp.js":"8fcf60a2f68a","/mon-atelier/_next/static/chunks/074smeib4-bi_.js":"9fa711059415","/mon-atelier/_next/static/chunks/076onhmakmptq.js":"d7d8c79571a6","/mon-atelier/_next/static/chunks/08w4-20msnka-.js":"8060dcc55d75","/mon-atelier/_next/static/chunks/099bfwrf_ov4a.js":"13496d0dda4d","/mon-atelier/_next/static/chunks/09zjg1bv5_x4z.css":"2d52677f74d5","/mon-atelier/_next/static/chunks/0_5z5st1uuzdt.js":"5fa6fb755753","/mon-atelier/_next/static/chunks/0_zoudh2srpat.js":"ecb35d2a195e","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0dgfqkomaf68h.js":"f6760c9b554d","/mon-atelier/_next/static/chunks/0fi418zr044gl.js":"f53582379142","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0j18sgszl853h.js":"270f7ffb2d0f","/mon-atelier/_next/static/chunks/0jl7smei9ue0x.js":"14363b2e7b3b","/mon-atelier/_next/static/chunks/0ke8vn6c1ug0o.js":"f963eed40ad8","/mon-atelier/_next/static/chunks/0lolpnlxv5b56.js":"88c763783c88","/mon-atelier/_next/static/chunks/0lsnyi34ohu7s.js":"2fc0c57190f1","/mon-atelier/_next/static/chunks/0ngyyr0-uvh5p.js":"8f892987bd3e","/mon-atelier/_next/static/chunks/0nitbpgpx4n08.js":"1c20b7fc0294","/mon-atelier/_next/static/chunks/0o8lwessr3sl1.js":"97db19e4819f","/mon-atelier/_next/static/chunks/0ptlol1h0ekmt.js":"e9e0f235892c","/mon-atelier/_next/static/chunks/0pw5k74-k2rd0.js":"c92a76103a97","/mon-atelier/_next/static/chunks/0uaxf2ik2cjfy.js":"6377c52e039b","/mon-atelier/_next/static/chunks/0v5notrstzv8_.js":"2c652a986cd7","/mon-atelier/_next/static/chunks/0vontgv4khadf.js":"fb25b09fba84","/mon-atelier/_next/static/chunks/0wef4ssda4igw.js":"d6ab83c0c169","/mon-atelier/_next/static/chunks/0y__b3i9ttg88.js":"4413cca1b8fe","/mon-atelier/_next/static/chunks/1--69_s9jvqju.js":"5a7b3b38ba16","/mon-atelier/_next/static/chunks/1-3i5jzalgikn.js":"c8cc455a215c","/mon-atelier/_next/static/chunks/1-qxny0pzlabv.js":"4a6b1de8513d","/mon-atelier/_next/static/chunks/10y7wlhvrfb77.js":"1e6fd16f17ac","/mon-atelier/_next/static/chunks/11if27sx38-mu.js":"1d61bab8188e","/mon-atelier/_next/static/chunks/11sf9f2uc-akw.js":"dd2759b208ff","/mon-atelier/_next/static/chunks/12wp-zb-tflno.js":"b16c67ebc6b3","/mon-atelier/_next/static/chunks/13_dg3hv6jc52.js":"e803520ca2d3","/mon-atelier/_next/static/chunks/13c3u8fpesi6g.js":"1a1071780958","/mon-atelier/_next/static/chunks/13ib4v1hw6alj.js":"772703c68276","/mon-atelier/_next/static/chunks/157_cgkydt5wc.js":"ffeb0599fa3e","/mon-atelier/_next/static/chunks/15xl4yw6e6ba5.js":"6145643c7cc4","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/168kco7_-kaj1.js":"9ee8df379599","/mon-atelier/_next/static/chunks/18-s2j52trytb.js":"298deb267998","/mon-atelier/_next/static/chunks/18d1req-3x13z.js":"03b9c442539a","/mon-atelier/_next/static/chunks/1_0j0svqwu-0f.js":"2b1cc220bbcb","/mon-atelier/_next/static/chunks/1_52rw1ewhyem.js":"957394eccc4a","/mon-atelier/_next/static/chunks/1_aa4m3m0lgjs.js":"bb036a170dea","/mon-atelier/_next/static/chunks/1_sf-sggn3fvp.js":"62d6eb9a3d0f","/mon-atelier/_next/static/chunks/1b7y2k6_ilst_.js":"4fac08d7ef96","/mon-atelier/_next/static/chunks/1brnj0wb3i036.js":"6d2bf4daf975","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1er6-ai2lkmcp.js":"1e2f4bc39a4c","/mon-atelier/_next/static/chunks/1g70ylegclpi7.js":"8c538986ab87","/mon-atelier/_next/static/chunks/1g9ppol0zk46v.js":"1d85b81fdd4f","/mon-atelier/_next/static/chunks/1gx8k-e7fuowb.js":"29f51b6b321f","/mon-atelier/_next/static/chunks/1ko7ngzq725s-.js":"2170c573f210","/mon-atelier/_next/static/chunks/1lsl19mq3sd1z.js":"d4f13649a561","/mon-atelier/_next/static/chunks/1m-yv4ob26591.js":"cb7d53510980","/mon-atelier/_next/static/chunks/1n4nomrqlqgt9.js":"41fe7c7b8a5d","/mon-atelier/_next/static/chunks/1pcc92j45tde3.js":"54a4fb6cd336","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1tbc6u0pbo_p0.js":"e31edfa64db4","/mon-atelier/_next/static/chunks/1ujht89v5gjuz.js":"866ed785f3f4","/mon-atelier/_next/static/chunks/1ww4kpjoswbfo.js":"4f71771c1526","/mon-atelier/_next/static/chunks/1x2jgr4oxlyux.js":"2a1078081abb","/mon-atelier/_next/static/chunks/1xdnh4zrqkukt.js":"ec48a619620d","/mon-atelier/_next/static/chunks/2-odthhdjkv8q.js":"2b827c0c4c73","/mon-atelier/_next/static/chunks/2168m-qt3yu0c.js":"8c57b0eba734","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/22n0a1kq8e5t-.js":"6f824aaa1237","/mon-atelier/_next/static/chunks/239f4wl6-2uan.js":"3c4201fc9f9a","/mon-atelier/_next/static/chunks/23aidt0fw_t49.js":"962d2e185533","/mon-atelier/_next/static/chunks/248jwycx2b8q3.js":"a1d03c0b00a7","/mon-atelier/_next/static/chunks/24dz2i39-kqrd.js":"3cefd71b2fe1","/mon-atelier/_next/static/chunks/257r-ns6ag872.js":"654af47d3167","/mon-atelier/_next/static/chunks/25pxk62gg9byt.js":"36121dadb4c8","/mon-atelier/_next/static/chunks/2_c48b7ftcnsn.js":"0f972358774e","/mon-atelier/_next/static/chunks/2cn12cry4rqn0.js":"c3db374b30c3","/mon-atelier/_next/static/chunks/2cr3tgcnivzk7.js":"3097829ed500","/mon-atelier/_next/static/chunks/2d3q4cqg40yj6.js":"c8b37dcc2557","/mon-atelier/_next/static/chunks/2eaa9zvo5y3gi.js":"b07a2f37e29c","/mon-atelier/_next/static/chunks/2eb0edc-ebmve.js":"623a8c836a77","/mon-atelier/_next/static/chunks/2f66tylpj_36s.js":"af3409deb2ca","/mon-atelier/_next/static/chunks/2h1dtamig7_w5.js":"dc4aa653fb3b","/mon-atelier/_next/static/chunks/2hga1aibfa_w5.js":"214d5300530b","/mon-atelier/_next/static/chunks/2i9276sw0951z.js":"4aa2113b5aba","/mon-atelier/_next/static/chunks/2kvb_glf1hgku.js":"c7839ba95541","/mon-atelier/_next/static/chunks/2l3oe1yehpo7f.js":"9880005ae268","/mon-atelier/_next/static/chunks/2lamob_hk0p_3.js":"74dd636cbf70","/mon-atelier/_next/static/chunks/2nrp3qler1iu5.js":"b00f9b8503c2","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2q9a2ukhfnwb3.js":"14389f0805cb","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2rcokqc7pvfh3.js":"5171f11b957a","/mon-atelier/_next/static/chunks/2s18f4htb_8mg.js":"568b34a012d4","/mon-atelier/_next/static/chunks/2sl2w_jllod50.js":"0c7f712ca48a","/mon-atelier/_next/static/chunks/2tmj8ymyi2hrk.js":"9c18f297b995","/mon-atelier/_next/static/chunks/2ufgktdsavfks.js":"babc16650a0b","/mon-atelier/_next/static/chunks/2ums65263affz.js":"bf8e1c3099f1","/mon-atelier/_next/static/chunks/2vrz7i5hu9hhq.js":"388d1deb0087","/mon-atelier/_next/static/chunks/2xmt36fl49ns2.js":"2b1a91f9114e","/mon-atelier/_next/static/chunks/2xz7mrcw00h2h.js":"5ccbf1c2587d","/mon-atelier/_next/static/chunks/2y83pw7rtswq_.js":"a3a7f408701d","/mon-atelier/_next/static/chunks/33kw-778j35wb.js":"314c96c6d436","/mon-atelier/_next/static/chunks/36sfd-lgve4jq.js":"a9747d0a489b","/mon-atelier/_next/static/chunks/3789wx5a1-_nm.js":"5726f359e57a","/mon-atelier/_next/static/chunks/37pncwaa4zb18.js":"9e9fbd9e48cc","/mon-atelier/_next/static/chunks/38h8hxp2jr4ho.js":"2a5b318a5166","/mon-atelier/_next/static/chunks/397oevk0645eq.js":"690a147544bd","/mon-atelier/_next/static/chunks/3afn_4n73b-dk.js":"7f01487afffb","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3ikn9810ks-zp.js":"1117c4f51bc5","/mon-atelier/_next/static/chunks/3k2ole0zccso3.js":"08158abd7200","/mon-atelier/_next/static/chunks/3kf7887o5-214.js":"c2ad09709fcb","/mon-atelier/_next/static/chunks/3kxr8zq9p3dny.js":"06c0a02e0b75","/mon-atelier/_next/static/chunks/3n64db4bc5y54.js":"e8d6c31f40c2","/mon-atelier/_next/static/chunks/3n7mgy4hf1hmb.js":"69e27b2af696","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3pbhf4_4_341z.js":"67eb6e833b0e","/mon-atelier/_next/static/chunks/3pe_g7dyxj--6.js":"449d54a508fe","/mon-atelier/_next/static/chunks/3pmeof20xu0n5.js":"2a2ff7aea0ec","/mon-atelier/_next/static/chunks/3q4fbt2gvf02k.js":"fc8e3c2ef457","/mon-atelier/_next/static/chunks/3qdgxjybbwkhm.js":"340a64ed8af4","/mon-atelier/_next/static/chunks/3v9emzskn-iqo.js":"fc6c68a8293f","/mon-atelier/_next/static/chunks/3wi_dgnfqh_tr.js":"c45c581829b5","/mon-atelier/_next/static/chunks/3x2_o4kzu-6fc.js":"8428c323fab3","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/42k61j-48l-x2.js":"c6bf9bb42289","/mon-atelier/_next/static/chunks/4322-7-_ckp54.js":"21227b9a414b","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"606f7bb4aeb7","/mon-atelier/_not-found/__next._tree.txt":"3fd5628791c5","/mon-atelier/_not-found/":"88d33eff9b30","/mon-atelier/_not-found/index.txt":"da9789297091","/mon-atelier/commandes/__next._tree.txt":"78bfa55e0aa6","/mon-atelier/commandes/__next.commandes.__PAGE__.txt":"fee939d252d0","/mon-atelier/commandes/bon/__next._tree.txt":"19fc8082b310","/mon-atelier/commandes/bon/__next.commandes.bon.__PAGE__.txt":"86ec48574cb1","/mon-atelier/commandes/bon/":"04300120d546","/mon-atelier/commandes/bon/index.txt":"0d4b4c50d9a5","/mon-atelier/commandes/":"412dabc57d8a","/mon-atelier/commandes/index.txt":"1641fda3da01","/mon-atelier/confidentialite/__next._tree.txt":"2d3bdce1fc34","/mon-atelier/confidentialite/__next.confidentialite.__PAGE__.txt":"b81d3c2a8c49","/mon-atelier/confidentialite/":"6a2ba7cad9cf","/mon-atelier/confidentialite/index.txt":"27a170d7d5c8","/mon-atelier/dessert/__next._tree.txt":"23dff4c351b4","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"967fa9fd2bf9","/mon-atelier/dessert/bilan/__next._tree.txt":"d381adc4b3a1","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"51fc68967c00","/mon-atelier/dessert/bilan/":"bda5e3b6c3ca","/mon-atelier/dessert/bilan/index.txt":"6c1580fa23c8","/mon-atelier/dessert/comprendre/__next._tree.txt":"35c009b4fc44","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"205a727ab925","/mon-atelier/dessert/comprendre/":"0c0dd2caa0f7","/mon-atelier/dessert/comprendre/index.txt":"1f05dd73c36f","/mon-atelier/dessert/courses/__next._tree.txt":"385452ae4c2b","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"49ce846434d0","/mon-atelier/dessert/courses/":"00aeda4a01fc","/mon-atelier/dessert/courses/index.txt":"10daeaaf0164","/mon-atelier/dessert/cout/__next._tree.txt":"982f733599df","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"1ec792276ece","/mon-atelier/dessert/cout/":"db34f5b3eb4e","/mon-atelier/dessert/cout/index.txt":"42cdf1406247","/mon-atelier/dessert/cuisine/__next._tree.txt":"8fe6e003005d","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"2a8e713171b8","/mon-atelier/dessert/cuisine/":"cd309adc02f3","/mon-atelier/dessert/cuisine/index.txt":"b604b6105602","/mon-atelier/dessert/":"e7e024bdfd40","/mon-atelier/dessert/index.txt":"dd16eb4141e6","/mon-atelier/dessert/planning/__next._tree.txt":"ee46bffb0c11","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"581cc47e4127","/mon-atelier/dessert/planning/":"9498a156fc53","/mon-atelier/dessert/planning/index.txt":"ba91e2c84422","/mon-atelier/dessert/quantites/__next._tree.txt":"be51b246114a","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"b4d1d0b96d47","/mon-atelier/dessert/quantites/":"9cdfc94c24e0","/mon-atelier/dessert/quantites/index.txt":"055e2a636093","/mon-atelier/formateur/__next._tree.txt":"7c5ca606c84e","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"6aaf155c670a","/mon-atelier/formateur/":"dcc53725621b","/mon-atelier/formateur/index.txt":"392224be437b","/mon-atelier/four/__next._tree.txt":"caf23c1c0be7","/mon-atelier/four/__next.four.__PAGE__.txt":"b242421c83e7","/mon-atelier/four/":"2bbe4e897765","/mon-atelier/four/index.txt":"889b2e1c0ab2","/mon-atelier/galerie/__next._tree.txt":"98c3b70b0b0a","/mon-atelier/galerie/__next.galerie.__PAGE__.txt":"76843fb9898e","/mon-atelier/galerie/":"da039839658a","/mon-atelier/galerie/index.txt":"89f0955c99fb","/mon-atelier/galerie/montage/__next._tree.txt":"962e2dbc6d32","/mon-atelier/galerie/montage/__next.galerie.montage.__PAGE__.txt":"cf1b817cfac4","/mon-atelier/galerie/montage/":"0bf48aee9038","/mon-atelier/galerie/montage/index.txt":"d30fc9c8b1b7","/mon-atelier/":"345f881432a3","/mon-atelier/index.txt":"8a7da653ba85","/mon-atelier/livre/__next._tree.txt":"11362ab0025b","/mon-atelier/livre/__next.livre.__PAGE__.txt":"38b5f0b95911","/mon-atelier/livre/ajouter/__next._tree.txt":"bbbe9b1febfb","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"a826b8ba5fc1","/mon-atelier/livre/ajouter/":"01014e39b098","/mon-atelier/livre/ajouter/index.txt":"2659e93d3f55","/mon-atelier/livre/fiche/__next._tree.txt":"90edb215eb3b","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"85940833d9fc","/mon-atelier/livre/fiche/":"c806160981c0","/mon-atelier/livre/fiche/index.txt":"28eecf2db98d","/mon-atelier/livre/":"057348367eb6","/mon-atelier/livre/index.txt":"935594da8460","/mon-atelier/livre/lire/__next._tree.txt":"1d2036cec977","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"0f519bf2af38","/mon-atelier/livre/lire/":"85706802c852","/mon-atelier/livre/lire/index.txt":"2c6e82508e23","/mon-atelier/materiel/__next._tree.txt":"8502b6d99cfe","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"2f0beec7aeee","/mon-atelier/materiel/":"adf046092da1","/mon-atelier/materiel/index.txt":"514b391e10c9","/mon-atelier/moi/__next._tree.txt":"11c148c5a8b3","/mon-atelier/moi/__next.moi.__PAGE__.txt":"14d49818784c","/mon-atelier/moi/":"3965a2fe1585","/mon-atelier/moi/index.txt":"20f89565d03b","/mon-atelier/outils/__next._tree.txt":"1e9ef4140f53","/mon-atelier/outils/__next.outils.__PAGE__.txt":"3664ce214054","/mon-atelier/outils/chocolats/__next._tree.txt":"ce8667810dd0","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"c258462e7a8c","/mon-atelier/outils/chocolats/":"d40f124cfad9","/mon-atelier/outils/chocolats/index.txt":"92aa4379d449","/mon-atelier/outils/compositions/__next._tree.txt":"d01e28a2d431","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"185666d4e3f9","/mon-atelier/outils/compositions/":"97efc19ca3f6","/mon-atelier/outils/compositions/index.txt":"e24e3cf7db3e","/mon-atelier/outils/conservation/__next._tree.txt":"2af0b032ec2c","/mon-atelier/outils/conservation/__next.outils.conservation.__PAGE__.txt":"3de5d1c94526","/mon-atelier/outils/conservation/":"f2d2b69eeb09","/mon-atelier/outils/conservation/index.txt":"cf5c19a6292e","/mon-atelier/outils/coupe/__next._tree.txt":"e7779d9a181e","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"fa9185ce130d","/mon-atelier/outils/coupe/":"97fb605aaf64","/mon-atelier/outils/coupe/index.txt":"9b77a32f0943","/mon-atelier/outils/echelle/__next._tree.txt":"93fa4316f80f","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"60059d37243f","/mon-atelier/outils/echelle/":"d7f25eec8a06","/mon-atelier/outils/echelle/index.txt":"33eed34d6ba4","/mon-atelier/outils/farines/__next._tree.txt":"1af126e3a29e","/mon-atelier/outils/farines/__next.outils.farines.__PAGE__.txt":"ca67f6ed1a76","/mon-atelier/outils/farines/":"673f0cb1676b","/mon-atelier/outils/farines/index.txt":"f2bebea6ae79","/mon-atelier/outils/fournisseurs/__next._tree.txt":"a99c94a74d60","/mon-atelier/outils/fournisseurs/__next.outils.fournisseurs.__PAGE__.txt":"06501d08cdc4","/mon-atelier/outils/fournisseurs/":"c206b2ffa10b","/mon-atelier/outils/fournisseurs/index.txt":"d951ec4901fe","/mon-atelier/outils/ganache-montee/__next._tree.txt":"362fee387621","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"d2bde089aeee","/mon-atelier/outils/ganache-montee/":"35a6a96f3fa6","/mon-atelier/outils/ganache-montee/index.txt":"cb084ff85a61","/mon-atelier/outils/ganache/__next._tree.txt":"7d18a1765be1","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"1d427b72a3c1","/mon-atelier/outils/ganache/":"57021f34112a","/mon-atelier/outils/ganache/index.txt":"0444885de27f","/mon-atelier/outils/gelatine/__next._tree.txt":"755f48b85916","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"b90b9ee3b8a1","/mon-atelier/outils/gelatine/":"5bc0e9010f68","/mon-atelier/outils/gelatine/index.txt":"c471977617a8","/mon-atelier/outils/gelifiants/__next._tree.txt":"d40f743b5591","/mon-atelier/outils/gelifiants/__next.outils.gelifiants.__PAGE__.txt":"48bb4aeb6b53","/mon-atelier/outils/gelifiants/":"60380238af73","/mon-atelier/outils/gelifiants/index.txt":"b7ac236c81b9","/mon-atelier/outils/glossaire/__next._tree.txt":"76f03f73f2a4","/mon-atelier/outils/glossaire/__next.outils.glossaire.__PAGE__.txt":"d7b4077dd50d","/mon-atelier/outils/glossaire/":"23bfaadde1ee","/mon-atelier/outils/glossaire/index.txt":"353e997b38db","/mon-atelier/outils/":"6b98bdb06d2f","/mon-atelier/outils/index.txt":"9ec1ddb9689e","/mon-atelier/outils/materiel-conseille/__next._tree.txt":"49e23eeaeec4","/mon-atelier/outils/materiel-conseille/__next.outils.materiel-conseille.__PAGE__.txt":"795e70ff5b9d","/mon-atelier/outils/materiel-conseille/":"647e674f7be6","/mon-atelier/outils/materiel-conseille/index.txt":"3849b47e0a11","/mon-atelier/outils/moule/__next._tree.txt":"4bb019516dec","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"77e7cfa663e5","/mon-atelier/outils/moule/":"2389147e6d3b","/mon-atelier/outils/moule/index.txt":"31984768c8d5","/mon-atelier/outils/saveurs/__next._tree.txt":"4fbc5dd6163a","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"0e479cd7fe12","/mon-atelier/outils/saveurs/":"752b0977228e","/mon-atelier/outils/saveurs/index.txt":"54305beec151","/mon-atelier/outils/substitutions/__next._tree.txt":"84911ecc0a7d","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"be58cfb96085","/mon-atelier/outils/substitutions/":"9163eaa33827","/mon-atelier/outils/substitutions/index.txt":"04be81211384","/mon-atelier/outils/sucres/__next._tree.txt":"bcfc22c7d9d6","/mon-atelier/outils/sucres/__next.outils.sucres.__PAGE__.txt":"1b089cb88c84","/mon-atelier/outils/sucres/":"a73e63b8a734","/mon-atelier/outils/sucres/index.txt":"b3f24754daa2","/mon-atelier/outils/sur-mesure/__next._tree.txt":"c1f6bc868907","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"4711443ff91e","/mon-atelier/outils/sur-mesure/":"09a16627af32","/mon-atelier/outils/sur-mesure/index.txt":"59248fe0f3d1","/mon-atelier/outils/temperatures/__next._tree.txt":"da9582b7949e","/mon-atelier/outils/temperatures/__next.outils.temperatures.__PAGE__.txt":"c95ab37e31ff","/mon-atelier/outils/temperatures/":"c4aad6db0b92","/mon-atelier/outils/temperatures/index.txt":"7539591a7195","/mon-atelier/placard/__next._tree.txt":"5dc859aa10a2","/mon-atelier/placard/__next.placard.__PAGE__.txt":"1001030b5dcf","/mon-atelier/placard/":"c899fb06f597","/mon-atelier/placard/index.txt":"4214e77b467e","/mon-atelier/planning/__next._tree.txt":"7071a75aeacd","/mon-atelier/planning/__next.planning.__PAGE__.txt":"6adb0054a8da","/mon-atelier/planning/":"d40d5cb5f2e2","/mon-atelier/planning/index.txt":"01581f2f36cc","/mon-atelier/prix/__next._tree.txt":"79e1a1b50831","/mon-atelier/prix/__next.prix.__PAGE__.txt":"29b7a87540b2","/mon-atelier/prix/":"81f64f68c457","/mon-atelier/prix/index.txt":"370e33bb418d","/mon-atelier/progression/__next._tree.txt":"c4ebb5600bf2","/mon-atelier/progression/__next.progression.__PAGE__.txt":"cddf037791be","/mon-atelier/progression/bilan/__next._tree.txt":"8b6cddd2ca09","/mon-atelier/progression/bilan/__next.progression.bilan.__PAGE__.txt":"db22dc89b3b3","/mon-atelier/progression/bilan/":"b16ab5053c0a","/mon-atelier/progression/bilan/index.txt":"89a1de728379","/mon-atelier/progression/bilan/story/__next._tree.txt":"5ef581f0a4a6","/mon-atelier/progression/bilan/story/__next.progression.bilan.story.__PAGE__.txt":"c1757beee1ad","/mon-atelier/progression/bilan/story/":"734ef497b773","/mon-atelier/progression/bilan/story/index.txt":"59af0e8fcd93","/mon-atelier/progression/comparer/__next._tree.txt":"2eb71d96679d","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"15596701667b","/mon-atelier/progression/comparer/":"e48ded07522e","/mon-atelier/progression/comparer/index.txt":"c321ea0a84f2","/mon-atelier/progression/":"1b421f2ebffc","/mon-atelier/progression/index.txt":"b728103f2c69","/mon-atelier/progression/passeport/__next._tree.txt":"8c0ac1fd38e1","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"5cf6b33a36e7","/mon-atelier/progression/passeport/":"bf6941f5e89c","/mon-atelier/progression/passeport/index.txt":"7173c57a8e29","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"5ec52b3746a4","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"06225acb9c5f","/mon-atelier/r/buche-framboise-sesame-noir/":"17c524e2537a","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"a1901cf09779","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"d2c85c8fa718","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"ac6353c65aef","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"14544c103701","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"9c1a74ffda13","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"af49133a5819","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"bb0a1fac6b4b","/mon-atelier/r/buche-vanille-dulcey-pecan/":"7e2f6d5a405f","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"aa74912ab284","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"c31aeabc8343","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"a1ea4df50ec8","/mon-atelier/r/charlotte-framboise-pistache/":"365058b5db6e","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"5aa5a6c28379","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"f395cbe59454","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"3f6dbd2b05be","/mon-atelier/r/ganache-chocolat-noir-65/":"0421a1ebb1d0","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"6c133c67bc81","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"92a5423af5f7","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"182ff91315e2","/mon-atelier/r/macarons-meringue-italienne/":"ef61be7feed9","/mon-atelier/r/macarons-meringue-italienne/index.txt":"1627c35e0795","/mon-atelier/r/madeleines/__next._tree.txt":"b4b7982ce9e8","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"4d1752b5f6ed","/mon-atelier/r/madeleines/":"44568768bee9","/mon-atelier/r/madeleines/index.txt":"f213fb91b228","/mon-atelier/r/paris-brest/__next._tree.txt":"80b4b40031f8","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"f524e6ce7256","/mon-atelier/r/paris-brest/":"304abb775fbd","/mon-atelier/r/paris-brest/index.txt":"4e4eec18d71a","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"97713b4ca0fb","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"f208a9009f9a","/mon-atelier/r/pate-sucree-amande/":"4b41bfadb61b","/mon-atelier/r/pate-sucree-amande/index.txt":"5d9675e0b65b","/mon-atelier/r/pate-sucree/__next._tree.txt":"cbbaa579cbc5","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"bb1fa7b8e6f1","/mon-atelier/r/pate-sucree/":"3ac510ed44af","/mon-atelier/r/pate-sucree/index.txt":"68c16f8820c3","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"c1143022cf1b","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"1561e2ce8592","/mon-atelier/r/tartelette-3-citrons/":"d76af65b3745","/mon-atelier/r/tartelette-3-citrons/index.txt":"f4d358bc9b5a","/mon-atelier/rates/__next._tree.txt":"83a08d1ba28e","/mon-atelier/rates/__next.rates.__PAGE__.txt":"a03696c0d555","/mon-atelier/rates/":"46fae9b21665","/mon-atelier/rates/index.txt":"51379753132d","/mon-atelier/realisations/__next._tree.txt":"bf49011e62ef","/mon-atelier/realisations/__next.realisations.__PAGE__.txt":"9779f7561c98","/mon-atelier/realisations/essai/__next._tree.txt":"1d24cf2f1d6f","/mon-atelier/realisations/essai/__next.realisations.essai.__PAGE__.txt":"2cd2611a0f8f","/mon-atelier/realisations/essai/":"84731ab8d0a8","/mon-atelier/realisations/essai/index.txt":"cc83e1a4ec72","/mon-atelier/realisations/":"b61953ef52bc","/mon-atelier/realisations/index.txt":"346bb167fa7d","/mon-atelier/realisations/nouvelle/__next._tree.txt":"b70e8bbd2c22","/mon-atelier/realisations/nouvelle/__next.realisations.nouvelle.__PAGE__.txt":"b9a5a7bd0e00","/mon-atelier/realisations/nouvelle/":"84a7a7586201","/mon-atelier/realisations/nouvelle/index.txt":"b630d6c17adc","/mon-atelier/recettes/__next._tree.txt":"8e3110d27b98","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"31e3334390c8","/mon-atelier/recettes/cout/__next._tree.txt":"7d573dd504cf","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"e09be9ffda18","/mon-atelier/recettes/cout/":"59b4cf981a5f","/mon-atelier/recettes/cout/index.txt":"8c1378bd2fa6","/mon-atelier/recettes/fiche/__next._tree.txt":"dd7c9ebb8838","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"0fbc1fa03417","/mon-atelier/recettes/fiche/":"4fa45831c66b","/mon-atelier/recettes/fiche/index.txt":"fb3cd4841261","/mon-atelier/recettes/":"bfa50cd9d0e2","/mon-atelier/recettes/index.txt":"de00d6b2b8c8","/mon-atelier/recettes/modifier/__next._tree.txt":"71ee9f803e9a","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"74a8b3e1d33a","/mon-atelier/recettes/modifier/":"03c3e7dd475c","/mon-atelier/recettes/modifier/index.txt":"6f623cc186f0","/mon-atelier/recettes/nouvelle/__next._tree.txt":"68f74f72046e","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"cbea47832fa8","/mon-atelier/recettes/nouvelle/":"4e16f4ea1db6","/mon-atelier/recettes/nouvelle/index.txt":"39a1cdd6d4f9","/mon-atelier/recettes/scanner/__next._tree.txt":"3f2813cdc145","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"07bccc1b1c87","/mon-atelier/recettes/scanner/":"e9c503d9a795","/mon-atelier/recettes/scanner/index.txt":"ba5f746ccbd7","/mon-atelier/recherche/__next._tree.txt":"9876167cf145","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"3f4557fbde45","/mon-atelier/recherche/":"98e1c8d612ca","/mon-atelier/recherche/index.txt":"1e7270e8b38b","/mon-atelier/reglages/__next._tree.txt":"e9e268602afe","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"00ec2e407731","/mon-atelier/reglages/":"1a323b52d8b3","/mon-atelier/reglages/index.txt":"20050cbcf768","/mon-atelier/restes/__next._tree.txt":"2e36fdbec797","/mon-atelier/restes/__next.restes.__PAGE__.txt":"43562e85457c","/mon-atelier/restes/":"28e211518342","/mon-atelier/restes/index.txt":"4e942103a7e6","/mon-atelier/vente/__next._tree.txt":"fcee47cce521","/mon-atelier/vente/__next.vente.__PAGE__.txt":"8b6669bc8efd","/mon-atelier/vente/":"cf0fa422bdae","/mon-atelier/vente/index.txt":"22118b770008","/mon-atelier/vente/prix/__next._tree.txt":"6d68376e47cc","/mon-atelier/vente/prix/__next.vente.prix.__PAGE__.txt":"530afbbd2900","/mon-atelier/vente/prix/":"b1005a425312","/mon-atelier/vente/prix/index.txt":"4d3ae70a1f35"};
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
