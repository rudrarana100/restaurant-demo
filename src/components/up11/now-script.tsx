"use client";

import data from "../../../data/up11";

/* The page is built once and served to everyone, so its HTML cannot hold the time.
   This runs while the page is being read, before anything is painted: it puts the
   time in Saharanpur on the site root, so the first frame is already the right hour. It also
   says that scripts run: only then may anything wait out of sight for its entrance. And it takes
   the first place in line for the back button, ahead of the router's, for turn.ts. */
const NOW = `var m=Math.floor(Date.now()/6e4+330)%1440,h=Math.floor(m/60),p=${JSON.stringify(
  data.day.map(({ id, name, from }) => [from, id, name]).sort((a, b) => Number(a[0]) - Number(b[0])),
)},q=p[p.length-1];p.forEach(function(x){if(x[0]<=h)q=x});`;

const ROOT = `(function(){${NOW}var r=document.currentScript.parentNode;r.dataset.part=q[1];matchMedia("(prefers-reduced-motion: reduce)").matches||(r.dataset.js="");r.style.setProperty("--turn",(m-720)/4+"deg");addEventListener("popstate",function(e){window.up11Turn&&window.up11Turn(e)})})()`;

const text = `(function(){${NOW}var s=document.currentScript.parentNode;function put(k,v){var e=s.querySelector("[data-now="+k+"]");if(e)e.textContent=v}var c=(h%12||12)+":"+("0"+m%60).slice(-2),a=h<12?"am":"pm";put("clock",c);put("half",a);put("time",c+" "+a);put("part",q[2])})()`;

function Script({ html }: { html: string }) {
  /* React never runs a script it creates in the browser and warns about it, so there it is plain text.
     After the first load the components set the hour themselves. */
  return <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}

/* first child of the site root */
export const RootNow = () => <Script html={ROOT} />;
/* last child of an element that holds data-now="clock", "half", "time" or "part" */
export const TextNow = () => <Script html={text} />;
