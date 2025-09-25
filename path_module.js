const path=require('path')

console.log(path.sep)

const filepath=path.join('/data','subfolder','telemetry.json')
console.log(filepath)

const base=path.basename(filepath)
console.log(base)

const absolute=path.resolve(__dirname,'data','subfolder','telemetry.json')
console.log(absolute)