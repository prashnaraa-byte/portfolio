// THEME: edit the six values under "colors" to restyle the whole site.
//   paper = page background, card = project cards, chip = badges/tags,
//   mist = lines, ink = main text, cobalt = accent (links, highlights; keep it dark enough to read).
//
// Lavender & Peach (active)
//   paper "#F7F3FF"  card "#FFF4EC"  chip "#DDF3EA"  mist "#E4DAF7"  ink "#2D2A4A"  cobalt "#6B4FBB"
// Mint & Sky
//   paper "#F1FAF7"  card "#E8F6FB"  chip "#D9F2E6"  mist "#D4EBE5"  ink "#1F3A3D"  cobalt "#23707E"
// Rose & Peach
//   paper "#FFF6F4"  card "#FFF0E5"  chip "#FBE0EA"  mist "#F6DDDD"  ink "#4A2B3A"  cobalt "#B5476B"
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { paper: "#F7F3FF", card: "#FFF4EC", chip: "#DDF3EA", mist: "#E4DAF7", ink: "#2D2A4A", cobalt: "#6B4FBB" },
      fontFamily: { display: ["Bricolage Grotesque", "sans-serif"], body: ["IBM Plex Sans", "sans-serif"] },
      keyframes: { meteor: { "0%": { transform: "rotate(215deg) translateX(0)", opacity: 1 }, "70%": { opacity: 1 }, "100%": { transform: "rotate(215deg) translateX(-500px)", opacity: 0 } } },
      animation: { meteor: "meteor 5s linear infinite" }
    }
  },
  plugins: [],
};