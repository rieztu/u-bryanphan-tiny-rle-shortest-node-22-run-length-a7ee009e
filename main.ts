import*as f from'fs'
let p='/input/',o=s=>`${f.readFileSync(s)}`.replace(/\d+\n|(\w)\1*/g,m=>m<'A'?'':m.length+m[0])
try{let[a]=f.readdirSync(p);f.writeFileSync(`/output/${a.slice(0,-2)}out`,o(p+a))}catch{console.log(o(0))}
