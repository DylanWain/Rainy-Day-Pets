'use client';

import {useEffect,useMemo,useRef,useState} from 'react';

type Caregiver={
 id:number;
 name:string;
 neighborhood:string;
 borough:string;
 services:string[];
 specialties:string[];
 primary:string;
 alternate:string;
 bio:string;
};

const caregivers:Caregiver[]=[
 {id:1,name:'Alexandra M.',neighborhood:'West Village',borough:'Manhattan',services:['Walking','Overnight'],specialties:['Senior Dogs','Medication'],primary:'/images/caregiver-home-dog.jpeg',alternate:'/images/caregiver-brownstone.webp',bio:'A calm, attentive caregiver who creates an unhurried routine for dogs who feel most comfortable with consistency.'},
 {id:2,name:'Marcus T.',neighborhood:'Upper West Side',borough:'Manhattan',services:['Walking','Day Care'],specialties:['Puppies','High-Energy Dogs'],primary:'/images/caregiver-park-walk.jpg',alternate:'/images/caregiver-city-dog.jpeg',bio:'An experienced city walker with a thoughtful approach to structured exercise, play, and neighborhood adventures.'},
 {id:3,name:'Sofia R.',neighborhood:'Brooklyn Heights',borough:'Brooklyn',services:['Overnight','Care in Your Home'],specialties:['Anxious Dogs','Senior Dogs'],primary:'/images/caregiver-brownstone.webp',alternate:'/images/caregiver-home-dog.jpeg',bio:'Patient and observant, Sofia specializes in helping sensitive dogs settle into a familiar, reassuring rhythm.'},
 {id:4,name:'James L.',neighborhood:'Chelsea',borough:'Manhattan',services:['Walking','Care in Your Home'],specialties:['Medication','Large Dogs'],primary:'/images/caregiver-city-dog.jpeg',alternate:'/images/caregiver-park-walk.jpg',bio:'Dependable, communicative care for dogs who benefit from a confident handler and a carefully maintained routine.'},
 {id:5,name:'Camille B.',neighborhood:'Park Slope',borough:'Brooklyn',services:['Day Care','Caregiver Can Host'],specialties:['Puppies','Anxious Dogs'],primary:'/images/sign-up-to-sit.avif',alternate:'/images/caregiver-collection-hero.webp',bio:'Warm home-based care with individual attention, gentle enrichment, and plenty of time to decompress.'},
 {id:6,name:'Elliot W.',neighborhood:'Astoria',borough:'Queens',services:['Walking','Overnight'],specialties:['High-Energy Dogs','Large Dogs'],primary:'/images/caregiver-collection-hero.webp',alternate:'/images/caregiver-park-walk.jpg',bio:'A steady and energetic caregiver known for thoughtful communication and active, carefully managed days.'},
 {id:7,name:'Nora K.',neighborhood:'Cobble Hill',borough:'Brooklyn',services:['Walking','Care in Your Home'],specialties:['Senior Dogs','Anxious Dogs'],primary:'/images/looking-for-sitter.avif',alternate:'/images/caregiver-brownstone.webp',bio:'Quiet, intuitive care shaped around familiar routines, patient introductions, and each dog’s individual pace.'},
 {id:8,name:'Daniel C.',neighborhood:'Tribeca',borough:'Manhattan',services:['Day Care','Caregiver Can Host'],specialties:['Puppies','Large Dogs'],primary:'/images/sign-up-to-sit.avif',alternate:'/images/caregiver-city-dog.jpeg',bio:'A warm and structured home environment with considered play, rest, and communication throughout the day.'},
 {id:9,name:'Maya S.',neighborhood:'Fort Greene',borough:'Brooklyn',services:['Walking','Overnight'],specialties:['Medication','Senior Dogs'],primary:'/images/caregiver-home-dog.jpeg',alternate:'/images/caregiver-park-walk.jpg',bio:'Experienced with detailed care plans and dogs who need a dependable, reassuring presence.'},
 {id:10,name:'Henry P.',neighborhood:'Greenwich Village',borough:'Manhattan',services:['Walking','Day Care'],specialties:['High-Energy Dogs','Puppies'],primary:'/images/caregiver-park-walk.jpg',alternate:'/images/caregiver-collection-hero.webp',bio:'Active city care balanced with structure, calm transitions, and carefully managed enrichment.'},
 {id:11,name:'Isabel F.',neighborhood:'Long Island City',borough:'Queens',services:['Overnight','Care in Your Home'],specialties:['Anxious Dogs','Medication'],primary:'/images/caregiver-brownstone.webp',alternate:'/images/looking-for-sitter.avif',bio:'A gentle, observant caregiver focused on trust-building and continuity in the dog’s own home.'},
 {id:12,name:'Thomas G.',neighborhood:'Carroll Gardens',borough:'Brooklyn',services:['Day Care','Caregiver Can Host'],specialties:['Senior Dogs','Large Dogs'],primary:'/images/caregiver-city-dog.jpeg',alternate:'/images/sign-up-to-sit.avif',bio:'Comfortable home-based care with space for relaxed days, individualized attention, and familiar routines.'},
];

const serviceOptions=['Walking','Day Care','Overnight','Caregiver Can Host','Care in Your Home'];
const specialtyOptions=['Puppies','Senior Dogs','Anxious Dogs','High-Energy Dogs','Medication','Large Dogs'];
const boroughOptions=['Manhattan','Brooklyn','Queens'];

function DogLogo(){return <><span className="logo-dog logo-dog-left" aria-hidden="true"/><span className="global-logo-type">RAINY DAY PETS<small>PRIVATE PET CARE</small></span><span className="logo-dog logo-dog-right" aria-hidden="true"/></>}

export default function CaregiversPage(){
 const[menu,setMenu]=useState(false);
 const[scrolled,setScrolled]=useState(false);
 const[filtersOpen,setFiltersOpen]=useState(false);
 const[selected,setSelected]=useState<Caregiver|null>(null);
 const[showcasePaused,setShowcasePaused]=useState(false);
 const[visibleLimit,setVisibleLimit]=useState(6);
 const[cardSlides,setCardSlides]=useState<Record<number,number>>({});
 const showcaseViewportRef=useRef<HTMLDivElement>(null);
 const showcaseTrackRef=useRef<HTMLDivElement>(null);
 const showcasePausedRef=useRef(false);
 const showcaseDraggedRef=useRef(false);
 const loadMoreRef=useRef<HTMLDivElement>(null);
 const[services,setServices]=useState<string[]>([]);
 const[specialties,setSpecialties]=useState<string[]>([]);
 const[boroughs,setBoroughs]=useState<string[]>([]);
 const[sort,setSort]=useState('recommended');

 useEffect(()=>{const update=()=>setScrolled(scrollY>19);update();addEventListener('scroll',update,{passive:true});return()=>removeEventListener('scroll',update)},[]);

 useEffect(()=>{
  const cards=[...document.querySelectorAll<HTMLElement>('.caregiver-card,.campaign-reveal')];
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{rootMargin:'0px 0px -7%'});
  cards.forEach(card=>observer.observe(card));
  return()=>observer.disconnect();
 },[services,specialties,boroughs,visibleLimit]);

 useEffect(()=>{
  const viewport=showcaseViewportRef.current;const track=showcaseTrackRef.current;if(!viewport||!track)return;
  const slides=[...track.querySelectorAll<HTMLElement>('.care-showcase-slide')];
  let frame=0,last=performance.now(),offset=0,currentVelocity=0,targetVelocity=0,startVelocity=0,easeElapsed=1.5,inView=false,hovered=false,dragging=false,startX=0,startOffset=0,lastDragX=0,lastDragTime=0,step=1,totalWidth=1;
  const mod=(value:number,size:number)=>((value%size)+size)%size;
  const render=()=>{let closest:HTMLElement|null=null,closestX=Infinity;slides.forEach((slide,index)=>{let x=mod(index*step+offset,totalWidth);if(x>totalWidth-step)x-=totalWidth;slide.style.transform=`translate3d(${x}px,0,0)`;if(x>=-1&&x<closestX){closest=slide;closestX=x}});slides.forEach(slide=>slide.classList.toggle('active',slide===closest))};
  const layout=()=>{const old=totalWidth;const first=slides[0];if(!first)return;const style=getComputedStyle(first);const marginLeft=parseFloat(style.marginLeft)||0;step=first.getBoundingClientRect().width+marginLeft;totalWidth=step*slides.length;if(old>1)offset=offset/old*totalWidth;render()};
  const setTarget=(next:number)=>{if(next===targetVelocity)return;startVelocity=currentVelocity;targetVelocity=next;easeElapsed=0};
  const enter=()=>{hovered=true};const leave=()=>{hovered=false};
  const pointerDown=(event:PointerEvent)=>{if(event.button!==0)return;dragging=true;showcaseDraggedRef.current=false;viewport.classList.add('is-dragging');viewport.setPointerCapture(event.pointerId);startX=event.clientX;startOffset=offset;lastDragX=event.clientX;lastDragTime=performance.now();currentVelocity=0;setTarget(0)};
  const pointerMove=(event:PointerEvent)=>{if(!dragging)return;const now=performance.now(),dx=event.clientX-startX,dt=Math.max(16,now-lastDragTime);offset=startOffset+dx;currentVelocity=(event.clientX-lastDragX)/(dt/1000);lastDragX=event.clientX;lastDragTime=now;if(Math.abs(dx)>5)showcaseDraggedRef.current=true;render()};
  const pointerEnd=(event:PointerEvent)=>{if(!dragging)return;dragging=false;viewport.classList.remove('is-dragging');if(viewport.hasPointerCapture(event.pointerId))viewport.releasePointerCapture(event.pointerId);setTimeout(()=>{showcaseDraggedRef.current=false},0)};
  viewport.addEventListener('mouseenter',enter);viewport.addEventListener('mouseleave',leave);viewport.addEventListener('pointerdown',pointerDown);viewport.addEventListener('pointermove',pointerMove);viewport.addEventListener('pointerup',pointerEnd);viewport.addEventListener('pointercancel',pointerEnd);
  const observer=new IntersectionObserver(entries=>{inView=entries[0]?.isIntersecting??false},{threshold:.25});observer.observe(viewport);
  const resizeObserver=new ResizeObserver(layout);resizeObserver.observe(viewport);slides.forEach(slide=>resizeObserver.observe(slide));layout();
  const tick=(now:number)=>{const dt=Math.min(.05,(now-last)/1000);last=now;const desired=!showcasePausedRef.current&&inView&&!hovered&&!dragging?-50:0;if(desired!==targetVelocity)setTarget(desired);if(!dragging){easeElapsed=Math.min(1.5,easeElapsed+dt);const p=easeElapsed/1.5,eased=1-Math.pow(1-p,3);currentVelocity=startVelocity+(targetVelocity-startVelocity)*eased;offset+=currentVelocity*dt;offset=mod(offset,totalWidth);render()}frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();viewport.removeEventListener('mouseenter',enter);viewport.removeEventListener('mouseleave',leave);viewport.removeEventListener('pointerdown',pointerDown);viewport.removeEventListener('pointermove',pointerMove);viewport.removeEventListener('pointerup',pointerEnd);viewport.removeEventListener('pointercancel',pointerEnd)};
 },[]);

 useEffect(()=>{
  const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setFiltersOpen(false);setSelected(null)}};
  addEventListener('keydown',close);return()=>removeEventListener('keydown',close);
 },[]);

 const toggle=(value:string,list:string[],setList:(next:string[])=>void)=>setList(list.includes(value)?list.filter(item=>item!==value):[...list,value]);
 const clear=()=>{setServices([]);setSpecialties([]);setBoroughs([])};
 const activeCount=services.length+specialties.length+boroughs.length;
 const filtered=useMemo(()=>{
  const results=caregivers.filter(person=>(!services.length||services.some(x=>person.services.includes(x)))&&(!specialties.length||specialties.some(x=>person.specialties.includes(x)))&&(!boroughs.length||boroughs.includes(person.borough)));
  return [...results].sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='neighborhood'?a.neighborhood.localeCompare(b.neighborhood):a.id-b.id);
 },[services,specialties,boroughs,sort]);
 const visible=filtered.slice(0,visibleLimit);
 useEffect(()=>{setVisibleLimit(6)},[services,specialties,boroughs,sort]);
 useEffect(()=>{const marker=loadMoreRef.current;if(!marker||visibleLimit>=filtered.length)return;const observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting)setVisibleLimit(limit=>Math.min(limit+3,filtered.length))},{rootMargin:'240px 0px'});observer.observe(marker);return()=>observer.disconnect()},[visibleLimit,filtered.length]);
 const toggleShowcase=()=>{const next=!showcasePausedRef.current;showcasePausedRef.current=next;setShowcasePaused(next)};
 const cycleCard=(id:number,direction:number)=>setCardSlides(current=>({...current,[id]:((current[id]??0)+direction+2)%2}));
 const chooseCategory=(kind:'service'|'specialty',value:string)=>{setServices(kind==='service'?[value]:[]);setSpecialties(kind==='specialty'?[value]:[]);setBoroughs([]);setTimeout(()=>document.querySelector('#caregiver-grid')?.scrollIntoView({behavior:'smooth'}),50)};

 return <div className="caregivers-page">
  <div className="promo">Now welcoming new dogs across New York City</div>
  <header className={`global-header catalog-header${scrolled?' scrolled':''}${menu?' menu-open':''}`}><div className="header-row"><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Open menu" aria-expanded={menu}><i/><i/></button><a className="global-logo" href="/" aria-label="Rainy Day Pets home"><DogLogo/></a><nav className={`main-nav${menu?' open':''}`}><a href="/find-care">Find Care</a><a href="/become-a-sitter">Become a Sitter</a><a href="/#standard">Our Standard</a><a href="/#matching">How It Works</a><a href="/caregivers" aria-current="page">Caregivers</a></nav><div className="header-icons"><a href="/find-care"><i>⌂</i><span>Looking for a sitter</span></a><a href="/become-a-sitter"><i>✣</i><span>Sign up to be a sitter</span></a></div></div></header>

  <main className="collection-main">
   <section className="collection-hero" aria-labelledby="collection-title"><div className="collection-hero-media"><img src="/images/caregiver-collection-hero.webp" alt="Two dogs relaxing in a thoughtfully furnished New York home" onLoad={event=>event.currentTarget.parentElement?.classList.add('is-loaded')}/></div><div className="collection-hero-shade"/><div className="collection-hero-copy"><p>RAINY DAY PETS</p><h1 id="collection-title">The Caregiver Collection</h1></div><a className="hero-campaign-cta" href="#care-campaign">Explore the Network</a></section>

   <section className="care-campaign" id="care-campaign" aria-label="Explore care categories"><div className="care-campaign-bg"><img src="/images/caregiver-brownstone.webp" alt="" loading="lazy" onLoad={event=>event.currentTarget.parentElement?.classList.add('is-loaded')}/></div><div className="care-campaign-wash"/>
    <nav className="care-category-row campaign-reveal" aria-label="Care categories">
     <CategoryCard label="City Walks" image="/images/caregiver-park-walk.jpg" onClick={()=>chooseCategory('service','Walking')}/>
     <CategoryCard label="Day Care" image="/images/sign-up-to-sit.avif" onClick={()=>chooseCategory('service','Day Care')}/>
     <CategoryCard label="Overnight Care" image="/images/caregiver-home-dog.jpeg" onClick={()=>chooseCategory('service','Overnight')}/>
     <CategoryCard label="Care at Home" image="/images/caregiver-city-dog.jpeg" onClick={()=>chooseCategory('service','Care in Your Home')}/>
     <CategoryCard label="Special Care" image="/images/looking-for-sitter.avif" onClick={()=>chooseCategory('specialty','Anxious Dogs')}/>
    </nav>
    <div className="care-campaign-copy campaign-reveal"><p>Every dog moves through the world differently. Rainy Day considers their temperament, routines, home life, and the kind of person who will make them feel understood.</p></div>
    <div className="care-showcase" ref={showcaseViewportRef} aria-label="Featured caregivers"><div className="care-showcase-track" ref={showcaseTrackRef}>{caregivers.slice(0,11).map(person=><button className="care-showcase-slide" key={person.id} onClick={()=>{if(!showcaseDraggedRef.current)setSelected(person)}}><img src={person.primary} alt={`${person.name}, ${person.neighborhood}`} loading="lazy"/><span>{person.name}<small>{person.neighborhood}</small></span></button>)}</div><button className="care-showcase-pause" onClick={toggleShowcase} aria-label={showcasePaused?'Play caregiver carousel':'Pause caregiver carousel'}>{showcasePaused?'▶':'Ⅱ'}</button></div>
   </section>

   <div className="collection-toolbar"><div className="toolbar-breadcrumb"><a href="/">Home</a><span>/</span><span>Caregivers</span></div><div className="toolbar-title">Caregivers <small>{filtered.length}</small>{activeCount>0&&<button onClick={clear}>Clear {activeCount}</button>}</div><div className="collection-toolbar-actions"><button className="filter-trigger" onClick={()=>setFiltersOpen(true)} aria-expanded={filtersOpen}>Filter &amp; Sort{activeCount>0&&<b>{activeCount}</b>}<span>＋</span></button></div></div>

   <section className="caregiver-grid" id="caregiver-grid" aria-live="polite">
    {visible.map((person,index)=><CaregiverCard key={person.id} person={person} index={index} alternate={cardSlides[person.id]===1} open={()=>setSelected(person)} cycle={direction=>cycleCard(person.id,direction)}/>)}
    {visible.length===0&&<div className="empty-collection"><h3>No exact match yet</h3><p>Clear a filter or tell us about your dog and we’ll make a personal recommendation.</p><a href="/find-care">Begin Your Request</a></div>}
   </section>
   <div className="collection-load-more" ref={loadMoreRef} aria-hidden="true"/>

   <section className="collection-editorial"><div className="collection-editorial-image"><img src="/images/caregiver-park-walk.jpg" alt="A trusted caregiver walking dogs through a New York park" loading="lazy"/></div><div><p>ONE NETWORK · ONE STANDARD</p><h2>You choose what feels right.<br/>We make sure the match is right.</h2><a href="/find-care">Request an Introduction</a></div></section>
  </main>

  <footer><div className="footer-logo">RAINY DAY PETS<small>Care that knows them by heart.</small></div><div><b>Explore</b><a href="/#standard">Our Standard</a><a href="/caregivers">Caregivers</a></div><div><b>Join</b><a href="/find-care">Looking for a sitter</a><a href="/become-a-sitter">Sign up to be a sitter</a></div><div><b>New York City</b><a href="mailto:hello@rainydaypets.com">hello@rainydaypets.com</a></div><small className="legal">© 2026 Rainy Day Pets</small></footer>

  <div className={`drawer-scrim${filtersOpen||selected?' open':''}`} onClick={()=>{setFiltersOpen(false);setSelected(null)}}/>
  <aside className={`filter-drawer${filtersOpen?' open':''}`} aria-hidden={!filtersOpen} aria-label="Filter caregivers"><div className="drawer-head"><h2>Filter &amp; Sort</h2><button onClick={()=>setFiltersOpen(false)} aria-label="Close filters">×</button></div><SortGroup value={sort} setValue={setSort}/><FilterGroup title="Borough" options={boroughOptions} selected={boroughs} toggle={value=>toggle(value,boroughs,setBoroughs)}/><FilterGroup title="Type of Care" options={serviceOptions} selected={services} toggle={value=>toggle(value,services,setServices)}/><FilterGroup title="Experience" options={specialtyOptions} selected={specialties} toggle={value=>toggle(value,specialties,setSpecialties)}/><div className="drawer-actions"><button onClick={clear}>Clear All</button><button onClick={()=>setFiltersOpen(false)}>View {filtered.length} Caregivers</button></div></aside>
  <aside className={`profile-drawer${selected?' open':''}`} aria-hidden={!selected} aria-label="Caregiver quick profile">{selected&&<><div className="profile-drawer-image"><img src={selected.primary} alt=""/></div><button className="profile-close" onClick={()=>setSelected(null)} aria-label="Close profile">×</button><div className="profile-drawer-content"><p>RAINY DAY CAREGIVER · {selected.neighborhood}</p><h2>{selected.name}</h2><p className="profile-bio">{selected.bio}</p><h3>Care</h3><p>{selected.services.join(' · ')}</p><h3>Experience</h3><p>{selected.specialties.join(' · ')}</p><a href={`/find-care?caregiver=${encodeURIComponent(selected.name)}`}>Request an Introduction</a></div></>}</aside>
 </div>
}

function FilterGroup({title,options,selected,toggle}:{title:string;options:string[];selected:string[];toggle:(value:string)=>void}){return <fieldset className="filter-group"><legend>{title}</legend>{options.map(option=><label key={option}><input type="checkbox" checked={selected.includes(option)} onChange={()=>toggle(option)}/><span>{option}</span><i>✓</i></label>)}</fieldset>}

function SortGroup({value,setValue}:{value:string;setValue:(value:string)=>void}){return <fieldset className="filter-group"><legend>Sort By</legend>{[['recommended','Recommended'],['name','Name'],['neighborhood','Neighborhood']].map(([id,label])=><label key={id}><input type="radio" name="caregiver-sort" checked={value===id} onChange={()=>setValue(id)}/><span>{label}</span><i>✓</i></label>)}</fieldset>}

function CategoryCard({label,image,onClick}:{label:string;image:string;onClick:()=>void}){return <button className="care-category-card" onClick={onClick}><span><img src={image} alt="" loading="lazy" onLoad={event=>event.currentTarget.parentElement?.classList.add('is-loaded')}/></span><b>{label}</b></button>}

function CaregiverCard({person,index,alternate,open,cycle}:{person:Caregiver;index:number;alternate:boolean;open:()=>void;cycle:(direction:number)=>void}){
 const[loaded,setLoaded]=useState(false);
 const[showLoader,setShowLoader]=useState(false);
 useEffect(()=>{if(loaded)return;const timer=setTimeout(()=>setShowLoader(true),250);return()=>clearTimeout(timer)},[loaded]);
 const settle=()=>{setLoaded(true);setShowLoader(false)};
 const register=(image:HTMLImageElement|null)=>{if(image?.complete)settle()};
 return <article className={`caregiver-card${alternate?' show-alternate':''}${loaded?' is-media-loaded':''}`} style={{'--reveal-delay':`${(index%3)*90}ms`} as React.CSSProperties}><div className="caregiver-image"><button className="caregiver-image-main" onClick={open} aria-label={`View ${person.name}'s profile`}>{showLoader&&!loaded&&<span className="image-loader"/>}<img ref={register} className="card-primary" src={person.primary} alt={`${person.name}, Rainy Day caregiver in ${person.neighborhood}`} loading={index<3?'eager':'lazy'} onLoad={settle} onError={settle}/><img className="card-alternate" src={person.alternate} alt="" loading="lazy"/><span className="quick-profile">Quick Profile</span></button><button className="card-image-arrow previous" onClick={()=>cycle(-1)} aria-label={`Previous image of ${person.name}`}>‹</button><button className="card-image-arrow next" onClick={()=>cycle(1)} aria-label={`Next image of ${person.name}`}>›</button></div><div className="caregiver-info"><button onClick={open}><h3>{person.name}</h3><p>{person.neighborhood} · {person.services.slice(0,2).join(' & ')}</p></button><button className="shortlist" aria-label={`Shortlist ${person.name}`}>♡</button><div className="caregiver-tags">{person.specialties.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div></div></article>
}
