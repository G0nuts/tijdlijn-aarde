(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const DATA = window.TijdlijnApp.DATA;
        const Shared = window.TijdlijnApp.Shared;

        Shared.initPage({
            activePage: 'opgravingen',
            pageTitle: 'Aardlagen-Opgraving',
            pageSubtitle: 'Hoe dieper de aardlaag, hoe ouder het fossiel (wet van superpositie).'
        });

        const strataStackEl = document.getElementById('strata-stack');
        const miniFindsEl = document.getElementById('mini-finds-grid');
        const labStatusEl = document.getElementById('lab-status');
        const labBodyEl = document.getElementById('lab-body');
        const scannerSubEl = document.getElementById('scanner-sub');

        const hudFound = document.getElementById('hud-found');
        const hudEnergyLabel = document.getElementById('hud-energy-label');
        const hudEnergy = document.getElementById('hud-energy');
        const hudScans = document.getElementById('hud-scans');
        const hudScore = document.getElementById('hud-score');

        const difficultySelect = document.getElementById('difficulty-select');
        const toolBtns = document.querySelectorAll('.tool-btn');
        const timerToggle = document.getElementById('timer-mode-toggle');
        const newExpBtn = document.getElementById('new-expedition-btn');

        const summaryModal = document.getElementById('excavation-summary-modal');
        const summaryTitle = document.getElementById('summary-title');
        const summaryBody = document.getElementById('summary-body');
        const closeSummaryBtn = document.getElementById('close-summary-btn');
        const summaryRestartBtn = document.getElementById('summary-restart-btn');
        const summaryVeldboekBtn = document.getElementById('summary-veldboek-btn');

        const COLS = 6;
        const DIFF_CONFIG = {
            easy: { fossilTarget: 6, energy: 48, scans: 6, timeSec: 75 },
            medium: { fossilTarget: 8, energy: 42, scans: 5, timeSec: 60 },
            hard: { fossilTarget: 10, energy: 38, scans: 4, timeSec: 45 }
        };

        const ERA_CHOICES = [
            { id: 'kenozoicum', label: '🦁 Kenozoïcum (0 – 66 mln jaar)' },
            { id: 'krijt', label: '🦖 Mesozoïcum · Krijt (66 – 145 mln jaar)' },
            { id: 'jura_trias', label: '🦕 Mesozoïcum · Jura & Trias (145 – 252 mln)' },
            { id: 'paleozoicum', label: '🪲 Paleozoïcum (252 – 541 mln jaar)' },
            { id: 'precambrium', label: '🪨 Precambrium (> 541 mln jaar)' }
        ];

        let difficulty = 'easy';
        let currentTool = 'shovel';
        let timerMode = false;
        let timerInterval = null;
        let state = null;

        function shuffle(arr) {
            const copy = [...arr];
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function startNewExpedition() {
            clearInterval(timerInterval);
            Shared.stopSpeaking();
            const cfg = DIFF_CONFIG[difficulty];

            // Selecteer fossielen verdeeld over alle 5 lagen, en maak de totale set precies cfg.fossilTarget
            const fossilsByLayer = {};
            DATA.STRATA_LAYERS.forEach(l => {
                fossilsByLayer[l.id] = shuffle(DATA.FOSSILS.filter(f => f.layerId === l.id));
            });

            const chosenFossils = [];
            // Eerst 1 uit elke laag (5 stuks)
            DATA.STRATA_LAYERS.forEach(l => {
                if (fossilsByLayer[l.id].length > 0 && chosenFossils.length < cfg.fossilTarget) {
                    chosenFossils.push(fossilsByLayer[l.id].pop());
                }
            });
            // Vul aan uit overgebleven fossielen
            const remainingPool = shuffle(Object.values(fossilsByLayer).flat());
            while (chosenFossils.length < cfg.fossilTarget && remainingPool.length > 0) {
                chosenFossils.push(remainingPool.pop());
            }

            // Bouw grid-data per laag
            const grid = DATA.STRATA_LAYERS.map((layer, rowIdx) => {
                const layerFossils = chosenFossils.filter(f => f.layerId === layer.id);
                const colIndices = shuffle(Array.from({ length: COLS }, (_, i) => i));
                const fossilAtCol = {};
                layerFossils.forEach((f, idx) => {
                    fossilAtCol[colIndices[idx]] = f;
                });

                const cells = Array.from({ length: COLS }, (_, colIdx) => ({
                    row: rowIdx,
                    col: colIdx,
                    layerId: layer.id,
                    rockHp: layer.hardheid,
                    maxHp: layer.hardheid,
                    fossil: fossilAtCol[colIdx] || null,
                    status: 'buried', // 'buried' | 'exposed' | 'cleaned' | 'empty' | 'damaged'
                    scanned: null,    // null | 'hit' | 'clear'
                    hammerWarned: false
                }));

                return { layer, cells };
            });

            state = {
                active: true,
                grid,
                totalFossils: chosenFossils.length,
                determinedCount: 0,
                damagedCount: 0,
                energy: cfg.energy,
                scansLeft: cfg.scans,
                timeLeft: cfg.timeSec,
                score: 0,
                labPausedTimer: false,
                activeLabCell: null,
                labFirstAttempt: true,
                kpgClicked: false,
                discoveredFossils: []
            };

            labStatusEl.innerHTML = Shared.renderRichText(
                'Volgens de wet van superpositie ligt jong zand boven en oud gesteente diep onderaan. Kies gereedschap (toetsen 1–4) of klik op de K-Pg aslaag!'
            );
            labBodyEl.innerHTML = '';
            renderMiniFinds();
            renderBoard();
            updateHud();

            if (timerMode) {
                startTimer();
            }
        }

        function startTimer() {
            clearInterval(timerInterval);
            timerInterval = setInterval(() => {
                if (!state || !state.active || !timerMode) return;
                if (state.labPausedTimer) return; // Pausert automatisch tijdens lezen/determineren!
                state.timeLeft--;
                updateHud();
                if (state.timeLeft <= 0) {
                    finishExpedition('De expeditiemeter is verlopen!');
                }
            }, 1000);
        }

        function updateHud() {
            hudFound.textContent = `${state.determinedCount} / ${state.totalFossils}`;
            if (timerMode) {
                hudEnergyLabel.textContent = state.labPausedTimer ? '⏸️' : '⏱️';
                hudEnergy.textContent = `${state.timeLeft}s`;
                hudEnergy.style.color = state.timeLeft <= 10 ? 'var(--danger)' : 'var(--accent-teal)';
            } else {
                hudEnergyLabel.textContent = '⚡';
                hudEnergy.textContent = state.energy;
                hudEnergy.style.color = state.energy <= 6 ? 'var(--danger)' : 'var(--accent-teal)';
            }
            if (hudScans) hudScans.textContent = state.scansLeft;
            scannerSubEl.textContent = state.scansLeft;
            hudScore.textContent = state.score;
        }

        function renderBoard() {
            const parts = [];
            state.grid.forEach((rowObj, rIdx) => {
                const { layer, cells } = rowObj;
                const cellsHtml = cells.map((cell, cIdx) => {
                    const classes = ['dig-cell'];
                    let content = '';
                    let title = `${layer.naam} — druk om te onderzoeken`;

                    if (cell.status === 'buried') {
                        classes.push(`rock-${cell.rockHp}`);
                        if (cell.rockHp === 2) content = '🪨';
                        else if (cell.rockHp === 1) content = '▫';
                        else content = '';
                    } else if (cell.status === 'exposed') {
                        classes.push('exposed');
                        content = cell.fossil ? cell.fossil.icoon : '?';
                        title = 'Blootgelegd! Maak schoon met de Borstel';
                    } else if (cell.status === 'cleaned') {
                        classes.push('cleaned');
                        content = cell.fossil ? cell.fossil.icoon : '✓';
                        title = cell.fossil ? cell.fossil.naam : 'Onderzocht';
                    } else if (cell.status === 'empty') {
                        classes.push('empty-dug');
                        content = '·';
                        title = 'Leeg stuk aardlaag';
                    } else if (cell.status === 'damaged') {
                        classes.push('damaged');
                        content = '💔';
                        title = 'Helaas beschadigd door te hard slaan';
                    }

                    if (cell.scanned === 'hit' && cell.status === 'buried') {
                        classes.push('scanned-hit');
                    } else if (cell.scanned === 'clear' && cell.status === 'buried') {
                        classes.push('scanned-clear');
                    }

                    return `<button type="button" class="${classes.join(' ')}" data-row="${rIdx}" data-col="${cIdx}" title="${Shared.escapeHtml(title)}">${content}</button>`;
                }).join('');

                parts.push(`
                    <div class="stratum-row ${layer.kleurClass}">
                        <div class="stratum-label">
                            <strong>${Shared.escapeHtml(layer.naam)}</strong>
                            <span>${Shared.escapeHtml(layer.tijdperkLabel)}</span>
                            <span>${Shared.escapeHtml(layer.diepte)}</span>
                        </div>
                        <div class="stratum-cells">${cellsHtml}</div>
                    </div>
                `);

                if (layer.hasKpgBelow) {
                    parts.push(`
                        <button type="button" class="kpg-band" id="kpg-iridium-band">
                            <span>☄️ K-Pg Iridium-aslaag (66 miljoen jaar geleden · Grens Krijt / Kenozoïcum)</span>
                            <span>${state.kpgClicked ? '✅ Onderzocht' : '🔍 Klik om te onderzoeken!'}</span>
                        </button>
                    `);
                }
            });

            strataStackEl.innerHTML = parts.join('');
        }

        function setLabMessage(msg, type) {
            labStatusEl.innerHTML = '';
            const cls = type ? `feedback-box ${type}` : '';
            labStatusEl.innerHTML = cls
                ? `<div class="${cls}" style="margin:0;">${msg}</div>`
                : msg;
        }

        function openKpgInvestigation() {
            if (!state) return;
            state.labPausedTimer = true;
            updateHud();
            const isFirst = !state.kpgClicked;
            state.kpgClicked = true;
            if (isFirst) {
                state.score += 25;
                Shared.recordDiscovery('kpg');
                Shared.playSound('discover');
            } else {
                Shared.playSound('pop');
            }
            updateHud();
            renderBoard();

            setLabMessage('☄️ Bijzondere Geologische Vondst!', 'ok');
            const uitlegTekst = 'Dit dunne donkere bandje zit over de hele wereld precies op 66 miljoen jaar geleden! Het zit vol iridium — een zeldzaam metaal uit de ruimte dat neerkwam na de reuzenmeteoriet bij Mexico. Onder deze streep liggen dinosaurusbotten; erboven vind je géén enkele niet-vogeldinosaurus meer!';
            labBodyEl.innerHTML = `
                <div class="lab-fossil-badge">☄️🪨</div>
                <h4>De K-Pg Iridium-aslaag</h4>
                <p>${Shared.renderRichText(uitlegTekst)}</p>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="btn-speech" id="lab-speech-btn">🔊 Lees voor</button>
                    <button type="button" class="btn-primary btn-small" id="lab-resume-btn">Verder graven</button>
                </div>
            `;
            document.getElementById('lab-speech-btn').addEventListener('click', (e) => {
                Shared.speakText(`De K-Pg Iridium-aslaag. ${uitlegTekst}`, e.currentTarget);
            });
            document.getElementById('lab-resume-btn').addEventListener('click', () => {
                Shared.stopSpeaking();
                state.labPausedTimer = false;
                labBodyEl.innerHTML = '';
                setLabMessage('Kies je volgende gereedschap en graaf verder!');
                updateHud();
            });
        }

        function openDetectiveLab(cell) {
            const fossil = cell.fossil;
            state.activeLabCell = cell;
            state.labFirstAttempt = true;
            state.labPausedTimer = true; // Tijd stopt netjes zolang de leerling leest & nadenkt!
            updateHud();

            setLabMessage('🧹 Netjes schoongeborsteld! Bepaal nu zelf uit welk tijdperk hij komt:', 'ok');

            const choicesHtml = ERA_CHOICES.map(ch => `
                <button type="button" class="era-guess-btn" data-guess-era="${ch.id}">${Shared.escapeHtml(ch.label)}</button>
            `).join('');

            labBodyEl.innerHTML = `
                <div class="lab-fossil-badge">${fossil.icoon}</div>
                <h4>${Shared.escapeHtml(fossil.naam)}</h4>
                <p>${Shared.renderRichText(fossil.beschrijving)}</p>
                <p class="nl-callout" style="margin-bottom:0.75rem;"><strong>🇳🇱 Link met Nederland:</strong> ${Shared.renderRichText(fossil.nlLink)}</p>
                <button type="button" class="btn-speech" id="lab-speech-btn" style="margin-bottom:0.85rem;">🔊 Lees voor</button>

                <div style="border-top:1px solid var(--border-soft); padding-top:0.75rem;">
                    <strong>🔎 Fossiel-Detective: uit welke tijd komt dit fossiel?</strong>
                    <div id="lab-guess-feedback" class="feedback-box" hidden></div>
                    <div class="era-guess-grid" id="era-guess-grid">${choicesHtml}</div>
                </div>
            `;

            document.getElementById('lab-speech-btn').addEventListener('click', (e) => {
                Shared.speakText(`${fossil.naam}. ${fossil.beschrijving} Link met Nederland: ${fossil.nlLink}`, e.currentTarget);
            });

            document.getElementById('era-guess-grid').addEventListener('click', (e) => {
                const btn = e.target.closest('.era-guess-btn');
                if (!btn) return;
                const guessId = btn.dataset.guessEra;
                const fb = document.getElementById('lab-guess-feedback');

                if (guessId === fossil.juisteEraId) {
                    const bonus = state.labFirstAttempt ? 15 : 5;
                    const gained = fossil.punten + bonus;
                    state.score += gained;
                    state.determinedCount++;
                    state.discoveredFossils.push(fossil);
                    state.labPausedTimer = false;
                    state.activeLabCell = null;

                    Shared.playSound('success');
                    Shared.recordDiscovery('fossil', fossil.id, fossil);
                    renderMiniFinds();
                    updateHud();

                    fb.hidden = false;
                    fb.className = 'feedback-box ok';
                    fb.innerHTML = `✅ Helemaal juist! <strong>${Shared.escapeHtml(fossil.eraLabel)}</strong> (${Shared.escapeHtml(fossil.ouderdom)}). +${gained} punten!<br>Toegevoegd aan jouw Mini-Tijdlijn &amp; Veldboek.`;

                    document.getElementById('era-guess-grid').innerHTML =
                        `<button type="button" class="btn-primary" id="lab-done-btn" style="margin-top:0.5rem;">Doorgaan met opgraven →</button>`;
                    document.getElementById('lab-done-btn').addEventListener('click', () => {
                        Shared.stopSpeaking();
                        labBodyEl.innerHTML = '';
                        setLabMessage('Pak je gereedschap voor het volgende fossiel!');
                    });

                    checkIfExpeditionEnded();
                } else {
                    state.labFirstAttempt = false;
                    btn.disabled = true;
                    btn.style.opacity = '0.5';
                    Shared.playSound('warning');
                    fb.hidden = false;
                    fb.className = 'feedback-box warn';
                    fb.innerHTML = `🤔 Nog niet helemaal! <strong>Stratigrafie-hint:</strong> ${Shared.escapeHtml(fossil.detectiveHint)}`;
                }
            });
        }

        function renderMiniFinds() {
            if (!state || state.discoveredFossils.length === 0) {
                miniFindsEl.innerHTML = '<p style="color:var(--text-muted); font-style:italic; margin:0;">Nog geen fossielen gedetermineerd in deze ronde — borstel een vondst schoon om te beginnen!</p>';
                return;
            }
            const orderMap = { precambrium: 1, paleozoicum: 2, jura_trias: 3, krijt: 4, kenozoicum: 5 };
            const sorted = [...state.discoveredFossils].sort((a, b) => (orderMap[a.juisteEraId] || 0) - (orderMap[b.juisteEraId] || 0));

            miniFindsEl.innerHTML = sorted.map(f => `
                <div class="mini-find-item">
                    <div style="font-size:1.6rem;">${f.icoon}</div>
                    <strong>${Shared.escapeHtml(f.naam)}</strong>
                    <div style="color:var(--accent-terracotta-dark); font-weight:700;">${Shared.escapeHtml(f.eraLabel)}</div>
                    <div style="color:var(--text-muted); font-size:0.8rem;">${Shared.escapeHtml(f.ouderdom)}</div>
                </div>
            `).join('');
        }

        function useEnergy() {
            if (!timerMode) {
                state.energy = Math.max(0, state.energy - 1);
            }
        }

        function handleCellClick(row, col, cellEl) {
            if (!state || !state.active) return;
            if (state.activeLabCell) {
                setLabMessage('🔎 Maak eerst je onderzoek in het lab hieronder af voordat je verder graaft!', 'warn');
                Shared.playSound('warning');
                return;
            }
            labBodyEl.innerHTML = '';

            const cell = state.grid[row].cells[col];

            // 1. Grondradar (scanner): kost geen energie, gebruikt 1 lading en scant 3x3
            if (currentTool === 'scanner') {
                if (state.scansLeft <= 0) {
                    setLabMessage('🔋 Je grondradar-batterijen zijn leeg voor deze expeditie!', 'warn');
                    Shared.playSound('warning');
                    return;
                }
                state.scansLeft--;
                Shared.playSound('scan');
                let hits = 0;
                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        const nr = row + dr;
                        const nc = col + dc;
                        if (nr >= 0 && nr < state.grid.length && nc >= 0 && nc < COLS) {
                            const target = state.grid[nr].cells[nc];
                            if (target.status === 'buried') {
                                if (target.fossil) {
                                    target.scanned = 'hit';
                                    hits++;
                                } else {
                                    target.scanned = 'clear';
                                }
                            }
                        }
                    }
                }
                setLabMessage(
                    hits > 0
                        ? `🔍 Grondradar ziet <strong>${hits} fossiel${hits === 1 ? '' : 'en'}</strong> in de geel oplichtende vakjes rond deze plek!`
                        : '🔍 Grondradar gescand: niets verborgen in dit 3×3-vak!',
                    hits > 0 ? 'ok' : ''
                );
                updateHud();
                renderBoard();
                return;
            }

            if (cell.status === 'cleaned' || cell.status === 'empty' || cell.status === 'damaged') {
                return;
            }

            // 2. Schep (shovel)
            if (currentTool === 'shovel') {
                if (cell.status === 'exposed') {
                    setLabMessage('⚠️ Dit fossiel ligt al bloot! Pak de <strong>🧹 Borstel</strong> om het veilig schoon te maken.', 'warn');
                    Shared.playSound('warning');
                    return;
                }
                if (cell.rockHp > 0) {
                    setLabMessage('🪨 Te harde steen voor de schep! Breek eerst de rots met de <strong>🔨 Hamer</strong> (kostte geen energie).', 'warn');
                    Shared.playSound('warning');
                    return;
                }
                // rockHp === 0 (zacht zand/klei)
                useEnergy();
                Shared.playSound('shovel');
                if (cell.fossil) {
                    cell.status = 'exposed';
                    setLabMessage('👀 Je schep raakt iets in het zand! Schakel nu naar de <strong>🧹 Borstel</strong> om het op te graven.', 'ok');
                } else {
                    cell.status = 'empty';
                    setLabMessage('Hier lag alleen zand en kiezel.');
                }
            }
            // 3. Hamer (hammer)
            else if (currentTool === 'hammer') {
                if (cell.status === 'exposed') {
                    if (!cell.hammerWarned) {
                        cell.hammerWarned = true;
                        Shared.playSound('warning');
                        cellEl.classList.add('warned');
                        setTimeout(() => cellEl.classList.remove('warned'), 400);
                        setLabMessage('⚠️ PAS OP! De hamer is veel te ruw voor dit kwetsbare fossiel! Pak de <strong>🧹 Borstel</strong> — nog één klap en het breekt!', 'err');
                        return;
                    } else {
                        useEnergy();
                        cell.status = 'damaged';
                        state.damagedCount++;
                        Shared.playSound('error');
                        setLabMessage('💔 Au! Door een tweede hamerslag is dit fossiel helaas in stukjes gebroken.', 'err');
                    }
                } else if (cell.rockHp > 0) {
                    useEnergy();
                    cell.rockHp--;
                    Shared.playSound('hammer');
                    if (cell.rockHp === 0) {
                        if (cell.fossil) {
                            cell.status = 'exposed';
                            setLabMessage('✨ De rots springt open en je ziet een fossiel! Pak snel de <strong>🧹 Borstel</strong>!', 'ok');
                        } else {
                            cell.status = 'empty';
                            setLabMessage('De rots is opengebroken: helaas geen fossiel op dit plekje.');
                        }
                    } else {
                        setLabMessage('🔨 Scheur in de harde steen! Nog één keer slaan met de hamer om hem open te breken.');
                    }
                } else {
                    // rockHp === 0: zachte klei met hamer
                    useEnergy();
                    Shared.playSound('hammer');
                    if (cell.fossil) {
                        cell.status = 'exposed';
                        setLabMessage('👀 Fossiel blootgelegd! Gebruik vanaf hier de <strong>🧹 Borstel</strong> in plaats van de hamer.', 'warn');
                    } else {
                        cell.status = 'empty';
                        setLabMessage('Leeg zandvakje opengehakt.');
                    }
                }
            }
            // 4. Borstel (brush)
            else if (currentTool === 'brush') {
                if (cell.status === 'exposed' && cell.fossil) {
                    useEnergy();
                    cell.status = 'cleaned';
                    Shared.playSound('brush');
                    Shared.playSound('discover');
                    renderBoard();
                    updateHud();
                    openDetectiveLab(cell);
                    return;
                }
                if (cell.rockHp > 0) {
                    setLabMessage('🪨 Met een zacht borsteltje kom je niet door hard gesteente! Breek eerst met de <strong>🔨 Hamer</strong> (kostte geen energie).', 'warn');
                    Shared.playSound('warning');
                    return;
                }
                // Zacht zand wegborstelen
                useEnergy();
                Shared.playSound('brush');
                if (cell.fossil) {
                    cell.status = 'exposed';
                    setLabMessage('🧹 Je hebt zand weggeveegd en ziet een fossiel! Borstel nog één keer op dit vakje om hem in het lab te bekijken.', 'ok');
                } else {
                    cell.status = 'empty';
                    setLabMessage('Alleen los zand onder je borstel.');
                }
            }

            renderBoard();
            updateHud();
            checkIfExpeditionEnded();
        }

        function checkIfExpeditionEnded() {
            if (!state || !state.active) return;
            const resolvedTotal = state.determinedCount + state.damagedCount;
            if (resolvedTotal >= state.totalFossils) {
                finishExpedition(
                    state.damagedCount === 0
                        ? `Geweldig! Je hebt alle ${state.totalFossils} fossielen heel opgegraven én goed in de tijd gezet!`
                        : `Klaar! Je hebt ${state.determinedCount} van de ${state.totalFossils} fossielen heel gedetermineerd.`
                );
                return;
            }
            if (!timerMode && state.energy <= 0 && !state.activeLabCell) {
                finishExpedition('Je expeditie-energie voor vandaag is op!');
            }
        }

        function finishExpedition(reasonText) {
            if (!state || !state.active) return;
            state.active = false;
            clearInterval(timerInterval);
            Shared.playSound('discover');

            // Toon niet-gevonden fossielen zachtjes
            state.grid.forEach(rowObj => {
                rowObj.cells.forEach(cell => {
                    if (cell.fossil && cell.status === 'buried') {
                        cell.status = 'exposed';
                    }
                });
            });
            renderBoard();

            summaryTitle.textContent = state.determinedCount === state.totalFossils ? '🏆 Top-Paleontoloog!' : '⛏️ Expeditie Afgelopen';
            summaryBody.innerHTML = `
                <p>${Shared.escapeHtml(reasonText)}</p>
                <div class="vb-stats-grid" style="margin-top:0.75rem;">
                    <div class="vb-mini-stat"><span>Gedetermineerd</span><strong>${state.determinedCount} / ${state.totalFossils}</strong></div>
                    <div class="vb-mini-stat"><span>Totaalscore</span><strong>${state.score} punten</strong></div>
                    <div class="vb-mini-stat"><span>K-Pg aslaag</span><strong>${state.kpgClicked ? '✅ Ontdekt' : '⬜ Gemist'}</strong></div>
                </div>
            `;
            summaryModal.style.display = 'flex';
            Shared.activateModalFocus(summaryModal);
        }

        // Event listeners voor UI
        strataStackEl.addEventListener('click', (e) => {
            if (e.target.closest('#kpg-iridium-band')) {
                openKpgInvestigation();
                return;
            }
            const cellEl = e.target.closest('.dig-cell');
            if (!cellEl) return;
            handleCellClick(Number(cellEl.dataset.row), Number(cellEl.dataset.col), cellEl);
        });

        function selectTool(toolName) {
            currentTool = toolName;
            toolBtns.forEach(b => b.classList.toggle('active', b.dataset.tool === toolName));
            Shared.playSound('click');
        }

        toolBtns.forEach(btn => {
            btn.addEventListener('click', () => selectTool(btn.dataset.tool));
        });

        difficultySelect.addEventListener('change', () => {
            difficulty = difficultySelect.value;
            Shared.playSound('click');
            startNewExpedition();
        });

        timerToggle.addEventListener('change', () => {
            timerMode = timerToggle.checked;
            Shared.playSound('click');
            startNewExpedition();
        });

        newExpBtn.addEventListener('click', () => {
            Shared.playSound('click');
            startNewExpedition();
        });

        function closeSummaryModal() {
            if (summaryModal.style.display !== 'none') {
                summaryModal.style.display = 'none';
                Shared.releaseModalFocus(summaryModal);
            }
        }

        closeSummaryBtn.addEventListener('click', closeSummaryModal);
        summaryModal.addEventListener('click', (e) => {
            if (e.target === summaryModal) closeSummaryModal();
        });
        summaryRestartBtn.addEventListener('click', () => {
            closeSummaryModal();
            startNewExpedition();
        });
        summaryVeldboekBtn.addEventListener('click', () => {
            closeSummaryModal();
            Shared.openVeldboekModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeSummaryModal();
                return;
            }
            if (Shared.isInputFocused(e) || e.ctrlKey || e.metaKey || e.altKey) return;
            const map = { '1': 'shovel', '2': 'hammer', '3': 'brush', '4': 'scanner' };
            if (map[e.key]) {
                selectTool(map[e.key]);
            }
        });

        startNewExpedition();
    });
})();
