(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const DATA = window.TijdlijnApp.DATA;
        const Shared = window.TijdlijnApp.Shared;

        Shared.initPage({
            activePage: 'uitdagingen',
            pageTitle: 'Tijdmachine & Denkspellen',
            pageSubtitle: 'Test niet alleen wat je onthoudt, maar denk zelf na over zuurstof, tijdlijnen en oorzaak & gevolg!'
        });

        const tabBtns = document.querySelectorAll('.challenge-tab');
        const panels = {
            survival: document.getElementById('panel-survival'),
            whatif: document.getElementById('panel-whatif'),
            earlier: document.getElementById('panel-earlier'),
            detective: document.getElementById('panel-detective'),
            size: document.getElementById('panel-size')
        };

        const challengeTablist = document.querySelector('.challenge-tabs');

        function switchTab(tabName) {
            if (!panels[tabName]) tabName = 'survival';
            Shared.stopSpeaking();
            const activeBtn = Array.from(tabBtns).find(b => b.dataset.tab === tabName);
            Shared.syncTablistState(challengeTablist, '.challenge-tab', activeBtn);
            Object.entries(panels).forEach(([k, el]) => {
                el.hidden = k !== tabName;
            });
            Shared.playSound('click');
        }

        Shared.initTablist(challengeTablist, '.challenge-tab', (btn) => `panel-${btn.dataset.tab}`, (btn) => switchTab(btn.dataset.tab));

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => switchTab(btn.dataset.tab));
        });

        // ============================================================
        // 1. TIJDREIS-OVERLEVINGSSPEL
        // ============================================================
        const survivalDestList = document.getElementById('survival-dest-list');
        const survivalDashboard = document.getElementById('survival-dashboard');
        const backpackGrid = document.getElementById('backpack-grid');
        const backpackCountEl = document.getElementById('backpack-count');
        const launchBtn = document.getElementById('launch-timemachine-btn');
        const resetPackBtn = document.getElementById('reset-backpack-btn');
        const survivalResultEl = document.getElementById('survival-result');

        let activeScenarioId = DATA.SURVIVAL_SCENARIOS[0].id;
        let selectedPack = [];

        function getActiveScenario() {
            return DATA.SURVIVAL_SCENARIOS.find(s => s.id === activeScenarioId) || DATA.SURVIVAL_SCENARIOS[0];
        }

        function renderSurvival() {
            survivalDestList.innerHTML = DATA.SURVIVAL_SCENARIOS.map(sc => `
                <button type="button" class="milestone-pill ${sc.id === activeScenarioId ? 'active' : ''}" data-sc="${sc.id}">
                    ${Shared.escapeHtml(sc.naam)}
                </button>
            `).join('');

            const sc = getActiveScenario();
            survivalDashboard.innerHTML = `
                <div class="dashboard-metrics">
                    <div class="metric-tile"><span>Tijdstip</span><strong>${Shared.escapeHtml(sc.tijdTekst)}</strong></div>
                    <div class="metric-tile"><span>Zuurstof</span><strong>${Shared.escapeHtml(sc.zuurstof)}</strong></div>
                    <div class="metric-tile"><span>Temperatuur</span><strong>${Shared.escapeHtml(sc.temperatuur)}</strong></div>
                    <div class="metric-tile"><span>Daglengte</span><strong>${Shared.escapeHtml(sc.daglengte)}</strong></div>
                    <div class="metric-tile"><span>Ozonlaag</span><strong>${Shared.escapeHtml(sc.ozonlaag)}</strong></div>
                </div>
                <p style="margin:0;"><strong>Omgeving buiten de tijdmachine:</strong> ${Shared.renderRichText(sc.omgeving)}</p>
            `;

            backpackGrid.innerHTML = DATA.BACKPACK_ITEMS.map(item => {
                const isSel = selectedPack.includes(item.id);
                return `
                    <button type="button" class="backpack-card ${isSel ? 'selected' : ''}" data-item="${item.id}" aria-pressed="${isSel}">
                        <span class="backpack-icon">${item.icoon}</span>
                        <span>
                            <strong style="display:block;">${Shared.escapeHtml(item.naam)}</strong>
                            <span style="font-size:0.84rem; color:var(--text-muted);">${Shared.escapeHtml(item.hint)}</span>
                        </span>
                    </button>
                `;
            }).join('');

            backpackCountEl.textContent = selectedPack.length;
            launchBtn.disabled = selectedPack.length !== 3;
        }

        survivalDestList.addEventListener('click', (e) => {
            const btn = e.target.closest('.milestone-pill');
            if (!btn) return;
            activeScenarioId = btn.dataset.sc;
            selectedPack = [];
            survivalResultEl.hidden = true;
            Shared.playSound('click');
            renderSurvival();
        });

        backpackGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.backpack-card');
            if (!card) return;
            const id = card.dataset.item;
            if (selectedPack.includes(id)) {
                selectedPack = selectedPack.filter(x => x !== id);
                Shared.playSound('click');
            } else {
                if (selectedPack.length >= 3) {
                    Shared.showToast('Je mag maximaal 3 spullen meenemen! Klik er eerst eentje uit.');
                    Shared.playSound('warning');
                    return;
                }
                selectedPack.push(id);
                Shared.playSound('pop');
            }
            survivalResultEl.hidden = true;
            renderSurvival();
        });

        resetPackBtn.addEventListener('click', () => {
            selectedPack = [];
            survivalResultEl.hidden = true;
            Shared.playSound('click');
            renderSurvival();
        });

        launchBtn.addEventListener('click', () => {
            if (selectedPack.length !== 3) return;
            const sc = getActiveScenario();

            const goodChosen = selectedPack.filter(id => sc.besteItems.includes(id));
            const badBoom = selectedPack.filter(id => sc.gevaarlijkeItems.includes(id));

            let stars = goodChosen.length;
            if (badBoom.length > 0 && stars > 1) stars -= 1;

            let headline = '';
            let boxClass = 'warn';
            if (stars === 3) {
                headline = '⭐⭐⭐ Volledig overleefd! Je redt het hier dagenlang als een echte tijdreiziger!';
                boxClass = 'ok';
                Shared.playSound('discover');
            } else if (stars === 2) {
                headline = '⭐⭐ Net gered! Je houdt het een volle dag vol, al mis je nog één slim voorwerp.';
                boxClass = 'ok';
                Shared.playSound('success');
            } else if (stars === 1) {
                headline = '⭐ Noodevacuatie na 2 minuten! Je tijdmachine moet je snel terughalen.';
                boxClass = 'warn';
                Shared.playSound('warning');
            } else {
                headline = '🚨 Direct teruggeflitst na 30 seconden! Dit ging bijna mis.';
                boxClass = 'err';
                Shared.playSound('error');
            }

            if (stars >= 2) {
                Shared.recordDiscovery('survival', sc.id);
            }

            const itemFeedback = selectedPack.map(id => {
                const item = DATA.BACKPACK_ITEMS.find(i => i.id === id);
                const fb = sc.uitlegPerItem[id];
                return `
                    <li style="margin-bottom:0.5rem;">
                        <strong>${item.icoon} ${Shared.escapeHtml(item.naam)}:</strong>
                        ${fb.goed ? '✅' : '⚠️'} ${Shared.escapeHtml(fb.tekst)}
                    </li>
                `;
            }).join('');

            const missedBest = sc.besteItems
                .filter(id => !selectedPack.includes(id))
                .map(id => DATA.BACKPACK_ITEMS.find(i => i.id === id).naam);

            const speechSummary = `${headline}. ` + selectedPack.map(id => {
                const item = DATA.BACKPACK_ITEMS.find(i => i.id === id);
                return `${item.naam}: ${sc.uitlegPerItem[id].tekst}`;
            }).join(' ');

            survivalResultEl.hidden = false;
            survivalResultEl.innerHTML = `
                <div class="feedback-box ${boxClass}">
                    <div style="font-size:1.15rem; margin-bottom:0.65rem;">${headline}</div>
                    <ul style="margin-bottom:0.65rem;">${itemFeedback}</ul>
                    ${missedBest.length ? `<p style="margin-bottom:0.65rem;"><strong>💡 Slimmer om mee te nemen:</strong> ${Shared.escapeHtml(missedBest.join(', '))}</p>` : ''}
                    <button type="button" class="btn-speech" id="survival-speech-btn">🔊 Lees verslag voor</button>
                </div>
            `;

            document.getElementById('survival-speech-btn').addEventListener('click', (e) => {
                Shared.speakText(speechSummary, e.currentTarget);
            });
        });

        // ============================================================
        // 2. "WAT ALS?"-SIMULATOR
        // ============================================================
        const whatIfSelector = document.getElementById('whatif-selector');
        const whatIfStage = document.getElementById('whatif-stage');
        let activeWhatIfIdx = 0;

        function renderWhatIf() {
            whatIfSelector.innerHTML = DATA.WHAT_IF_SCENARIOS.map((sc, i) => `
                <button type="button" class="milestone-pill ${i === activeWhatIfIdx ? 'active' : ''}" data-wi="${i}">
                    Vraag ${i + 1}
                </button>
            `).join('');

            const sc = DATA.WHAT_IF_SCENARIOS[activeWhatIfIdx];
            whatIfStage.innerHTML = `
                <h3 style="font-size:1.35rem; color:var(--accent-teal);">${Shared.escapeHtml(sc.vraag)}</h3>
                <p>${Shared.renderRichText(sc.context)}</p>
                <p style="font-weight:700; margin-bottom:0.5rem;">Stap 1: Wat voorspel jij dat er gebeurt?</p>
                <div class="quiz-options-list" id="wi-options">
                    ${sc.voorspellingen.map((v, i) => `
                        <button type="button" class="quiz-option" data-pred="${i}">${Shared.escapeHtml(v)}</button>
                    `).join('')}
                </div>
                <div id="wi-outcome" hidden></div>
            `;

            document.getElementById('wi-options').addEventListener('click', (e) => {
                const btn = e.target.closest('.quiz-option');
                if (!btn) return;
                const picked = Number(btn.dataset.pred);
                const opts = document.querySelectorAll('#wi-options .quiz-option');
                opts.forEach((o, i) => {
                    o.disabled = true;
                    if (i === sc.juisteVoorspelling) o.classList.add('correct');
                    else if (i === picked) o.classList.add('incorrect');
                });

                const isRight = picked === sc.juisteVoorspelling;
                Shared.playSound(isRight ? 'success' : 'pop');
                Shared.recordDiscovery('whatif', sc.id);

                const outcomeEl = document.getElementById('wi-outcome');
                outcomeEl.hidden = false;
                outcomeEl.innerHTML = `
                    <div class="feedback-box ${isRight ? 'ok' : 'warn'}">
                        <strong>${isRight ? '🎯 Goed voorspeld!' : '🔬 Verrassende wetenschap:'}</strong>
                        Zo werkt het vlindereffect stap voor stap:
                        <ol style="margin:0.5rem 0 0.75rem; padding-left:1.3rem;">
                            ${sc.stappen.map(st => `<li style="margin-bottom:0.35rem;">${Shared.renderRichText(st)}</li>`).join('')}
                        </ol>
                        <button type="button" class="btn-speech" id="wi-speech-btn">🔊 Lees uitleg voor</button>
                    </div>
                `;
                document.getElementById('wi-speech-btn').addEventListener('click', (ev) => {
                    Shared.speakText(`${sc.vraag} ${sc.stappen.join(' ')}`, ev.currentTarget);
                });
            });
        }

        whatIfSelector.addEventListener('click', (e) => {
            const btn = e.target.closest('.milestone-pill');
            if (!btn) return;
            activeWhatIfIdx = Number(btn.dataset.wi);
            Shared.stopSpeaking();
            Shared.playSound('click');
            renderWhatIf();
        });

        // ============================================================
        // 3. "WAT WAS EERDER?"
        // ============================================================
        const earlierStreakEl = document.getElementById('earlier-streak');
        const earlierProgressEl = document.getElementById('earlier-progress');
        const earlierStageEl = document.getElementById('earlier-stage');
        let earlierIdx = 0;
        let earlierStreak = 0;

        function renderEarlierDuel() {
            const duel = DATA.EARLIER_DUELS[earlierIdx];
            earlierStreakEl.textContent = `🔥 Reeks: ${earlierStreak}`;
            earlierProgressEl.textContent = `Duel ${earlierIdx + 1} / ${DATA.EARLIER_DUELS.length}`;

            earlierStageEl.innerHTML = `
                <div class="duel-grid">
                    <button type="button" class="duel-card" data-pick="A">
                        <span class="duel-icon">${duel.optieA.icoon}</span>
                        <strong style="font-size:1.18rem; display:block;">${Shared.escapeHtml(duel.optieA.naam)}</strong>
                        <span class="duel-time" id="duel-time-a" style="color:var(--text-muted); font-size:0.86rem;">Klik als ouder <kbd class="keycap" style="background:var(--bg-inset); color:var(--text-main); border-color:var(--border-strong);">1</kbd></span>
                    </button>
                    <div class="duel-vs">VS</div>
                    <button type="button" class="duel-card" data-pick="B">
                        <span class="duel-icon">${duel.optieB.icoon}</span>
                        <strong style="font-size:1.18rem; display:block;">${Shared.escapeHtml(duel.optieB.naam)}</strong>
                        <span class="duel-time" id="duel-time-b" style="color:var(--text-muted); font-size:0.86rem;">Klik als ouder <kbd class="keycap" style="background:var(--bg-inset); color:var(--text-main); border-color:var(--border-strong);">2</kbd></span>
                    </button>
                </div>
                <div id="duel-feedback" hidden></div>
            `;

            earlierStageEl.querySelectorAll('.duel-card').forEach(card => {
                card.addEventListener('click', () => {
                    const pick = card.dataset.pick;
                    const won = pick === duel.winnaar;
                    if (won) {
                        earlierStreak++;
                        Shared.recordDiscovery('earlierStreak', earlierStreak);
                        Shared.playSound('success');
                    } else {
                        earlierStreak = 0;
                        Shared.playSound('error');
                    }
                    earlierStreakEl.textContent = `🔥 Reeks: ${earlierStreak}`;

                    earlierStageEl.querySelectorAll('.duel-card').forEach(c => {
                        c.disabled = true;
                        if (c.dataset.pick === duel.winnaar) c.classList.add('winner');
                        else c.classList.add('loser');
                    });

                    document.getElementById('duel-time-a').textContent = duel.optieA.tijdTekst;
                    document.getElementById('duel-time-b').textContent = duel.optieB.tijdTekst;

                    const fbEl = document.getElementById('duel-feedback');
                    fbEl.hidden = false;
                    fbEl.innerHTML = `
                        <div class="feedback-box ${won ? 'ok' : 'err'}">
                            <strong>${won ? '✅ Goed geraden!' : '😮 Verrassing!'}</strong>
                            ${Shared.renderRichText(duel.uitleg)}
                        </div>
                        <button type="button" class="btn-primary" id="next-duel-btn">
                            ${earlierIdx < DATA.EARLIER_DUELS.length - 1 ? 'Volgend duel →' : 'Begin duels opnieuw 🔄'}
                        </button>
                    `;

                    document.getElementById('next-duel-btn').addEventListener('click', () => {
                        earlierIdx = (earlierIdx + 1) % DATA.EARLIER_DUELS.length;
                        Shared.playSound('click');
                        renderEarlierDuel();
                    });
                });
            });
        }

        // ============================================================
        // 4. ONTMASKER DE TIJDREIZIGER
        // ============================================================
        const detectiveProgressEl = document.getElementById('detective-progress');
        const detectivePillsEl = document.getElementById('detective-pills');
        const detectiveStageEl = document.getElementById('detective-stage');
        let detectiveIdx = 0;

        function renderDetective() {
            const scene = DATA.TIME_TRAVELER_SCENES[detectiveIdx];
            detectiveProgressEl.textContent = `Scène ${detectiveIdx + 1} / ${DATA.TIME_TRAVELER_SCENES.length}`;

            detectivePillsEl.innerHTML = DATA.TIME_TRAVELER_SCENES.map((sc, i) => `
                <button type="button" class="milestone-pill ${i === detectiveIdx ? 'active' : ''}" data-sc="${i}">
                    Scène ${i + 1}
                </button>
            `).join('');

            detectiveStageEl.innerHTML = `
                <div class="nl-callout" style="margin-bottom:0.85rem; background-color:var(--accent-teal-soft); border-color:var(--accent-teal);">
                    <strong>📍 Plaats &amp; Tijd: ${Shared.escapeHtml(scene.tijdperk)}</strong>
                    ${Shared.renderRichText(scene.situatie)}
                </div>
                <div class="scene-grid" id="scene-items-grid">
                    ${scene.items.map(it => `
                        <button type="button" class="scene-item-btn" data-it="${it.id}">
                            <div style="font-size:2.4rem; margin-bottom:0.35rem;">${it.icoon}</div>
                            <strong style="display:block;">${Shared.escapeHtml(it.label)}</strong>
                            <span style="font-size:0.85rem; color:var(--text-muted);">${Shared.escapeHtml(it.hint)}</span>
                        </button>
                    `).join('')}
                </div>
                <div id="detective-feedback" hidden></div>
            `;

            document.getElementById('scene-items-grid').addEventListener('click', (e) => {
                const btn = e.target.closest('.scene-item-btn');
                if (!btn) return;
                const pickedId = btn.dataset.it;
                const fbEl = document.getElementById('detective-feedback');
                fbEl.hidden = false;

                if (pickedId === scene.fouteId) {
                    btn.classList.add('intruder');
                    document.querySelectorAll('.scene-item-btn').forEach(b => b.disabled = true);
                    Shared.playSound('discover');
                    Shared.recordDiscovery('detective', scene.id);

                    const nextIdx = (detectiveIdx + 1) % DATA.TIME_TRAVELER_SCENES.length;
                    fbEl.innerHTML = `
                        <div class="feedback-box ok">
                            <strong>🕵️ Tijdreiziger ontmaskerd!</strong> ${Shared.renderRichText(scene.uitleg)}
                        </div>
                        <button type="button" class="btn-primary" id="next-scene-btn">Volgende scène →</button>
                    `;
                    document.getElementById('next-scene-btn').addEventListener('click', () => {
                        detectiveIdx = nextIdx;
                        Shared.playSound('click');
                        renderDetective();
                    });
                } else {
                    btn.classList.add('wrong-pick');
                    btn.disabled = true;
                    Shared.playSound('warning');
                    fbEl.innerHTML = `
                        <div class="feedback-box warn">
                            Nee hoor, die hoort wél echt thuis in het ${Shared.escapeHtml(scene.tijdperk)}! Zoek verder...
                        </div>
                    `;
                }
            });
        }

        detectivePillsEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.milestone-pill');
            if (!btn) return;
            detectiveIdx = Number(btn.dataset.sc);
            Shared.playSound('click');
            renderDetective();
        });

        // ============================================================
        // 5. GROOTTE-VERGELIJKER (EXACTE VECTOR SCHAAL)
        // ============================================================
        const sizeCreaturePills = document.getElementById('size-creature-pills');
        const sizeRefPills = document.getElementById('size-ref-pills');
        const sizeSvg = document.getElementById('size-compare-svg');
        const sizeFactBox = document.getElementById('size-fact-box');

        let activeCreatureId = 'velociraptor';
        let activeRefId = 'kind';

        // Normalized 100x100 silhouettes anchored cleanly at bottom y=100
        function silhouetteMarkup(type, fillColor) {
            switch (type) {
                case 'kid':
                    return `<g fill="${fillColor}">
                        <circle cx="50" cy="14" r="10"/>
                        <rect x="38" y="26" width="24" height="36" rx="8"/>
                        <rect x="27" y="28" width="9" height="28" rx="4"/>
                        <rect x="64" y="28" width="9" height="28" rx="4"/>
                        <rect x="40" y="62" width="9" height="38" rx="4"/>
                        <rect x="51" y="62" width="9" height="38" rx="4"/>
                    </g>`;
                case 'bike':
                    return `<g stroke="${fillColor}" stroke-width="5" fill="none" stroke-linecap="round">
                        <circle cx="24" cy="72" r="22"/>
                        <circle cx="76" cy="72" r="22"/>
                        <path d="M24 72 L46 72 L64 42 L38 42 Z"/>
                        <path d="M76 72 L60 28 L72 24"/>
                        <path d="M38 42 L34 28 L46 28"/>
                    </g>`;
                case 'bus':
                    return `<g>
                        <rect x="3" y="16" width="94" height="66" rx="10" fill="#e09f3e"/>
                        <rect x="8" y="26" width="18" height="22" rx="3" fill="#fffdf8"/>
                        <rect x="30" y="26" width="18" height="22" rx="3" fill="#fffdf8"/>
                        <rect x="52" y="26" width="18" height="22" rx="3" fill="#fffdf8"/>
                        <rect x="74" y="26" width="16" height="22" rx="3" fill="#fffdf8"/>
                        <circle cx="23" cy="84" r="14" fill="#1a2530"/>
                        <circle cx="77" cy="84" r="14" fill="#1a2530"/>
                    </g>`;
                case 'school':
                    return `<g>
                        <rect x="6" y="16" width="88" height="84" fill="#b56548"/>
                        <polygon points="2,16 50,2 98,16" fill="#2b3d4f"/>
                        ${[24, 48, 72].map(y => [16, 42, 68].map(x => `<rect x="${x}" y="${y}" width="16" height="14" fill="#f3d79e"/>`).join('')).join('')}
                        <rect x="42" y="80" width="16" height="20" fill="#1a2530"/>
                    </g>`;
                case 'trilobite':
                    return `<g fill="${fillColor}">
                        <ellipse cx="50" cy="58" rx="42" ry="30"/>
                        <path d="M24 38 L24 78 M42 32 L42 84 M60 32 L60 84 M76 38 L76 78" stroke="#fffdf8" stroke-width="3"/>
                    </g>`;
                case 'dragonfly':
                    return `<g fill="${fillColor}">
                        <ellipse cx="50" cy="55" rx="8" ry="32"/>
                        <ellipse cx="26" cy="40" rx="24" ry="8" opacity="0.65"/>
                        <ellipse cx="74" cy="40" rx="24" ry="8" opacity="0.65"/>
                        <ellipse cx="28" cy="56" rx="20" ry="7" opacity="0.55"/>
                        <ellipse cx="72" cy="56" rx="20" ry="7" opacity="0.55"/>
                    </g>`;
                case 'raptor':
                    return `<g fill="${fillColor}">
                        <path d="M6 48 Q26 42 48 54 L66 36 C70 22 76 16 86 18 C92 19 94 26 88 30 L76 34 L68 58 L62 96 L54 96 L54 68 L44 68 L40 96 L32 96 L38 64 Q18 58 6 48 Z"/>
                    </g>`;
                case 'mammoth':
                    return `<g fill="${fillColor}">
                        <path d="M12 68 C10 38 28 22 50 22 C66 22 76 30 78 46 C84 56 84 82 94 74 C96 86 80 94 70 72 L70 98 L58 98 L58 76 L36 76 L36 98 L24 98 L24 74 L14 78 Z"/>
                        <path d="M74 58 Q96 64 92 42" stroke="#f6f2e8" stroke-width="5" fill="none" stroke-linecap="round"/>
                    </g>`;
                case 'triceratops':
                    return `<g fill="${fillColor}">
                        <path d="M8 66 Q24 44 54 44 L66 22 L76 36 L94 34 L94 46 L86 58 L78 72 L74 98 L62 98 L62 76 L36 76 L36 98 L24 98 L24 74 L6 74 Z"/>
                        <path d="M74 36 L96 22 M76 46 L96 42" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/>
                    </g>`;
                case 'trex':
                    return `<g fill="${fillColor}">
                        <path d="M4 52 Q24 42 46 44 L66 16 C78 10 92 14 96 26 L78 32 L92 38 L76 46 L68 62 L62 98 L50 98 L50 70 L38 70 L32 98 L20 98 L30 62 Q14 58 4 52 Z"/>
                    </g>`;
                case 'mosasaurus':
                    return `<g fill="${fillColor}">
                        <path d="M4 54 Q26 40 52 44 L76 34 L96 42 L80 54 L94 60 L70 64 Q44 74 4 54 Z"/>
                        <polygon points="56,64 46,88 64,68"/>
                        <polygon points="30,60 22,82 38,62"/>
                    </g>`;
                case 'brachiosaurus':
                default:
                    return `<g fill="${fillColor}">
                        <path d="M6 78 Q22 66 44 62 L66 14 C70 6 82 6 84 14 L74 22 L62 66 L62 98 L52 98 L52 76 L32 76 L32 98 L22 98 L22 76 L6 84 Z"/>
                    </g>`;
            }
        }

        function renderSizeComparator() {
            sizeCreaturePills.innerHTML = DATA.SIZE_CREATURES.map(c => `
                <button type="button" class="milestone-pill ${c.id === activeCreatureId ? 'active' : ''}" data-cr="${c.id}">
                    ${Shared.escapeHtml(c.naam.split('(')[0].trim())}
                </button>
            `).join('');

            const refButtonsHtml = DATA.SIZE_REFERENCES.map(r => `
                <button type="button" class="milestone-pill ${`ref:${r.id}` === activeRefId || r.id === activeRefId ? 'active' : ''}" data-rf="ref:${r.id}">
                    ${Shared.escapeHtml(r.naam)}
                </button>
            `).join('');

            const vsCreaturesHtml = DATA.SIZE_CREATURES.map(c => `
                <button type="button" class="milestone-pill ${`cr:${c.id}` === activeRefId ? 'active' : ''}" data-rf="cr:${c.id}">
                    🆚 ${Shared.escapeHtml(c.naam.split('(')[0].trim())}
                </button>
            `).join('');

            sizeRefPills.innerHTML = `${refButtonsHtml}${vsCreaturesHtml}`;

            const cr = DATA.SIZE_CREATURES.find(c => c.id === activeCreatureId) || DATA.SIZE_CREATURES[0];
            let rf;
            let rfColor = '#1d5c63';
            let isCreatureVsCreature = false;
            if (String(activeRefId).startsWith('cr:')) {
                const targetId = activeRefId.slice(3);
                const other = DATA.SIZE_CREATURES.find(c => c.id === targetId);
                if (other) {
                    rf = other;
                    rfColor = other.kleur;
                    isCreatureVsCreature = true;
                }
            } else {
                const targetId = String(activeRefId).startsWith('ref:') ? activeRefId.slice(4) : activeRefId;
                rf = DATA.SIZE_REFERENCES.find(r => r.id === targetId) || DATA.SIZE_REFERENCES[0];
            }

            const groundY = 242;
            const gapM = Math.max(0.8, Math.max(cr.lengteM, rf.lengteM) * 0.14);
            const totalW_M = cr.lengteM + rf.lengteM + gapM;
            const maxH_M = Math.max(cr.hoogteM, rf.hoogteM);

            const pxPerM = Math.min(680 / totalW_M, 196 / maxH_M);
            const refW = Math.max(10, rf.lengteM * pxPerM);
            const refH = Math.max(10, rf.hoogteM * pxPerM);
            const crW = Math.max(12, cr.lengteM * pxPerM);
            const crH = Math.max(10, cr.hoogteM * pxPerM);
            const gapPx = gapM * pxPerM;

            const startX = (800 - (refW + gapPx + crW)) / 2;
            const refX = startX;
            const refY = groundY - refH;
            const crX = startX + refW + gapPx;
            const crY = groundY - crH;

            sizeSvg.innerHTML = `
                <line x1="20" y1="${groundY}" x2="780" y2="${groundY}" stroke="#7e6c50" stroke-width="3"/>
                <g transform="translate(${refX.toFixed(1)}, ${refY.toFixed(1)}) scale(${(refW / 100).toFixed(4)}, ${(refH / 100).toFixed(4)})">
                    ${silhouetteMarkup(rf.svgType, rfColor)}
                </g>
                <text x="${(refX + refW / 2).toFixed(1)}" y="${groundY + 24}" text-anchor="middle" font-size="13" font-weight="800" fill="${rfColor}">
                    ${Shared.escapeHtml(rf.naam)} (${rf.hoogteM.toString().replace('.', ',')} m hoog · ${rf.lengteM.toString().replace('.', ',')} m lang)
                </text>

                <g transform="translate(${crX.toFixed(1)}, ${crY.toFixed(1)}) scale(${(crW / 100).toFixed(4)}, ${(crH / 100).toFixed(4)})">
                    ${silhouetteMarkup(cr.svgType, cr.kleur)}
                </g>
                <text x="${(crX + crW / 2).toFixed(1)}" y="${groundY + 46}" text-anchor="middle" font-size="13" font-weight="800" fill="${cr.kleur}">
                    ${Shared.escapeHtml(cr.naam)} (${cr.hoogteM.toString().replace('.', ',')} m hoog · ${cr.lengteM.toString().replace('.', ',')} m lang)
                </text>
            `;

            const ratioLen = (cr.lengteM / rf.lengteM).toFixed(1).replace('.', ',');
            const compareNote = isCreatureVsCreature
                ? `<br><strong>Vergelijking:</strong> ${Shared.escapeHtml(cr.naam.split('(')[0].trim())} is ongeveer <strong>${ratioLen}×</strong> zo lang als ${Shared.escapeHtml(rf.naam.split('(')[0].trim())}!`
                : '';

            sizeFactBox.innerHTML = `
                <strong>📏 ${Shared.escapeHtml(cr.naam)} (${Shared.escapeHtml(cr.tijdperk)})</strong>
                ${Shared.renderRichText(cr.feitje)}${compareNote}
            `;
        }

        sizeCreaturePills.addEventListener('click', (e) => {
            const btn = e.target.closest('.milestone-pill');
            if (!btn) return;
            activeCreatureId = btn.dataset.cr;
            Shared.playSound('click');
            renderSizeComparator();
        });

        sizeRefPills.addEventListener('click', (e) => {
            const btn = e.target.closest('.milestone-pill');
            if (!btn) return;
            activeRefId = btn.dataset.rf;
            Shared.playSound('click');
            renderSizeComparator();
        });

        document.addEventListener('keydown', (e) => {
            if (panels.earlier.hidden || Shared.isInputFocused(e)) return;
            if (e.key === '1' || e.key === 'ArrowLeft') {
                const btnA = earlierStageEl.querySelector('.duel-card[data-pick="A"]:not(:disabled)');
                if (btnA) { e.preventDefault(); btnA.click(); }
            } else if (e.key === '2' || e.key === 'ArrowRight') {
                const btnB = earlierStageEl.querySelector('.duel-card[data-pick="B"]:not(:disabled)');
                if (btnB) { e.preventDefault(); btnB.click(); }
            } else if (e.key === 'Enter') {
                const nextBtn = document.getElementById('next-duel-btn');
                if (nextBtn) { e.preventDefault(); nextBtn.click(); }
            }
        });

        // Init alle 5 modules + URL hash check
        renderSurvival();
        renderWhatIf();
        renderEarlierDuel();
        renderDetective();
        renderSizeComparator();

        const hash = window.location.hash.replace('#', '');
        if (hash && panels[hash]) {
            switchTab(hash);
        }
    });
})();
