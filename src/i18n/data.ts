import type { Locale } from './ui';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  detailedDescription: string;
  features: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export interface TestimonialItem {
  name: string;
  text: string;
  rating: number;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface AboutValue {
  icon: string;
  title: string;
  desc: string;
}

const services: Record<Locale, ServiceItem[]> = {
  cs: [
    {
      id: 'lighting', icon: '💡', title: 'Chytré osvětlení',
      description: 'Automatické řízení světel podle denního světla a přítomnosti osob.',
      detailedDescription: 'Automatizované řízení světel podle denního světla, přítomnosti osob a osobních preferencí. Nastavte si scény pro různé situace – práce, relax, večeře, film. Podporujeme systémy Loxone, KNX, Philips Hue a další.',
      features: ['Automatické stmívání', 'Scény a nálady', 'Ovládání hlasem', 'Úspora až 40 % energie'],
    },
    {
      id: 'security', icon: '🔒', title: 'Zabezpečení & kamery',
      description: 'IP kamery, senzory pohybu a vzdálený přístup přes mobil.',
      detailedDescription: 'Komplexní zabezpečovací systém s IP kamerami, pohybovými senzory, detektory kouře a vzdáleným přístupem přes mobilní aplikaci. Okamžité notifikace a napojení na bezpečnostní službu.',
      features: ['IP kamery s nočním viděním', 'Pohybové senzory', 'Vzdálený přístup', 'Napojení na PCO'],
    },
    {
      id: 'heating', icon: '🌡️', title: 'Vytápění & klimatizace',
      description: 'Inteligentní termostaty a zónové řízení teploty v každém pokoji.',
      detailedDescription: 'Inteligentní termostaty, které se učí vašim zvyklostem. Zónové řízení teploty v každé místnosti. Integrace s tepelnými čerpadly, podlahovým vytápěním a klimatizací.',
      features: ['Zónové řízení teploty', 'Učící se termostaty', 'Úspora až 30 %', 'Vzdálené ovládání'],
    },
    {
      id: 'multimedia', icon: '🎵', title: 'Multimédia & audio',
      description: 'Multi-room audio, domácí kino a centrální ovládání médií.',
      detailedDescription: 'Multi-room audio systémy, domácí kino, distribuce videa a centrální ovládání všech médií. Sonos, Denon HEOS či profesionální embedded řešení.',
      features: ['Multi-room audio', 'Domácí kino', 'Distribuce videa', 'Hlasové ovládání'],
    },
    {
      id: 'energy', icon: '⚡', title: 'Energetický management',
      description: 'Monitoring spotřeby, fotovoltaika a inteligentní řízení odběru.',
      detailedDescription: 'Monitoring a optimalizace spotřeby energie v reálném čase. Integrace fotovoltaiky, bateriových úložišť a inteligentní řízení odběru pro maximální úsporu.',
      features: ['Real-time monitoring', 'Integrace fotovoltaiky', 'Bateriová úložiště', 'Smart grid ready'],
    },
    {
      id: 'automation', icon: '🏠', title: 'Kompletní automatizace',
      description: 'Žaluzie, brány, zavlažování – vše z jedné aplikace.',
      detailedDescription: 'Centrální ovládání žaluzií, bran, zavlažování, bazénové techniky a všech smart zařízení z jedné aplikace nebo hlasem přes Google/Alexa/Siri.',
      features: ['Motorizované žaluzie', 'Automatická brána', 'Chytré zavlažování', 'Hlasové asistenty'],
    },
  ],
  sk: [
    {
      id: 'lighting', icon: '💡', title: 'Inteligentné osvetlenie',
      description: 'Automatické riadenie svetiel podľa denného svetla a prítomnosti osôb.',
      detailedDescription: 'Automatizované riadenie svetiel podľa denného svetla, prítomnosti osôb a osobných preferencií. Nastavte si scény pre rôzne situácie – práca, relax, večera, film. Podporujeme systémy Loxone, KNX, Philips Hue a ďalšie.',
      features: ['Automatické stmievanie', 'Scény a nálady', 'Ovládanie hlasom', 'Úspora až 40 % energie'],
    },
    {
      id: 'security', icon: '🔒', title: 'Zabezpečenie & kamery',
      description: 'IP kamery, pohybové senzory a vzdialený prístup cez mobil.',
      detailedDescription: 'Komplexný zabezpečovací systém s IP kamerami, pohybovými senzormi, detektormi dymu a vzdialeným prístupom cez mobilnú aplikáciu. Okamžité notifikácie a napojenie na bezpečnostnú službu.',
      features: ['IP kamery s nočným videním', 'Pohybové senzory', 'Vzdialený prístup', 'Napojenie na PCO'],
    },
    {
      id: 'heating', icon: '🌡️', title: 'Kúrenie & klimatizácia',
      description: 'Inteligentné termostaty a zónové riadenie teploty v každej miestnosti.',
      detailedDescription: 'Inteligentné termostaty, ktoré sa učia vašim zvykom. Zónové riadenie teploty v každej miestnosti. Integrácia s tepelnými čerpadlami, podlahovým kúrením a klimatizáciou.',
      features: ['Zónové riadenie teploty', 'Učiace sa termostaty', 'Úspora až 30 %', 'Vzdialené ovládanie'],
    },
    {
      id: 'multimedia', icon: '🎵', title: 'Multimédiá & audio',
      description: 'Multi-room audio, domáce kino a centrálne ovládanie médií.',
      detailedDescription: 'Multi-room audio systémy, domáce kino, distribúcia videa a centrálne ovládanie všetkých médií. Sonos, Denon HEOS, či profesionálne embedded riešenia.',
      features: ['Multi-room audio', 'Domáce kino', 'Distribúcia videa', 'Hlasové ovládanie'],
    },
    {
      id: 'energy', icon: '⚡', title: 'Energetický manažment',
      description: 'Monitoring spotreby, fotovoltika a inteligentné riadenie odberu.',
      detailedDescription: 'Monitoring a optimalizácia spotreby energie v reálnom čase. Integrácia fotovoltiky, batériových úložísk a inteligentné riadenie odberu pre maximálnu úsporu.',
      features: ['Real-time monitoring', 'Integrácia fotovoltiky', 'Batériové úložiská', 'Smart grid ready'],
    },
    {
      id: 'automation', icon: '🏠', title: 'Kompletná automatizácia',
      description: 'Žalúzie, brány, zavlažovanie – všetko z jednej aplikácie.',
      detailedDescription: 'Centrálne ovládanie žalúzií, brán, zavlažovania, bazénovej techniky a všetkých smart zariadení z jednej aplikácie alebo hlasom cez Google/Alexa/Siri.',
      features: ['Motorizované žalúzie', 'Automatická brána', 'Smart zavlažovanie', 'Hlasové asistenty'],
    },
  ],
  en: [
    {
      id: 'lighting', icon: '💡', title: 'Smart Lighting',
      description: 'Automated light control based on daylight and occupancy.',
      detailedDescription: 'Automated light control based on daylight, occupancy, and personal preferences. Set scenes for different situations – work, relax, dinner, movie. We support Loxone, KNX, Philips Hue, and more.',
      features: ['Automatic dimming', 'Scenes & moods', 'Voice control', 'Up to 40% energy savings'],
    },
    {
      id: 'security', icon: '🔒', title: 'Security & Cameras',
      description: 'IP cameras, motion sensors, and remote mobile access.',
      detailedDescription: 'Comprehensive security system with IP cameras, motion sensors, smoke detectors, and remote access via mobile app. Instant notifications and connection to monitoring services.',
      features: ['Night vision IP cameras', 'Motion sensors', 'Remote access', 'Monitoring service'],
    },
    {
      id: 'heating', icon: '🌡️', title: 'Heating & Air Conditioning',
      description: 'Smart thermostats and zone temperature control in every room.',
      detailedDescription: 'Smart thermostats that learn your habits. Zone temperature control in every room. Integration with heat pumps, underfloor heating, and air conditioning.',
      features: ['Zone temperature control', 'Learning thermostats', 'Up to 30% savings', 'Remote control'],
    },
    {
      id: 'multimedia', icon: '🎵', title: 'Multimedia & Audio',
      description: 'Multi-room audio, home cinema, and central media control.',
      detailedDescription: 'Multi-room audio systems, home cinema, video distribution, and central control of all media. Sonos, Denon HEOS, or professional embedded solutions.',
      features: ['Multi-room audio', 'Home cinema', 'Video distribution', 'Voice control'],
    },
    {
      id: 'energy', icon: '⚡', title: 'Energy Management',
      description: 'Consumption monitoring, photovoltaics, and smart load management.',
      detailedDescription: 'Real-time energy consumption monitoring and optimization. Integration of photovoltaics, battery storage, and intelligent load management for maximum savings.',
      features: ['Real-time monitoring', 'Photovoltaic integration', 'Battery storage', 'Smart grid ready'],
    },
    {
      id: 'automation', icon: '🏠', title: 'Complete Automation',
      description: 'Blinds, gates, irrigation – all from one app.',
      detailedDescription: 'Central control of blinds, gates, irrigation, pool technology, and all smart devices from one app or voice via Google/Alexa/Siri.',
      features: ['Motorized blinds', 'Automatic gates', 'Smart irrigation', 'Voice assistants'],
    },
  ],
};

const projects: Record<Locale, ProjectItem[]> = {
  cs: [
    { title: 'Rodinný dům, Brno', category: 'Kompletní automatizace', description: 'Komplexní smart home realizace rodinného domu – osvětlení, vytápění, zabezpečení a multiroom audio.', tags: ['Loxone', 'KNX', 'Sonos'] },
    { title: 'Penthouse, Praha', category: 'Osvětlení & multimédia', description: 'Luxusní penthouse s inteligentním osvětlením, domácím kinem a automatizovanými žaluziemi.', tags: ['DALI', 'Control4', 'Lutron'] },
    { title: 'Novostavba, Ostrava', category: 'Energetický management', description: 'Energeticky úsporný dům s fotovoltaikou, bateriovým úložištěm a inteligentním řízením spotřeby.', tags: ['Fotovoltaika', 'Baterie', 'Smart Grid'] },
    { title: 'Vila, Olomouc', category: 'Zabezpečení', description: 'Kompletní zabezpečovací systém s IP kamerami, přístupovým systémem a napojením na PCO.', tags: ['IP kamery', 'Přístupový systém', 'PCO'] },
    { title: 'Byt, Brno', category: 'Osvětlení & vytápění', description: 'Rekonstrukce bytu s inteligentními termostaty a automatizovaným osvětlením v každé místnosti.', tags: ['Loxone', 'Zónové vytápění', 'LED'] },
    { title: 'Kanceláře, Plzeň', category: 'Komerční automatizace', description: 'Smart office řešení s řízením osvětlení, klimatizace a přístupovým systémem pro 200+ zaměstnanců.', tags: ['KNX', 'BMS', 'Přístupový systém'] },
  ],
  sk: [
    { title: 'Rodinný dom, Brno', category: 'Kompletná automatizácia', description: 'Komplexná smart home realizácia rodinného domu – osvetlenie, kúrenie, zabezpečenie a multiroom audio.', tags: ['Loxone', 'KNX', 'Sonos'] },
    { title: 'Penthouse, Praha', category: 'Osvetlenie & multimédiá', description: 'Luxusný penthouse s inteligentným osvetlením, domácim kinom a automatizovanými žalúziami.', tags: ['DALI', 'Control4', 'Lutron'] },
    { title: 'Novostavba, Ostrava', category: 'Energetický manažment', description: 'Energeticky úsporný dom s fotovoltaikou, batériovým úložiskom a inteligentným riadením spotreby.', tags: ['Fotovoltaika', 'Batérie', 'Smart Grid'] },
    { title: 'Vila, Olomouc', category: 'Zabezpečenie', description: 'Kompletný zabezpečovací systém s IP kamerami, prístupovým systémom a napojením na PCO.', tags: ['IP kamery', 'Prístupový systém', 'PCO'] },
    { title: 'Byt, Brno', category: 'Osvetlenie & kúrenie', description: 'Rekonštrukcia bytu s inteligentnými termostatmi a automatizovaným osvetlením v každej miestnosti.', tags: ['Loxone', 'Zónové kúrenie', 'LED'] },
    { title: 'Kancelárie, Plzeň', category: 'Komerčná automatizácia', description: 'Smart office riešenie s riadením osvetlenia, klimatizácie a prístupovým systémom pre 200+ zamestnancov.', tags: ['KNX', 'BMS', 'Prístupový systém'] },
  ],
  en: [
    { title: 'Family House, Brno', category: 'Complete Automation', description: 'Comprehensive smart home installation – lighting, heating, security, and multi-room audio.', tags: ['Loxone', 'KNX', 'Sonos'] },
    { title: 'Penthouse, Prague', category: 'Lighting & Multimedia', description: 'Luxury penthouse with intelligent lighting, home cinema, and automated blinds.', tags: ['DALI', 'Control4', 'Lutron'] },
    { title: 'New Build, Ostrava', category: 'Energy Management', description: 'Energy-efficient home with photovoltaics, battery storage, and smart consumption management.', tags: ['Photovoltaics', 'Batteries', 'Smart Grid'] },
    { title: 'Villa, Olomouc', category: 'Security', description: 'Complete security system with IP cameras, access control, and professional monitoring.', tags: ['IP Cameras', 'Access Control', 'Monitoring'] },
    { title: 'Apartment, Brno', category: 'Lighting & Heating', description: 'Apartment renovation with smart thermostats and automated lighting in every room.', tags: ['Loxone', 'Zone Heating', 'LED'] },
    { title: 'Office Space, Plzeň', category: 'Commercial Automation', description: 'Smart office solution with lighting, HVAC, and access system for 200+ employees.', tags: ['KNX', 'BMS', 'Access Control'] },
  ],
};

const testimonials: Record<Locale, TestimonialItem[]> = {
  cs: [
    { name: 'Jan Novák, Brno', text: 'Naprosto profesionální přístup od začátku do konce. Náš dům je nyní o generaci napřed. Ovládání osvětlení a vytápění z telefonu je fantastické.', rating: 5 },
    { name: 'Marie Dvořáková, Praha', text: 'Konečně mám domov, který se skutečně přizpůsobí mým potřebám. Automatické scény a zabezpečení mi dávají naprostý klid.', rating: 5 },
    { name: 'Petr Svoboda, Ostrava', text: 'Úspora energie o 35 % za první rok. Inteligentní řízení vytápění a fotovoltaiky se vyplatilo okamžitě. Doporučuji HOMIQ Systems každému.', rating: 5 },
  ],
  sk: [
    { name: 'Ján Novák, Bratislava', text: 'Absolútne profesionálny prístup od začiatku do konca. Náš dom je teraz o generáciu vpred. Ovládanie osvetlenia a kúrenia z telefónu je fantastické.', rating: 5 },
    { name: 'Mária Dvořáková, Košice', text: 'Konečne mám domov, ktorý sa skutočne prispôsobí mojim potrebám. Automatické scény a zabezpečenie mi dávajú absolútny pokoj.', rating: 5 },
    { name: 'Peter Sloboda, Žilina', text: 'Úspora energie o 35 % za prvý rok. Inteligentné riadenie kúrenia a fotovoltiky sa vyplatilo okamžite. Odporúčam HOMIQ Systems každému.', rating: 5 },
  ],
  en: [
    { name: 'Jan Novak, Brno', text: 'Absolutely professional approach from start to finish. Our home is now a generation ahead. Controlling lighting and heating from the phone is fantastic.', rating: 5 },
    { name: 'Marie Dvorakova, Prague', text: 'Finally I have a home that truly adapts to my needs. Automatic scenes and security give me complete peace of mind.', rating: 5 },
    { name: 'Petr Svoboda, Ostrava', text: '35% energy savings in the first year. Smart heating and photovoltaic management paid off immediately. I recommend HOMIQ Systems to everyone.', rating: 5 },
  ],
};

const howItWorks: Record<Locale, HowItWorksStep[]> = {
  cs: [
    { number: '01', title: 'Konzultace', description: 'Zjistíme vaše potřeby, zmapujeme prostor a probereme možnosti. Bez závazků a zdarma.' },
    { number: '02', title: 'Návrh', description: 'Vytvoříme detailní projekt se specifikací technologií, rozpočtem a harmonogramem realizace.' },
    { number: '03', title: 'Realizace', description: 'Profesionální instalace našimi zkušenými techniky. Čistá práce, dodržení termínů a precizní provedení.' },
    { number: '04', title: 'Podpora', description: 'Nepřetržitá technická podpora, pravidelná údržba systémů a aktualizace dle nových technologií.' },
  ],
  sk: [
    { number: '01', title: 'Konzultácia', description: 'Zistíme vaše potreby, zmapujeme priestor a preberieme možnosti. Bez záväzkov a zadarmo.' },
    { number: '02', title: 'Návrh', description: 'Vytvoríme detailný projekt so špecifikáciou technológií, rozpočtom a harmonogramom realizácie.' },
    { number: '03', title: 'Realizácia', description: 'Profesionálna inštalácia našimi skúsenými technikmi. Čistá práca, dodržanie termínov a precízne prevedenie.' },
    { number: '04', title: 'Podpora', description: 'Nepretržitá technická podpora, pravidelná údržba systémov a aktualizácie podľa nových technológií.' },
  ],
  en: [
    { number: '01', title: 'Consultation', description: 'We learn your needs, survey the space, and discuss options. No obligations, completely free.' },
    { number: '02', title: 'Design', description: 'We create a detailed project with technology specs, budget, and implementation timeline.' },
    { number: '03', title: 'Installation', description: 'Professional installation by our experienced technicians. Clean work, on schedule, precise execution.' },
    { number: '04', title: 'Support', description: 'Ongoing technical support, regular system maintenance, and updates with the latest technologies.' },
  ],
};

const aboutValues: Record<Locale, AboutValue[]> = {
  cs: [
    { icon: '🎯', title: 'Kvalita', desc: 'Používáme jen ověřené technologie a komponenty. Na každou realizaci poskytujeme záruku.' },
    { icon: '🤝', title: 'Individuální přístup', desc: 'Každý projekt navrhujeme na míru podle potřeb a rozpočtu klienta.' },
    { icon: '🔧', title: 'Servis & podpora', desc: 'Poskytujeme nepřetržitou technickou podporu a pravidelný servis systémů.' },
  ],
  sk: [
    { icon: '🎯', title: 'Kvalita', desc: 'Používame len overené technológie a komponenty. Na každú realizáciu poskytujeme záruku.' },
    { icon: '🤝', title: 'Individuálny prístup', desc: 'Každý projekt navrhujeme na mieru podľa potrieb a rozpočtu klienta.' },
    { icon: '🔧', title: 'Servis & podpora', desc: 'Poskytujeme nepretržitú technickú podporu a pravidelný servis systémov.' },
  ],
  en: [
    { icon: '🎯', title: 'Quality', desc: 'We use only proven technologies and components. Every installation comes with a warranty.' },
    { icon: '🤝', title: 'Individual Approach', desc: 'Every project is designed to fit the client\'s specific needs and budget.' },
    { icon: '🔧', title: 'Service & Support', desc: 'We provide ongoing technical support and regular system maintenance.' },
  ],
};

export function getServices(locale: Locale) { return services[locale]; }
export function getProjects(locale: Locale) { return projects[locale]; }
export function getTestimonials(locale: Locale) { return testimonials[locale]; }
export function getHowItWorks(locale: Locale) { return howItWorks[locale]; }
export function getAboutValues(locale: Locale) { return aboutValues[locale]; }
