import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { work } from "@/content/work";
import { briefs } from "@/content/decisions";
import { ogSize, signatureCard } from "@/lib/og-card";

export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Ankit Kapoor · Project preview";

export function generateStaticParams() {
  return work.map(({slug}) => ({slug}));
}

export default async function Image({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const item=work.find(w=>w.slug===slug);
  if (!item || !briefs[slug]) return signatureCard({caption:item?.title});
  const jpg=await readFile(join(process.cwd(),"public","work",slug+".jpg"));
  return new ImageResponse(
    <div style={{display:"flex",alignItems:"center",width:"100%",height:"100%",background:"#f5f6fa",color:"#101526",padding:54}}>
      <div style={{display:"flex",flexDirection:"column",width:500,paddingRight:36}}>
        <span style={{fontSize:26,color:"#204acc"}}>Ankit Kapoor · {item.category}</span>
        <span style={{fontSize:62,lineHeight:1.06,marginTop:40}}>{item.title}</span>
        <span style={{fontSize:32,marginTop:24}}>{briefs[slug].question}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={"data:image/jpeg;base64,"+jpg.toString("base64")} width={592} height={370} alt="" style={{borderRadius:14}}/>
    </div>,size
  );
}
