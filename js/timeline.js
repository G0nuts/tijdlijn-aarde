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
        const hudMa = document.getElementById('hud-ma');
        const hudEra = document.getElementById('hud-era');
        const hudPct = document.getElementById('hud-pct');
        const jumpNextBtn = document.getElementById('jump-next-milestone');
        const jumpTopBtn = document.getElementById('jump-top-truescale');

        let activeScale = 'story';
        let selectedClockMa = 0.3; // Standaard op de Opkomst van de Mensheid voor het "wow!"-effect

        // ------------------------------------------
        // 1. Verhaal-schaal renderen
        // ------------------------------------------
        function renderStoryTimeline() {
            const eraNames = {
                precambrium: 'Precambrium · 4.600 – 541 miljoen jaar geleden',
                paleozoicum: 'Paleozoïcum · 541 – 252 miljoen jaar geleden',
                mesozoicum: 'Mesozoïcum · 252 – 66 miljoen jaar geleden',
                kenozoicum: 'Kenozoïcum · 66 miljoen jaar geleden – heden'
            };

            let lastEra = '';
            const parts = [];

            DATA.TIMELINE_EVENTS.forEach((ev, idx) => {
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
            if (ma === 0) return 'Heden (0 jaar geleden)';
            if (ma < 1) {
                const duizenden = Math.round(ma * 1000);
                return `${duizenden.toLocaleString('nl-NL')}.000 jaar geleden`;
            }
            if (ma >= 1000) {
                return `${(ma / 1000).toFixed(2).replace('.', ',')} miljard jaar geleden`;
            }
            return `${Math.round(ma).toLocaleString('nl-NL')} miljoen jaar geleden`;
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

            // Voetbalveld SVG (50px tot 590px = 540px voor 100 meter)
            const fieldLeft = 50;
            const fieldWidth = 540;
            const markerX = fieldLeft + (field.meters / 100) * fieldWidth;

            const stripes = Array.from({ length: 10 }, (_, i) => {
                const x = fieldLeft + i * (fieldWidth / 10);
                const fill = i % 2 === 0 ? '#3f8f56' : '#37824d';
                return `<rect x="${x}" y="22" width="${fieldWidth / 10}" height="84" fill="${fill}"/>`;
            }).join('');

            const meterLines = [0, 20, 40, 60, 80, 100].map(m => {
                const x = fieldLeft + (m / 100) * fieldWidth;
                return `
                    <line x1="${x}" y1="22" x2="${x}" y2="106" stroke="rgba(255,255,255,0.75)" stroke-width="1.5"/>
                    <text x="${x}" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#1a2530">${m} m</text>
                `;
            }).join('');

            fieldSvg.innerHTML = `
                ${stripes}
                <rect x="${fieldLeft}" y="22" width="${fieldWidth}" height="84" fill="none" stroke="#fffdf8" stroke-width="2.5"/>
                <line x1="${fieldLeft + fieldWidth / 2}" y1="22" x2="${fieldLeft + fieldWidth / 2}" y2="106" stroke="#fffdf8" stroke-width="2"/>
                <circle cx="${fieldLeft + fieldWidth / 2}" cy="64" r="18" fill="none" stroke="#fffdf8" stroke-width="2"/>
                <rect x="${fieldLeft - 10}" y="46" width="10" height="36" fill="none" stroke="#1a2530" stroke-width="2.5"/>
                <rect x="${fieldLeft + fieldWidth}" y="46" width="10" height="36" fill="none" stroke="#1a2530" stroke-width="2.5"/>
                ${meterLines}
                <line x1="${markerX.toFixed(1)}" y1="10" x2="${markerX.toFixed(1)}" y2="108" stroke="#f8d675" stroke-width="3"/>
                <circle cx="${markerX.toFixed(1)}" cy="64" r="8" fill="#c85a32" stroke="#fffdf8" stroke-width="2.5"/>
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
        // 3. Échte Schaal (4600px Lange Scroll)
        // ------------------------------------------
        let milestonePositionsY = [];

        function renderTrueScale() {
            const eraHeaders = [
                { y: 40, text: 'Precambrium (4.600 – 541 mln jaar geleden · 88% van alle tijd!)' },
                { y: 4075, text: 'Paleozoïcum (541 – 252 mln)' },
                { y: 4365, text: 'Mesozoïcum (252 – 66 mln)' },
                { y: 4545, text: 'Kenozoïcum (66 mln – nu)' }
            ];

            const spacerNotes = [
                { y: 650, text: '⏳ Je scrollt nu door een gloeiende jonge planeet vol vulkanen en de eerste oeroceanen...' },
                { y: 1550, text: '🦠 Honderden miljoenen jaren lang leven er alleen piepkleine bacteriën in de zee.' },
                { y: 2650, text: '💨 Nog steeds Precambrium! Cyanobacteriën werken keihard om zuurstof te maken.' },
                { y: 3450, text: '❄️ De aarde bevriest bijna helemaal (Snowball Earth)... nog even doorscrollen voor de eerste grote dieren!' }
            ];

            milestonePositionsY = [];

            const eventsHtml = DATA.TIMELINE_EVENTS.map(ev => {
                // 1 px = 1 Ma: y=0 is 4600 Ma, y=4600 is 0 Ma
                let y = Math.round(4600 - ev.ma);
                // Houd onderste gebeurtenissen netjes binnen het canvas zodat kaartjes niet buiten onderkant vallen
                y = Math.max(36, Math.min(4560, y));
                milestonePositionsY.push({ y, titel: ev.titel });

                return `
                    <div class="true-scale-marker" style="top:${y}px;">
                        <div class="true-scale-dot">${ev.icoon}</div>
                        <div class="true-scale-card">
                            <strong>${Shared.escapeHtml(ev.titel)}</strong> ·
                            <span style="color:var(--accent-terracotta-dark); font-weight:700;">${Shared.escapeHtml(ev.tijdTekst)}</span>
                            <span style="color:var(--text-muted);"> — ${Shared.escapeHtml(ev.beschrijving)}</span>
                        </div>
                    </div>
                `;
            }).join('');

            const erasHtml = eraHeaders.map(h => `
                <div class="true-scale-era-label" style="top:${h.y}px;">${Shared.escapeHtml(h.text)}</div>
            `).join('');

            const notesHtml = spacerNotes.map(n => `
                <div class="true-scale-spacer-note" style="top:${n.y}px;">${Shared.escapeHtml(n.text)}</div>
            `).join('');

            trueScaleCanvas.innerHTML = `
                <div class="true-scale-rail"></div>
                ${erasHtml}
                ${notesHtml}
                ${eventsHtml}
            `;
        }

        function updateTrueScaleHud() {
            if (activeScale !== 'truescale') return;
            const rect = trueScaleCanvas.getBoundingClientRect();
            const startScroll = window.scrollY + rect.top - 120;
            const maxScroll = Math.max(startScroll + 1, window.scrollY + rect.bottom - window.innerHeight + 36);
            const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12;
            const progress = atBottom
                ? 1
                : Math.max(0, Math.min(1, (window.scrollY - startScroll) / (maxScroll - startScroll)));
            const currentMa = Math.max(0, 4600 * (1 - progress));
            const pct = progress * 100;

            hudMa.textContent = formatMaLabel(currentMa);
            hudEra.textContent = getEraNameForMa(currentMa);
            hudPct.textContent = `${pct.toFixed(1).replace('.', ',')}%`;
        }

        jumpNextBtn.addEventListener('click', () => {
            const rect = trueScaleCanvas.getBoundingClientRect();
            const startScroll = window.scrollY + rect.top - 120;
            const maxScroll = Math.max(startScroll + 1, window.scrollY + rect.bottom - window.innerHeight + 36);
            const progress = Math.max(0, Math.min(1, (window.scrollY - startScroll) / (maxScroll - startScroll)));
            const currentVirtualY = progress * 4600;
            const next = milestonePositionsY.find(m => m.y > currentVirtualY + 40);
            if (!next) {
                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
            } else {
                const targetProgress = Math.min(1, next.y / 4600);
                const targetScroll = startScroll + targetProgress * (maxScroll - startScroll);
                window.scrollTo({ top: Math.max(0, targetScroll), behavior: 'smooth' });
            }
            Shared.playSound('click');
        });

        jumpTopBtn.addEventListener('click', () => {
            const rect = trueScaleCanvas.getBoundingClientRect();
            window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 120), behavior: 'smooth' });
            Shared.playSound('click');
        });

        window.addEventListener('scroll', updateTrueScaleHud, { passive: true });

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
