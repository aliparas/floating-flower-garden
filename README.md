# 🦋 Floating flower garden

*"POV: you said you wanted flowers. He turned a whole garden into you."*

A heart-shaped flower garden under a night sky, made in code. The border is white flowers, the inside is every colour, and every flower blinks on and off like a fairy light. Butterflies fly above the flowers, the camera spirals down from the sky with the moon behind it, and when you pick a photo, the flowers lift off the ground and float together into that photo, rippling like a wave.

Made by **[@arpita_techai](https://instagram.com/arpita_techai)**.

## Run it
You need **Node.js** (https://nodejs.org).

```bash
cd floating-flower-garden
npm start
```

Open **http://localhost:5173** in Chrome. Press **📷 Your photo** to turn any photo into flowers, **🌸 Play again** to watch it again, drag to look around and scroll to zoom.

No Node.js? In VS Code, install the **Live Server** extension, right-click `index.html` and choose *Open with Live Server*.

## Make it yours
- Flower colours: edit `FLOWER_COLOURS`; the heart's border colour is `RIM_COLOUR`.
- More flowers: raise `FLOWERS` (inside the heart) or `MEADOW` (around it).
- Faster or slower blinking: change `BLINK_SPEED`.
- More butterflies: raise `BUTTERFLIES`.
- A bigger heart: change `HEART_SIZE`.
- A longer camera spiral: change `SPIRAL_TIME`.
- A sharper photo: raise `PHOTO_PETALS`. Photos with a dark background look best.

---

Want this video made with your own photo, or for someone special? Custom reels on request: DM [@arpita_techai](https://instagram.com/arpita_techai) or use the collab email in my bio.

<!-- upgrade by @aliparas122 -->
## What this version adds

Upgraded with code by **@aliparas122**: a pond with ripples, wind in the grass, butterflies that come to you, a built-in picture and a heartbeat ending.

Everything it needs is in this repo, so there is nothing to install.

`reel.js` is the script of the Instagram reel. The tool that films it is not in this repo.
