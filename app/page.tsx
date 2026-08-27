'use client';
import {useEffect,useRef,useState} from 'react';

function Copy({brand,title,dek,links}:{brand:string,title:string,dek:string,links:{label:string,href:string}[]}){return <div className="copygroup copy-drift"><div className="brand">{brand}</div><h2 className="title">{title}</h2><p className="dek">{dek}</p><div className="links">{links.map(x=><a key={x.label} className="linecta" href={x.href}>{x.label}</a>)}</div></div>}

const stories=[
 {name:'Amelia & Poppy',place:'West Village',quote:'“Rainy Day found the one person Poppy actually waits by the door for.”',initials:'AP',x:25,y:61},
 {name:'David & Miso',place:'Brooklyn Heights',quote:'“Every walk, stay, and update feels considered. That is the difference.”',initials:'DM',x:53,y:35},
 {name:'Nina & Archie',place:'Upper West Side',quote:'“The introduction made all the difference. Archie chose his person too.”',initials:'NA',x:75,y:56},
 {name:'Maya & Olive',place:'Fort Greene',quote:'“It is less like booking care, more like being understood.”',initials:'MO',x:39,y:77},
];

function StandardMap(){
 const[active,setActive]=useState(0);const[travelling,setTravelling]=useState(false);const[route,setRoute]=useState({from:0,to:1,key:0});const timer=useRef<number|undefined>(undefined);
 const visit=(next:number)=>{if(next===active||travelling)return;clearTimeout(timer.current);setTravelling(true);setRoute(current=>({from:active,to:next,key:current.key+1}));timer.current=window.setTimeout(()=>{setActive(next);setTravelling(false)},1150)};
 const from=stories[route.from],to=stories[route.to],dx=to.x-from.x,dy=to.y-from.y,angle=Math.atan2(dy,dx)*180/Math.PI,length=Math.sqrt(dx*dx+dy*dy);
 return <article className="block fullbleed standard-map" id="standard"><div className="standard-map-heading"><p>THE RAINY DAY STANDARD</p><h2>Care, by recommendation.</h2><span>Follow the introductions across the city.</span></div><div className="standard-map-stage"><div className="nyc-map-grid" aria-label="Rainy Day Pets neighborhood testimonials"><div className="map-water map-water-east"/><div className="map-water map-water-south"/><div className="map-neighborhood map-manhattan">Manhattan</div><div className="map-neighborhood map-brooklyn">Brooklyn</div><div className="map-neighborhood map-queens">Queens</div>{stories.map((story,index)=><button key={story.name} className={`map-marker${active===index?' active':''}${travelling&&route.to===index?' receiving':''}`} onClick={()=>visit(index)} style={{left:`${story.x}%`,top:`${story.y}%`}} aria-label={`Read ${story.name}'s testimonial`}><i>{story.initials}</i><span>{story.place}</span></button>)}{travelling&&<div className="map-route" key={route.key} style={{left:`${from.x}%`,top:`${from.y}%`,width:`${length}%`,transform:`rotate(${angle}deg)`}}><i/></div>}</div><div className={`map-testimonial${travelling?' is-travelling':''}`}><p className="map-index">0{active+1} / 0{stories.length}</p><blockquote>{stories[active].quote}</blockquote><div><b>{stories[active].name}</b><span>{stories[active].place} · Rainy Day family</span></div><nav>{stories.map((story,index)=><button key={story.initials} onClick={()=>visit(index)} className={index===active?' active':''} aria-label={`Show ${story.name}'s testimonial`}>{String(index+1).padStart(2,'0')}</button>)}</nav></div></div></article>}

const cityStops=[
 {name:'Anika & Pepper',place:'East Village',address:'12 Stuyvesant Oval',quote:'“Care that feels personal from the very first introduction.”',portrait:'east-village'},
 {name:'Clara & Bea',place:'Upper West Side',address:'201 W 75th St',quote:'“Our sitter knows Bea’s routines as well as we do.”',portrait:'upper-west-side'},
 {name:'Miles & Juniper',place:'Bushwick',address:'1027 Madison St',quote:'“Thoughtful, reliable, and exactly the sort of care I hoped to find.”',portrait:'bushwick'},
 {name:'Dylan & Miso',place:'Park Slope',address:'321 4th St',quote:'“The match was easy. The trust came quickly.”',portrait:'park-slope'},
 {name:'Thurane & Olive',place:'Forest Hills',address:'71-18 110th St',quote:'“Reliable care, thoughtful updates, and complete peace of mind.”',portrait:'forest-hills'},
];
const cityViews=[['17%','47%'],['15%','7%'],['54%','81%'],['13%','96%'],['98%','47%']];

function AppleSatelliteTour(){
 const[active,setActive]=useState(0);const[viewIndex,setViewIndex]=useState(0);const[travelling,setTravelling]=useState(false);
 const move=(direction:number)=>{if(travelling)return;const target=(active+direction+cityStops.length)%cityStops.length;setTravelling(true);window.setTimeout(()=>setViewIndex(target),60);window.setTimeout(()=>{setActive(target);setTravelling(false)},1325)};const story=cityStops[active];const view=cityViews[viewIndex];
 return <article className={`block fullbleed apple-tour${travelling?' is-travelling':''}`} id="standard"><div className="apple-map" aria-label={`Satellite view of ${story.place}, New York`} role="img"><div className="apple-map-panorama" style={{backgroundPosition:`${view[0]} ${view[1]}`}}/><span className="apple-map-marker" aria-hidden="true"><img src={`/images/testimonials/${story.portrait}.jpeg`} alt=""/></span><span className="apple-map-credit">© Apple Maps</span></div><div className="apple-tour-shade ready"/><header className="apple-tour-heading"><p>THE RAINY DAY STANDARD</p><h2>Care, by recommendation.</h2><span>A private tour of our New York network.</span></header><section className={`apple-story apple-story-portrait${travelling?' travelling':''}`}><div><blockquote>{story.quote}</blockquote><b>{story.name}</b><nav><button onClick={()=>move(-1)} aria-label="Previous story">← Previous</button><button onClick={()=>move(1)} aria-label="Next story">Next →</button></nav></div></section></article>;
}

export default function Home(){
 const[menu,setMenu]=useState(false);
 const[scrolled,setScrolled]=useState(false);
 const[videoPaused,setVideoPaused]=useState(false);
 const videoRef=useRef<HTMLVideoElement>(null);
 const toggleVideo=()=>{const video=videoRef.current;if(!video)return;if(video.paused){void video.play();setVideoPaused(false)}else{video.pause();setVideoPaused(true)}};
 useEffect(()=>{
  let raf=0;
  const render=()=>{
   raf=0;setScrolled(scrollY>19);const mobile=innerWidth<768;const stop=mobile?135:90;const threshold=innerHeight-stop;
   document.querySelectorAll<HTMLElement>('.copy-drift').forEach(copy=>{
    const pad=copy.closest<HTMLElement>('.padding');if(!pad)return;
    const block=pad.parentElement as HTMLElement;const box=pad.getBoundingClientRect();const h=copy.offsetHeight;
    const horizontal=mobile?innerWidth*.08:block.getBoundingClientRect().width*(3.5/90);const naturalBottom=box.top+box.height*.33+h;
    if(naturalBottom<=threshold&&box.bottom>threshold){copy.style.position='fixed';copy.style.top=`${threshold-h}px`;copy.style.bottom='auto';copy.style.left=`${box.left+horizontal}px`;copy.style.width=`${Math.min(box.width-horizontal*2,654)}px`}
    else{copy.style.position='absolute';copy.style.left=`${horizontal}px`;copy.style.width=`${Math.min(box.width-horizontal*2,654)}px`;if(naturalBottom>threshold){copy.style.top='33%';copy.style.bottom='auto'}else{copy.style.top='auto';copy.style.bottom='0'}}
   });
   document.querySelectorAll<HTMLElement>('.zoomout').forEach(container=>{const image=container.querySelector<HTMLElement>('.zoom-image');if(!image)return;const r=container.getBoundingClientRect();const start=innerHeight;const end=innerHeight*.25;const p=Math.max(0,Math.min(1,(start-r.top)/(start-end)));image.style.transform=`scale(${1.1-p*.1})`});
  };
  const update=()=>{if(!raf)raf=requestAnimationFrame(render)};render();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);return()=>{removeEventListener('scroll',update);removeEventListener('resize',update);if(raf)cancelAnimationFrame(raf)};
 },[]);
 return <main className="site">
  <div className="promo">Now welcoming new dogs across New York City</div>
  <header className={`global-header${scrolled?' scrolled':''}${menu?' menu-open':''}`}><div className="header-row"><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Open menu" aria-expanded={menu}><i/><i/></button><a className="global-logo" href="#hero" aria-label="Rainy Day Pets home"><span className="logo-dog logo-dog-left" aria-hidden="true"/><span className="global-logo-type">RAINY DAY PETS<small>PRIVATE PET CARE</small></span><span className="logo-dog logo-dog-right" aria-hidden="true"/></a><nav className={`main-nav${menu?' open':''}`}><a href="#heritage">Find Care</a><a href="#fall">Become a Sitter</a><a href="#standard">Our Standard</a><a href="#matching">How It Works</a><a href="#world">Our World</a></nav><div className="header-icons"><a href="#heritage"><i>⌂</i><span>Looking for a sitter</span></a><a href="#fall"><i>✣</i><span>Sign up to be a sitter</span></a></div></div></header>

  <section className="creative">
   <article className="block fullbleed banner hero light" id="hero"><div className="imagery hero-field"><video ref={videoRef} className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/video/rainy-day-hero-poster.jpg"><source src="/video/rainy-day-hero.mp4" type="video/mp4"/></video></div><div className="padding"><div className="copygroup hero-copy"><div className="hero-wordmark"><span className="logo-dog logo-dog-left" aria-hidden="true"/><span>RAINY DAY PETS</span><span className="logo-dog logo-dog-right" aria-hidden="true"/></div><h1 className="hero-title">Private Pet Care · New York</h1><div className="links"><a href="/caregivers" className="linecta">Explore Now</a></div></div></div><button className="looppause" onClick={toggleVideo} aria-label={videoPaused?'Play motion':'Pause motion'} aria-pressed={videoPaused}>{videoPaused?'▶':'Ⅱ'}</button></article>

   <article className="block fullbleed fifty light reverse-mobile">
    <div className="half" id="heritage"><div className="imagery zoomout owner-frame"><img className="visual owner zoom-image" src="/images/looking-for-sitter.avif" alt="A relaxed dog resting in a warm, thoughtfully furnished bedroom"/></div><div className="padding"><Copy brand="RAINY DAY PETS" title="Looking for a sitter" dek="Thoughtfully matched care for the dog you know by heart" links={[{label:'Begin Now',href:'/find-care'}]}/></div></div>
    <div className="half" id="fall"><div className="imagery zoomout sitter-frame"><img className="visual sitter zoom-image" src="/images/sign-up-to-sit.avif" alt="A trusted caregiver greeting a dog at the front door"/></div><div className="padding"><Copy brand="JOIN THE NETWORK" title="Sign up to be a sitter" dek="Meaningful work for experienced, exceptional caregivers" links={[{label:'Apply Now',href:'/become-a-sitter'}]}/></div></div>
   </article>

   <AppleSatelliteTour/>
   <article className="block fullbleed banner light" id="matching"><div className="imagery visual matching"><span className="campaign-type">ONE CONSIDERED INTRODUCTION</span></div><div className="padding"><Copy brand="THOUGHTFULLY INTRODUCED" title="We make the match" dek="No marketplace of profiles. Tell us about your dog and trust us to find their person." links={[{label:'Find Care',href:'#heritage'},{label:'Join the Network',href:'#fall'}]}/></div></article>
   <article className="block fullbleed banner light"><div className="imagery visual trust"><span className="campaign-type">TRUST BEFORE CARE</span></div><div className="padding"><Copy brand="MEET BEFORE IT MATTERS" title="A thoughtful beginning" dek="Every relationship begins with an unhurried introduction, well before the first stay." links={[{label:'Begin an Introduction',href:'#heritage'}]}/></div></article>
   <article className="block fullbleed banner light"><div className="imagery visual nyc"><span className="campaign-type">NEW YORK CITY</span></div><div className="padding"><Copy brand="OUR FIRST HOME" title="Care, neighborhood by neighborhood" dek="A trusted network growing carefully across Brooklyn, Manhattan, and Queens." links={[{label:'Contact Us',href:'mailto:hello@rainydaypets.com'}]}/></div></article>

   <article className="block fullbleed world" id="world"><div className="world-head"><div className="copygroup"><h2 className="title">The World of Rainy Day</h2><div className="world-dek">Explore our care, our standard, and our New York network</div></div></div><div className="carousel"><div className="slides"><article className="slide slide1"><span>⌂</span><div><div className="brand">PRIVATE CARE</div><h2 className="title">For Dog Parents</h2><a className="linecta" href="#heritage">Learn More</a></div></article><article className="slide slide2"><span>✣</span><div><div className="brand">THE CAREGIVER NETWORK</div><h2 className="title">For Sitters</h2><a className="linecta" href="/become-a-sitter">Apply Now</a></div></article><article className="slide slide3"><span>R</span><div><div className="brand">OUR PHILOSOPHY</div><h2 className="title">The Standard</h2><a className="linecta" href="#standard">Discover</a></div></article><article className="slide slide4"><span>NY</span><div><div className="brand">OUR FIRST HOME</div><h2 className="title">New York City</h2><a className="linecta" href="mailto:hello@rainydaypets.com">Contact Us</a></div></article></div><div className="carousel-scroll"><i/></div></div></article>
  </section>
  <footer><div className="footer-logo">RAINY DAY PETS<small>Care that knows them by heart.</small></div><div><b>Explore</b><a href="#standard">Our Standard</a><a href="#world">Our Story</a></div><div><b>Join</b><a href="#heritage">Looking for a sitter</a><a href="#fall">Sign up to be a sitter</a></div><div><b>New York City</b><a href="mailto:hello@rainydaypets.com">hello@rainydaypets.com</a></div><small className="legal">© 2026 Rainy Day Pets</small></footer>
 </main>
}
