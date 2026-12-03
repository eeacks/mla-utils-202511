const fs = require('fs');

const _ = JSON.parse(fs.readFileSync("o_eu.json").toString());

fs.writeFileSync("o_final.json", JSON.stringify(_.filter(v => v.value > 0)))