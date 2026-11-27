'use strict';

// ============================================================================
// INTERACTIVE MOCKUP SANDBOX ENGINE (CLIENT-SIDE SIMULATION)
// ============================================================================
(function initMockupSandbox() {
  const modal = document.getElementById('mockupModal');
  const modalTitle = document.getElementById('mockupTitle');
  const modalTag = document.getElementById('mockupTag');
  const modalBody = document.getElementById('mockupBody');
  const closeBtn = document.getElementById('mockupCloseBtn');
  if (!modal || !modalBody) return;

  let activeTimers = [];
  function clearTimers() {
    activeTimers.forEach(id => clearInterval(id) || clearTimeout(id));
    activeTimers = [];
  }

  function closeModal() {
    clearTimers();
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  const MOCKUPS = {
    trecblx: {
      tag: 'FULL-STACK WEB // NEXT.JS + SUPABASE',
      title: 'trecblx.com — Interactive Portal & Runway Voting',
      render(root) {
        let models = [
          { id: 1, name: '@Capikz_03', title: 'HALLOWEEN DANCE BY FIQZ & YUKI', votes: 18, voted: false },
          { id: 2, name: '@Nikyoumomi', title: 'Halloween Glam: The Family Edition', votes: 15, voted: false },
          { id: 3, name: '@qishalee99', title: 'Zombie Cutie Runway', votes: 10, voted: false },
          { id: 4, name: '@Awie6889', title: 'Infernal Pumpkin Overlord', votes: 6, voted: false }
        ];
        let tab = 'voting';
        let query = '';

        const draw = () => {
          const totalVotes = models.reduce((s, m) => s + m.votes, 0) + 522;
          const filtered = models
            .filter(m => m.name.toLowerCase().includes(query) || m.title.toLowerCase().includes(query))
            .sort((a, b) => tab === 'leaderboard' ? b.votes - a.votes : a.id - b.id);

          root.innerHTML = `
            <div class="mk-shell">
              <div class="mk-topbar">
                <span class="mk-logo">TREC KL <small>RUNWAY</small></span>
                <div class="mk-tabs">
                  <button class="mk-tab ${tab === 'home' ? 'active' : ''}" data-tab="home">Home</button>
                  <button class="mk-tab ${tab === 'voting' ? 'active' : ''}" data-tab="voting">Runway Voting</button>
                  <button class="mk-tab ${tab === 'leaderboard' ? 'active' : ''}" data-tab="leaderboard">Leaderboard</button>
                </div>
                <span class="mk-pill">OAuth 2.0: Verified ✓</span>
              </div>
              ${tab === 'home' ? `
                <div class="mk-hero-box">
                  <p class="mk-mono">TREC KL • BY FEMME'S STUDIO</p>
                  <h4>THE PREMIER ROBLOX NIGHTLIFE &amp; SOCIAL HANGOUT.</h4>
                  <p class="mk-muted">Official community portal featuring nightly live DJ sessions, custom UGC streetwear, and Fashion Runway Voting.</p>
                  <div class="mk-row" style="margin-top:14px;">
                    <button class="mk-btn-white" data-tab="voting">Open Runway Voting →</button>
                    <button class="mk-btn-ghost" data-tab="leaderboard">View Leaderboard</button>
                  </div>
                </div>
              ` : `
                <div class="mk-toolbar">
                  <input type="text" class="mk-input" id="trecSearch" placeholder="Search contestant @username or outfit..." value="${query}">
                  <span class="mk-stat-chip">Total Votes Cast: <b>${totalVotes}</b></span>
                </div>
                <div class="mk-grid-2">
                  ${filtered.map((m, idx) => `
                    <div class="mk-card">
                      <div class="mk-card-top">
                        <span class="mk-mono">RANK #${idx + 1}</span>
                        <span class="mk-mono">${m.votes} VOTES</span>
                      </div>
                      <strong>${m.name}</strong>
                      <p class="mk-muted">${m.title}</p>
                      <button class="mk-btn-white" data-vote="${m.id}">${m.voted ? 'Voted ✓ (Click to Undo)' : 'Cast Vote (+1)'}</button>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          `;

          root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
          root.querySelector('#trecSearch')?.addEventListener('input', e => { query = e.target.value.toLowerCase(); draw(); });
          root.querySelectorAll('[data-vote]').forEach(b => b.addEventListener('click', () => {
            const m = models.find(x => x.id === Number(b.dataset.vote));
            if (m) { m.voted = !m.voted; m.votes += m.voted ? 1 : -1; draw(); }
          }));
        };
        draw();
      }
    },

    'donation-bridge': {
      tag: 'SERVERLESS WEBHOOKS // HMAC-SHA256 + EDGE CONFIG',
      title: 'Donation Webhook Bridge & SociaBuzz Admin',
      render(root) {
        const txs = [
          { time: '15:10:04', provider: 'Saweria', user: 'Raka_Dev', amount: 50000, msg: 'Semangat dev!', sig: 'a94f...81c2' },
          { time: '15:04:21', provider: 'BagiBagi', user: 'NadiaKL', amount: 100000, msg: 'Request lagu chill', sig: '77e1...09b4' }
        ];

        const draw = () => {
          const total = txs.reduce((s, t) => s + t.amount, 0);
          root.innerHTML = `
            <div class="mk-split">
              <div class="mk-panel">
                <p class="mk-mono">1. WEBHOOK SIMULATOR</p>
                <label class="mk-label">Provider
                  <select id="whProv" class="mk-input">
                    <option value="Saweria">Saweria (/saweria-webhook)</option>
                    <option value="BagiBagi">BagiBagi (/bagibagi-webhook)</option>
                    <option value="SociaBuzz">SociaBuzz (/sociabuzz-webhook)</option>
                  </select>
                </label>
                <label class="mk-label">Donator Name
                  <input id="whUser" class="mk-input" value="Hailify_Fan">
                </label>
                <label class="mk-label">Amount (IDR)
                  <input id="whAmt" type="number" class="mk-input" value="75000">
                </label>
                <label class="mk-label">Message
                  <input id="whMsg" class="mk-input" value="Gacor terus bang!">
                </label>
                <button id="whSend" class="mk-btn-white" style="width:100%;margin-top:8px;">Sign HMAC-SHA256 &amp; Dispatch →</button>
                <div id="whStatus" class="mk-terminal" style="margin-top:12px;">Ready to verify incoming webhook signature...</div>
              </div>
              <div class="mk-panel">
                <div class="mk-card-top">
                  <p class="mk-mono">2. ADMIN PANEL &amp; ROBLOX OPEN CLOUD</p>
                  <span class="mk-stat-chip">Total: <b>Rp ${total.toLocaleString('id-ID')}</b></span>
                </div>
                <div class="mk-list">
                  ${txs.map(t => `
                    <div class="mk-list-row">
                      <div>
                        <strong>${t.user}</strong> <span class="mk-pill">${t.provider}</span>
                        <div class="mk-muted">"${t.msg}" • sig: <code>${t.sig}</code></div>
                      </div>
                      <div class="mk-mono">+Rp ${t.amount.toLocaleString('id-ID')}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          `;

          root.querySelector('#whSend').addEventListener('click', () => {
            const prov = root.querySelector('#whProv').value;
            const user = root.querySelector('#whUser').value || 'Anon';
            const amt = Math.max(1000, Number(root.querySelector('#whAmt').value) || 10000);
            const msg = root.querySelector('#whMsg').value || '';
            const hash = Math.random().toString(16).slice(2, 6) + '...' + Math.random().toString(16).slice(2, 6);
            txs.unshift({ time: new Date().toTimeString().slice(0, 8), provider: prov, user, amount: amt, msg, sig: hash });
            draw();
            const st = root.querySelector('#whStatus');
            if (st) st.innerHTML = `✓ HMAC-SHA256 verified (${hash})\n✓ Published to Roblox MessagingService topic: SaweriaDonations`;
          });
        };
        draw();
      }
    },

    migrator: {
      tag: 'OPEN CLOUD v1 // RATE-LIMIT BACKOFF + SSE',
      title: 'Roblox DataStore Migrator Pro',
      render(root) {
        let running = false;
        let progress = 0;
        let logs = ['[System] Open Cloud v1 Client initialized. Waiting for migration job...'];

        const draw = () => {
          root.innerHTML = `
            <div class="mk-split">
              <div class="mk-panel">
                <p class="mk-mono">UNIVERSE CONFIGURATION</p>
                <label class="mk-label">Source Universe ID<input class="mk-input" value="5812938472" readonly></label>
                <label class="mk-label">Target Universe ID<input class="mk-input" value="6928471029" readonly></label>
                <label class="mk-label">DataStores Selected
                  <div class="mk-row" style="margin-top:6px;">
                    <span class="mk-pill">✓ PlayerData_v2</span>
                    <span class="mk-pill">✓ InventoryStore</span>
                    <span class="mk-pill">✓ VIP_Passes</span>
                  </div>
                </label>
                <button id="migStart" class="mk-btn-white" style="width:100%;margin-top:12px;" ${running ? 'disabled' : ''}>
                  ${running ? 'Migrating Keys...' : 'Start Simulated Migration →'}
                </button>
              </div>
              <div class="mk-panel">
                <div class="mk-card-top">
                  <p class="mk-mono">LIVE MIGRATION PROGRESS (SSE)</p>
                  <span class="mk-mono">${progress}%</span>
                </div>
                <div class="mk-progress"><div style="width:${progress}%"></div></div>
                <div class="mk-terminal" id="migTerm">${logs.join('\n')}</div>
              </div>
            </div>
          `;

          root.querySelector('#migStart')?.addEventListener('click', () => {
            if (running) return;
            running = true;
            progress = 0;
            logs = ['[SSE] Starting migration batch (3 DataStores, 120 keys)...'];
            draw();
            const steps = [
              [25, '[OK] Migrated PlayerData_v2 (40/40 keys) — Backup JSON saved'],
              [55, '[WARN] HTTP 429 Rate Limit on InventoryStore — Exponential backoff 1.5s...'],
              [80, '[RETRY] Resumed InventoryStore (40/40 keys) — 0 errors'],
              [100, '[DONE] VIP_Passes (40/40 keys) completed! 120/120 keys synced.']
            ];
            steps.forEach(([pct, line], i) => {
              const t = setTimeout(() => {
                progress = pct;
                logs.push(line);
                if (pct === 100) running = false;
                draw();
              }, (i + 1) * 750);
              activeTimers.push(t);
            });
          });
        };
        draw();
      }
    },

    'audio-studio': {
      tag: 'NODE.JS + FFMPEG // DISCORD BOT + SSE',
      title: 'Nightfall Audio & Asset Studio',
      render(root) {
        let queue = ['Nightlife_Mix_Part1.mp3 (Ready)'];
        let logs = ['[Server] Asset-Reuploader & FFmpeg worker ready.'];
        let autoSplit = true;

        const draw = () => {
          root.innerHTML = `
            <div class="mk-split">
              <div class="mk-panel">
                <p class="mk-mono">AUDIO SOURCE &amp; SPLITTER</p>
                <label class="mk-label">Preset Track / URL
                  <select id="audPreset" class="mk-input">
                    <option value="TREC_KL_Club_Set_12min.mp3">TREC KL Club Set (12m — Auto-Split)</option>
                    <option value="LoFi_Night_Vibes.wav">ASTRALL Lo-Fi Night Vibes (3m)</option>
                    <option value="Runway_Catwalk_Beat.ogg">Fashion Runway Catwalk Beat (4m)</option>
                  </select>
                </label>
                <label class="mk-row" style="margin:10px 0;cursor:pointer;">
                  <input type="checkbox" id="audSplit" ${autoSplit ? 'checked' : ''}>
                  <span class="mk-muted">Auto-Split Audio > 7 mins via FFmpeg</span>
                </label>
                <button id="audProcess" class="mk-btn-white" style="width:100%;">Process FFmpeg &amp; Queue Upload →</button>
              </div>
              <div class="mk-panel">
                <p class="mk-mono">QUEUE (${queue.length}) &amp; LIVE TERMINAL</p>
                <div class="mk-row" style="margin:8px 0;flex-wrap:wrap;">
                  ${queue.map(q => `<span class="mk-pill">${q}</span>`).join('')}
                </div>
                <div class="mk-terminal">${logs.join('\n')}</div>
              </div>
            </div>
          `;
          root.querySelector('#audSplit').addEventListener('change', e => { autoSplit = e.target.checked; });
          root.querySelector('#audProcess').addEventListener('click', () => {
            const track = root.querySelector('#audPreset').value;
            logs.push(`[FFmpeg] Decoding ${track}...`);
            if (autoSplit && track.includes('12min')) {
              queue.push('TREC_Part1.ogg', 'TREC_Part2.ogg');
              logs.push('[Splitter] Duration > 7m: Split into 2 OGG chunks.', '[Discord] Synced queue to discord-audio-queue-trec-kl.json ✓');
            } else {
              queue.push(track.replace(/\.\w+$/, '.ogg'));
              logs.push(`[Uploader] Normalized -14 LUFS & queued ${track} ✓`);
            }
            draw();
          });
        };
        draw();
      }
    },

    'dj-bridge': {
      tag: 'MIDI HARDWARE BRIDGE // WEBSOCKET DUAL DECK',
      title: 'PULSE / DJ Bridge — Dual Deck Mixer',
      render(root) {
        let deckA = false, deckB = true, xfader = 50, bpm = 128;
        const draw = () => {
          root.innerHTML = `
            <div class="mk-shell">
              <div class="mk-grid-2">
                <div class="mk-card">
                  <div class="mk-card-top"><span class="mk-mono">DECK A // ${deckA ? 'PLAYING' : 'PAUSED'}</span><span class="mk-mono">${bpm} BPM</span></div>
                  <strong>Kuala Lumpur Bounce Mix.wav</strong>
                  <div class="mk-wave ${deckA ? 'anim' : ''}"><span></span><span></span><span></span><span></span><span></span><span></span></div>
                  <div class="mk-row">
                    <button class="mk-btn-white" id="toggleA">${deckA ? 'Pause' : 'Play ▶'}</button>
                    <button class="mk-btn-ghost" id="syncBtn">SYNC BPM</button>
                  </div>
                </div>
                <div class="mk-card">
                  <div class="mk-card-top"><span class="mk-mono">DECK B // ${deckB ? 'PLAYING' : 'PAUSED'}</span><span class="mk-mono">${bpm} BPM</span></div>
                  <strong>Techno Strobe Drop.wav</strong>
                  <div class="mk-wave ${deckB ? 'anim' : ''}"><span></span><span></span><span></span><span></span><span></span><span></span></div>
                  <div class="mk-row">
                    <button class="mk-btn-white" id="toggleB">${deckB ? 'Pause' : 'Play ▶'}</button>
                    <button class="mk-btn-ghost" id="cueBtn">CUE LOOP</button>
                  </div>
                </div>
              </div>
              <div class="mk-panel" style="margin-top:14px;">
                <div class="mk-card-top">
                  <span class="mk-mono">CROSSFADER (A: ${100 - xfader}% / B: ${xfader}%)</span>
                  <span class="mk-pill">WebSocket Bridge: 12ms Latency ✓</span>
                </div>
                <input type="range" min="0" max="100" value="${xfader}" id="xfSlider" style="width:100%;margin-top:10px;accent-color:#fff;">
              </div>
            </div>
          `;
          root.querySelector('#toggleA').addEventListener('click', () => { deckA = !deckA; draw(); });
          root.querySelector('#toggleB').addEventListener('click', () => { deckB = !deckB; draw(); });
          root.querySelector('#syncBtn').addEventListener('click', () => { bpm = 130; draw(); });
          root.querySelector('#cueBtn').addEventListener('click', () => { deckB = true; draw(); });
          root.querySelector('#xfSlider').addEventListener('input', e => { xfader = Number(e.target.value); draw(); });
        };
        draw();
      }
    },

    // Mobile Smartphone Frame Mockups
    jid: {
      tag: 'MOBILE APP // INFRASTRUCTURE (JASA MARGA)',
      title: 'JID Mobile — Toll Road Operations',
      render(root) {
        let tab = 'traffic';
        const draw = () => {
          root.innerHTML = renderPhoneFrame('JID Mobile v4.2', [
            ['traffic', 'Traffic'], ['cctv', 'CCTV'], ['incident', 'Incidents']
          ], tab, `
            ${tab === 'traffic' ? `
              <div class="mk-card"><strong>Tol Jagorawi KM 14+200</strong><p class="mk-muted">Status: Lancar • Speed Avg: 82 km/h</p></div>
              <div class="mk-card"><strong>Tol Dalam Kota KM 05+400</strong><p class="mk-muted">Status: Padat Merayap • Patrol Dispatched</p></div>
            ` : tab === 'cctv' ? `
              <div class="mk-card"><strong>CAM-04 Gerbang Tol Cimanggis</strong><p class="mk-mono">● LIVE STREAMING 1080p</p></div>
              <div class="mk-card"><strong>CAM-12 Simpang Susun Cawang</strong><p class="mk-mono">● LIVE STREAMING 1080p</p></div>
            ` : `
              <div class="mk-card"><strong>#INC-8841 Kendaraan Mogok</strong><p class="mk-muted">KM 21+000 Lajur 1 • Unit Derek On-Site ✓</p></div>
              <div class="mk-card"><strong>#INC-8839 Perbaikan Guardrail</strong><p class="mk-muted">KM 09+500 • Selesai ✓</p></div>
            `}
          `);
          root.querySelectorAll('[data-ptab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.ptab; draw(); }));
        };
        draw();
      }
    },

    pim: {
      tag: 'MOBILE APP // BIOMETRIC & GEOTAG',
      title: 'PIM Radar — Technician Attendance',
      render(root) {
        let checkedIn = false;
        const draw = () => {
          root.innerHTML = renderPhoneFrame('PIM Radar', [['att', 'Attendance']], 'att', `
            <div class="mk-card">
              <span class="mk-mono">GEOFENCE CHECK</span>
              <strong>Site Radius: 12m / 50m (Valid ✓)</strong>
              <p class="mk-muted">Lat: -6.2889 · Lng: 106.7180 (Tangsel)</p>
            </div>
            <div class="mk-card">
              <span class="mk-mono">FACE VERIFICATION</span>
              <strong>${checkedIn ? 'Check-in Recorded ✓' : 'Ready for Face Capture'}</strong>
              <button id="pimBtn" class="mk-btn-white" style="width:100%;margin-top:10px;">
                ${checkedIn ? 'Check-Out Now' : 'Verify Face & Check-In'}
              </button>
            </div>
          `);
          root.querySelector('#pimBtn').addEventListener('click', () => { checkedIn = !checkedIn; draw(); });
        };
        draw();
      }
    },

    pintar: {
      tag: 'MOBILE APP // FINTECH ARCHITECTURE',
      title: 'Pintar Pay — Wallet & Payment Flow',
      render(root) {
        let bal = 1250000;
        let hist = ['Transfer Bank BCA (-Rp 150.000)', 'Top Up E-Wallet (+Rp 500.000)'];
        const draw = () => {
          root.innerHTML = renderPhoneFrame('Pintar Pay', [['pay', 'Wallet']], 'pay', `
            <div class="mk-card">
              <span class="mk-mono">AVAILABLE BALANCE</span>
              <strong style="font-size:20px;">Rp ${bal.toLocaleString('id-ID')}</strong>
              <div class="mk-row" style="margin-top:10px;">
                <button id="ppTop" class="mk-btn-white">+ Top Up 100k</button>
                <button id="ppPay" class="mk-btn-ghost">Pay Invoice 50k</button>
              </div>
            </div>
            <div class="mk-card">
              <span class="mk-mono">RECENT LEDGER</span>
              ${hist.slice(0, 3).map(h => `<div class="mk-muted" style="margin-top:6px;">• ${h}</div>`).join('')}
            </div>
          `);
          root.querySelector('#ppTop').addEventListener('click', () => { bal += 100000; hist.unshift('Instant Top Up (+Rp 100.000)'); draw(); });
          root.querySelector('#ppPay').addEventListener('click', () => { if (bal >= 50000) { bal -= 50000; hist.unshift('Invoice Payment (-Rp 50.000)'); draw(); } });
        };
        draw();
      }
    },

    salmon: {
      tag: 'MOBILE APP // KKP MARITIME SERVICE',
      title: 'SALMON — Transmitter Tracking',
      render(root) {
        let active = true;
        const draw = () => {
          root.innerHTML = renderPhoneFrame('SALMON KKP', [['gps', 'Transmitter']], 'gps', `
            <div class="mk-card">
              <span class="mk-mono">VESSEL ID: KKP-IND-409</span>
              <strong>Transmitter: ${active ? 'ACTIVE ●' : 'STANDBY ○'}</strong>
              <p class="mk-muted">Last Ping: Laut Jawa (-5.89, 108.42)</p>
              <button id="salBtn" class="mk-btn-white" style="width:100%;margin-top:10px;">Toggle Activation</button>
            </div>
          `);
          root.querySelector('#salBtn').addEventListener('click', () => { active = !active; draw(); });
        };
        draw();
      }
    },

    ac: {
      tag: 'MOBILE APP // FIELD SERVICE OPS',
      title: 'AC Maintenance — Site Verification',
      render(root) {
        let done = false;
        const draw = () => {
          root.innerHTML = renderPhoneFrame('AC Maintenance', [['wo', 'Work Order']], 'wo', `
            <div class="mk-card">
              <span class="mk-mono">WO #2049 — GEDUNG A LT.3</span>
              <strong>GPS Geotag: Verified (4m from unit)</strong>
              <p class="mk-muted">Status: ${done ? 'Completed & Signed ✓' : 'In Progress'}</p>
              <button id="acBtn" class="mk-btn-white" style="width:100%;margin-top:10px;">
                ${done ? 'Reopen Work Order' : 'Submit Digital Sign-Off ✓'}
              </button>
            </div>
          `);
          root.querySelector('#acBtn').addEventListener('click', () => { done = !done; draw(); });
        };
        draw();
      }
    },

    'nitrogen-pos': {
      tag: 'SAAS POS // RUST AXUM + FLUTTER OFFLINE SYNC',
      title: 'Nitrogen POS — Cashier & Outlet Telemetry',
      render(root) {
        let count = 4;
        let queued = 0;
        let offline = false;
        let revenue = 827000;
        const draw = () => {
          const total = count * 10000;
          root.innerHTML = renderPhoneFrame('Nitrogen POS', [['pos', 'Kasir'], ['owner', 'Owner']], 'pos', `
            <div class="mk-card">
              <div class="mk-card-top">
                <span class="mk-mono">${offline ? 'OFFLINE SQLITE MODE' : 'CLOUD SYNCED ●'}</span>
                <button id="npNet" class="mk-btn-ghost" style="padding:4px 8px;font-size:10px;">${offline ? 'Go Online' : 'Simulate Offline'}</button>
              </div>
              <strong>Isi Baru Nitrogen (Mobil)</strong>
              <p class="mk-muted">${count}× ban @ Rp 10.000 = Rp ${total.toLocaleString('id-ID')}</p>
              <div class="mk-row" style="margin-top:10px;">
                <button id="npAdd" class="mk-btn-ghost">+1 Ban</button>
                <button id="npPay" class="mk-btn-white">Bayar &amp; Cetak 58mm</button>
              </div>
            </div>
            <div class="mk-card">
              <span class="mk-mono">OUTLET SUMMARY (KALIMALANG)</span>
              <strong>Omzet Hari Ini: Rp ${revenue.toLocaleString('id-ID')}</strong>
              <p class="mk-muted">Pending Sync Queue: ${queued} trx • ESC/POS Ready ✓</p>
            </div>
          `);
          root.querySelector('#npNet').addEventListener('click', () => {
            offline = !offline;
            if (!offline) queued = 0;
            draw();
          });
          root.querySelector('#npAdd').addEventListener('click', () => { count = (count % 6) + 1; draw(); });
          root.querySelector('#npPay').addEventListener('click', () => {
            revenue += total;
            if (offline) queued += 1;
            draw();
          });
        };
        draw();
      }
    },

    'auto-highlight': {
      tag: 'ON-DEVICE AI // LITERT YAMNET + RUST BOOKING',
      title: 'Padel App & Auto Highlight — AI Clipper',
      render(root) {
        let sport = 'Padel';
        let threshold = 35;
        let clips = [
          { time: '00:55', label: 'Sorakan + Smash', score: '0.89' },
          { time: '04:18', label: 'Peluit Wasit', score: '0.76' }
        ];
        const draw = () => {
          root.innerHTML = renderPhoneFrame('Auto Highlight', [['ai', 'Highlight AI']], 'ai', `
            <div class="mk-card">
              <span class="mk-mono">YAMNET ON-DEVICE (4-THREAD PARALLEL)</span>
              <div class="mk-row" style="margin-top:8px;">
                ${['Padel', 'Badminton', 'Futsal'].map(s => `<button class="${sport === s ? 'mk-btn-white' : 'mk-btn-ghost'}" data-sport="${s}" style="padding:6px 10px;font-size:11px;">${s}</button>`).join('')}
              </div>
              <p class="mk-muted" style="margin-top:8px;">Audio threshold: 0.${threshold} • Lossless MediaMuxer cut</p>
              <button id="ahScan" class="mk-btn-white" style="width:100%;margin-top:8px;">Analyze Gallery Match (${sport}) →</button>
            </div>
            <div class="mk-card">
              <span class="mk-mono">DETECTED MOMENTS (${clips.length})</span>
              ${clips.slice(0, 3).map(c => `<div class="mk-muted" style="margin-top:6px;">✦ ${c.time} · ${c.label} (${c.score})</div>`).join('')}
            </div>
          `);
          root.querySelectorAll('[data-sport]').forEach(b => b.addEventListener('click', () => { sport = b.dataset.sport; draw(); }));
          root.querySelector('#ahScan').addEventListener('click', () => {
            clips.unshift({ time: '07:42', label: `${sport} Rally Peak`, score: '0.92' });
            draw();
          });
        };
        draw();
      }
    },

    'agro-grader': {
      tag: 'OFFLINE COMPUTER VISION // PURE DART + SNI',
      title: 'Agro Grader — Green Bean Quality Scanner',
      render(root) {
        let weightGrams = 14.4;
        const sampleDefects = 14.2;
        const draw = () => {
          const per300g = ((sampleDefects / weightGrams) * 300).toFixed(1);
          const grade = per300g <= 11 ? 'Mutu 1' : per300g <= 25 ? 'Mutu 2' : per300g <= 225 ? 'Mutu 3–6' : 'Di luar mutu (>225)';
          root.innerHTML = renderPhoneFrame('Agro Grader', [['cv', 'Hasil Grading']], 'cv', `
            <div class="mk-card">
              <span class="mk-mono">SNI 01-2907-2008 ESTIMATION</span>
              <strong>${grade}</strong>
              <p class="mk-muted">Nilai cacat / 300g: ${per300g} • 90 biji terukur (30mm ref)</p>
              <div class="mk-row" style="margin-top:10px;">
                <button id="agW1" class="mk-btn-ghost">Sampel 14.4g</button>
                <button id="agW2" class="mk-btn-white">Sampel 300g</button>
              </div>
            </div>
            <div class="mk-card">
              <span class="mk-mono">CIELAB &amp; MORPHOLOGY BREAKDOWN</span>
              <p class="mk-muted">Normal: 60 · Hitam: 8 · Sebagian: 6 · Coklat: 8</p>
            </div>
          `);
          root.querySelector('#agW1').addEventListener('click', () => { weightGrams = 14.4; draw(); });
          root.querySelector('#agW2').addEventListener('click', () => { weightGrams = 300.0; draw(); });
        };
        draw();
      }
    },

    'pohon-saya': {
      tag: 'WEB COMMERCE // RUST AXUM + 360° VIEWER',
      title: 'Pohon Saya — 360° Interactive Tree Card',
      render(root) {
        let angle = 0;
        let status = 'Tersedia';
        const draw = () => {
          const frame = String(Math.round((angle / 360) * 24) % 24).padStart(2, '0');
          root.innerHTML = `
            <div class="mk-shell">
              <div class="mk-topbar">
                <span class="mk-logo">Pohon Saya <small>DR-014</small></span>
                <span class="mk-pill">Status: ${status}</span>
              </div>
              <div class="mk-panel">
                <div class="mk-card-top">
                  <span class="mk-mono">360° WEBP FRAME // #${frame} (${angle}°)</span>
                  <span class="mk-mono">1.52m · Durian Musang King</span>
                </div>
                <input type="range" min="0" max="360" step="15" value="${angle}" id="psSpin" style="width:100%;margin:14px 0;accent-color:#fff;">
                <div class="mk-row" style="justify-content:space-between;">
                  <button id="psStatus" class="mk-btn-ghost">Toggle Status</button>
                  <span class="mk-pill">Order via WhatsApp Ready ✓</span>
                </div>
              </div>
            </div>
          `;
          root.querySelector('#psSpin').addEventListener('input', e => { angle = Number(e.target.value); draw(); });
          root.querySelector('#psStatus').addEventListener('click', () => {
            status = status === 'Tersedia' ? 'Sedang dipesan' : 'Tersedia';
            draw();
          });
        };
        draw();
      }
    }
  };

  // Generic Roblox / Real-Time Simulation Console builder
  function registerSimMockup(id, name, genre, features) {
    MOCKUPS[id] = {
      tag: `REAL-TIME SIMULATION // ${genre.toUpperCase()}`,
      title: `${name} — Interactive System Console`,
      render(root) {
        let players = 38;
        let logs = [`[Server] ${name} instance running at 60Hz tickrate.`];
        const draw = () => {
          root.innerHTML = `
            <div class="mk-shell">
              <div class="mk-topbar">
                <span class="mk-logo">${name}</span>
                <span class="mk-pill">Tickrate: 60Hz • Players: ${players}</span>
              </div>
              <div class="mk-grid-2">
                <div class="mk-panel">
                  <p class="mk-mono">TRIGGER IN-GAME SYSTEM EVENTS</p>
                  <div class="mk-list" style="margin-top:10px;">
                    ${features.map((f, i) => `
                      <button class="mk-btn-ghost" data-sim="${i}" style="width:100%;text-align:left;justify-content:space-between;">
                        <span>${f}</span><span>Run →</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div class="mk-panel">
                  <p class="mk-mono">CLIENT-SERVER REPLICATION LOG</p>
                  <div class="mk-terminal" style="margin-top:10px;">${logs.slice(-7).join('\n')}</div>
                </div>
              </div>
            </div>
          `;
          root.querySelectorAll('[data-sim]').forEach(b => b.addEventListener('click', () => {
            const f = features[Number(b.dataset.sim)];
            players = 32 + Math.floor(Math.random() * 18);
            logs.push(`[RemoteEvent] Executed "${f}" across ${players} clients (14ms) ✓`);
            draw();
          }));
        };
        draw();
      }
    };
  }

  registerSimMockup('treckl', 'TREC KL', 'Nightlife & DJ Engine', ['Sync Strobe Lighting DMX', 'Advance Music Queue', 'Trigger Runway Spotlight']);
  registerSimMockup('sodor', 'SODOR [35 PLAYERS]', 'Combat & Action', ['Trigger Perfect Dodge Decoy', 'Guardian Slash Hitbox Check', 'Revive Teammate (3s Hold)']);
  registerSimMockup('santara', 'SANTARA - Social Hangout', 'Social Nature World', ['Sync Spatial Voice Zone', 'Trigger Lake Fishing Drop', 'Activate Group Pose Emote']);
  registerSimMockup('the-pit', '[R6] THE PIT', 'R6 Urban Hangout', ['Load R6 Streetwear Rig', 'Sync Alley Neon Shader', 'Broadcast Server Vibe Event']);
  registerSimMockup('vrintis', '[+18] VRINTIS CLUB', '150-Player Club Engine', ['Allocate 150-Player Instance', 'Sync VIP Lounge Access', 'Trigger Dance Floor FX']);
  registerSimMockup('astrall', 'ASTRALL', 'Music & Chill Vibes', ['Switch Lo-Fi Playlist Track', 'Adjust Ambient Neon Lighting', 'Sync Group Dance Floor']);
  registerSimMockup('catch-me', 'Catch me if u can', 'Party & Casual', ['Start Round Timer (60s)', 'Assign Tagger & Runners', 'Sync Speed Boost Powerup']);
  registerSimMockup('pinkbeach', 'Pink Beach Resort & Club', 'Social Resort', ['Update Guest Status Badge', 'Sync Beach Music Station', 'Equip Resort Inventory Item']);

  function renderPhoneFrame(appName, tabs, activeTab, contentHtml) {
    return `
      <div class="mk-phone-wrap">
        <div class="mk-phone">
          <div class="mk-phone-notch"></div>
          <div class="mk-phone-head"><strong>${appName}</strong><span class="mk-mono">LIVE</span></div>
          <div class="mk-phone-body">${contentHtml}</div>
          <div class="mk-phone-nav">
            ${tabs.map(([id, label]) => `<button data-ptab="${id}" class="${activeTab === id ? 'active' : ''}">${label}</button>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-mockup]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const spec = MOCKUPS[btn.dataset.mockup];
    if (!spec) return;
    clearTimers();
    modalTag.textContent = spec.tag;
    modalTitle.textContent = spec.title;
    modalBody.innerHTML = '';
    spec.render(modalBody);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
})();
