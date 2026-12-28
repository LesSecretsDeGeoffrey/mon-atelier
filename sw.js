/* Service worker de Mon Atelier. Fichier généré par scripts/apres-build.mjs : ne pas modifier à la main. */
const BASE = "/mon-atelier";
const VERSION = "4b6d701d81bd";
const VERSION_MOTEUR = "c403fe8b8630";
const COMPILATION = "S0pZjr6aa5HY4C9zSq15Q";
const COMPILEE_LE = "2026-12-28T20:36:46.414Z";
const OBLIGATOIRES = {"/mon-atelier/404.html":"a65863ad6c53","/mon-atelier/404/":"a65863ad6c53","/mon-atelier/__next.__PAGE__.txt":"7eab35f28bf3","/mon-atelier/__next._tree.txt":"af5291523609","/mon-atelier/_next/static/S0pZjr6aa5HY4C9zSq15Q/_buildManifest.js":"9476e0afd3f9","/mon-atelier/_next/static/S0pZjr6aa5HY4C9zSq15Q/_clientMiddlewareManifest.js":"5483e3295dc3","/mon-atelier/_next/static/S0pZjr6aa5HY4C9zSq15Q/_ssgManifest.js":"bac3f19d0cb9","/mon-atelier/_next/static/chunks/001jif5t2ys0j.js":"ce60f7ecc06e","/mon-atelier/_next/static/chunks/01bwzey7q3dtz.js":"6b67b52cb0a0","/mon-atelier/_next/static/chunks/01h9388wxn1p9.js":"16d19f8074e6","/mon-atelier/_next/static/chunks/01s5dd5z873qq.js":"289df09da7d7","/mon-atelier/_next/static/chunks/01xihqzjpiudd.js":"f6f49b82ccc4","/mon-atelier/_next/static/chunks/02ri4vocfppj-.js":"118ea7271310","/mon-atelier/_next/static/chunks/035nr0o4ozt_1.js":"f944a9eaa5bb","/mon-atelier/_next/static/chunks/04sophuctp4hf.js":"e32aed1d9fd6","/mon-atelier/_next/static/chunks/0705qi5tq41bp.js":"8fcf60a2f68a","/mon-atelier/_next/static/chunks/076onhmakmptq.js":"d7d8c79571a6","/mon-atelier/_next/static/chunks/07t66mr8uv99h.js":"74d65b775f79","/mon-atelier/_next/static/chunks/08e7c045glwd4.js":"008d5347d9f0","/mon-atelier/_next/static/chunks/08w4-20msnka-.js":"8060dcc55d75","/mon-atelier/_next/static/chunks/092ql0503u8bm.js":"e681525b1567","/mon-atelier/_next/static/chunks/099bfwrf_ov4a.js":"13496d0dda4d","/mon-atelier/_next/static/chunks/0a3u160yslfos.js":"9e86ab171c22","/mon-atelier/_next/static/chunks/0cz1d0mv5g_q7.js":"0973c1d64c88","/mon-atelier/_next/static/chunks/0g-ozfog64462.js":"2f5cabaf3df7","/mon-atelier/_next/static/chunks/0g3vb7f6faav6.js":"2b863fa17d93","/mon-atelier/_next/static/chunks/0gb1u_t58ginh.js":"2a8e5cb52cb1","/mon-atelier/_next/static/chunks/0itzzeohurnvg.js":"f72355a2d6ad","/mon-atelier/_next/static/chunks/0j18sgszl853h.js":"270f7ffb2d0f","/mon-atelier/_next/static/chunks/0ke8vn6c1ug0o.js":"f963eed40ad8","/mon-atelier/_next/static/chunks/0lolpnlxv5b56.js":"88c763783c88","/mon-atelier/_next/static/chunks/0lsnyi34ohu7s.js":"2fc0c57190f1","/mon-atelier/_next/static/chunks/0ngyyr0-uvh5p.js":"8f892987bd3e","/mon-atelier/_next/static/chunks/0nitbpgpx4n08.js":"1c20b7fc0294","/mon-atelier/_next/static/chunks/0ol5rmzb0bwan.js":"7ba1f55b94b6","/mon-atelier/_next/static/chunks/0ptlol1h0ekmt.js":"e9e0f235892c","/mon-atelier/_next/static/chunks/0qqi9chmrs8dr.js":"db15597fab54","/mon-atelier/_next/static/chunks/0uida9hxd1tr4.js":"e8372baffef7","/mon-atelier/_next/static/chunks/0v807e2st64so.js":"9e067a81e442","/mon-atelier/_next/static/chunks/0wef4ssda4igw.js":"d6ab83c0c169","/mon-atelier/_next/static/chunks/0y-7rj4gxlv_w.js":"1b1858ea8a72","/mon-atelier/_next/static/chunks/0y__b3i9ttg88.js":"4413cca1b8fe","/mon-atelier/_next/static/chunks/0y_waj9m1w40g.js":"213445dcc0ba","/mon-atelier/_next/static/chunks/0yflh6xx4z-6b.js":"7353b39360d1","/mon-atelier/_next/static/chunks/0yz2z66c8cqk5.js":"49af2132036e","/mon-atelier/_next/static/chunks/0zm2hu-br_i6t.js":"8ae9cdb9dbfb","/mon-atelier/_next/static/chunks/0zwlj6xflglws.js":"672308e86451","/mon-atelier/_next/static/chunks/1-3cgt8h69kal.js":"ecb4fee951a6","/mon-atelier/_next/static/chunks/1-qxny0pzlabv.js":"4a6b1de8513d","/mon-atelier/_next/static/chunks/10azp3nbphzg6.js":"e7a914ed9474","/mon-atelier/_next/static/chunks/11if27sx38-mu.js":"1d61bab8188e","/mon-atelier/_next/static/chunks/11s2rs6kws46l.js":"fa64d5151d10","/mon-atelier/_next/static/chunks/13dx12fey1u0a.js":"8d634bcc9601","/mon-atelier/_next/static/chunks/13ib4v1hw6alj.js":"772703c68276","/mon-atelier/_next/static/chunks/140w1ppahbjce.js":"05c0eb60672e","/mon-atelier/_next/static/chunks/161a36bm39jak.css":"0548db224bdd","/mon-atelier/_next/static/chunks/1738fodcdq0cq.js":"9d6309c9fe3b","/mon-atelier/_next/static/chunks/17alxyn0jd98t.js":"3353368a36c0","/mon-atelier/_next/static/chunks/1_2zk_3ifv07v.js":"c149dc98835e","/mon-atelier/_next/static/chunks/1_aa4m3m0lgjs.js":"bb036a170dea","/mon-atelier/_next/static/chunks/1ef0gyj9qnm1e.js":"b6d2eae72e1d","/mon-atelier/_next/static/chunks/1erozga6q-odm.js":"e2bf9310cd68","/mon-atelier/_next/static/chunks/1g_r8d00uq63q.js":"b3fdfdee0efd","/mon-atelier/_next/static/chunks/1hxs396yzh_q0.js":"26da9ecd7248","/mon-atelier/_next/static/chunks/1iy3vjhwc398c.js":"72448fe6a295","/mon-atelier/_next/static/chunks/1j_er0fi3e_qb.js":"ebb9dc3686b5","/mon-atelier/_next/static/chunks/1km7-ajf54p1f.js":"752873aa34a7","/mon-atelier/_next/static/chunks/1lfi-zsxwqpok.js":"2bcad1f2b111","/mon-atelier/_next/static/chunks/1lnxd5o46-5n0.js":"d59725077b36","/mon-atelier/_next/static/chunks/1nxli_c1-jumh.js":"6539468a3a8b","/mon-atelier/_next/static/chunks/1obuke0tshsrl.js":"275e6f6a0e53","/mon-atelier/_next/static/chunks/1qz3s0h7eqj1z.js":"5f7753b9ddd0","/mon-atelier/_next/static/chunks/1sedknrdcu7e5.js":"8e2710a9271d","/mon-atelier/_next/static/chunks/1t19kd5ewdudi.js":"69279c934f3a","/mon-atelier/_next/static/chunks/1t5yzzl2vmqwv.js":"60466a14553d","/mon-atelier/_next/static/chunks/1tv3i0pny6nfi.js":"d9235fe31fc8","/mon-atelier/_next/static/chunks/1u79o1o1ekaq4.js":"73dabebdf2e3","/mon-atelier/_next/static/chunks/1ujht89v5gjuz.js":"866ed785f3f4","/mon-atelier/_next/static/chunks/1xtpjii1h5tq3.js":"3deb6cd47c5a","/mon-atelier/_next/static/chunks/1yek99_urz780.js":"edf7c3334690","/mon-atelier/_next/static/chunks/20g5j-t8fny2r.js":"41f3868fc871","/mon-atelier/_next/static/chunks/21_w1y2ik7auv.js":"31017faa1b20","/mon-atelier/_next/static/chunks/21d2-9n5g58p7.js":"a1663ae4d286","/mon-atelier/_next/static/chunks/220s01x9y3yw4.js":"8efbc16d66f6","/mon-atelier/_next/static/chunks/23ayxsl8jpy08.js":"c7a443d88268","/mon-atelier/_next/static/chunks/2_-6ufyog0-st.js":"ab7f567ef31b","/mon-atelier/_next/static/chunks/2alqcxrbpnrsr.js":"3550c5ffb368","/mon-atelier/_next/static/chunks/2basi5lyxoqg7.js":"af6fd35cc727","/mon-atelier/_next/static/chunks/2eaa9zvo5y3gi.js":"b07a2f37e29c","/mon-atelier/_next/static/chunks/2ek1jbzd39mi_.js":"d331132b6a90","/mon-atelier/_next/static/chunks/2ek9tzni74n3w.js":"4d4138b26984","/mon-atelier/_next/static/chunks/2f-t2ilsqwfrg.js":"a7dbce744dc6","/mon-atelier/_next/static/chunks/2f66tylpj_36s.js":"af3409deb2ca","/mon-atelier/_next/static/chunks/2g6dk5mg3u-qx.js":"6602184c862e","/mon-atelier/_next/static/chunks/2gszg8z06nk1q.js":"83ade12b1185","/mon-atelier/_next/static/chunks/2nztq9zgeu2ml.js":"19800a78eff1","/mon-atelier/_next/static/chunks/2q__gk23fkw_6.js":"06f4ce5c66d9","/mon-atelier/_next/static/chunks/2rltujixdtnxm.js":"8cb44163f897","/mon-atelier/_next/static/chunks/2sl2w_jllod50.js":"0c7f712ca48a","/mon-atelier/_next/static/chunks/2tsahdrilxhpd.js":"ec57e2e8e4d0","/mon-atelier/_next/static/chunks/2vsb8fpr9etoi.js":"f087f0164dbf","/mon-atelier/_next/static/chunks/2xmt36fl49ns2.js":"2b1a91f9114e","/mon-atelier/_next/static/chunks/2xy8rwg0v2ptf.js":"c1d59a5f8f40","/mon-atelier/_next/static/chunks/3262exaahl1n_.css":"f51a6b133d6e","/mon-atelier/_next/static/chunks/33kw-778j35wb.js":"314c96c6d436","/mon-atelier/_next/static/chunks/340ya1sxl5jhh.js":"5a82ed440964","/mon-atelier/_next/static/chunks/35pf8e0z4na63.js":"a316489e9100","/mon-atelier/_next/static/chunks/366t5771y8uzi.js":"6b1d67b7afd9","/mon-atelier/_next/static/chunks/37fn0s9rv82wh.js":"b6cc2a5d234f","/mon-atelier/_next/static/chunks/37icaax7swu06.js":"a4f28847ed51","/mon-atelier/_next/static/chunks/37m_qy_449-es.js":"357eaa38e84a","/mon-atelier/_next/static/chunks/37pncwaa4zb18.js":"9e9fbd9e48cc","/mon-atelier/_next/static/chunks/38cq0u37lbqqy.js":"cb7aa465db33","/mon-atelier/_next/static/chunks/397oevk0645eq.js":"690a147544bd","/mon-atelier/_next/static/chunks/3atxjpkiy74i0.js":"71b2a1fe5999","/mon-atelier/_next/static/chunks/3b3agu62gwh77.js":"4e3bbea8cac8","/mon-atelier/_next/static/chunks/3bx6vne4ob0ui.js":"7667629ffb41","/mon-atelier/_next/static/chunks/3caaxlw62g0fq.js":"fda33a868796","/mon-atelier/_next/static/chunks/3ecda7xh69v86.js":"0a4b7a47b82e","/mon-atelier/_next/static/chunks/3egiohzxrx_mk.css":"3fca4c84681b","/mon-atelier/_next/static/chunks/3eoa7hcojuo64.js":"9be385581172","/mon-atelier/_next/static/chunks/3im42vaurxuq5.js":"3ed000573a46","/mon-atelier/_next/static/chunks/3kf7887o5-214.js":"c2ad09709fcb","/mon-atelier/_next/static/chunks/3kxr8zq9p3dny.js":"06c0a02e0b75","/mon-atelier/_next/static/chunks/3m388782sk8_r.js":"cd0b206d899e","/mon-atelier/_next/static/chunks/3m8m7o9-57mcp.js":"46d882228c9c","/mon-atelier/_next/static/chunks/3mcgk9j-2gja5.js":"9f3a3069de2a","/mon-atelier/_next/static/chunks/3nejcjga_1mxm.js":"7736b12ea2bf","/mon-atelier/_next/static/chunks/3nqqzn55flmo8.js":"0c3705651d4f","/mon-atelier/_next/static/chunks/3oiol-k3iwho3.js":"0b57582418f7","/mon-atelier/_next/static/chunks/3pbhf4_4_341z.js":"67eb6e833b0e","/mon-atelier/_next/static/chunks/3qgv2xqenl2t7.js":"16006b8a45af","/mon-atelier/_next/static/chunks/3rbj0xo5a48bb.js":"5af11205949f","/mon-atelier/_next/static/chunks/3v8n7679cnh3j.js":"d4afb940ba60","/mon-atelier/_next/static/chunks/3v9am3qfmkuir.js":"a823ba13e825","/mon-atelier/_next/static/chunks/3v9emzskn-iqo.js":"fc6c68a8293f","/mon-atelier/_next/static/chunks/3v_bi16wdxe-o.js":"e4d134123f48","/mon-atelier/_next/static/chunks/3vlaqjd5pf9-r.js":"5c9d2701cc05","/mon-atelier/_next/static/chunks/3vr0zwp9ktgq-.js":"07585c7286a3","/mon-atelier/_next/static/chunks/3xhpskp9c0hjj.js":"63c2a44b8417","/mon-atelier/_next/static/chunks/3y1scoxegxp5g.js":"52ac926267a6","/mon-atelier/_next/static/chunks/401v4sbo-knn1.js":"d1aca472a4b2","/mon-atelier/_next/static/chunks/40tub08ku52er.js":"0897365e980b","/mon-atelier/_next/static/chunks/414ke1hpom7jv.js":"ac5178f4e0c4","/mon-atelier/_next/static/chunks/turbopack-3twjv8o92iyo7.js":"f594aeeee523","/mon-atelier/_next/static/media/2a3e44265d7f5de2-s.1x91zzl1cuowk.woff2":"f96cfd1feaff","/mon-atelier/_next/static/media/4f1208595d1bf7cb-s.p.12300bye02fof.woff2":"700201994fad","/mon-atelier/_next/static/media/af7bfb24486e7423-s.1b5h0gcs36ie3.woff2":"0b5f4c837707","/mon-atelier/_next/static/media/b0bfe03d521e24f4-s.1_4-gb67e4cdj.woff2":"0d0609aee778","/mon-atelier/_next/static/media/b190af36c9e7f718-s.p.1t1ox7t-8xjh-.woff2":"aa530716b0d3","/mon-atelier/_next/static/media/favicon.117ezoe8m31dk.ico":"c28fdd2a4f31","/mon-atelier/_not-found/__next._not-found.__PAGE__.txt":"bcf97f58ab70","/mon-atelier/_not-found/__next._tree.txt":"786b2a14fbff","/mon-atelier/_not-found/":"a65863ad6c53","/mon-atelier/_not-found/index.txt":"c1e01f4b4e50","/mon-atelier/commandes/__next._tree.txt":"218e78ba0e70","/mon-atelier/commandes/__next.commandes.__PAGE__.txt":"d0b6d1b98040","/mon-atelier/commandes/bon/__next._tree.txt":"70c9cd59a687","/mon-atelier/commandes/bon/__next.commandes.bon.__PAGE__.txt":"a120f6279584","/mon-atelier/commandes/bon/":"e3a2b1d2c99f","/mon-atelier/commandes/bon/index.txt":"af029e182e69","/mon-atelier/commandes/":"9c91209aa9a9","/mon-atelier/commandes/index.txt":"93d95eb7b905","/mon-atelier/dessert/__next._tree.txt":"a7054b14458b","/mon-atelier/dessert/__next.dessert.__PAGE__.txt":"ffaaf4dae726","/mon-atelier/dessert/bilan/__next._tree.txt":"48b9b58c8c3e","/mon-atelier/dessert/bilan/__next.dessert.bilan.__PAGE__.txt":"4f764b9d7b81","/mon-atelier/dessert/bilan/":"fb37589b3d36","/mon-atelier/dessert/bilan/index.txt":"577879df4d50","/mon-atelier/dessert/comprendre/__next._tree.txt":"2948325fc5a4","/mon-atelier/dessert/comprendre/__next.dessert.comprendre.__PAGE__.txt":"287c8bad7e4c","/mon-atelier/dessert/comprendre/":"9577b6786ba1","/mon-atelier/dessert/comprendre/index.txt":"7860fdf035e6","/mon-atelier/dessert/courses/__next._tree.txt":"cd25c22571c9","/mon-atelier/dessert/courses/__next.dessert.courses.__PAGE__.txt":"a707c7c4e88c","/mon-atelier/dessert/courses/":"88eb2099ffa6","/mon-atelier/dessert/courses/index.txt":"7ff50608faac","/mon-atelier/dessert/cout/__next._tree.txt":"df30929e06f5","/mon-atelier/dessert/cout/__next.dessert.cout.__PAGE__.txt":"c351b76b9933","/mon-atelier/dessert/cout/":"06386b16b535","/mon-atelier/dessert/cout/index.txt":"65a6b8cc1697","/mon-atelier/dessert/cuisine/__next._tree.txt":"83fc7c0ecfcd","/mon-atelier/dessert/cuisine/__next.dessert.cuisine.__PAGE__.txt":"0f22d281d2d2","/mon-atelier/dessert/cuisine/":"1d631c6b3db3","/mon-atelier/dessert/cuisine/index.txt":"f6190ab1fb48","/mon-atelier/dessert/":"f9f0aa4e529d","/mon-atelier/dessert/index.txt":"5781144588aa","/mon-atelier/dessert/planning/__next._tree.txt":"9f734b0874fe","/mon-atelier/dessert/planning/__next.dessert.planning.__PAGE__.txt":"680b276d3aff","/mon-atelier/dessert/planning/":"8627fcb78bbe","/mon-atelier/dessert/planning/index.txt":"58e01d5c26f4","/mon-atelier/dessert/quantites/__next._tree.txt":"a36beda9f2b7","/mon-atelier/dessert/quantites/__next.dessert.quantites.__PAGE__.txt":"087efe00ba8e","/mon-atelier/dessert/quantites/":"4800262ba5cd","/mon-atelier/dessert/quantites/index.txt":"3a5e2161a7c9","/mon-atelier/formateur/__next._tree.txt":"9dfea10da6f6","/mon-atelier/formateur/__next.formateur.__PAGE__.txt":"cba314b153d7","/mon-atelier/formateur/":"4512e7fe576f","/mon-atelier/formateur/index.txt":"6e71de903f8f","/mon-atelier/four/__next._tree.txt":"5b388f2bea6c","/mon-atelier/four/__next.four.__PAGE__.txt":"6573bb9e72e2","/mon-atelier/four/":"d1bd199e01ac","/mon-atelier/four/index.txt":"ff8cb18be9ed","/mon-atelier/galerie/__next._tree.txt":"cc927677f563","/mon-atelier/galerie/__next.galerie.__PAGE__.txt":"e993fcf10944","/mon-atelier/galerie/":"952868306b57","/mon-atelier/galerie/index.txt":"7019c29dbaf9","/mon-atelier/galerie/montage/__next._tree.txt":"7a6f2548574e","/mon-atelier/galerie/montage/__next.galerie.montage.__PAGE__.txt":"9f794f332457","/mon-atelier/galerie/montage/":"0af14b9bcbf5","/mon-atelier/galerie/montage/index.txt":"7ae3439619be","/mon-atelier/":"f5e39b42a5dc","/mon-atelier/index.txt":"5949cc7b0feb","/mon-atelier/livre/__next._tree.txt":"a8946fc43373","/mon-atelier/livre/__next.livre.__PAGE__.txt":"6761a188970d","/mon-atelier/livre/ajouter/__next._tree.txt":"56e30bd434f6","/mon-atelier/livre/ajouter/__next.livre.ajouter.__PAGE__.txt":"55664a307263","/mon-atelier/livre/ajouter/":"a6cd1d1ffc2b","/mon-atelier/livre/ajouter/index.txt":"f5abc310375d","/mon-atelier/livre/fiche/__next._tree.txt":"ec5346b07148","/mon-atelier/livre/fiche/__next.livre.fiche.__PAGE__.txt":"e66abb9c042c","/mon-atelier/livre/fiche/":"e6374a276a6e","/mon-atelier/livre/fiche/index.txt":"b6d040b73282","/mon-atelier/livre/":"11de7e60462d","/mon-atelier/livre/index.txt":"038b76365d7b","/mon-atelier/livre/lire/__next._tree.txt":"10bb003ed1f8","/mon-atelier/livre/lire/__next.livre.lire.__PAGE__.txt":"9cf4563257a6","/mon-atelier/livre/lire/":"7f135fbcdbdc","/mon-atelier/livre/lire/index.txt":"9c681a727ffb","/mon-atelier/materiel/__next._tree.txt":"5d6b74f5c446","/mon-atelier/materiel/__next.materiel.__PAGE__.txt":"654e1327f43a","/mon-atelier/materiel/":"2adf6236fa11","/mon-atelier/materiel/index.txt":"e04f4f717523","/mon-atelier/moi/__next._tree.txt":"a1b82aae1c4d","/mon-atelier/moi/__next.moi.__PAGE__.txt":"600ff1286ca2","/mon-atelier/moi/":"28443db98a27","/mon-atelier/moi/index.txt":"0a14b9b238da","/mon-atelier/outils/__next._tree.txt":"91a04ea17337","/mon-atelier/outils/__next.outils.__PAGE__.txt":"dcb79ce3ea0b","/mon-atelier/outils/chocolats/__next._tree.txt":"21172d949d3b","/mon-atelier/outils/chocolats/__next.outils.chocolats.__PAGE__.txt":"f5a437a555e0","/mon-atelier/outils/chocolats/":"26f7efe47a91","/mon-atelier/outils/chocolats/index.txt":"d5597e1bf788","/mon-atelier/outils/compositions/__next._tree.txt":"52d74d199536","/mon-atelier/outils/compositions/__next.outils.compositions.__PAGE__.txt":"ca42efcc43f3","/mon-atelier/outils/compositions/":"bf60270ffce0","/mon-atelier/outils/compositions/index.txt":"f57ac31fdd1a","/mon-atelier/outils/conservation/__next._tree.txt":"ac0cb09c9e67","/mon-atelier/outils/conservation/__next.outils.conservation.__PAGE__.txt":"c4c4d0cab9f6","/mon-atelier/outils/conservation/":"d5d1f4b4b3eb","/mon-atelier/outils/conservation/index.txt":"20c7e348235f","/mon-atelier/outils/coupe/__next._tree.txt":"c63f30bcec08","/mon-atelier/outils/coupe/__next.outils.coupe.__PAGE__.txt":"1457c3a23e18","/mon-atelier/outils/coupe/":"4954ef077657","/mon-atelier/outils/coupe/index.txt":"231f920ea00c","/mon-atelier/outils/echelle/__next._tree.txt":"449795d27eca","/mon-atelier/outils/echelle/__next.outils.echelle.__PAGE__.txt":"45fc0ea3ebca","/mon-atelier/outils/echelle/":"3f15820fb6e3","/mon-atelier/outils/echelle/index.txt":"9eeb099ebeda","/mon-atelier/outils/farines/__next._tree.txt":"bac93573d4a3","/mon-atelier/outils/farines/__next.outils.farines.__PAGE__.txt":"343f91ca5ede","/mon-atelier/outils/farines/":"d66aec3cb040","/mon-atelier/outils/farines/index.txt":"193ba146bfd0","/mon-atelier/outils/fournisseurs/__next._tree.txt":"e0214085a87e","/mon-atelier/outils/fournisseurs/__next.outils.fournisseurs.__PAGE__.txt":"e34ce21ef187","/mon-atelier/outils/fournisseurs/":"ebe06ed31267","/mon-atelier/outils/fournisseurs/index.txt":"34852c88315a","/mon-atelier/outils/ganache-montee/__next._tree.txt":"bfc48406ae2c","/mon-atelier/outils/ganache-montee/__next.outils.ganache-montee.__PAGE__.txt":"2359da28f8a6","/mon-atelier/outils/ganache-montee/":"7116d9581332","/mon-atelier/outils/ganache-montee/index.txt":"646f800ac5e7","/mon-atelier/outils/ganache/__next._tree.txt":"679223bfa2cc","/mon-atelier/outils/ganache/__next.outils.ganache.__PAGE__.txt":"b07c71283e82","/mon-atelier/outils/ganache/":"ab97e9904887","/mon-atelier/outils/ganache/index.txt":"0852783f71a6","/mon-atelier/outils/gelatine/__next._tree.txt":"371ed7d36d93","/mon-atelier/outils/gelatine/__next.outils.gelatine.__PAGE__.txt":"495cb1d9bf24","/mon-atelier/outils/gelatine/":"a04b7903db43","/mon-atelier/outils/gelatine/index.txt":"e81e640ab433","/mon-atelier/outils/gelifiants/__next._tree.txt":"9569f9a2496a","/mon-atelier/outils/gelifiants/__next.outils.gelifiants.__PAGE__.txt":"cbe33fba148c","/mon-atelier/outils/gelifiants/":"27618b9074f6","/mon-atelier/outils/gelifiants/index.txt":"4d769aebe8bc","/mon-atelier/outils/glossaire/__next._tree.txt":"0a027f494cf0","/mon-atelier/outils/glossaire/__next.outils.glossaire.__PAGE__.txt":"3c97a7cfc30a","/mon-atelier/outils/glossaire/":"15d052b28da0","/mon-atelier/outils/glossaire/index.txt":"539f06eacd3a","/mon-atelier/outils/":"cad5f2ade95a","/mon-atelier/outils/index.txt":"8cc377b5c0af","/mon-atelier/outils/materiel-conseille/__next._tree.txt":"60a88960ac4f","/mon-atelier/outils/materiel-conseille/__next.outils.materiel-conseille.__PAGE__.txt":"58a91492687f","/mon-atelier/outils/materiel-conseille/":"932c08c14b9d","/mon-atelier/outils/materiel-conseille/index.txt":"5842d0f9be0b","/mon-atelier/outils/moule/__next._tree.txt":"6329e2af8af5","/mon-atelier/outils/moule/__next.outils.moule.__PAGE__.txt":"06f0d76b0b29","/mon-atelier/outils/moule/":"4844a0b26d50","/mon-atelier/outils/moule/index.txt":"9fd68e11ea1d","/mon-atelier/outils/saveurs/__next._tree.txt":"cb2c85318f08","/mon-atelier/outils/saveurs/__next.outils.saveurs.__PAGE__.txt":"e77ae4641cf0","/mon-atelier/outils/saveurs/":"88a816bb4191","/mon-atelier/outils/saveurs/index.txt":"69095c5e804e","/mon-atelier/outils/substitutions/__next._tree.txt":"0a508f3e2aad","/mon-atelier/outils/substitutions/__next.outils.substitutions.__PAGE__.txt":"867d43ca47fc","/mon-atelier/outils/substitutions/":"dc4e8cdc9513","/mon-atelier/outils/substitutions/index.txt":"1261cf24cc51","/mon-atelier/outils/sucres/__next._tree.txt":"2d652c36e449","/mon-atelier/outils/sucres/__next.outils.sucres.__PAGE__.txt":"f81699204021","/mon-atelier/outils/sucres/":"e791f0a90cbf","/mon-atelier/outils/sucres/index.txt":"036baba1dbcf","/mon-atelier/outils/sur-mesure/__next._tree.txt":"01860c53af73","/mon-atelier/outils/sur-mesure/__next.outils.sur-mesure.__PAGE__.txt":"21693becd6c3","/mon-atelier/outils/sur-mesure/":"83fe6a0ff0d2","/mon-atelier/outils/sur-mesure/index.txt":"a081a68dcb98","/mon-atelier/outils/temperatures/__next._tree.txt":"edb4662e3d4b","/mon-atelier/outils/temperatures/__next.outils.temperatures.__PAGE__.txt":"1c35863b00e2","/mon-atelier/outils/temperatures/":"2aadb135d742","/mon-atelier/outils/temperatures/index.txt":"838a6de9f442","/mon-atelier/placard/__next._tree.txt":"3e81b9164a38","/mon-atelier/placard/__next.placard.__PAGE__.txt":"37859d295777","/mon-atelier/placard/":"80ed0a8b696f","/mon-atelier/placard/index.txt":"3e5feb8cea4b","/mon-atelier/planning/__next._tree.txt":"aea17cad2a9d","/mon-atelier/planning/__next.planning.__PAGE__.txt":"7986fe2c9c57","/mon-atelier/planning/":"c027fc7dd758","/mon-atelier/planning/index.txt":"e380ce233159","/mon-atelier/prix/__next._tree.txt":"0c235b397d96","/mon-atelier/prix/__next.prix.__PAGE__.txt":"35861b7d095e","/mon-atelier/prix/":"bfb7fd605050","/mon-atelier/prix/index.txt":"1bd5df8e9e79","/mon-atelier/progression/__next._tree.txt":"3755d1956c82","/mon-atelier/progression/__next.progression.__PAGE__.txt":"ae381cba8357","/mon-atelier/progression/bilan/__next._tree.txt":"b0bcd9f5a3bf","/mon-atelier/progression/bilan/__next.progression.bilan.__PAGE__.txt":"ee4f3df98dd2","/mon-atelier/progression/bilan/":"019edd8af074","/mon-atelier/progression/bilan/index.txt":"425f60a013f5","/mon-atelier/progression/bilan/story/__next._tree.txt":"5a2d12cf7bae","/mon-atelier/progression/bilan/story/__next.progression.bilan.story.__PAGE__.txt":"27578aa6274d","/mon-atelier/progression/bilan/story/":"533899234b71","/mon-atelier/progression/bilan/story/index.txt":"225861137aa9","/mon-atelier/progression/comparer/__next._tree.txt":"509492047a67","/mon-atelier/progression/comparer/__next.progression.comparer.__PAGE__.txt":"0b23da8b8ecb","/mon-atelier/progression/comparer/":"b739b35112b1","/mon-atelier/progression/comparer/index.txt":"3accbce6a562","/mon-atelier/progression/":"df1d8733d406","/mon-atelier/progression/index.txt":"1afdc167db6d","/mon-atelier/progression/passeport/__next._tree.txt":"758e0de13fc1","/mon-atelier/progression/passeport/__next.progression.passeport.__PAGE__.txt":"c77341680144","/mon-atelier/progression/passeport/":"dd128d526c79","/mon-atelier/progression/passeport/index.txt":"f510ceb90eaa","/mon-atelier/r/buche-framboise-sesame-noir/__next._tree.txt":"2b1c924899ad","/mon-atelier/r/buche-framboise-sesame-noir/__next.r.$d$slug.__PAGE__.txt":"37f9a771576c","/mon-atelier/r/buche-framboise-sesame-noir/":"75f0cc96f2f2","/mon-atelier/r/buche-framboise-sesame-noir/index.txt":"24374c081ee7","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next._tree.txt":"a9f0168b834e","/mon-atelier/r/buche-tropiques-passion-mangue-coco/__next.r.$d$slug.__PAGE__.txt":"cc6d663cd7f6","/mon-atelier/r/buche-tropiques-passion-mangue-coco/":"dd5eca79f419","/mon-atelier/r/buche-tropiques-passion-mangue-coco/index.txt":"80e11ebe063b","/mon-atelier/r/buche-vanille-dulcey-pecan/__next._tree.txt":"d084bbd27f40","/mon-atelier/r/buche-vanille-dulcey-pecan/__next.r.$d$slug.__PAGE__.txt":"30791ebf36db","/mon-atelier/r/buche-vanille-dulcey-pecan/":"a562e91b567c","/mon-atelier/r/buche-vanille-dulcey-pecan/index.txt":"3d54c5f03add","/mon-atelier/r/charlotte-framboise-pistache/__next._tree.txt":"07676d10120c","/mon-atelier/r/charlotte-framboise-pistache/__next.r.$d$slug.__PAGE__.txt":"0dd03dec18ae","/mon-atelier/r/charlotte-framboise-pistache/":"e3ab9204df07","/mon-atelier/r/charlotte-framboise-pistache/index.txt":"4e371c081719","/mon-atelier/r/ganache-chocolat-noir-65/__next._tree.txt":"1a0dbaf47772","/mon-atelier/r/ganache-chocolat-noir-65/__next.r.$d$slug.__PAGE__.txt":"233cc3f63fa5","/mon-atelier/r/ganache-chocolat-noir-65/":"87c523d8ca30","/mon-atelier/r/ganache-chocolat-noir-65/index.txt":"a89a2125f755","/mon-atelier/r/macarons-meringue-italienne/__next._tree.txt":"f8b567ec633e","/mon-atelier/r/macarons-meringue-italienne/__next.r.$d$slug.__PAGE__.txt":"2a194bdd51df","/mon-atelier/r/macarons-meringue-italienne/":"9408ac0d52b1","/mon-atelier/r/macarons-meringue-italienne/index.txt":"fdae425d6961","/mon-atelier/r/madeleines/__next._tree.txt":"4cde6db2bb45","/mon-atelier/r/madeleines/__next.r.$d$slug.__PAGE__.txt":"d8879e5cac37","/mon-atelier/r/madeleines/":"f59c2eca0604","/mon-atelier/r/madeleines/index.txt":"1e36cb5869fd","/mon-atelier/r/paris-brest/__next._tree.txt":"edd454cbd0d2","/mon-atelier/r/paris-brest/__next.r.$d$slug.__PAGE__.txt":"090de55f134f","/mon-atelier/r/paris-brest/":"7c885ba0e926","/mon-atelier/r/paris-brest/index.txt":"5439629b5b5e","/mon-atelier/r/pate-sucree-amande/__next._tree.txt":"3d412dd8f846","/mon-atelier/r/pate-sucree-amande/__next.r.$d$slug.__PAGE__.txt":"eb295b122186","/mon-atelier/r/pate-sucree-amande/":"74dfe30f6bc6","/mon-atelier/r/pate-sucree-amande/index.txt":"714fdf706a1c","/mon-atelier/r/pate-sucree/__next._tree.txt":"8abb00252815","/mon-atelier/r/pate-sucree/__next.r.$d$slug.__PAGE__.txt":"bfbc5f88893e","/mon-atelier/r/pate-sucree/":"126dbab0ee3e","/mon-atelier/r/pate-sucree/index.txt":"94b275dfeb63","/mon-atelier/r/tartelette-3-citrons/__next._tree.txt":"bae58bf8121f","/mon-atelier/r/tartelette-3-citrons/__next.r.$d$slug.__PAGE__.txt":"ae602e50f2d3","/mon-atelier/r/tartelette-3-citrons/":"e33a483a61c2","/mon-atelier/r/tartelette-3-citrons/index.txt":"4bdfcab37222","/mon-atelier/rates/__next._tree.txt":"382e71f1eeec","/mon-atelier/rates/__next.rates.__PAGE__.txt":"b79af6899d1e","/mon-atelier/rates/":"8588e9c2d93b","/mon-atelier/rates/index.txt":"29c1e033285a","/mon-atelier/realisations/__next._tree.txt":"d0d4c478444a","/mon-atelier/realisations/__next.realisations.__PAGE__.txt":"eb31525c56b7","/mon-atelier/realisations/essai/__next._tree.txt":"bf4827b66e58","/mon-atelier/realisations/essai/__next.realisations.essai.__PAGE__.txt":"514f43d3facd","/mon-atelier/realisations/essai/":"01b7db94bf5d","/mon-atelier/realisations/essai/index.txt":"41f032cea8f6","/mon-atelier/realisations/":"e9da05810b22","/mon-atelier/realisations/index.txt":"5b3d9e224164","/mon-atelier/realisations/nouvelle/__next._tree.txt":"28ef74c9e9fe","/mon-atelier/realisations/nouvelle/__next.realisations.nouvelle.__PAGE__.txt":"ee4438445a64","/mon-atelier/realisations/nouvelle/":"f907e892a670","/mon-atelier/realisations/nouvelle/index.txt":"502a1fe53591","/mon-atelier/recettes/__next._tree.txt":"6521694c894f","/mon-atelier/recettes/__next.recettes.__PAGE__.txt":"bfde222cd7bb","/mon-atelier/recettes/cout/__next._tree.txt":"431d1738e64e","/mon-atelier/recettes/cout/__next.recettes.cout.__PAGE__.txt":"0d3f00c41137","/mon-atelier/recettes/cout/":"91906394e232","/mon-atelier/recettes/cout/index.txt":"7f487cb53fba","/mon-atelier/recettes/fiche/__next._tree.txt":"f63b29238845","/mon-atelier/recettes/fiche/__next.recettes.fiche.__PAGE__.txt":"2d9270db8c89","/mon-atelier/recettes/fiche/":"4c8dd6791dcc","/mon-atelier/recettes/fiche/index.txt":"dc38a2cbb35d","/mon-atelier/recettes/":"cc5785bc43af","/mon-atelier/recettes/index.txt":"c06855299b6e","/mon-atelier/recettes/modifier/__next._tree.txt":"edff89989f6c","/mon-atelier/recettes/modifier/__next.recettes.modifier.__PAGE__.txt":"40f9588081e7","/mon-atelier/recettes/modifier/":"3843a0b1590d","/mon-atelier/recettes/modifier/index.txt":"5499c1cb2765","/mon-atelier/recettes/nouvelle/__next._tree.txt":"b40ecd8d1b71","/mon-atelier/recettes/nouvelle/__next.recettes.nouvelle.__PAGE__.txt":"6b01170259c0","/mon-atelier/recettes/nouvelle/":"8c633cde1cd6","/mon-atelier/recettes/nouvelle/index.txt":"994c2b6877d5","/mon-atelier/recettes/scanner/__next._tree.txt":"fc4c2fdb4108","/mon-atelier/recettes/scanner/__next.recettes.scanner.__PAGE__.txt":"84b97621818a","/mon-atelier/recettes/scanner/":"da7048685fe5","/mon-atelier/recettes/scanner/index.txt":"bd80ad3e9c6f","/mon-atelier/recherche/__next._tree.txt":"75820dba2a67","/mon-atelier/recherche/__next.recherche.__PAGE__.txt":"48eed0340f74","/mon-atelier/recherche/":"9b41f640d76a","/mon-atelier/recherche/index.txt":"6bdb47ebd298","/mon-atelier/reglages/__next._tree.txt":"45f317d75246","/mon-atelier/reglages/__next.reglages.__PAGE__.txt":"d14ebd671274","/mon-atelier/reglages/":"e00a61d76342","/mon-atelier/reglages/index.txt":"f29f13383a24","/mon-atelier/restes/__next._tree.txt":"07a0b9e51da0","/mon-atelier/restes/__next.restes.__PAGE__.txt":"599c7b8117fa","/mon-atelier/restes/":"78d9656b4827","/mon-atelier/restes/index.txt":"62048a7fd0a4","/mon-atelier/vente/__next._tree.txt":"17fea182491a","/mon-atelier/vente/__next.vente.__PAGE__.txt":"31ab7d021e1e","/mon-atelier/vente/":"2b24899a4fe6","/mon-atelier/vente/index.txt":"b0855c2a024f","/mon-atelier/vente/prix/__next._tree.txt":"d5648f44e104","/mon-atelier/vente/prix/__next.vente.prix.__PAGE__.txt":"c3f3b178b0d9","/mon-atelier/vente/prix/":"c68f970f45f7","/mon-atelier/vente/prix/index.txt":"06ab96a9986c"};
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
