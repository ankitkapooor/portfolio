import {notFound} from "next/navigation";
import {audiences,type Audience} from "@/content/decisions";
import {Home} from "@/components/home";
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(audiences).map(audience=>({audience}))}
type Props={params:Promise<{audience:string}>};
async function focus({params}:Props){
  const {audience}=await params;
  if(!Object.hasOwn(audiences,audience)) notFound();
  return audience as Audience;
}
export async function generateMetadata(props:Props){
  const key=await focus(props);
  return {title:audiences[key][0],alternates:{canonical:"/"+key}};
}
export default async function FocusPage(props:Props){return <Home audience={await focus(props)}/>}
