
const tel_data=require('fs')

// SAVE DATA
const telemetry_data={ temperature: 24, voltage: 3.7}

tel_data.writeFileSync(
    './data/telemetry.json',
    JSON.stringify(telemetry_data, null, 2)  //converts a JavaScript object into a JSON-formatted string
) 
//JSON.stringify(value, replacer, space) - Syntax 
// replacer=>controls how the objects are transformed or filtered during this conversion

const jsondata=tel_data.readFileSync('./data/telemetry.json','utf8')
const jsdata=JSON.parse(jsondata);
console.log("Telemetry data:")
console.log(jsdata)
// console.log(`Temperature: ${jsdata.temperature} degree celsius`)
// console.log(`Voltage : ${jsdata.voltage} V`)

jsdata.pressure = 30;
jsdata.altitude = 4;

tel_data.writeFileSync('./data/telemetry.json',JSON.stringify(jsdata, null, 2))

console.log("Updated telemetry data:")
console.log(jsdata)

// console.log(`Pressure: ${jsdata.pressure} Pa`)
// console.log(`Altitude : ${jsdata.altitude} m`)

