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
  slug: string;
  title: string;
  category: string;
  description: string;
  detailedDescription: string;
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
      detailedDescription: 'Automatizované řízení světel podle denního světla, přítomnosti osob a osobních preferencí. Nastavte si scény pro různé situace – práce, relax, večeře, film. Vše řízené přes Home Assistant s podporou Zigbee, Philips Hue a dalších.',
      features: ['Automatické stmívání', 'Scény a nálady', 'Ovládání hlasem', 'Úspora energie až 40 %'],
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
      detailedDescription: 'Multi-room audio systémy, domácí kino, distribuce videa a centrální ovládání všech médií. Sonos, Denon HEOS či jiné systémy integrované přes Home Assistant.',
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
      detailedDescription: 'Centrální ovládání žaluzií, bran, zavlažování, bazénové techniky a všech smart zařízení z Home Assistant aplikace nebo hlasem přes Google/Alexa/Siri.',
      features: ['Motorizované žaluzie', 'Automatická brána', 'Chytré zavlažování', 'Hlasové asistenty'],
    },
  ],
  sk: [
    {
      id: 'lighting', icon: '💡', title: 'Inteligentné osvetlenie',
      description: 'Automatické riadenie svetiel podľa denného svetla a prítomnosti osôb.',
      detailedDescription: 'Automatizované riadenie svetiel podľa denného svetla, prítomnosti osôb a osobných preferencií. Nastavte si scény pre rôzne situácie – práca, relax, večera, film. Všetko riadené cez Home Assistant s podporou Zigbee, Philips Hue a ďalších.',
      features: ['Automatické stmievanie', 'Scény a nálady', 'Ovládanie hlasom', 'Úspora energie až 40 %'],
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
      detailedDescription: 'Multi-room audio systémy, domáce kino, distribúcia videa a centrálne ovládanie všetkých médií. Sonos, Denon HEOS, či iné systémy integrované cez Home Assistant.',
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
      detailedDescription: 'Centrálne ovládanie žalúzií, brán, zavlažovania, bazénovej techniky a všetkých smart zariadení z Home Assistant aplikácie alebo hlasom cez Google/Alexa/Siri.',
      features: ['Motorizované žalúzie', 'Automatická brána', 'Smart zavlažovanie', 'Hlasové asistenty'],
    },
  ],
  en: [
    {
      id: 'lighting', icon: '💡', title: 'Smart Lighting',
      description: 'Automated light control based on daylight and occupancy.',
      detailedDescription: 'Automated light control based on daylight, occupancy, and personal preferences. Set scenes for different situations – work, relax, dinner, movie. All managed through Home Assistant with Zigbee, Philips Hue, and more.',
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
      detailedDescription: 'Multi-room audio systems, home cinema, video distribution, and central control of all media. Sonos, Denon HEOS, or other systems integrated through Home Assistant.',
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
      detailedDescription: 'Central control of blinds, gates, irrigation, pool technology, and all smart devices from the Home Assistant app or voice via Google/Alexa/Siri.',
      features: ['Motorized blinds', 'Automatic gates', 'Smart irrigation', 'Voice assistants'],
    },
  ],
};

const projects: Record<Locale, ProjectItem[]> = {
  cs: [
    { slug: 'demo-home-assistant', title: 'Demo: Chytrá domácnost s Home Assistant', category: 'Ukázka', description: 'Naše demo prostředí – kompletní smart home řešení postavené na Home Assistant. Osvětlení, senzory, automatizace a hlasové ovládání.', detailedDescription: 'Naše demo prostředí představuje kompletní smart home řešení postavené na platformě Home Assistant. Zahrnuje chytré osvětlení řízené přes Zigbee, pohybové a teplotní senzory, automatizační scénáře v Node-RED a hlasové ovládání přes Google Home. Celý systém běží lokálně na Home Assistant serveru bez závislosti na cloudu. Demo slouží jako ukázka možností pro potenciální klienty a je neustále rozšiřováno o nové integrace a funkce.', tags: ['Home Assistant', 'Zigbee', 'Matter', 'Node-RED'] },
  ],
  sk: [
    { slug: 'demo-home-assistant', title: 'Demo: Inteligentná domácnosť s Home Assistant', category: 'Ukážka', description: 'Naše demo prostredie – kompletné smart home riešenie postavené na Home Assistant. Osvetlenie, senzory, automatizácia a hlasové ovládanie.', detailedDescription: 'Naše demo prostredie predstavuje kompletné smart home riešenie postavené na platforme Home Assistant. Zahŕňa inteligentné osvetlenie riadené cez Zigbee, pohybové a teplotné senzory, automatizačné scenáre v Node-RED a hlasové ovládanie cez Google Home. Celý systém beží lokálne na Home Assistant serveri bez závislosti na cloude. Demo slúži ako ukážka možností pre potenciálnych klientov a je neustále rozširované o nové integrácie a funkcie.', tags: ['Home Assistant', 'Zigbee', 'Matter', 'Node-RED'] },
  ],
  en: [
    { slug: 'demo-home-assistant', title: 'Demo: Smart Home with Home Assistant', category: 'Showcase', description: 'Our demo environment – a complete smart home solution built on Home Assistant. Lighting, sensors, automation, and voice control.', detailedDescription: 'Our demo environment showcases a complete smart home solution built on the Home Assistant platform. It includes smart lighting controlled via Zigbee, motion and temperature sensors, automation scenarios in Node-RED, and voice control through Google Home. The entire system runs locally on a Home Assistant server with no cloud dependency. The demo serves as a showcase of possibilities for potential clients and is continuously expanded with new integrations and features.', tags: ['Home Assistant', 'Zigbee', 'Matter', 'Node-RED'] },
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
    { number: '01', title: 'Úvod. konzultace', description: 'Setkáme se u vás doma nebo online. Probereme váš životní styl, identifikujeme prostory k automatizaci a vysvětlíme možnosti bez technického žargonu.' },
    { number: '02', title: 'Návrh řešení', description: 'Připravíme návrh řešení přesně na míru vašemu domovu. Detailní plán systému, optimální zařízení v rámci rozpočtu a transparentní cenová kalkulace.' },
    { number: '03', title: 'Instalace', description: 'Profesionální instalace s minimálním zásahem do interiéru. Certifikované komponenty, čistota během realizace a otestování každé funkce před předáním.' },
    { number: '04', title: 'Zaškolení', description: 'Po dokončení vás prakticky zaškolíme – ukážeme všechny funkce celé rodině, nastavíme systém podle vašich zvyklostí a poskytneme přístupné návody.' },
    { number: '05', title: 'Podpora', description: 'Nezapomínáme na vás ani potom. Záruční servis, technická podpora a pomoc s rozšířením systému v budoucnosti.' },
  ],
  sk: [
    { number: '01', title: 'Úvod. konzultácia', description: 'Stretneme sa priamo u vás doma alebo online. Diskutujeme o vašom životnom štýle, identifikujeme priestory na automatizáciu a vysvetlíme možnosti bez technického žargónu.' },
    { number: '02', title: 'Návrh riešenia', description: 'Pripravíme návrh riešenia presne na mieru vášmu domovu. Detailný plán systému, optimálne zariadenia v rámci rozpočtu a transparentná cenová kalkulácia.' },
    { number: '03', title: 'Inštalácia', description: 'Profesionálna inštalácia s minimálnym zásahom do interiéru. Certifikované komponenty, čistota počas realizácie a otestovanie každej funkcie pred odovzdaním.' },
    { number: '04', title: 'Zaškolenie', description: 'Po dokončení vás prakticky zaškolíme – ukážeme všetky funkcie celej rodine, nastavíme systém podľa vašich zvykov a poskytneme prístupné návody.' },
    { number: '05', title: 'Podpora', description: 'Nezabúdame na vás ani potom. Záručný servis, technická podpora a pomoc s rozšírením systému v budúcnosti.' },
  ],
  en: [
    { number: '01', title: 'Consultation', description: 'We meet at your home or online. We discuss your lifestyle, identify spaces for automation, and explain options without technical jargon.' },
    { number: '02', title: 'Solution Design', description: 'We prepare a tailored solution for your home. A detailed system plan, optimal devices within your budget, and a transparent price quote.' },
    { number: '03', title: 'Installation', description: 'Professional installation with minimal impact on your interior. Certified components, cleanliness during the work, and every function tested before handover.' },
    { number: '04', title: 'Training', description: 'After completion, we train you hands-on – we show all functions to the whole family, configure the system to your habits, and provide easy-to-follow guides.' },
    { number: '05', title: 'Support', description: 'We don\'t forget about you afterwards. Warranty service, technical support, and help with expanding your system in the future.' },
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

export interface FaqItem {
  question: string;
  answer: string;
  category: 'general' | 'installation' | 'price' | 'security';
}

const faq: Record<Locale, FaqItem[]> = {
  cs: [
    // Obecné
    { category: 'general', question: 'Co je smart home a jak funguje?', answer: 'Smart home (chytrá domácnost) je systém propojených zařízení, která automatizují a zjednodušují ovládání vašeho domu. Pomocí senzorů, aktuátorů a centrální řídicí jednotky lze automaticky řídit osvětlení, vytápění, zabezpečení, multimédia a další. Vše ovládáte z mobilní aplikace, hlasem nebo se systém přizpůsobí automaticky podle vašich návyků.' },
    { category: 'general', question: 'Pro koho je smart home vhodný?', answer: 'Smart home je vhodný pro každého – od mladých rodin po seniory. Rodiny ocení automatizaci a úsporu energie, senioři bezpečnostní funkce a pohodlné ovládání. Řešení přizpůsobíme vašim potřebám, ať jde o novostavbu, rekonstrukci nebo stávající byt.' },
    { category: 'general', question: 'Musím mít nový dům nebo byt na smart home?', answer: 'Ne, smart home lze nainstalovat i do stávajících domů a bytů. Využíváme bezdrátové technologie jako Zigbee, Z-Wave a Wi-Fi, které nevyžadují stavební úpravy. U novostaveb můžeme navíc integrovat kabelové systémy pro maximální spolehlivost.' },
    { category: 'general', question: 'Jaké funkce mohu automatizovat?', answer: 'Automatizovat můžete prakticky cokoli: osvětlení, vytápění a klimatizaci, zabezpečení a kamery, žaluzie a stínění, multimédia a audio, energetický management, zavlažování zahrady, ovládání garážových vrat a mnoho dalšího. Systém přizpůsobíme přesně vašim potřebám.' },
    { category: 'general', question: 'Potřebuji na ovládání speciální zařízení?', answer: 'Ne, smart home můžete ovládat z běžného smartphonu nebo tabletu pomocí aplikace. Kromě toho podporujeme hlasové ovládání přes Google Home a Apple HomeKit. Volitelně můžeme nainstalovat i nástěnné dotykové panely nebo klasické tlačítka.' },
    // Instalace
    { category: 'installation', question: 'Jak dlouho trvá instalace smart home?', answer: 'Doba instalace závisí na rozsahu projektu. Základní řešení pro byt (osvětlení a několik senzorů) zvládneme za 1–2 dny. Kompletní automatizace rodinného domu obvykle trvá 1–3 týdny včetně programování a nastavení scén.' },
    { category: 'installation', question: 'Musím při instalaci bourat nebo rekonstruovat?', answer: 'Ve většině případů ne. Bezdrátové technologie (Zigbee, Z-Wave, Wi-Fi) umožňují instalaci bez zásahů do zdí. U novostaveb doporučujeme kabelové řešení, které plánujeme už ve fázi projektu. Při rekonstrukci můžeme kombinovat oba přístupy.' },
    { category: 'installation', question: 'Mohu smart home rozšiřovat postupně?', answer: 'Ano, to je jedna z hlavních výhod. Můžete začít se základním řešením (např. chytré osvětlení) a postupně přidávat zabezpečení, vytápění, multimédia a další. Systém navrhujeme modulárně, takže rozšíření je jednoduché a nevyžaduje přepracování.' },
    { category: 'installation', question: 'Jaké technologie a protokoly používáte?', answer: 'Pracujeme s ověřenými technologiemi: Zigbee, Z-Wave, Matter, MQTT, Modbus a Wi-Fi. Jako centrální platformu často využíváme Home Assistant nebo Node-RED. Podporujeme ekosystémy Google Home, Apple HomeKit a audio systémy Sonos. Technologie volíme podle potřeb konkrétního projektu.' },
    // Cena a údržba
    { category: 'price', question: 'Kolik stojí smart home řešení?', answer: 'Cena závisí na rozsahu a úrovni automatizace. Základní řešení pro byt začíná přibližně od 50 000 Kč, standardní automatizace rodinného domu se pohybuje od 150 000 do 400 000 Kč, prémiová řešení mohou přesáhnout 500 000 Kč. Pro přesný odhad využijte naši kalkulačku nebo nás kontaktujte pro bezplatnou konzultaci.' },
    { category: 'price', question: 'Jsou s provozem smart home spojené pravidelné náklady?', answer: 'Provozní náklady jsou minimální. Chytrá zařízení mají nízkou spotřebu energie. Většina funkcí běží lokálně bez placených cloudových služeb. Naopak, díky inteligentnímu řízení vytápění a osvětlení obvykle ušetříte 15–30 % na energiích.' },
    { category: 'price', question: 'Jak je to se zárukou a servisem?', answer: 'Na všechna zařízení poskytujeme standardní záruku. Nabízíme také servisní smlouvy s pravidelnou kontrolou a vzdálenou podporou. V případě poruchy jsme schopni většinu problémů vyřešit vzdáleně, případně zajistíme osobní servis.' },
    { category: 'price', question: 'Ušetřím díky smart home na energiích?', answer: 'Ano, inteligentní řízení vytápění, klimatizace a osvětlení obvykle přináší úsporu 15–30 % nákladů na energie. Systém automaticky vypíná zařízení v neobsazených místnostech, optimalizuje teplotu podle rozvrhu a může řídit i fotovoltaiku a bateriové úložiště.' },
    // Bezpečnost a soukromí
    { category: 'security', question: 'Jsou moje data v bezpečí?', answer: 'Ano, bezpečnost dat je naší prioritou. Používáme šifrovanou komunikaci, lokální zpracování dat (bez závislosti na cloudu) a pravidelné aktualizace firmware. Vaše data zůstávají ve vašem domě a nejsou sdílena s třetími stranami.' },
    { category: 'security', question: 'Co se stane při výpadku internetu?', answer: 'Smart home funguje i bez internetu. Všechny základní funkce (osvětlení, vytápění, zabezpečení) běží lokálně na domácím serveru. Při výpadku internetu pouze ztratíte vzdálený přístup z mobilu a hlasové ovládání, ale automatizace pokračuje bez omezení.' },
    { category: 'security', question: 'Může někdo hacknout můj chytrý domov?', answer: 'Riziko minimalizujeme profesionální konfigurací: oddělená IoT síť, silné šifrování, pravidelné aktualizace a vyřazení výchozích hesel. Používáme lokální zpracování místo cloudu, což výrazně snižuje útočnou plochu. Na přání nastavíme i dvoufaktorové ověření.' },
  ],
  sk: [
    // Obecné
    { category: 'general', question: 'Čo je smart home a ako funguje?', answer: 'Smart home (inteligentná domácnosť) je systém prepojených zariadení, ktoré automatizujú a zjednodušujú ovládanie vášho domu. Pomocou senzorov, aktuátorov a centrálnej riadiacej jednotky je možné automaticky riadiť osvetlenie, vykurovanie, zabezpečenie, multimédiá a ďalšie. Všetko ovládate z mobilnej aplikácie, hlasom alebo sa systém prispôsobí automaticky podľa vašich návykov.' },
    { category: 'general', question: 'Pre koho je smart home vhodný?', answer: 'Smart home je vhodný pre každého – od mladých rodín po seniorov. Rodiny ocenia automatizáciu a úsporu energie, seniori bezpečnostné funkcie a pohodlné ovládanie. Riešenie prispôsobíme vašim potrebám, či už ide o novostavbu, rekonštrukciu alebo existujúci byt.' },
    { category: 'general', question: 'Musím mať nový dom alebo byt na smart home?', answer: 'Nie, smart home je možné nainštalovať aj do existujúcich domov a bytov. Využívame bezdrôtové technológie ako Zigbee, Z-Wave a Wi-Fi, ktoré nevyžadujú stavebné úpravy. Pri novostavbách vieme navyše integrovať káblové systémy pre maximálnu spoľahlivosť.' },
    { category: 'general', question: 'Aké funkcie môžem automatizovať?', answer: 'Automatizovať môžete prakticky čokoľvek: osvetlenie, vykurovanie a klimatizáciu, zabezpečenie a kamery, žalúzie a tienenie, multimédiá a audio, energetický manažment, zavlažovanie záhrady, ovládanie garážových brán a mnoho ďalšieho. Systém prispôsobíme presne vašim potrebám.' },
    { category: 'general', question: 'Potrebujem na ovládanie špeciálne zariadenie?', answer: 'Nie, smart home môžete ovládať z bežného smartfónu alebo tabletu pomocou aplikácie. Okrem toho podporujeme hlasové ovládanie cez Google Home a Apple HomeKit. Voliteľne vieme nainštalovať aj nástenné dotykové panely alebo klasické tlačidlá.' },
    // Inštalácia
    { category: 'installation', question: 'Ako dlho trvá inštalácia smart home?', answer: 'Doba inštalácie závisí od rozsahu projektu. Základné riešenie pre byt (osvetlenie a niekoľko senzorov) zvládneme za 1–2 dni. Kompletná automatizácia rodinného domu zvyčajne trvá 1–3 týždne vrátane programovania a nastavenia scén.' },
    { category: 'installation', question: 'Musím pri inštalácii búrať alebo rekonštruovať?', answer: 'Vo väčšine prípadov nie. Bezdrôtové technológie (Zigbee, Z-Wave, Wi-Fi) umožňujú inštaláciu bez zásahov do stien. Pri novostavbách odporúčame káblové riešenie, ktoré plánujeme už vo fáze projektu. Pri rekonštrukcii vieme kombinovať oba prístupy.' },
    { category: 'installation', question: 'Môžem smart home rozširovať postupne?', answer: 'Áno, to je jedna z hlavných výhod. Môžete začať so základným riešením (napr. inteligentné osvetlenie) a postupne pridávať zabezpečenie, vykurovanie, multimédiá a ďalšie. Systém navrhujeme modulárne, takže rozšírenie je jednoduché a nevyžaduje prepracovanie.' },
    { category: 'installation', question: 'Aké technológie a protokoly používate?', answer: 'Pracujeme s overenými technológiami: Zigbee, Z-Wave, Matter, MQTT, Modbus a Wi-Fi. Ako centrálnu platformu často využívame Home Assistant alebo Node-RED. Podporujeme ekosystémy Google Home, Apple HomeKit a audio systémy Sonos. Technológie volíme podľa potrieb konkrétneho projektu.' },
    // Cena a údržba
    { category: 'price', question: 'Koľko stojí smart home riešenie?', answer: 'Cena závisí od rozsahu a úrovne automatizácie. Základné riešenie pre byt začína približne od 50 000 Kč, štandardná automatizácia rodinného domu sa pohybuje od 150 000 do 400 000 Kč, prémiové riešenia môžu presiahnuť 500 000 Kč. Pre presný odhad využite našu kalkulačku alebo nás kontaktujte pre bezplatnú konzultáciu.' },
    { category: 'price', question: 'Sú s prevádzkou smart home spojené pravidelné náklady?', answer: 'Prevádzkové náklady sú minimálne. Inteligentné zariadenia majú nízku spotrebu energie. Väčšina funkcií beží lokálne bez platených cloudových služieb. Naopak, vďaka inteligentnému riadeniu vykurovania a osvetlenia zvyčajne ušetríte 15–30 % na energiách.' },
    { category: 'price', question: 'Ako je to so zárukou a servisom?', answer: 'Na všetky zariadenia poskytujeme štandardnú záruku. Ponúkame tiež servisné zmluvy s pravidelnou kontrolou a vzdialenou podporou. V prípade poruchy sme schopní väčšinu problémov vyriešiť na diaľku, prípadne zabezpečíme osobný servis.' },
    { category: 'price', question: 'Ušetrím vďaka smart home na energiách?', answer: 'Áno, inteligentné riadenie vykurovania, klimatizácie a osvetlenia zvyčajne prináša úsporu 15–30 % nákladov na energie. Systém automaticky vypína zariadenia v neobsadených miestnostiach, optimalizuje teplotu podľa rozvrhu a môže riadiť aj fotovoltaiku a batériové úložisko.' },
    // Bezpečnosť a súkromie
    { category: 'security', question: 'Sú moje dáta v bezpečí?', answer: 'Áno, bezpečnosť dát je našou prioritou. Používame šifrovanú komunikáciu, lokálne spracovanie dát (bez závislosti na cloude) a pravidelné aktualizácie firmvéru. Vaše dáta zostávajú vo vašom dome a nie sú zdieľané s tretími stranami.' },
    { category: 'security', question: 'Čo sa stane pri výpadku internetu?', answer: 'Smart home funguje aj bez internetu. Všetky základné funkcie (osvetlenie, vykurovanie, zabezpečenie) bežia lokálne na domácom serveri. Pri výpadku internetu iba stratíte vzdialený prístup z mobilu a hlasové ovládanie, ale automatizácia pokračuje bez obmedzení.' },
    { category: 'security', question: 'Môže niekto hacknúť môj inteligentný domov?', answer: 'Riziko minimalizujeme profesionálnou konfiguráciou: oddelená IoT sieť, silné šifrovanie, pravidelné aktualizácie a vyradenie predvolených hesiel. Používame lokálne spracovanie namiesto cloudu, čo výrazne znižuje útočnú plochu. Na prianie nastavíme aj dvojfaktorové overenie.' },
  ],
  en: [
    // General
    { category: 'general', question: 'What is a smart home and how does it work?', answer: 'A smart home is a system of interconnected devices that automate and simplify the control of your home. Using sensors, actuators, and a central control unit, you can automatically manage lighting, heating, security, multimedia, and more. Everything is controlled via a mobile app, voice commands, or the system adapts automatically based on your habits.' },
    { category: 'general', question: 'Who is a smart home suitable for?', answer: 'A smart home is suitable for everyone — from young families to seniors. Families appreciate automation and energy savings, while seniors benefit from security features and convenient control. We tailor the solution to your needs, whether it\'s a new build, renovation, or existing apartment.' },
    { category: 'general', question: 'Do I need a new house or apartment for a smart home?', answer: 'No, a smart home can be installed in existing houses and apartments. We use wireless technologies like Zigbee, Z-Wave, and Wi-Fi that don\'t require construction work. For new builds, we can also integrate wired systems for maximum reliability.' },
    { category: 'general', question: 'What functions can I automate?', answer: 'You can automate virtually anything: lighting, heating and air conditioning, security and cameras, blinds and shading, multimedia and audio, energy management, garden irrigation, garage door control, and much more. We customize the system precisely to your needs.' },
    { category: 'general', question: 'Do I need a special device for control?', answer: 'No, you can control your smart home from a regular smartphone or tablet using an app. We also support voice control via Google Home and Apple HomeKit. Optionally, we can install wall-mounted touch panels or traditional buttons.' },
    // Installation
    { category: 'installation', question: 'How long does smart home installation take?', answer: 'Installation time depends on the scope of the project. A basic solution for an apartment (lighting and a few sensors) takes 1–2 days. Complete automation of a family house typically takes 1–3 weeks, including programming and scene setup.' },
    { category: 'installation', question: 'Do I need to demolish or renovate during installation?', answer: 'In most cases, no. Wireless technologies (Zigbee, Z-Wave, Wi-Fi) allow installation without any wall modifications. For new builds, we recommend wired solutions that we plan during the design phase. During renovations, we can combine both approaches.' },
    { category: 'installation', question: 'Can I expand my smart home gradually?', answer: 'Yes, that\'s one of the main advantages. You can start with a basic solution (e.g., smart lighting) and gradually add security, heating, multimedia, and more. We design the system modularly, so expansion is simple and doesn\'t require reworking the existing setup.' },
    { category: 'installation', question: 'What technologies and protocols do you use?', answer: 'We work with proven technologies: Zigbee, Z-Wave, Matter, MQTT, Modbus, and Wi-Fi. We often use Home Assistant or Node-RED as the central platform. We support Google Home, Apple HomeKit ecosystems and Sonos audio systems. We choose technologies based on the specific project\'s needs.' },
    // Pricing & Maintenance
    { category: 'price', question: 'How much does a smart home solution cost?', answer: 'The price depends on the scope and level of automation. Basic apartment solutions start from approximately 50,000 CZK, standard home automation ranges from 150,000 to 400,000 CZK, and premium solutions can exceed 500,000 CZK. For an accurate estimate, use our calculator or contact us for a free consultation.' },
    { category: 'price', question: 'Are there ongoing costs with a smart home?', answer: 'Operating costs are minimal. Smart devices have low power consumption. Most functions run locally without paid cloud services. In fact, thanks to intelligent heating and lighting management, you typically save 15–30% on energy costs.' },
    { category: 'price', question: 'What about warranty and service?', answer: 'We provide a standard warranty on all devices. We also offer service contracts with regular maintenance and remote support. In case of a malfunction, we can resolve most issues remotely, or we\'ll arrange an on-site visit.' },
    { category: 'price', question: 'Will I save on energy with a smart home?', answer: 'Yes, intelligent control of heating, air conditioning, and lighting typically saves 15–30% on energy costs. The system automatically turns off devices in unoccupied rooms, optimizes temperature based on schedules, and can manage photovoltaics and battery storage.' },
    // Security & Privacy
    { category: 'security', question: 'Is my data safe?', answer: 'Yes, data security is our priority. We use encrypted communication, local data processing (no cloud dependency), and regular firmware updates. Your data stays in your home and is not shared with third parties.' },
    { category: 'security', question: 'What happens during an internet outage?', answer: 'Your smart home works even without internet. All basic functions (lighting, heating, security) run locally on a home server. During an internet outage, you only lose remote access from your phone and voice control, but automation continues without restriction.' },
    { category: 'security', question: 'Can someone hack my smart home?', answer: 'We minimize this risk through professional configuration: a separate IoT network, strong encryption, regular updates, and removal of default passwords. We use local processing instead of cloud, which significantly reduces the attack surface. On request, we can also set up two-factor authentication.' },
  ],
};

export function getServices(locale: Locale) { return services[locale]; }
export function getServiceBySlug(locale: Locale, slug: string) { return services[locale].find(s => s.id === slug); }
export function getProjects(locale: Locale) { return projects[locale]; }
export function getProjectBySlug(locale: Locale, slug: string) { return projects[locale].find(p => p.slug === slug); }
export function getTestimonials(locale: Locale) { return testimonials[locale]; }
export function getHowItWorks(locale: Locale) { return howItWorks[locale]; }
export function getAboutValues(locale: Locale) { return aboutValues[locale]; }
export function getFaq(locale: Locale) { return faq[locale]; }
