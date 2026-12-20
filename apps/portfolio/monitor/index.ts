import {work} from "../content/work";
type Store={put:(key:string,data:string)=>Promise<void>;get:(key:string)=>Promise<string|null>};
type Env={STATUS:Store};
async function check(url:string){
  try{
    const response=await fetch(url,{signal:AbortSignal.timeout(8000)});
    await response.body?.cancel();
    return response.ok;
  }catch{return false}
}
export default {
  async scheduled(_event:unknown,env:Env){
    const results:Record<string,boolean>={};
    for(let i=0;i<work.length;i+=5){
      await Promise.all(work.slice(i,i+5).map(async item=>{
        results[item.slug]=await check(item.demoUrl)||await check(item.demoUrl);
        if(!results[item.slug]) console.error("demo_failure",item.slug);
      }));
    }
    await env.STATUS.put("health",JSON.stringify({checked:Date.now(),results}));
  },
  async fetch(_request:Request,env:Env){
    return new Response(await env.STATUS.get("health")??"{}",{headers:{
      "Content-Type":"application/json","Access-Control-Allow-Origin":"https://ankitkapoor.me",
      "Cache-Control":"public,max-age=300"
    }});
  }
};
