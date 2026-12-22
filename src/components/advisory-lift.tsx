"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useState,useRef,type CSSProperties} from "react";
const floors = [
  {
    "title": "Acquisitions",
    "promise": "Buying a hotel? Count the rooms you can sell during refurbishment.",
    "slug": "hotel-acquisitions"
  },
  {
    "title": "Dispositions",
    "promise": "What will a buyer ask for before the first site visit?",
    "slug": "hotel-sales"
  },
  {
    "title": "Development",
    "promise": "Can the service entrance handle a full house on opening night?",
    "slug": "hotel-development"
  },
  {
    "title": "Hotel M&A",
    "promise": "When a hotel changes hands, which operator agreements come with it?",
    "slug": "hotel-ma"
  },
  {
    "title": "Valuation",
    "promise": "Two hotels charge the same room rate. Why is one worth more?",
    "slug": "hotel-valuation"
  },
  {
    "title": "On the ground",
    "promise": "Walk the route from loading bay to linen store before signing off the plans.",
    "slug": "on-ground"
  }
] as const;
export function AdvisoryLift(){
const [selected,set]=useState(0),[shown,show]=useState(0),[trip,move]=useState(0),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
function select(i:number){if(selected===i)return;if(timer.current)clearTimeout(timer.current);set(i);move(v=>v+1);if(matchMedia("(prefers-reduced-motion: reduce)").matches)show(i);else timer.current=setTimeout(()=>show(i),285)}
return <><main><div className="view"><Image fill priority sizes="(max-width:760px) 100vw,75vw" src={shown%2?"/images/hospitality/hotel-exterior.png":"/images/hospitality/hotel-lobby.png"} alt={shown%2?"Hotel arrival court":"Hotel reception"}/><div key={trip} className={trip?"moving":""}><div className="door"/><div className="door right"/></div></div><aside><div className="dial" aria-hidden="true">{floors.map((_,i)=><span key={i} className="tick" style={{"--angle":(-70+i*28)+"deg"} as CSSProperties}>{i+1}</span>)}<i className="needle" style={{"--angle":(-70+selected*28)+"deg"} as CSSProperties}/></div><div className="readout">Floor 0{selected+1}</div><nav aria-label="Hotel advisory floors">{floors.map(({title:t},i)=><button key={t} aria-pressed={selected===i} onKeyDown={event=>{const k=event.key;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k))return;event.preventDefault();const next=(i+(k==="ArrowLeft"||k==="ArrowUp"?-1:1)+floors.length)%floors.length;select(next);event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus()}} onClick={()=>select(i)}>{t}</button>)}</nav></aside></main><div aria-live="polite" className="note"><em>Desk brief</em><p><strong>{floors[shown].title}</strong>{floors[shown].promise}</p><Link href={"/hotel-advisory/"+floors[shown].slug}>Read the brief →</Link></div></>
}
