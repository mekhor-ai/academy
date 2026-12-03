// Scene: a PreToolUse hook as a checkpoint between Claude and your project.

const LEFT = 0;
const GATE = 44; // stops just in front of the gate
const RIGHT = 360;

const STATES = [
  { caption: "Claude decides to run a shell command.", cmd: "npm test", at: LEFT, gate: false, mood: "think" },
  { caption: "Without a hook, every command goes straight to your project.", cmd: "npm test", at: RIGHT, gate: false, mood: "happy" },
  { caption: "A PreToolUse hook puts a checkpoint in front of every command.", cmd: "npm test", at: LEFT, gate: true, mood: "happy" },
  { caption: "The hook's script checks it. npm test is fine: exit code 0, so it runs.", cmd: "npm test", at: RIGHT, gate: true, light: "ok", mood: "happy" },
  { caption: "Now rm -rf data/ arrives. The script says no: exit code 2. Blocked.", cmd: "rm -rf data/", at: GATE, gate: true, light: "stop", danger: true, mood: "oops" },
  { caption: "The hook's reason goes back to Claude, which picks a safer way.", cmd: "rm -rf build/", at: RIGHT, gate: true, light: "ok", reply: true, mood: "happy" },
];

export default {
  title: "A hook guards every command",
  steps: STATES.map((s) => ({ caption: s.caption, mood: s.mood })),
  markup: `<svg viewBox="0 0 640 300" class="scene-svg" role="img" aria-label="A hook checking commands before they reach the project">
    <rect x="18" y="98" width="96" height="96" rx="20" class="sc-actor" />
    <text x="66" y="156" class="sc-actor-term" text-anchor="middle">&gt;_</text>
    <text x="66" y="216" class="sc-label" text-anchor="middle">Claude Code</text>
    <rect x="500" y="92" width="118" height="108" rx="14" class="sc-card" />
    <text x="559" y="128" class="sc-label" text-anchor="middle">your</text>
    <text x="559" y="148" class="sc-label" text-anchor="middle">project</text>
    <text x="559" y="178" class="sc-icon" text-anchor="middle">📁</text>
    <g class="sc-gate">
      <rect x="318" y="62" width="44" height="168" rx="10" class="sc-gate-post" />
      <circle cx="340" cy="86" r="10" class="sc-light" />
      <text x="340" y="258" class="sc-label" text-anchor="middle">PreToolUse hook</text>
    </g>
    <g class="sc-packet">
      <rect x="120" y="128" width="150" height="40" rx="10" class="sc-packet-box" />
      <text x="195" y="153" class="sc-packet-text" text-anchor="middle"></text>
    </g>
    <g class="sc-reply sc-hidden">
      <rect x="120" y="36" width="250" height="40" rx="10" class="sc-reply-box" />
      <text x="245" y="61" class="sc-reply-text" text-anchor="middle">"data/ is protected. Use build/ only."</text>
    </g>
  </svg>`,
  apply(svg, step) {
    const s = STATES[step];
    svg.querySelector(".sc-gate").classList.toggle("sc-hidden", !s.gate);
    const light = svg.querySelector(".sc-light");
    light.classList.toggle("ok", s.light === "ok");
    light.classList.toggle("stop", s.light === "stop");
    const packet = svg.querySelector(".sc-packet");
    packet.querySelector(".sc-packet-text").textContent = s.cmd;
    packet.classList.toggle("danger", !!s.danger);
    packet.classList.toggle("shake", !!s.danger);
    packet.style.transform = `translate(${s.at}px, 0px)`;
    svg.querySelector(".sc-reply").classList.toggle("sc-hidden", !s.reply);
  },
};
