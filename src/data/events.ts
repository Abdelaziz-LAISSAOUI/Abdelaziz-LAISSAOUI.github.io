import algiersup from '../assets/hackathons/algiersup.jpg';
import dtf1 from '../assets/hackathons/deliver_the_future_yalidine.jpg';
import dtf2 from '../assets/hackathons/deliver_the_future_yalidine_2.jpg';
import devfest1 from '../assets/hackathons/devfest2024.jpg';
import devfest2 from '../assets/hackathons/devfest.jpg';
import ghack1 from '../assets/hackathons/ghack.jpg';
import ghack2 from '../assets/hackathons/ghack2.jpg';
import iwd from '../assets/hackathons/iwd.jpg';
import junction from '../assets/hackathons/junction.jpg';
import micro1 from '../assets/hackathons/micro_hack.jpg';
import micro2 from '../assets/hackathons/micro_hack_2.jpg';
import type { Event } from './types';

const GDG = 'https://gdgalgiers.dev/';

/** Language-neutral event data; `result` is filled in per locale. */
export const baseEvents: Omit<Event, 'result'>[] = [
  { date: '11/2025', name: 'Deliver the Future', href: 'https://www.instagram.com/deliver.the.future/', organiser: 'Yalidine', organiserHref: 'https://yalidine-express.com.dz/', place: 2, images: [dtf1, dtf2] },
  { date: '10/2024', name: 'DevFest Algiers 2024', organiser: 'GDG Algiers', organiserHref: GDG, images: [devfest1, devfest2] },
  { date: '03/2024', name: 'GHack Algiers', href: 'https://www.linkedin.com/posts/abdelaziz-laissaoui-4426b9253_ugcPost-7170887111032688640-ewxX/', organiser: 'GDG Algiers', organiserHref: GDG, place: 1, images: [ghack1, ghack2] },
  { date: '10/2023', name: 'Junction x Algiers', href: 'https://www.instagram.com/p/CyEkTPMIRrp/', organiser: 'CELEC USTHB', organiserHref: 'https://www.linkedin.com/company/celecusthb/', images: [junction] },
  { date: '03/2023', name: 'MicroHack', href: 'https://www.linkedin.com/posts/abdelaziz-laissaoui-4426b9253_first-experiences-are-always-the-one-we-share-7041909766733885441-gik8/', organiser: 'Micro Club', organiserHref: 'https://www.microclub.info/', images: [micro1, micro2] },
  { date: '03/2023', name: "IWD'23 Algiers", href: 'https://gdg.community.dev/events/details/google-gdg-algiers-presents-iwd23-algiers/', organiser: 'GDG Algiers', organiserHref: GDG, images: [iwd] },
  { date: '02/2023', name: 'Hack.INI 2k23 CTF', href: 'https://github.com/Shellmates/HackINI-2k23-public', organiser: 'Shellmates', organiserHref: 'https://www.shellmates.club/', images: [] },
  { date: '10/2022', name: 'GDG Algiers CTF', href: 'https://gdgalgiers.dev/events/gdg-algiers-ctf', organiser: 'GDG Algiers', organiserHref: GDG, images: [] },
  { date: '03/2022', name: "Algiers'UP", organiser: 'ETIC Club', organiserHref: 'https://www.etic-club.com/', images: [algiersup] },
];

export function eventsFor(results: { 1: string; 2: string }): Event[] {
  return baseEvents.map((e) => ({ ...e, result: e.place ? results[e.place] : undefined }));
}
