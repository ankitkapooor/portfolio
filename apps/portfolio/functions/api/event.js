// Optional Analytics Engine binding. Never store IPs, full URLs, query strings or emails.
const events=new Set(["demo_open","project_view","case_study_read","repository_open","resume_download","contact_click","audience_select","demo_failure"]);
export async function onRequestPost({request,env}){
  if(!env.EVENTS) return new Response(null,{status:204});
  if(request.headers.get("origin")!==new URL(request.url).origin ||
     Number(request.headers.get("content-length")??Infinity)>512) return new Response(null,{status:400});
  const data=await request.json().catch(()=>null);
  if(!data || !events.has(data.event) ||
     ![data.path,data.destination].every(v=>typeof v==="string" && /^[a-z0-9./-]{0,100}$/i.test(v))) return new Response(null,{status:400});
  env.EVENTS.writeDataPoint({indexes:[data.event],blobs:[data.path,data.destination]});
  return new Response(null,{status:204});
}
