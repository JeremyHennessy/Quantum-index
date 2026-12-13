// Rerun literal original-polynomial parity projections using the retained exact verifier.
import {readFileSync} from "node:fs";
const old=readFileSync(new URL("./verify-paper-two-exact-survivor-characters.mjs",import.meta.url),"utf8");
const end=old.indexOf("for(const [n,q]of [[4,0]");
if(end<0)throw Error("missing fixed parity verifier entry point");
const core=old.slice(0,end).replace('rank(data(allT,a+9),a,name+" ambient "+k);','if (t.deg[0] <= 9) rank(data(allT,a+9),a,name+" ambient "+k);');
new Function("console","process",core+"\nfor (const [n,q] of [[9,1],[14,2]]) {\n const t=eq(n,q),{S,L,C}=edgeLists(t);\n evaluate(t,[...S,L,C].filter(([i,j])=>!(i===1&&j===2)),[0,4],78401+n,\"omit Ya n=\"+n);\n evaluate(t,[...S,L,C].filter(([i,j])=>!(i===0&&j===4)),[0,2],81200+n,\"omit Xc n=\"+n);\n}\nif (process.argv.includes(\"--deep\")) { const t=eq(19,3),{S,L,C}=edgeLists(t); evaluate(t,[...S,L,C].filter(([i,j])=>!(i===1&&j===2)),[0,4],78420,\"omit Ya n=19\"); }\nconsole.log(JSON.stringify(notes));\n")(console,process);
