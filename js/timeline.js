(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const DATA = window.TijdlijnApp.DATA;
        const Shared = window.TijdlijnApp.Shared;

        Shared.initPage({
            activePage: 'tijdlijn',
            pageTitle: 'Geologische Tijdlijn',
            pageSubtitle: 'Reis van 4,6 miljard jaar geleden naar nu — en ontdek hoe piepjong de mens eigenlijk is!'
        });

        const tabBtns = document.querySelectorAll('.scale-tab-btn');
        const viewStory = document.getElementById('view-story');
        const viewClock = document.getElementById('view-clock');
        const viewTrueScale = document.getElementById('view-truescale');

        const storyRoot = document.getElementById('story-timeline-root');
        const clockSvg = document.getElementById('earth-clock-svg');
        const fieldSvg = document.getElementById('football-field-svg');
        const clockDigital = document.getElementById('clock-digital');
        const clockRemaining = document.getElementById('clock-remaining');
        const clockMaReadout = document.getElementById('clock-ma-readout');
        const clockEventTitle = document.getElementById('clock-event-title');
        const clockEventDesc = document.getElementById('clock-event-desc');
        const timeScrubber = document.getElementById('time-scrubber');
        const clockMilestones = document.getElementById('clock-milestones');
        const fieldMetersReadout = document.getElementById('field-meters-readout');
        const fieldDetailReadout = document.getElementById('field-detail-readout');

        const trueScaleCanvas = document.getElementById('true-scale-canvas');
        const trueScaleFinish = document.getElementById('true-scale-finish');
        const trueScaleMinimap = document.getElementById('true-scale-minimap');
        const hudMa = document.getElementById('hud-ma');
        const hudEra = document.getElementById('hud-era');
        const hudPct = document.getElementById('hud-pct');
        const hudScale = document.getElementById('hud-scale');
        const jumpPrevBtn = document.getElementById('jump-prev-milestone');
        const jumpNextBtn = document.getElementById('jump-next-milestone');
        const jumpTopBtn = document.getElementById('jump-top-truescale');
        const zoomBtns = document.querySelectorAll('.zoom-chip');

        let activeScale = 'truescale';
        let trueScalePxPerMa = 3; // Standaard: 3 px = 1 mln jaar -> 13.800 px!
        let selectedClockMa = 0.3; // Standaard op de Opkomst van de Mensheid voor het "wow!"-effect

        function formatGapText(gapMa) {
            if (gapMa >= 1000) {
                return `${(gapMa / 1000).toFixed(2).replace('.', ',').replace(',00', '')} miljard jaar verder`;
            }
            if (gapMa >= 10) {
                return `${Math.round(gapMa).toLocaleString('nl-NL')} miljoen jaar verder`;
            }
            return `${gapMa.toFixed(1).replace('.', ',')} miljoen jaar verder`;
        }

        // ------------------------------------------
        // 1. Verhaal-schaal renderen (met eerlijke tussenruimtes!)
        // ------------------------------------------
        function renderStoryTimeline() {
            const eraNames = {
                precambrium: 'Precambrium · 4.600 – 541 miljoen jaar geleden (88% van alle tijd)',
                paleozoicum: 'Paleozoïcum · 541 – 252 miljoen jaar geleden (6,3%)',
                mesozoicum: 'Mesozoïcum · 252 – 66 miljoen jaar geleden (4,0%)',
                kenozoicum: 'Kenozoïcum · 66 miljoen jaar geleden – heden (1,4%)'
            };

            let lastEra = '';
            let prevMa = null;
            const parts = [];

            DATA.TIMELINE_EVENTS.forEach((ev, idx) => {
                if (prevMa !== null) {
                    const gapMa = Math.max(0, prevMa - ev.ma);
                    // Eerlijke lineaire schaal (0,24 px per mln jaar), zodat grote gaten in het Precambrium echt lang voelen
                    const gapHeight = Math.round(Math.max(30, Math.min(264, gapMa * 0.24)));
                    const barPct = Math.max(2, Math.min(100, (gapMa / 1100) * 100));
                    parts.push(`
                        <div class="story-gap" style="height:${gapHeight}px;" aria-label="Tijdsprong van ${Shared.escapeHtml(formatGapText(gapMa))}">
                            <div class="story-gap-pill">
                                <span>⏱ ${Shared.escapeHtml(formatGapText(gapMa))}</span>
                                <span class="story-gap-track"><i style="width:${barPct.toFixed(1)}%;"></i></span>
                            </div>
                        </div>
                    `);
                }

                if (ev.eraId !== lastEra) {
                    lastEra = ev.eraId;
                    parts.push(`<div class="story-era-banner">${Shared.escapeHtml(eraNames[ev.eraId] || ev.eraLabel)}</div>`);
                }

                const side = idx % 2 === 0 ? 'left' : 'right';
                const nlHtml = ev.nlNote
                    ? `<div class="story-nl-badge"><strong>🇳🇱 In Nederland:</strong> ${Shared.renderRichText(ev.nlNote)}</div>`
                    : '';

                parts.push(`
                    <div class="story-event-row ${side}">
                        <div class="story-event-dot" style="border-color:${ev.kleur};"></div>
                        <article class="story-event-card">
                            <div class="story-event-top">
                                <div class="story-event-icon">${ev.icoon}</div>
                                <div>
                                    <div class="story-event-time">${Shared.escapeHtml(ev.tijdTekst)}</div>
                                    <h3 style="margin:0; font-size:1.18rem;">${Shared.escapeHtml(ev.titel)}</h3>
                                </div>
                            </div>
                            <p style="margin:0;">${Shared.renderRichText(ev.beschrijving)}</p>
                            ${nlHtml}
                        </article>
                    </div>
                `);

                prevMa = ev.ma;
            });

            storyRoot.innerHTML = parts.join('');
        }

        // ------------------------------------------
        // 2. 24-uurs Aardklok & 100m Voetbalveld
        // ------------------------------------------
        function polarToCartesian(cx, cy, r, angleDeg) {
            const rad = ((angleDeg - 90) * Math.PI) / 180;
            return {
                x: cx + r * Math.cos(rad),
                y: cy + r * Math.sin(rad)
            };
        }

        function describeWedge(cx, cy, r, startAngle, endAngle) {
            const start = polarToCartesian(cx, cy, r, startAngle);
            const end = polarToCartesian(cx, cy, r, endAngle);
            const diff = endAngle - startAngle;
            const largeArc = diff > 180 ? 1 : 0;
            return [
                `M ${cx} ${cy}`,
                `L ${start.x.toFixed(2)} ${start.y.toFixed(2)}`,
                `A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
                'Z'
            ].join(' ');
        }

        function formatMaLabel(ma) {
            if (ma <= 0.005) return 'Heden (0 jaar geleden)';
            if (ma < 1) {
                const duizenden = Math.round(ma * 1000);
                return `${duizenden.toLocaleString('nl-NL')}.000 jaar geleden`;
            }
            if (ma >= 1000) {
                return `${(ma / 1000).toFixed(2).replace('.', ',')} miljard jaar geleden`;
            }
            return `${Math.round(ma).toLocaleString('nl-NL')} miljoen jaar geleden`;
        }

        function formatShortMa(ma) {
            if (ma === 0) return 'Nu';
            if (ma >= 1000) {
                const val = ma / 1000;
                return `${Number.isInteger(val) ? val : val.toFixed(1).replace('.', ',')} mld`;
            }
            return `${ma} mln`;
        }

        function getEraNameForMa(ma) {
            if (ma > 541) return 'Precambrium';
            if (ma > 252) return 'Paleozoïcum';
            if (ma > 66) return 'Mesozoïcum (Dino-tijdperk)';
            return 'Kenozoïcum (Zoogdieren & Mens)';
        }

        function buildClockStaticAndUpdate(ma) {
            const cx = 160;
            const cy = 160;
            const r = 122;
            const clock = DATA.maToEarthClock(ma);
            const field = DATA.maToFootballField(ma);

            // Exacte sectorhoeken op 24-uurs schaal
            const degPreEnd = ((4600 - 541) / 4600) * 360;   // ~317.66°
            const degPalEnd = ((4600 - 252) / 4600) * 360;   // ~340.28°
            const degMesEnd = ((4600 - 66) / 4600) * 360;    // ~354.83°

            const handEnd = polarToCartesian(cx, cy, 102, clock.angleDeg);

            const ticks = [
                { deg: 0, label: '00:00' },
                { deg: 90, label: '06:00' },
                { deg: 180, label: '12:00' },
                { deg: 270, label: '18:00' }
            ].map(t => {
                const inner = polarToCartesian(cx, cy, r - 6, t.deg);
                const outer = polarToCartesian(cx, cy, r + 4, t.deg);
                const lbl = polarToCartesian(cx, cy, r + 20, t.deg);
                return `
                    <line x1="${inner.x}" y1="${inner.y}" x2="${outer.x}" y2="${outer.y}" stroke="#1a2530" stroke-width="2.5"/>
                    <text x="${lbl.x}" y="${lbl.y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#1a2530">${t.label}</text>
                `;
            }).join('');

            clockSvg.innerHTML = `
                <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ebe4d4" stroke="#1a2530" stroke-width="2"/>
                <path d="${describeWedge(cx, cy, r, 0, degPreEnd)}" fill="#b7c6d4" opacity="0.88"/>
                <path d="${describeWedge(cx, cy, r, degPreEnd, degPalEnd)}" fill="#529471"/>
                <path d="${describeWedge(cx, cy, r, degPalEnd, degMesEnd)}" fill="#d97248"/>
                <path d="${describeWedge(cx, cy, r, degMesEnd, 359.99)}" fill="#1d5c63"/>
                <circle cx="${cx}" cy="${cy}" r="58" fill="#fffdf8" opacity="0.92"/>
                ${ticks}
                <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="11" font-weight="800" fill="#4a5968">AARDKLOK</text>
                <text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#1d5c63">${Shared.escapeHtml(getEraNameForMa(ma).split(' ')[0])}</text>
                <line x1="${cx}" y1="${cy}" x2="${handEnd.x.toFixed(1)}" y2="${handEnd.y.toFixed(1)}" stroke="#c85a32" stroke-width="4.5" stroke-linecap="round"/>
                <circle cx="${cx}" cy="${cy}" r="7" fill="#1a2530"/>
            `;

            // Echt FIFA-proportioneel Voetbalveld: 100 m × 68 m (1 m = 8 SVG-eenheden -> 800 × 544!)
            const u = 8; // 8 eenheden per meter
            const fieldLeft = 60;
            const fieldWidth = 100 * u;  // 800 (100 m)
            const fieldTop = 44;
            const fieldHeight = 68 * u;  // 544 (68 m)
            const fieldMidY = fieldTop + fieldHeight / 2;
            const fieldRight = fieldLeft + fieldWidth;
            const fieldBottom = fieldTop + fieldHeight;
            const markerX = fieldLeft + (field.meters / 100) * fieldWidth;

            // 10 maaibanen van elk 10 meter breed
            const stripes = Array.from({ length: 10 }, (_, i) => {
                const x = fieldLeft + i * (10 * u);
                const fill = i % 2 === 0 ? '#3f8f56' : '#357f4b';
                return `<rect x="${x}" y="${fieldTop}" width="${10 * u}" height="${fieldHeight}" fill="${fill}"/>`;
            }).join('');

            // Echte FIFA-afmetingen (in SVG-eenheden)
            const penDepth = 16.5 * u;     // 132
            const penHalfH = (40.32 / 2) * u; // 161.3
            const goalAreaDepth = 5.5 * u; // 44
            const goalAreaHalfH = (18.32 / 2) * u; // 73.3
            const penSpotDist = 11 * u;    // 88
            const centerR = 9.15 * u;      // 73.2
            const goalHalfH = (7.32 / 2) * u; // 29.3
            const goalDepth = 2.44 * u;    // 19.5
            const cornerR = 1.6 * u;       // iets groter zodat het mooi zichtbaar is

            // Strafschopbogen (buiten het strafschopgebied, exact vanuit penaltystip)
            const arcOffset = Math.sqrt(centerR * centerR - (penDepth - penSpotDist) * (penDepth - penSpotDist));
            const leftArcTopY = fieldMidY - arcOffset;
            const leftArcBotY = fieldMidY + arcOffset;
            const leftArcX = fieldLeft + penDepth;
            const rightArcX = fieldRight - penDepth;

            // Meterlijnen (elke 10 m)
            const meterLines = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(m => {
                const x = fieldLeft + (m / 100) * fieldWidth;
                const isMajor = m % 20 === 0 || m === 50;
                return `
                    <line x1="${x}" y1="${fieldTop}" x2="${x}" y2="${fieldBottom}" stroke="rgba(255,255,255,${isMajor ? '0.48' : '0.20'})" stroke-width="${isMajor ? '1.5' : '1'}" stroke-dasharray="${m === 0 || m === 50 || m === 100 ? 'none' : '6 6'}"/>
                    <text x="${x}" y="${fieldBottom + 44}" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">${m} m</text>
                `;
            }).join('');

            // Proportionele tijdbalk direct onder de zijlijn (88,24% Pre · 6,28% Pal · 4,04% Mes · 1,43% Ken)
            const eraBarY = fieldBottom + 10;
            const wPre = fieldWidth * ((4600 - 541) / 4600);
            const wPal = fieldWidth * ((541 - 252) / 4600);
            const wMes = fieldWidth * ((252 - 66) / 4600);
            const wKen = fieldWidth * (66 / 4600);

            const eraStrip = `
                <rect x="${fieldLeft}" y="${eraBarY}" width="${wPre.toFixed(1)}" height="12" fill="#354f6e" rx="3"/>
                <rect x="${(fieldLeft + wPre).toFixed(1)}" y="${eraBarY}" width="${wPal.toFixed(1)}" height="12" fill="#2f6f4e"/>
                <rect x="${(fieldLeft + wPre + wPal).toFixed(1)}" y="${eraBarY}" width="${wMes.toFixed(1)}" height="12" fill="#c85a32"/>
                <rect x="${(fieldLeft + wPre + wPal + wMes).toFixed(1)}" y="${eraBarY}" width="${wKen.toFixed(1)}" height="12" fill="#1d5c63" rx="3"/>
            `;

            const pillW = 96;
            const pillX = Math.max(fieldLeft, Math.min(fieldRight - pillW, markerX - pillW / 2));

            fieldSvg.innerHTML = `
                <!-- Donkergroene buitenrand om het veld -->
                <rect x="${fieldLeft - 24}" y="${fieldTop - 16}" width="${fieldWidth + 48}" height="${fieldHeight + 32}" rx="12" fill="#2a683e"/>
                ${stripes}
                <!-- Subtiele meterhulplijnen -->
                ${meterLines}
                <!-- Buitenlijnen & middenlijn -->
                <rect x="${fieldLeft}" y="${fieldTop}" width="${fieldWidth}" height="${fieldHeight}" fill="none" stroke="#fffdf8" stroke-width="3.5"/>
                <line x1="${fieldLeft + fieldWidth / 2}" y1="${fieldTop}" x2="${fieldLeft + fieldWidth / 2}" y2="${fieldBottom}" stroke="#fffdf8" stroke-width="3"/>
                <circle cx="${fieldLeft + fieldWidth / 2}" cy="${fieldMidY}" r="${centerR}" fill="none" stroke="#fffdf8" stroke-width="3"/>
                <circle cx="${fieldLeft + fieldWidth / 2}" cy="${fieldMidY}" r="5" fill="#fffdf8"/>
                <!-- Hoekbogen -->
                <path d="M ${fieldLeft} ${fieldTop + cornerR} A ${cornerR} ${cornerR} 0 0 0 ${fieldLeft + cornerR} ${fieldTop}" fill="none" stroke="#fffdf8" stroke-width="2.5"/>
                <path d="M ${fieldRight - cornerR} ${fieldTop} A ${cornerR} ${cornerR} 0 0 0 ${fieldRight} ${fieldTop + cornerR}" fill="none" stroke="#fffdf8" stroke-width="2.5"/>
                <path d="M ${fieldLeft + cornerR} ${fieldBottom} A ${cornerR} ${cornerR} 0 0 0 ${fieldLeft} ${fieldBottom - cornerR}" fill="none" stroke="#fffdf8" stroke-width="2.5"/>
                <path d="M ${fieldRight} ${fieldBottom - cornerR} A ${cornerR} ${cornerR} 0 0 0 ${fieldRight - cornerR} ${fieldBottom}" fill="none" stroke="#fffdf8" stroke-width="2.5"/>
                <!-- Linker strafschopgebied, doelgebied, penaltystip & boog -->
                <rect x="${fieldLeft}" y="${fieldMidY - penHalfH}" width="${penDepth}" height="${penHalfH * 2}" fill="none" stroke="#fffdf8" stroke-width="3"/>
                <rect x="${fieldLeft}" y="${fieldMidY - goalAreaHalfH}" width="${goalAreaDepth}" height="${goalAreaHalfH * 2}" fill="none" stroke="#fffdf8" stroke-width="2.8"/>
                <circle cx="${fieldLeft + penSpotDist}" cy="${fieldMidY}" r="4.5" fill="#fffdf8"/>
                <path d="M ${leftArcX} ${leftArcTopY.toFixed(1)} A ${centerR} ${centerR} 0 0 1 ${leftArcX} ${leftArcBotY.toFixed(1)}" fill="none" stroke="#fffdf8" stroke-width="2.8"/>
                <!-- Rechter strafschopgebied, doelgebied, penaltystip & boog -->
                <rect x="${fieldRight - penDepth}" y="${fieldMidY - penHalfH}" width="${penDepth}" height="${penHalfH * 2}" fill="none" stroke="#fffdf8" stroke-width="3"/>
                <rect x="${fieldRight - goalAreaDepth}" y="${fieldMidY - goalAreaHalfH}" width="${goalAreaDepth}" height="${goalAreaHalfH * 2}" fill="none" stroke="#fffdf8" stroke-width="2.8"/>
                <circle cx="${fieldRight - penSpotDist}" cy="${fieldMidY}" r="4.5" fill="#fffdf8"/>
                <path d="M ${rightArcX} ${leftArcTopY.toFixed(1)} A ${centerR} ${centerR} 0 0 0 ${rightArcX} ${leftArcBotY.toFixed(1)}" fill="none" stroke="#fffdf8" stroke-width="2.8"/>
                <!-- Doelen -->
                <rect x="${fieldLeft - goalDepth}" y="${fieldMidY - goalHalfH}" width="${goalDepth}" height="${goalHalfH * 2}" fill="rgba(255,253,248,0.28)" stroke="#fffdf8" stroke-width="3"/>
                <rect x="${fieldRight}" y="${fieldMidY - goalHalfH}" width="${goalDepth}" height="${goalHalfH * 2}" fill="rgba(255,253,248,0.28)" stroke="#fffdf8" stroke-width="3"/>
                <!-- Tijdperken-balk -->
                ${eraStrip}
                <!-- Actieve positie-indicator -->
                <line x1="${markerX.toFixed(1)}" y1="${fieldTop - 16}" x2="${markerX.toFixed(1)}" y2="${eraBarY + 13}" stroke="#f8d675" stroke-width="4.5"/>
                <rect x="${pillX.toFixed(1)}" y="4" width="${pillW}" height="28" rx="14" fill="#c85a32"/>
                <text x="${(pillX + pillW / 2).toFixed(1)}" y="23" text-anchor="middle" font-size="15" font-weight="800" fill="#fffdf8">${Shared.escapeHtml(field.formatted)}</text>
                <circle cx="${markerX.toFixed(1)}" cy="${fieldMidY}" r="14" fill="#c85a32" stroke="#fffdf8" stroke-width="4"/>
            `;

            clockDigital.textContent = clock.formatted;
            clockRemaining.textContent = clock.remainingFromMidnightText;
            clockMaReadout.textContent = `${formatMaLabel(ma)} · ${getEraNameForMa(ma)}`;
            fieldMetersReadout.textContent = `Positie op veld: ${field.formatted} van 100 m`;
            fieldDetailReadout.textContent = field.detailText;

            let legendEl = document.getElementById('clock-era-legend');
            if (!legendEl) {
                legendEl = document.createElement('div');
                legendEl.id = 'clock-era-legend';
                legendEl.style.cssText = 'display:flex; flex-wrap:wrap; justify-content:center; gap:0.45rem; margin-top:0.85rem; font-size:0.78rem; font-weight:700;';
                legendEl.innerHTML = `
                    <span style="display:inline-flex;align-items:center;gap:0.25rem;"><i style="width:10px;height:10px;border-radius:3px;background:#b7c6d4;display:inline-block;"></i>Precambrium</span>
                    <span style="display:inline-flex;align-items:center;gap:0.25rem;"><i style="width:10px;height:10px;border-radius:3px;background:#529471;display:inline-block;"></i>Paleozoïcum</span>
                    <span style="display:inline-flex;align-items:center;gap:0.25rem;"><i style="width:10px;height:10px;border-radius:3px;background:#d97248;display:inline-block;"></i>Mesozoïcum</span>
                    <span style="display:inline-flex;align-items:center;gap:0.25rem;"><i style="width:10px;height:10px;border-radius:3px;background:#1d5c63;display:inline-block;"></i>Kenozoïcum</span>
                `;
                clockMaReadout.insertAdjacentElement('afterend', legendEl);
            }
        }

        // Niet-lineaire tijdschuifbalk: 0..780 = 4600..100 Ma, 780..1000 = 100..0 Ma (fijne zoom voor dino's & mens!)
        function sliderToMa(val) {
            const v = Math.max(0, Math.min(1000, Number(val)));
            if (v <= 780) {
                return 4600 - (v / 780) * 4500;
            }
            const raw = 100 - ((v - 780) / 220) * 100;
            return raw < 0.05 ? 0 : Math.round(raw * 10) / 10;
        }

        function maToSlider(ma) {
            const clamped = Math.max(0, Math.min(4600, Number(ma)));
            if (clamped >= 100) {
                return Math.round(((4600 - clamped) / 4500) * 780);
            }
            return Math.round(780 + ((100 - clamped) / 100) * 220);
        }

        function selectClockMilestone(ma, customTitle, customDesc) {
            selectedClockMa = ma;
            timeScrubber.value = String(maToSlider(ma));

            // Vind dichtstbijzijnde mijlpaal als er geen custom tekst is
            const matched = DATA.TIMELINE_EVENTS.find(e => Math.abs(e.ma - ma) < (ma <= 5 ? 0.45 : 2));
            if (customTitle) {
                clockEventTitle.textContent = customTitle;
                clockEventDesc.innerHTML = Shared.renderRichText(customDesc);
            } else if (matched) {
                clockEventTitle.textContent = `${matched.icoon} ${matched.titel} (${matched.tijdTekst})`;
                clockEventDesc.innerHTML = Shared.renderRichText(matched.beschrijving);
            } else {
                clockEventTitle.textContent = `🕰️ ${formatMaLabel(ma)}`;
                clockEventDesc.textContent = `Je bekijkt dit moment in het ${getEraNameForMa(ma)}. Klik op een van de mijlpaalknoppen hieronder om direct te springen!`;
            }

            clockMilestones.querySelectorAll('.milestone-pill').forEach(btn => {
                const btnMa = Number(btn.dataset.ma);
                btn.classList.toggle('active', Math.abs(btnMa - ma) < 0.05);
            });

            buildClockStaticAndUpdate(ma);
        }

        function initClockControls() {
            const quickEvents = [
                DATA.TIMELINE_EVENTS[0],  // 4600
                DATA.TIMELINE_EVENTS[3],  // 3500
                DATA.TIMELINE_EVENTS[4],  // 2400
                DATA.TIMELINE_EVENTS[6],  // 541
                DATA.TIMELINE_EVENTS[8],  // 300
                DATA.TIMELINE_EVENTS[10], // 230
                DATA.TIMELINE_EVENTS[11], // 150
                DATA.TIMELINE_EVENTS[12], // 66
                DATA.TIMELINE_EVENTS[13]  // 0.3
            ];

            clockMilestones.innerHTML = quickEvents.map(ev => `
                <button type="button" class="milestone-pill" data-ma="${ev.ma}">
                    ${ev.icoon} ${Shared.escapeHtml(ev.titel)}
                </button>
            `).join('') + `<button type="button" class="milestone-pill" data-ma="0">📍 Heden (Nu)</button>`;

            clockMilestones.addEventListener('click', (e) => {
                const btn = e.target.closest('.milestone-pill');
                if (!btn) return;
                const ma = Number(btn.dataset.ma);
                Shared.playSound('click');
                if (ma === 0) {
                    selectClockMilestone(0, '📍 Nu — Heden (24:00:00)', 'Je staat precies op de doellijn van 100 meter. Alles vóór jou ligt in de 4,6 miljard jaar achter je!');
                } else {
                    selectClockMilestone(ma);
                }
            });

            timeScrubber.addEventListener('input', () => {
                const ma = sliderToMa(timeScrubber.value);
                selectClockMilestone(ma);
            });

            selectClockMilestone(0.3);
        }

        // ------------------------------------------
        // 3. Échte Schaal (Lange Proportionele Scroll)
        // ------------------------------------------
        let milestonePositionsY = [];
        const RAIL_TOP_PAD = 80;
        let railTotalHeight = 4600 * trueScalePxPerMa;

        const JOURNEY_CHECKPOINTS = [
            { ma: 4200, text: '🌋 Gloeiende lava koelt langzaam af tot een eerste stevige aardkorst.' },
            { ma: 3900, text: '☄️ Meteorieten regenen neer op de jonge aarde en brengen nog meer water.' },
            { ma: 3100, text: '🏝️ De eerste kleine continenten steken boven de lege oeroceaan uit.' },
            { ma: 2750, text: '🪨 Miljarden bacteriën bouwen kussenachtige rotsen (stromatolieten) in ondiep water.' },
            { ma: 2050, text: '❄️ De extra zuurstof koelt de aarde af: het wordt voor het eerst heel koud!' },
            { ma: 1750, text: '🔬 De eerste cellen met een echte celkern ontstaan — nog steeds onzichtbaar klein.' },
            { ma: 1150, text: '🌍 Alle continenten schuiven samen tot supercontinent Rodinia. Geen gras, geen bomen!' },
            { ma: 720, text: '🥶 Snowball Earth! Bijna de hele planeet bevriest van pool tot pool.' },
            { ma: 580, text: '🪼 De Ediacara-fauna: zachte, platte zeewezens zonder ogen, tanden of botten.' }
        ];

        function maToY(ma) {
            return RAIL_TOP_PAD + (4600 - Math.max(0, Math.min(4600, ma))) * trueScalePxPerMa;
        }

        function formatCountdownToDinos(ma) {
            const diff = ma - 230;
            if (diff <= 0) return '';
            if (diff >= 1000) {
                return `Nog ${(diff / 1000).toFixed(1).replace('.', ',')} miljard jaar scrollen tot de eerste dino's!`;
            }
            return `Nog ${Math.round(diff).toLocaleString('nl-NL')} miljoen jaar scrollen tot de eerste dino's!`;
        }

        function getHudStickyOffset() {
            const hud = document.getElementById('true-scale-hud');
            if (!hud) return 140;
            const rect = hud.getBoundingClientRect();
            return Math.max(120, Math.round(rect.bottom + 24));
        }

        function renderMinimap() {
            const eraBands = [
                { id: 'precambrium', top: 0, height: ((4600 - 541) / 4600) * 100, color: '#354f6e', label: 'Precambrium' },
                { id: 'paleozoicum', top: ((4600 - 541) / 4600) * 100, height: ((541 - 252) / 4600) * 100, color: '#2f6f4e', label: 'Paleozoïcum' },
                { id: 'mesozoicum', top: ((4600 - 252) / 4600) * 100, height: ((252 - 66) / 4600) * 100, color: '#c85a32', label: 'Mesozoïcum' },
                { id: 'kenozoicum', top: ((4600 - 66) / 4600) * 100, height: (66 / 4600) * 100, color: '#1d5c63', label: 'Kenozoïcum' }
            ];

            const bandsHtml = eraBands.map(b => `
                <div class="minimap-band" style="top:${b.top.toFixed(2)}%; height:${b.height.toFixed(2)}%; background:${b.color};" title="${b.label}"></div>
            `).join('');

            const dotsHtml = DATA.TIMELINE_EVENTS.map(ev => {
                const topPct = ((4600 - ev.ma) / 4600) * 100;
                return `<span class="minimap-dot" style="top:${topPct.toFixed(2)}%;" title="${Shared.escapeHtml(ev.titel)} (${Shared.escapeHtml(ev.tijdTekst)})"></span>`;
            }).join('');

            trueScaleMinimap.innerHTML = `
                ${bandsHtml}
                ${dotsHtml}
                <div class="minimap-viewport" id="minimap-viewport"></div>
            `;
        }

        function renderTrueScale() {
            const pxPerMa = trueScalePxPerMa;
            railTotalHeight = Math.round(4600 * pxPerMa);
            const canvasHeight = RAIL_TOP_PAD + railTotalHeight + 92;

            const scaleText = `${String(pxPerMa).replace('.', ',')} px = 1 mln jaar`;
            if (hudScale) hudScale.textContent = scaleText;

            const majorStep = pxPerMa >= 5 ? 250 : 500;
            const minorStep = 100;

            // Aardlagen-achtergrond over exact railTotalHeight (als % van total canvas zonder extra footer-pad)
            const pPreEnd = ((4600 - 541) / 4600) * 100;
            const pPalEnd = ((4600 - 252) / 4600) * 100;
            const pMesEnd = ((4600 - 66) / 4600) * 100;

            // Meetlat-streepjes (exact relatief aan rail top = 0)
            const tickParts = [];
            for (let ma = 4600; ma >= 0; ma -= minorStep) {
                const y = Math.round((4600 - ma) * pxPerMa);
                const isMajor = ma === 4600 || ma === 0 || ma % majorStep === 0;
                tickParts.push(`
                    <div class="true-scale-tick ${isMajor ? 'major' : 'minor'}" style="top:${y}px;">
                        ${isMajor ? `<span>${Shared.escapeHtml(formatShortMa(ma))}</span>` : ''}
                    </div>
                `);
            }
            // Extra fijne streepjes voor de laatste 100 mln jaar op Standaard / Mega
            if (pxPerMa >= 3) {
                for (let ma = 80; ma >= 20; ma -= 20) {
                    const y = Math.round((4600 - ma) * pxPerMa);
                    tickParts.push(`<div class="true-scale-tick micro" style="top:${y}px;"></div>`);
                }
            }

            // Tijdperk-grenzen: dunne gestippelde lijn op exact maToY (label staat netjes IN het bijbehorende kaartje -> nooit overlap!)
            const eraBoundaries = [
                { ma: 4600, cls: 'era-pre' },
                { ma: 541, cls: 'era-pal' },
                { ma: 252, cls: 'era-mes' },
                { ma: 66, cls: 'era-ken' }
            ];
            const ERA_START_BADGES = {
                ev_aarde: { label: 'Start Precambrium · 4.600 – 541 mln jaar (88,2% van alle tijd)', cls: 'era-pre' },
                ev_cambrium: { label: 'Start Paleozoïcum · 541 – 252 mln jaar (6,3%)', cls: 'era-pal' },
                ev_perm: { label: 'Start Mesozoïcum · 252 – 66 mln jaar (4,0%)', cls: 'era-mes' },
                ev_meteoriet: { label: 'Start Kenozoïcum · 66 mln jaar – nu (1,4%)', cls: 'era-ken' }
            };
            const boundariesHtml = eraBoundaries.map(b => {
                const exactY = Math.round(maToY(b.ma));
                return `<div class="true-scale-boundary ${b.cls}" style="top:${exactY}px;"></div>`;
            }).join('');

            // Gebeurtenissen met exacte stip-positie; definitieve cardY wordt direct na render op basis van échte hoogte berekend
            milestonePositionsY = [];
            const eventNodes = DATA.TIMELINE_EVENTS.map(ev => {
                const dotY = Math.round(maToY(ev.ma));
                milestonePositionsY.push({ y: dotY, cardY: dotY, titel: ev.titel, ma: ev.ma });
                return { ev, dotY };
            });

            const eventsHtml = eventNodes.map(({ ev, dotY }, idx) => {
                const eraBadge = ERA_START_BADGES[ev.id]
                    ? `<div class="ts-card-era-pill ${ERA_START_BADGES[ev.id].cls}">${Shared.escapeHtml(ERA_START_BADGES[ev.id].label)}</div>`
                    : '';
                const nlLine = ev.nlNote
                    ? `<div class="true-scale-nl">🇳🇱 ${Shared.escapeHtml(ev.nlNote)}</div>`
                    : '';

                return `
                    <div class="true-scale-dot" style="top:${dotY}px; border-color:${ev.kleur};" title="${Shared.escapeHtml(ev.titel)} (${Shared.escapeHtml(ev.tijdTekst)})">${ev.icoon}</div>
                    <div class="true-scale-connector-slot" data-idx="${idx}" data-dot-y="${dotY}" data-color="${ev.kleur}"></div>
                    <article class="true-scale-card" data-idx="${idx}" data-dot-y="${dotY}" data-color="${ev.kleur}" style="top:${dotY}px; border-left-color:${ev.kleur};">
                        ${eraBadge}
                        <div class="true-scale-card-head">
                            <strong>${Shared.escapeHtml(ev.titel)}</strong>
                            <span class="true-scale-card-time">${Shared.escapeHtml(ev.tijdTekst)}</span>
                        </div>
                        <p class="true-scale-card-desc">${Shared.escapeHtml(ev.beschrijving)}</p>
                        ${nlLine}
                    </article>
                `;
            }).join('');

            // Tussenstops in het enorme lege Precambrium (sla over als een event dichtbij staat)
            const notesHtml = JOURNEY_CHECKPOINTS.filter(cp => {
                const y = maToY(cp.ma);
                return eventNodes.every(n => Math.abs(n.dotY - y) > 165);
            }).map(cp => {
                const y = Math.round(maToY(cp.ma));
                const countdown = formatCountdownToDinos(cp.ma);
                return `
                    <div class="true-scale-spacer-note" style="top:${y}px;">
                        <div class="spacer-ma">${Shared.escapeHtml(formatMaLabel(cp.ma))}</div>
                        <div>${Shared.escapeHtml(cp.text)}</div>
                        ${countdown ? `<div class="spacer-countdown">⏳ ${Shared.escapeHtml(countdown)}</div>` : ''}
                    </div>
                `;
            }).join('');

            // Rail-achtergrond binnen exact railTotalHeight zodat 88.2% / 6.3% / 4.0% / 1.4% 100% klopt
            const bgStop = `
                linear-gradient(to bottom,
                    var(--ts-pre-bg) 0%,
                    var(--ts-pre-bg) ${pPreEnd.toFixed(2)}%,
                    var(--ts-pal-bg) ${pPreEnd.toFixed(2)}%,
                    var(--ts-pal-bg) ${pPalEnd.toFixed(2)}%,
                    var(--ts-mes-bg) ${pPalEnd.toFixed(2)}%,
                    var(--ts-mes-bg) ${pMesEnd.toFixed(2)}%,
                    var(--ts-ken-bg) ${pMesEnd.toFixed(2)}%,
                    var(--ts-ken-bg) 100%
                )
            `;

            trueScaleCanvas.style.height = `${canvasHeight}px`;
            trueScaleCanvas.innerHTML = `
                <div class="true-scale-bands" style="top:${RAIL_TOP_PAD}px; height:${railTotalHeight}px; background:${bgStop};"></div>
                <div class="true-scale-rail" style="top:${RAIL_TOP_PAD}px; height:${railTotalHeight}px;"></div>
                <div class="true-scale-ruler" style="top:${RAIL_TOP_PAD}px; height:${railTotalHeight}px;">${tickParts.join('')}</div>
                ${boundariesHtml}
                ${notesHtml}
                ${eventsHtml}
                <div class="true-scale-now-line" style="top:${RAIL_TOP_PAD + railTotalHeight}px;">
                    <span>📍 Vandaag (0 jaar geleden)</span>
                </div>
            `;

            layoutTrueScaleCards();

            const humanPx = (0.3 * pxPerMa).toFixed(1).replace('.', ',');
            const totalMetersText = (railTotalHeight / 1000).toFixed(1).replace('.', ',');
            trueScaleFinish.innerHTML = `
                <div class="finish-badge">🏁 Je hebt 4,6 miljard jaar doorgescrolld!</div>
                <h3>Van gloeiende lavabol naar vandaag in ${railTotalHeight.toLocaleString('nl-NL')} pixels</h3>
                <p>
                    Op deze schaal duurt het hele tijdperk van de mens (<em>Homo sapiens</em>, de laatste 300.000 jaar)
                    maar <strong>${humanPx} pixel</strong> — nog dunner dan het lijntje hieronder!
                    Als je deze tijdlijn als ${totalMetersText} meter lang lint in de klas ophangt, past alle menselijke geschiedenis
                    in minder dan één millimeter aan het uiteinde.
                </p>
                <div class="finish-actions">
                    <button type="button" class="btn-secondary btn-small" id="finish-scroll-top">↑ Nog een keer vanaf het begin</button>
                    <button type="button" class="btn-accent btn-small" id="finish-open-clock">🕰️ Bekijk ook de 24-uurs Aardklok</button>
                </div>
            `;

            const finishTopBtn = document.getElementById('finish-scroll-top');
            const finishClockBtn = document.getElementById('finish-open-clock');
            if (finishTopBtn) {
                finishTopBtn.addEventListener('click', () => {
                    const rect = trueScaleCanvas.getBoundingClientRect();
                    window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - getHudStickyOffset()), behavior: 'smooth' });
                    Shared.playSound('click');
                });
            }
            if (finishClockBtn) {
                finishClockBtn.addEventListener('click', () => {
                    switchScale('clock');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }

            renderMinimap();
            updateTrueScaleHud();
        }

        // Meet de échte hoogte van elke kaart zodat er NOOIT overlap is aan begin, midden of eind
        function layoutTrueScaleCards() {
            const cards = Array.from(trueScaleCanvas.querySelectorAll('.true-scale-card'));
            if (!cards.length) return;

            const GAP = 14;
            const TOP_LIMIT = 14;
            const BOTTOM_LINE_Y = RAIL_TOP_PAD + railTotalHeight;
            const BOTTOM_LIMIT = BOTTOM_LINE_Y - 16;

            const items = cards.map(el => ({
                el,
                idx: Number(el.dataset.idx),
                dotY: Number(el.dataset.dotY),
                color: el.dataset.color,
                h: Math.ceil(el.getBoundingClientRect().height) || 80,
                top: 0
            }));

            // Begin elke kaart idealiter gecentreerd op zijn eigen exacte stip
            items.forEach(item => {
                item.top = item.dotY - item.h / 2;
            });

            // 1. Voorwaarts: voorkom afsnijden bovenaan en overlap met vorige kaart
            let prevBottom = TOP_LIMIT - GAP;
            items.forEach(item => {
                if (item.top < prevBottom + GAP) {
                    item.top = prevBottom + GAP;
                }
                prevBottom = item.top + item.h;
            });

            // 2. Achterwaarts: houd de laatste kaart (Mensheid) netjes BOVEN de "Vandaag"-lijn
            let nextTop = BOTTOM_LIMIT + GAP;
            for (let i = items.length - 1; i >= 0; i--) {
                const item = items[i];
                if (item.top + item.h > nextTop - GAP) {
                    item.top = nextTop - GAP - item.h;
                }
                nextTop = item.top;
            }

            // 3. Als er toch krapte was (bijv. heel smal mobiel scherm), voorkom clippen aan bovenkant
            if (items[0].top < TOP_LIMIT) {
                let cursor = TOP_LIMIT;
                items.forEach(item => {
                    if (item.top < cursor) item.top = cursor;
                    cursor = item.top + item.h + GAP;
                });
            }

            // Pas posities toe en teken verbindingslijntjes van exacte stip -> kaartmidden
            items.forEach(item => {
                const cardCenter = Math.round(item.top + item.h / 2);
                item.el.style.top = `${Math.round(item.top)}px`;
                item.el.style.transform = 'none';

                if (milestonePositionsY[item.idx]) {
                    milestonePositionsY[item.idx].cardY = cardCenter;
                }

                const slot = trueScaleCanvas.querySelector(`.true-scale-connector-slot[data-idx="${item.idx}"]`);
                if (!slot) return;
                const dy = cardCenter - item.dotY;
                if (Math.abs(dy) > 3) {
                    const topY = Math.min(item.dotY, cardCenter);
                    const absDy = Math.abs(dy);
                    const startY = dy > 0 ? 2 : absDy + 2;
                    const endY = dy > 0 ? absDy + 2 : 2;
                    slot.innerHTML = `<svg class="true-scale-connector" viewBox="0 0 64 ${absDy + 4}" preserveAspectRatio="none" height="${absDy + 4}" aria-hidden="true" style="top:${topY - 2}px;">
                        <path d="M 0 ${startY} L 22 ${startY} L 42 ${endY} L 64 ${endY}" fill="none" stroke="${item.color}" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-dasharray="4 3"/>
                    </svg>`;
                } else {
                    slot.innerHTML = `<div class="true-scale-connector-flat" style="top:${item.dotY}px; background:${item.color};"></div>`;
                }
            });

            // Verberg eventuele tussenstop-notities die alsnog een verschoven kaart zouden raken
            trueScaleCanvas.querySelectorAll('.true-scale-spacer-note').forEach(note => {
                const nRectTop = parseFloat(note.style.top) - (note.offsetHeight || 90) / 2;
                const nRectBot = nRectTop + (note.offsetHeight || 90);
                const collides = items.some(it => !(nRectBot + 16 < it.top || nRectTop - 16 > it.top + it.h));
                note.hidden = collides;
            });

            // Zorg dat "Vandaag (0 jaar geleden)" pill altijd genoeg ruimte onderaan heeft
            const lastBottom = items[items.length - 1].top + items[items.length - 1].h;
            const minCanvasH = Math.max(BOTTOM_LINE_Y + 58, lastBottom + 58);
            trueScaleCanvas.style.height = `${Math.ceil(minCanvasH)}px`;
        }

        function updateTrueScaleHud() {
            if (activeScale !== 'truescale') return;
            const rect = trueScaleCanvas.getBoundingClientRect();
            const hudOffset = getHudStickyOffset();
            const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 16;
            const probeY = atBottom
                ? railTotalHeight
                : Math.max(0, Math.min(railTotalHeight, hudOffset - rect.top - RAIL_TOP_PAD));
            const progress = railTotalHeight > 0 ? probeY / railTotalHeight : 0;
            const currentMa = Math.max(0, 4600 * (1 - progress));
            const pct = progress * 100;

            hudMa.textContent = formatMaLabel(currentMa);
            hudEra.textContent = getEraNameForMa(currentMa);
            hudPct.textContent = `${pct.toFixed(1).replace('.', ',')}%`;

            // Update minimap indicator
            const vp = document.getElementById('minimap-viewport');
            if (vp && railTotalHeight > 0) {
                const visibleTop = Math.max(0, Math.min(railTotalHeight, -rect.top - RAIL_TOP_PAD + hudOffset));
                const visibleRatio = Math.min(1, Math.max(0.03, (window.innerHeight - hudOffset) / railTotalHeight));
                const topPct = Math.min(100 - visibleRatio * 100, (visibleTop / railTotalHeight) * 100);
                vp.style.top = `${Math.max(0, topPct).toFixed(2)}%`;
                vp.style.height = `${(visibleRatio * 100).toFixed(2)}%`;
            }
        }

        function scrollToTrueScaleY(yInCanvas) {
            const rect = trueScaleCanvas.getBoundingClientRect();
            const canvasDocTop = window.scrollY + rect.top;
            const hudOffset = getHudStickyOffset();
            const targetScroll = Math.max(0, canvasDocTop + yInCanvas - hudOffset - 24);
            window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }

        jumpNextBtn.addEventListener('click', () => {
            const rect = trueScaleCanvas.getBoundingClientRect();
            const currentY = getHudStickyOffset() - rect.top + 36;
            const next = milestonePositionsY.find(m => m.y > currentY + 12);
            if (!next) {
                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
            } else {
                scrollToTrueScaleY(next.y);
            }
            Shared.playSound('click');
        });

        if (jumpPrevBtn) {
            jumpPrevBtn.addEventListener('click', () => {
                const rect = trueScaleCanvas.getBoundingClientRect();
                const currentY = getHudStickyOffset() - rect.top + 12;
                const prevList = milestonePositionsY.filter(m => m.y < currentY - 24);
                const prev = prevList[prevList.length - 1];
                if (!prev) {
                    scrollToTrueScaleY(RAIL_TOP_PAD);
                } else {
                    scrollToTrueScaleY(prev.y);
                }
                Shared.playSound('click');
            });
        }

        jumpTopBtn.addEventListener('click', () => {
            scrollToTrueScaleY(0);
            Shared.playSound('click');
        });

        zoomBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const nextZoom = Number(btn.dataset.zoom);
                if (!nextZoom || nextZoom === trueScalePxPerMa) return;

                // Bewaar huidige positie (Ma) tijdens het zoomen!
                const rect = trueScaleCanvas.getBoundingClientRect();
                const currentY = Math.max(0, Math.min(railTotalHeight, getHudStickyOffset() - rect.top - RAIL_TOP_PAD));
                const currentProgress = railTotalHeight > 0 ? currentY / railTotalHeight : 0;

                trueScalePxPerMa = nextZoom;
                zoomBtns.forEach(b => b.classList.toggle('active', b === btn));
                renderTrueScale();

                const newY = RAIL_TOP_PAD + currentProgress * railTotalHeight;
                const updatedRect = trueScaleCanvas.getBoundingClientRect();
                window.scrollTo({
                    top: Math.max(0, window.scrollY + updatedRect.top + newY - getHudStickyOffset()),
                    behavior: 'auto'
                });
                updateTrueScaleHud();
                Shared.playSound('click');
            });
        });

        if (trueScaleMinimap) {
            trueScaleMinimap.addEventListener('click', (e) => {
                const rect = trueScaleMinimap.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
                scrollToTrueScaleY(RAIL_TOP_PAD + ratio * railTotalHeight);
                Shared.playSound('click');
            });
        }

        window.addEventListener('scroll', updateTrueScaleHud, { passive: true });
        let resizeTimer = null;
        window.addEventListener('resize', () => {
            if (activeScale !== 'truescale') return;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                layoutTrueScaleCards();
                updateTrueScaleHud();
            }, 80);
        }, { passive: true });

        // ------------------------------------------
        // Schakelen tussen schalen
        // ------------------------------------------
        const scaleTablist = document.querySelector('.scale-tabs');

        function switchScale(scale) {
            activeScale = scale;
            const activeBtn = Array.from(tabBtns).find(b => b.dataset.scale === scale);
            Shared.syncTablistState(scaleTablist, '.scale-tab-btn', activeBtn);
            viewStory.hidden = scale !== 'story';
            viewClock.hidden = scale !== 'clock';
            viewTrueScale.hidden = scale !== 'truescale';
            if (scale === 'truescale') {
                layoutTrueScaleCards();
                updateTrueScaleHud();
            }
            Shared.playSound('click');
        }

        Shared.initTablist(scaleTablist, '.scale-tab-btn', (btn) => `view-${btn.dataset.scale}`, (btn) => switchScale(btn.dataset.scale));

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => switchScale(btn.dataset.scale));
        });

        // Init alles
        renderStoryTimeline();
        initClockControls();
        renderTrueScale();

        const scaleHash = window.location.hash.replace('#', '');
        if (scaleHash === 'clock' || scaleHash === 'truescale' || scaleHash === 'story') {
            switchScale(scaleHash);
        }
    });
})();
