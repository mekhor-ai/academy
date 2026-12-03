// The academy's recurring cast. Episodes pick who's in them, so the same people keep turning up
// across the course. Everyone here is made up.

export const CAST = {
  // Office side
  nadia: { name: "Nadia", role: "HR manager", look: { skin: "#e8b48f", hair: "long", hairColor: "#3b2216", shirt: "#c8504a", top: "blouse", pants: "#2b2a44", build: "slim", eyes: "#5b3a24", lashes: true }, voice: { gender: "female", pitch: 1.15, rate: 1.05 } },
  ben: { name: "Ben", role: "IT support", look: { skin: "#8d5a3b", hair: "buzz", hairColor: "#1b1b1b", shirt: "#2f8f74", top: "polo", pants: "#3a3f55", build: "broad", eyes: "#3a2418", glasses: true, beard: "stubble" }, voice: { gender: "male", pitch: 0.95, rate: 1.05 } },
  grace: { name: "Grace", role: "CEO", look: { skin: "#f2cfb3", hair: "bun", hairColor: "#7a4a26", shirt: "#2f3a5c", top: "blazer", accent: "#c8504a", pants: "#2b2a44", build: "slim", eyes: "#4f7a5a", lashes: true }, voice: { gender: "female", pitch: 0.85, rate: 1 } },
  marco: { name: "Marco", role: "Marketing lead", look: { skin: "#d9a066", hair: "side", hairColor: "#4a2c1a", shirt: "#e8a33a", top: "shirt", pants: "#3b4256", eyes: "#5b3a24", beard: "goatee" }, voice: { gender: "male", pitch: 1.05, rate: 1.08 } },
  lina: { name: "Lina", role: "Finance manager", look: { skin: "#f5d0b5", hair: "long", hairColor: "#b8772a", shirt: "#f1ece4", top: "blouse", skirt: "#5a4a8a", pants: "#3a3046", shoes: "#6b2a3a", build: "slim", eyes: "#3f6f9a", lashes: true }, voice: { gender: "female", pitch: 1.05, rate: 1.05 } },
  // Software team
  sam: { name: "Sam", role: "Junior developer", look: { skin: "#f1c7a5", hair: "curly", hairColor: "#7a4a26", shirt: "#3f7fbf", top: "hoodie", pants: "#4a5a78", shoes: "#e9e4dc", build: "slim", eyes: "#4f7a5a" }, voice: { gender: "male", pitch: 1.15, rate: 1.08 } },
  leo: { name: "Leo", role: "Senior developer", look: { skin: "#8d5a3b", hair: "short", hairColor: "#1b1b1b", shirt: "#3b3f4c", top: "tee", pants: "#2e3550", eyes: "#3a2418", glasses: true, beard: "full" }, voice: { gender: "male", pitch: 0.85, rate: 1.02 } },
  priya: { name: "Priya", role: "Team lead", look: { skin: "#c98d6b", hair: "ponytail", hairColor: "#2b1a14", shirt: "#7a4fb0", top: "cardigan", accent: "#f1ece4", pants: "#2b2a44", build: "slim", eyes: "#3a2418", lashes: true }, voice: { gender: "female", pitch: 1, rate: 1.03 } },
  omar: { name: "Omar", role: "Contractor", look: { skin: "#b07a52", hair: "bald", hairColor: "#2a1a10", shirt: "#6f7a8c", top: "shirt", pants: "#2b2a44", build: "broad", eyes: "#3a2418", beard: "full" }, voice: { gender: "male", pitch: 0.9, rate: 1.06 } },
  zoe: { name: "Zoe", role: "QA engineer", look: { skin: "#f3d5c0", hair: "curly", hairColor: "#c2452f", shirt: "#e8789f", top: "tee", pants: "#2e3550", shoes: "#e9e4dc", build: "slim", eyes: "#3f6f9a", glasses: true, lashes: true }, voice: { gender: "female", pitch: 1.2, rate: 1.08 } },
  ravi: { name: "Ravi", role: "CTO", look: { skin: "#a8724d", hair: "side", hairColor: "#6a6a6a", shirt: "#283247", top: "blazer", accent: "#3f6f9a", pants: "#1f2236", eyes: "#3a2418", beard: "moustache" }, voice: { gender: "male", pitch: 0.8, rate: 1 } },
};

export const cast = (...ids) => Object.fromEntries(ids.map((id) => [id, CAST[id]]));
