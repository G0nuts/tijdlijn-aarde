// Gedetailleerde informatie over tijdperken
const tijdperkInfo = {
    kenozoicum: {
        titel: "Kenozoïcum - Het tijdperk van de zoogdieren",
        inhoud: `
            <p>Het Kenozoïcum begon ongeveer 66 miljoen jaar geleden, na het uitsterven van de dinosaurussen en duurt tot op de dag van vandaag. Deze era wordt ook wel het 'Tijdperk van de Zoogdieren' genoemd omdat zoogdieren de dominante dieren werden na het verdwijnen van de dinosaurussen.</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>Zoogdieren werden de dominante diersoort op aarde en evolueerden in vele verschillende vormen</li>
                <li>Moderne vogels ontwikkelden zich uit de overlevende dinosaurussen</li>
                <li>Grasland werd een belangrijk ecosysteem, wat leidde tot de evolutie van grazende dieren</li>
                <li>De eerste mensen (Homo sapiens) verschenen ongeveer 300.000 jaar geleden</li>
                <li>IJstijden kwamen en gingen, wat leidde tot grote veranderingen in ecosystemen</li>
                <li>De continenten bereikten hun huidige posities</li>
            </ul>
            
            <h3>Bekende dieren:</h3>
            <ul>
                <li>Mammoeten en mastodonten - enorme olifantachtigen met dikke vacht</li>
                <li>Sabeltandtijgers - roofdieren met enorme hoektanden</li>
                <li>Reuzenwolven - veel groter dan moderne wolven</li>
                <li>Vroege paarden en olifanten - veel kleiner dan hun moderne familieleden</li>
                <li>Megalodon - een enorme haai, veel groter dan de witte haai van vandaag</li>
                <li>Verschillende mensachtigen zoals Neanderthalers en Homo erectus</li>
            </ul>
            
            <h3>Klimaat en geografie:</h3>
            <p>Tijdens het Kenozoïcum koelde de aarde geleidelijk af. Er ontstonden ijskappen op de polen en er waren verschillende ijstijden. De continenten dreven naar hun huidige posities, wat leidde tot de vorming van bergketens zoals de Alpen en de Himalaya.</p>
        `
    },
    mesozoicum: {
        titel: "Mesozoïcum - Het tijdperk van de dinosaurussen",
        inhoud: `
            <p>Het Mesozoïcum duurde van 252 tot 66 miljoen jaar geleden en wordt onderverdeeld in drie perioden: Trias, Jura en Krijt. Deze era staat bekend als het 'Tijdperk van de Dinosaurussen' omdat deze dieren de dominante landdieren waren gedurende deze tijd.</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>Dinosaurussen werden de dominante landdieren en evolueerden in honderden soorten</li>
                <li>De eerste bloeiende planten (angiospermen) verschenen in het Krijt</li>
                <li>De continenten begonnen uit elkaar te drijven, wat leidde tot de vorming van de Atlantische Oceaan</li>
                <li>Een grote meteorietinslag in wat nu Mexico is markeerde het einde van dit tijdperk</li>
                <li>De eerste vogels evolueerden uit kleine theropode dinosaurussen</li>
                <li>De eerste primitieve zoogdieren verschenen, maar bleven klein en onopvallend</li>
            </ul>
            
            <h3>Bekende dinosaurussen:</h3>
            <ul>
                <li>Tyrannosaurus Rex - een enorme vleesetende dinosaurus uit het late Krijt</li>
                <li>Triceratops - een dinosaurus met drie hoorns en een nekschild</li>
                <li>Stegosaurus - een dinosaurus met platen op zijn rug en stekels op zijn staart</li>
                <li>Brachiosaurus - een enorme langnekdino die planten at</li>
                <li>Velociraptor - een kleine, slimme, gevederde roofdier</li>
                <li>Ankylosaurus - een gepantserde dinosaurus met een knots op zijn staart</li>
            </ul>
            
            <h3>Klimaat en geografie:</h3>
            <p>Het klimaat tijdens het Mesozoïcum was over het algemeen warm, zonder ijskappen op de polen. De zeespiegel was hoger dan nu, waardoor grote delen van de continenten onder water stonden. Aan het begin van het Mesozoïcum waren alle continenten verenigd in het supercontinent Pangea, maar tegen het einde waren ze al ver uit elkaar gedreven.</p>
        `
    },
    krijt: {
        titel: "Krijt - De laatste periode van de dinosaurussen",
        inhoud: `
            <p>Het Krijt was de laatste periode van het Mesozoïcum en duurde van 145 tot 66 miljoen jaar geleden. Het eindigde met een catastrofale meteorietinslag die leidde tot het uitsterven van alle niet-vogeldinosaurussen.</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>De eerste bloeiende planten (angiospermen) verschenen en verspreidden zich snel</li>
                <li>Moderne insectengroepen zoals bijen en vlinders ontwikkelden zich samen met bloeiende planten</li>
                <li>De Atlantische Oceaan werd breder naarmate de continenten verder uit elkaar dreven</li>
                <li>Tyrannosaurus Rex en andere beroemde dinosaurussen leefden in het late Krijt</li>
                <li>Een meteoriet van ongeveer 10-15 km doorsnede sloeg in op wat nu het schiereiland Yucatán in Mexico is</li>
                <li>Deze inslag veroorzaakte wereldwijde bosbranden, tsunami's, aardbevingen en een 'impact winter'</li>
            </ul>
            
            <h3>Bekende dieren uit het Krijt:</h3>
            <ul>
                <li>Tyrannosaurus Rex - misschien wel de beroemdste dinosaurus ooit</li>
                <li>Triceratops - een plantenetende dinosaurus met drie hoorns</li>
                <li>Mosasaurus - een enorm zeereptiel dat in de oceanen leefde</li>
                <li>Pteranodon - een vliegend reptiel met een spanwijdte tot 7 meter</li>
                <li>Archaeopteryx - een van de eerste vogels, met zowel dinosaurus- als vogelkenmerken</li>
            </ul>
            
            <h3>Klimaat en landschap:</h3>
            <p>Het Krijt was een zeer warme periode zonder ijskappen. De zeespiegel was zo hoog dat grote delen van de continenten onder water stonden, waaronder een groot deel van Europa en Noord-Amerika. Er waren ondiepe binnenzeeën met een rijke biodiversiteit. De vegetatie bestond uit naaldbomen, varens en de eerste bloeiende planten.</p>
        `
    },
    jura: {
        titel: "Jura - De tijd van de giganten",
        inhoud: `
            <p>Het Jura was de middelste periode van het Mesozoïcum en duurde van 201 tot 145 miljoen jaar geleden. Het staat bekend om de enorme sauropode dinosaurussen - de grootste landdieren die ooit hebben geleefd.</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>Dinosaurussen bereikten enorme afmetingen, vooral de sauropoden zoals Diplodocus en Brachiosaurus</li>
                <li>De eerste vogels evolueerden, waaronder Archaeopteryx</li>
                <li>Pangea brak verder uit elkaar, waardoor de Tethys Oceaan werd gevormd</li>
                <li>Coniferen (naaldbomen) domineerden de vegetatie, samen met varens en paardenstaarten</li>
                <li>De eerste zoogdieren diversifieerden, maar bleven klein</li>
            </ul>
            
            <h3>Bekende dieren uit het Jura:</h3>
            <ul>
                <li>Diplodocus - een enorme sauropode met een zeer lange nek en staart</li>
                <li>Brachiosaurus - een sauropode die tot 26 meter lang kon worden</li>
                <li>Allosaurus - een grote vleesetende dinosaurus, voorloper van de T-Rex</li>
                <li>Stegosaurus - een gepantserde dinosaurus met platen op zijn rug</li>
                <li>Archaeopteryx - een vroege vogel met tanden en een lange staart</li>
            </ul>
            
            <h3>Klimaat en landschap:</h3>
            <p>Het Jura was warm en vochtig, met dichte bossen van coniferen, varens en paardenstaarten. Er waren geen seizoenen zoals we die nu kennen, omdat het klimaat vrij stabiel was. De continenten waren nog steeds grotendeels met elkaar verbonden, maar begonnen uit elkaar te drijven. Er waren veel ondiepe zeeën en moerassen.</p>
        `
    },
    trias: {
        titel: "Trias - Het begin van de dinosaurussen",
        inhoud: `
            <p>Het Trias was de eerste periode van het Mesozoïcum en duurde van 252 tot 201 miljoen jaar geleden. Het begon na de grootste massa-extinctie in de geschiedenis van de aarde, waarbij ongeveer 95% van alle mariene soorten en 70% van alle landsoorten uitstierven.</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>De eerste dinosaurussen verschenen, maar waren nog klein en niet dominant</li>
                <li>Archosauriërs (voorouders van krokodillen en dinosaurussen) werden de dominante reptielen</li>
                <li>De eerste vliegende reptielen (pterosauriërs) verschenen</li>
                <li>De eerste schildpadden, krokodilachtigen en zoogdierachtige reptielen ontwikkelden zich</li>
                <li>Alle continenten waren verenigd in één supercontinent genaamd Pangea</li>
                <li>Aan het einde van het Trias was er nog een massa-extinctie, die de weg vrijmaakte voor de dominantie van dinosaurussen</li>
            </ul>
            
            <h3>Bekende dieren uit het Trias:</h3>
            <ul>
                <li>Coelophysis - een van de eerste dinosaurussen, klein en lichtgebouwd</li>
                <li>Plateosaurus - een vroege plantenetende dinosaurus</li>
                <li>Cynognathus - een zoogdierachtig reptiel, voorouder van de zoogdieren</li>
                <li>Placerias - een groot, nijlpaardachtig herbivoor reptiel</li>
                <li>Tanystropheus - een vreemd reptiel met een extreem lange nek</li>
            </ul>
            
            <h3>Klimaat en landschap:</h3>
            <p>Het klimaat in het Trias was heet en droog, vooral in het binnenland van Pangea, waar uitgestrekte woestijnen lagen. De kustgebieden waren vochtiger, met coniferen en varens. Omdat alle continenten één landmassa vormden, waren er extreme seizoenen en grote temperatuurverschillen tussen dag en nacht.</p>
        `
    },
    paleozoicum: {
        titel: "Paleozoïcum - Het tijdperk van vroeg leven",
        inhoud: `
            <p>Het Paleozoïcum duurde van 541 tot 252 miljoen jaar geleden en was de tijd waarin het leven zich van de oceaan naar het land verspreidde. Deze lange era zag de ontwikkeling van bijna alle belangrijke diergroepen die we vandaag kennen, behalve vogels en zoogdieren.</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>De eerste vissen ontwikkelden zich en later de eerste gewervelde dieren met kaken</li>
                <li>Planten begonnen het land te koloniseren, gevolgd door geleedpotigen zoals duizendpoten en schorpioenen</li>
                <li>De eerste amfibieën kwamen op het land, gevolgd door de eerste reptielen</li>
                <li>Insecten evolueerden en sommige bereikten enorme afmetingen door het hoge zuurstofgehalte</li>
                <li>Uitgestrekte bossen van primitieve bomen vormden de steenkoollagen die we vandaag gebruiken</li>
                <li>Het Paleozoïcum eindigde met de grootste massa-extinctie ooit (Perm-Trias extinctie), waarbij ongeveer 95% van alle mariene soorten en 70% van alle landsoorten uitstierven</li>
            </ul>
            
            <h3>Bekende dieren:</h3>
            <ul>
                <li>Trilobieten - kleine zeedieren met een hard schild die 270 miljoen jaar lang floreerden</li>
                <li>Dimetrodon - een reptielachtig dier met een grote zeil op zijn rug (geen dinosaurus!)</li>
                <li>Reuzenlibellen - insecten met een spanwijdte tot 70 cm dankzij het hoge zuurstofgehalte</li>
                <li>Anomalocaris - een vreemd uitziend zeeroofdier uit het vroege Paleozoïcum</li>
                <li>Tiktaalik - een vis met pootachtige vinnen die de overgang naar landdieren laat zien</li>
                <li>Meganeura - een reuzenlibel met een spanwijdte van 65 cm</li>
            </ul>
            
            <h3>Klimaat en geografie:</h3>
            <p>Tijdens het Paleozoïcum waren er verschillende ijstijden en warme perioden. De continenten bewogen en botsten, wat leidde tot de vorming van het supercontinent Pangea aan het einde van deze era. De atmosfeer veranderde drastisch, met een toename van zuurstof die de evolutie van grotere dieren mogelijk maakte. In sommige perioden was het zuurstofgehalte veel hoger dan nu, wat leidde tot gigantische insecten en weelderige bossen.</p>
        `
    },
    precambrium: {
        titel: "Precambrium - Het begin van de aarde en het leven",
        inhoud: `
            <p>Het Precambrium is de oudste en langste periode in de geschiedenis van de aarde, die duurde van ongeveer 4.600 miljoen tot 541 miljoen jaar geleden. Deze enorme tijdspanne beslaat meer dan 80% van de totale geschiedenis van onze planeet!</p>
            
            <h3>Belangrijke gebeurtenissen:</h3>
            <ul>
                <li>De vorming van de aarde ongeveer 4,6 miljard jaar geleden</li>
                <li>Het ontstaan van de eerste oceanen en continenten</li>
                <li>De ontwikkeling van de eerste eencellige organismen (ongeveer 3,5 miljard jaar geleden)</li>
                <li>De "Grote Zuurstofcatastrofe" ongeveer 2,4 miljard jaar geleden, toen cyanobacteriën zuurstof begonnen te produceren</li>
                <li>De eerste meercellige organismen verschenen ongeveer 1,5 miljard jaar geleden</li>
                <li>De Ediacara-fauna, de eerste complexe meercellige dieren, verschenen aan het einde van het Precambrium</li>
            </ul>
            
            <h3>Belangrijke ontwikkelingen:</h3>
            <ul>
                <li>Stromatolieten - rotsachtige structuren gebouwd door cyanobacteriën, de oudste fossielen op aarde</li>
                <li>De eerste fotosynthese, waardoor zuurstof in de atmosfeer kwam</li>
                <li>De ontwikkeling van de celkern en andere celorganellen</li>
                <li>De eerste seksuele voortplanting</li>
                <li>De vorming van de ozonlaag, die het leven beschermde tegen schadelijke UV-straling</li>
                <li>Meerdere wereldwijde ijstijden, waaronder perioden waarin de aarde bijna volledig bevroren was ("Snowball Earth")</li>
            </ul>
            
            <h3>Klimaat en geografie:</h3>
            <p>Het klimaat en de geografie van de aarde veranderden dramatisch tijdens het Precambrium. De vroege aarde was extreem heet, met vulkanische activiteit en frequente meteorietinslagen. De atmosfeer bevatte geen zuurstof maar bestond uit methaan, ammoniak en andere gassen. Naarmate het leven evolueerde en zuurstof produceerde, veranderde de atmosfeer geleidelijk. Er waren verschillende perioden van extreme ijstijden en warmere perioden. De continenten vormden zich, braken op en kwamen weer samen in verschillende configuraties.</p>
            
            <h3>Belang voor de geschiedenis van het leven:</h3>
            <p>Hoewel het Precambrium weinig spectaculaire fossielen heeft opgeleverd in vergelijking met latere tijdperken, was het cruciaal voor de ontwikkeling van het leven zoals we dat nu kennen. Alle fundamentele biologische processen en de belangrijkste groepen organismen ontstonden tijdens deze lange periode. Zonder de evolutionaire innovaties van het Precambrium zou complex leven op aarde niet mogelijk zijn geweest.</p>
        `
    }
};

// Quiz vragen
const quizVragen = [
    {
        vraag: "In welk tijdperk leefden de dinosaurussen?",
        opties: ["Kenozoïcum", "Mesozoïcum", "Paleozoïcum"],
        juistAntwoord: 1
    },
    {
        vraag: "Hoeveel miljoen jaar geleden begon het Kenozoïcum?",
        opties: ["66", "252", "541"],
        juistAntwoord: 0
    },
    {
        vraag: "Welke dieren waren dominant in het Kenozoïcum?",
        opties: ["Dinosaurussen", "Zoogdieren", "Trilobieten"],
        juistAntwoord: 1
    },
    {
        vraag: "Wat gebeurde er aan het einde van het Mesozoïcum?",
        opties: ["IJstijd", "Meteorietinslag", "Vulkaanuitbarsting"],
        juistAntwoord: 1
    },
    {
        vraag: "Welk tijdperk is het oudste?",
        opties: ["Kenozoïcum", "Mesozoïcum", "Paleozoïcum"],
        juistAntwoord: 2
    },
    {
        vraag: "In welk tijdperk verschenen de eerste mensen?",
        opties: ["Kenozoïcum", "Mesozoïcum", "Paleozoïcum"],
        juistAntwoord: 0
    },
    {
        vraag: "Welke periode van het Mesozoïcum kwam als eerste?",
        opties: ["Krijt", "Jura", "Trias"],
        juistAntwoord: 2
    },
    {
        vraag: "In welke periode leefde de Tyrannosaurus Rex?",
        opties: ["Trias", "Jura", "Krijt"],
        juistAntwoord: 2
    },
    {
        vraag: "Wat verscheen voor het eerst in het Krijt?",
        opties: ["Dinosaurussen", "Bloeiende planten", "Zoogdieren"],
        juistAntwoord: 1
    },
    {
        vraag: "Welk supercontinent bestond tijdens het Trias?",
        opties: ["Gondwana", "Pangea", "Laurasia"],
        juistAntwoord: 1
    },
    {
        vraag: "Welke dieren waren de grootste tijdens het Jura?",
        opties: ["Vleesetende dinosaurussen", "Sauropoden (langnekdino's)", "Vliegende reptielen"],
        juistAntwoord: 1
    },
    {
        vraag: "Wat veroorzaakte het uitsterven van de dinosaurussen?",
        opties: ["Ziekte", "Klimaatverandering", "Meteorietinslag"],
        juistAntwoord: 2
    }
];

// Leuke weetjes
const leukeWeetjes = [
    "Wist je dat de Tyrannosaurus Rex zo groot was als een schoolbus?",
    "In het Kenozoïcum ontstonden de eerste mensen!",
    "Tijdens het Paleozoïcum kwamen de eerste planten op het land.",
    "De aarde is ongeveer 4,6 miljard jaar oud!",
    "Sommige dinosaurussen hadden veren, net als vogels!",
    "De grootste dinosaurus was de Argentinosaurus, die wel 30 meter lang kon worden!",
    "Tijdens het Mesozoïcum was er geen ijs op de polen van de aarde.",
    "Trilobieten leefden meer dan 270 miljoen jaar op aarde voordat ze uitstierven.",
    "De eerste bloeiende planten verschenen tijdens het Krijt, een periode in het Mesozoïcum.",
    "Mammoeten stierven pas ongeveer 4.000 jaar geleden uit. Dat is nadat de piramides in Egypte werden gebouwd!",
    "De Velociraptor was eigenlijk maar zo groot als een kalkoen, niet zoals in de films!",
    "Tijdens het Carboon, een periode in het Paleozoïcum, waren er libellen met een spanwijdte van 70 cm!",
    "De Brachiosaurus kon zijn kop tot 13 meter hoog tillen, zo hoog als een gebouw van vier verdiepingen!",
    "De meteoriet die de dinosaurussen uitroeide, sloeg in met de kracht van 10 miljard atoombommen!",
    "Niet alle dinosaurussen leefden tegelijkertijd. Er zit meer tijd tussen de Stegosaurus en de T-Rex dan tussen de T-Rex en ons!"
];

// Geluid instellingen
let soundEnabled = true;

// Quiz score
let quizScore = 0;

// DOM elementen
document.addEventListener('DOMContentLoaded', function() {
    // Info knoppen
    const infoButtons = document.querySelectorAll('.info-button');
    const infoPopup = document.getElementById('info-popup');
    const popupTitle = document.getElementById('popup-title');
    const popupContent = document.getElementById('popup-content');
    const closeButtons = document.querySelectorAll('.close-button');
    
    // Quiz elementen
    const quizButton = document.getElementById('quiz-button');
    const quizPopup = document.getElementById('quiz-popup');
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.getElementById('quiz-options');
    const submitAnswer = document.getElementById('submit-answer');
    const quizResult = document.getElementById('quiz-result');
    const quizScoreElement = document.createElement('div');
    quizScoreElement.id = 'quiz-score';
    quizScoreElement.textContent = 'Score: 0 punten';
    quizScoreElement.style.marginTop = '1rem';
    quizScoreElement.style.fontWeight = 'bold';
    quizScoreElement.style.fontSize = '1.2rem';
    quizScoreElement.style.color = 'var(--tertiary-color)';
    
    // Voeg score element toe aan de quiz popup
    document.querySelector('.popup-content').appendChild(quizScoreElement);
    
    // Voeg voortgangsindicator toe
    const quizProgress = document.createElement('div');
    quizProgress.id = 'quiz-progress';
    quizProgress.textContent = 'Vraag 1 van 12';
    quizProgress.style.marginBottom = '1rem';
    quizProgress.style.fontSize = '1rem';
    quizProgress.style.color = 'var(--secondary-color)';
    document.querySelector('#quiz-container').insertBefore(quizProgress, quizQuestion);
    
    // Andere knoppen
    const factsButton = document.getElementById('facts-button');
    const soundToggle = document.getElementById('sound-toggle');
    
    // Event listeners voor info knoppen
    infoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const era = this.getAttribute('data-era');
            popupTitle.textContent = tijdperkInfo[era].titel;
            popupContent.innerHTML = tijdperkInfo[era].inhoud;
            infoPopup.style.display = 'flex';
            speelGeluid('pop');
        });
    });
    
    // Sluit popups
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            infoPopup.style.display = 'none';
            quizPopup.style.display = 'none';
            speelGeluid('click');
        });
    });
    
    // Quiz variabelen
    let huidigeVraagIndex = 0;
    let geselecteerdAntwoord;
    let quizScore = 0;
    let aantalJuisteAntwoorden = 0;
    let quizAfgerond = false;
    
    // Quiz starten
    quizButton.addEventListener('click', function() {
        huidigeVraagIndex = 0;
        quizScore = 0;
        aantalJuisteAntwoorden = 0;
        quizAfgerond = false;
        updateQuizScore();
        toonVraag();
        quizPopup.style.display = 'flex';
        speelGeluid('pop');
    });
    
    // Leuke weetjes tonen
    factsButton.addEventListener('click', function() {
        toonWeetje();
    });
    
    // Geluid aan/uit
    soundToggle.addEventListener('click', function() {
        toggleGeluid();
    });
    
    // Toon vraag
    function toonVraag() {
        // Reset quiz
        quizResult.textContent = '';
        quizResult.className = '';
        geselecteerdAntwoord = null;
        
        // Update voortgang
        quizProgress.textContent = `Vraag ${huidigeVraagIndex + 1} van ${quizVragen.length}`;
        
        // Toon huidige vraag
        const huidigeVraag = quizVragen[huidigeVraagIndex];
        quizQuestion.textContent = huidigeVraag.vraag;
        
        // Toon opties
        quizOptions.innerHTML = '';
        huidigeVraag.opties.forEach((optie, index) => {
            const optieElement = document.createElement('div');
            optieElement.className = 'quiz-option';
            optieElement.textContent = optie;
            optieElement.dataset.index = index;
            
            optieElement.addEventListener('click', function() {
                // Verwijder selectie van andere opties
                document.querySelectorAll('.quiz-option').forEach(el => {
                    el.classList.remove('selected');
                });
                
                // Selecteer deze optie
                this.classList.add('selected');
                geselecteerdAntwoord = parseInt(this.dataset.index);
            });
            
            quizOptions.appendChild(optieElement);
        });
        
        // Pas de tekst van de submit knop aan
        if (huidigeVraagIndex === quizVragen.length - 1) {
            submitAnswer.textContent = 'Afronden';
        } else {
            submitAnswer.textContent = 'Controleer Antwoord';
        }
    }
    
    // Update quiz score
    function updateQuizScore() {
        quizScoreElement.textContent = `Score: ${quizScore} punten`;
    }
    
    // Toon eindresultaat
    function toonEindresultaat() {
        quizProgress.textContent = 'Quiz afgerond!';
        quizQuestion.textContent = `Je hebt ${aantalJuisteAntwoorden} van de ${quizVragen.length} vragen goed beantwoord!`;
        quizOptions.innerHTML = '';
        quizResult.textContent = `Totaalscore: ${quizScore} punten`;
        quizResult.className = 'correct';
        submitAnswer.textContent = 'Opnieuw spelen';
        quizAfgerond = true;
    }
    
    // Controleer antwoord
    submitAnswer.addEventListener('click', function() {
        if (quizAfgerond) {
            // Start de quiz opnieuw
            huidigeVraagIndex = 0;
            quizScore = 0;
            aantalJuisteAntwoorden = 0;
            quizAfgerond = false;
            updateQuizScore();
            toonVraag();
            return;
        }
        
        if (geselecteerdAntwoord === undefined) {
            quizResult.textContent = 'Kies eerst een antwoord!';
            quizResult.className = '';
            return;
        }
        
        const huidigeVraag = quizVragen[huidigeVraagIndex];
        
        if (geselecteerdAntwoord === huidigeVraag.juistAntwoord) {
            quizScore += 10; // Voeg 10 punten toe voor een goed antwoord
            aantalJuisteAntwoorden++;
            updateQuizScore();
            quizResult.textContent = 'Goed gedaan! 🎉 +10 punten';
            quizResult.className = 'correct';
            speelGeluid('success');
        } else {
            quizResult.textContent = `Jammer! Het juiste antwoord was: ${huidigeVraag.opties[huidigeVraag.juistAntwoord]}`;
            quizResult.className = 'incorrect';
            speelGeluid('error');
        }
        
        // Ga naar de volgende vraag na 2 seconden
        setTimeout(function() {
            huidigeVraagIndex++;
            
            if (huidigeVraagIndex < quizVragen.length) {
                toonVraag();
            } else {
                toonEindresultaat();
            }
        }, 2000);
    });
});

// Weetjes functie
function toonWeetje() {
    const weetje = leukeWeetjes[Math.floor(Math.random() * leukeWeetjes.length)];
    alert(weetje);
    speelGeluid('pop');
}

// Geluid functies
function toggleGeluid() {
    soundEnabled = !soundEnabled;
    document.getElementById('sound-toggle').textContent = 
        `Geluid ${soundEnabled ? 'Aan' : 'Uit'}`;
    speelGeluid('click');
}

function speelGeluid(type) {
    if (!soundEnabled && type !== 'click') return;
    
    // Hier zou je echte geluidseffecten kunnen toevoegen
    console.log(`Geluid afgespeeld: ${type}`);
}

// Animaties voor de tijdperken
document.querySelectorAll('.era').forEach(era => {
    era.addEventListener('mouseenter', () => {
        era.style.transform = 'scale(1.03)';
    });
    
    era.addEventListener('mouseleave', () => {
        era.style.transform = 'scale(1)';
    });
}); 