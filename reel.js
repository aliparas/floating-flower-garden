// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'You said no more\nplastic flowers', hookTop: 40, bg: '#050714', split: .62, ready: w => !!w.site,
  music: { root: 58, scale: 'lydian', chords: [0, 4, 1, 3], bpm: 80, lead: 'box', seed: 11, pad: .7 }, siteSound: .6,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('garden.js', `// so I planted some with code\nconst garden = new Meadow({ shape: heart });\n\nfor (let i = 0; i < 6420; i++) {\n  garden.plant(flower, {\n    colour: random(sunset),\n    glow: true,\n  });\n}`, 4.4);
    await r.wait(3); r.hideHook(); await r.wait(3.6);
    r.code('touch.js', `// touch it, and light runs\n// from flower to flower\ngarden.onTouch = (x, z) => {\n  ripple.start(x, z);\n  butterfly.bring(message);\n};`, 2.4);
    const H = r.H; for (const [x, y] of (r.short ? [[210, .60], [140, .48]] : [[210, .60], [140, .48], [290, .52], [220, .42]])) { await r.tap(x, H * y); await r.wait(r.short ? 2.9 : 3.3); }
    r.code('wind.js', `// a hand through tall grass\nwind.follow(finger);\ngrass.bend(wind);`, 1.4);
    await r.hover([[60, H * .55], [200, H * .45], [340, H * .6], [230, H * .68], [90, H * .5]], r.short ? 1.8 : 3);
    r.code('fly.js', `// now let them go\nfor (const flower of garden) {\n  flower.liftOff();\n  flower.become(pixel);\n}`, 2); await r.wait(1.2);
    r.mark('finale'); s.fly(); r.full(1.5); await r.wait(r.short ? 7 : 9);
    await r.note('Noor,', 'These ones will not dry up.<br>I checked every single one.', 'Yours, Sam', r.short ? 2.8 : 3.6); await r.fade(.5);
  }
};
