const os=require('os')

//info about me(user)
const user=os.userInfo()
console.log(user)

//info abt uptime
const uptime=os.uptime()
console.log(`System uptime : ${uptime} s`)

const osinfo={
    name:os.type(),
    release:os.release(),
    totalmemory:os.totalmem(),
    freeMem:os.freemem()
}

console.log(osinfo)