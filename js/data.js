(function () {
    'use strict';

    window.TijdlijnApp = window.TijdlijnApp || {};

    // Woordenboek met kindvriendelijke uitleg in 1-2 zinnen
    const GLOSSARY = {
        "angiospermen": "Bloeiende planten! Ze ontstonden in het Krijt en werken samen met bijen en vlinders om zaden te maken.",
        "cyanobacteriën": "Hele kleine oerbacteriën in zee die als eersten op aarde zonlicht gebruikten om suikers en zuurstof te maken.",
        "fotosynthese": "Het trucje waarmee planten en cyanobacteriën zonlicht, water en koolstofdioxide omzetten in voedsel en zuurstof.",
        "Pangea": "Het reusachtige supercontinent waarin 250 miljoen jaar geleden bijna al het land op aarde aan elkaar vastzat.",
        "stratigrafie": "De wetenschap van aardlagen. Hoe dieper een aardlaag ligt, hoe ouder het gesteente en de fossielen erin meestal zijn.",
        "iridium": "Een zeldzaam metaal dat vooral in meteorieten zit. Overal op aarde zit precies op de grens van 66 miljoen jaar geleden een dun laagje iridiumstof.",
        "massa-extinctie": "Een ramp waardoor in relatief korte tijd een groot deel van alle diersoorten en plantensoorten op aarde uitsterft.",
        "ozonlaag": "Een onzichtbaar schild hoog in de lucht van een speciaal soort zuurstof, dat gevaarlijke UV-straling van de zon tegenhoudt.",
        "mariene soorten": "Planten en dieren die in de zee of oceaan leven.",
        "sauropoden": "Enorme plantenetende dinosaurussen op vier stevige poten, met een piepklein hoofd, een hele lange nek en een lange staart.",
        "archosauriërs": "Een grote familie van oerreptielen waaruit later zowel de dinosaurussen als de krokodillen en vogels zijn ontstaan.",
        "Ediacara-fauna": "De allereerste grote meercellige dieren op aarde (zo'n 575 miljoen jaar geleden), vaak zacht en plat als een blad of matras.",
        "Doggerland": "Het verdwenen land tussen Nederland en Engeland. Tijdens de ijstijden was de Noordzee droog en liepen hier mammoeten en mensen rond.",
        "stromatolieten": "Kussenachtige rotsen in ondiep water, laagje voor laagje opgebouwd door miljarden piepkleine cyanobacteriën.",
        "anaeroob": "Leven dat zonder zuurstof kan (en voor wie zuurstof vaak zelfs giftig is!).",
        "superpositie": "De gouden regel in de geologie: als aardlagen netjes op elkaar liggen, ligt de jongste laag bovenop en de oudste laag onderaan."
    };

    // Hoofdtijdperken en perioden (geordend van oud naar nieuw)
    const ERAS = [
        {
            id: "precambrium",
            naam: "Precambrium",
            tijdTekst: "4.600 – 541 miljoen jaar geleden",
            startMa: 4600,
            endMa: 541,
            ondertitel: "Het begin van de aarde, oceanen en het allereerste leven",
            afbeelding: "images/precambrium.jpg",
            kleur: "#354f6e",
            type: "main",
            samenvatting: "Het Precambrium beslaat bijna 88% van de hele geschiedenis van onze planeet! De aarde veranderde van een gloeiende lavabol in een wereld met oceanen, zuurstof en het eerste microscopische leven.",
            gebeurtenissen: [
                "De aarde vormde zich 4,6 miljard jaar geleden uit gas en stof rond de jonge zon.",
                "Na een botsing met een planeet zo groot als Mars ontstond onze maan.",
                "Waterdamp koelde af en vormde de eerste oceanen (ca. 4,4 miljard jaar geleden).",
                "Ongeveer 3,5 miljard jaar geleden ontstonden de eerste eencellige organismen en stromatolieten.",
                "Tijdens de Grote Zuurstofcatastrofe (2,4 miljard jaar geleden) pompten cyanobacteriën via fotosynthese zuurstof de lucht in — dodelijk voor oud anaeroob leven, maar het begin van onze ozonlaag.",
                "Tijdens 'Snowball Earth' bevroor bijna de hele aarde als een gigantische sneeuwbal.",
                "Aan het einde van het Precambrium verscheen de mysterieuze Ediacara-fauna: de eerste grotere meercellige wezens."
            ],
            dieren: [
                "Cyanobacteriën — kleine blauwwieren die zuurstof uitvonden en stromatolieten bouwden",
                "Dickinsonia — een plat, geribbeld wezen uit de Ediacara-fauna zonder ogen of mond",
                "Charnia — een varenachtig diertje dat vastzat op de donkere zeebodem"
            ],
            klimaat: "In het begin gloeiend heet met giftige vulkanische gassen (zonder zuurstof!) en een dag van maar 15 uur. Later koelde de planeet af, kreeg zij een ozonlaag en maakte zelfs wereldwijde ijstijden mee.",
            nederland: {
                titel: "Kilometers onder je schoenen",
                breedtegraad: "Vlak bij de Zuidpool (op rondtrekkende oerplaten)",
                latDeg: -65,
                landschap: "Er was nog helemaal geen Nederland! Het alleroudste gesteente dat nu onder Nederland ligt, zat diep onder de grond verborgen in een oud oercontinent ver ten zuiden van de evenaar.",
                sporenVandaag: "Je ziet er aan de oppervlakte niets van: dit oergesteente ligt 4 tot 8 kilometer diep onder onze voeten."
            },
            klasvraag: "Waarom duurde het bijna 4 miljard jaar voordat er grotere dieren ontstonden — wat moest er eerst met de lucht gebeuren?"
        },
        {
            id: "paleozoicum",
            naam: "Paleozoïcum",
            tijdTekst: "541 – 252 miljoen jaar geleden",
            startMa: 541,
            endMa: 252,
            ondertitel: "Van trilobieten in de oerzee naar enorme moerasbossen op het land",
            afbeelding: "images/paleozoicum.jpg",
            kleur: "#2f6f4e",
            type: "main",
            samenvatting: "In dit tijdperk ontplofte het leven in de zee (de Cambrische Explosie) en veroverden planten, insecten en de eerste gewervelde dieren eindelijk het droge land!",
            gebeurtenissen: [
                "Cambrische Explosie (541 mln jaar geleden): bijna alle bekende diergroepen verschenen razendsnel in de oceanen.",
                "De eerste vissen met kaken en ruggengraat ontwikkelden zich.",
                "Planten en geleedpotigen (zoals duizendpoten en schorpioenen) kropen rond 470 miljoen jaar geleden het land op.",
                "De eerste amfibieën en later reptielen verlieten het water.",
                "In het Carboon groeiden gigantische moerasbossen; door extreem veel zuurstof (35%!) werden insecten reusachtig.",
                "Het Paleozoïcum eindigde met de ergste massa-extinctie ooit (Perm-Trias): 95% van de mariene soorten en 70% van de landsoorten stierf uit."
            ],
            dieren: [
                "Trilobieten — gepantserde zeediertjes die 270 miljoen jaar lang over de zeebodem kropen",
                "Anomalocaris — het eerste toproofdier uit de oerzee met grote grijparmen",
                "Tiktaalik — een vis met stevige vinnen die zich al een beetje op het droge kon opdrukken",
                "Meganeura — een reuzenlibel uit het Carboon met een spanwijdte van 65 tot 70 cm",
                "Dimetrodon — een roofdier met een enorm rugzeil (familie van onze voorouders, dus géén dinosaurus!)"
            ],
            klimaat: "Het klimaat schommelde sterk tussen warme tropische perioden en ijstijden. Door de reusachtige moerasbossen steeg het zuurstofgehalte naar een recordhoogte. Aan het einde schoven alle continenten samen tot het supercontinent Pangea.",
            nederland: {
                titel: "Limburg lag op de evenaar!",
                breedtegraad: "0° (precies op de evenaar!)",
                latDeg: 0,
                landschap: "Ongeveer 300 miljoen jaar geleden (in het Carboon) was Nederland een snikheet, moerassig regenwoud met bomen van 40 meter hoog en reuzenlibellen.",
                sporenVandaag: "Al die omgevallen moerasbomen werden diep onder het zand samengeperst tot steenkool. Daarom zaten er later kolenmijnen in Zuid-Limburg!"
            },
            klasvraag: "Waarom vonden mijnwerkers in Limburg afdrukken van tropische varens diep onder de grond, terwijl het in Nederland nu helemaal niet tropisch is?",
            subperioden: [
                {
                    id: "cambrium",
                    naam: "Cambrium",
                    tijdTekst: "541 – 485 miljoen jaar geleden",
                    startMa: 541,
                    endMa: 485,
                    ondertitel: "De grote explosie van leven in de oerzee",
                    afbeelding: "images/cambrium.jpg",
                    kleur: "#2f6f4e",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#e4f1ea"/><ellipse cx="32" cy="34" rx="14" ry="18" fill="#2f6f4e"/><path d="M18 28 H46 M19 35 H45 M21 42 H43" stroke="#e4f1ea" stroke-width="2.5"/></svg>`,
                    samenvatting: "Tijdens de Cambrische Explosie verschenen in korte tijd bijna alle bekende diergroepen in zee — inclusief de eerste ogen, schilden en roofdieren!",
                    gebeurtenissen: [
                        "Bijna alle moderne dierstammen ontstonden in de warme oceanen.",
                        "Trilobieten kregen de allereerste echte samengestelde ogen van mineraal kristal.",
                        "Op het land groeide nog helemaal niets — alleen kale rotsen en woestijnzand."
                    ],
                    dieren: [
                        "Trilobieten — gepantserde zeebodemkruipers",
                        "Anomalocaris — het eerste grote toproofdier van de oceaan",
                        "Hallucigenia — vreemd stekelig zeediertje op stelten"
                    ],
                    klimaat: "Warm en vochtig zonder ijskappen; alle complexe dieren leefden nog volledig onder water.",
                    nederland: {
                        titel: "Diep onder een zuidelijke oceaan",
                        breedtegraad: "± 50° Zuiderbreedte (ver onder de evenaar)",
                        latDeg: -50,
                        landschap: "Het gesteente onder Nederland lag nog ver op het zuidelijk halfrond, diep onder een koude tot gematigde oerzee.",
                        sporenVandaag: "Zwerfstenen in Drenthe bevatten soms Scandinavische trilobieten uit precies deze tijd."
                    },
                    klasvraag: "Waarom was het ontstaan van de allereerste ogen in het Cambrium zo'n enorme doorbraak voor roofdieren én prooidieren?"
                },
                {
                    id: "carboon",
                    naam: "Carboon",
                    tijdTekst: "359 – 299 miljoen jaar geleden",
                    startMa: 359,
                    endMa: 299,
                    ondertitel: "Tropische steenkoolbossen en reuzeninsecten",
                    afbeelding: "images/carboon.jpg",
                    kleur: "#235c3e",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#e4f1ea"/><path d="M32 50 V16 M32 24 L20 18 M32 24 L44 18 M32 32 L18 28 M32 32 L46 28 M32 40 L20 38 M32 40 L44 38" stroke="#235c3e" stroke-width="3.5" stroke-linecap="round"/></svg>`,
                    samenvatting: "Het hele woord 'Carboon' betekent steenkool! Enorme moerasbossen pompten zoveel zuurstof (35%!) de lucht in dat libellen zo groot als meeuwen werden.",
                    gebeurtenissen: [
                        "Enorme schub- en zegelbomen bedekten moerassige delta's.",
                        "Zuurstof piekte op 35%, waardoor insecten en duizendpoten gigantisch groeiden.",
                        "Omgevallen bomen vormden miljoenen tonnen turf en later steenkool."
                    ],
                    dieren: [
                        "Meganeura — reuzenlibel met 70 cm spanwijdte",
                        "Arthropleura — reuzenduizendpoot van wel 2,5 meter lang",
                        "Vroege amfibieën en de allereerste reptielen"
                    ],
                    klimaat: "Snikheet en moerassig langs de evenaar, met extreem zuurstofrijke lucht.",
                    nederland: {
                        titel: "Tropisch oerwoud in Zuid-Limburg",
                        breedtegraad: "0° (precies op de evenaar)",
                        latDeg: 0,
                        landschap: "Nederland was één groot klam regenwoud vol reuzenvarens en libellen.",
                        sporenVandaag: "De voormalige steenkoolmijnen in Zuid-Limburg én het Groningse aardgas danken hun bestaan aan het Carboon!"
                    },
                    klasvraag: "Wat gebeurt er als je in een wereld met 35% zuurstof een lucifer afsteekt — waarom is dat zo gevaarlijk?"
                },
                {
                    id: "perm",
                    naam: "Perm",
                    tijdTekst: "299 – 252 miljoen jaar geleden",
                    startMa: 299,
                    endMa: 252,
                    ondertitel: "Supercontinent Pangea en het grote uitsterven",
                    afbeelding: "images/perm.jpg",
                    kleur: "#8c4e32",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#fae9e2"/><path d="M12 44 Q28 14 48 42 Z" fill="#8c4e32"/><path d="M20 42 V28 M28 42 V22 M36 42 V28" stroke="#fae9e2" stroke-width="2.5"/></svg>`,
                    samenvatting: "Alle continenten schoven samen tot Pangea. Aan het einde vond de grootste massa-extinctie ooit plaats door enorme vulkaanuitbarstingen in Siberië.",
                    gebeurtenissen: [
                        "Vorming van het supercontinent Pangea met droge woestijnen in het midden.",
                        "Zoogdierachtige reptielen zoals Dimetrodon heersten op het land.",
                        "Perm-Trias extinctie (252 mln jaar geleden): 95% van het zeeleven stierf uit."
                    ],
                    dieren: [
                        "Dimetrodon — roofdier met groot rugzeil (géén dinosaurus!)",
                        "Gorgonopsid — prehistorische sabeltand-jager lang vóór de katachtigen",
                        "Lystrosaurus — stevige planteneter die de ramp wist te overleven"
                    ],
                    klimaat: "Steeds droger en warmer door uitgestrekte vulkanische gassen aan het einde van het Perm.",
                    nederland: {
                        titel: "Heet woestijnzand boven de steenkool",
                        breedtegraad: "12° Noorderbreedte (woestijngordel)",
                        latDeg: 12,
                        landschap: "De groene moerassen droogden op en Nederland veranderde in een rode zandwoestijn en zoute binnenzee.",
                        sporenVandaag: "Het aardgasveld bij Slochteren zit gevangen in zandsteen uit het Perm!"
                    },
                    klasvraag: "Waarom is een Dimetrodon met zijn rugzeil eigenlijk meer familie van jou dan van een Tyrannosaurus rex?"
                }
            ]
        },
        {
            id: "mesozoicum",
            naam: "Mesozoïcum",
            tijdTekst: "252 – 66 miljoen jaar geleden",
            startMa: 252,
            endMa: 66,
            ondertitel: "Het tijdperk van de dinosaurussen — Trias, Jura en Krijt",
            afbeelding: "images/mesozoicum.jpg",
            kleur: "#c85a32",
            type: "main",
            samenvatting: "Het beroemde Dinosaurustijdperk! Ruim 186 miljoen jaar lang heersten dinosaurussen op het land, vlogen pterosauriërs door de lucht en zwommen grote zeereptielen in warme zeeën.",
            gebeurtenissen: [
                "Begon na de grote Perm-Trias massa-extinctie toen alle continenten nog één blok waren: Pangea.",
                "Dinosaurussen ontwikkelden zich uit archosauriërs en werden de baas op het land.",
                "Pangea brak langzaam in stukken, waardoor de Atlantische Oceaan ontstond.",
                "De eerste vogels ontstonden in het Jura uit kleine gevederde dinosaurussen.",
                "De eerste bloeiende planten (angiospermen) verschenen in het Krijt, samen met bijen.",
                "Eindigde plotseling 66 miljoen jaar geleden door een gigantische meteorietinslag bij Mexico."
            ],
            dieren: [
                "Tyrannosaurus rex — beroemde vleeseter uit het late Krijt",
                "Triceratops — planteneter met drie hoorns en een benig nekschild",
                "Brachiosaurus — gigantische langnekdino (sauropode) uit het Jura",
                "Velociraptor — snelle, gevederde roofdino zo groot als een kalkoen",
                "Mosasaurus — reuzenzeereptiel dat in de Krijtzee bij Maastricht zwom"
            ],
            klimaat: "Over het algemeen heerlijk warm zonder ijskappen op de Noord- en Zuidpool. De zeespiegel lag vaak veel hoger dan nu, waardoor grote delen van Europa onder een ondiepe warme zee stonden.",
            nederland: {
                titel: "Van hete zoutwoestijn tot tropische dinozee",
                breedtegraad: "Van 20° naar 40° Noorderbreedte",
                latDeg: 30,
                landschap: "Nederland bewoog langzaam naar het noorden: eerst een droge woestijn (Trias), daarna ondiepe tropische zeeën (Jura en Krijt) vol schelpen en reuzenzeereptielen.",
                sporenVandaag: "Zoutlagen in Twente, dino-voetsporen bij Winterswijk, Limburgse mergelgrotten en natuurlijk Mosasaurus 'Bèr' in Maastricht!"
            },
            klasvraag: "Veel mensen denken dat T-Rex en Stegosaurus samen vochten. Waarom is dat net zo onmogelijk als dat een T-Rex door jouw schoolplein loopt?",
            subperioden: [
                {
                    id: "trias",
                    naam: "Trias",
                    tijdTekst: "252 – 201 miljoen jaar geleden",
                    startMa: 252,
                    endMa: 201,
                    ondertitel: "Het begin van de dinosaurussen op supercontinent Pangea",
                    afbeelding: "images/trias.jpg",
                    kleur: "#b85d38",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="48" cy="16" r="8" fill="#e09f3e"/><path d="M6 48 Q20 34 34 44 T58 46 L58 58 L6 58 Z" fill="#c85a32"/><path d="M18 46 Q24 38 30 46" stroke="#fffdf8" stroke-width="2.5" fill="none"/></svg>`,
                    samenvatting: "Het Trias volgde op de grootste uitstervingsgolf ooit. Alle continenten zaten aan elkaar vast in Pangea. De eerste dinosaurussen waren nog klein en snel!",
                    gebeurtenissen: [
                        "De allereerste kleine dinosaurussen verschenen, maar archosauriërs en vroege krokodilachtigen waren eerst nog de baas.",
                        "De eerste vliegende reptielen (pterosauriërs) kozen het luchtruim.",
                        "De allereerste echte zoogdieren (klein als een spitsmuis) en schildpadden ontstonden.",
                        "Een nieuwe massa-extinctie aan het einde van het Trias maakte de weg vrij voor enorme dinosaurussen."
                    ],
                    dieren: [
                        "Coelophysis — een van de allereerste, lichtgebouwde vleesetende dinosaurussen",
                        "Plateosaurus — vroege plantenetende dinosaurus op twee achterpoten",
                        "Cynognathus — een harig, zoogdierachtig reptiel",
                        "Tanystropheus — bizar reptiel met een stijve nek langer dan zijn hele lijf"
                    ],
                    klimaat: "Midden op Pangea was het snikheet en kurkdroog met enorme woestijnen en heftige moessonregens langs de kusten.",
                    nederland: {
                        titel: "Zoutwoestijn & voetsporen bij Winterswijk",
                        breedtegraad: "20° Noorderbreedte (zoals nu de Sahara)",
                        latDeg: 20,
                        landschap: "Nederland lag aan de rand van een hete binnenzee die steeds opdroogde, waardoor dikke lagen keukenzout achterbleven.",
                        sporenVandaag: "Het zout onder Hengelo en Veendam komt uit het Trias! In de steengroeve van Winterswijk zijn zelfs echte pootafdrukken van Trias-reptielen gevonden."
                    },
                    klasvraag: "Hoe komt het dat er honderden meters onder Overijssel en Groningen miljoenen tonnen keukenzout liggen?"
                },
                {
                    id: "jura",
                    naam: "Jura",
                    tijdTekst: "201 – 145 miljoen jaar geleden",
                    startMa: 201,
                    endMa: 145,
                    ondertitel: "De tijd van de giganten én de eerste vogel",
                    afbeelding: "images/jura.jpg",
                    kleur: "#3b7a57",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><path d="M12 50 C14 40 22 38 28 38 L34 38 C36 24 38 14 44 12 C48 11 50 14 47 17 C43 19 41 28 40 42 L40 54 L34 54 L34 45 L22 45 L22 54 L16 54 L16 46 C12 47 8 49 6 52 Z" fill="#2f6f4e"/></svg>`,
                    samenvatting: "In het Jura werd Pangea langzaam uit elkaar gescheurd. Het warme, vochtige klimaat zorgde voor dichte naaldbossen en maakte gigantische langnekdinosaurussen mogelijk!",
                    gebeurtenissen: [
                        "Enorme sauropoden (langnekdino's) werden de grootste landdieren die ooit geleefd hebben.",
                        "De allereerste vogel — Archaeopteryx — verscheen in het Laat-Jura (~150 miljoen jaar geleden).",
                        "Pangea brak steeds verder open en nieuwe ondiepe oceanen stroomden ertussen.",
                        "Let op: in het Jura groeiden nog géén bloemen en géén gras — alleen naaldbomen, ginkgo's, palmvarens en varens!"
                    ],
                    dieren: [
                        "Brachiosaurus — gigantische langnekdino van wel 26 meter lang en 13 meter hoog",
                        "Diplodocus — superlange sauropode met een zweepstaart",
                        "Stegosaurus — planteneter met grote beenplaten op zijn rug en 4 stekels op zijn staart",
                        "Allosaurus — gevaarlijke jager van het Jura, lang vóór de T-Rex",
                        "Archaeopteryx — de beroemde oervogel uit het Jura met vleugelveren én tandjes"
                    ],
                    klimaat: "Warm en vochtig zonder ijs op de polen; het hele jaar door groeiden er weelderige bossen van coniferen en varens.",
                    nederland: {
                        titel: "Een warme zee vol spiraalschelpen",
                        breedtegraad: "30° Noorderbreedte (zoals nu Marokko)",
                        latDeg: 30,
                        landschap: "Nederland lag grotendeels onder een warme, ondiepe zee met kleine eilandjes, waar ammonieten en zeereptielen rondzwommen.",
                        sporenVandaag: "In Oost-Nederland (o.a. bij Winterswijk en in diepe aardlagen) zijn fossielen van zeedieren en spiraalvormige ammonieten teruggevonden."
                    },
                    klasvraag: "Wat at een Brachiosaurus van 26 meter lang, als er tijdens het Jura nog helemaal geen gras of bloeiende planten bestonden?"
                },
                {
                    id: "krijt",
                    naam: "Krijt",
                    tijdTekst: "145 – 66 miljoen jaar geleden",
                    startMa: 145,
                    endMa: 66,
                    ondertitel: "Bloemen, T-Rex, Mosasaurus en de grote meteoriet",
                    afbeelding: "images/krijt.jpg",
                    kleur: "#c68b2c",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><path d="M16 48 L48 16" stroke="#c85a32" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="46" r="10" fill="#c68b2c"/><path d="M36 14 L50 14 L50 28" stroke="#e09f3e" stroke-width="3" fill="none"/></svg>`,
                    samenvatting: "Het Krijt was het laatste hoofdstuk van de niet-vogeldinosaurussen. Er verschenen bloemen en bijen, de beroemde T-Rex verscheen op het toneel — tot 66 miljoen jaar geleden een enorme meteoriet insloeg.",
                    gebeurtenissen: [
                        "De eerste bloeiende planten (angiospermen) verschenen en werkten samen met bijen en vlinders.",
                        "De Atlantische Oceaan werd veel breder doordat Amerika en Europa verder uit elkaar dreven.",
                        "Tyrannosaurus rex en Triceratops leefden in het allerlaatste stukje van het Krijt.",
                        "66 miljoen jaar geleden sloeg een meteoriet van 10–15 km breed in bij Yucatán (Mexico).",
                        "De inslag veroorzaakte branden, tsunami's en jarenlange duisternis — alle niet-vogeldinosaurussen stierven uit."
                    ],
                    dieren: [
                        "Tyrannosaurus rex — enorme vleeseter met krachtige kaken",
                        "Triceratops — verdedigde zich met drie hoorns tegen roofdino's",
                        "Mosasaurus — reusachtig zeereptiel van wel 15 meter lang in de Krijtzee",
                        "Pteranodon — vliegend reptiel zonder tanden met 7 meter vleugelwijdte"
                    ],
                    klimaat: "Heet en met een extreem hoge zeespiegel: grote delen van Europa en zelfs Zuid-Limburg lagen onder een warme, heldere kalkzee.",
                    nederland: {
                        titel: "Tropische zee bij Maastricht & de Mosasaurus",
                        breedtegraad: "40° Noorderbreedte (zoals nu Zuid-Spanje)",
                        latDeg: 40,
                        landschap: "Zuid-Limburg lag onder een tropische, heldere zee waarin triljoenen piepkleine kalkalgjes naar de bodem zonken en een dikke laag mergel vormden.",
                        sporenVandaag: "Het witte Krijt in Zuid-Limburg (de Sint-Pietersberg!) gaf dit tijdperk zelfs zijn naam! In 1780 werd daar het fossiel van de beroemde Mosasaurus ontdekt."
                    },
                    klasvraag: "Welke moderne dieren die vandaag buiten in de boom zitten zijn eigenlijk rechtstreekse overlevende dinosaurussen?"
                }
            ]
        },
        {
            id: "kenozoicum",
            naam: "Kenozoïcum",
            tijdTekst: "66 miljoen jaar geleden – heden",
            startMa: 66,
            endMa: 0,
            ondertitel: "Het tijdperk van de zoogdieren, ijstijden en de mens",
            afbeelding: "images/kenozoicum.jpg",
            kleur: "#1d5c63",
            type: "main",
            samenvatting: "Na het verdwijnen van de grote dinosaurussen grepen de kleine zoogdieren hun kans. Ze groeiden uit tot paarden, walvissen, sabeltandtijgers, mammoeten — en uiteindelijk ontstonden ook de mensen!",
            gebeurtenissen: [
                "Kleine overlevende zoogdieren evolueerden in korte tijd tot allerlei nieuwe soorten.",
                "Overlevende dino's met veren groeiden uit tot duizenden soorten moderne vogels.",
                "Uitgestrekte grasvlakten verschenen (ca. 35–25 mln jaar geleden) en zorgden voor kuddes grazers.",
                "Botsende continenten duwden hoge gebergten omhoog, zoals de Alpen en de Himalaya.",
                "In de laatste 2,6 miljoen jaar wisselden strenge ijstijden en warmere perioden elkaar af.",
                "Ongeveer 300.000 jaar geleden verscheen Homo sapiens in Afrika."
            ],
            dieren: [
                "Wolharige mammoet — dikbehaarde ijstijdolifant met gebogen slagtanden",
                "Sabeltandtijger — machtig roofdier met dolkvormige hoektanden",
                "Megalodon — reuzenhaai van wel 15–18 meter lang in prehistorische oceanen",
                "Vroege paardjes (zoals Eohippus) — in het begin niet groter dan een vos!",
                "Mensen en Neanderthalers — slimme tweebenige zoogdieren die vuur en gereedschap maakten"
            ],
            klimaat: "De aarde koelde geleidelijk af; op Antarctica en later de Noordpool groeiden dikke ijskappen. Tijdens ijstijden daalde de zeespiegel wel 120 meter omdat al dat water in gletsjers vastzat.",
            nederland: {
                titel: "Doggerland, mammoeten & onze heuvels",
                breedtegraad: "52° Noorderbreedte (waar we nu wonen)",
                latDeg: 52,
                landschap: "Tijdens de ijstijden was de Noordzee één grote ijzige steppe (Doggerland) waar je van Scheveningen naar Engeland kon lopen! Enorme gletsjers schoven zand en keien uit Scandinavië voor zich uit.",
                sporenVandaag: "De Veluwe, de Utrechtse Heuvelrug en de hunebedkeien in Drenthe zijn door ijstijdgletsjers neergelegd. Noordzeevissers halen nog bijna elke week mammoetbotten in hun netten op!"
            },
            klasvraag: "Hoe kan het dat je vanaf het strand bij Scheveningen tijdens de laatste ijstijd helemaal naar Engeland kon wandelen zonder natte voeten te krijgen?",
            subperioden: [
                {
                    id: "paleogeen",
                    naam: "Paleogeen",
                    tijdTekst: "66 – 23 miljoen jaar geleden",
                    startMa: 66,
                    endMa: 23,
                    ondertitel: "Zoogdieren veroveren de aarde en de zee",
                    afbeelding: "images/paleogeen.jpg",
                    kleur: "#1d5c63",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#e3f0f1"/><ellipse cx="32" cy="36" rx="16" ry="10" fill="#1d5c63"/><circle cx="22" cy="28" r="5" fill="#1d5c63"/><circle cx="44" cy="34" r="4" fill="#e3f0f1"/></svg>`,
                    samenvatting: "Direct na het uitsterven van de dino's grepen kleine zoogdieren hun kans. In korte tijd ontstonden de eerste walvissen, vleermuizen, paardjes en apen!",
                    gebeurtenissen: [
                        "Overlevende vogels en zoogdieren groeiden snel uit tot grote soorten.",
                        "Zelfs de voorouders van walvissen liepen eerst op vier poten het water in.",
                        "Het klimaat begon eerst broeierig warm en koelde later af, waardoor Antarctica bevroor."
                    ],
                    dieren: [
                        "Eohippus — een oerpaardje zo groot als een vos",
                        "Basilosaurus — een slangachtige vroege walvis",
                        "Gastornis — een enorme loopvogel die niet kon vliegen"
                    ],
                    klimaat: "Eerst subtropisch met palmbomen tot ver in het noorden, later langzaam koeler.",
                    nederland: {
                        titel: "Haaien in een warme Noordzee",
                        breedtegraad: "45° Noorderbreedte (zoals nu Zuid-Frankrijk)",
                        latDeg: 45,
                        landschap: "Nederland was meestal bedekt door een warme zee vol haaien en schelpdieren.",
                        sporenVandaag: "Op de stranden van Zeeland (Cadzand en Nieuwvliet) vind je nog steeds miljoenen jaren oude haaientanden!"
                    },
                    klasvraag: "Hoe konden piepkleine zoogdieren zo snel groter worden nadat de dinosaurussen waren verdwenen?"
                },
                {
                    id: "neogeen",
                    naam: "Neogeen",
                    tijdTekst: "23 – 2,6 miljoen jaar geleden",
                    startMa: 23,
                    endMa: 2.6,
                    ondertitel: "Uitgestrekte grasvlakten, Megalodon en vroege mensachtigen",
                    afbeelding: "images/neogeen.jpg",
                    kleur: "#c68b2c",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#fbf2de"/><path d="M16 44 L32 16 L48 44 Z" fill="#c68b2c"/><path d="M22 44 L32 26 L42 44 Z" fill="#fffdf8"/></svg>`,
                    samenvatting: "Het werd koeler en droger, waardoor grote grasvlakten ontstonden. Dat was paradijselijk voor grazers zoals paarden en olifanten — en in zee zwom de reuzenhaai Megalodon!",
                    gebeurtenissen: [
                        "Botsende continenten duwden de Alpen en de Himalaya hoog de lucht in.",
                        "Gras groeide overal op aarde en veranderde het menu van veel dieren.",
                        "In Afrika liepen de eerste mensachtigen rechtop over de savanne."
                    ],
                    dieren: [
                        "Megalodon — gigantische haai van wel 15–18 meter lang",
                        "Australopithecus — een van de vroegste rechtoplopende mensachtigen",
                        "Moderne paarden en vroege neushoorns op de steppe"
                    ],
                    klimaat: "Steeds koeler, met een echte ijskap op Antarctica en meer seizoenen.",
                    nederland: {
                        titel: "Bruinkoolmoerassen & oerzee",
                        breedtegraad: "50° Noorderbreedte",
                        latDeg: 50,
                        landschap: "Zuid-Nederland was een groot rivierengebied met moerasbossen, terwijl het westen onder zee lag.",
                        sporenVandaag: "In de groeven bij Winterswijk en in Limburg en Brabant zijn fossiele walviswervels en Megalodon-tanden ontdekt."
                    },
                    klasvraag: "Waarom was het ontstaan van gras zo belangrijk voor het ontstaan van grote kuddes dieren zoals paarden en bizons?"
                },
                {
                    id: "kwartair",
                    naam: "Kwartair",
                    tijdTekst: "2,6 miljoen jaar geleden – heden",
                    startMa: 2.6,
                    endMa: 0,
                    ondertitel: "IJstijden, mammoeten, Doggerland en wij!",
                    afbeelding: "images/kwartair.jpg",
                    kleur: "#2f6f4e",
                    icoonSvg: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#e4f1ea"/><path d="M14 44 L26 24 L36 38 L44 28 L52 44 Z" fill="#1d5c63"/><path d="M26 24 L31 32 H21 Z" fill="#fffdf8"/></svg>`,
                    samenvatting: "De tijd waarin we zelf leven! Ijstijden en warmere perioden wisselden elkaar af, mammoeten trokken over de toendra en Homo sapiens verspreidde zich over de hele wereld.",
                    gebeurtenissen: [
                        "Dikke gletsjers bedekten tijdens ijstijden grote delen van Noord-Europa.",
                        "Ongeveer 300.000 jaar geleden verscheen de moderne mens (Homo sapiens).",
                        "De laatste ijstijd eindigde zo'n 11.700 jaar geleden en de Noordzee stroomde vol."
                    ],
                    dieren: [
                        "Wolharige mammoet & wolharige neushoorn",
                        "Sabeltandtijger & holenbeer",
                        "Neanderthalers en moderne mensen (Homo sapiens)"
                    ],
                    klimaat: "Afwisselend ijskoude ijstijden en zachte tussenijstijden — en nu een snel opwarmend klimaat.",
                    nederland: {
                        titel: "Doggerland & de Veluwse stuwwallen",
                        breedtegraad: "52° Noorderbreedte (precies hier!)",
                        latDeg: 52,
                        landschap: "Tijdens de ijstijden was de Noordzee droog (Doggerland). Gletsjers duwden zand en keien uit Scandinavië voor zich uit.",
                        sporenVandaag: "De Veluwe, de Utrechtse Heuvelrug, hunebedkeien in Drenthe en opgeviste mammoetbotten uit de Noordzee!"
                    },
                    klasvraag: "Wat zou er met de kaart van Nederland gebeuren als er vandaag opnieuw een grote ijstijd begon?"
                }
            ]
        }
    ];

    // Alle gebeurtenissen op de visuele tijdlijn (oud -> nieuw)
    const TIMELINE_EVENTS = [
        {
            id: "ev_aarde",
            ma: 4600,
            eraId: "precambrium",
            eraLabel: "Hadeïcum (Precambrium)",
            titel: "Vorming van de Aarde",
            tijdTekst: "4,6 miljard jaar geleden",
            icoon: "🌋",
            kleur: "#c85a32",
            beschrijving: "De aarde klontert samen uit stof en steen rond de jonge zon en begint als een gloeiende oceaan van magma.",
            nlNote: null
        },
        {
            id: "ev_maan",
            ma: 4500,
            eraId: "precambrium",
            eraLabel: "Hadeïcum (Precambrium)",
            titel: "Ontstaan van de Maan",
            tijdTekst: "4,5 miljard jaar geleden",
            icoon: "🌒",
            kleur: "#4a5968",
            beschrijving: "Een planeet zo groot als Mars (Theia) botst met de jonge aarde. Uit het rondvliegende puin vormt zich onze maan.",
            nlNote: null
        },
        {
            id: "ev_oceanen",
            ma: 4400,
            eraId: "precambrium",
            eraLabel: "Hadeïcum (Precambrium)",
            titel: "Eerste Oceanen",
            tijdTekst: "4,4 miljard jaar geleden",
            icoon: "🌊",
            kleur: "#1d5c63",
            beschrijving: "De planeet koelt genoeg af zodat waterdamp kan regenen en de allereerste oeroceanen ontstaan.",
            nlNote: null
        },
        {
            id: "ev_leven",
            ma: 3500,
            eraId: "precambrium",
            eraLabel: "Archeïcum (Precambrium)",
            titel: "Allereerste Eencellige Leven",
            tijdTekst: "3,5 miljard jaar geleden",
            icoon: "🦠",
            kleur: "#2f6f4e",
            beschrijving: "In de warme, zuurstofloze oeroceanen verschijnen de eerste microscopische bacteriën en stromatolieten.",
            nlNote: null
        },
        {
            id: "ev_zuurstof",
            ma: 2400,
            eraId: "precambrium",
            eraLabel: "Proterozoïcum (Precambrium)",
            titel: "Grote Zuurstofcatastrofe",
            tijdTekst: "2,4 miljard jaar geleden",
            icoon: "💨",
            kleur: "#3b8ea5",
            beschrijving: "Cyanobacteriën ontdekken fotosynthese en vullen de atmosfeer met zuurstof — giftig voor oud anaeroob leven, maar levensreddend voor ons!",
            nlNote: null
        },
        {
            id: "ev_meercellig",
            ma: 1500,
            eraId: "precambrium",
            eraLabel: "Proterozoïcum (Precambrium)",
            titel: "Eerste Meercellige Organismen",
            tijdTekst: "1,5 miljard jaar geleden",
            icoon: "🧫",
            kleur: "#4f772d",
            beschrijving: "Losse cellen leren samenwerken met speciale taken. Dit maakt grotere planten en dieren mogelijk.",
            nlNote: null
        },
        {
            id: "ev_cambrium",
            ma: 541,
            eraId: "paleozoicum",
            eraLabel: "Paleozoïcum",
            titel: "Cambrische Explosie",
            tijdTekst: "541 miljoen jaar geleden",
            icoon: "🐚",
            kleur: "#1d5c63",
            beschrijving: "In korte tijd verschijnen bijna alle belangrijke diergroepen in de zee, zoals trilobieten met ogen en pantsers.",
            nlNote: null
        },
        {
            id: "ev_landplanten",
            ma: 470,
            eraId: "paleozoicum",
            eraLabel: "Paleozoïcum",
            titel: "Planten Veroveren het Land",
            tijdTekst: "470 miljoen jaar geleden",
            icoon: "🌿",
            kleur: "#2f6f4e",
            beschrijving: "Kleine mosachtige plantjes kruipen vanuit het water de kale rotsen op en kleuren de continenten langzaam groen.",
            nlNote: null
        },
        {
            id: "ev_carboon",
            ma: 300,
            eraId: "paleozoicum",
            eraLabel: "Paleozoïcum (Carboon)",
            titel: "Tropische Moerasbossen & Reuzeninsecten",
            tijdTekst: "300 miljoen jaar geleden",
            icoon: "🪲",
            kleur: "#3b7a57",
            beschrijving: "Met 35% zuurstof in de lucht vliegen libellen van 70 cm breed (Meganeura) tussen reuzenvarens.",
            nlNote: "Nederland lag op de evenaar — uit deze bossen ontstond de Limburgse steenkool!"
        },
        {
            id: "ev_perm",
            ma: 252,
            eraId: "paleozoicum",
            eraLabel: "Grens Paleozoïcum → Mesozoïcum",
            titel: "De Grootste Massa-Extinctie",
            tijdTekst: "252 miljoen jaar geleden",
            icoon: "🔥",
            kleur: "#9e2a2b",
            beschrijving: "Enorme vulkaanuitbarstingen in Siberië veranderen het klimaat zo sterk dat 95% van het zeeleven uitsterft.",
            nlNote: null
        },
        {
            id: "ev_dinos",
            ma: 230,
            eraId: "mesozoicum",
            eraLabel: "Mesozoïcum (Trias)",
            titel: "Opkomst van de Dinosaurussen",
            tijdTekst: "230 miljoen jaar geleden",
            icoon: "🦎",
            kleur: "#c85a32",
            beschrijving: "Op het droge supercontinent Pangea verschijnen de eerste snelle, kleine dinosaurussen.",
            nlNote: "In het Trias ontstonden de zoutlagen diep onder Twente en Groningen."
        },
        {
            id: "ev_jura",
            ma: 150,
            eraId: "mesozoicum",
            eraLabel: "Mesozoïcum (Jura)",
            titel: "Langnekreuzen & Eerste Vogel",
            tijdTekst: "150 miljoen jaar geleden",
            icoon: "🦕",
            kleur: "#3b7a57",
            beschrijving: "Brachiosaurus en Stegosaurus lopen door naaldbossen, terwijl oervogel Archaeopteryx voor het eerst door de lucht zweeft.",
            nlNote: "Nederland lag onder een warme zee vol spiraalvormige ammonieten."
        },
        {
            id: "ev_meteoriet",
            ma: 66,
            eraId: "kenozoicum",
            eraLabel: "Grens Krijt → Kenozoïcum",
            titel: "De Meteorietinslag",
            tijdTekst: "66 miljoen jaar geleden",
            icoon: "☄️",
            kleur: "#c68b2c",
            beschrijving: "Een rotsblok van 10–15 km slaat in bij Mexico. Alle niet-vogeldinosaurussen sterven uit; zoogdieren grijpen hun kans!",
            nlNote: "In de warme zee bij Maastricht leefde vlak hiervoor de enorme Mosasaurus."
        },
        {
            id: "ev_mens",
            ma: 0.3,
            eraId: "kenozoicum",
            eraLabel: "Kenozoïcum (Kwartair)",
            titel: "Opkomst van de Mensheid",
            tijdTekst: "300.000 jaar geleden",
            icoon: "👣",
            kleur: "#1d5c63",
            beschrijving: "Homo sapiens ontstaat in Afrika, trekt over de wereld en leeft pas in het allerlaatste snippertje tijd.",
            nlNote: "Tijdens de ijstijden liepen mensen en mammoeten over het droge Doggerland (nu de Noordzee)."
        }
    ];

    // Rekenfuncties voor 24-uurs Aardklok en 100m Voetbalveld
    function maToEarthClock(ma) {
        const clampedMa = Math.max(0, Math.min(4600, Number(ma) || 0));
        if (clampedMa === 0) {
            return {
                hours: 24,
                minutes: 0,
                seconds: 0,
                totalSeconds: 86400,
                formatted: "24:00:00",
                angleDeg: 360,
                remainingFromMidnightText: "Nu! Precies middernacht (24:00:00)"
            };
        }
        const totalSeconds = ((4600 - clampedMa) / 4600) * 86400;
        const floored = Math.floor(totalSeconds);
        const hours = Math.floor(floored / 3600);
        const minutes = Math.floor((floored % 3600) / 60);
        const seconds = floored % 60;
        const pad = n => String(n).padStart(2, '0');
        const remaining = 86400 - totalSeconds;

        let remainingFromMidnightText = "";
        if (remaining < 120) {
            remainingFromMidnightText = `Nog maar ${remaining.toFixed(1).replace('.', ',')} seconden voor middernacht!`;
        } else if (remaining < 7200) {
            remainingFromMidnightText = `Nog ${(remaining / 60).toFixed(0)} minuten voor het einde van de dag.`;
        } else {
            remainingFromMidnightText = `Pas ${(totalSeconds / 3600).toFixed(1).replace('.', ',')} uur na het ontstaan van de Aarde.`;
        }

        return {
            hours,
            minutes,
            seconds,
            totalSeconds,
            formatted: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
            angleDeg: (totalSeconds / 86400) * 360,
            remainingFromMidnightText
        };
    }

    function maToFootballField(ma) {
        const clampedMa = Math.max(0, Math.min(4600, Number(ma) || 0));
        const meters = ((4600 - clampedMa) / 4600) * 100;
        const formatted = `${meters.toFixed(2).replace('.', ',')} m`;
        const remainingCm = (100 - meters) * 100;
        let detailText;
        if (clampedMa === 0) {
            detailText = "Op de doellijn van het heden (100,00 m)!";
        } else if (remainingCm < 5) {
            detailText = `Nog maar ${(remainingCm * 10).toFixed(1).replace('.', ',')} millimeter vóór de doellijn!`;
        } else if (remainingCm < 200) {
            detailText = `Nog maar ${remainingCm.toFixed(0)} centimeter vóór de doellijn!`;
        } else {
            detailText = `${formatted} van de 100 meter afgelegd.`;
        }
        return {
            meters,
            formatted,
            detailText
        };
    }

    // Verticale aardlagen voor stratigrafie-opgraving (boven = jong, onder = oud)
    const STRATA_LAYERS = [
        {
            id: "kenozoicum",
            naam: "Laag 1 — Klei & IJstijdzand",
            tijdperkLabel: "Kenozoïcum (0 – 66 mln jaar)",
            diepte: "0 – 40 m diep",
            hardheid: 0, // 0 = zacht (schep direct vrij), 1 = steen (1x hamer), 2 = hard steen (2x hamer)
            beschrijving: "Zacht zand, rivierklei en bevroren toendrabodem. Je kunt hier makkelijk graven met de schep!",
            kleurClass: "stratum-kenozoicum",
            hasKpgBelow: true
        },
        {
            id: "krijt",
            naam: "Laag 2 — Limburgse Kalksteen",
            tijdperkLabel: "Mesozoïcum · Krijt (66 – 145 mln jaar)",
            diepte: "40 – 120 m diep",
            hardheid: 1,
            beschrijving: "Zachte witte tot okergele kalksteen (mergel) uit de tijd van een warme zee en de laatste dino's.",
            kleurClass: "stratum-krijt",
            hasKpgBelow: false
        },
        {
            id: "jura_trias",
            naam: "Laag 3 — Zandsteen & Leisteen",
            tijdperkLabel: "Mesozoïcum · Jura & Trias (145 – 252 mln jaar)",
            diepte: "120 – 260 m diep",
            hardheid: 1,
            beschrijving: "Samengeperst roodbruin woestijnzand en slib van meren waar langnekdino's en oervogels leefden.",
            kleurClass: "stratum-juratrias",
            hasKpgBelow: false
        },
        {
            id: "paleozoicum",
            naam: "Laag 4 — Steenkool & Donkere Schalie",
            tijdperkLabel: "Paleozoïcum (252 – 541 mln jaar)",
            diepte: "260 – 520 m diep",
            hardheid: 2,
            beschrijving: "Kiharde, donkere steenlagen vol samengeperste moerasplanten en oude zeedieren. Stevig hamerwerk nodig!",
            kleurClass: "stratum-paleozoicum",
            hasKpgBelow: false
        },
        {
            id: "precambrium",
            naam: "Laag 5 — Diep Oerbasalt",
            tijdperkLabel: "Precambrium (> 541 mln jaar)",
            diepte: "520 – 1.500+ m diep",
            hardheid: 2,
            beschrijving: "Het oudste en hardste gesteente onder de aardkorst. Alleen piepkleine oerbacteriën lieten hier sporen na.",
            kleurClass: "stratum-precambrium",
            hasKpgBelow: false
        }
    ];

    // 12 unieke fossielen strikt gebonden aan hun juiste stratigrafische laag
    const FOSSILS = [
        {
            id: "mammoet",
            naam: "Mammoet-slagtand",
            icoon: "🦣",
            layerId: "kenozoicum",
            juisteEraId: "kenozoicum",
            eraLabel: "Kenozoïcum (Pleistoceen)",
            ouderdom: "1 miljoen – 20.000 jaar oud",
            beschrijving: "Een zware, gebogen slagtand van een wolharige mammoet die in kuddes over de ijskoude toendra liep.",
            detectiveHint: "Kijk naar de laag: dit fossiel lag helemaal bovenaan in jong ijstijdzand!",
            nlLink: "Vissers op de Noordzee halen regelmatig zulke mammoettanden op uit het verdronken Doggerland.",
            punten: 40
        },
        {
            id: "sabeltand",
            naam: "Sabeltandtijger-schedel",
            icoon: "🐯",
            layerId: "kenozoicum",
            juisteEraId: "kenozoicum",
            eraLabel: "Kenozoïcum (Pleistoceen)",
            ouderdom: "2 miljoen jaar oud",
            beschrijving: "Een indrukwekkende roofdierschedel met twee dolkscherpe hoektanden van bijna 20 centimeter lang.",
            detectiveHint: "Dit is een groot zoogdier en lag boven de aslaag van de meteoriet.",
            nlLink: "In Europa en zelfs bij ons in de buurt jaagden familieleden van de sabeltandkat tot in de ijstijden.",
            punten: 45
        },
        {
            id: "barnsteen",
            naam: "Insect in Barnsteen",
            icoon: "🐜",
            layerId: "kenozoicum",
            juisteEraId: "kenozoicum",
            eraLabel: "Kenozoïcum (Eoceen)",
            ouderdom: "40 miljoen jaar oud",
            beschrijving: "Een piepkleine oermier die miljoenen jaren geleden vastkleefde in boomhars, dat versteende tot goudkleurig barnsteen.",
            detectiveHint: "Het lag in de allerbovenste aardlaag, lang ná het uitsterven van de grote dino's.",
            nlLink: "Barnsteen uit de Oostzee spoelt soms na zware stormen zelfs aan op de Nederlandse Waddeneilanden!",
            punten: 35
        },
        {
            id: "mosasaurus",
            naam: "Mosasaurus-kaak & tand",
            icoon: "🦈",
            layerId: "krijt",
            juisteEraId: "krijt",
            eraLabel: "Mesozoïcum · Krijt",
            ouderdom: "68 miljoen jaar oud",
            beschrijving: "Een vlijmscherpe, kegelvormige tand van een 15 meter lang zeereptiel met een dubbele rij tanden in zijn verhemelte!",
            detectiveHint: "Je vond hem in witte kalksteen vlak ónder de donkere meteoriet-aslaag.",
            nlLink: "De beroemdste Mosasaurus ter wereld werd in 1780 ontdekt in de Sint-Pietersberg bij Maastricht — vernoemd naar de Maas!",
            punten: 55
        },
        {
            id: "trex",
            naam: "Tyrannosaurus rex-tand",
            icoon: "🦖",
            layerId: "krijt",
            juisteEraId: "krijt",
            eraLabel: "Mesozoïcum · Krijt",
            ouderdom: "68 miljoen jaar oud",
            beschrijving: "Een gekartelde vleeseter-tand zo groot als een banaan, gemaakt om botten mee te kraken.",
            detectiveHint: "T-Rex leefde vlak vóór de grote meteorietinslag in het laatste hoofdstuk van de dino's.",
            nlLink: "In Naturalis in Leiden kun je 'Trix' bekijken, een van de meest complete T-Rex skeletten ter wereld.",
            punten: 55
        },
        {
            id: "pterosaurus",
            naam: "Pterosaurus-vleugelbot",
            icoon: "🦅",
            layerId: "krijt",
            juisteEraId: "krijt",
            eraLabel: "Mesozoïcum · Krijt",
            ouderdom: "100 miljoen jaar oud",
            beschrijving: "Een verrassend licht en hol bot van een vliegend reptiel dat hoog boven de zeeën naar vis dook.",
            detectiveHint: "Dit fossiel lag in de lichtgele kalksteen van Laag 2.",
            nlLink: "Boven de tropische zee die ooit over Nederland lag, vlogen zulke visetende pterosauriërs rond.",
            punten: 45
        },
        {
            id: "ammoniet",
            naam: "Spiraalvormige Ammoniet",
            icoon: "🐚",
            layerId: "jura_trias",
            juisteEraId: "jura_trias",
            eraLabel: "Mesozoïcum · Jura & Trias",
            ouderdom: "150 miljoen jaar oud",
            beschrijving: "De prachtig opgerolde schelp van een inktvisachtig zeedier dat met straalaandrijving door de Jura-zeeën zwom.",
            detectiveHint: "Je groef in Laag 3, onder de Krijt-kalksteen maar boven de donkere steenkool.",
            nlLink: "In de Achterhoek en bij Winterswijk worden regelmatig fossiele schelpen en sporen uit de Trias- en Jurazeeën gevonden.",
            punten: 40
        },
        {
            id: "brachiosaurus",
            naam: "Brachiosaurus-wervel",
            icoon: "🦕",
            layerId: "jura_trias",
            juisteEraId: "jura_trias",
            eraLabel: "Mesozoïcum · Jura & Trias",
            ouderdom: "154 miljoen jaar oud",
            beschrijving: "Een gigantisch ruggenwervelbot met holle luchtkamers erin — anders kon deze 26 meter lange reus zijn nek niet tillen!",
            detectiveHint: "Grote sauropoden beleefden hun gouden tijd in het midden van het dinosaurustijdperk (Laag 3).",
            nlLink: "In Naturalis staat een gigantische Brachiosaurus-achtige reus (Plateosaurus/Camarasaurus) die je meteen laat zien hoe hoog 13 meter is.",
            punten: 50
        },
        {
            id: "archaeopteryx",
            naam: "Archaeopteryx-veerafdruk",
            icoon: "🪶",
            layerId: "jura_trias",
            juisteEraId: "jura_trias",
            eraLabel: "Mesozoïcum · Jura & Trias",
            ouderdom: "150 miljoen jaar oud",
            beschrijving: "Een zeldzame afdruk in fijne steen van de beroemde oervogel uit het Laat-Jura: vleugels met echte veren, maar ook klauwtjes en tanden!",
            detectiveHint: "Gevonden in het fijne zand- en leisteen van Laag 3 — de brug tussen dino's en vogels!",
            nlLink: "Zijn beroemdste fossielen komen uit Zuid-Duitsland, toen ook een eilandengroep naast de zee over Nederland.",
            punten: 60
        },
        {
            id: "trilobiet",
            naam: "Trilobiet-pantser",
            icoon: "🪲",
            layerId: "paleozoicum",
            juisteEraId: "paleozoicum",
            eraLabel: "Paleozoïcum",
            ouderdom: "520 miljoen jaar oud",
            beschrijving: "Een oud geleedpotig zeediertje met een driedelig schild en duizenden kleine kristallensjes in zijn ogen.",
            detectiveHint: "Gevonden diep in de donkere schalie van Laag 4 — lang voordat er überhaupt dinosaurussen bestonden!",
            nlLink: "Zwerfstenen uit Scandinavië (die in de ijstijd naar Drenthe zijn geschoven) bevatten soms echte trilobietenfossielen!",
            punten: 50
        },
        {
            id: "reuzenvaren",
            naam: "Reuzenvaren in Steenkool",
            icoon: "🌿",
            layerId: "paleozoicum",
            juisteEraId: "paleozoicum",
            eraLabel: "Paleozoïcum (Carboon)",
            ouderdom: "300 miljoen jaar oud",
            beschrijving: "Een haarscherpe bladafdruk in glanzend zwarte steenkool, afkomstig uit een prehistorisch moerasbos.",
            detectiveHint: "Steenkool vormde zich diep in Laag 4 toen de eerste bossen het land veroverden.",
            nlLink: "Precies zulke varenafdrukken haalden mijnwerkers in Zuid-Limburg vroeger elke dag uit de grond!",
            punten: 45
        },
        {
            id: "stromatoliet",
            naam: "Gelaagde Stromatoliet",
            icoon: "🪨",
            layerId: "precambrium",
            juisteEraId: "precambrium",
            eraLabel: "Precambrium",
            ouderdom: "2.500 miljoen jaar oud",
            beschrijving: "De oudste bekende sporen van leven! Miljarden piepkleine cyanobacteriën bouwden eeuw na eeuw dit laagjesgesteente op.",
            detectiveHint: "Helemaal onderaan in het keiharde oerbasalt van Laag 5 — uit het allereerste begin van de aarde.",
            nlLink: "Dit soort oergesteente ligt bij ons kilometers diep onder de Nederlandse bodem.",
            punten: 65
        },
        {
            id: "dimetrodon",
            naam: "Dimetrodon-rugzeilstekel",
            icoon: "🦎",
            layerId: "paleozoicum",
            juisteEraId: "paleozoicum",
            eraLabel: "Paleozoïcum (Perm)",
            ouderdom: "280 miljoen jaar oud",
            beschrijving: "Een lang, dun ruggenbot uit het beroemde zeil op de rug van een Dimetrodon — handig om snel op te warmen in de zon!",
            detectiveHint: "Deze kwam uit Laag 4: hij leefde in het Perm, nog vóórdat er één echte dinosaurus bestond.",
            nlLink: "Tijdens het leven van Dimetrodon was Nederland een hete woestijn boven de latere Groningse gasbel.",
            punten: 55
        },
        {
            id: "dickinsonia",
            naam: "Dickinsonia-afdruk",
            icoon: "🫧",
            layerId: "precambrium",
            juisteEraId: "precambrium",
            eraLabel: "Precambrium (Ediacarium)",
            ouderdom: "558 miljoen jaar oud",
            beschrijving: "Een geheimzinnige, geribbelde afdruk van een plat zeedier zonder mond, ogen of poten — een van de allereerste grotere dieren op aarde!",
            detectiveHint: "Hij zat helemaal onderin Laag 5, nog ouder dan de eerste trilobieten!",
            nlLink: "De Ediacara-fauna leefde toen het gesteente onder Nederland nog vlak bij de Zuidpool lag.",
            punten: 70
        },
        {
            id: "charnia",
            naam: "Charnia-zeeveer",
            icoon: "🪶",
            layerId: "precambrium",
            juisteEraId: "precambrium",
            eraLabel: "Precambrium (Ediacarium)",
            ouderdom: "560 miljoen jaar oud",
            beschrijving: "Een bladvormig wezen dat op de diepe, donkere zeebodem vastzat. Omdat er geen zonlicht kwam, was het geen plant maar een oerdier!",
            detectiveHint: "Diep in Laag 5 — uit de mysterieuze tijd vlak vóór de Cambrische Explosie.",
            nlLink: "Vergelijkbare oude afdrukken zijn gevonden in Engeland en Rusland, ver onder onze jongere zandlagen.",
            punten: 70
        }
    ];

    // Tijdreis-Overlevingsspel
    const BACKPACK_ITEMS = [
        { id: "zuurstoffles", naam: "Zuurstoffles + Masker", icoon: "🫧", hint: "Voor tijden met bijna geen (of veel te weinig) zuurstof." },
        { id: "uv_pak", naam: "Zon- & UV-schildpak", icoon: "🦺", hint: "Beschermt tegen dodelijke UV-straling als er nog geen ozonlaag is." },
        { id: "waterfles", naam: "Koelpack & Drinkwater", icoon: "🥤", hint: "Helpt tegen extreme woestijnhitte boven de 40 °C." },
        { id: "dikke_jas", naam: "Dikke Pooljas", icoon: "🧥", hint: "Houdt je warm in ijzige toendrawind onder nul." },
        { id: "vuursteen", naam: "Vuursteen & Aansteker", icoon: "🔥", hint: "Handig om een kampvuurtje te maken... tenzij de lucht te veel zuurstof bevat!" },
        { id: "verrekijker", naam: "Verrekijker", icoon: "🔭", hint: "Om roofdieren al van heel ver weg aan te zien komen!" },
        { id: "insectennet", naam: "Stevig Insectennet", icoon: "🕸️", hint: "Handig als er ineens vliegende insecten zo groot als meeuwen rondzoemen." }
    ];

    const SURVIVAL_SCENARIOS = [
        {
            id: "precambrium",
            naam: "Precambrium · 3 miljard jaar geleden",
            tijdTekst: "3.000 miljoen jaar geleden",
            zuurstof: "0,1% (nu 21%)",
            temperatuur: "65 °C",
            daglengte: "15 uur",
            ozonlaag: "GEEN ozonlaag!",
            omgeving: "Gloeiende vulkanen, donkere hete oceaan vol slijmerige bacteriën en dodelijke zonnestraling.",
            besteItems: ["zuurstoffles", "uv_pak", "waterfles"],
            gevaarlijkeItems: ["vuursteen"],
            uitlegPerItem: {
                zuurstoffles: { goed: true, tekst: "Redding! Er is bijna geen vrije zuurstof in de lucht — zonder zuurstofmasker red je het geen minuut." },
                uv_pak: { goed: true, tekst: "Slim! Zonder ozonlaag verbrand je levend door keiharde UV-straling van de zon." },
                waterfles: { goed: true, tekst: "Fijn! Bij 65 °C op de rotskust is koel water onmisbaar." },
                dikke_jas: { goed: false, tekst: "Oef, 65 °C in een dikke pooljas — je krijgt het meteen snikheet!" },
                vuursteen: { goed: false, tekst: "Zonder zuurstof in de lucht kun je niet eens een vuurtje aansteken." },
                verrekijker: { goed: false, tekst: "Er zijn nog geen dieren groter dan een bacterie te zien; je mist vooral bescherming!" },
                insectennet: { goed: false, tekst: "Nog 2,6 miljard jaar te vroeg voor insecten!" }
            }
        },
        {
            id: "carboon",
            naam: "Paleozoïcum · Carboon-moeras",
            tijdTekst: "300 miljoen jaar geleden",
            zuurstof: "35% (extreem hoog!)",
            temperatuur: "26 °C, vochtig",
            daglengte: "22 uur",
            ozonlaag: "Volledig aanwezig",
            omgeving: "Nederland op de evenaar! Reuzenmoeras vol varens, enorme schorpioenen en libellen van 70 cm.",
            besteItems: ["insectennet", "verrekijker", "waterfles"],
            gevaarlijkeItems: ["vuursteen"],
            uitlegPerItem: {
                insectennet: { goed: true, tekst: "Goed meegenomen! Een Meganeura-reuzenlibel van 70 cm zoemt zo voor je neus langs!" },
                verrekijker: { goed: true, tekst: "Handig om tussen de 40 meter hoge boomvarens naar reuzenduizendpoten te speuren." },
                waterfles: { goed: true, tekst: "In dit warme, plakkerige moeras op de evenaar blijf je zo goed gehydrateerd." },
                vuursteen: { goed: false, tekst: "PAS OP! Met 35% zuurstof in de lucht zorgt één vonkje van je vuursteen voor een razendsnelle oerbosbrand!" },
                zuurstoffles: { goed: false, tekst: "Er zit al 35% zuurstof in de lucht — meer dan genoeg om makkelijk te ademen." },
                uv_pak: { goed: false, tekst: "De ozonlaag beschermt je hier al goed; onder het bladerdak is het pak veel te benauwd." },
                dikke_jas: { goed: false, tekst: "Op de tropische evenaar heb je echt geen dikke winterjas nodig!" }
            }
        },
        {
            id: "trias",
            naam: "Mesozoïcum · Trias Pangea-woestijn",
            tijdTekst: "230 miljoen jaar geleden",
            zuurstof: "16% (ijler dan nu)",
            temperatuur: "42 °C in de schaduw",
            daglengte: "22,5 uur",
            ozonlaag: "Aanwezig",
            omgeving: "Eindeloze rode zandduinen midden op supercontinent Pangea en het allereerste begin van de dino's.",
            besteItems: ["waterfles", "zuurstoffles", "verrekijker"],
            gevaarlijkeItems: ["dikke_jas"],
            uitlegPerItem: {
                waterfles: { goed: true, tekst: "Levensreddend! In de droge woestijn van Pangea is drinkwater het belangrijkste wat er is." },
                zuurstoffles: { goed: true, tekst: "Slim! Met maar 16% zuurstof voelt ademen alsof je boven op een hoge berg bent." },
                verrekijker: { goed: true, tekst: "Zo vind je vanaf een duin sneller een oase én zie je vroege roofreptielen aankomen." },
                dikke_jas: { goed: false, tekst: "Bij 42 °C in de woestijn bezwijk je bijna in een winterjas!" },
                vuursteen: { goed: false, tekst: "In een snikhete woestijn heb je echt geen kampvuur nodig." },
                uv_pak: { goed: false, tekst: "Een zwaar beschermingspak houdt veel te veel hitte vast in deze woestijn." },
                insectennet: { goed: false, tekst: "In de droge woestijn zijn weinig reuzeninsecten; je hebt vooral water en lucht nodig." }
            }
        },
        {
            id: "krijt",
            naam: "Mesozoïcum · Krijt-kust bij Maastricht",
            tijdTekst: "68 miljoen jaar geleden",
            zuurstof: "23%",
            temperatuur: "30 °C",
            daglengte: "23,5 uur",
            ozonlaag: "Aanwezig",
            omgeving: "Bloeiende planten, warme tropische Krijtzee en gevaarlijke jagers zoals T-Rex en Mosasaurus!",
            besteItems: ["verrekijker", "waterfles", "vuursteen"],
            gevaarlijkeItems: [],
            uitlegPerItem: {
                verrekijker: { goed: true, tekst: "Cruciaal! Je moet een T-Rex op het strand of een Mosasaurus in zee echt op tijd zien aankomen." },
                waterfles: { goed: true, tekst: "Bij 30 °C langs een tropische zee helpt fris water tegen de warmte." },
                vuursteen: { goed: true, tekst: "Slim! Met 23% zuurstof werkt vuur uitstekend om 's nachts hongerige dino's op afstand te houden." },
                zuurstoffles: { goed: false, tekst: "Overbodig gewicht: met 23% zuurstof adem je hier heerlijk vrijuit!" },
                dikke_jas: { goed: false, tekst: "Veel te warm voor de tropische Krijtkust!" },
                uv_pak: { goed: false, tekst: "De ozonlaag is intact, dus je kunt veel sneller rennen zonder dat zware pak." },
                insectennet: { goed: false, tekst: "Een netje tegen kleine Krijt-bijen helpt helaas niets tegen een Mosasaurus!" }
            }
        },
        {
            id: "pleistoceen",
            naam: "Kenozoïcum · IJstijd op Doggerland",
            tijdTekst: "20.000 jaar geleden",
            zuurstof: "21%",
            temperatuur: "-12 °C, gure wind",
            daglengte: "24 uur (bijna als nu)",
            ozonlaag: "Aanwezig",
            omgeving: "De Noordzee staat droog! Bevroren grassteppe met mammoeten, wolharige neushoorns en sabeltandtijgers.",
            besteItems: ["dikke_jas", "vuursteen", "verrekijker"],
            gevaarlijkeItems: [],
            uitlegPerItem: {
                dikke_jas: { goed: true, tekst: "Absoluut nodig! Zonder dikke pooljas bevries je binnen een uur in de ijzige Noordzeewind." },
                vuursteen: { goed: true, tekst: "Onmisbaar om je op te warmen en een veilig kamp te maken in de vrieskou." },
                verrekijker: { goed: true, tekst: "Top! Je spot een kudde mammoeten op grote afstand (en ontwijkt sabeltandtijgers)." },
                waterfles: { goed: false, tekst: "Oeps, je waterfles vriest dicht tot een blok ijs als je geen vuur hebt!" },
                zuurstoffles: { goed: false, tekst: "De lucht is al precies zoals vandaag (21% zuurstof)." },
                uv_pak: { goed: false, tekst: "Een UV-pak houdt de vrieskou van -12 °C helaas niet tegen." },
                insectennet: { goed: false, tekst: "Bij -12 °C zie je hier geen reuzeninsecten vliegen!" }
            }
        }
    ];

    // "Wat als?"-simulator
    const WHAT_IF_SCENARIOS = [
        {
            id: "wi_meteoriet",
            vraag: "Wat als die reuzenmeteoriet 66 miljoen jaar geleden 30 minuten later was aangekomen?",
            context: "Door de draaiing van de aarde had de meteoriet geen ondiepe zwavelrijke kust geraakt, maar een diepe plek in de Stille Oceaan.",
            voorspellingen: [
                "De inslag was net zo dodelijk geweest — de hele aarde werd sowieso één vuurbal.",
                "Waarschijnlijk veel minder stof en zwaveldamp in de lucht, dus misschien leefden er nu nog dinosaurussen!",
                "Dan was de aarde in tweeën gebroken."
            ],
            juisteVoorspelling: 1,
            stappen: [
                "Bij de echte inslag bij Yucatán raakte de rots gesteente vol gips en zwavel, waardoor gigantische wolken de zon jarenlang blokkeerden.",
                "In de diepe oceaan zou het water veel van de klap hebben opgevangen — met een flinke tsunami, maar veel minder verduistering van de zon.",
                "Zonder jarenlange 'inslagwinter' hadden grote dinosaurussen waarschijnlijk overleefd... en waren wij kleine zoogdieren misschien altijd muizenformaat gebleven!"
            ]
        },
        {
            id: "wi_fotosynthese",
            vraag: "Wat als cyanobacteriën in het Precambrium nooit fotosynthese hadden uitgevonden?",
            context: "Vroeger zat er helemaal geen vrije zuurstof in de aardse lucht — alleen stikstof, koolstofdioxide en methaan.",
            voorspellingen: [
                "Dan was alles hetzelfde gebleven, want vissen halen zuurstof uit water, niet uit planten.",
                "Er zou geen ozonlaag zijn gekomen en grote dieren zoals dinosaurussen en mensen zouden nooit zijn ontstaan.",
                "Dan had vulkanische lava vanzelf voor zuurstof gezorgd."
            ],
            juisteVoorspelling: 1,
            stappen: [
                "Zuurstof op aarde komt bijna helemaal van levende wezens die zonlicht vangen (eerst cyanobacteriën, later planten).",
                "Zonder zuurstof geen ozonlaag — het land zou voor altijd verschroeid worden door gevaarlijke UV-straling van de zon.",
                "Zuurstof levert veel meer energie op om te bewegen en te groeien. De aarde was waarschijnlijk een wereld gebleven van alleen maar simpele bacteriën in zee!"
            ]
        },
        {
            id: "wi_pangea",
            vraag: "Wat als het supercontinent Pangea nooit uit elkaar was gebroken?",
            context: "In het Trias lagen Amerika, Afrika, Europa en Azië allemaal als één reuzenpuzzel tegen elkaar aan.",
            voorspellingen: [
                "Dan had het hele binnenland een reusachtige hete woestijn gehad, maar kon je van Brazilië naar Engeland lopen!",
                "Dan was heel de aarde één groot tropisch regenwoud geworden.",
                "Dan zouden er veel meer oceanen ontstaan zijn."
            ],
            juisteVoorspelling: 0,
            stappen: [
                "Zeewind met regen bereikt het midden van een reusachtig continent bijna niet. Het midden van Pangea zou één gigantische, bloedhete woestijn zijn gebleven.",
                "Geen Atlantische Oceaan! Vissen en koralen zouden veel minder verschillende kusten hebben om in te leven.",
                "Omdat dieren nooit gescheiden raakten door zeeën (zoals kangoeroes in Australië), zouden er wereldwijd veel minder verschillende diersoorten zijn ontstaan!"
            ]
        },
        {
            id: "wi_maan",
            vraag: "Wat als onze maan 4,5 miljard jaar geleden nooit was ontstaan?",
            context: "De maan werd geboren uit een gigantische botsing en trekt nu met haar zwaartekracht aan onze oceanen en aardas.",
            voorspellingen: [
                "Alleen 's nachts een beetje donkerder — verder maakt de maan voor het leven niets uit.",
                "Geen sterke getijden (eb en vloed), supersnelle draaiing van de aarde (6-uur dagen!) en woest wankelend klimaat.",
                "Dan hadden we meteen twee zonnen gehad."
            ],
            juisteVoorspelling: 1,
            stappen: [
                "De maan remt onze draaiende aarde al miljarden jaren langzaam af. Zonder maan duurde een dag nu maar 6 tot 10 uur, met gigantische superstormen!",
                "Zonder de maan waren eb en vloed veel zwakker — terwijl getijdenpoeltjes waarschijnlijk de kraamkamer waren voor de eerste landdieren.",
                "Bovendien houdt de maan de schuine stand van de aarde stabiel. Zonder maan zouden de polen wild wiebelen en het klimaat steeds totaal omslaan!"
            ]
        },
        {
            id: "wi_ijstijden",
            vraag: "Wat als er in het Kenozoïcum nooit ijstijden in Europa waren geweest?",
            context: "De laatste 2,6 miljoen jaar schoof landijs vanuit Scandinavië meerdere keren richting Nederland en zakte de Noordzee droog.",
            voorspellingen: [
                "Dan zag Nederland er compleet anders uit: waarschijnlijk geen Utrechtse Heuvelrug, geen Veluwe en geen Drentse keien!",
                "Dan had Nederland bergen zo hoog als de Alpen gehad.",
                "Dan hadden er nooit bossen kunnen groeien."
            ],
            juisteVoorspelling: 0,
            stappen: [
                "De stuwwallen van de Veluwe, de Utrechtse Heuvelrug en de Sallandse Heuvelrug zijn letterlijk opgeduwd door reusachtige ijstong-gletsjers!",
                "Ook de beroemde zwerfkeien waarmee later de hunebedden in Drenthe werden gebouwd, liftte allemaal mee vanuit Scandinavië op het landijs.",
                "En omdat de Noordzee niet droogviel als Doggerland, waren mammoeten en vroege jagers hier veel moeilijker rondgetrokken."
            ]
        }
    ];

    // "Wat was eerder?"-duels
    const EARLIER_DUELS = [
        {
            id: "duel_haai_boom",
            optieA: { naam: "Haaien", icoon: "🦈", ma: 450, tijdTekst: "~450 miljoen jaar geleden (Paleozoïcum)" },
            optieB: { naam: "Bomen op het land", icoon: "🌲", ma: 385, tijdTekst: "~385 miljoen jaar geleden (Paleozoïcum)" },
            winnaar: "A",
            uitleg: "Haaien zwemmen al ongeveer 450 miljoen jaar in de oceanen — ze bestonden dus tientallen miljoenen jaren vóór de allereerste echte bomen op aarde!"
        },
        {
            id: "duel_stego_gras",
            optieA: { naam: "Stegosaurus", icoon: "🦕", ma: 150, tijdTekst: "~150 miljoen jaar geleden (Jura)" },
            optieB: { naam: "Grasvelden", icoon: "🌾", ma: 66, tijdTekst: "~66–55 miljoen jaar geleden (einde Krijt / Kenozoïcum)" },
            winnaar: "A",
            uitleg: "Stegosaurus heeft nooit één sprietje gras gezien! Gras verscheen pas tientallen miljoenen jaren later; hij at varens en naaldbomen."
        },
        {
            id: "duel_piramides_mammoet",
            optieA: { naam: "De Piramides van Gizeh", icoon: "🔺", ma: 0.0045, tijdTekst: "ca. 4.500 jaar geleden (ca. 2550 v.Chr.)" },
            optieB: { naam: "Het uitsterven van de laatste mammoeten", icoon: "🦣", ma: 0.004, tijdTekst: "ca. 4.000 jaar geleden (op eiland Wrangel)" },
            winnaar: "A",
            uitleg: "Ongelofelijk maar waar: toen de Egyptenaren al stenen piramides bouwden, leefde er op een afgelegen eiland in het hoge noorden nog een kleine groep wolharige mammoeten!"
        },
        {
            id: "duel_dino_afstand",
            optieA: { naam: "Tijd tussen Stegosaurus en T-Rex", icoon: "🦖", ma: 83, tijdTekst: "ca. 83 miljoen jaar verschil (150 mln → 67 mln)" },
            optieB: { naam: "Tijd tussen T-Rex en jou vandaag", icoon: "🧒", ma: 67, tijdTekst: "ca. 67 miljoen jaar verschil (67 mln → nu)" },
            winnaar: "A",
            uitleg: "Stegosaurus leefde eerder ten opzichte van T-Rex dan wij nu ten opzichte van T-Rex! T-Rex leefde dus dichter bij jouw verjaardag dan bij de Stegosaurus."
        },
        {
            id: "duel_krokodil_dino",
            optieA: { naam: "Voorouders van krokodillen (archosauriërs)", icoon: "🐊", ma: 245, tijdTekst: "~245 miljoen jaar geleden (Vroeg-Trias)" },
            optieB: { naam: "Tyrannosaurus rex", icoon: "🦖", ma: 68, tijdTekst: "~68 miljoen jaar geleden (Laat-Krijt)" },
            winnaar: "A",
            uitleg: "Krokodilachtigen zijn oeroude overlevers uit het Trias — veel ouder dan T-Rex, en ze hebben zelfs de meteorietinslag overleefd!"
        },
        {
            id: "duel_ozon_landplant",
            optieA: { naam: "De Ozonlaag in de lucht", icoon: "🛡️", ma: 600, tijdTekst: "~600 miljoen jaar geleden gevormd" },
            optieB: { naam: "Planten veroveren het land", icoon: "🌿", ma: 470, tijdTekst: "~470 miljoen jaar geleden (Ordovicium)" },
            winnaar: "A",
            uitleg: "Eerst moest de ozonlaag als zonnescherm ontstaan door alle zuurstof van cyanobacteriën; pas daarna konden planten het droge land veilig op!"
        },
        {
            id: "duel_trilobiet_dino",
            optieA: { naam: "Allereerste Trilobieten", icoon: "🪲", ma: 521, tijdTekst: "~521 miljoen jaar geleden (Cambrium)" },
            optieB: { naam: "Allereerste Dinosaurussen", icoon: "🦎", ma: 233, tijdTekst: "~233 miljoen jaar geleden (Trias)" },
            winnaar: "A",
            uitleg: "Trilobieten zwommen al bijna 300 miljoen jaar in de zee voordat er ook maar één kleine dinosaurus op het land rondliep!"
        },
        {
            id: "duel_maan_oceaan",
            optieA: { naam: "De Maan ontstaat", icoon: "🌒", ma: 4500, tijdTekst: "~4,5 miljard jaar geleden" },
            optieB: { naam: "De eerste oceanen op aarde", icoon: "🌊", ma: 4400, tijdTekst: "~4,4 miljard jaar geleden" },
            winnaar: "A",
            uitleg: "De gloeiende botsing waaruit de maan ontstond kwam eerst; daarna koelde het aardoppervlak genoeg af om vloeibare oceanen te vormen."
        },
        {
            id: "duel_bloemen_juradino",
            optieA: { naam: "Brachiosaurus (Jura)", icoon: "🦕", ma: 154, tijdTekst: "~154 miljoen jaar geleden (Jura)" },
            optieB: { naam: "Bloeiende planten & bijen", icoon: "🌺", ma: 130, tijdTekst: "~130 miljoen jaar geleden (Krijt)" },
            winnaar: "A",
            uitleg: "In het Jura waren de bossen helemaal groen van naaldbomen en varens. Bloemen en honingbijen kwamen pas in het Krijt!"
        },
        {
            id: "duel_steenkool_dino",
            optieA: { naam: "De Limburgse steenkoolbossen", icoon: "🪨", ma: 305, tijdTekst: "~305 miljoen jaar geleden (Carboon)" },
            optieB: { naam: "De allereerste vogel (Archaeopteryx)", icoon: "🪶", ma: 150, tijdTekst: "~150 miljoen jaar geleden (Jura)" },
            winnaar: "A",
            uitleg: "De steenkool die diep onder Limburg zit, ontstond ruim 150 miljoen jaar vóór de eerste vogel ooit door de lucht vloog!"
        }
    ];

    // "Ontmasker de Tijdreiziger"-puzzels
    const TIME_TRAVELER_SCENES = [
        {
            id: "scene_jura",
            tijdperk: "Jura (ca. 150 miljoen jaar geleden)",
            situatie: "Je kijkt uit over een vochtig bos vol dinosaurussen en naaldbomen. Welke indringer is stiekem uit een ander tijdperk gekomen?",
            items: [
                { id: "brachio", label: "Brachiosaurus", icoon: "🦕", hint: "Langnekdino uit het Jura" },
                { id: "varen", label: "Boomvarens", icoon: "🌿", hint: "Oude planten zonder bloemen" },
                { id: "bloemen", label: "Kleurrijke Bloemenwei met Bijen", icoon: "🌺", hint: "Zoemende bijen op bloemen" },
                { id: "arch", label: "Oervogel Archaeopteryx", icoon: "🪶", hint: "Zweeft tussen naaldbomen" }
            ],
            fouteId: "bloemen",
            uitleg: "Bingo! Bloeiende planten en echte bijen bestonden nog niet in het Jura — die verschenen pas in het Krijt!"
        },
        {
            id: "scene_carboon",
            tijdperk: "Carboon / Paleozoïcum (ca. 300 miljoen jaar geleden)",
            situatie: "Je waadt door een broeierig tropisch moerasbos in Limburg op de evenaar. Wat hoort hier écht niet thuis?",
            items: [
                { id: "libel", label: "Reuzenlibel Meganeura (70 cm)", icoon: "🪲", hint: "Vliegt door lucht met 35% zuurstof" },
                { id: "trex", label: "Tyrannosaurus rex", icoon: "🦖", hint: "Gigantische vleesetende dino" },
                { id: "paardenstaart", label: "Reuzen-paardenstaarten", icoon: "🎋", hint: "Hoge moerasplanten" },
                { id: "amfibie", label: "Oeramfibie in het water", icoon: "🦎", hint: "Koudbloedig dier bij de oever" }
            ],
            fouteId: "trex",
            uitleg: "Scherp! T-Rex verscheen pas ruim 230 miljoen jaar ná het Carboon in het Krijt. In het Carboon bestonden nog helemaal geen dino's!"
        },
        {
            id: "scene_krijt",
            tijdperk: "Krijt-kust bij Maastricht (ca. 68 miljoen jaar geleden)",
            situatie: "Je staat op een klein eilandje aan de warme tropische zee vol krijtkalk. Wie heeft de verkeerde tijdmachine genomen?",
            items: [
                { id: "mosa", label: "Mosasaurus in de golven", icoon: "🦈", hint: "Groot zeereptiel uit de Krijtzee" },
                { id: "triceratops", label: "Triceratops op de kust", icoon: "🦏", hint: "Drie hoorns en nekschild" },
                { id: "mammoet", label: "Wolharige Mammoet", icoon: "🦣", hint: "Dikke vacht tegen vrieskou" },
                { id: "ptero", label: "Pteranodon in de lucht", icoon: "🦅", hint: "Vliegend reptiel boven zee" }
            ],
            fouteId: "mammoet",
            uitleg: "Gepakt! De wolharige mammoet hoort bij de ijstijden van het Kenozoïcum — niet bij een tropische Krijtzee!"
        },
        {
            id: "scene_trias",
            tijdperk: "Trias (ca. 230 miljoen jaar geleden)",
            situatie: "Je bent op het hete, droge supercontinent Pangea. Welke van deze vier bestaat nu nog helemaal niet?",
            items: [
                { id: "pangea", label: "Eén supercontinent Pangea", icoon: "🗺️", hint: "Alle landen aan elkaar" },
                { id: "coelo", label: "Kleine dino Coelophysis", icoon: "🦎", hint: "Snelle jager op twee poten" },
                { id: "gras", label: "Uitgestrekte graslanden", icoon: "🌾", hint: "Groene grassavanne" },
                { id: "cyno", label: "Zoogdierachtig reptiel", icoon: "🦡", hint: "Voorouder van de zoogdieren" }
            ],
            fouteId: "gras",
            uitleg: "Juist! Gras bestond nog niet in het Trias — dat kwam pas meer dan 150 miljoen jaar later, aan het einde van het Krijt en in het Kenozoïcum."
        },
        {
            id: "scene_precambrium",
            tijdperk: "Precambrium (ca. 2 miljard jaar geleden)",
            situatie: "Je kijkt door een duikbril naar een ondiepe, warme oeroceaan. Welk wezen had hier pas anderhalf miljard jaar later kunnen zwemmen?",
            items: [
                { id: "stroma", label: "Stromatoliet-koepels", icoon: "🪨", hint: "Gebouwd door bacteriën" },
                { id: "cyano", label: "Blauwwieren (cyanobacteriën)", icoon: "🦠", hint: "Maken belletjes zuurstof" },
                { id: "vis", label: "Vissen met kaken en vinnen", icoon: "🐟", hint: "Gewerveld zeedier" },
                { id: "vulkaan", label: "Onderzeese vulkanen", icoon: "🌋", hint: "Stoten gas en lava uit" }
            ],
            fouteId: "vis",
            uitleg: "Top! Vissen met kaken en een ruggengraat ontstonden pas in het Paleozoïcum — in het Precambrium leefde er vooral microscopisch klein spul!"
        },
        {
            id: "scene_ijstijd",
            tijdperk: "IJstijd op Doggerland (ca. 30.000 jaar geleden)",
            situatie: "Een ijskoude wind waait over het droge land tussen Nederland en Engeland. Wie is hier verdwaald in de tijd?",
            items: [
                { id: "sabel", label: "Sabeltandtijger", icoon: "🐯", hint: "Loert tussen het toendragras" },
                { id: "neand", label: "Jagers bij een kampvuur", icoon: "🔥", hint: "Maken stenen werktuigen" },
                { id: "stego", label: "Stegosaurus", icoon: "🦕", hint: "Met rugplaten in de sneeuw" },
                { id: "mammoet2", label: "Wolharige mammoetkudde", icoon: "🦣", hint: "Trekt over de koude vlakte" }
            ],
            fouteId: "stego",
            uitleg: "Helemaal goed! De Stegosaurus leefde in het warme Jura, zo'n 150 miljoen jaar eerder — lang voor de ijstijden!"
        }
    ];

    // Grootte-vergelijker (exacte afmetingen in meters)
    const SIZE_REFERENCES = [
        { id: "kind", naam: "Kind (11 jaar)", lengteM: 1.45, hoogteM: 1.45, svgType: "kid" },
        { id: "fiets", naam: "Fiets", lengteM: 1.8, hoogteM: 1.1, svgType: "bike" },
        { id: "bus", naam: "Schoolbus", lengteM: 12.0, hoogteM: 3.2, svgType: "bus" },
        { id: "school", naam: "School (3 verdiepingen)", lengteM: 14.0, hoogteM: 10.0, svgType: "school" }
    ];

    const SIZE_CREATURES = [
        {
            id: "trilobiet",
            naam: "Trilobiet (grote soort)",
            tijdperk: "Paleozoïcum · 500 mln jaar geleden",
            lengteM: 0.45,
            hoogteM: 0.25,
            feitje: "De meeste trilobieten pasten op je hand, maar grote soorten werden zo lang als een skateboard!",
            svgType: "trilobite",
            kleur: "#4a5968"
        },
        {
            id: "meganeura",
            naam: "Meganeura (reuzenlibel)",
            tijdperk: "Paleozoïcum · Carboon (300 mln)",
            lengteM: 0.70,
            hoogteM: 0.35,
            feitje: "Spanwijdte tot 70 cm — zo groot als een meeuw! Dat lukte alleen omdat er toen 35% zuurstof in de lucht zat.",
            svgType: "dragonfly",
            kleur: "#2f6f4e"
        },
        {
            id: "velociraptor",
            naam: "Velociraptor",
            tijdperk: "Mesozoïcum · Krijt (75 mln)",
            lengteM: 1.8,
            hoogteM: 0.55,
            feitje: "Verrassing! In films is hij reusachtig, maar in het echt kwam hij maar tot aan je knie (formaat kalkoen, mét veren!).",
            svgType: "raptor",
            kleur: "#b85d38"
        },
        {
            id: "mammoet",
            naam: "Wolharige Mammoet",
            tijdperk: "Kenozoïcum · IJstijd (20.000 jaar)",
            lengteM: 5.5,
            hoogteM: 3.4,
            feitje: "Ongeveer even groot als een Afrikaanse olifant, maar met een dikke jas van 1 meter lang haar en gekrulde slagtanden.",
            svgType: "mammoth",
            kleur: "#6b4c35"
        },
        {
            id: "triceratops",
            naam: "Triceratops",
            tijdperk: "Mesozoïcum · Krijt (68 mln)",
            lengteM: 9.0,
            hoogteM: 3.0,
            feitje: "Zo lang als anderhalve auto en zwaarder dan twee olifanten! Alleen zijn kop was al bijna 2,5 meter lang.",
            svgType: "triceratops",
            kleur: "#c68b2c"
        },
        {
            id: "trex",
            naam: "Tyrannosaurus rex",
            tijdperk: "Mesozoïcum · Krijt (68 mln)",
            lengteM: 12.3,
            hoogteM: 4.0,
            feitje: "Net zo lang als een hele schoolbus — en met één hap kon hij meer dan 200 kilo vlees pakken.",
            svgType: "trex",
            kleur: "#c85a32"
        },
        {
            id: "mosasaurus",
            naam: "Mosasaurus (uit Maastricht!)",
            tijdperk: "Mesozoïcum · Krijt (68 mln)",
            lengteM: 15.0,
            hoogteM: 3.0,
            feitje: "Langer dan een stadsbus! Geen dinosaurus, maar een reuzenzeereptiel dat in de Krijtzee boven Zuid-Limburg zwom.",
            svgType: "mosasaurus",
            kleur: "#1d5c63"
        },
        {
            id: "brachiosaurus",
            naam: "Brachiosaurus",
            tijdperk: "Mesozoïcum · Jura (154 mln)",
            lengteM: 25.0,
            hoogteM: 13.0,
            feitje: "Hij keek letterlijk over het dak van een schoolgebouw van drie verdiepingen heen!",
            svgType: "brachiosaurus",
            kleur: "#3b7a57"
        }
    ];

    // 15 Quizvragen verdeeld over alle tijdperken (incl. Precambrium en Nederland)
    const QUIZ_QUESTIONS = [
        {
            era: "precambrium",
            niveau: "basis",
            vraag: "Hoeveel procent van de hele aardgeschiedenis duurt het Precambrium ongeveer?",
            opties: ["Ongeveer 20%", "Ongeveer 50%", "Bijna 88%"],
            juistAntwoord: 2,
            uitleg: "Het Precambrium duurde meer dan 4 miljard jaar (van 4.600 tot 541 miljoen jaar geleden) — bijna 88% van het hele bestaan van de aarde!"
        },
        {
            era: "precambrium",
            niveau: "uitdagend",
            vraag: "Welke piepkleine organismen zorgden 2,4 miljard jaar geleden voor zuurstof in onze lucht?",
            opties: ["Trilobieten", "Cyanobacteriën", "Bloeiende planten"],
            juistAntwoord: 1,
            uitleg: "Cyanobacteriën gebruikten als eersten fotosynthese en bliezen zuurstof de oceaan en de lucht in."
        },
        {
            era: "paleozoicum",
            niveau: "basis",
            vraag: "Waar lag Nederland ongeveer 300 miljoen jaar geleden (tijdens het Carboon), toen onze steenkool ontstond?",
            opties: ["Op de Noordpool", "Precies op de evenaar", "Onder het ijs van Antarctica"],
            juistAntwoord: 1,
            uitleg: "Nederland lag op de evenaar! De tropische moerasbossen die toen groeiden, werden later diep onder Zuid-Limburg samengeperst tot steenkool."
        },
        {
            era: "paleozoicum",
            niveau: "uitdagend",
            vraag: "Wat is het grootste misverstand over een Dimetrodon (met het grote rugzeil)?",
            opties: ["Dat hij onder water leefde", "Dat hij een dinosaurus was", "Dat hij een plant was"],
            juistAntwoord: 1,
            uitleg: "Dimetrodon leefde al in het Paleozoïcum, nog vóór de eerste dino's, en is eigenlijk dichter verwant aan zoogdieren dan aan dinosaurussen!"
        },
        {
            era: "mesozoicum",
            niveau: "basis",
            vraag: "In welk tijdperk leefden de niet-vogeldinosaurussen?",
            opties: ["Kenozoïcum", "Mesozoïcum", "Paleozoïcum"],
            juistAntwoord: 1,
            uitleg: "Het Mesozoïcum (252 tot 66 miljoen jaar geleden) bestaat uit Trias, Jura en Krijt en heet ook wel het Dinosaurustijdperk."
        },
        {
            era: "mesozoicum",
            niveau: "basis",
            vraag: "In welke volgorde kwamen de drie perioden van het Mesozoïcum (van oud naar nieuw)?",
            opties: ["Trias → Jura → Krijt", "Krijt → Jura → Trias", "Jura → Trias → Krijt"],
            juistAntwoord: 0,
            uitleg: "Het begon in het Trias (eerste kleine dino's), daarna het Jura (langnekdino's & eerste vogel) en als laatste het Krijt (T-Rex & bloemen)."
        },
        {
            era: "mesozoicum",
            niveau: "basis",
            vraag: "Hoe heette het ene grote supercontinent waar alle werelddelen tijdens het Trias aan elkaar zaten?",
            opties: ["Doggerland", "Pangea", "Gondwana"],
            juistAntwoord: 1,
            uitleg: "Pangea betekent letterlijk 'alle aarde' — in het Trias kon je dus van Amerika naar Europa en Afrika wandelen!"
        },
        {
            era: "mesozoicum",
            niveau: "uitdagend",
            vraag: "Welke bekende oervogel verscheen ongeveer 150 miljoen jaar geleden tijdens het Jura?",
            opties: ["Velociraptor", "Archaeopteryx", "Pteranodon"],
            juistAntwoord: 1,
            uitleg: "Archaeopteryx leefde in het Laat-Jura en had zowel veren als reptielentandjes en vleugelklauwtjes."
        },
        {
            era: "mesozoicum",
            niveau: "uitdagend",
            vraag: "Wat verscheen pas in het Krijt voor het eerst op aarde?",
            opties: ["Dinosaurussen", "Bloeiende planten (angiospermen)", "Trilobieten"],
            juistAntwoord: 1,
            uitleg: "Bloeiende planten én bijen verschenen pas in het Krijt! Daarvoor waren alle bossen groen zonder bloemen."
        },
        {
            era: "mesozoicum",
            niveau: "basis",
            vraag: "Welk beroemd zeereptiel zwom 68 miljoen jaar geleden in de tropische zee over Zuid-Limburg?",
            opties: ["Mosasaurus", "Triceratops", "Trilobiet"],
            juistAntwoord: 0,
            uitleg: "De Mosasaurus! Zijn eerste beroemde fossiel werd ontdekt bij Maastricht en hij is zelfs vernoemd naar de rivier de Maas."
        },
        {
            era: "mesozoicum",
            niveau: "uitdagend",
            vraag: "Wat bewijst de dunne, donkere aslaag vol iridium van 66 miljoen jaar geleden tussen de aardlagen?",
            opties: ["Een mega-meteorietinslag aan het einde van het Krijt", "Dat mensen toen al vuur maakten", "Dat de ijstijd begon"],
            juistAntwoord: 0,
            uitleg: "Iridium komt bijna alleen van meteorieten. Onder die dunne aslaag liggen dino-fossielen; erboven niet meer!"
        },
        {
            era: "paleozoicum",
            niveau: "uitdagend",
            vraag: "Volgens de stratigrafie (wet van superpositie): waar vind je in ongestoorde aardlagen meestal de OUDSTE fossielen?",
            opties: ["Helemaal bovenaan", "Helemaal diep onderaan", "Overal even oud"],
            juistAntwoord: 1,
            uitleg: "Nieuwe modder en zand stapelen zich steeds bovenop oudere lagen. Wat dieper ligt is dus meestal ouder!"
        },
        {
            era: "kenozoicum",
            niveau: "basis",
            vraag: "Hoe zag de Noordzee eruit tijdens de laatste ijstijden in het Kenozoïcum?",
            opties: ["Het was droog toendraland (Doggerland)", "Het was kokende lava", "Het lag op de evenaar"],
            juistAntwoord: 0,
            uitleg: "Omdat zoveel zeewater vastzat in dikke gletsjers, lag de Noordzee droog als Doggerland — het leefgebied van mammoeten!"
        },
        {
            era: "mesozoicum",
            niveau: "basis",
            vraag: "Hoe groot was een echte Velociraptor ongeveer?",
            opties: ["Zo groot als een schoolbus", "Zo groot als een kalkoen (met veren!)", "Zo groot als een olifant"],
            juistAntwoord: 1,
            uitleg: "In de bioscoop lijkt hij enorm, maar een echte Velociraptor was maar zo'n halve meter hoog (ongeveer zo groot als een kalkoen) en bedekt met veren."
        },
        {
            era: "kenozoicum",
            niveau: "uitdagend",
            vraag: "Als de hele 4,6 miljard jaar van de aarde 1 dag van 24 uur zou zijn, wanneer verschijnen mensen (Homo sapiens) dan?",
            opties: ["Rond 12:00 uur 's middags", "Om 18:00 uur 's avonds", "In de allerlaatste 5,6 seconden vóór middernacht!"],
            juistAntwoord: 2,
            uitleg: "Mensen zijn piepjong op aarde: van de hele 24-uurs klok leven wij pas om 23:59:54!"
        }
    ];

    // 16 Leuke Weetjes
    const FUN_FACTS = [
        "Niet alle dino's leefden tegelijk! Er zit meer tijd tussen Stegosaurus en T-Rex (83 miljoen jaar) dan tussen T-Rex en jouw verjaardag (67 miljoen jaar).",
        "De beroemde Mosasaurus is letterlijk vernoemd naar Nederland: zijn skelet werd gevonden bij Maastricht aan de rivier de Maas ('Mosa' in het Latijn)!",
        "Tijdens het Carboon lag Nederland precies op de evenaar — uit die tropische moerasbossen ontstond alle steenkool in Zuid-Limburg.",
        "De Velociraptor was in het echt maar zo groot als een kalkoen (ongeveer een halve meter hoog) — én had veren!",
        "Tijdens de ijstijden kon je vanaf het strand van Scheveningen over het droge 'Doggerland' helemaal naar Engeland wandelen.",
        "Haaien zwommen al rond in onze oceanen voordat er überhaupt bomen op het land groeiden!",
        "In de tijd van het Carboon zat er 35% zuurstof in de lucht, waardoor reuzenlibellen (Meganeura) wel 70 cm breed werden!",
        "Een dag duurde in de tijd van de dino's maar zo'n 23 uur — en in het Precambrium draaide de aarde nog sneller, met dagen van 15 uur!",
        "De laatste wolharige mammoeten stierven pas 4.000 jaar geleden uit. Toen stonden de piramides in Egypte er al!",
        "Stegosaurus heeft nooit één grassprietje gegeten: gras verscheen pas miljoenen jaren nadat de Stegosaurus was uitgestorven.",
        "Vogels zijn eigenlijk levende dinosaurussen! De merel en de duif op straat zijn verre achterkleinkinderen van kleine gevederde dino's.",
        "Het keukenzout dat onder Overijssel en Groningen wordt opgepompt, ontstond 240 miljoen jaar geleden in het snikhete Trias!",
        "Als de hele 4,6 miljard jaar van de aarde één voetbalveld van 100 meter was, dan staan mensen pas op de allerlaatste 6,5 millimeter!",
        "Onder de dunne donkere meteoriet-aslaag van 66 miljoen jaar geleden vind je wel grote dino's — erboven géén enkele niet-vogeldino meer.",
        "De Brachiosaurus kon wel 13 meter hoog reiken: hoog genoeg om bij een schoolgebouw van drie verdiepingen door het bovenste raam te gluren!",
        "In de steengroeve bij Winterswijk zijn echte pootafdrukken van Trias-reptielen bewaard gebleven in oud modderzand."
    ];

    window.TijdlijnApp.DATA = {
        GLOSSARY,
        ERAS,
        TIMELINE_EVENTS,
        STRATA_LAYERS,
        FOSSILS,
        BACKPACK_ITEMS,
        SURVIVAL_SCENARIOS,
        WHAT_IF_SCENARIOS,
        EARLIER_DUELS,
        TIME_TRAVELER_SCENES,
        SIZE_REFERENCES,
        SIZE_CREATURES,
        QUIZ_QUESTIONS,
        FUN_FACTS,
        maToEarthClock,
        maToFootballField
    };
})();
