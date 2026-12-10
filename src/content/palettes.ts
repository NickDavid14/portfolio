export const palettes = [
  {
    id: "jangada",
    name: "Jangada",
    description: "o mar do Ceará: azul petróleo, coral e verde-água",
    swatch: ["#0b3c49", "#f25c45", "#1f8a7a", "#f4f1ea"],
  },
  {
    id: "mandacaru",
    name: "Mandacaru",
    description: "o sertão: verde cacto, terracota e ocre",
    swatch: ["#1f3326", "#c4502f", "#b9851f", "#efe7d6"],
  },
  {
    id: "jardim",
    name: "Jardim",
    description: "da minha foto: preto, creme, rosa e sálvia",
    swatch: ["#161415", "#d23f73", "#5f8a62", "#f6f0ea"],
  },
  {
    id: "por-do-sol",
    name: "Pôr do sol",
    description: "a original: azul-marinho e laranja",
    swatch: ["#14213d", "#ff6b35", "#23946b", "#f3eee4"],
  },
] as const

export type PaletteId = (typeof palettes)[number]["id"]

export const defaultPalette: PaletteId = "jangada"
