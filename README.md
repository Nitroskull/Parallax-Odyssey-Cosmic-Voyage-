# 🌌 Cosmic Odyssey | Interactive Parallax Webpage

Welcome to the **Cosmic Odyssey** project—a highly engaging, visually rich, and interactive single-page website that takes you on a scrolling voyage through the layers of the universe. 

Featuring smooth CSS parallax scrolling, dynamic inline vector graphics (SVGs), 3D mouse card tilt, and an interactive **Web Audio API synthesizer** playing telemetry sound effects.

---

## 🚀 How to Launch the Webpage

You can run this project locally in two ways:

### Method 1: Using the Active Local Server (Recommended)
An HTTP server is already running in your terminal environment. Simply open:
👉 **[http://localhost:8080](http://localhost:8080)**

### Method 2: Open the File Directly
Double-click `index.html` or open it directly in any modern browser:
👉 **[index.html](./index.html)**

---

## 📂 Project Structure

```bash
parallax-odyssey/
├── index.html   # Main HTML5 structure & SVG vector assets
├── style.css    # Layout, animations, glassmorphism, & responsive styling
├── app.js       # requestAnimationFrame scroll handler, 3D tilt, & audio synthesizer
└── README.md    # Project documentation (this file)
```

---

## 🪐 Interactive Sections & Elements

1. **Launch Pad (Hero)**: Ground level launch gantry with a retro-futuristic rocket. As you scroll, the **rocket lifts off** and shoots upwards into the sky while the gantry and glowing moon sink into depth.
2. **The Asteroid Belt**: Dense field of rocky asteroids floating at various depths and speeds (using depth-of-field blur). Click the **"Activate Energy Shield"** button to charge ship shields, displaying a neon grid around the screen accompanied by a power-up sound scan.
3. **Zephyr-9 (Gas Giant)**: A massive Jupiter-like gas giant with orbital rings rotating in the background behind a high-tech science outpost. Features interactive resource monitors.
4. **Event Horizon (Black Hole)**: A warped grid backdrop with a central swirling singularity. Drag the **Time Dilation Slider** to dynamically adjust the rotation speed of the accretion disk and alter the pitch of the ambient ship engine hum.
5. **Stellar Nursery (Outro)**: A beautiful field of pink, magenta, and cyan nebula gas clouds. Click **"Restart Voyage"** to play a telemetry chirp and fly smoothly back to the launchpad.

---

## ⚙️ Technical Highlights

* **60fps Parallax Scrolling**: Driven by window `requestAnimationFrame` scrolls updating local element offsets, avoiding layout thrashing.
* **Ambient Sound Synth**: Uses the native **Web Audio API** to generate real-time spaceship hums (55Hz / 110Hz sawtooth waves through a low-pass filter) and procedural beep/chirp sound effects on link hover and button clicks. **No external audio files required!**
* **Frosted Glassmorphism**: Cards are styled with backdrop blur (`backdrop-filter`) and neon drop shadows. Hovering over cards tracks your cursor to create a 3D tilting card perspective.
* **Pure Vector Graphics**: Built entirely with inline SVGs, linear/radial gradients, and SVG blurs—ensuring zero loading latency and crisp display on high-DPI screens.
* **Fully Responsive**: Optimized for tablet and mobile devices by scaling down parallax factors, hiding dense background elements, and maintaining visual legibility.
