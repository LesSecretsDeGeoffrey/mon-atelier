/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "10bf095d4b4e";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "vu82-CM7XxZA7xv40x3z2";
const COMPILEE_LE = "2026-12-29T18:27:05.760Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"05b585db4729","/mon-atelier/404/":"05b585db4729","/mon-atelier/__next.__PAGE__.txt":"69227127a394","/mon-atelier/__next._tree.txt":"b0141044c323","/mon-atelier/_next/static/chunks/001jif5t2ys0j.js":"ce60f7ecc06e","/mon-atelier/_next/static/chunks/01h9388wxn1p9.js":"16d19f8074e6","/mon-atelier/_next/static/chunks/01pq9-afxb97b.js":"5d7f90146080","/mon-atelier/_next/static/chunks/01s5dd5z873qq.js":"289df09da7d7","/mon-atelier/_next/static/chunks/01xihqzjpiudd.js":"f6f49b82ccc4","/mon-atelier/_next/static/chunks/02xrdh950qvbv.js":"3b097be60530","/mon-atelier/_next/static/chunks/035nr0o4ozt_1.js":"f944a9eaa5bb","/mon-atelier/_next/static/chunks/0705qi5tq41bp.js":"8fcf60a2f68a","/mon-atelier/_next/static/chunks/076onhmakmptq.js":"d7d8c79571a6","/mon-atelier/_next/static/chunks/07t66mr8uv99h.js":"74d65b775f79","/mon-atelier/_next/static/chunks/08e7c045glwd4.js":"008d5347d9f0","/mon-atelier/_next/static/chunks/08w4-20msnka-.js":"8060dcc55d75","/mon-atelier/_next/static/chunks/092ql0503u8bm.js":"e681525b1567","/mon-atelier/_next/static/chunks/099bfwrf_ov4a.js":"13496d0dda4d","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0bniekzgfi_ib.js":"1bb88a16b994","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0dgfqkomaf68h.js":"f6760c9b554d","/mon-atelier/_next/static/chunks/0g3vb7f6faav6.js":"2b863fa17d93","/mon-atelier/_next/static/chunks/0gb1u_t58ginh.js":"2a8e5cb52cb1","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0j18sgszl853h.js":"270f7ffb2d0f","/mon-atelier/_next/static/chunks/0ke8vn6c1ug0o.js":"f963eed40ad8","/mon-atelier/_next/static/chunks/0lolpnlxv5b56.js":"88c763783c88","/mon-atelier/_next/static/chunks/0lsnyi34ohu7s.js":"2fc0c57190f1","/mon-atelier/_next/static/chunks/0ngyyr0-uvh5p.js":"8f892987bd3e","/mon-atelier/_next/static/chunks/0nitbpgpx4n08.js":"1c20b7fc0294","/mon-atelier/_next/static/chunks/0ol5rmzb0bwan.js":"7ba1f55b94b6","/mon-atelier/_next/static/chunks/0ptlol1h0ekmt.js":"e9e0f235892c","/mon-atelier/_next/static/chunks/0uida9hxd1tr4.js":"e8372baffef7","/mon-atelier/_next/static/chunks/0vontgv4khadf.js":"fb25b09fba84","/mon-atelier/_next/static/chunks/0vpw_aie5naay.js":"512a45e0dfd1","/mon-atelier/_next/static/chunks/0wef4ssda4igw.js":"d6ab83c0c169","/mon-atelier/_next/static/chunks/0y-7rj4gxlv_w.js":"1b1858ea8a72","/mon-atelier/_next/static/chunks/0y__b3i9ttg88.js":"4413cca1b8fe","/mon-atelier/_next/static/chunks/0y_waj9m1w40g.js":"213445dcc0ba","/mon-atelier/_next/static/chunks/0yz2z66c8cqk5.js":"49af2132036e","/mon-atelier/_next/static/chunks/0zm2hu-br_i6t.js":"8ae9cdb9dbfb","/mon-atelier/_next/static/chunks/0zt7n2yh6xdfv.js":"c904b0825bcd","/mon-atelier/_next/static/chunks/1-qxny0pzlabv.js":"4a6b1de8513d","/mon-atelier/_next/static/chunks/10azp3nbphzg6.js":"e7a914ed9474","/mon-atelier/_next/static/chunks/11if27sx38-mu.js":"1d61bab8188e","/mon-atelier/_next/static/chunks/11s2rs6kws46l.js":"fa64d5151d10","/mon-atelier/_next/static/chunks/11sf9f2uc-akw.js":"dd2759b208ff","/mon-atelier/_next/static/chunks/13dx12fey1u0a.js":"8d634bcc9601","/mon-atelier/_next/static/chunks/13ib4v1hw6alj.js":"772703c68276","/mon-atelier/_next/static/chunks/140w1ppahbjce.js":"05c0eb60672e","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/1738fodcdq0cq.js":"9d6309c9fe3b","/mon-atelier/_next/static/chunks/18-s2j52trytb.js":"298deb267998","/mon-atelier/_next/static/chunks/18h25nlpansfb.js":"23fa5260f44e","/mon-atelier/_next/static/chunks/1_aa4m3m0lgjs.js":"bb036a170dea","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1erozga6q-odm.js":"e2bf9310cd68","/mon-atelier/_next/static/chunks/1g_r8d00uq63q.js":"b3fdfdee0efd","/mon-atelier/_next/static/chunks/1hxs396yzh_q0.js":"26da9ecd7248","/mon-atelier/_next/static/chunks/1iy3vjhwc398c.js":"72448fe6a295","/mon-atelier/_next/static/chunks/1j_er0fi3e_qb.js":"ebb9dc3686b5","/mon-atelier/_next/static/chunks/1km7-ajf54p1f.js":"752873aa34a7","/mon-atelier/_next/static/chunks/1lnxd5o46-5n0.js":"d59725077b36","/mon-atelier/_next/static/chunks/1nuvmn6we9lsa.js":"310b9e3e3d84","/mon-atelier/_next/static/chunks/1obuke0tshsrl.js":"275e6f6a0e53","/mon-atelier/_next/static/chunks/1pcc92j45tde3.js":"54a4fb6cd336","/mon-atelier/_next/static/chunks/1qz3s0h7eqj1z.js":"5f7753b9ddd0","/mon-atelier/_next/static/chunks/1sedknrdcu7e5.js":"8e2710a9271d","/mon-atelier/_next/static/chunks/1sqsfxhfdew--.js":"2e3c4de4a2b5","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1tv3i0pny6nfi.js":"d9235fe31fc8","/mon-atelier/_next/static/chunks/1u79o1o1ekaq4.js":"73dabebdf2e3","/mon-atelier/_next/static/chunks/1ujht89v5gjuz.js":"866ed785f3f4","/mon-atelier/_next/static/chunks/1v_t403m1r3di.js":"93f18a41f05b","/mon-atelier/_next/static/chunks/2168m-qt3yu0c.js":"8c57b0eba734","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/23ayxsl8jpy08.js":"c7a443d88268","/mon-atelier/_next/static/chunks/2_-6ufyog0-st.js":"ab7f567ef31b","/mon-atelier/_next/static/chunks/2_c48b7ftcnsn.js":"0f972358774e","/mon-atelier/_next/static/chunks/2alqcxrbpnrsr.js":"3550c5ffb368","/mon-atelier/_next/static/chunks/2axm40nxgdg-f.js":"0433b2b63d66","/mon-atelier/_next/static/chunks/2basi5lyxoqg7.js":"af6fd35cc727","/mon-atelier/_next/static/chunks/2eaa9zvo5y3gi.js":"b07a2f37e29c","/mon-atelier/_next/static/chunks/2ek1jbzd39mi_.js":"d331132b6a90","/mon-atelier/_next/static/chunks/2ek9tzni74n3w.js":"4d4138b26984","/mon-atelier/_next/static/chunks/2f-t2ilsqwfrg.js":"a7dbce744dc6","/mon-atelier/_next/static/chunks/2f66tylpj_36s.js":"af3409deb2ca","/mon-atelier/_next/static/chunks/2g6dk5mg3u-qx.js":"6602184c862e","/mon-atelier/_next/static/chunks/2h1dtamig7_w5.js":"dc4aa653fb3b","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2rltujixdtnxm.js":"8cb44163f897","/mon-atelier/_next/static/chunks/2rq50hwdxc4jh.js":"a2b609069381","/mon-atelier/_next/static/chunks/2sl2w_jllod50.js":"0c7f712ca48a","/mon-atelier/_next/static/chunks/2tsahdrilxhpd.js":"ec57e2e8e4d0","/mon-atelier/_next/static/chunks/2vsb8fpr9etoi.js":"f087f0164dbf","/mon-atelier/_next/static/chunks/2xmt36fl49ns2.js":"2b1a91f9114e","/mon-atelier/_next/static/chunks/2xy8rwg0v2ptf.js":"c1d59a5f8f40","/mon-atelier/_next/static/chunks/3262exaahl1n_.css":"f51a6b133d6e","/mon-atelier/_next/static/chunks/33kw-778j35wb.js":"314c96c6d436","/mon-atelier/_next/static/chunks/340ya1sxl5jhh.js":"5a82ed440964","/mon-atelier/_next/static/chunks/34m0jgtjjv5zm.js":"19fb65f42214","/mon-atelier/_next/static/chunks/35pf8e0z4na63.js":"a316489e9100","/mon-atelier/_next/static/chunks/37icaax7swu06.js":"a4f28847ed51","/mon-atelier/_next/static/chunks/37pncwaa4zb18.js":"9e9fbd9e48cc","/mon-atelier/_next/static/chunks/38cq0u37lbqqy.js":"cb7aa465db33","/mon-atelier/_next/static/chunks/397oevk0645eq.js":"690a147544bd","/mon-atelier/_next/static/chunks/3_gj1f81hjwki.js":"66b8228b63f5","/mon-atelier/_next/static/chunks/3atxjpkiy74i0.js":"71b2a1fe5999","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3ecda7xh69v86.js":"0a4b7a47b82e","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3eoa7hcojuo64.js":"9be385581172","/mon-atelier/_next/static/chunks/3im42vaurxuq5.js":"3ed000573a46","/mon-atelier/_next/static/chunks/3kf7887o5-214.js":"c2ad09709fcb","/mon-atelier/_next/static/chunks/3kxr8zq9p3dny.js":"06c0a02e0b75","/mon-atelier/_next/static/chunks/3m388782sk8_r.js":"cd0b206d899e","/mon-atelier/_next/static/chunks/3m5rsvwhnnd68.js":"0ac6730285e8","/mon-atelier/_next/static/chunks/3m8m7o9-57mcp.js":"46d882228c9c","/mon-atelier/_next/static/chunks/3mcgk9j-2gja5.js":"9f3a3069de2a","/mon-atelier/_next/static/chunks/3n64db4bc5y54.js":"e8d6c31f40c2","/mon-atelier/_next/static/chunks/3n7mgy4hf1hmb.js":"69e27b2af696","/mon-atelier/_next/static/chunks/3nejcjga_1mxm.js":"7736b12ea2bf","/mon-atelier/_next/static/chunks/3nqqzn55flmo8.js":"0c3705651d4f","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3pbhf4_4_341z.js":"67eb6e833b0e","/mon-atelier/_next/static/chunks/3pe_g7dyxj--6.js":"449d54a508fe","/mon-atelier/_next/static/chunks/3pmeof20xu0n5.js":"2a2ff7aea0ec","/mon-atelier/_next/static/chunks/3q4fbt2gvf02k.js":"fc8e3c2ef457","/mon-atelier/_next/static/chunks/3qgv2xqenl2t7.js":"16006b8a45af","/mon-atelier/_next/static/chunks/3v8n7679cnh3j.js":"d4afb940ba60","/mon-atelier/_next/static/chunks/3v9am3qfmkuir.js":"a823ba13e825","/mon-atelier/_next/static/chunks/3v9emzskn-iqo.js":"fc6c68a8293f","/mon-atelier/_next/static/chunks/3vr0zwp9ktgq-.js":"07585c7286a3","/mon-atelier/_next/static/chunks/3x2_o4kzu-6fc.js":"8428c323fab3","/mon-atelier/_next/static/chunks/3xhpskp9c0hjj.js":"63c2a44b8417","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/40tub08ku52er.js":"0897365e980b","/mon-atelier/_next/static/chunks/414ke1hpom7jv.js":"ac5178f4e0c4","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_next/static/vu82-CM7XxZA7xv40x3z2/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/vu82-CM7XxZA7xv40x3z2/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/vu82-CM7XxZA7xv40x3z2/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"2653d2bdfd90","/mon-atelier/_not-found/__next._tree.txt":"ae7a1b696e23","/mon-atelier/_not-found/":"05b585db4729","/mon-atelier/_not-found/index.txt":"f38ae7f62ddc","/mon-atelier/commandes/__next._tree.txt":"64da0d2b7af6","/mon-atelier/commandes/__next.commandes.__PAGE__.txt":"2ce740efc8bd","/mon-atelier/commandes/bon/__next._tree.txt":"6dde38c04ed1","/mon-atelier/commandes/bon/__next.commandes.bon.__PAGE__.txt":"d92a30717469","/mon-atelier/commandes/bon/":"7ab2b8e0b9d9","/mon-atelier/commandes/bon/index.txt":"8a7fb6fb89da","/mon-atelier/commandes/":"5cc2494ffe89","/mon-atelier/commandes/index.txt":"1c45edf7eb31","/mon-atelier/dessert/__next._tree.txt":"cff6e4eaa8fb","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"d838d90c8370","/mon-atelier/dessert/bilan/__next._tree.txt":"30651ec7314d","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"5157862777ae","/mon-atelier/dessert/bilan/":"dcf00faa10ef","/mon-atelier/dessert/bilan/index.txt":"8e05b0c44a09","/mon-atelier/dessert/comprendre/__next._tree.txt":"b92907c47947","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"36955145d672","/mon-atelier/dessert/comprendre/":"353089b0a718","/mon-atelier/dessert/comprendre/index.txt":"04f91199f593","/mon-atelier/dessert/courses/__next._tree.txt":"0ab664d2aac6","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"e2c7d94822c7","/mon-atelier/dessert/courses/":"fb1494c35f57","/mon-atelier/dessert/courses/index.txt":"66b79fe8878a","/mon-atelier/dessert/cout/__next._tree.txt":"1e01308b4383","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"b2c8f2e3eed9","/mon-atelier/dessert/cout/":"444005aca38f","/mon-atelier/dessert/cout/index.txt":"3bf512055c86","/mon-atelier/dessert/cuisine/__next._tree.txt":"52173aca56c1","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"8133419f0fb3","/mon-atelier/dessert/cuisine/":"83c93eebfdbe","/mon-atelier/dessert/cuisine/index.txt":"7fb44a58222c","/mon-atelier/dessert/":"c78754101d13","/mon-atelier/dessert/index.txt":"30b28da4d834","/mon-atelier/dessert/planning/__next._tree.txt":"6e81bd4340cc","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"b7e95cb2325a","/mon-atelier/dessert/planning/":"c567b6ad71ac","/mon-atelier/dessert/planning/index.txt":"0a7ea777d42e","/mon-atelier/dessert/quantites/__next._tree.txt":"b8c82943b8e0","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"040b53ff0766","/mon-atelier/dessert/quantites/":"6dedab607110","/mon-atelier/dessert/quantites/index.txt":"741a47bef58a","/mon-atelier/formateur/__next._tree.txt":"13fe427a8c2c","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"3581484ae9ca","/mon-atelier/formateur/":"58ac173ee0cd","/mon-atelier/formateur/index.txt":"28888356a250","/mon-atelier/four/__next._tree.txt":"4cfb1c9f173c","/mon-atelier/four/__next.four.__PAGE__.txt":"63497f78ff4f","/mon-atelier/four/":"c19acca56b87","/mon-atelier/four/index.txt":"ae639f1aecf6","/mon-atelier/galerie/__next._tree.txt":"4555faa6b4c7","/mon-atelier/galerie/__next.galerie.__PAGE__.txt":"cc88439985ef","/mon-atelier/galerie/":"9c20d4c9bcbb","/mon-atelier/galerie/index.txt":"d7bf8c68ae59","/mon-atelier/galerie/montage/__next._tree.txt":"c62c6816dd31","/mon-atelier/galerie/montage/__next.galerie.montage.__PAGE__.txt":"57948f05f25c","/mon-atelier/galerie/montage/":"631a09e183b9","/mon-atelier/galerie/montage/index.txt":"3f996525ba24","/mon-atelier/":"cdc36515b7d5","/mon-atelier/index.txt":"9c3acce22b94","/mon-atelier/livre/__next._tree.txt":"e28a35de73c7","/mon-atelier/livre/__next.livre.__PAGE__.txt":"f4a662fe8a1a","/mon-atelier/livre/ajouter/__next._tree.txt":"2bb32b85ce5e","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"ae221ed6bc25","/mon-atelier/livre/ajouter/":"9a358eebd923","/mon-atelier/livre/ajouter/index.txt":"60d026213e8b","/mon-atelier/livre/fiche/__next._tree.txt":"8178811c99c1","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"84269910ebc2","/mon-atelier/livre/fiche/":"140fc11c40bb","/mon-atelier/livre/fiche/index.txt":"de17c8a98f6f","/mon-atelier/livre/":"c62ff32a1bca","/mon-atelier/livre/index.txt":"163d83f3640b","/mon-atelier/livre/lire/__next._tree.txt":"31cda03a9c74","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"aaa8cf39e570","/mon-atelier/livre/lire/":"08eee3527248","/mon-atelier/livre/lire/index.txt":"47c256c4935e","/mon-atelier/materiel/__next._tree.txt":"9282bfab26b1","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"e471244c34f2","/mon-atelier/materiel/":"7ab15a572ad9","/mon-atelier/materiel/index.txt":"5f917e56a9a6","/mon-atelier/moi/__next._tree.txt":"5332de11a6b8","/mon-atelier/moi/__next.moi.__PAGE__.txt":"481c8a67f2ab","/mon-atelier/moi/":"fc25555abadc","/mon-atelier/moi/index.txt":"5463509d1f5b","/mon-atelier/outils/__next._tree.txt":"9bf93e365e28","/mon-atelier/outils/__next.outils.__PAGE__.txt":"c56d8ea03bf8","/mon-atelier/outils/chocolats/__next._tree.txt":"59976940fe6d","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"80b791d354dd","/mon-atelier/outils/chocolats/":"e33f1a397a0b","/mon-atelier/outils/chocolats/index.txt":"d04757f86f22","/mon-atelier/outils/compositions/__next._tree.txt":"8b7c7154d191","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"d858951141d7","/mon-atelier/outils/compositions/":"27ff67d964b5","/mon-atelier/outils/compositions/index.txt":"c677b0d74b56","/mon-atelier/outils/conservation/__next._tree.txt":"b4438aa4f8bf","/mon-atelier/outils/conservation/__next.outils.conservation.__PAGE__.txt":"560c7dac11bf","/mon-atelier/outils/conservation/":"1798160a6544","/mon-atelier/outils/conservation/index.txt":"eb4476a7f1f5","/mon-atelier/outils/coupe/__next._tree.txt":"73981fe9160b","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"9c92e28dfb81","/mon-atelier/outils/coupe/":"d7b71f272df7","/mon-atelier/outils/coupe/index.txt":"81e13e9c9e5c","/mon-atelier/outils/echelle/__next._tree.txt":"7e5d87347548","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"65bd2b8ad215","/mon-atelier/outils/echelle/":"87f2f064974d","/mon-atelier/outils/echelle/index.txt":"d06da4ec23a9","/mon-atelier/outils/farines/__next._tree.txt":"73133e0231f3","/mon-atelier/outils/farines/__next.outils.farines.__PAGE__.txt":"e57e72ec365a","/mon-atelier/outils/farines/":"540c91b2b3c5","/mon-atelier/outils/farines/index.txt":"f3a2e88dd81e","/mon-atelier/outils/fournisseurs/__next._tree.txt":"98853c649ff0","/mon-atelier/outils/fournisseurs/__next.outils.fournisseurs.__PAGE__.txt":"c78819ce4f81","/mon-atelier/outils/fournisseurs/":"aea38b7aed61","/mon-atelier/outils/fournisseurs/index.txt":"1d4a7d10facf","/mon-atelier/outils/ganache-montee/__next._tree.txt":"f5a68fafa934","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"156068c67c68","/mon-atelier/outils/ganache-montee/":"55ddad1dde0d","/mon-atelier/outils/ganache-montee/index.txt":"2d472dcea620","/mon-atelier/outils/ganache/__next._tree.txt":"50e073f41798","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"ccea7a9e578f","/mon-atelier/outils/ganache/":"83285ba47279","/mon-atelier/outils/ganache/index.txt":"de29a63e0dc3","/mon-atelier/outils/gelatine/__next._tree.txt":"187a02eadc23","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"1fcf40340097","/mon-atelier/outils/gelatine/":"ce86484e8866","/mon-atelier/outils/gelatine/index.txt":"87eb9bfa09c1","/mon-atelier/outils/gelifiants/__next._tree.txt":"3a2c41169869","/mon-atelier/outils/gelifiants/__next.outils.gelifiants.__PAGE__.txt":"845cca1d6ae2","/mon-atelier/outils/gelifiants/":"fc9545fad9e4","/mon-atelier/outils/gelifiants/index.txt":"8b09d4df49ca","/mon-atelier/outils/glossaire/__next._tree.txt":"ac6673337b78","/mon-atelier/outils/glossaire/__next.outils.glossaire.__PAGE__.txt":"7cd71aaefd0d","/mon-atelier/outils/glossaire/":"6520e3a4cc39","/mon-atelier/outils/glossaire/index.txt":"ceec77f5971a","/mon-atelier/outils/":"f55bbc219917","/mon-atelier/outils/index.txt":"96cdbf3f6b2b","/mon-atelier/outils/materiel-conseille/__next._tree.txt":"a1e5e51084e5","/mon-atelier/outils/materiel-conseille/__next.outils.materiel-conseille.__PAGE__.txt":"71050d5c3c66","/mon-atelier/outils/materiel-conseille/":"78ff29e8b04a","/mon-atelier/outils/materiel-conseille/index.txt":"ddf65bd7819c","/mon-atelier/outils/moule/__next._tree.txt":"a56ed880a7f2","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"d99da3020b9e","/mon-atelier/outils/moule/":"a5fb8109e32d","/mon-atelier/outils/moule/index.txt":"837475c74c5f","/mon-atelier/outils/saveurs/__next._tree.txt":"da09008df863","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"e476712da98e","/mon-atelier/outils/saveurs/":"cd211747df36","/mon-atelier/outils/saveurs/index.txt":"d8c1b600d947","/mon-atelier/outils/substitutions/__next._tree.txt":"fde058649fa1","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"e7bef999d7f1","/mon-atelier/outils/substitutions/":"9df6db86b908","/mon-atelier/outils/substitutions/index.txt":"d7d3ed32a345","/mon-atelier/outils/sucres/__next._tree.txt":"07878b0efe03","/mon-atelier/outils/sucres/__next.outils.sucres.__PAGE__.txt":"a4207aa0436d","/mon-atelier/outils/sucres/":"6dacf4c9bfdc","/mon-atelier/outils/sucres/index.txt":"0cad0e910171","/mon-atelier/outils/sur-mesure/__next._tree.txt":"be6adc2e9746","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"709b21d89a6d","/mon-atelier/outils/sur-mesure/":"60f7a105c56c","/mon-atelier/outils/sur-mesure/index.txt":"39329e122c78","/mon-atelier/outils/temperatures/__next._tree.txt":"4f1d60b731e4","/mon-atelier/outils/temperatures/__next.outils.temperatures.__PAGE__.txt":"4d11b3778921","/mon-atelier/outils/temperatures/":"a6b561b5d323","/mon-atelier/outils/temperatures/index.txt":"c889236186aa","/mon-atelier/placard/__next._tree.txt":"5c2a13f1dd39","/mon-atelier/placard/__next.placard.__PAGE__.txt":"fe5d3a6ef4f8","/mon-atelier/placard/":"63ea9fee776c","/mon-atelier/placard/index.txt":"bd4b5ee3f7ff","/mon-atelier/planning/__next._tree.txt":"2f4cb6ac0674","/mon-atelier/planning/__next.planning.__PAGE__.txt":"cffbc4572f08","/mon-atelier/planning/":"c76ce3c417ae","/mon-atelier/planning/index.txt":"784ff069a9e8","/mon-atelier/prix/__next._tree.txt":"d39d7e40cfea","/mon-atelier/prix/__next.prix.__PAGE__.txt":"f5c52251c493","/mon-atelier/prix/":"367440bfbdff","/mon-atelier/prix/index.txt":"765d328a315f","/mon-atelier/progression/__next._tree.txt":"db7e8af21030","/mon-atelier/progression/__next.progression.__PAGE__.txt":"2766aba2b9ca","/mon-atelier/progression/bilan/__next._tree.txt":"29c8aaeb1e1f","/mon-atelier/progression/bilan/__next.progression.bilan.__PAGE__.txt":"c90cf60983d4","/mon-atelier/progression/bilan/":"0f2f05403501","/mon-atelier/progression/bilan/index.txt":"28ecc0ac8259","/mon-atelier/progression/bilan/story/__next._tree.txt":"b2a3482c58c1","/mon-atelier/progression/bilan/story/__next.progression.bilan.story.__PAGE__.txt":"cd7a68ee84ef","/mon-atelier/progression/bilan/story/":"077dfd8cf545","/mon-atelier/progression/bilan/story/index.txt":"13e39e4a8109","/mon-atelier/progression/comparer/__next._tree.txt":"301b76e61a62","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"561ad7d610bc","/mon-atelier/progression/comparer/":"b9291f640490","/mon-atelier/progression/comparer/index.txt":"6349f5389ba7","/mon-atelier/progression/":"f5efa196cd4a","/mon-atelier/progression/index.txt":"a834c25db9cb","/mon-atelier/progression/passeport/__next._tree.txt":"5f4d8480310c","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"7c1490c6c8ab","/mon-atelier/progression/passeport/":"46e95ae8467d","/mon-atelier/progression/passeport/index.txt":"456e4bd253dc","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"21e123d48860","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"17ab08d18664","/mon-atelier/r/buche-framboise-sesame-noir/":"75fa8acef5f0","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"55604d8a9204","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"6e4e0804beb9","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"9a1b43b04f08","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"7b547e2a5f34","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"b97b8f14fc48","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"d34d10d348a3","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"409ca98bcfde","/mon-atelier/r/buche-vanille-dulcey-pecan/":"4b94d2b30388","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"e01e798b11b8","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"d3b5d75b37e0","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"5ea74053a7ec","/mon-atelier/r/charlotte-framboise-pistache/":"fd4dac8ba806","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"32b1a61cb0f3","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"94248dd83e74","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"edcaf00dc1bd","/mon-atelier/r/ganache-chocolat-noir-65/":"36efbbbe7b34","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"f67d952b341f","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"9b464a08dae2","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"cd5f8798d618","/mon-atelier/r/macarons-meringue-italienne/":"1def83a27286","/mon-atelier/r/macarons-meringue-italienne/index.txt":"b3f4f80de49b","/mon-atelier/r/madeleines/__next._tree.txt":"eda151f59758","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"c60623a68242","/mon-atelier/r/madeleines/":"1e4c555748b3","/mon-atelier/r/madeleines/index.txt":"77b57413a5a2","/mon-atelier/r/paris-brest/__next._tree.txt":"0d317303068c","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"a7e7922866d3","/mon-atelier/r/paris-brest/":"e8c6c8f6d3b3","/mon-atelier/r/paris-brest/index.txt":"488bd44f192b","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"63716c0fd16d","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"149957eb0117","/mon-atelier/r/pate-sucree-amande/":"b04db91c57a3","/mon-atelier/r/pate-sucree-amande/index.txt":"4d4d943a266e","/mon-atelier/r/pate-sucree/__next._tree.txt":"a66f0fae4f07","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"696a52f361f5","/mon-atelier/r/pate-sucree/":"f7a23d0c9997","/mon-atelier/r/pate-sucree/index.txt":"65a15c87d852","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"36711a643891","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"706d308a8b76","/mon-atelier/r/tartelette-3-citrons/":"a19193d8a89e","/mon-atelier/r/tartelette-3-citrons/index.txt":"b3e3caf48fd4","/mon-atelier/rates/__next._tree.txt":"70f9b7a3081a","/mon-atelier/rates/__next.rates.__PAGE__.txt":"73818d5480d0","/mon-atelier/rates/":"bc612f2c2eb6","/mon-atelier/rates/index.txt":"88481ba2c78c","/mon-atelier/realisations/__next._tree.txt":"5b16ce15eddd","/mon-atelier/realisations/__next.realisations.__PAGE__.txt":"c47b1a5f7517","/mon-atelier/realisations/essai/__next._tree.txt":"b8beba3a36ee","/mon-atelier/realisations/essai/__next.realisations.essai.__PAGE__.txt":"8eecbd1819d4","/mon-atelier/realisations/essai/":"cb03817d77ad","/mon-atelier/realisations/essai/index.txt":"bca97dc8d3e0","/mon-atelier/realisations/":"826565a584ea","/mon-atelier/realisations/index.txt":"ff507834f914","/mon-atelier/realisations/nouvelle/__next._tree.txt":"085de2a403f8","/mon-atelier/realisations/nouvelle/__next.realisations.nouvelle.__PAGE__.txt":"ff3630e2aa43","/mon-atelier/realisations/nouvelle/":"650bc7903472","/mon-atelier/realisations/nouvelle/index.txt":"5d6256e72c62","/mon-atelier/recettes/__next._tree.txt":"c25f8d6da3b4","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"5863e8fe04a8","/mon-atelier/recettes/cout/__next._tree.txt":"a0c3ecdebc3a","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"dde1c2fc59de","/mon-atelier/recettes/cout/":"1593ce1e52b4","/mon-atelier/recettes/cout/index.txt":"cbdfdee3dcb6","/mon-atelier/recettes/fiche/__next._tree.txt":"545dd84e49b4","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"956046ad7790","/mon-atelier/recettes/fiche/":"488e6609a5e4","/mon-atelier/recettes/fiche/index.txt":"606401658c2c","/mon-atelier/recettes/":"6c9da2c17eab","/mon-atelier/recettes/index.txt":"ff86552b991d","/mon-atelier/recettes/modifier/__next._tree.txt":"abcd13bed9a0","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"55a5d13bb9b3","/mon-atelier/recettes/modifier/":"85b3032e51c9","/mon-atelier/recettes/modifier/index.txt":"35f9c20553dc","/mon-atelier/recettes/nouvelle/__next._tree.txt":"1b0e8ae300e2","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"50b20bcee710","/mon-atelier/recettes/nouvelle/":"173519da7edb","/mon-atelier/recettes/nouvelle/index.txt":"7b94eccc6903","/mon-atelier/recettes/scanner/__next._tree.txt":"7e60a7a7903e","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"2a94cd9286cb","/mon-atelier/recettes/scanner/":"47aa3cec382c","/mon-atelier/recettes/scanner/index.txt":"e8d5a835ce69","/mon-atelier/recherche/__next._tree.txt":"b4bd330f3a36","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"9508b0b74443","/mon-atelier/recherche/":"d9954913d42a","/mon-atelier/recherche/index.txt":"60dc028f4858","/mon-atelier/reglages/__next._tree.txt":"33d499708d77","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"c825a8c0e716","/mon-atelier/reglages/":"1660ce36d37e","/mon-atelier/reglages/index.txt":"47255c9f7e5c","/mon-atelier/restes/__next._tree.txt":"f9933249623d","/mon-atelier/restes/__next.restes.__PAGE__.txt":"e1530c1e953c","/mon-atelier/restes/":"1c2a190a400a","/mon-atelier/restes/index.txt":"7f8f6fb532da","/mon-atelier/vente/__next._tree.txt":"58cf0598d55b","/mon-atelier/vente/__next.vente.__PAGE__.txt":"537a0ebdb2ef","/mon-atelier/vente/":"6790135d9f75","/mon-atelier/vente/index.txt":"9ed62e128322","/mon-atelier/vente/prix/__next._tree.txt":"10fc767f3a7f","/mon-atelier/vente/prix/__next.vente.prix.__PAGE__.txt":"13807b343925","/mon-atelier/vente/prix/":"fe2047df0ee6","/mon-atelier/vente/prix/index.txt":"8b268e32b8fb"};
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
