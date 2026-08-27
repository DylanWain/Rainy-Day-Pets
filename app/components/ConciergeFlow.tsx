'use client';

import {FormEvent,useEffect,useState} from 'react';

type Mode='care'|'sitter';
type Fields=Record<string,string>;

const careSteps=[
 {eyebrow:'A private introduction',title:'First, tell us a little about yourself.',copy:'We begin every care relationship with a real conversation—not an automatic assignment.',fields:[['name','Your name'],['email','Email address'],['phone','Phone number'],['neighborhood','Your neighborhood']]},
 {eyebrow:'Your dog',title:'Who will we have the pleasure of meeting?',copy:'A few details help us begin thinking about the right kind of care and the right person.',fields:[['dogName',"Your dog’s name"],['dogDetails','Breed, age, and anything we should know']],options:['Walks','Day care','Overnight care','Care in your home']},
 {eyebrow:'The conversation',title:'When would you like to speak?',copy:'A member of our team will learn your routines, answer questions, and guide the introduction process.',fields:[['availability','A few times that work for you'],['notes','Anything else you’d like us to know']]}
];

const sitterSteps=[
 {eyebrow:'An introduction',title:'Exceptional care begins with exceptional people.',copy:'Tell us where you are and how we can reach you. Every prospective caregiver begins with a personal conversation.',fields:[['name','Your name'],['email','Email address'],['phone','Phone number'],['neighborhood','Your neighborhood']]},
 {eyebrow:'Your experience',title:'Tell us about the care you give.',copy:'We are looking for judgment, warmth, and the kind of attention that dogs remember.',fields:[['experience','Years of dog-care experience'],['careBackground','A few words about your experience']],options:['Walks','Day care','Overnight care','Care in your home']},
 {eyebrow:'The conversation',title:'Let’s begin the interview process.',copy:'Our selection process includes two conversations, references, and a thoughtful introduction before any match is made.',fields:[['availability','A few times for an initial conversation'],['notes','Anything else we should know']]}
];

function DogLogo(){return <><span className="logo-dog logo-dog-left" aria-hidden="true"/><span className="global-logo-type">RAINY DAY PETS<small>PRIVATE PET CARE</small></span><span className="logo-dog logo-dog-right" aria-hidden="true"/></>}

export default function ConciergeFlow({mode}:{mode:Mode}){
 const steps=mode==='care'?careSteps:sitterSteps;
 const isCare=mode==='care';
 const[menu,setMenu]=useState(false);const[scrolled,setScrolled]=useState(false);const[step,setStep]=useState(0);const[fields,setFields]=useState<Fields>({});const[service,setService]=useState('');const[complete,setComplete]=useState(false);
 useEffect(()=>{const update=()=>setScrolled(scrollY>19);update();addEventListener('scroll',update,{passive:true});return()=>removeEventListener('scroll',update)},[]);
 const update=(key:string,value:string)=>setFields(current=>({...current,[key]:value}));
 const valid=()=>steps[step].fields.filter(([key])=>key!=='notes'&&key!=='careBackground').every(([key])=>fields[key]?.trim())&&(step!==1||!steps[step].options||!!service);
 const submit=(event:FormEvent)=>{event.preventDefault();if(!valid())return;if(step<steps.length-1){setStep(step+1);window.scrollTo({top:0,behavior:'smooth'});return}setComplete(true);window.scrollTo({top:0,behavior:'smooth'})};
 const art=isCare?'/images/looking-for-sitter.avif':'/images/sign-up-to-sit.avif';
 return <div className={`concierge-page concierge-${mode}`}>
  <div className="promo">Now welcoming new dogs across New York City</div>
  <header className={`global-header concierge-header${scrolled?' scrolled':''}${menu?' menu-open':''}`}><div className="header-row"><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Open menu" aria-expanded={menu}><i/><i/></button><a className="global-logo" href="/" aria-label="Rainy Day Pets home"><DogLogo/></a><nav className={`main-nav${menu?' open':''}`}><a href="/find-care">Find Care</a><a href="/become-a-sitter">Become a Sitter</a><a href="/#standard">Our Standard</a><a href="/#matching">How It Works</a><a href="/caregivers">Caregivers</a></nav><div className="header-icons"><a href="/find-care"><i>⌂</i><span>Looking for a sitter</span></a><a href="/become-a-sitter"><i>✣</i><span>Sign up to be a sitter</span></a></div></div></header>
  <main className="concierge-main">
   <aside className="concierge-art" aria-hidden="true"><img src={art} alt=""/><div className="concierge-art-wash"/><div className="concierge-art-copy"><p>RAINY DAY PETS</p><h1>{isCare?'Care that begins with knowing.':'A thoughtful standard of care.'}</h1></div></aside>
   <section className="concierge-form-wrap" aria-live="polite">
    {!complete?<form className="concierge-form" onSubmit={submit}>
      <div className="form-topline"><a href="/caregivers">{isCare?'Explore caregivers':'Our standard'}</a><span>0{step+1} / 0{steps.length}</span></div>
      <div className="form-progress" aria-hidden="true"><i style={{width:`${((step+1)/steps.length)*100}%`}}/></div>
      <div className="form-stage" key={step}><p className="form-eyebrow">{steps[step].eyebrow}</p><h2>{steps[step].title}</h2><p className="form-intro">{steps[step].copy}</p><div className="form-fields">{steps[step].fields.map(([key,label])=><label className="form-field" key={key}><span>{label}</span>{key==='notes'||key==='careBackground'?<textarea value={fields[key]??''} onChange={event=>update(key,event.target.value)} rows={3}/>:<input value={fields[key]??''} onChange={event=>update(key,event.target.value)} required={key!=='notes'&&key!=='careBackground'} type={key==='email'?'email':key==='phone'?'tel':'text'}/>}</label>)}</div>{steps[step].options&&<div className="form-option-grid" aria-label="Care services">{steps[step].options.map(option=><button type="button" className={service===option?' selected':''} onClick={()=>setService(option)} key={option}>{option}</button>)}</div>}</div>
      <div className="form-actions">{step>0?<button type="button" className="form-back" onClick={()=>setStep(step-1)}>Back</button>:<span/>}<button className="form-next" type="submit">{step===steps.length-1?(isCare?'Request my consultation':'Introduce yourself'):'Continue'} <b>→</b></button></div>
    </form>:<div className="concierge-complete"><p className="form-eyebrow">Thank you</p><h2>{isCare?'We’ll be in touch shortly.':'We look forward to meeting you.'}</h2><p>{isCare?'We’ll arrange a consultation to understand your dog, then make a considered introduction to a caregiver.':'Our team will review your introduction and invite you to the first conversation if there is a fit.'}</p><ol>{(isCare?['A personal consultation','A considered caregiver introduction','A meet-and-greet for everyone','Care begins by mutual agreement']:['A first conversation','A deeper second interview','References and screening','A meet-and-greet before every match']).map((item,index)=><li key={item}><span>0{index+1}</span>{item}</li>)}</ol><a className="form-next" href="/">Return home <b>→</b></a></div>}
   </section>
  </main>
 </div>;
}
