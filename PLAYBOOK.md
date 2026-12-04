# Mașina ca Nouă — playbook de producție (pentru taskurile programate)

Cont: **Mașina ca Nouă / @masinacanoua** (TikTok, Instagram Reels, Facebook Reels, YouTube Shorts). Fără reclame, fără brand Flash Detail.
Proprietar: Claudiu. Comunicare cu el: **în română**, scurt, fără explicații nesolicitate.

## Reguli care nu se încalcă
1. **Nu publicăm nimic fără aprobarea lui Claudiu.** Producția pune clipurile în coadă; publicarea se face doar după „da” explicit.
2. **Nu publicăm nimic despre care știm că e greșit.** Fiecare script e verificat factual (căutare web) înainte de voce. Dacă un fapt e incert, se scoate sau se formulează prudent.
3. **Nu comprimăm niciodată.** Randare crf 18, fără re-encodare ulterioară, fără „variante mai mici”.
4. **Safe zone:** totul important (etichete, text, subiectul principal) în cutia x 60–930, y 220–1440 (ecran 1080×1920). Fundalurile acoperă tot cadrul (SL/SR/ST/SB). `clip.py render` rulează auditul: trebuie **0 violations**.
5. Când Claudiu scrie „stop”, te oprești imediat.

## Unde sunt lucrurile
- Ideile: Google Sheet `10tVf9cFfN5ZqiM8JZlbo4GNo9T3R5QLuDKInC3YpLvU`, tab **Idei** (Nr | Hook | Serie | Zonă | Sezon | Sursă | Status | Data postării | Vizualizări 48h | Share-uri | Note). Status: `Idee` → `În lucru` → `Gata – așteaptă aprobare` → `Aprobat` → `Programat` → `Postat`. Prioritate: Sursă = `Comentariu` întâi, apoi sezonul curent, apoi restul.
- Motorul: `engine/` (base.js, common2.js, common3.js, scenes/cNN.js, tools/clip.py). Clipurile gata: `clipuri/pending/NN_slug.mp4` (după publicare se șterg din repo).
- Metricool: brand `8470999`, timezone `Europe/Bucharest`. Media = URL raw GitHub (`https://raw.githubusercontent.com/claudiuflashdetail/masinacanoua-clipuri/main/clipuri/pending/<fișier>`).
- ElevenLabs: model `eleven_v4`, voce `5yDyLuhs9aXazJ9UsLUk` („Detailer ai”), `generations_count: 1` (niciodată retry pe aceeași generare). Transcriere: `creative_add_flow_asset_node` + `creative_transcribe_audio` (eleven_scribe_v1) → `words_download_url`.

## Scriptul (≈120–140 cuvinte, ~45–55 s)
- **Hook = prima propoziție**, o singură întrebare scurtă care ridică problema privitorului (ex. „Cum scapi de geamurile aburite iarna?”). Fără „De ce…”, fără formulări negative, fără două părți („X. Uite cum…”), fără nișe prea specifice.
- Apoi: ce se întâmplă de fapt (mecanismul), apoi pașii concreți.
- Penultima propoziție: `Trimite asta celui care …` (scena `share`).
- Ultima: `Și urmărește partea următoare: <hook-ul clipului următor>.` (scena `follow`; setează `nextCard(...)` în scene).
- O scenă = o propoziție (tl.py taie la . ? !). Fără abrevieri cu punct în mijlocul propoziției.

## Stilul vizual (inspirație, nu șablon) — aprobat de Claudiu pe clipul 04 v2
REGULĂ: niciun cadru static sau „mașină pe fundal gol”. Fiecare scenă are decor complet (drum/autostradă cu `roadScene`, parcare între blocuri `blocks`+`parkingGround`, spălătorie `washBay2`, service `garage`+`liftPosts`, interior `pov`/`cabinSide`), mișcare (mașini care merg cu `drivingCar`, oameni `person`/`seated` care fac acțiunea, sărărița `truck`) și close-up-uri cu `magnifier` pe mecanism. Variază tipul de cadru între scene (larg / close-up / lupă / interior) ca să nu arate identic. Verifică suprapunerile pe un contact sheet la fiecare secundă înainte de randare.
Se uită la `engine/scenes/*.js` ca referință de stil: fundal închis albastru-noapte, paletă `P` (accent turcoaz #2fe3cf, roșu #ff4d5a, verde #3ddc84, rugină), etichete pill care apar pe cuvântul cheie (MARK), bife/X-uri, mecanismul arătat literal (secțiuni, molecule, săgeți), animație continuă în fiecare scenă. **Fiecare clip își desenează scenele lui, ilustrate specific pe subiect** — se pot refolosi helperii (car, carFront, pov, climatePanel, bottle, doorClose, lockKey, matTop, shoe, sprayCan, towel, etc.), dar compoziția e nouă. Super ilustrativ: privitorul trebuie să înțeleagă și fără sunet.

## Producția unui clip (NN = Nr din Sheet, 2 cifre)
1. Ia ideea, marchează `În lucru`. Scrie scriptul, verifică factual (WebSearch).
2. Voce (ElevenLabs, 1 take) → descarcă mp3 în `work/cNN/vo.mp3`; transcriere → `work/cNN/words.json`.
3. Scrie `engine/scenes/cNN.js` (scene `S.xx=(t,d)=>{...}`, câte una per propoziție minus share/follow, + `nextCard(...)`).
4. `python3 engine/tools/clip.py setup NN "ids" "cuvinte_hl" '[marks]'` → `timeline` → `sheet NN 0.8` și **uită-te la sh.jpg** (Read). Repară ce arată prost (suprapuneri, elemente tăiate, goluri mari, ceva neclar).
5. `python3 engine/tools/clip.py render NN` → `work/cNN/out.mp4`, audit 0. Dacă nu e 0, mută elementele și randează doar scenele afectate (`render NN 3 5`).
6. Copiază în `clipuri/pending/NN_slug.mp4`, commit + push (cu scenele noi), Sheet → `Gata – așteaptă aprobare`, Note = numele fișierului + textul descrierii propuse.

## Descriere / setări la programare
- Text: hook + emoji, rândul „Trimite-l celui care …”, 5–7 hashtaguri (#masina #iarna … #masinacanoua).
- TikTok: `title` = hook, PUBLIC_TO_EVERYONE, `isAigc: true` (voce AI realistă).
- Instagram: REEL, `isAiGenerated: true` (audio AI realist). Trial Reels: nu deocamdată (abia după ~2–5k urmăritori).
- Facebook: REEL.
- YouTube: short, titlu = hook + ` #shorts`, public, madeForKids false, AUTOS_VEHICLES, `isAiGeneratedContent: false` (animație — exceptată de YouTube; așa a cerut Claudiu).
- Ore (Europe/Bucharest): 08:40, 12:40, 17:40, 21:10 — se ajustează după date (getBestTimeToPostByNetwork).


## PROMPT DE REGIE — se aplică la FIECARE scenă (cerința lui Claudiu: maximum de ilustrație, de fiecare dată)
Înainte de a scrie cod pentru o scenă, scrie-ți în minte fișa ei și verifică fiecare punct:
1. **Locul real** în care se întâmplă acțiunea din propoziție (spălatul = self-wash / spălătorie automată; ruginirea = prag/pasaj roată la stradă; ștergătoare = parbriz dimineața în parcare; yala = ușa șoferului; lichid = sub capotă / autostradă). Niciodată un loc „oarecare” sau nepotrivit.
2. **Cine face ce:** un personaj sau un obiect face acțiunea din propoziție, vizibil, în mișcare (nu stă).
3. **Tipul de cadru:** larg / mediu / prim-plan / macro cu lupă / de sus / din interior (POV) / secțiune. Nu repeta tipul de cadru din scena anterioară; în clipurile pe teme apropiate (parbriz, ștergătoare, lichid) cadrele trebuie să fie complet diferite.
4. **Decor complet pe 3 planuri:** fundal (cer + clădiri/brazi/felinare), plan mediu (mașini, obiecte), prim-plan (zăpadă, picături, particule). Lumină: felinare cu halou, faruri, reflexii.
5. **Detaliu maxim:** folosește fx2 (carD, openFrontDoor, personD, apartmentBlock, pineTree, streetLamp, snowGround, tunnelWash, washBay2, garage, magnifier, bigCarDetail) și adaugă detalii specifice subiectului desenate special.
6. **Mișcare continuă:** cameră (zoom/pan lent), particule, obiectul principal animat pe cuvântul-cheie (MARK).
7. **Mecanismul explicat vizual** (lupă / secțiune / molecule / săgeți) când propoziția explică un „de ce”.
8. Verificare: contact sheet + cadre la fiecare secundă; nimic suprapus, nimic static, nimic simplu; audit safe zone 0.

9. **Interzis în orice cadru:** spălătorii automate cu perii și peria de spumă din self-wash (zgârie vopseaua — o pagină de detailing nu le arată/recomandă). Spălarea se arată doar cu lance de presiune, spumă (snow foam) sau mănușă + 2 găleți.
10. **Verificare factuală obligatorie, cu sursă, pentru FIECARE recomandare** (mai ales cele de siguranță): caută manualul producătorului / surse oficiale înainte de voce. Exemplu de greșeală prinsă de Claudiu: „covoraș de cauciuc peste cel textil” — producătorii interzic suprapunerea covorașelor (blochează pedalele). Corect: înlocuiești covorașul, unul singur, prins în clipsuri.

11. Niciun clip nu pleacă spre aprobare pe motorul vechi (omuleți din bețe, fundaluri plate). Înainte de trimitere, fiecare clip trece prin checklist-ul PROMPT DE REGIE: om detaliat (personD), scenă bogată cu acțiune în fiecare cadru, cadre diferite de celelalte clipuri. Dacă un clip existent nu respectă asta, se reface înainte să fie trimis.

12. Publicul nostru sunt oameni care NU știu să-și îngrijească mașina. Niciun termen tehnic fără explicație în aceeași frază: lac = „stratul transparent de deasupra vopselei”, polish = „o pastă fină care șlefuiește puțin lacul”, lance = „pistolul cu jet”, praguri = „partea de jos, de sub uși”, recirculare = „butonul cu săgeata în cerc”. Hook-ul pornește de la problema omului („Cum speli mașina fără s-o zgârii?”), nu de la numele metodei („metoda cu două găleți”). Etichetele de pe ecran urmează aceeași regulă.
13. Provocarea (rage bait) vine din hook și din unghi („greșești dacă…”), niciodată din informații exagerate sau false.

14. Ore de postare: 10:00, 12:00, 16:00, 18:00 (Europe/Bucharest), 4 clipuri/zi.
   Sursa: Metricool getBestTimeToPostByNetwork (TikTok + Instagram, 1.12.2026): vârfuri la 10, 12, 18; 16–17 bun;
   21:00 ≈ jumătate din 18:00; 08:00 slab. Weekend ≈ jumătate din volum, același tipar.
   Studiile externe se contrazic (Sprout vs Buffer 2026) -> după 2–4 săptămâni ajustăm pe datele contului nostru.
   Regulă: nicio alegere (ore, frecvență, formate) fără sursă scrisă aici.

15. Context în fiecare cadru: piesa despre care vorbim (far, filtru, lac etc.) apare mereu pe mașină sau în mașină.
   Zoom-ul pornește din mașina întreagă. Fără obiecte plutind singure pe fundal gol (feedback clip 27, 1.12.2026).
   Secțiunile prin lac sunt ok doar după un cadru care arată de unde e luată secțiunea.

## STIL 2D BOGAT — standardul de acum (aprobat de Claudiu pe testul clipului 29, 4.12.2026; 3D stilizat respins)
Orice clip nou sau refăcut se randează cu `engine/rich2d.js` încărcat după scene (`engine/tools/rich/make.py NN render`):
- cameră care respiră (împingere lentă + derivă laterală); pe scenele unde o etichetă ar ieși din zona sigură, camera se oprește automat (nocam.json) → audit 0;
- luciu pe caroserie (reflexie de orizont + reflex care alunecă + muchie luminată), raze de lumină în spălătorie/garaj, soare/halou pe cer, particule în aer, gradare caldă sus / rece jos;
- efecte sonore automate (`sfx.py`): jet, spumă, drum, vânt, polizor, picături, „whoosh” la tăieturi, „pop” la etichete, „ding”/„buzz” la bife/X-uri; volum 0.2 sub voce.
- Pentru scenele noi: desenează-le direct în stilul din `engine/rich29.js` (apus/neon, raze, reflexii pe ud, spumă cu bule irizate, zoom de cameră până în mecanism, picătură cu refracție). Culori: mașina și decorul în tonuri diferite, nu totul închis.
Refacere fără credite ElevenLabs: `extract.py` (audio + taieturi + OCR subtitrări din clipul vechi) → `align.py` (textul exact din `scripts.json`) → `refine.py` → `fixgaps.py` → `make.py NN render`.

### Lecția din 4.12.2026
Un clip „refăcut” nu înseamnă doar strat nou peste scenele vechi: fiecare scenă veche se verifică după tabelul de decoruri și se redesenează dacă e în locul greșit (spălat în fața blocului/casei, protecție ceramică într-o cameră albă etc.). Clipurile 20, 23, 29, 30, 32, 33 au fost redesenate integral din cauza asta.
- Secțiunile prin vopsea se arată într-o lupă mare deasupra mașinii, cu linie spre locul de pe mașină (`lensBegin`/`lensEnd` din `richkit.js`), nu pe ecran gol.
- Mașina are culoare care se desparte de decor (roșu/albastru/verde/argintiu), nu negru pe fundal închis.
- Metricool: când schimbi clipul unei postări deja programate, NU folosi update pentru TikTok — după update fișierul rămâne fără tip video și TikTok refuză („'null' type is not allowed”). Pentru TikTok creezi o postare nouă doar cu TikTok (createScheduledPost cu linkul GitHub), iar în postarea veche lași Facebook, Instagram și YouTube.
