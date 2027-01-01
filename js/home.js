(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const DATA = window.TijdlijnApp.DATA;
        const Shared = window.TijdlijnApp.Shared;

        Shared.initPage({
            activePage: 'home',
            pageTitle: 'Reis door de Tijd',
            pageSubtitle: 'Ontdek de 4,6 miljard jaar geschiedenis van de Aarde — en wat er ondertussen in Nederland gebeurde!'
        });

        const erasListEl = document.getElementById('eras-list');
        const orderOldNewBtn = document.getElementById('order-old-new');
        const orderNewOldBtn = document.getElementById('order-new-old');
        const orderInfoEl = document.getElementById('order-explanation');

        const infoPopup = document.getElementById('info-popup');
        const popupTitle = document.getElementById('popup-title');
        const popupTimeBadge = document.getElementById('popup-time-badge');
        const popupContent = document.getElementById('popup-content');
        const infoSpeechBtn = document.getElementById('info-speech-btn');

        const factsPopup = document.getElementById('facts-popup');
        const factCounter = document.getElementById('fact-counter');
        const factText = document.getElementById('fact-text');
        const nextFactBtn = document.getElementById('next-fact-btn');
        const factSpeechBtn = document.getElementById('fact-speech-btn');

        const quizPopup = document.getElementById('quiz-popup');
        const quizButton = document.getElementById('quiz-button');
        const factsButton = document.getElementById('facts-button');
        const quizProgress = document.getElementById('quiz-progress');
        const quizProgressFill = document.getElementById('quiz-progress-fill');
        const quizScoreEl = document.getElementById('quiz-score');
        const quizQuestionEl = document.getElementById('quiz-question');
        const quizOptionsEl = document.getElementById('quiz-options');
        const quizFeedbackEl = document.getElementById('quiz-feedback');
        const submitAnswerBtn = document.getElementById('submit-answer');
        const quizSpeechBtn = document.getElementById('quiz-speech-btn');

        const quizEraFilter = document.getElementById('quiz-era-filter');
        const quizLevelFilter = document.getElementById('quiz-level-filter');
        const infoWorksheetBtn = document.getElementById('info-worksheet-btn');

        let currentOrder = 'old-to-new';
        let currentInfoSpeechText = '';
        let currentEraObject = null;
        let currentFactIndex = 0;

        // Zoek tijdperk of subperiode op ID
        function findEraById(id) {
            for (const era of DATA.ERAS) {
                if (era.id === id) return era;
                if (Array.isArray(era.subperioden)) {
                    const sub = era.subperioden.find(s => s.id === id);
                    if (sub) return sub;
                }
            }
            return null;
        }

        function renderEras() {
            const eras = currentOrder === 'old-to-new'
                ? [...DATA.ERAS]
                : [...DATA.ERAS].reverse();

            erasListEl.innerHTML = eras.map((era, idx) => {
                const subperiods = Array.isArray(era.subperioden)
                    ? (currentOrder === 'old-to-new' ? era.subperioden : [...era.subperioden].reverse())
                    : [];
                const imgAttrs = idx === 0
                    ? 'loading="eager" fetchpriority="high"'
                    : 'loading="lazy" decoding="async"';

                const subHtml = subperiods.length
                    ? `
                        <div class="subperiods-strip">
                            <h3 class="subperiods-title">De ${subperiods.length} perioden binnen het ${Shared.escapeHtml(era.naam)} (${currentOrder === 'old-to-new' ? 'oud → nieuw' : 'jong → oud'})</h3>
                            <div class="subperiods-grid">
                                ${subperiods.map(sub => {
                                    const mediaContent = sub.afbeelding
                                        ? `<img src="${sub.afbeelding}" alt="3D-illustratie van het ${Shared.escapeHtml(sub.naam)}" loading="lazy" decoding="async">`
                                        : `<div class="subperiod-emblem" style="background:${Shared.escapeHtml(sub.kleur)}18; border-color:${Shared.escapeHtml(sub.kleur)}44;">${sub.icoonSvg || ''}</div>`;
                                    return `
                                    <article class="subperiod-card" id="${sub.id}">
                                        <div class="subperiod-media">
                                            ${mediaContent}
                                            <span class="subperiod-time-pill">${Shared.escapeHtml(sub.tijdTekst)}</span>
                                        </div>
                                        <div class="subperiod-body">
                                            <h3>${Shared.escapeHtml(sub.naam)}</h3>
                                            <p>${Shared.renderRichText(sub.samenvatting)}</p>
                                            <button type="button" class="btn-secondary btn-small info-button" data-era="${sub.id}">Meer weten over ${Shared.escapeHtml(sub.naam)}</button>
                                        </div>
                                    </article>
                                `;
                                }).join('')}
                            </div>
                        </div>
                    `
                    : '';

                return `
                    <article class="era-card" id="${era.id}">
                        <div class="era-card-grid">
                            <div class="era-media">
                                <img src="${era.afbeelding}" alt="3D-illustratie van het ${Shared.escapeHtml(era.naam)}" ${imgAttrs}>
                                <span class="era-time-pill">${Shared.escapeHtml(era.tijdTekst)}</span>
                            </div>
                            <div class="era-body">
                                <div class="era-heading-row">
                                    <h2>${Shared.escapeHtml(era.naam)}</h2>
                                </div>
                                <p class="era-subtitle">${Shared.escapeHtml(era.ondertitel)}</p>
                                <p>${Shared.renderRichText(era.samenvatting)}</p>

                                <div class="nl-callout nl-callout-with-globe">
                                    <div class="nl-callout-text">
                                        <strong>🇳🇱 Ondertussen in Nederland: ${Shared.escapeHtml(era.nederland.titel)}</strong>
                                        ${Shared.renderRichText(era.nederland.landschap)}
                                    </div>
                                    ${Shared.renderLatitudeGlobe(era.nederland.latDeg, era.nederland.breedtegraad)}
                                </div>

                                <div class="klasvraag-box" id="klasvraag-${era.id}">
                                    <strong>💬 Klasvraag voor op het digibord:</strong>
                                    ${Shared.escapeHtml(era.klasvraag)}
                                </div>

                                <div class="era-actions">
                                    <button type="button" class="btn-primary info-button" data-era="${era.id}">📖 Meer weten &amp; Dieren</button>
                                    <button type="button" class="btn-secondary btn-small toggle-klasvraag-btn" data-target="klasvraag-${era.id}">💬 Klasvraag</button>
                                    <button type="button" class="btn-secondary btn-small worksheet-btn" data-era="${era.id}">📄 Werkblad</button>
                                </div>
                            </div>
                        </div>
                        ${subHtml}
                    </article>
                `;
            }).join('');
        }

        function setOrder(order) {
            currentOrder = order;
            orderOldNewBtn.classList.toggle('active', order === 'old-to-new');
            orderNewOldBtn.classList.toggle('active', order === 'new-to-old');
            if (order === 'old-to-new') {
                orderInfoEl.innerHTML = '<strong>Volgorde:</strong> Oud → Nieuw (tijdreis)';
            } else {
                orderInfoEl.innerHTML = '<strong>Volgorde:</strong> Nieuw → Oud (zoals aardlagen)';
            }
            renderEras();
            Shared.playSound('click');
        }

        orderOldNewBtn.addEventListener('click', () => setOrder('old-to-new'));
        orderNewOldBtn.addEventListener('click', () => setOrder('new-to-old'));

        // Kliks binnen tijdperken (Meer weten & Klasvraag)
        erasListEl.addEventListener('click', (e) => {
            const infoBtn = e.target.closest('.info-button');
            if (infoBtn) {
                openEraModal(infoBtn.dataset.era);
                return;
            }
            const kvBtn = e.target.closest('.toggle-klasvraag-btn');
            if (kvBtn) {
                const box = document.getElementById(kvBtn.dataset.target);
                if (box) {
                    box.classList.toggle('revealed');
                    Shared.playSound('click');
                }
                return;
            }
            const wsBtn = e.target.closest('.worksheet-btn');
            if (wsBtn) {
                const era = findEraById(wsBtn.dataset.era);
                if (era) Shared.printWorksheet(era);
            }
        });

        function openEraModal(eraId) {
            const era = findEraById(eraId);
            if (!era) return;
            currentEraObject = era;

            Shared.stopSpeaking();
            popupTitle.textContent = `${era.naam} — ${era.ondertitel}`;
            popupTimeBadge.textContent = era.tijdTekst;

            const eventsHtml = era.gebeurtenissen.map(ev => `<li>${Shared.renderRichText(ev)}</li>`).join('');
            const animalsHtml = era.dieren.map(d => `<li>${Shared.renderRichText(d)}</li>`).join('');
            const bannerHtml = era.afbeelding
                ? `<img src="${era.afbeelding}" alt="${Shared.escapeHtml(era.naam)}" class="modal-image-banner">`
                : '';

            popupContent.innerHTML = `
                ${bannerHtml}
                <p>${Shared.renderRichText(era.samenvatting)}</p>

                <div class="modal-section">
                    <h3>⚡ Belangrijke gebeurtenissen</h3>
                    <ul>${eventsHtml}</ul>
                </div>

                <div class="modal-section">
                    <h3>🐾 Bekende dieren en planten</h3>
                    <ul>${animalsHtml}</ul>
                </div>

                <div class="modal-section">
                    <h3>🌦️ Klimaat &amp; Wereldbeeld</h3>
                    <p>${Shared.renderRichText(era.klimaat)}</p>
                </div>

                <div class="nl-callout nl-callout-with-globe modal-section">
                    <div class="nl-callout-text">
                        <strong>🇳🇱 Ondertussen in Nederland (${Shared.escapeHtml(era.nederland.breedtegraad)})</strong>
                        <p class="mb-sm">${Shared.renderRichText(era.nederland.landschap)}</p>
                        <p class="mb-0"><em>Sporen vandaag:</em> ${Shared.renderRichText(era.nederland.sporenVandaag)}</p>
                    </div>
                    ${Shared.renderLatitudeGlobe(era.nederland.latDeg, era.nederland.breedtegraad)}
                </div>

                <div class="klasvraag-box revealed">
                    <strong>💬 Denkvraag voor jou of de klas:</strong>
                    ${Shared.escapeHtml(era.klasvraag)}
                </div>
            `;

            currentInfoSpeechText = [
                `${era.naam}. ${era.tijdTekst}. ${era.ondertitel}.`,
                era.samenvatting,
                'Belangrijke gebeurtenissen:',
                ...era.gebeurtenissen,
                'Bekende dieren en planten:',
                ...era.dieren,
                'Klimaat:',
                era.klimaat,
                `Ondertussen in Nederland: ${era.nederland.landschap} ${era.nederland.sporenVandaag}`
            ].join(' ');

            infoPopup.style.display = 'flex';
            Shared.activateModalFocus(infoPopup);
            Shared.playSound('pop');
            Shared.recordDiscovery('era', era.id);
        }

        infoSpeechBtn.addEventListener('click', () => {
            Shared.speakText(currentInfoSpeechText, infoSpeechBtn);
        });

        if (infoWorksheetBtn) {
            infoWorksheetBtn.addEventListener('click', () => {
                if (currentEraObject) Shared.printWorksheet(currentEraObject);
            });
        }

        // Leuke Weetjes modal
        function showFactAtIndex(idx) {
            const facts = DATA.FUN_FACTS;
            currentFactIndex = (idx + facts.length) % facts.length;
            const current = facts[currentFactIndex];
            factCounter.textContent = `Weetje ${currentFactIndex + 1} van ${facts.length}`;
            factText.innerHTML = Shared.renderRichText(current);
        }

        factsButton.addEventListener('click', () => {
            Shared.stopSpeaking();
            const startIdx = Math.floor(Math.random() * DATA.FUN_FACTS.length);
            showFactAtIndex(startIdx);
            factsPopup.style.display = 'flex';
            Shared.activateModalFocus(factsPopup);
            Shared.playSound('pop');
        });

        nextFactBtn.addEventListener('click', () => {
            Shared.stopSpeaking();
            showFactAtIndex(currentFactIndex + 1);
            Shared.playSound('click');
        });

        factSpeechBtn.addEventListener('click', () => {
            Shared.speakText(DATA.FUN_FACTS[currentFactIndex], factSpeechBtn);
        });

        // Verbeterde Quiz met uitleg & herkansing-ronde (geen setTimeout race condition!)
        let quizState = {
            deck: [],
            missedQuestions: [],
            isRetryRound: false,
            index: 0,
            selectedIdx: null,
            phase: 'answering', // 'answering' | 'reviewed' | 'finished'
            score: 0,
            firstTryCorrect: 0
        };

        function getFilteredQuizDeck() {
            const eraVal = quizEraFilter ? quizEraFilter.value : 'all';
            const levelVal = quizLevelFilter ? quizLevelFilter.value : 'all';
            const filtered = DATA.QUIZ_QUESTIONS.filter(q => {
                const matchEra = eraVal === 'all' || q.era === eraVal;
                const matchLevel = levelVal === 'all' || q.niveau === levelVal;
                return matchEra && matchLevel;
            });
            return filtered.length ? filtered : [...DATA.QUIZ_QUESTIONS];
        }

        function startQuiz() {
            Shared.stopSpeaking();
            const deck = getFilteredQuizDeck();
            quizState = {
                deck: [...deck],
                totalInitial: deck.length,
                isFullQuiz: deck.length === DATA.QUIZ_QUESTIONS.length,
                missedQuestions: [],
                isRetryRound: false,
                index: 0,
                selectedIdx: null,
                phase: 'answering',
                score: 0,
                firstTryCorrect: 0
            };
            renderQuizQuestion();
            quizPopup.style.display = 'flex';
            Shared.activateModalFocus(quizPopup);
            Shared.playSound('pop');
        }

        if (quizEraFilter) quizEraFilter.addEventListener('change', startQuiz);
        if (quizLevelFilter) quizLevelFilter.addEventListener('change', startQuiz);

        function renderQuizQuestion() {
            const q = quizState.deck[quizState.index];
            quizState.selectedIdx = null;
            quizState.phase = 'answering';

            const roundLabel = quizState.isRetryRound ? '🔁 Herkansing · ' : '';
            quizProgress.textContent = `${roundLabel}Vraag ${quizState.index + 1} van ${quizState.deck.length}`;
            const pct = Math.round(((quizState.index) / quizState.deck.length) * 100);
            quizProgressFill.style.width = `${pct}%`;
            quizScoreEl.textContent = `Score: ${quizState.score} punten`;
            quizQuestionEl.textContent = q.vraag;

            quizFeedbackEl.hidden = true;
            quizFeedbackEl.className = 'feedback-box';
            quizFeedbackEl.textContent = '';

            quizOptionsEl.innerHTML = q.opties.map((optie, i) => `
                <button type="button" class="quiz-option" data-index="${i}">
                    <span>${Shared.escapeHtml(optie)}</span>
                    <kbd class="keycap">${i + 1}</kbd>
                </button>
            `).join('');

            submitAnswerBtn.textContent = 'Controleer Antwoord';
            quizSpeechBtn.hidden = false;
        }

        function renderQuizFinish() {
            quizState.phase = 'finished';
            quizProgress.textContent = 'Quiz afgerond!';
            quizProgressFill.style.width = '100%';
            quizScoreEl.textContent = `Eindscore: ${quizState.score} punten`;
            quizOptionsEl.innerHTML = '';
            quizSpeechBtn.hidden = true;

            const total = quizState.totalInitial || DATA.QUIZ_QUESTIONS.length;
            quizQuestionEl.textContent = `Je had ${quizState.firstTryCorrect} van de ${total} vragen meteen in één keer goed!`;

            const ratio = total > 0 ? quizState.firstTryCorrect / total : 0;
            let boodschap = 'Mooi speurwerk! Lees de kaartjes gerust nog eens door en probeer opnieuw.';
            if (ratio >= 0.85) {
                boodschap = 'Wat een topprestatie! Jij kent de aardgeschiedenis als een echte paleontoloog!';
            } else if (ratio >= 0.6) {
                boodschap = 'Heel sterk gedaan! Je weet al ontzettend veel over de tijdperken en Nederland.';
            }

            quizFeedbackEl.hidden = false;
            quizFeedbackEl.className = 'feedback-box ok';
            quizFeedbackEl.innerHTML = `${boodschap} (Inclusief herkansingen haalde je <strong>${quizState.score} punten</strong>.)`;
            submitAnswerBtn.textContent = '🔄 Opnieuw spelen';

            if (quizState.isFullQuiz) {
                Shared.recordDiscovery('quiz', null, {
                    score: quizState.score,
                    correct: quizState.firstTryCorrect
                });
            }
            Shared.playSound('discover');
        }

        quizOptionsEl.addEventListener('click', (e) => {
            if (quizState.phase !== 'answering') return;
            const btn = e.target.closest('.quiz-option');
            if (!btn) return;
            quizOptionsEl.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('selected'));
            btn.classList.add('selected');
            quizState.selectedIdx = Number(btn.dataset.index);
            Shared.playSound('click');
        });

        submitAnswerBtn.addEventListener('click', () => {
            if (quizState.phase === 'finished') {
                startQuiz();
                return;
            }

            if (quizState.phase === 'answering') {
                if (quizState.selectedIdx === null) {
                    quizFeedbackEl.hidden = false;
                    quizFeedbackEl.className = 'feedback-box warn';
                    quizFeedbackEl.textContent = 'Kies eerst één van de antwoorden hierboven!';
                    Shared.playSound('warning');
                    return;
                }

                const q = quizState.deck[quizState.index];
                const isCorrect = quizState.selectedIdx === q.juistAntwoord;
                const optionBtns = quizOptionsEl.querySelectorAll('.quiz-option');

                optionBtns.forEach((btn, idx) => {
                    btn.disabled = true;
                    if (idx === q.juistAntwoord) {
                        btn.classList.add('correct');
                    } else if (idx === quizState.selectedIdx && !isCorrect) {
                        btn.classList.add('incorrect');
                    }
                });

                quizFeedbackEl.hidden = false;
                if (isCorrect) {
                    const pts = quizState.isRetryRound ? 5 : 10;
                    quizState.score += pts;
                    if (!quizState.isRetryRound) quizState.firstTryCorrect++;
                    quizScoreEl.textContent = `Score: ${quizState.score} punten`;
                    quizFeedbackEl.className = 'feedback-box ok';
                    quizFeedbackEl.innerHTML = `✅ Goed gedaan! (+${pts} punten)<br>${Shared.escapeHtml(q.uitleg)}`;
                    Shared.playSound('success');
                } else {
                    if (!quizState.isRetryRound) {
                        quizState.missedQuestions.push(q);
                    }
                    quizFeedbackEl.className = 'feedback-box err';
                    quizFeedbackEl.innerHTML = `❌ Helaas — het juiste antwoord is: <strong>${Shared.escapeHtml(q.opties[q.juistAntwoord])}</strong>.<br>${Shared.escapeHtml(q.uitleg)}`;
                    Shared.playSound('error');
                }

                quizState.phase = 'reviewed';
                const hasMoreInDeck = quizState.index < quizState.deck.length - 1;
                if (hasMoreInDeck) {
                    submitAnswerBtn.textContent = 'Volgende vraag →';
                } else if (!quizState.isRetryRound && quizState.missedQuestions.length > 0) {
                    submitAnswerBtn.textContent = `🔁 Start herkansing (${quizState.missedQuestions.length}) →`;
                } else {
                    submitAnswerBtn.textContent = 'Bekijk eindresultaat →';
                }
                return;
            }

            // Phase === 'reviewed': ga verder
            Shared.stopSpeaking();
            if (quizState.index < quizState.deck.length - 1) {
                quizState.index++;
                renderQuizQuestion();
            } else if (!quizState.isRetryRound && quizState.missedQuestions.length > 0) {
                quizState.isRetryRound = true;
                quizState.deck = [...quizState.missedQuestions];
                quizState.missedQuestions = [];
                quizState.index = 0;
                Shared.showToast(`🔁 Herkansing: nog ${quizState.deck.length} vraag/vragen om ze echt onder de knie te krijgen!`);
                renderQuizQuestion();
            } else {
                renderQuizFinish();
            }
        });

        quizButton.addEventListener('click', startQuiz);

        quizSpeechBtn.addEventListener('click', () => {
            const q = quizState.deck[quizState.index];
            if (!q) return;
            const fullText = `${q.vraag}. Keuzes: ${q.opties.join(', ')}.`;
            Shared.speakText(fullText, quizSpeechBtn);
        });

        // Sluit alle modals op knop, achtergrondklik of Escape
        function closeAllHomePopups() {
            const wasOpen = [infoPopup, factsPopup, quizPopup].find(p => p.style.display === 'flex');
            infoPopup.style.display = 'none';
            factsPopup.style.display = 'none';
            quizPopup.style.display = 'none';
            if (wasOpen) Shared.releaseModalFocus(wasOpen);
            Shared.stopSpeaking();
        }

        document.querySelectorAll('[data-close-popup]').forEach(btn => {
            btn.addEventListener('click', () => {
                closeAllHomePopups();
                Shared.playSound('click');
            });
        });

        [infoPopup, factsPopup, quizPopup].forEach(popup => {
            popup.addEventListener('click', (e) => {
                if (e.target === popup) {
                    closeAllHomePopups();
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeAllHomePopups();
                return;
            }
            if (quizPopup.style.display !== 'flex' || Shared.isInputFocused(e)) return;

            if (quizState.phase === 'answering' && (e.key === '1' || e.key === '2' || e.key === '3')) {
                const idx = Number(e.key) - 1;
                const optBtn = quizOptionsEl.querySelector(`.quiz-option[data-index="${idx}"]`);
                if (optBtn) {
                    e.preventDefault();
                    optBtn.click();
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                if (document.activeElement && document.activeElement !== submitAnswerBtn && document.activeElement.tagName === 'BUTTON') {
                    document.activeElement.blur();
                }
                submitAnswerBtn.click();
            }
        });

        // Initiële render
        renderEras();
    });
})();
