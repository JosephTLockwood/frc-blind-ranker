const ADJECTIVES = [
  "Turbo", "Quantum", "Chrome", "Plasma", "Nano",
  "Atomic", "Hyper", "Stealth", "Thunder", "Galactic",
  "Nitro", "Cyber", "Volt", "Phantom", "Fusion",
  "Laser", "Titan", "Pixel", "Binary", "Neon",
  "Mega", "Ultra", "Flux", "Sonic", "Radiant",
];

const MASCOTS = [
  { noun: "Bots", emoji: "\u{1F916}" },
  { noun: "Gears", emoji: "\u2699\uFE0F" },
  { noun: "Circuits", emoji: "\u{1F4A1}" },
  { noun: "Pistons", emoji: "\u{1F527}" },
  { noun: "Sparks", emoji: "\u26A1" },
  { noun: "Droids", emoji: "\u{1F916}" },
  { noun: "Cogs", emoji: "\u2699\uFE0F" },
  { noun: "Bolts", emoji: "\u{1F529}" },
  { noun: "Mechs", emoji: "\u{1F9BE}" },
  { noun: "Servos", emoji: "\u{1F504}" },
  { noun: "Widgets", emoji: "\u{1F4E6}" },
  { noun: "Rockets", emoji: "\u{1F680}" },
  { noun: "Coils", emoji: "\u{1F300}" },
  { noun: "Dynamos", emoji: "\u{1F50B}" },
  { noun: "Rotors", emoji: "\u{1FA81}" },
  { noun: "Probes", emoji: "\u{1F6F0}\uFE0F" },
  { noun: "Cores", emoji: "\u{1F4A0}" },
  { noun: "Nodes", emoji: "\u{1F310}" },
  { noun: "Lasers", emoji: "\u{1F4A5}" },
  { noun: "Modules", emoji: "\u{1F9F1}" },
  { noun: "Pulses", emoji: "\u{1F4AB}" },
  { noun: "Rigs", emoji: "\u{1F6E0}\uFE0F" },
  { noun: "Drones", emoji: "\u{1F681}" },
  { noun: "Turbines", emoji: "\u{1F32A}\uFE0F" },
  { noun: "Chassis", emoji: "\u{1F3CE}\uFE0F" },
  { noun: "Alloys", emoji: "\u{1F530}" },
  { noun: "Valves", emoji: "\u{1F6B0}" },
  { noun: "Pylons", emoji: "\u{1F4E1}" },
  { noun: "Tanks", emoji: "\u{1F6E1}\uFE0F" },
  { noun: "Thrusters", emoji: "\u{1F525}" },
  { noun: "Relays", emoji: "\u{1F4E2}" },
  { noun: "Chips", emoji: "\u{1F4BB}" },
  { noun: "Switches", emoji: "\u{1F6A6}" },
  { noun: "Brackets", emoji: "\u{1F517}" },
  { noun: "Frames", emoji: "\u{1F5BC}\uFE0F" },
  { noun: "Axles", emoji: "\u{1F6DE}" },
  { noun: "Sensors", emoji: "\u{1F441}\uFE0F" },
  { noun: "Grippers", emoji: "\u{1F9B6}" },
  { noun: "Actuators", emoji: "\u{1F3AF}" },
  { noun: "Capacitors", emoji: "\u{1F4A2}" },
  { noun: "Sprockets", emoji: "\u{1F6E0}\uFE0F" },
];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateFunnyNames(count = 40) {
  const shuffledMascots = shuffle(MASCOTS).slice(0, count);
  const shuffledAdjs = shuffle(ADJECTIVES);

  const picked = shuffledMascots.map((mascot, i) => ({
    name: `${shuffledAdjs[i % shuffledAdjs.length]} ${mascot.noun}`,
    emoji: mascot.emoji,
  }));

  return { list: picked, map: {} };
}

export function assignFunnyNames(teams) {
  const { list } = generateFunnyNames(teams.length);
  const map = {};
  teams.forEach((team, i) => {
    map[team.id] = list[i];
  });
  return map;
}
