import React, { useEffect } from 'react';
import { ArrowDownToLine, ExternalLink, Smartphone } from 'lucide-react';

const APP_STORE = 'https://apps.apple.com/de/app/taxi-de/id481007071';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.sic.taxibutton&hl=de&gl=DE';
const DOWNLOAD_PATH = '/taxi-app';

function mobileStore() {
  const agent = navigator.userAgent;
  if (/Android/i.test(agent)) return { href: GOOGLE_PLAY, name: 'Google Play' };
  if (/iPad|iPhone|iPod/i.test(agent) || (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1)) {
    return { href: APP_STORE, name: 'App Store' };
  }
  return null;
}

function StoreLinks() {
  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={APP_STORE} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#151515] px-4 py-2 text-sm font-bold text-white hover:bg-[#353535] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a4c10]">
        App Store <ExternalLink size={14} aria-hidden="true" />
      </a>
      <a href={GOOGLE_PLAY} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#bcae9c] bg-white px-4 py-2 text-sm font-bold text-[#211912] hover:bg-[#f1e8dc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a4c10]">
        Google Play <ExternalLink size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function AppTaxiDe() {
  const store = mobileStore();
  return (
    <section id="taxi-de" aria-labelledby="taxi-de-title" className="scroll-mt-24 bg-[#f8f9fa] px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto grid max-w-6xl gap-5 rounded-2xl border border-[#e4d8c8] bg-[#fff9f0] p-5 text-[#231b14] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center md:gap-9 md:p-8">
        <div>
          <div className="mb-3 flex items-center gap-3 md:gap-4">
            <a href={store?.href ?? DOWNLOAD_PATH}
              aria-label={store ? `Taxi.de im ${store.name} öffnen` : 'Taxi.de herunterladen'}
              className="inline-flex shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a4c10]">
              <img src="/taxi-de-app-icon.webp" alt="" width={60} height={60} decoding="async" className="size-12 rounded-xl object-cover md:size-[60px]" />
            </a>
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-bold tracking-wider text-[#81460f] md:text-xs">FÜR IPHONE UND ANDROID</p>
              <h2 id="taxi-de-title" className="text-xl font-extrabold tracking-tight md:text-3xl">Jetzt auch auf Taxi.de</h2>
            </div>
          </div>
          <p className="mb-5 max-w-lg text-sm leading-relaxed text-[#57483b] md:text-base">AS Taxi und Mietwagen Service finden Sie jetzt auch in der Taxi.de-App.</p>
          <StoreLinks />
        </div>
        <a href={store?.href ?? DOWNLOAD_PATH}
          aria-label={store ? `Taxi.de im ${store.name} öffnen` : 'Taxi.de herunterladen: App Store oder Google Play auswählen'}
          className="group flex w-full max-w-60 items-center gap-3 rounded-xl border border-[#e4d8c8] bg-white p-3 text-[#211912] hover:border-[#ad651e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a4c10]">
          <img src="/taxi-de-download-qr.svg" alt="" width={100} height={100} loading="lazy" className="size-[100px] shrink-0" />
          <span className="flex flex-col gap-1">
            <ArrowDownToLine size={17} aria-hidden="true" className="text-[#81460f]" />
            <strong className="text-sm leading-snug">Scannen oder tippen</strong>
            <span className="text-xs leading-snug text-[#57483b]">Für iPhone &amp; Android</span>
          </span>
        </a>
      </div>
    </section>
  );
}

export function TaxiDeDownloadPage() {
  useEffect(() => {
    const store = mobileStore();
    if (store) window.location.replace(store.href);
  }, []);
  return (
    <main className="grid min-h-dvh place-items-center bg-[#151515] px-4 py-10">
      <section className="w-full max-w-lg rounded-2xl bg-[#fff9f0] p-6 text-[#231b14] sm:p-9" aria-labelledby="taxi-download-title">
        <Smartphone className="mb-4 text-[#81460f]" size={28} aria-hidden="true" />
        <h1 id="taxi-download-title" className="mb-2 text-3xl font-extrabold tracking-tight">Taxi.de herunterladen</h1>
        <p className="mb-6 text-[#57483b]">Wählen Sie den Store für Ihr Gerät.</p>
        <StoreLinks />
        <a href="/#taxi-de" className="mt-5 inline-block text-sm font-semibold text-[#81460f] underline">Zurück zu AS Mietwagen</a>
      </section>
    </main>
  );
}
