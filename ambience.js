// Loop lengths differ so layers drift past one another instead of repeating together.
const ambience = (() => {
    const layers = {
        snow: [['Winter breeze', { snow: .75, green: .16 }], ['Night wind', { wind: .56, city: .08 }]],
        green: [['Birds in the trees', { green: .84, wind: .23 }], ['Evening crickets', { night: .47, wind: .37 }]],
        gates: [['Autumn leaves', { leaves: .55, green: .44 }], ['Leaves in the wind', { leaves: .2, wind: .56, night: .12 }]],
    };
    const overlap = { snow: 2.9, wind: 3.8, night: 2.1, green: 1.6, city: 2.6, leaves: 4.4 };
    const cache = new Map(), voices = new Map();
    let context, master, revision = 0, current = '', enabled = false, loading = false, failed = false;
    function loop(input, name) {
        // Overlap the tail and head with equal-power curves, excluding encoder padding.
        const rate = input.sampleRate, trim = Math.round(.16 * rate), fade = Math.round(overlap[name] * rate);
        const n = input.length - 2 * trim - fade;
        const result = context.createBuffer(input.numberOfChannels, n, rate);
        for (let ch = 0; ch < input.numberOfChannels; ch++) {
            const src = input.getChannelData(ch), dest = result.getChannelData(ch);
            dest.set(src.subarray(trim, trim + n));
            for (let i = 0; i < fade; i++) {
                const a = i / fade * Math.PI * .5;
                dest[i] = src[trim + n + i] * Math.cos(a) + src[trim + i] * Math.sin(a);
            }
        }
        return result;
    }
    function sample(name) {
        if (!cache.has(name)) {
            const get = fetch('ambience/' + name + '.mp3').then(r => {
                if (!r.ok)
                    throw Error('Audio unavailable');
                return r.arrayBuffer();
            }).then(bytes => context.decodeAudioData(bytes)).then(data => loop(data, name));
            cache.set(name, get.catch(e => { cache.delete(name); throw e; }));
        }
        return cache.get(name);
    }
    function fadeOut(seconds) {
        if (!context)
            return;
        for (const [key, { source, gain }] of voices) {
            gain.gain.setTargetAtTime(0, context.currentTime, seconds / 5);
            source.stop(context.currentTime + seconds);
            voices.delete(key);
        }
    }
    async function update() {
        const mode = scene + (dark ? 'night' : 'day');
        if (!enabled || mode === current)
            return;
        const ticket = ++revision;
        current = mode;
        loading = true;
        failed = false;
        paintSound();
        try {
            if (!context) {
                context = new (window.AudioContext || window.webkitAudioContext)();
                master = context.createGain();
                master.gain.value = level / 100;
                master.connect(context.destination);
            }
            const [, mix] = layers[scene][Number(dark)];
            const names = Object.keys(mix);
            const [_, buffers] = await Promise.all([context.resume(), Promise.all(names.map(sample))]);
            if (ticket !== revision)
                return;
            const now = context.currentTime;
            for (const [name, voice] of voices) {
                if (name in mix)
                    continue;
                voice.gain.gain.setTargetAtTime(0, now, .32);
                voice.source.stop(now + 2);
                voices.delete(name);
            }
            for (const [i, name] of names.entries()) {
                if (!voices.has(name)) {
                    const source = context.createBufferSource(), gain = context.createGain();
                    gain.gain.value = 0;
                    source.buffer = buffers[i];
                    source.loop = true;
                    source.connect(gain);
                    gain.connect(master);
                    source.start(now, Math.random() * buffers[i].duration);
                    voices.set(name, { gain, source });
                }
                voices.get(name).gain.gain.setTargetAtTime(mix[name], now, .38);
            }
            loading = false;
            paintSound();
        }
        catch {
            if (ticket !== revision)
                return;
            failed = true;
            stop();
        }
    }
    function stop() {
        ++revision;
        enabled = false;
        current = '';
        loading = false;
        fadeOut(.24);
        paintSound();
    }
    document.addEventListener('visibilitychange', () => {
        if (!context)
            return;
        if (document.hidden)
            context.suspend().catch(() => { });
        else if (enabled)
            context.resume().catch(stop);
    });
    return {
        get enabled() { return enabled; },
        get label() { return failed ? 'Audio unavailable. Try again.' : loading ? 'Loading ambience…' : layers[scene][Number(dark)][0]; },
        update,
        toggle() { if (enabled)
            stop();
        else {
            enabled = true;
            update();
        } }
    };
})();
