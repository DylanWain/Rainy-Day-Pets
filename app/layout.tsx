import type { Metadata } from 'next';import './globals.css';import './microzoom.css';
export const metadata:Metadata={title:'Rainy Day Pets | Private, Personalized Pet Care in New York',description:'A curated network of thoroughly vetted pet caregivers, thoughtfully matched to your dog.',openGraph:{title:'Rainy Day Pets',description:'Care that knows your dog by heart.',type:'website'}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
