(function () {
    'use strict';

    window.TijdlijnApp = window.TijdlijnApp || {};

    const VELDBOEK_KEY = 'tijdlijnAarde_veldboek_v1';
    const SOUND_KEY = 'tijdlijnAarde_sound_v1';
    const KLASMODUS_KEY = 'tijdlijnAarde_klasmodus_v1';

    const ALL_ERA_IDS = ['precambrium', 'paleozoicum', 'mesozoicum', 'trias', 'jura', 'krijt', 'kenozoicum'];
    const ERA_LABELS = {
        precambrium: 'Precambrium',
        paleozoicum: 'Paleozoïcum',
        mesozoicum: 'Mesozoïcum',
        trias: 'Trias',
        jura: 'Jura',
        krijt: 'Krijt',
        kenozoicum: 'Kenozoïcum'
    };

    let audioCtx = null;
    let soundEnabled = readBoolSetting(SOUND_KEY, true);
    let klasmodusEnabled = readBoolSetting(KLASMODUS_KEY, false);
    let activeSpeechButton = null;
    let glossaryPopoverEl = null;
    let toastTimer = null;

    function readBoolSetting(key, fallback) {
        try {
            const val = localStorage.getItem(key);
            if (val === null) return fallback;
            return val === 'true';
        } catch (e) {
            return fallback;
        }
    }

    function writeSetting(key, value) {
        try {
            localStorage.setItem(key, String(value));
        } catch (e) {
            // Negeer opslagfouten in privémodus
        }
    }

    function defaultVeldboek() {
        return {
            visitedEras: [],
            collectedFossils: [],
            kpgDiscovered: false,
            survivedEras: [],
            whatIfSolved: [],
            earlierBestStreak: 0,
            detectiveSolved: [],
            quizBestScore: 0,
            quizBestCorrect: 0,
            studentName: ''
        };
    }

    function getVeldboek() {
        try {
            const raw = localStorage.getItem(VELDBOEK_KEY);
            if (!raw) return defaultVeldboek();
            const parsed = JSON.parse(raw);
            return Object.assign(defaultVeldboek(), parsed || {});
        } catch (e) {
            return defaultVeldboek();
        }
    }

    function saveVeldboek(state) {
        try {
            localStorage.setItem(VELDBOEK_KEY, JSON.stringify(state));
        } catch (e) {
            // Negeer opslagfouten
        }
    }

    function getVeldboekProgress(state) {
        const vb = state || getVeldboek();
        const erasCount = Array.isArray(vb.visitedEras) ? vb.visitedEras.length : 0;
        const fossilsCount = Array.isArray(vb.collectedFossils) ? vb.collectedFossils.length : 0;
        const kpgCount = vb.kpgDiscovered ? 1 : 0;
        const survivedCount = Array.isArray(vb.survivedEras) ? vb.survivedEras.length : 0;
        const total = 25; // 7 tijdperken/perioden + 12 fossielen + 1 K-Pg aslaag + 5 tijdreizen
        const current = Math.min(total, erasCount + fossilsCount + kpgCount + survivedCount);
        return {
            current,
            total,
            percent: Math.round((current / total) * 100)
        };
    }

    function updateVeldboekBadge() {
        const badge = document.getElementById('veldboek-count-badge');
        if (!badge) return;
        const prog = getVeldboekProgress();
        badge.textContent = `${prog.current}/${prog.total}`;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // Zet moeilijke woorden uit GLOSSARY om naar klikbare knoppen
    function renderRichText(text) {
        const DATA = window.TijdlijnApp.DATA;
        if (!text) return '';
        let escaped = escapeHtml(text);
        if (!DATA || !DATA.GLOSSARY) return escaped;

        const terms = Object.keys(DATA.GLOSSARY).sort((a, b) => b.length - a.length);
        // Vervang één keer per match via een tijdelijk placeholder-systeem om geneste matches te voorkomen
        const tokens = [];

        terms.forEach(term => {
            const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(${escapeRegExp(term)})(?![\\p{L}\\p{N}_])`, 'giu');
            escaped = escaped.replace(pattern, (match) => {
                const idx = tokens.length;
                tokens.push(
                    `<button type="button" class="glossary-term" data-term="${escapeHtml(term)}">${match}</button>`
                );
                return `@@GLOSSARY_TOKEN_${idx}@@`;
            });
        });

        tokens.forEach((html, idx) => {
            escaped = escaped.replace(`@@GLOSSARY_TOKEN_${idx}@@`, html);
        });

        return escaped;
    }

    // Web Audio API geluidssynthesizer (geen externe bestanden nodig)
    function ensureAudioContext() {
        if (!soundEnabled) return null;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        if (!audioCtx) {
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function playTone(freq, duration, type, gainVal, delaySec, endFreq) {
        const ctx = ensureAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime + (delaySec || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
        }
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(gainVal || 0.12, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    function playNoiseBurst(duration, filterFreq, gainVal) {
        const ctx = ensureAudioContext();
        if (!ctx) return;
        const sampleRate = ctx.sampleRate;
        const frameCount = Math.floor(sampleRate * duration);
        const buffer = ctx.createBuffer(1, frameCount, sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < frameCount; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = filterFreq || 900;
        filter.Q.value = 1.2;

        const gain = ctx.createGain();
        const now = ctx.currentTime;
        gain.gain.setValueAtTime(gainVal || 0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start(now);
    }

    function playSound(type) {
        if (!soundEnabled) return;
        try {
            switch (type) {
                case 'click':
                    playTone(540, 0.06, 'triangle', 0.08, 0, 420);
                    break;
                case 'pop':
                    playTone(380, 0.09, 'sine', 0.1, 0, 620);
                    break;
                case 'brush':
                    playNoiseBurst(0.11, 2200, 0.1);
                    break;
                case 'shovel':
                    playNoiseBurst(0.14, 520, 0.15);
                    playTone(150, 0.09, 'triangle', 0.08, 0, 95);
                    break;
                case 'hammer':
                    playTone(210, 0.12, 'square', 0.1, 0, 75);
                    playNoiseBurst(0.07, 1300, 0.12);
                    break;
                case 'scan':
                    playTone(680, 0.09, 'sine', 0.09, 0, 960);
                    playTone(960, 0.12, 'sine', 0.08, 0.09, 1280);
                    break;
                case 'discover':
                    playTone(523.25, 0.12, 'triangle', 0.11, 0);
                    playTone(659.25, 0.12, 'triangle', 0.11, 0.09);
                    playTone(783.99, 0.18, 'triangle', 0.12, 0.18);
                    playTone(1046.5, 0.25, 'sine', 0.12, 0.27);
                    break;
                case 'success':
                    playTone(523.25, 0.11, 'sine', 0.11, 0);
                    playTone(659.25, 0.12, 'sine', 0.11, 0.09);
                    playTone(783.99, 0.22, 'sine', 0.12, 0.18);
                    break;
                case 'warning':
                    playTone(360, 0.14, 'triangle', 0.11, 0, 260);
                    break;
                case 'error':
                    playTone(260, 0.15, 'sawtooth', 0.07, 0, 180);
                    playTone(190, 0.2, 'sawtooth', 0.07, 0.12, 140);
                    break;
                default:
                    playTone(500, 0.07, 'sine', 0.08, 0);
            }
        } catch (e) {
            // Negeer audio-fouten als browser audio nog blokkeert
        }
    }

    // Voorleesfunctie met Web Speech API
    function stopSpeaking() {
        if ('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
            } catch (e) {
                // negeer
            }
        }
        if (activeSpeechButton) {
            activeSpeechButton.classList.remove('is-speaking');
            activeSpeechButton.textContent = '🔊 Lees voor';
            activeSpeechButton = null;
        }
    }

    function speakText(text, buttonEl) {
        if (!('speechSynthesis' in window)) {
            showToast('Voorlezen wordt helaas niet ondersteund door deze browser.');
            return;
        }
        const wasSame = activeSpeechButton === buttonEl && buttonEl && buttonEl.classList.contains('is-speaking');
        stopSpeaking();
        if (wasSame) return;

        const clean = String(text || '').replace(/\s+/g, ' ').trim();
        if (!clean) return;

        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = 'nl-NL';
        utterance.rate = 0.96;

        const voices = window.speechSynthesis.getVoices();
        const dutchVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('nl'));
        if (dutchVoice) {
            utterance.voice = dutchVoice;
        }

        if (buttonEl) {
            activeSpeechButton = buttonEl;
            buttonEl.classList.add('is-speaking');
            buttonEl.textContent = '⏹️ Stop voorlezen';
        }

        utterance.onend = () => stopSpeaking();
        utterance.onerror = () => stopSpeaking();

        try {
            window.speechSynthesis.speak(utterance);
        } catch (e) {
            stopSpeaking();
        }
    }

    // Subtiele melding onderin scherm
    function showToast(message) {
        let toast = document.getElementById('app-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'app-toast';
            toast.className = 'app-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('visible');
        }, 3200);
    }

    // Ontdekking registreren in Veldboek
    function recordDiscovery(type, id, meta) {
        const vb = getVeldboek();
        let isNew = false;
        let toastMsg = '';

        if (type === 'era' && id) {
            if (!vb.visitedEras.includes(id)) {
                vb.visitedEras.push(id);
                isNew = true;
                toastMsg = `📓 Tijdperk ontdekt in je Veldboek: ${ERA_LABELS[id] || id}`;
            }
        } else if (type === 'fossil' && id) {
            if (!vb.collectedFossils.includes(id)) {
                vb.collectedFossils.push(id);
                isNew = true;
                toastMsg = `🦴 Nieuw fossiel in je Veldboek: ${(meta && meta.naam) || id}!`;
            }
        } else if (type === 'kpg') {
            if (!vb.kpgDiscovered) {
                vb.kpgDiscovered = true;
                isNew = true;
                toastMsg = '☄️ Bijzondere vondst in je Veldboek: De K-Pg Iridium-aslaag!';
            }
        } else if (type === 'survival' && id) {
            if (!vb.survivedEras.includes(id)) {
                vb.survivedEras.push(id);
                isNew = true;
                toastMsg = `🚀 Tijdreis-badge behaald in je Veldboek!`;
            }
        } else if (type === 'whatif' && id) {
            if (!vb.whatIfSolved.includes(id)) {
                vb.whatIfSolved.push(id);
                isNew = true;
            }
        } else if (type === 'detective' && id) {
            if (!vb.detectiveSolved.includes(id)) {
                vb.detectiveSolved.push(id);
                isNew = true;
            }
        } else if (type === 'earlierStreak' && typeof id === 'number') {
            if (id > (vb.earlierBestStreak || 0)) {
                vb.earlierBestStreak = id;
            }
        } else if (type === 'quiz' && meta) {
            if ((meta.score || 0) > (vb.quizBestScore || 0)) {
                vb.quizBestScore = meta.score;
            }
            if ((meta.correct || 0) > (vb.quizBestCorrect || 0)) {
                vb.quizBestCorrect = meta.correct;
            }
        }

        saveVeldboek(vb);
        updateVeldboekBadge();
        if (isNew && toastMsg) {
            showToast(toastMsg);
        }
        return isNew;
    }

    // Woordenboek-popover
    function ensureGlossaryPopover() {
        if (glossaryPopoverEl) return glossaryPopoverEl;
        const el = document.createElement('div');
        el.id = 'glossary-popover';
        el.className = 'glossary-popover';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'false');
        el.hidden = true;
        el.innerHTML = `
            <div class="glossary-popover-header">
                <strong id="glossary-popover-title"></strong>
                <button type="button" class="glossary-popover-close" aria-label="Sluit uitleg">&times;</button>
            </div>
            <p id="glossary-popover-body"></p>
        `;
        document.body.appendChild(el);
        el.querySelector('.glossary-popover-close').addEventListener('click', hideGlossaryPopover);
        glossaryPopoverEl = el;
        return el;
    }

    function hideGlossaryPopover() {
        if (glossaryPopoverEl) {
            glossaryPopoverEl.hidden = true;
        }
    }

    function showGlossaryPopover(termKey, anchorEl) {
        const DATA = window.TijdlijnApp.DATA;
        if (!DATA || !DATA.GLOSSARY) return;
        const def = DATA.GLOSSARY[termKey];
        if (!def) return;

        const pop = ensureGlossaryPopover();
        pop.querySelector('#glossary-popover-title').textContent = `📖 ${termKey}`;
        pop.querySelector('#glossary-popover-body').textContent = def;
        pop.hidden = false;

        const rect = anchorEl.getBoundingClientRect();
        const popRect = pop.getBoundingClientRect();
        const margin = 12;

        let top = rect.bottom + 8 + window.scrollY;
        let left = rect.left + window.scrollX;

        if (left + popRect.width > window.innerWidth - margin) {
            left = Math.max(margin, window.innerWidth - popRect.width - margin);
        }
        if (rect.bottom + popRect.height + 16 > window.innerHeight && rect.top > popRect.height + 16) {
            top = rect.top - popRect.height - 8 + window.scrollY;
        }

        pop.style.top = `${top}px`;
        pop.style.left = `${left}px`;
        playSound('pop');
    }

    // Veldboek Modal + Printbaar Diploma
    function ensureVeldboekModal() {
        let modal = document.getElementById('veldboek-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'veldboek-modal';
        modal.className = 'popup';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'veldboek-modal-title');
        modal.innerHTML = `
            <div class="popup-content veldboek-popup-content">
                <button type="button" class="close-button" data-close-veldboek aria-label="Sluit Veldboek">&times;</button>
                <h2 id="veldboek-modal-title">📓 Mijn Paleo-Veldboek</h2>
                <p class="veldboek-subtitle">Alles wat jij onderzoekt, opgraaft en overleeft wordt hier bewaard.</p>

                <div class="veldboek-tabs" role="tablist">
                    <button type="button" class="veldboek-tab active" data-vb-tab="voortgang">🗺️ Voortgang</button>
                    <button type="button" class="veldboek-tab" data-vb-tab="fossielen">🦴 Fossielen</button>
                    <button type="button" class="veldboek-tab" data-vb-tab="diploma">🎓 Veldwerk-Diploma</button>
                </div>

                <div id="vb-panel-voortgang" class="vb-panel active"></div>
                <div id="vb-panel-fossielen" class="vb-panel"></div>
                <div id="vb-panel-diploma" class="vb-panel"></div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('[data-close-veldboek]')) {
                closeVeldboekModal();
            }
            const tabBtn = e.target.closest('.veldboek-tab');
            if (tabBtn) {
                playSound('click');
                modal.querySelectorAll('.veldboek-tab').forEach(b => b.classList.remove('active'));
                modal.querySelectorAll('.vb-panel').forEach(p => p.classList.remove('active'));
                tabBtn.classList.add('active');
                const panel = modal.querySelector(`#vb-panel-${tabBtn.dataset.vbTab}`);
                if (panel) panel.classList.add('active');
            }
        });

        return modal;
    }

    function renderVeldboekContent() {
        const DATA = window.TijdlijnApp.DATA;
        const vb = getVeldboek();
        const prog = getVeldboekProgress(vb);
        const modal = ensureVeldboekModal();

        // 1. Voortgang paneel
        const eraHtml = ALL_ERA_IDS.map(id => {
            const done = vb.visitedEras.includes(id);
            return `<span class="vb-chip ${done ? 'done' : ''}">${done ? '✅' : '⬜'} ${ERA_LABELS[id]}</span>`;
        }).join('');

        const survivalHtml = (DATA.SURVIVAL_SCENARIOS || []).map(sc => {
            const done = vb.survivedEras.includes(sc.id);
            return `<span class="vb-chip ${done ? 'done' : ''}">${done ? '🚀' : '⬜'} ${sc.naam.split('·')[0].trim()}</span>`;
        }).join('');

        modal.querySelector('#vb-panel-voortgang').innerHTML = `
            <div class="vb-summary-bar">
                <div>
                    <strong>Totale Veldboek-voortgang: ${prog.current} van ${prog.total} mijlpalen (${prog.percent}%)</strong>
                    <div class="progress-track"><div class="progress-fill" style="width:${prog.percent}%"></div></div>
                </div>
            </div>

            <div class="vb-section">
                <h3>🕰️ Verkende Tijdperken (${vb.visitedEras.length}/7)</h3>
                <div class="vb-chips">${eraHtml}</div>
            </div>

            <div class="vb-section">
                <h3>☄️ Bijzondere Geologische Ontdekking</h3>
                <div class="vb-chips">
                    <span class="vb-chip ${vb.kpgDiscovered ? 'done' : ''}">
                        ${vb.kpgDiscovered ? '✅' : '⬜'} K-Pg Iridium-aslaag ontdekt bij de opgraving
                    </span>
                </div>
            </div>

            <div class="vb-section">
                <h3>🚀 Tijdreis-Missies Overleefd (${vb.survivedEras.length}/5)</h3>
                <p class="vb-note">Tip: pak minstens 2 goede spullen in bij een tijdreis op de pagina Tijdmachine &amp; Spellen.</p>
                <div class="vb-chips">${survivalHtml}</div>
            </div>

            <div class="vb-section vb-stats-grid">
                <div class="vb-mini-stat"><span>🧠 Beste Quiz-score</span><strong>${vb.quizBestScore} pt (${vb.quizBestCorrect}/15)</strong></div>
                <div class="vb-mini-stat"><span>⚡ Beste "Wat was eerder?" reeks</span><strong>${vb.earlierBestStreak} op rij</strong></div>
                <div class="vb-mini-stat"><span>🦋 "Wat als?" onderzocht</span><strong>${vb.whatIfSolved.length}/5</strong></div>
                <div class="vb-mini-stat"><span>🕵️ Tijdreizigers ontmaskerd</span><strong>${vb.detectiveSolved.length}/6</strong></div>
            </div>

            <div class="vb-reset-row">
                <button type="button" class="btn-secondary btn-small" id="vb-reset-btn">🗑️ Wis mijn voortgang</button>
                <span id="vb-reset-confirm" hidden>
                    Weet je het zeker?
                    <button type="button" class="btn-danger btn-small" id="vb-reset-yes">Ja, wis alles</button>
                    <button type="button" class="btn-secondary btn-small" id="vb-reset-no">Annuleer</button>
                </span>
            </div>
        `;

        const resetBtn = modal.querySelector('#vb-reset-btn');
        const confirmBox = modal.querySelector('#vb-reset-confirm');
        resetBtn.addEventListener('click', () => {
            confirmBox.hidden = false;
            resetBtn.hidden = true;
        });
        modal.querySelector('#vb-reset-no').addEventListener('click', () => {
            confirmBox.hidden = true;
            resetBtn.hidden = false;
        });
        modal.querySelector('#vb-reset-yes').addEventListener('click', () => {
            saveVeldboek(defaultVeldboek());
            updateVeldboekBadge();
            renderVeldboekContent();
            showToast('Veldboek gewist — klaar voor een nieuwe expeditie!');
        });

        // 2. Fossielen paneel
        const fossilsHtml = (DATA.FOSSILS || []).map(f => {
            const found = vb.collectedFossils.includes(f.id);
            return `
                <div class="vb-fossil-card ${found ? 'found' : 'locked'}">
                    <div class="vb-fossil-icon">${found ? f.icoon : '❔'}</div>
                    <div class="vb-fossil-body">
                        <strong>${found ? escapeHtml(f.naam) : 'Nog te vinden fossiel'}</strong>
                        <span class="vb-fossil-meta">${found ? `${escapeHtml(f.eraLabel)} · ${escapeHtml(f.ouderdom)}` : 'Graaf in de aardlagen en gebruik je borstel!'}</span>
                        ${found ? `<p class="vb-fossil-nl">🇳🇱 ${escapeHtml(f.nlLink)}</p>` : ''}
                    </div>
                </div>
            `;
        }).join('');
        modal.querySelector('#vb-panel-fossielen').innerHTML = `
            <p class="vb-note">Je hebt <strong>${vb.collectedFossils.length} van de 12</strong> fossielen succesvol opgegraven én gedetermineerd.</p>
            <div class="vb-fossil-grid">${fossilsHtml}</div>
        `;

        // 3. Diploma paneel
        const today = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
        const studentName = vb.studentName || 'Jonge Geoloog';
        let rang = 'Startende Ontdekker';
        if (prog.current >= 20) rang = 'Meester-Paleontoloog';
        else if (prog.current >= 12) rang = 'Ervaren Tijdreiziger';
        else if (prog.current >= 5) rang = 'Junior Fossielenzoeker';

        modal.querySelector('#vb-panel-diploma').innerHTML = `
            <div class="diploma-controls no-print">
                <label for="diploma-name-input"><strong>Jouw naam op het diploma:</strong></label>
                <div class="diploma-input-row">
                    <input type="text" id="diploma-name-input" maxlength="40" placeholder="Typ je voornaam..." value="${escapeHtml(vb.studentName || '')}">
                    <button type="button" class="btn-primary" id="print-diploma-btn">🖨️ Print mijn Diploma</button>
                </div>
            </div>

            <div class="diploma-sheet" id="printable-diploma">
                <div class="diploma-border">
                    <div class="diploma-seal">🪨</div>
                    <p class="diploma-kicker">REIS DOOR DE TIJD · NATUURHISTORISCH VELDWERK</p>
                    <h3>Officieel Geologie &amp; Fossielen Diploma</h3>
                    <p class="diploma-to">Dit diploma wordt uitgereikt aan</p>
                    <div class="diploma-name" id="diploma-name-preview">${escapeHtml(studentName)}</div>
                    <p class="diploma-rang">Behaalde rang: <strong>${rang}</strong></p>

                    <div class="diploma-metrics">
                        <div><strong>${vb.visitedEras.length}/7</strong><span>Tijdperken verkend</span></div>
                        <div><strong>${vb.collectedFossils.length}/12</strong><span>Fossielen gedetermineerd</span></div>
                        <div><strong>${vb.survivedEras.length}/5</strong><span>Tijdreizen overleefd</span></div>
                        <div><strong>${vb.quizBestScore} pt</strong><span>Hoogste quizscore</span></div>
                    </div>

                    <div class="diploma-footer">
                        <span>Datum: ${today}</span>
                        <span>Handtekening: Hoofdconservator Tijdreizen</span>
                    </div>
                </div>
            </div>
        `;

        const nameInput = modal.querySelector('#diploma-name-input');
        const namePreview = modal.querySelector('#diploma-name-preview');
        nameInput.addEventListener('input', () => {
            const val = nameInput.value.trim();
            namePreview.textContent = val || 'Jonge Geoloog';
            const latest = getVeldboek();
            latest.studentName = nameInput.value;
            saveVeldboek(latest);
        });
        modal.querySelector('#print-diploma-btn').addEventListener('click', () => {
            playSound('discover');
            window.print();
        });
    }

    function openVeldboekModal() {
        const modal = ensureVeldboekModal();
        renderVeldboekContent();
        modal.style.display = 'flex';
        playSound('pop');
    }

    function closeVeldboekModal() {
        const modal = document.getElementById('veldboek-modal');
        if (modal) modal.style.display = 'none';
        stopSpeaking();
    }

    function applyKlasmodus() {
        document.body.classList.toggle('klasmodus', klasmodusEnabled);
        const btn = document.getElementById('klasmodus-toggle');
        if (btn) {
            btn.classList.toggle('active', klasmodusEnabled);
            btn.setAttribute('aria-pressed', String(klasmodusEnabled));
            btn.textContent = klasmodusEnabled ? '🖥️ Klas Aan' : '🖥️ Klas';
        }
    }

    function applySoundButton() {
        const btn = document.getElementById('sound-toggle');
        if (btn) {
            btn.classList.toggle('active', soundEnabled);
            btn.setAttribute('aria-pressed', String(soundEnabled));
            btn.textContent = soundEnabled ? '🔊' : '🔇';
            btn.title = soundEnabled ? 'Geluid staat aan (klik om uit te zetten)' : 'Geluid staat uit (klik om aan te zetten)';
        }
    }

    function applyFullscreenButton() {
        const btn = document.getElementById('fullscreen-toggle');
        if (!btn) return;
        const isFs = Boolean(document.fullscreenElement);
        btn.classList.toggle('active', isFs);
        btn.setAttribute('aria-pressed', String(isFs));
        btn.textContent = isFs ? '🗗' : '⛶';
        btn.title = isFs ? 'Verlaat volledig scherm (Esc)' : 'Volledig scherm voor Chromebook (+ruimte)';
    }

    function isInputFocused(e) {
        const el = (e && e.target) || document.activeElement;
        if (!el) return false;
        const tag = (el.tagName || '').toUpperCase();
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    }

    function initPage(options) {
        const opts = options || {};
        const headerEl = document.getElementById('app-header');
        if (headerEl) {
            headerEl.remove();
        }

        const navEl = document.getElementById('app-nav');
        if (navEl) {
            const links = [
                { id: 'home', href: 'index.html', label: '🏠 Ontdek' },
                { id: 'tijdlijn', href: 'tijdlijn.html', label: '🕰️ Tijdlijn' },
                { id: 'opgravingen', href: 'opgravingen.html', label: '⛏️ Opgraving' },
                { id: 'uitdagingen', href: 'uitdagingen.html', label: '🚀 Tijdmachine' }
            ];
            const linksHtml = links.map(link => {
                const isActive = link.id === opts.activePage;
                return `<li><a href="${link.href}" class="${isActive ? 'active' : ''}" ${isActive ? 'aria-current="page"' : ''}>${link.label}</a></li>`;
            }).join('');

            navEl.innerHTML = `
                <div class="nav-inner">
                    <a href="index.html" class="nav-brand">🌍 Reis door de Tijd</a>
                    <ul class="nav-links">${linksHtml}</ul>
                    <div class="nav-utils">
                        <button type="button" class="nav-util-btn veldboek-btn" id="open-veldboek-btn" title="Open Mijn Paleo-Veldboek">
                            📓 Veldboek <span id="veldboek-count-badge" class="nav-badge">0/25</span>
                        </button>
                        <button type="button" class="nav-util-btn nav-icon-btn" id="sound-toggle" aria-pressed="true" aria-label="Geluid aan of uit">🔊</button>
                        <button type="button" class="nav-util-btn" id="klasmodus-toggle" aria-pressed="false" title="Digibord / grote letters">🖥️ Klas</button>
                        <button type="button" class="nav-util-btn nav-icon-btn" id="fullscreen-toggle" aria-pressed="false" aria-label="Volledig scherm wisselen" title="Volledig scherm voor Chromebook">⛶</button>
                    </div>
                </div>
            `;
        }

        const mainEl = document.querySelector('main.page-container');
        if (mainEl && !mainEl.querySelector('.page-head-row')) {
            const headRow = document.createElement('div');
            headRow.className = 'page-head-row';
            headRow.innerHTML = `
                <h1>${escapeHtml(opts.pageTitle || 'Reis door de Tijd')}</h1>
                ${opts.pageSubtitle ? `<p>${escapeHtml(opts.pageSubtitle)}</p>` : ''}
            `;
            mainEl.insertBefore(headRow, mainEl.firstChild);
        }

        const footerEl = document.getElementById('app-footer');
        if (footerEl) {
            footerEl.innerHTML = `
                <div class="footer-inner">
                    <p>Gemaakt voor nieuwsgierige aardrijkskunde- en biologie-ontdekkers · Werkt volledig offline in de klas en thuis.</p>
                </div>
            `;
        }

        updateVeldboekBadge();
        applySoundButton();
        applyKlasmodus();
        applyFullscreenButton();

        // Utility event listeners
        const veldboekBtn = document.getElementById('open-veldboek-btn');
        if (veldboekBtn) {
            veldboekBtn.addEventListener('click', openVeldboekModal);
        }

        const soundBtn = document.getElementById('sound-toggle');
        if (soundBtn) {
            soundBtn.addEventListener('click', () => {
                soundEnabled = !soundEnabled;
                writeSetting(SOUND_KEY, soundEnabled);
                applySoundButton();
                if (soundEnabled) playSound('pop');
            });
        }

        const klasBtn = document.getElementById('klasmodus-toggle');
        if (klasBtn) {
            klasBtn.addEventListener('click', () => {
                klasmodusEnabled = !klasmodusEnabled;
                writeSetting(KLASMODUS_KEY, klasmodusEnabled);
                applyKlasmodus();
                playSound('click');
                showToast(klasmodusEnabled ? '🖥️ Klasmodus geactiveerd (grote letters + klasvragen)!' : 'Klasmodus uitgezet.');
            });
        }

        const fsBtn = document.getElementById('fullscreen-toggle');
        if (fsBtn) {
            fsBtn.addEventListener('click', () => {
                playSound('click');
                try {
                    if (!document.fullscreenElement) {
                        const res = document.documentElement.requestFullscreen();
                        if (res && typeof res.catch === 'function') {
                            res.catch(() => showToast('Volledig scherm geblokkeerd — gebruik evt. F11 op je Chromebook.'));
                        }
                    } else if (document.exitFullscreen) {
                        const res = document.exitFullscreen();
                        if (res && typeof res.catch === 'function') res.catch(() => {});
                    }
                } catch (err) {
                    showToast('Volledig scherm wordt hier niet ondersteund (probeer F11).');
                }
            });
            document.addEventListener('fullscreenchange', applyFullscreenButton);
        }

        // Woordenboek event delegation
        document.addEventListener('click', (e) => {
            const termBtn = e.target.closest('.glossary-term');
            if (termBtn) {
                e.stopPropagation();
                showGlossaryPopover(termBtn.dataset.term, termBtn);
                return;
            }
            if (glossaryPopoverEl && !glossaryPopoverEl.hidden && !e.target.closest('#glossary-popover')) {
                hideGlossaryPopover();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hideGlossaryPopover();
                closeVeldboekModal();
            }
        });

        window.addEventListener('pagehide', stopSpeaking);
    }

    window.TijdlijnApp.Shared = {
        ALL_ERA_IDS,
        ERA_LABELS,
        initPage,
        escapeHtml,
        renderRichText,
        playSound,
        speakText,
        stopSpeaking,
        showToast,
        isInputFocused,
        getVeldboek,
        getVeldboekProgress,
        recordDiscovery,
        openVeldboekModal,
        closeVeldboekModal,
        isSoundEnabled: () => soundEnabled,
        toggleSoundFromExternal: () => {
            const btn = document.getElementById('sound-toggle');
            if (btn) btn.click();
        }
    };
})();
