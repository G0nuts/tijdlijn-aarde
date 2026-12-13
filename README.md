# Reis door de Tijd — Geologische Tijdperken

Een interactieve, offline-bruikbare educatieve app over 4,6 miljard jaar aardgeschiedenis voor leerlingen van ongeveer 10–12 jaar (en voor klassikaal gebruik op het digibord).

## Pagina's en leerfuncties

1. **Hoofdpagina ([index.html](index.html)) — Ontdek de Tijdperken**
   - Keuzeschakelaar tussen **Oud → Nieuw (Tijdreis)** en **Nieuw → Oud (Aardlagen-volgorde)**
   - **Ondertussen in Nederland**: wat lag er tijdens elk tijdperk op de plek van jouw school (tropisch moeras op de evenaar, Krijtzee bij Maastricht, ijstijd-Doggerland)
   - **Klikbaar woordenboek**: onderstreepte begrippen (zoals *fotosynthese*, *Pangea*, *angiospermen*, *stratigrafie*) tonen direct kindvriendelijke uitleg
   - **Voorleesfunctie** (`speechSynthesis`) in het Nederlands
   - **Verbeterde Quiz** met directe uitleg bij elk antwoord en automatische herkansing voor gemiste vragen

2. **Visuele Tijdlijn ([tijdlijn.html](tijdlijn.html)) — Voel de Diepe Tijd**
   - **Verhaal-schaal**: geïllustreerde mijlpalen van 4,6 miljard jaar geleden tot vandaag
   - **24-uurs Aardklok & 100-meter Voetbalveld**: interactieve schaalomzetter die laat zien dat mensen pas in de laatste 5,6 seconden (laatste 6,5 mm!) verschijnen
   - **Échte Schaal (4600px Lange Scroll)**: voel fysiek hoe enorm het Precambrium (88%) duurt

3. **Virtuele Aardlagen-Opgraving ([opgravingen.html](opgravingen.html)) — Stratigrafie**
   - Verticale dwarsdoorsnede door 5 aardlagen (van zacht ijstijdzand tot oerbasalt) en de klikbare **K-Pg Iridium-aslaag** van 66 miljoen jaar geleden
   - Echte gereedschapkeuze tussen **Schep**, **Hamer**, **Borstel** en **Grondradar**
   - **Fossiel-Detective Lab**: plaats opgegraven fossielen zelf terug in het juiste tijdperk (zonder tijdsdruk tijdens het lezen)

4. **Tijdmachine & Denkspellen ([uitdagingen.html](uitdagingen.html))**
   - **Tijdreis-Overlevingsspel**: bekijk zuurstof, temperatuur, daglengte en ozonlaag en pak 3 voorwerpen om te overleven
   - **"Wat als?"-Simulator**: voorspel en onderzoek het wetenschappelijke vlindereffect
   - **Wat was eerder?**: intuïtiebrekers zoals *Haaien vs. Bomen* en *Piramides vs. Mammoeten*
   - **Ontmasker de Tijdreiziger**: vind de chronologische indringer in elke tijdperkscène
   - **Grootte-vergelijker**: vergelijk prehistorische dieren wiskundig op schaal met een kind, fiets, schoolbus of schoolgebouw

## Klasmodus, Veldboek & Diploma

- **Persoonlijk Paleo-Veldboek (`localStorage`)**: verzamelt verkende tijdperken, opgegraven fossielen en overleefde tijdreizen, met een **printbaar Veldwerk-Diploma**.
- **Klasmodus**: vergroot tekst voor op het digibord en opent per tijdperk een discussievraag voor de klas.
- **Geluidseffecten**: gesynthetiseerd via Web Audio API zonder externe audiobestanden.

## Technische details

Gebouwd met pure **HTML5**, **CSS3** en **Vanilla JavaScript** (classic scripts onder `js/`, geen build-stap en geen backend nodig — werkt zowel direct vanaf schijf als via een lokale webserver).