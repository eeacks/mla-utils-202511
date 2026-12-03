const fs = require('fs');


const _ = JSON.parse(fs.readFileSync("out.json").toString());

fs.writeFileSync("o.json", JSON.stringify(_.map(v => {
    v['value'] = 0;
    return v;
})));