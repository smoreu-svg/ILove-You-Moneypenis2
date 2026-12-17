// Fabrique build/en/index.html : la page anglaise, avec son propre en-tête,
// qui charge exactement les mêmes scripts et styles que build/index.html.
const fs = require("fs");
const built = fs.readFileSync("build/index.html", "utf8");
const tags = built.match(/<script[^>]*\ssrc="\/static\/[^"]+"[^>]*><\/script>|<link[^>]*\shref="\/static\/[^"]+"[^>]*>/g);
if (!tags || !tags.length) { console.error("make-en: scripts introuvables dans build/index.html"); process.exit(1); }
const en = fs.readFileSync("index.en.html", "utf8");
if (!en.includes("</head>")) { console.error("make-en: index.en.html invalide"); process.exit(1); }
fs.mkdirSync("build/en", { recursive: true });
fs.writeFileSync("build/en/index.html", en.replace("</head>", tags.join("") + "</head>"));
console.log("make-en: build/en/index.html écrit (" + tags.length + " fichiers liés)");
