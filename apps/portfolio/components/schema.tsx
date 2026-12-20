import {work} from "@/content/work";
import {siteOrigin} from "@/content/site";
export function Schema({slug}:{slug?:string}){
  const item=work.find(w=>w.slug===slug);
  const person={"@type":"Person",name:"Ankit Kapoor",url:siteOrigin,sameAs:["https://github.com/ankitkapooor","https://www.linkedin.com/in/ankitkapooor/"]};
  const graph=item?[
    {"@type":"Article",headline:item.title,author:person,description:item.tagline,
      about:{"@type":"SoftwareApplication",name:item.title,url:item.demoUrl,applicationCategory:item.category,operatingSystem:item.delivery==="download"?"macOS":"Web"}},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Work",item:siteOrigin+"/#library"},{"@type":"ListItem",position:2,name:item.title,item:siteOrigin+"/work/"+slug}]}
  ]:[{"@type":"ProfilePage",mainEntity:person}];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
