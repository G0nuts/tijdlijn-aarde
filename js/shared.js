(function () {
    'use strict';

    window.TijdlijnApp = window.TijdlijnApp || {};

    const VELDBOEK_KEY = 'tijdlijnAarde_veldboek_v1';
    const SOUND_KEY = 'tijdlijnAarde_sound_v1';
    const KLASMODUS_KEY = 'tijdlijnAarde_klasmodus_v1';
    const THEME_KEY = 'tijdlijnAarde_theme_v1';
    const SPEECH_SLOW_KEY = 'tijdlijnAarde_speech_slow_v1';

    const ALL_ERA_IDS = ['precambrium', 'paleozoicum', 'mesozoicum', 'trias', 'jura', 'krijt', 'kenozoicum'];
    const ERA_LABELS = {
        precambrium: 'Precambrium',
        paleozoicum: 'Paleozoïcum',
        cambrium: 'Cambrium',
        carboon: 'Carboon',
        perm: 'Perm',
        mesozoicum: 'Mesozoïcum',
        trias: 'Trias',
        jura: 'Jura',
        krijt: 'Krijt',
        kenozoicum: 'Kenozoïcum',
        paleogeen: 'Paleogeen',
        neogeen: 'Neogeen',
        kwartair: 'Kwartair'
    };

    let audioCtx = null;
    let soundEnabled = readBoolSetting(SOUND_KEY, true);
    let klasmodusEnabled = readBoolSetting(KLASMODUS_KEY, false);
    let speechSlowEnabled = readBoolSetting(SPEECH_SLOW_KEY, false);
    let currentTheme = readThemeSetting();
    let activeSpeechButton = null;
    let activeSpeechOriginalLabel = '🔊 Lees voor';
    let glossaryPopoverEl = null;
    let toastTimer = null;
    let lastFocusedBeforeModal = null;
    let activeFocusModal = null;
    let warnedMissingDutchVoice = false;

    // PWA install state
    let deferredInstallPrompt = null;
    let isStandaloneApp = false;
    let isIOSDevice = false;

    function readBoolSetting(key, fallback) {
        try {
            const val = localStorage.getItem(key);
            if (val === null) return fallback;
            return val === 'true';
        } catch (e) {
            return fallback;
        }
    }

    function readThemeSetting() {
        try {
            const val = localStorage.getItem(THEME_KEY);
            if (val === 'dark' || val === 'light') return val;
        } catch (e) {
            // ignore
        }
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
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

    function getCounts() {
        const DATA = window.TijdlijnApp.DATA || {};
        const fossilsTotal = Array.isArray(DATA.FOSSILS) ? DATA.FOSSILS.length : 15;
        const survivalTotal = Array.isArray(DATA.SURVIVAL_SCENARIOS) ? DATA.SURVIVAL_SCENARIOS.length : 5;
        const whatIfTotal = Array.isArray(DATA.WHAT_IF_SCENARIOS) ? DATA.WHAT_IF_SCENARIOS.length : 5;
        const detectiveTotal = Array.isArray(DATA.TIME_TRAVELER_SCENES) ? DATA.TIME_TRAVELER_SCENES.length : 6;
        const quizTotal = Array.isArray(DATA.QUIZ_QUESTIONS) ? DATA.QUIZ_QUESTIONS.length : 15;
        const erasTotal = ALL_ERA_IDS.length;
        return {
            erasTotal,
            fossilsTotal,
            survivalTotal,
            whatIfTotal,
            detectiveTotal,
            quizTotal,
            totalMilestones: erasTotal + fossilsTotal + 1 + survivalTotal
        };
    }

    function getVeldboekProgress(state) {
        const vb = state || getVeldboek();
        const counts = getCounts();
        const visitedKnown = Array.isArray(vb.visitedEras)
            ? vb.visitedEras.filter(id => ALL_ERA_IDS.includes(id)).length
            : 0;
        const fossilsCount = Array.isArray(vb.collectedFossils) ? vb.collectedFossils.length : 0;
        const kpgCount = vb.kpgDiscovered ? 1 : 0;
        const survivedCount = Array.isArray(vb.survivedEras) ? vb.survivedEras.length : 0;
        const total = counts.totalMilestones;
        const current = Math.min(total, visitedKnown + fossilsCount + kpgCount + survivedCount);
        return {
            current,
            total,
            percent: Math.round((current / total) * 100),
            visitedKnown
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

    // Compacte SVG-wereldbol die laat zien op welke breedtegraad Nederland lag
    function renderLatitudeGlobe(latDeg, labelText) {
        const lat = Math.max(-85, Math.min(85, Number.isFinite(latDeg) ? latDeg : 52));
        const cx = 36;
        const cy = 36;
        const r = 28;
        const markerY = cy - Math.sin((lat * Math.PI) / 180) * (r - 3);
        const latLabel = lat === 0
            ? '0°'
            : `${Math.abs(Math.round(lat))}° ${lat > 0 ? 'NB' : 'ZB'}`;
        return `
            <div class="nl-globe-wrap" title="Geschatte ligging van Nederland: ${escapeHtml(labelText || latLabel)}">
                <svg class="nl-globe-svg" viewBox="0 0 72 72" width="60" height="60" role="img" aria-label="Wereldbol met ligging van Nederland op ${escapeHtml(latLabel)}">
                    <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" stroke-width="2"/>
                    <ellipse cx="${cx}" cy="${cy}" rx="12" ry="${r}" fill="none" stroke="var(--border-strong)" stroke-width="1" opacity="0.65"/>
                    <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="var(--accent-ochre)" stroke-width="1.6" stroke-dasharray="3,2"/>
                    <line x1="${cx - r + 4}" y1="${cy - 14}" x2="${cx + r - 4}" y2="${cy - 14}" stroke="var(--border-strong)" stroke-width="0.9" opacity="0.5"/>
                    <line x1="${cx - r + 4}" y1="${cy + 14}" x2="${cx + r - 4}" y2="${cy + 14}" stroke="var(--border-strong)" stroke-width="0.9" opacity="0.5"/>
                    <circle cx="${cx}" cy="${markerY.toFixed(1)}" r="5" fill="var(--accent-terracotta)" stroke="var(--bg-surface)" stroke-width="1.8"/>
                    <text x="${cx}" y="${cy + r + 9}" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--text-muted)">${escapeHtml(latLabel)}</text>
                </svg>
                <span class="nl-globe-caption">Evenaar (---)<br><strong>${escapeHtml(latLabel)}</strong></span>
            </div>
        `;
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

    // Voorleesfunctie met Web Speech API + snelheid & Nederlandse stem-waarschuwing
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
            activeSpeechButton.textContent = activeSpeechOriginalLabel;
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
        utterance.rate = speechSlowEnabled ? 0.78 : 0.96;

        const voices = window.speechSynthesis.getVoices();
        const dutchVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('nl'));
        if (dutchVoice) {
            utterance.voice = dutchVoice;
        } else if (voices.length > 0 && !warnedMissingDutchVoice) {
            warnedMissingDutchVoice = true;
            showToast('Geen Nederlandse stem gevonden — browser gebruikt de standaardstem.');
        }

        if (buttonEl) {
            activeSpeechButton = buttonEl;
            activeSpeechOriginalLabel = buttonEl.dataset.defaultLabel || buttonEl.textContent || '🔊 Lees voor';
            buttonEl.dataset.defaultLabel = activeSpeechOriginalLabel;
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

    function toggleSpeechRate() {
        speechSlowEnabled = !speechSlowEnabled;
        writeSetting(SPEECH_SLOW_KEY, speechSlowEnabled);
        document.querySelectorAll('.btn-speech-rate').forEach(btn => {
            btn.textContent = speechSlowEnabled ? '🐢 0,8×' : '⚡ 1×';
            btn.setAttribute('aria-pressed', String(speechSlowEnabled));
            btn.title = speechSlowEnabled ? 'Voorleessnelheid: langzaam (klik voor normaal)' : 'Voorleessnelheid: normaal (klik voor langzaam)';
        });
        showToast(speechSlowEnabled ? '🐢 Voorlezen staat nu rustiger (0,8×).' : 'Voorlezen staat op normale snelheid.');
        playSound('click');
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

    // Toegankelijk tablist-hulpmiddel (role="tab", aria-selected, aria-controls, pijltjestoetsen)
    function initTablist(tablistEl, selector, getPanelId, onActivate) {
        if (!tablistEl) return;
        const tabs = Array.from(tablistEl.querySelectorAll(selector));
        tabs.forEach((tab, idx) => {
            tab.setAttribute('role', 'tab');
            const isActive = tab.classList.contains('active');
            tab.setAttribute('aria-selected', String(isActive));
            tab.setAttribute('tabindex', isActive ? '0' : '-1');
            const panelId = typeof getPanelId === 'function' ? getPanelId(tab) : '';
            if (panelId) tab.setAttribute('aria-controls', panelId);

            tab.addEventListener('keydown', (e) => {
                let targetIdx = null;
                if (e.key === 'ArrowRight') targetIdx = (idx + 1) % tabs.length;
                else if (e.key === 'ArrowLeft') targetIdx = (idx - 1 + tabs.length) % tabs.length;
                else if (e.key === 'Home') targetIdx = 0;
                else if (e.key === 'End') targetIdx = tabs.length - 1;
                if (targetIdx !== null) {
                    e.preventDefault();
                    const nextTab = tabs[targetIdx];
                    nextTab.focus();
                    if (typeof onActivate === 'function') onActivate(nextTab);
                    else nextTab.click();
                }
            });
        });
    }

    function syncTablistState(tablistEl, selector, activeTabEl) {
        if (!tablistEl) return;
        tablistEl.querySelectorAll(selector).forEach(tab => {
            const isActive = tab === activeTabEl;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
            tab.setAttribute('tabindex', isActive ? '0' : '-1');
        });
    }

    // Focus-opsluiting voor modals
    function getFocusableElements(container) {
        if (!container) return [];
        return Array.from(
            container.querySelectorAll(
                'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
        ).filter(el => el.offsetParent !== null && !el.hidden);
    }

    function activateModalFocus(modalEl) {
        if (!modalEl) return;
        if (!activeFocusModal) {
            lastFocusedBeforeModal = document.activeElement;
        }
        activeFocusModal = modalEl;
        const focusables = getFocusableElements(modalEl);
        if (focusables.length > 0) {
            focusables[0].focus();
        } else {
            const body = modalEl.querySelector('.popup-content') || modalEl;
            body.setAttribute('tabindex', '-1');
            body.focus();
        }
    }

    function releaseModalFocus(modalEl) {
        if (activeFocusModal && (!modalEl || activeFocusModal === modalEl)) {
            activeFocusModal = null;
            if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
                try {
                    lastFocusedBeforeModal.focus();
                } catch (e) {
                    // ignore
                }
            }
            lastFocusedBeforeModal = null;
        }
    }

    function handleFocusTrapKeydown(e) {
        if (e.key !== 'Tab' || !activeFocusModal) return;
        if (getComputedStyle(activeFocusModal).display === 'none') {
            activeFocusModal = null;
            return;
        }
        const focusables = getFocusableElements(activeFocusModal);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === first || !activeFocusModal.contains(document.activeElement)) {
                e.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last || !activeFocusModal.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
        }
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

    // Back-up code (base64 JSON) voor school-Chromebooks
    function encodeBackupCode(state) {
        const json = JSON.stringify(state);
        const bytes = new TextEncoder().encode(json);
        let binary = '';
        bytes.forEach(b => { binary += String.fromCharCode(b); });
        return btoa(binary);
    }

    function decodeBackupCode(input) {
        const trimmed = String(input || '').trim();
        if (!trimmed) throw new Error('Lege code');
        let jsonText = trimmed;
        if (!trimmed.startsWith('{')) {
            const binary = atob(trimmed);
            const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
            jsonText = new TextDecoder().decode(bytes);
        }
        const parsed = JSON.parse(jsonText);
        if (!parsed || typeof parsed !== 'object') throw new Error('Ongeldige data');
        const base = defaultVeldboek();
        return {
            visitedEras: Array.isArray(parsed.visitedEras) ? parsed.visitedEras.filter(x => typeof x === 'string') : base.visitedEras,
            collectedFossils: Array.isArray(parsed.collectedFossils) ? parsed.collectedFossils.filter(x => typeof x === 'string') : base.collectedFossils,
            kpgDiscovered: Boolean(parsed.kpgDiscovered),
            survivedEras: Array.isArray(parsed.survivedEras) ? parsed.survivedEras.filter(x => typeof x === 'string') : base.survivedEras,
            whatIfSolved: Array.isArray(parsed.whatIfSolved) ? parsed.whatIfSolved.filter(x => typeof x === 'string') : base.whatIfSolved,
            earlierBestStreak: Number.isFinite(Number(parsed.earlierBestStreak)) ? Math.max(0, Number(parsed.earlierBestStreak)) : 0,
            detectiveSolved: Array.isArray(parsed.detectiveSolved) ? parsed.detectiveSolved.filter(x => typeof x === 'string') : base.detectiveSolved,
            quizBestScore: Number.isFinite(Number(parsed.quizBestScore)) ? Math.max(0, Number(parsed.quizBestScore)) : 0,
            quizBestCorrect: Number.isFinite(Number(parsed.quizBestCorrect)) ? Math.max(0, Number(parsed.quizBestCorrect)) : 0,
            studentName: typeof parsed.studentName === 'string' ? parsed.studentName.slice(0, 40) : ''
        };
    }

    // Printbaar werkblad voor in de klas
    function printWorksheet(era) {
        if (!era) return;
        let sheet = document.getElementById('printable-worksheet');
        if (!sheet) {
            sheet = document.createElement('section');
            sheet.id = 'printable-worksheet';
            sheet.className = 'printable-worksheet';
            document.body.appendChild(sheet);
        }
        const events = (era.gebeurtenissen || []).slice(0, 4).map(ev => `<li>${escapeHtml(ev)}</li>`).join('');
        const animals = (era.dieren || []).slice(0, 4).map(d => `<li>${escapeHtml(d)}</li>`).join('');
        sheet.innerHTML = `
            <div class="worksheet-inner">
                <div class="worksheet-head">
                    <p class="worksheet-kicker">REIS DOOR DE TIJD · KLASWERKBLAD</p>
                    <h1>${escapeHtml(era.naam)} — ${escapeHtml(era.ondertitel)}</h1>
                    <p class="worksheet-time"><strong>Tijdvak:</strong> ${escapeHtml(era.tijdTekst)}</p>
                    <p class="worksheet-meta">Naam: _________________________ &nbsp;&nbsp; Datum: _______________ &nbsp;&nbsp; Groep: _______</p>
                </div>
                <div class="worksheet-cols">
                    <div>
                        <h3>Belangrijke gebeurtenissen</h3>
                        <ul>${events}</ul>
                    </div>
                    <div>
                        <h3>Bekende dieren &amp; planten</h3>
                        <ul>${animals}</ul>
                    </div>
                </div>
                <div class="worksheet-nl">
                    <h3>Ondertussen in Nederland (${escapeHtml(era.nederland.breedtegraad)})</h3>
                    <p>${escapeHtml(era.nederland.landschap)} <em>Sporen vandaag:</em> ${escapeHtml(era.nederland.sporenVandaag)}</p>
                </div>
                <div class="worksheet-question">
                    <h3>Denkvraag</h3>
                    <p><strong>${escapeHtml(era.klasvraag)}</strong></p>
                    <div class="worksheet-lines"></div>
                    <div class="worksheet-lines"></div>
                    <div class="worksheet-lines"></div>
                </div>
                <div class="worksheet-draw">
                    <h3>Teken een scène, dier of landschap uit het ${escapeHtml(era.naam)}:</h3>
                    <div class="worksheet-draw-box"></div>
                </div>
            </div>
        `;
        document.body.classList.add('printing-worksheet');
        const cleanup = () => {
            document.body.classList.remove('printing-worksheet');
            window.removeEventListener('afterprint', cleanup);
        };
        window.addEventListener('afterprint', cleanup);
        playSound('discover');
        window.print();
        setTimeout(cleanup, 1200);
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

    // Veldboek Modal + Woordenboek + Back-up + Printbaar Diploma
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

                <div class="veldboek-tabs" role="tablist" aria-label="Veldboek tabbladen">
                    <button type="button" class="veldboek-tab active" data-vb-tab="voortgang">🗺️ Voortgang</button>
                    <button type="button" class="veldboek-tab" data-vb-tab="fossielen">🦴 Fossielen</button>
                    <button type="button" class="veldboek-tab" data-vb-tab="woordenboek">📖 Woordenboek</button>
                    <button type="button" class="veldboek-tab" data-vb-tab="diploma">🎓 Diploma</button>
                </div>

                <div id="vb-panel-voortgang" class="vb-panel active" role="tabpanel"></div>
                <div id="vb-panel-fossielen" class="vb-panel" role="tabpanel"></div>
                <div id="vb-panel-woordenboek" class="vb-panel" role="tabpanel"></div>
                <div id="vb-panel-diploma" class="vb-panel" role="tabpanel"></div>
            </div>
        `;
        document.body.appendChild(modal);

        const tablist = modal.querySelector('.veldboek-tabs');
        const activateVbTab = (tabBtn) => {
            playSound('click');
            syncTablistState(tablist, '.veldboek-tab', tabBtn);
            modal.querySelectorAll('.vb-panel').forEach(p => p.classList.remove('active'));
            const panel = modal.querySelector(`#vb-panel-${tabBtn.dataset.vbTab}`);
            if (panel) panel.classList.add('active');
        };

        initTablist(tablist, '.veldboek-tab', (t) => `vb-panel-${t.dataset.vbTab}`, activateVbTab);

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('[data-close-veldboek]')) {
                closeVeldboekModal();
                return;
            }
            const tabBtn = e.target.closest('.veldboek-tab');
            if (tabBtn) {
                activateVbTab(tabBtn);
            }
        });

        return modal;
    }

    function renderGlossaryTab(modal) {
        const DATA = window.TijdlijnApp.DATA || {};
        const glossary = DATA.GLOSSARY || {};
        const entries = Object.entries(glossary).sort((a, b) => a[0].localeCompare(b[0], 'nl'));
        const panel = modal.querySelector('#vb-panel-woordenboek');

        panel.innerHTML = `
            <div class="glossary-search-row">
                <label for="vb-glossary-search" class="sr-only">Zoek een moeilijk woord</label>
                <input type="search" id="vb-glossary-search" class="vb-search-input" placeholder="Zoek een begrip (bijv. Pangea, iridium, Doggerland)..." autocomplete="off">
                <span class="vb-glossary-count" id="vb-glossary-count">${entries.length} begrippen</span>
            </div>
            <div class="vb-glossary-list" id="vb-glossary-list"></div>
        `;

        const listEl = panel.querySelector('#vb-glossary-list');
        const countEl = panel.querySelector('#vb-glossary-count');
        const searchEl = panel.querySelector('#vb-glossary-search');

        const draw = (query) => {
            const q = String(query || '').trim().toLowerCase();
            const filtered = q
                ? entries.filter(([k, v]) => k.toLowerCase().includes(q) || v.toLowerCase().includes(q))
                : entries;
            countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'begrip' : 'begrippen'}`;
            if (!filtered.length) {
                listEl.innerHTML = `<p class="vb-note">Geen begrippen gevonden voor "${escapeHtml(query)}".</p>`;
                return;
            }
            listEl.innerHTML = filtered.map(([term, def]) => `
                <div class="vb-glossary-card">
                    <div class="vb-glossary-card-head">
                        <strong>${escapeHtml(term)}</strong>
                        <button type="button" class="btn-speech btn-small vb-term-speak" data-term="${escapeHtml(term)}" data-default-label="🔊">🔊</button>
                    </div>
                    <p>${escapeHtml(def)}</p>
                </div>
            `).join('');
        };

        draw('');
        searchEl.addEventListener('input', () => draw(searchEl.value));
        listEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.vb-term-speak');
            if (!btn) return;
            const term = btn.dataset.term;
            if (glossary[term]) {
                speakText(`${term}. ${glossary[term]}`, btn);
            }
        });
    }

    function renderVeldboekContent() {
        const DATA = window.TijdlijnApp.DATA || {};
        const vb = getVeldboek();
        const prog = getVeldboekProgress(vb);
        const counts = getCounts();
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
                <h3>🕰️ Verkende Tijdperken (${prog.visitedKnown}/${counts.erasTotal})</h3>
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
                <h3>🚀 Tijdreis-Missies Overleefd (${vb.survivedEras.length}/${counts.survivalTotal})</h3>
                <p class="vb-note">Tip: pak minstens 2 goede spullen in bij een tijdreis op de pagina Tijdmachine &amp; Spellen.</p>
                <div class="vb-chips">${survivalHtml}</div>
            </div>

            <div class="vb-section vb-stats-grid">
                <div class="vb-mini-stat"><span>🧠 Beste Quiz-score</span><strong>${vb.quizBestScore} pt (${vb.quizBestCorrect}/${counts.quizTotal})</strong></div>
                <div class="vb-mini-stat"><span>⚡ Beste "Wat was eerder?" reeks</span><strong>${vb.earlierBestStreak} op rij</strong></div>
                <div class="vb-mini-stat"><span>🦋 "Wat als?" onderzocht</span><strong>${vb.whatIfSolved.length}/${counts.whatIfTotal}</strong></div>
                <div class="vb-mini-stat"><span>🕵️ Tijdreizigers ontmaskerd</span><strong>${vb.detectiveSolved.length}/${counts.detectiveTotal}</strong></div>
            </div>

            <div class="vb-section vb-backup-box">
                <h3>💾 Voortgang bewaren (voor school-Chromebooks)</h3>
                <p class="vb-note">Bewaar je voortgang als back-upcode of bestand om verder te gaan op een andere Chromebook.</p>
                <div class="vb-backup-actions">
                    <button type="button" class="btn-secondary btn-small" id="vb-copy-code-btn">📋 Kopieer code</button>
                    <button type="button" class="btn-secondary btn-small" id="vb-download-json-btn">⬇️ Download back-up</button>
                    <label class="btn-secondary btn-small vb-upload-label">
                        ⬆️ Laad bestand
                        <input type="file" id="vb-upload-json-input" accept="application/json,.json" hidden>
                    </label>
                    <button type="button" class="btn-secondary btn-small" id="vb-toggle-restore-btn">🔑 Code invoeren</button>
                </div>
                <div id="vb-restore-area" class="vb-restore-area" hidden>
                    <textarea id="vb-restore-input" rows="2" placeholder="Plak hier je gekopieerde back-upcode..."></textarea>
                    <div class="vb-backup-actions">
                        <button type="button" class="btn-primary btn-small" id="vb-apply-restore-btn">Herstel voortgang</button>
                    </div>
                </div>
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

        // Back-up listeners
        modal.querySelector('#vb-copy-code-btn').addEventListener('click', () => {
            try {
                const code = encodeBackupCode(getVeldboek());
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(code)
                        .then(() => showToast('📋 Back-upcode gekopieerd naar je klembord!'))
                        .catch(() => {
                            const area = modal.querySelector('#vb-restore-area');
                            const inp = modal.querySelector('#vb-restore-input');
                            area.hidden = false;
                            inp.value = code;
                            inp.select();
                            showToast('Kopieer de code uit het vakje hieronder.');
                        });
                } else {
                    const area = modal.querySelector('#vb-restore-area');
                    const inp = modal.querySelector('#vb-restore-input');
                    area.hidden = false;
                    inp.value = code;
                    inp.select();
                    showToast('Kopieer de code uit het vakje hieronder.');
                }
            } catch (e) {
                showToast('Kon geen back-upcode maken.');
            }
        });

        modal.querySelector('#vb-download-json-btn').addEventListener('click', () => {
            const blob = new Blob([JSON.stringify(getVeldboek(), null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'tijdlijn-aarde-veldboek.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            showToast('⬇️ Back-upbestand gedownload!');
        });

        modal.querySelector('#vb-upload-json-input').addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const restored = decodeBackupCode(reader.result);
                    saveVeldboek(restored);
                    updateVeldboekBadge();
                    renderVeldboekContent();
                    playSound('discover');
                    showToast('✅ Veldboek hersteld vanuit het bestand!');
                } catch (err) {
                    showToast('❌ Ongeldig back-upbestand.');
                }
            };
            reader.readAsText(file);
        });

        const restoreArea = modal.querySelector('#vb-restore-area');
        modal.querySelector('#vb-toggle-restore-btn').addEventListener('click', () => {
            restoreArea.hidden = !restoreArea.hidden;
            if (!restoreArea.hidden) modal.querySelector('#vb-restore-input').focus();
        });

        modal.querySelector('#vb-apply-restore-btn').addEventListener('click', () => {
            try {
                const raw = modal.querySelector('#vb-restore-input').value;
                const restored = decodeBackupCode(raw);
                saveVeldboek(restored);
                updateVeldboekBadge();
                renderVeldboekContent();
                playSound('discover');
                showToast('✅ Voortgang hersteld!');
            } catch (err) {
                showToast('❌ Ongeldige back-upcode. Controleer of je alles hebt gekopieerd.');
            }
        });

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
            <p class="vb-note">Je hebt <strong>${vb.collectedFossils.length} van de ${counts.fossilsTotal}</strong> fossielen succesvol opgegraven én gedetermineerd.</p>
            <div class="vb-fossil-grid">${fossilsHtml}</div>
        `;

        // 3. Woordenboek paneel
        renderGlossaryTab(modal);

        // 4. Diploma paneel
        const today = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
        const studentName = vb.studentName || 'Jonge Geoloog';
        let rang = 'Startende Ontdekker';
        if (prog.percent >= 80) rang = 'Meester-Paleontoloog';
        else if (prog.percent >= 50) rang = 'Ervaren Tijdreiziger';
        else if (prog.percent >= 20) rang = 'Junior Fossielenzoeker';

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
                        <div><strong>${prog.visitedKnown}/${counts.erasTotal}</strong><span>Tijdperken verkend</span></div>
                        <div><strong>${vb.collectedFossils.length}/${counts.fossilsTotal}</strong><span>Fossielen gedetermineerd</span></div>
                        <div><strong>${vb.survivedEras.length}/${counts.survivalTotal}</strong><span>Tijdreizen overleefd</span></div>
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

    function openVeldboekModal(initialTab) {
        const modal = ensureVeldboekModal();
        renderVeldboekContent();
        if (initialTab) {
            const tabBtn = modal.querySelector(`.veldboek-tab[data-vb-tab="${initialTab}"]`);
            if (tabBtn) tabBtn.click();
        }
        modal.style.display = 'flex';
        activateModalFocus(modal);
        playSound('pop');
    }

    function closeVeldboekModal() {
        const modal = document.getElementById('veldboek-modal');
        if (modal && modal.style.display !== 'none') {
            modal.style.display = 'none';
            releaseModalFocus(modal);
        }
        stopSpeaking();
    }

    // Thema (donkere / lichte modus)
    function applyTheme() {
        document.documentElement.setAttribute('data-theme', currentTheme);
        const btn = document.getElementById('theme-toggle');
        if (btn) {
            const isDark = currentTheme === 'dark';
            btn.classList.toggle('active', isDark);
            btn.setAttribute('aria-pressed', String(isDark));
            btn.textContent = isDark ? '☀️' : '🌙';
            btn.title = isDark ? 'Schakel over naar lichte modus' : 'Schakel over naar donkere modus';
        }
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

    // PWA installatieknop & iOS gids
    function updatePWAInstallButton() {
        const btn = document.getElementById('pwa-install-btn');
        if (!btn) return;
        if (isStandaloneApp) {
            btn.hidden = true;
            return;
        }
        if (deferredInstallPrompt || isIOSDevice) {
            btn.hidden = false;
        } else {
            btn.hidden = true;
        }
    }

    function showIOSInstallModal() {
        let modal = document.getElementById('ios-install-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'ios-install-modal';
            modal.className = 'popup';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-labelledby', 'ios-install-title');
            modal.innerHTML = `
                <div class="popup-content ios-install-content">
                    <button type="button" class="close-button" data-close-ios aria-label="Sluit uitleg">&times;</button>
                    <h2 id="ios-install-title">📲 Installeer op iPhone / iPad</h2>
                    <p>Zo zet je <strong>Reis door de Tijd</strong> als app op je beginscherm:</p>
                    <ol class="ios-install-steps">
                        <li>Tik onderaan of bovenaan in Safari op de knop <strong>Deel</strong> (vierkantje met pijltje omhoog).</li>
                        <li>Scroll naar beneden en tik op <strong>Zet op beginscherm</strong>.</li>
                        <li>Tik rechtsboven op <strong>Voeg toe</strong>. Klaar — nu werkt de app ook offline!</li>
                    </ol>
                    <button type="button" class="btn-primary" data-close-ios>Begrepen</button>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.closest('[data-close-ios]')) {
                    modal.style.display = 'none';
                    releaseModalFocus(modal);
                }
            });
        }
        modal.style.display = 'flex';
        activateModalFocus(modal);
    }

    function initPWA() {
        isStandaloneApp =
            (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
            window.navigator.standalone === true;
        const ua = (window.navigator.userAgent || '').toLowerCase();
        isIOSDevice = /iphone|ipad|ipod/.test(ua);

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredInstallPrompt = e;
            updatePWAInstallButton();
        });

        window.addEventListener('appinstalled', () => {
            isStandaloneApp = true;
            deferredInstallPrompt = null;
            updatePWAInstallButton();
            showToast('📲 App geïnstalleerd! Hij werkt nu ook offline.');
        });

        // Offline indicator
        let offlineBadge = document.getElementById('offline-indicator');
        if (!offlineBadge) {
            offlineBadge = document.createElement('div');
            offlineBadge.id = 'offline-indicator';
            offlineBadge.className = 'offline-indicator';
            offlineBadge.setAttribute('role', 'status');
            offlineBadge.setAttribute('aria-live', 'polite');
            offlineBadge.innerHTML = '<span class="offline-dot"></span> Offline modus — opgeslagen versie actief';
            document.body.appendChild(offlineBadge);
        }
        const syncOnline = () => {
            offlineBadge.hidden = navigator.onLine !== false;
        };
        syncOnline();
        window.addEventListener('online', syncOnline);
        window.addEventListener('offline', syncOnline);

        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
            navigator.serviceWorker.register('/sw.js').catch(() => {});
        }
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
        if (headerEl) headerEl.remove();

        applyTheme();

        const navEl = document.getElementById('app-nav');
        if (navEl) {
            const counts = getCounts();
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
                            📓 Veldboek <span id="veldboek-count-badge" class="nav-badge">0/${counts.totalMilestones}</span>
                        </button>
                        <button type="button" class="nav-util-btn pwa-install-btn" id="pwa-install-btn" hidden title="Installeer als app op je Chromebook, tablet of telefoon">📲 App</button>
                        <button type="button" class="nav-util-btn nav-icon-btn" id="theme-toggle" aria-pressed="false" aria-label="Donkere of lichte modus">🌙</button>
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
        applyTheme();
        applyFullscreenButton();
        initPWA();
        updatePWAInstallButton();

        // Sync speech rate buttons if present on page
        document.querySelectorAll('.btn-speech-rate').forEach(btn => {
            btn.textContent = speechSlowEnabled ? '🐢 0,8×' : '⚡ 1×';
            btn.setAttribute('aria-pressed', String(speechSlowEnabled));
            btn.addEventListener('click', toggleSpeechRate);
        });

        const veldboekBtn = document.getElementById('open-veldboek-btn');
        if (veldboekBtn) veldboekBtn.addEventListener('click', () => openVeldboekModal());

        const installBtn = document.getElementById('pwa-install-btn');
        if (installBtn) {
            installBtn.addEventListener('click', async () => {
                playSound('click');
                if (deferredInstallPrompt) {
                    await deferredInstallPrompt.prompt();
                    const { outcome } = await deferredInstallPrompt.userChoice;
                    if (outcome === 'accepted') {
                        isStandaloneApp = true;
                        deferredInstallPrompt = null;
                        updatePWAInstallButton();
                    }
                } else if (isIOSDevice) {
                    showIOSInstallModal();
                }
            });
        }

        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
                writeSetting(THEME_KEY, currentTheme);
                applyTheme();
                playSound('click');
            });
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
                showToast(klasmodusEnabled ? '🖥️ Klasmodus geactiveerd (grote letters + klasvragen + printbare werkbladen)!' : 'Klasmodus uitgezet.');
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
                const iosModal = document.getElementById('ios-install-modal');
                if (iosModal && iosModal.style.display === 'flex') {
                    iosModal.style.display = 'none';
                    releaseModalFocus(iosModal);
                }
            } else {
                handleFocusTrapKeydown(e);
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
        renderLatitudeGlobe,
        printWorksheet,
        initTablist,
        syncTablistState,
        activateModalFocus,
        releaseModalFocus,
        playSound,
        speakText,
        stopSpeaking,
        showToast,
        isInputFocused,
        getCounts,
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
