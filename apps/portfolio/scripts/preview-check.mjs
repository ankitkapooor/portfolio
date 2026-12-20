// Run with Playwright and axe-core installed in an isolated test directory.
import { chromium } from "playwright";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require=createRequire(import.meta.url);
const origin=process.argv[2]??"http://localhost:3000";
const browser=await chromium.launch();
try{
  for(const width of [360,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    await page.goto(origin);
    await page.getByRole("heading",{name:"Ankit Kapoor",exact:true}).waitFor();
    await page.getByRole("button",{name:"Dubai",exact:true}).click();
    await page.getByText(/My thesis explored/).waitFor();
    if(width<=980){
      await page.getByText("Menu",{exact:false}).first().click();
      await page.getByRole("link",{name:"Experience",exact:true}).waitFor();
      await page.keyboard.press("Escape");
    }
    await page.getByRole("button",{name:"Buy",exact:true}).click();
    await page.getByText("$800,000",{exact:true}).waitFor();
    await page.getByRole("slider").press("Home");
    await page.getByText("$1,200,000",{exact:true}).waitFor();
    for(const [topic,choice,result] of [["Words","SNARL","100%"],["AI","91% accurate","91% wins"],["Café","Station","Station wins"],["Bill","Imaging · $420","You spotted it."]]){
      await page.getByRole("button",{name:topic,exact:true}).click();
      await page.getByRole("button",{name:choice,exact:true}).click();
      await page.getByText(result,{exact:true}).waitFor();
    }
    await page.getByRole("button",{name:"Music",exact:true}).click();
    await page.getByText("$1,200,000",{exact:true}).waitFor();
    await page.getByRole("link",{name:/Explore my work/}).click();
    assert.equal(await page.locator(".akFeature").count(),4);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.screenshot({path:"work-"+width+".png"});

    const search=page.getByRole("searchbox");
    await search.fill("ValueLens");
    assert.equal(await page.locator("#library .akLine").count(),1);
    await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
    const errors=await page.evaluate(async()=> (await window.axe.run()).violations.filter(v=>["critical","serious"].includes(v.impact)).map(v=>v.id));
    assert.deepEqual(errors,[]);
    await page.locator("#library .akLine").click();
    await page.getByRole("heading",{name:"ValueLens",exact:true}).waitFor();
    await page.close();
  }
}finally{await browser.close()}
