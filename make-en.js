// Fabrique une page par langue : build/en/index.html, build/es/index.html, etc.
// Chaque fichier index.<langue>.html de la racine porte l'en-tête de sa langue ;
// on y ajoute exactement les mêmes scripts et styles que build/index.html.
const fs = require("fs");
const built = fs.readFileSync("build/index.html", "utf8");
const tags = built.match(/<script[^>]*\ssrc="\/static\/[^"]+"[^>]*><\/script>|<link[^>]*\shref="\/static\/[^"]+"[^>]*>/g);
if (!tags || !tags.length) { console.error("make-en: scripts introuvables dans build/index.html"); process.exit(1); }
const files = fs.readdirSync(".").filter(f => /^index\.[a-z]{2}\.html$/.test(f));
if (!files.length) { console.error("make-en: aucun fichier index.<langue>.html"); process.exit(1); }
for (const f of files) {
  const code = f.split(".")[1];
  const page = fs.readFileSync(f, "utf8");
  if (!page.includes("</head>")) { console.error("make-en: " + f + " invalide"); process.exit(1); }
  fs.mkdirSync("build/" + code, { recursive: true });
  fs.writeFileSync("build/" + code + "/index.html", page.replace("</head>", tags.join("") + "</head>"));
}
console.log("make-en: " + files.length + " pages de langue écrites");
