# Self-Driving Car Simulation — Neural Network in Vanilla JavaScript

A self-driving car simulation that uses a from-scratch neural network (no external libraries) to navigate a multi-lane road and avoid traffic. Built entirely with HTML5 Canvas and vanilla JavaScript.

> **⚠️ Attribution:** This project is **not my original work**. It was created by **[Radu Mariescu-Istodor](https://github.com/gniziemazity)** as part of his [Self-driving car — No libraries](https://www.youtube.com/playlist?list=PLB0Tybl0UNfYoJE7ZwsBQoDIG4YN9ptyY) YouTube course. I am hosting this fork for personal learning, experimentation, and extension. All original credit belongs to the author.

## Original Source

- **Author:** [Radu Mariescu-Istodor](https://radufromfinland.com/)
- **YouTube Course:** [Self-driving car with JavaScript](https://www.youtube.com/playlist?list=PLB0Tybl0UNfYoJE7ZwsBQoDIG4YN9ptyY)
- **Original Repository:** [https://github.com/gniziemazity/Self-driving-car](https://github.com/gniziemazity/Self-driving-car)
- **License:** MIT License (see [LICENSE](./LICENSE))

## How It Works

1. **AI-controlled cars** are spawned on a 3-lane road with dummy traffic
2. Each car has a **5-ray sensor** (raycasting) that detects distance to road borders and other vehicles
3. Sensor readings are fed into a **neural network** `[5 → 10 → 4]` which outputs control signals (forward, left, right, reverse)
4. The **best car** (furthest along without crashing) is tracked and highlighted
5. When all cars crash, the best brain is **auto-saved** and a new generation spawns with fresh random traffic
6. You can also manually **save** (💾) or **discard** (🗑️) brains at any time

### Learning Approach

Neuroevolution / genetic algorithm — no backpropagation or gradient descent. Selection + mutation across auto-restarting generations.

## Project Structure

| File | Description |
|------|-------------|
| `index.html` | Entry point — dual canvas layout (car view + network visualizer) |
| `main.js` | Simulation orchestrator — car spawning, traffic generation, animation loop, auto-restart, save/load |
| `car.js` | Car physics — acceleration, friction, steering, collision detection |
| `network.js` | From-scratch neural network with feed-forward and mutation |
| `sensor.js` | Raycasting sensor system (5 rays, 90° spread) |
| `controls.js` | Input handling — keyboard, dummy (traffic), or AI-driven |
| `road.js` | 3-lane road with dashed dividers and solid borders |
| `visualizer.js` | Real-time neural network visualization |
| `utils.js` | Math utilities — lerp, intersection, polygon collision, color helpers |
| `style.css` | Layout styling |

## Usage

1. Open `index.html` in a browser
2. Watch the AI cars attempt to navigate traffic
3. When all cars crash, the best brain is auto-saved and a new generation spawns automatically
4. Press 💾 to manually save a good brain mid-generation
5. Press 🗑️ to discard saved brains and start over

## My Modifications

**1. Randomized wave-based traffic generation** (`main.js`)
- Replaced the original hardcoded 7-car traffic layout with a procedural `generateTraffic()` function
- Traffic is now arranged in **6–9 waves** separated by clear gaps, instead of one front-loaded cluster followed by empty road
- Each wave contains **3–6 rows** of cars, with **1–2 cars per row** placed in randomly shuffled lanes (never blocking all 3 lanes)
- Every refresh/restart produces a completely different traffic pattern, preventing the AI from memorizing a fixed arrangement

**2. Expanded neural network** (`car.js`)
- Increased hidden layer from **6 → 10 neurons**, giving the brain more capacity to learn complex lane-change maneuvers
- Network architecture: `[5, 10, 4]` (5 sensor inputs → 10 hidden → 4 control outputs)

**3. Automated training loop** (`main.js`)
- When all cars crash, the simulation **auto-saves** the best brain and **auto-restarts** with new cars and fresh random traffic
- No manual save/refresh needed — training runs continuously generation after generation
- Brain compatibility check auto-discards saved brains if the network architecture changes

**4. Training parameters tuned** (`main.js`)
- Population increased from **1 → 400** cars per generation for faster evolution
- Mutation rate increased from **10% → 20%** to escape local optima (e.g. cars that just follow behind traffic)

---

**License:** [MIT](./LICENSE) — Copyright (c) 2022 Radu Mariescu-Istodor
