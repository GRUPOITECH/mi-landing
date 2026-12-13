#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const tailwindcss = require('tailwindcss');
const postcss = require('postcss');

const inputPath = path.join(__dirname, 'input.css');
const outputPath = path.join(__dirname, 'styles.css');

fs.readFile(inputPath, (err, data) => {
  if (err) throw err;

  postcss(tailwindcss(require('./tailwind.config.js')))
    .process(data, { from: inputPath, to: outputPath })
    .then(result => {
      fs.writeFile(outputPath, result.css, (err) => {
        if (err) throw err;
        console.log(`✓ Tailwind CSS compilado a ${outputPath}`);
      });
    })
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
});
