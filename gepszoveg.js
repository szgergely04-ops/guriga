// A kondigépek leírása. kg: mekkorát lép a súly, ism: ismétlés, mp: idő alapú gyakorlat.
window.GEP=[
{id:'futopad',nev:'Futópad',resz:'Bemelegítés',csop:'bemelegites',perc:7,
 mire:'A legegyszerűbb bemelegítés, mert a mozdulatot már ismered a futásból.',
 beallit:['Állj a futópad két szélére, és csíptesd a ruhádra a biztonsági zsinórt.','Indítsd el a leglassabb fokozaton, fogd meg a kapaszkodót, és úgy lépj rá a szalagra.','Gyorsíts 4-\u20605 km/h-s sétára, majd pár perc után tempós gyaloglásra vagy laza kocogásra.'],
 mozdulat:'Előre nézz, ne a kijelzőre. Rövid, könnyű lépésekkel haladj, a kezed szabadon mozogjon.',
 hiba:'Ha már biztosan mész, engedd el a kapaszkodót, mert előregörnyed tőle a hátad. Ha nélküle bizonytalan vagy, inkább lassíts.'},
{id:'bicikli',nev:'Szobabicikli',resz:'Bemelegítés',csop:'bemelegites',perc:7,
 mire:'Kíméletes bemelegítés, futás utáni napokon különösen jó, mert nem terheli az ízületeket.',
 beallit:['Állj a bicikli mellé, és állítsd az ülést a csípőcsontod magasságába.','Ülj fel, és nézd meg az alsó helyzetet: a térded ott is maradjon enyhén hajlítva.','A kormányt húzd olyan magasra, hogy ne kelljen nagyon előrehajolnod.'],
 mozdulat:'Egyenletesen, könnyű ellenállással tekerj. Akkor jó, ha közben még tudsz beszélgetni.',
 hiba:'Ha billeg a csípőd tekerés közben, túl magasan van az ülés, engedd lejjebb.'},
{id:'labtolo',nev:'Lábtoló gép',resz:'Comb, farizom',csop:'also',ism:'8-\u206010',kg:5,kezdo:20,
 mire:'Egyszerre dolgoztatja a combodat és a farizmodat, miközben a hátad végig meg van támasztva.',
 beallit:['Állítsd be az ülést úgy, hogy induláskor a térded nagyjából derékszögben legyen.','A talpad csípőszélességben, a lap közepén legyen, a sarkad is érjen hozzá.','Told hátra a feneked és a derekad egészen a támláig.'],
 mozdulat:'Kilégzésre told el a lapot a sarkadból, belégzésre engedd vissza lassan, nagyjából három másodperc alatt.',
 hiba:'Ne lökd ki teljesen egyenesre a térdedet, és ne engedd olyan mélyre, hogy a derekad elemelkedjen a támláról.'},
{id:'combfeszitogep',nev:'Combfeszítő gép',resz:'Comb eleje',csop:'also',ism:'8-\u206010',kg:2.5,kezdo:10,
 mire:'A comb elülső izmát erősíti, ami futásnál a térdedet tartja.',
 beallit:['Állítsd a háttámlát úgy, hogy a térded a gép forgáspontjával egy vonalban legyen.','A görgő a bokád fölött, a lábszárad alsó részén feküdjön.','Fogd meg oldalt a kapaszkodót, és ülj végig a támlához simulva.'],
 mozdulat:'Nyújtsd ki a lábad lendület nélkül, tartsd meg egy pillanatra fent, aztán lassan engedd vissza.',
 hiba:'Ne rúgd fel a súlyt. Ha a térded elöl fájni kezd, csökkents a súlyon, vagy hagyd ki aznap.'},
{id:'combhajlitogep',nev:'Combhajlító gép',resz:'Comb hátulja',csop:'also',ism:'8-\u206010',kg:2.5,kezdo:10,
 mire:'A comb hátulját erősíti, vagyis azt az izmot, amit a hengerrel lazítasz. Erősen és lazán tudja jól tartani a medencédet.',
 beallit:['A térded a gép forgáspontjával legyen egy vonalban, itt is a háttámlával állítod be.','Az alsó görgő a bokád mögé, az Achilles-ín fölé kerüljön.','A combpárnát húzd le, amíg a combodat biztosan, de kényelmesen leszorítja.'],
 mozdulat:'Húzd a sarkadat a feneked alá, aztán lassan engedd vissza majdnem nyújtott helyzetig.',
 hiba:'A derekad ne domborodjon el a támlától. Ha ez megtörténik, túl nagy a súly.'},
{id:'csipotavolito',nev:'Csípőtávolító gép',resz:'Csípő, farizom',csop:'also',ism:'8-\u206010',kg:5,kezdo:15,
 mire:'A csípő oldalsó izmait erősíti, amelyek futás közben minden lépésnél egyenesben tartják a medencédet.',
 beallit:['Ülj be, a párnák a térded külső oldalán legyenek.','A karral állítsd be, hogy induláskor a térdeid majdnem összeérjenek.','Dőlj hátra a támlának, és fogd meg oldalt a kapaszkodót.'],
 mozdulat:'Nyisd szét a lábad egyenletesen, tartsd meg egy pillanatra, aztán lassan zárd vissza.',
 hiba:'Ne engedd összecsapódni a súlyokat, a visszaút legalább olyan lassú legyen, mint a nyitás.'},
{id:'vadligep',nev:'Ülő vádligép',resz:'Vádli',csop:'also',ism:'8-\u206010',kg:2.5,kezdo:10,
 mire:'Erős vádlival könnyebb a futás, és az Achilles-ínad is többet bír.',
 beallit:['A lábujjpárnád legyen a lépcsőn, a sarkad lógjon le róla.','A párnát állítsd úgy, hogy szorosan a combodon feküdjön, a térded fölött.','Emeld meg kicsit a sarkad, és csak ezután oldd ki a biztosító kart.'],
 mozdulat:'Emelkedj fel, amennyire tudsz, tartsd meg egy pillanatra, majd engedd le a sarkadat, amíg enyhe nyúlást érzel.',
 hiba:'Ne rugózz. A végén előbb a biztosító kart tedd vissza, és csak utána vedd le a lábad.'},
{id:'mellnyomo',nev:'Mellnyomó gép',resz:'Mell, kar',csop:'nyom',ism:'8-\u206010',kg:2.5,kezdo:5,
 mire:'A mellizmodat, a válladat és a karod hátulját erősíti, biztonságos, megtámasztott helyzetben.',
 beallit:['Az ülést állítsd úgy, hogy a fogantyú a mellkasod közepével legyen egy magasságban.','A lapockáidat húzd hátra és le, a talpad legyen a földön.','Ha van lábpedál, azzal hozd előre a fogantyút induláskor.'],
 mozdulat:'Kilégzésre told előre a fogantyút, belégzésre engedd vissza, amíg a könyököd nagyjából a tested vonaláig ér.',
 hiba:'Ne húzd fel a válladat a füledhez, és ne feszítsd ki teljesen a könyöködet.'},
{id:'vallnyomo',nev:'Vállnyomó gép',resz:'Váll, kar',csop:'nyom',ism:'8-\u206010',kg:2.5,kezdo:5,
 mire:'A vállad és a karod erősödik tőle, így könnyebb lesz bármit a fejed fölé emelni.',
 beallit:['Az ülést állítsd úgy, hogy a fogantyú vállmagasságban legyen.','A hátad végig érjen a támlához.','A könyököd kicsit a tested előtt legyen, ne egészen oldalt.'],
 mozdulat:'Kilégzésre nyomd fel a fogantyút, belégzésre engedd vissza vállmagasságig.',
 hiba:'Ha a derekad homorítani kezd, vegyél kisebb súlyt. Ha a vállad csíp, inkább a mellnyomót válaszd.'},
{id:'lehuzas',nev:'Lehúzás kábelen',resz:'Hát, kar',csop:'huz',ism:'8-\u206010',kg:2.5,kezdo:15,
 mire:'A széles hátizmodat erősíti, és szépen kihúzza a tartásodat.',
 beallit:['A combpárnát állítsd úgy, hogy ülve leszorítsa a combodat.','Állva fogd meg a rudat, kicsit szélesebben a válladnál, és azzal együtt ülj le.','Húzd ki magad, és dőlj egy egészen kicsit hátra.'],
 mozdulat:'Kilégzésre húzd a rudat a mellkasod felső részéhez úgy, mintha a könyöködet a zsebedbe tennéd. Lassan engedd vissza.',
 hiba:'Mindig a mellkasodhoz húzd, ne a tarkódhoz, és ne lendületből, hátradőlve dolgozz.'},
{id:'evezes',nev:'Evezőgép mellkastámasszal',resz:'Hát közepe',csop:'huz',ism:'8-\u206010',kg:2.5,kezdo:10,
 mire:'A lapockáid közötti izmokat erősíti, ami a sok ülés ellen az egyik leghasznosabb gyakorlat.',
 beallit:['Az ülést állítsd úgy, hogy a fogantyú a mellkasod alsó részével legyen egy magasságban.','A mellkaspárnát tedd olyan messzire, hogy nyújtott karral éppen elérd a fogantyút.','A mellkasod végig érjen a párnához, így a derekad pihen.'],
 mozdulat:'Előbb húzd össze a lapockáidat, aztán vidd hátra a könyöködet a tested mellett. Lassan engedd vissza.',
 hiba:'Ne emeld fel a válladat, és ne rántsd el magad a párnától.'},
{id:'tricepsz',nev:'Letolás kábelen',resz:'Kar hátulja',csop:'kar',ism:'8-\u206010',kg:2.5,kezdo:5,
 mire:'A karod hátulját formálja, egyszerű mozdulat, jó befejezés egy edzés végére.',
 beallit:['A csigát állítsd a legfelső helyzetbe, és tegyél rá rövid rudat vagy kötelet.','Állj közel, csípőszéles terpeszben, enyhén hajlított térddel.','A könyöködet szorítsd a derekadhoz.'],
 mozdulat:'Csak az alkarod mozogjon: told le, amíg a karod kiegyenesedik, aztán engedd vissza derékszög fölé.',
 hiba:'Ha a könyököd előre-hátra jár, vagy rá kell dőlnöd, vegyél kisebb súlyt.'},
{id:'madarkutya',nev:'Madárkutya',resz:'Törzs, derék',csop:'torzs',ism:'8-\u206010',egys:'oldalanként',
 mire:'Gép nélküli gyakorlat, amely a gerincedet tartó mély izmokat erősíti úgy, hogy közben alig terheli a derekadat.',
 beallit:['Ereszkedj négykézlábra egy szőnyegen, a kezed a vállad, a térded a csípőd alatt legyen.','A hátad legyen egyenes, mintha egy pohár víz állna rajta.'],
 mozdulat:'Nyújtsd ki egyszerre az egyik karodat és az ellentétes lábadat, tartsd meg két-három másodpercig, majd cserélj.',
 hiba:'A lábadat csak csípőmagasságig emeld, mert följebb már a derekad homorít.'},
{id:'plank',nev:'Térdelő plank',resz:'Törzs',csop:'torzs',mp:20,
 mire:'A hasizmodat és a törzsedet erősíti. A térdelő változat kezdésnek éppen elég.',
 beallit:['Támaszkodj az alkarodra, a könyököd a vállad alatt legyen.','Tedd le a térded, és told előre a csípődet, hogy a térdedtől a fejedig egyenes legyél.'],
 mozdulat:'Húzd be kicsit a hasadat, feszítsd meg a farizmodat, és lélegezz egyenletesen, amíg le nem telik az idő.',
 hiba:'Ha lóg a derekad, vagy ott érzed a feszülést, tedd le magad, pihenj, és kezdd újra rövidebb idővel.'}
];
// ---------- edzéstervező ----------
window.CELOK={
 futas:{nev:'Erősítés a futás mellé',le:'Lábak, csípő és törzs, hogy könnyebb legyen a futás.',t:{A:['futopad','labtolo','evezes','combhajlitogep','madarkutya','csipotavolito','mellnyomo','vadligep'],B:['bicikli','csipotavolito','lehuzas','vadligep','plank','labtolo','mellnyomo','combfeszitogep'],C:['futopad','combhajlitogep','evezes','combfeszitogep','madarkutya','vallnyomo','plank','csipotavolito']}},
 tonus:{nev:'Formásabb, erősebb test',le:'Az egész tested sorra kerül, alul és felül egyformán.',t:{A:['futopad','labtolo','mellnyomo','evezes','combhajlitogep','plank','tricepsz','csipotavolito'],B:['bicikli','combfeszitogep','lehuzas','vallnyomo','csipotavolito','madarkutya','tricepsz','vadligep'],C:['futopad','labtolo','evezes','vallnyomo','combhajlitogep','plank','mellnyomo','tricepsz']}},
 tartas:{nev:'Jobb tartás, erős hát',le:'Több hát- és törzsgyakorlat, végig megtámasztott helyzetben.',t:{A:['bicikli','evezes','madarkutya','labtolo','combhajlitogep','lehuzas','plank','csipotavolito'],B:['futopad','lehuzas','plank','combhajlitogep','mellnyomo','madarkutya','csipotavolito','labtolo'],C:['bicikli','evezes','labtolo','madarkutya','vallnyomo','plank','combhajlitogep','lehuzas']}}
};
(function(){
const G=window.GEPM=Object.fromEntries(GEP.map(g=>[g.id,g]));
// egy tétel ideje percben: sorozatonként kb. 45 mp munka és 75 mp pihenő, plusz átállás
window.tetelPerc=t=>G[t.id].perc?G[t.id].perc:t.s*2+1;
window.tervPerc=l=>Math.round(l.reduce((s,t)=>s+tetelPerc(t),0));
window.ujTerv=function(cel,napok,ido){ const db={30:4,45:7,60:7}[ido], s=ido===60?3:2, o={};
  for(const k of ['A','B','C'].slice(0,napok)) o[k]=CELOK[cel].t[k].slice(0,db+1).map(id=>({id,s:G[id].perc?1:s}));
  return o; };
})();
