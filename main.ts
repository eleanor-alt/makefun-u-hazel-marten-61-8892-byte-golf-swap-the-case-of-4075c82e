import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let index = 0; index < data.length; index++) {
  const letter = data[index] | 32;
  if (letter >= 97 && letter <= 122) {
    data[index] ^= 32;
  }
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
