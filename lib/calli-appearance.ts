export const calliAccents = [
  { id: "iris", name: "Iris", swatch: "#6450D1" },
  { id: "persimmon", name: "Persimmon", swatch: "#AB4501" },
  { id: "lagoon", name: "Lagoon", swatch: "#016F82" },
  { id: "moss", name: "Moss", swatch: "#107537" },
  { id: "rose", name: "Rose", swatch: "#B73259" },
] as const

export type CalliAccent = (typeof calliAccents)[number]["id"]

export const defaultAccent: CalliAccent = "iris"
export const accentStorageKey = "euryos-calli-accent"

export const accentBootScript = `try{const a=localStorage.getItem(${JSON.stringify(accentStorageKey)});if(${JSON.stringify(calliAccents.map(({ id }) => id))}.includes(a))document.documentElement.dataset.calliAccent=a}catch{}`
