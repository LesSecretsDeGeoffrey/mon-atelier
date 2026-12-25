(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98347,a=>{var b=a.i(98937),c=a.i(3600);function d(a){return(0,c.J)(a).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}let e=`# P\xe2te sucr\xe9e amande
Pour : 10 tartelettes
Acc\xe8s : d\xe9couverte
## P\xe2te
Beurre : 60 g
Poudre d’amande : 15 g
Farine : 125 g
Sucre glace : 45 g
Sel : 1 g
Œuf entier : 28 g
## Dorure
Jaune d’œuf : 20 g
Cr\xe8me liquide : 5 g

# Ganache au chocolat noir \xe0 65 %
Acc\xe8s : d\xe9couverte
## Ganache
Chocolat noir \xe0 65 % : 150 g
Cr\xe8me liquide : 185 g
Miel : 30 g
Beurre : 30 g
`;function f(a){return Number.isFinite(a.eauPourUnGramme)&&a.eauPourUnGramme>0&&""!==a.validePar.trim()}let g=a=>Number.isFinite(a)&&a>0;function h(a){return Number.isFinite(a.cremePour100g)&&a.cremePour100g>0&&""!==a.reference.trim()&&""!==a.usage.trim()&&""!==a.validePar.trim()}a.s(["H",0,function(a,b){if(!g(a)||!g(b.cremePour100g))return null;let c=a*b.cremePour100g/100;return{cremeG:c,totalG:a+c}},"N",0,function(a,b){if("gelatine"===a){let a=b.gelatine;return a&&"publiee"===a.statut&&f(a)?null:"Il manque la règle d’hydratation validée par ton formateur : combien d’eau pour 1 g de gélatine"}return b.ganaches.some(a=>"publiee"===a.statut&&h(a))?null:"Il manque une règle validée par ton formateur : pour quel chocolat, quel usage et quelle texture, combien de crème"},"O",0,e,"T",0,f,"U",0,d,"V",0,function(a,b){if(!g(a)||!g(b.eauPourUnGramme))return null;let c=a*b.eauPourUnGramme;return{eauG:c,masseHydrateeG:a+c}},"Z",0,function(a){let e=[],f=[],g=null,h=null,i=a=>{g&&(h={nom:a,lignes:[]},g.preparations.push(h))};for(let j of(a.split(/\r?\n/).forEach((a,j)=>{let k=a.trim();if(""===k)return;if(/^#\s+/.test(k)&&!k.startsWith("##")){let a=k.replace(/^#\s+/,"").trim();g={titre:a,slug:d(a),rendement:{quantite:null,unite:""},acces:"decouverte",preparations:[],aPreciser:0},e.push(g),h=null;return}if(!g)return void f.push(`Ligne ${j+1} ignor\xe9e : elle arrive avant le premier titre (\xab # Titre \xbb)`);if(k.startsWith("##"))return void i(k.replace(/^#+\s*/,"").trim());let l=/^(pour|lien|acc[eè]s)\s*:?\s+(.+)$/i.exec(k);if(l&&!h){let a=(0,c.J)(l[1]),d=l[2].trim();if("pour"===a){let a=/^(\S+(?:\s+\d+\/\d+)?)\s+(.+)$/.exec(d),c=a?(0,b.V)(a[1]):null;a&&c&&c.quantite>0?g.rendement={quantite:c.quantite,unite:a[2].trim()}:f.push(`${g.titre} : rendement \xab ${d} \xbb non compris (exemple : Pour : 10 tartelettes)`)}else"lien"===a||(g.acces=(0,c.J)(d).startsWith("membre")?"membres":"decouverte");return}let m=(0,b.M)(k);if(m){if("titre"===m.type)return void i(m.nom);h||i(g.titre),h.lignes.push(m),"a-preciser"===m.statut&&(g.aPreciser+=1)}}),e))j.preparations.every(a=>0===a.lignes.length)&&f.push(`${j.titre} : aucun ingr\xe9dient lu`);let j=e.map(a=>a.slug);for(let a of new Set(j.filter((a,b)=>j.indexOf(a)!==b)))f.push(`Deux fiches ont le m\xeame titre : \xab ${a} \xbb`);return{fiches:e,avertissements:f}},"d",0,h,"j",0,function(a,b,c,d){return d.conversionBloom&&g(a)&&g(b)&&g(c)?a*b/c:null},"x",0,function(a,b,c){return{id:b(),titre:a.titre,slug:a.slug,source:"formateur",acces:a.acces,rendement:{quantite:a.rendement.quantite,unite:a.rendement.unite},preparations:a.preparations.filter(a=>a.lignes.length>0).map(a=>({id:b(),nom:a.nom,etapes:[],ingredients:a.lignes.map(a=>({id:b(),nom:a.nom||a.brut.trim(),quantite:a.quantite,unite:a.unite}))})),favori:!1,archive:!1,brouillon:!1,version:1,creeLe:c,modifieLe:c}}])},66960,a=>{var b=a.i(71645);let c="calculateur:",d=new Map,e=new Set;function f(a){return e.add(a),()=>e.delete(a)}a.s(["f",0,function(a,g,h){let i=(0,b.useSyncExternalStore)(f,()=>(function(a){if(!d.has(a)){let b;try{let d=window.sessionStorage.getItem(c+a);null!==d&&(b=JSON.parse(d))}catch{}d.set(a,b)}return d.get(a)})(a),()=>void 0),j=(0,b.useCallback)(b=>(function(a,b){d.set(a,b);try{window.sessionStorage.setItem(c+a,JSON.stringify(b))}catch{}e.forEach(a=>a())})(a,b),[a]);return[void 0===i||h&&!h(i)?g:i,j]}])}]);})()