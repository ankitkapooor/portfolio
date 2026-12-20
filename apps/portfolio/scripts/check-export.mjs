import "./check-cards.mjs";
import {existsSync,readFileSync,statSync} from "node:fs";
import assert from "node:assert/strict";
import {work} from "../content/work.ts";
import {selected,audiences,questions} from "../content/decisions.ts";
const slugs=new Set(work.map(p=>p.slug));
assert.equal(slugs.size,work.length);
for(const key of [...selected,...Object.values(audiences).flatMap(a=>a.slice(1))]) assert(slugs.has(key),key);
for(const p of work){
  assert(questions[p.slug]?.endsWith("?"), p.slug);
  assert.equal(p.casePath,"/work/"+p.slug);
  assert.equal(new URL(p.demoUrl).protocol,"https:");
  if(p.repositoryUrl) assert.equal(new URL(p.repositoryUrl).hostname,"github.com");
}
if(process.argv.includes("--data")){console.log("Project catalog valid");process.exit(0)}
const sitemap=readFileSync("out/sitemap.xml","utf8");
for(const route of ["index","resume","personal","alter-ego","thinking",...Object.keys(audiences),...work.map(p=>"work/"+p.slug)]){
  const file=["out/"+route+".html","out/"+route+"/index.html"].find(f=>existsSync(f));
  assert(file,route);
  const html=readFileSync(file,"utf8");
  assert(html.includes('id="main"') && html.includes("<h1"),file);
  assert(Buffer.byteLength(html)<900000,file+" exceeded the HTML budget");
  if(route!=="index")assert(sitemap.includes("/"+route+"</loc>"),route);
}
for(const p of work){
  assert(existsSync("out/work/"+p.slug+".jpg"),p.slug);
  if(p.delivery!=="download")assert(existsSync("out/work/"+p.slug+".webm"),p.slug);
}
assert(statSync("out/Ankit-Kapoor.pdf").size>1000);
assert.deepEqual(readFileSync("out/Ankit-Kapoor.pdf"),readFileSync("public/Ankit-Kapoor.pdf"));

const ego=readFileSync(["out/alter-ego.html","out/alter-ego/index.html"].find(f=>existsSync(f)),"utf8");
for(const link of ["boxd.it/7A8q3","rateyourmusic.com/~wokepunjabi","instagram.com/kapooooooooor/","CrGMiA3LYLx","CCLChv8FUS6","Bzl69_wJTyL"]) assert(ego.includes(link),link);
