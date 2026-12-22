import Image from "next/image";
import narinder from "../../public/images/team/narinder-k-sood.jpg";
import abhiroop from "../../public/images/team/abhiroop-bhattacharjee.jpg";
import shivam from "../../public/images/team/shivam-sood.jpg";
import Link from "next/link";
import {AdvisoryLift} from "./advisory-lift";
import {LeadForm} from "./lead-form";
import {advisoryServices as services,type HospitalityService} from "@/lib/hospitality-content";
import {hacocoTeam} from "@/lib/team-content";
import type {SiteConfig} from "@/lib/site-config";
import "./lift.css";
const portraits:Record<string,typeof narinder>={"Narinder K Sood":narinder,"Abhiroop Bhattacharjee":abhiroop,"Shivam Sood":shivam};
function Portrait({name}:{name:string}){
 const photo=portraits[name];
 return photo && Math.min(photo.width,photo.height)>=400
 ? <Image className="director-photo" src={photo} alt={name} width={104} height={104} sizes="104px"/>
 : <span className="director-initials" aria-label={name}>{name.split(" ").map(w=>w[0]).join("")}</span>;
}
const prompts=["Target market, budget, key count and intended hold period.","Market, key count, ownership structure and preferred sale timetable.","Site location, land status, approvals and intended opening date.","Transaction perimeter, ownership structure and decision timetable.","Reason for valuation, recent trading figures and planned capital works.","Location, project stage and the issue that needs a site visit."];
export function AdvisoryEdition({site,page="home",service}:{site:SiteConfig;page?:string;service?:HospitalityService}){
const index=services.findIndex(s=>s.slug===service?.slug);
return <div className="lift-edition"><header><Link className="wordmark" href="/">Hacoco <b>Advisory</b></Link><nav aria-label="Primary"><Link href="/hotel-advisory">Practice</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></header>
{page==="home"&&<><section className="promise"><h1>Hotel transactions in India, handled end to end.</h1><p>Acquisitions, sales, development and valuation for owners, investors and family offices.</p><div><a href="#lead-form">Share a hotel brief</a><a href="#practice">Explore the practice</a></div></section><AdvisoryLift/></>}
<div className="sheet">{(page==="home"||page==="hub")&&<><section id="practice">{page==="home"?<h2>Hotel advisory in India</h2>:<h1>Hotel advisory in India</h1>}<div className="practice-grid">{services.map((s,i)=><Link key={s.slug} href={"/hotel-advisory/"+s.slug}><strong>{s.title}</strong><p>{["Identify hotels that fit your budget and operating plan.","Prepare your hotel for sale and qualify potential buyers.","Test the site, room mix and cost before you build.","Understand what transfers with the business before you agree terms.","See which operating assumptions support the price.","Check the property in person and track the issues that matter."][i]}</p><span>Read the brief →</span></Link>)}</div></section></>}
{service&&<><small>Floor 0{index+1} / Hotel practice</small><h1>{service.title}</h1><p>{service.summary}</p><Image className="photo" width={1400} height={650} sizes="(max-width:760px) 100vw, 1000px" src={index%2?"/images/hospitality/hotel-exterior.png":"/images/hospitality/hotel-lobby.png"} alt={index%2?"Hotel arrival court":"Hotel reception"}/><p>{service.idealFor}</p>{[{title:"What we examine",items:service.scope},{title:"Questions for diligence",items:service.diligence},{title:"What you take away",items:service.outcomes}].map(({title,items})=><article key={title}><h2>{title}</h2><ul>{items.map(t=><li key={t}>{t}</li>)}</ul></article>)}<h2>Before the first call</h2><p>{prompts[index]} Estimates are fine. Please keep guest records and ownership documents out of your first enquiry.</p><a href="#lead-form">Discuss this mandate</a><h2>Questions from the desk</h2>{service.faq.map(q=><details key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</>}
{page==="about"&&<><h1>The people behind the hotel desk</h1><p>Our directors look at a hotel mandate from three angles: who is across the table, how the deal should be structured and which risks need a senior decision.</p>{hacocoTeam.map(p=><article key={p.name}><Portrait name={p.name}/><h2>{p.name}</h2><small>{p.role}</small><p>{p.hotelFocus}</p></article>)}</>}
{page==="contact"&&<><h1>Speak to the hotel desk</h1><p>Tell us the market, approximate key count, your role and the decision ahead. For an early-stage project, a location and expected timeline are enough to start.</p><div className="contact-links"><a href="tel:+919818199776">+91 98181 99776</a>{["shiv","abhi"].map(x=><a key={x} href={"mailto:"+x+"@hacocoadvisory.com"}>{x}@hacocoadvisory.com</a>)}</div></>}
{page==="home"&&<section><h2>Who you’ll work with</h2><div className="people">{hacocoTeam.map((p,i)=><Link href="/team" key={p.name}><Portrait name={p.name}/><strong>{p.name}</strong><small>{p.role}</small><span>{["Commercial review and governance","Hotel transaction structuring","Origination and client relationships"][i]}</span></Link>)}</div>{/* TODO: verified hotel mandate count. TODO: verified markets served. TODO: approved client reference. */}</section>}
{page==="home"&&site.sections.faq&&<><h2 className="mandate-faq">Hotel mandate questions</h2>{site.sections.faq.items.map(q=><details key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</>}
{(page==="home"||page==="hub")&&site.sections.process&&<section id="process"><h2>How a mandate progresses</h2><ol className="steps">{site.sections.process.steps.map((step,i)=><li key={step.title}><small>0{i+1}</small><strong>{step.title}</strong><p>{step.copy}</p></li>)}</ol></section>}
{page!=="about"&&<section id="lead-form"><LeadForm site={site}/></section>}</div><footer>{[<span key="brand">Hacoco Ventures Private Limited, India</span>,<a key="email" href="mailto:shiv@hacocoadvisory.com">shiv@hacocoadvisory.com</a>,...["Contact","Team","Privacy","Terms"].map(t=><Link key={t} href={"/"+t.toLowerCase()}>{t}</Link>),<span key="year">© {new Date().getFullYear()}</span>]}</footer></div>
}
