const f = require("fs");
const encode = (s) =>
  `${f.readFileSync(s)}`.replace(/\d+\n|(\w)\1*/g, (m) =>
    m < "A" ? "" : m.length + m[0]
  );
try {
  const [name] = f.readdirSync("/input/");
  f.writeFileSync(`/output/${name.slice(0, -2)}out`, encode("/input/" + name));
} catch {
  console.log(encode(0));
}
