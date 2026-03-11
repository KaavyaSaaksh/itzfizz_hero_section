"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection(){

const heroRef = useRef<HTMLDivElement>(null);
const imageRef = useRef<HTMLImageElement>(null);

useEffect(()=>{

const letters=document.querySelectorAll(".letter");

gsap.fromTo(
letters,
{opacity:0,y:50},
{
opacity:1,
y:0,
stagger:0.05,
duration:1.2,
ease:"power3.out"
}
);

gsap.fromTo(
".stat",
{opacity:0,y:40},
{
opacity:1,
y:0,
stagger:0.25,
delay:0.8,
duration:1
}
);

if(imageRef.current){
gsap.to(imageRef.current,{
y:200,
scale:1.1,
scrollTrigger:{
trigger:heroRef.current,
start:"top top",
end:"bottom top",
scrub:true
}
});
}

},[]);

const text="WELCOME ITZFIZZ".split("");

return(

<section
ref={heroRef}
className="relative h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden"
>

<div className="absolute w-[600px] h-[600px] bg-purple-600 rounded-full blur-[200px] opacity-20 -top-40"></div>

<h1 className="text-6xl md:text-7xl font-light tracking-[0.7em] mb-14">

{text.map((letter,i)=>(
<span key={i} className="letter inline-block">
{letter===" " ? "\u00A0" : letter}
</span>
))}

</h1>

<div className="flex gap-10 mb-14">

<div className="stat bg-white/10 backdrop-blur-xl border border-white/10 px-8 py-5 rounded-2xl shadow-xl">
<h2 className="text-4xl font-semibold text-emerald-400">98%</h2>
<p className="text-gray-300 text-sm">Client Satisfaction</p>
</div>

<div className="stat bg-white/10 backdrop-blur-xl border border-white/10 px-8 py-5 rounded-2xl shadow-xl">
<h2 className="text-4xl font-semibold text-amber-400">120+</h2>
<p className="text-gray-300 text-sm">Projects Completed</p>
</div>

<div className="stat bg-white/10 backdrop-blur-xl border border-white/10 px-8 py-5 rounded-2xl shadow-xl">
<h2 className="text-4xl font-semibold text-sky-400">40+</h2>
<p className="text-gray-300 text-sm">Global Clients</p>
</div>

</div>

<img
ref={imageRef}
src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
className="w-[450px] rounded-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] border border-white/10"
/>

<p className="mt-10 text-gray-500 tracking-widest text-sm">
SCROLL DOWN
</p>

</section>

);

}