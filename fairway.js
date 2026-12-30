const fairway = (() => {
    const { holes, clubs, step, ground, launch, advance, lie } = course;
    const top = 150, height = 500 - top;
    let club, contact, lastSplash, banks, misses;
    const bestKey = 'fairwayBankBest';
    let root, field, canvas, ctx, bar, hole, idx, score, shots, ball, box, block, borrowed, anim, last, carry, dir, mode, el, drag, flight, clock;
    let active = false;
    const inSand = x => lie(x, hole) === 'sand';
    const pct = (v, n = 1000) => 100 * v / n + '%';
    const signed = n => n === 0 ? 'E' : n > 0 ? '+' + n : String(n);
    function mount(w) {
        root = w;
        el = s => root.querySelector(s);
        el('.content').innerHTML = `<div class="game-ui">
   <div class="scoreboard"><strong class="holeNo"></strong><span class="par"></span><span class="strokes"></span><span class="wind"></span></div>
   <div class="field">
    <div class="grass"></div><div class="terrain"></div><div class="pin"><span></span></div>
    <div class="bumper" tabindex="0" role="group" aria-label="Bank window. Drag or use arrow keys to move. Hold Shift for fine adjustments." title="Drag or use arrow keys to move"></div>
    <canvas aria-hidden="true"></canvas>
    <div class="result" hidden></div>
   </div>
   <div class="caddy">
    <div class="readout"><strong class="yardage"></strong><span role="status"></span></div>
    <div class="swingbar">
     <div class="clubs" role="group" aria-label="Club">${Object.keys(clubs).map(c => '<button class="btn" data-club="' + c + '">' + c + '</button>').join('')}</div>
     <label>Power <span class="power-value"></span><input type="range" min="1" max="100" step="1" value="75" aria-label="Shot power"></label>
     <button class="turn btn" title="Reverse direction" aria-label="Reverse direction">→</button>
     <button class="hit go">Swing</button>
    </div>
   </div></div>`;
        field = el('.field');
        canvas = el('canvas');
        ctx = canvas.getContext('2d');
        bar = el('.swingbar');
        block = el('.bumper');
        el('input').oninput = preview;
        bar.querySelectorAll('[data-club]').forEach(b => b.onclick = () => { club = b.dataset.club; preview(); });
        el('.turn').onclick = () => { dir *= -1; preview(); };
        el('.hit').onclick = swing;
        block.onpointerdown = e => {
            if (mode !== 'ready' || e.button !== 0)
                return;
            block.setPointerCapture(e.pointerId);
            drag = [e.clientX, e.clientY, box[0], box[1]];
        };
        block.onpointermove = e => {
            if (!drag || !block.hasPointerCapture(e.pointerId))
                return;
            move(drag[2] + (e.clientX - drag[0]) * 1000 / field.clientWidth, drag[3] + (e.clientY - drag[1]) * height / field.clientHeight);
        };
        block.onkeydown = e => {
            const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
            if (!delta || mode !== 'ready')
                return;
            e.preventDefault();
            const unit = e.shiftKey ? 2 : 10;
            move(box[0] + delta[0] * unit, box[1] + delta[1] * unit);
        };
        block.onlostpointercapture = () => drag = null;
        root.observer = new ResizeObserver(() => { if (active) {
            place();
            paint();
        } });
        root.observer.observe(field);
        score = [];
        start(0);
    }
    function move(x, y) {
        box[0] = clamp(x, 38, 962 - box[2]);
        box[1] = clamp(y, top + 15, 434 - box[3]);
        place();
        preview();
    }
    function start(n) {
        if (!n) {
            banks = 0;
            misses = 0;
        }
        lastSplash = null;
        idx = n;
        hole = holes[n];
        shots = 0;
        mode = 'ready';
        box = [...hole.box];
        ball = { x: hole.tee, y: ground };
        flight = [];
        clock = 0;
        el('.result').hidden = true;
        el('.holeNo').textContent = (n + 1) + '/3 · ' + hole.name;
        el('.par').textContent = 'Par ' + hole.par;
        el('.wind').textContent = hole.wind ? (hole.wind < 0 ? '← ' : '→ ') + Math.abs(hole.wind) + ' mph' : 'Calm';
        el('.terrain').innerHTML = ['water', 'sand', 'rough'].map(type => (hole[type] || []).map(([a, b]) => '<i class="' + type + '" style="left:' + pct(a) + ';width:' + pct(b - a) + '"></i>').join('')).join('');
        el('.pin').style.left = pct(hole.pin);
        place();
        ready(['Drag the window. Bank off the gold bar.', 'Lower the window to beat the wind.', 'Land on the island or bank across.'][n]);
    }
    function place() {
        const [x, y, w, h] = box;
        Object.assign(block.style, { left: pct(x), top: pct(y - top, height), width: pct(w), height: pct(h, height) });
        if (borrowed && active) {
            const f = field.getBoundingClientRect(), d = desktop.getBoundingClientRect();
            const props = { x: f.left - d.left + f.width * x / 1000, y: f.top - d.top + f.height * (y - top) / height, w: f.width * w / 1000, h: f.height * h / height };
            for (const [key, v] of Object.entries(props))
                borrowed.style.setProperty('--game-' + key, v + 'px');
        }
    }
    function ready(note, retry = false) {
        mode = 'ready';
        block.tabIndex = 0;
        block.classList.remove('bounced');
        const dist = Math.abs(ball.x - hole.pin), sand = inSand(ball.x);
        if (!retry) {
            dir = ball.x > hole.pin ? -1 : 1;
            club = sand ? 'Wedge' : dist < 230 ? 'Putter' : dist < 370 ? 'Wedge' : 'Iron';
            el('input').value = club === 'Putter' ? 38 : club === 'Wedge' ? 48 : shots ? 78 : idx ? 90 : 86;
        }
        el('[role=status]').textContent = note;
        el('.yardage').textContent = (sand ? 'Sand · ' : '') + Math.max(1, Math.round(dist * .28)) + ' yd';
        el('.strokes').textContent = 'Shots ' + shots;
        bar.querySelectorAll('button,input').forEach(b => b.disabled = false);
        preview();
    }
    function shot() { return launch(hole, ball.x, club, Number(el('input').value), dir); }
    function preview() {
        if (mode !== 'ready')
            return;
        el('.power-value').textContent = el('input').value + '%';
        el('.turn').textContent = dir > 0 ? '→' : '←';
        bar.querySelectorAll('[data-club]').forEach(b => b.setAttribute('aria-pressed', b.dataset.club === club));
        const p = shot();
        flight = [];
        contact = null;
        let stop = p.rolling ? 36 : 520;
        for (let i = 0; i < stop && !p.done; i++) {
            const event = advance(p, hole, box);
            if (event === 'bank' || event === 'rim') {
                contact = { x: p.x, y: p.y, bank: event === 'bank' };
                if (!contact.bank)
                    break;
                stop = Math.min(stop, i + 64);
            }
            if (i % 5 === 0)
                flight.push([p.x, p.y, p.banked]);
            if (['grass', 'water', 'sand', 'wall', 'cup'].includes(event))
                break;
        }
        block.classList.toggle('lined-up', !!contact?.bank);
        paint();
    }
    function paint() {
        if (!active)
            return;
        const w = field.clientWidth, h = field.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
        if (w < 1 || h < 1)
            return;
        const W = Math.round(w * dpr), H = Math.round(h * dpr);
        if (canvas.width !== W || canvas.height !== H) {
            canvas.width = W;
            canvas.height = H;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const radius = clamp(w / 145, 5, 9);
        function dot(x, y, r, col, line) {
            ctx.beginPath();
            ctx.arc(x * w / 1000, (y - top) * h / height, r, 0, Math.PI * 2);
            ctx.fillStyle = col;
            ctx.fill();
            if (line) {
                ctx.lineWidth = line;
                ctx.strokeStyle = '#141929';
                ctx.stroke();
            }
        }
        if (mode === 'finished')
            return;
        if (mode === 'ready') {
            let px = -100, py = -100;
            flight.forEach(([x, y, gold]) => {
                if (Math.hypot((px - x) * w / 1000, (py - y) * h / height) < 10)
                    return;
                dot(x, y, w < 630 ? 2.5 : 3.3, gold ? '#ffcf38' : '#fffdec', 1.4);
                px = x;
                py = y;
            });
            if (contact) {
                const { x, y, bank } = contact;
                dot(x, y, 7, bank ? '#ffce25' : '#ff7255', 2);
                dot(x, y, 2.5, '#191a28');
            }
            if (lastSplash != null) {
                const x = lastSplash * w / 1000, y = (ground - top) * h / height + 10;
                ctx.strokeStyle = '#fcffff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.ellipse(x, y, 12, 4, 0, 0, 2 * Math.PI);
                ctx.stroke();
                ctx.beginPath();
                ctx.ellipse(x, y, 6, 2, 0, 0, 2 * Math.PI);
                ctx.stroke();
            }
        }
        else
            flight.forEach(([x, y], i) => dot(x, y, radius * (i + 1) / 17, '#fff8'));
        dot(ball.x, ball.y, radius, '#fff', 2);
    }
    function swing() {
        if (mode !== 'ready')
            return;
        drag = null;
        lastSplash = null;
        block.tabIndex = -1;
        shots++;
        mode = 'moving';
        ball = shot();
        flight = [];
        clock = 0;
        el('.strokes').textContent = 'Shots ' + shots;
        el('[role=status]').textContent = 'Ball in play';
        bar.querySelectorAll('button,input').forEach(b => b.disabled = true);
        animate();
    }
    function animate() {
        last = performance.now();
        carry = 0;
        function frame(t) {
            if (!active || mode !== 'moving')
                return;
            carry += Math.min(.07, (t - last) / 1000);
            last = t;
            while (carry >= step && !ball.done) {
                const event = advance(ball, hole, box);
                carry -= step;
                clock++;
                if (event === 'bank') {
                    if (!block.classList.contains('bounced'))
                        banks++;
                    block.classList.add('bounced');
                    el('[role=status]').textContent = 'Bank shot!';
                }
                if (event === 'rim')
                    el('[role=status]').textContent = 'Clipped the frame!';
                if (clock % 4 === 0) {
                    flight.push([ball.x, ball.y]);
                    if (flight.length > 12)
                        flight.shift();
                }
                if (clock > 1800 && !ball.done) {
                    ball.x = ball.start;
                    ball.done = 'rest';
                    ball.y = ground;
                }
            }
            if (ball.done === 'sunk')
                complete();
            else if (ball.done === 'water') {
                misses++;
                lastSplash = ball.x;
                let hint = 'Water! Bank off the top edge.';
                if ((ball.x - hole.pin) * dir > 0)
                    hint = 'Too long! Ease off the power.';
                else if (ball.banked)
                    hint = 'Short! Add power or lower the bar.';
                else if (idx === 2) {
                    if (ball.start >= 419)
                        hint = 'Short of the green. Add power.';
                    else
                        hint = ball.x < 419 ? 'Short of the island. Add power.' : 'Long for the island. Try less power.';
                }
                ball = { x: ball.start, y: ground };
                ready(hint, true);
            }
            else if (ball.done) {
                const note = inSand(ball.x) ? 'Bunker! Try the wedge.' : lie(ball.x, hole) === 'rough' ? 'On the island. Watch the far edge.' : club === 'Putter' ? 'Read the distance and adjust power.' : ball.banked ? 'Nice bank! Watch the roll.' : 'Aiming at the flag.';
                ready(note);
            }
            else
                anim = requestAnimationFrame(frame);
            paint();
        }
        anim = requestAnimationFrame(frame);
    }
    function complete() {
        mode = 'finished';
        score.push(shots);
        let diff = shots - hole.par, total = score.reduce((a, b) => a + b, 0), finish = idx === 2;
        const title = shots === 1 ? 'Hole in one!' : diff === -2 ? 'Eagle!' : diff === -1 ? 'Birdie!' : diff === 0 ? 'Par!' : diff === 1 ? 'Bogey' : 'In the cup!';
        const best = Math.min(total, read(bestKey, Infinity));
        if (finish)
            save(bestKey, best);
        el('.yardage').textContent = 'In the cup';
        el('[role=status]').textContent = title;
        let box = el('.result');
        box.hidden = false;
        box.innerHTML = `<h2>${finish ? 'Round complete' : title}</h2><p>${finish ? total + ' strokes · ' + signed(total - 10) + ' · Best ' + best : 'Hole ' + (idx + 1) + ' · ' + shots + (shots === 1 ? ' stroke' : ' strokes') + ' · ' + signed(diff)}</p>
   <div>${score.map((s, i) => '<span>H' + (i + 1) + ' &nbsp; ' + s + '</span>').join('')}</div>
   ${finish ? '<p>' + banks + (banks === 1 ? ' bank · ' : ' banks · ') + misses + ' in the water</p>' : ''}
   <button class="go">${finish ? 'Play again' : 'Next hole →'}</button>`;
        box.querySelector('button').onclick = () => { if (finish)
            score = []; start(finish ? 0 : idx + 1); el('.hit').focus({ preventScroll: true }); };
        box.querySelector('button').focus({ preventScroll: true });
    }
    function pause() {
        active = false;
        cancelAnimationFrame(anim);
        document.body.classList.remove('on-course');
        if (borrowed) {
            borrowed.classList.remove('bank-window');
            borrowed.querySelector('.bank-art')?.remove();
            borrowed = null;
        }
        $('#icons').inert = false;
        $('#work').inert = false;
        wins.forEach(w => w.inert = false);
    }
    function resume() {
        if (active)
            return;
        active = true;
        goTop();
        document.body.classList.add('on-course');
        $('#icons').inert = true;
        $('#work').inert = true;
        const others = [...wins.values()].filter(w => w !== root && !w.hidden).sort((a, b) => b.style.zIndex - a.style.zIndex);
        others.forEach(w => w.inert = true);
        borrowed = others[0];
        if (borrowed) {
            borrowed.classList.add('bank-window');
            const mini = document.createElement('div');
            mini.className = 'bank-art';
            mini.innerHTML = borrowed.dataset.id === 'projects' ? projects.map((p, i) => pixel(i)).join('') : apps[borrowed.dataset.id].pic;
            borrowed.append(mini);
        }
        block.innerHTML = borrowed ? '' : '<b>Fairway</b><span>↔</span>';
        block.classList.toggle('empty', !borrowed);
        place();
        paint();
        if (mode === 'moving')
            animate();
    }
    function destroy() { pause(); root.observer.disconnect(); root = null; }
    return { get active() { return active; }, mount, resume, pause, destroy };
})();
