import fs from 'fs';
import * as Terser from 'terser';

// Definieer de map waar je JS-bestanden zich bevinden
const jsDirectory = './src/components-js';  // Geef hier je map met JS-bestanden op
const jsOutputPath = './public/components-js/index.min.js';  // Pad naar het uiteindelijke bestand

// Lees de bestanden in de directory
fs.readdir(jsDirectory, (err, files) => {
  if (err) {
    console.error('Fout bij het lezen van de directory:', err);
    return;
  }

  // Filter alleen .js bestanden
  const jsFiles = files.filter(file => file.endsWith('.js'));

  let combinedCode = '';

  // Lees en combineer alle JavaScript-bestanden
  jsFiles.forEach((file, index) => {
    const filePath = `${jsDirectory}/${file}`;

    // Lees het bestand in
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        console.error('Fout bij het lezen van bestand:', err);
        return;
      }

      // Voeg de code toe aan de gecombineerde code
      combinedCode += data + '\n';

      // Als dit het laatste bestand is, minificeer dan de code
      if (index === jsFiles.length - 1) {
        // Minificeer de gecombineerde code
        Terser.minify(combinedCode).then(result => {
          // Schrijf de minified code naar het output bestand
          fs.writeFile(jsOutputPath, result.code, 'utf8', (err) => {
            if (err) {
              console.error('Fout bij het schrijven van bestand:', err);
              return;
            }
            console.log('JavaScript is gecomprimeerd en opgeslagen in index.min.js!');
          });
        });
      }
    });
  });
});
