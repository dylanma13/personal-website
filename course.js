// Fixed-step physics in a 1000 × 500 playfield. Preview and live play share this model.
const course = (() => {
    const holes = [
        { name: 'Skipping Stone', tee: 66, pin: 877, par: 3, wind: 0, water: [[255, 638]], sand: [[638, 706]], box: [341, 360, 194, 64] },
        { name: 'Headwind', tee: 937, pin: 153, par: 3, wind: 9, water: [[226, 815]], sand: [[24, 67]], box: [383, 294, 162, 61] },
        { name: 'Island Hop', tee: 56, pin: 928, par: 4, wind: -5, water: [[159, 419], [575, 829], [974, 1001]], rough: [[419, 575]], sand: [[829, 873]], box: [403, 279, 136, 61] }
    ];
    const clubs = { Driver: [720, 32], Iron: [680, 46], Wedge: [550, 63], Putter: [355, 0] };
    const step = 1 / 200, ground = 450, R = 7, cup = 8;
    const inside = (x, ranges) => ranges.some(([a, b]) => x >= a && x < b);
    const lie = (x, h) => inside(x, h.water) ? 'water' : inside(x, h.sand) ? 'sand' : inside(x, h.rough || []) ? 'rough' : 'grass';
    function launch(h, x, club, power, dir) {
        const [speed, angle] = clubs[club], a = angle * Math.PI / 180;
        const speedFactor = lie(x, h) === 'sand' && club !== 'Wedge' ? .69 : 1;
        const v = speed * power / 100 * speedFactor;
        return { x, y: ground, vx: v * Math.cos(a) * dir, vy: -v * Math.sin(a), rolling: !angle, banked: false, start: x };
    }
    function advance(p, hole, box) {
        let event = '';
        const prevX = p.x, prevY = p.y;
        if (p.rolling) {
            const surface = lie(p.x, hole);
            const drag = (surface === 'sand' ? 1050 : surface === 'rough' ? 440 : 220) * step;
            p.vx = Math.sign(p.vx) * Math.max(0, Math.abs(p.vx) - drag);
        }
        else {
            p.vy += 800 * step;
            p.vx += hole.wind * 6 * step;
        }
        p.x += p.vx * step;
        p.y += p.vy * step;
        if (p.x < R || p.x > 1000 - R) {
            p.x = Math.min(1000 - R, Math.max(R, p.x));
            p.vx *= -.22;
            event = 'wall';
        }
        if (p.y < R) {
            p.y = R;
            p.vy = Math.abs(p.vy) * .58;
            event = 'wall';
        }
        const [x, y, w, h] = box;
        if (p.x > x - R && p.x < x + w + R && p.y > y - R && p.y < y + h + R) {
            if (prevY <= y - R) {
                // A springy title bar returns a drive to the air. Subsequent hits lose height.
                p.y = y - R;
                p.vy = -Math.max(p.banked ? 95 : 265, p.vy * .88);
                p.vx *= .94;
                if (Math.abs(p.vx) < 70)
                    p.vx = (p.x < x + w / 2 ? -1 : 1) * 70;
                if (p.banked)
                    p.vx = (p.x < x + w / 2 ? -1 : 1) * Math.max(155, Math.abs(p.vx));
                p.banked = true;
                event = 'bank';
            }
            else if (prevY >= y + h + R) {
                p.y = y + h + R;
                p.vy = Math.abs(p.vy) * .72;
                event = 'rim';
            }
            else {
                p.x = prevX <= x - R ? x - R : x + w + R;
                p.vx *= -.76;
                event = 'rim';
            }
        }
        if (p.y >= ground) {
            p.y = ground;
            const surface = lie(p.x, hole);
            if (surface === 'water') {
                p.done = 'water';
                return 'water';
            }
            if (Math.abs(p.x - hole.pin) <= cup && Math.abs(p.vx) < 106 && p.vy < 320) {
                p.x = hole.pin;
                p.done = 'sunk';
                return 'cup';
            }
            if (!p.rolling) {
                const sand = surface === 'sand';
                p.vy *= sand ? -.05 : -.24;
                p.vx *= sand ? .22 : surface === 'rough' ? .47 : .68;
                if (Math.abs(p.vy) < 48) {
                    p.rolling = true;
                    p.vy = 0;
                }
                event = surface;
            }
            if (p.rolling && Math.abs(p.vx) < 1)
                p.done = 'rest';
        }
        return event;
    }
    return { holes, clubs, step, ground, lie, launch, advance };
})();
