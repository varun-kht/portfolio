// src/data/sections.js
// ─────────────────────────────────────────────────────────
// Edit this file to change your section content.
// t = position along the tunnel (0 = entry, 1 = finale)
// color = the node glow color (hex string)
// ─────────────────────────────────────────────────────────

export const SECTIONS = [
  {
    id: 'about',
    tag: 'signal://01',
    label: 'About Me',
    sub: 'Designer & Creative Developer · Bengaluru',
    body: `I build experiences that live between code and art.
Focused on the intersection of motion, light, and interaction.
Every project starts with a question: what should this feel like?`,
    t: 0.14,
    color: '#7b8fff',
  },
  {
    id: 'projects',
    tag: 'signal://02',
    label: 'Projects',
    sub: 'Selected work · 2022–2025',
    body: `Six products shipped. Three that changed how people
perceive data. One that won an award I didn't expect.
Each one taught me something the next one needed.`,
    t: 0.30,
    color: '#5dcaa5',
  },
  {
    id: 'experiments',
    tag: 'signal://03',
    label: 'Experiments',
    sub: 'Weekly explorations in light, code & form',
    body: `WebGL shaders, generative typography, audio-reactive
visuals. Not everything ships. That's the point.
The laboratory where the real learning happens.`,
    t: 0.48,
    color: '#c07bff',
  },
  {
    id: 'writing',
    tag: 'signal://04',
    label: 'Writing',
    sub: 'Notes on craft, process & building alive things',
    body: `On why motion has to earn its place. On the difference
between impressive and meaningful. On building things
that feel inhabited rather than designed.`,
    t: 0.64,
    color: '#ffb870',
  },
  {
    id: 'opensource',
    tag: 'signal://05',
    label: 'Open Source',
    sub: '12 repos · tools built and given back',
    body: `Tools I needed, built them, gave them back.
Some still surprise me with what people do with them.
The best ones do one thing and do it well.`,
    t: 0.80,
    color: '#5dcaa5',
  },
]
