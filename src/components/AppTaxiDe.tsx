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

function StoreLinks({ dark = false }: { dark?: boolean }) {
  const base = 'inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed922d]';
  const appleStyle = dark ? 'border-[#585858] bg-[#242424] text-[#fafafa] hover:border-[#ffae55] hover:bg-[#302b26]' : 'border-transparent bg-[#151515] text-white hover:bg-[#353535]';
  const googleStyle = dark ? appleStyle : 'border-[#bcae9c] bg-white text-[#211912] hover:bg-[#f1e8dc]';
  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={APP_STORE} className={base + " " + appleStyle}>
        App Store <ExternalLink size={14} aria-hidden="true" />
      </a>
      <a href={GOOGLE_PLAY} className={base + " " + googleStyle}>
        Google Play <ExternalLink size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function AppTaxiDe() {
  const store = mobileStore();
  return (
    <section id="taxi-de" aria-labelledby="taxi-de-title" className="mt-6 scroll-mt-24 border-t border-[#454545] pt-5 sm:mt-8 sm:pt-7">
      <div className="grid min-w-0 gap-4 text-white sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
        <div>
          <div className="mb-3 flex items-center gap-3 md:gap-4">
            <a href={store?.href ?? DOWNLOAD_PATH}
              aria-label={store ? `Taxi.de im ${store.name} öffnen` : 'Taxi.de herunterladen'}
              className="inline-flex shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed922d]">
              <img src="/taxi-de-app-icon.webp" alt="" width={60} height={60} decoding="async" className="size-12 rounded-xl object-cover md:size-[60px]" />
            </a>
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-bold tracking-wider text-[#ffae55] md:text-xs">FÜR IPHONE UND ANDROID</p>
              <h2 id="taxi-de-title" className="text-xl font-extrabold tracking-tight md:text-3xl">Jetzt auch auf Taxi.de</h2>
            </div>
          </div>
          <p className="mb-5 max-w-lg text-sm leading-relaxed text-[#cfc8c0] md:text-base">AS Taxi und Mietwagen Service finden Sie jetzt auch in der Taxi.de-App.</p>
          <StoreLinks dark />
        </div>
        <a href={store?.href ?? DOWNLOAD_PATH}
          aria-label={store ? `Taxi.de im ${store.name} öffnen` : 'Taxi.de herunterladen: App Store oder Google Play auswählen'}
          className="group flex w-full items-center gap-3 rounded-xl border border-[#484848] bg-[#1f1f1f] p-3 text-white hover:border-[#ffae55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed922d] sm:w-56">
          <img src="/taxi-de-download-qr.svg" alt="" width={88} height={88} loading="lazy" className="size-[88px] shrink-0 rounded-sm" />
          <span className="flex flex-col gap-1">
            <ArrowDownToLine size={17} aria-hidden="true" className="text-[#ffae55]" />
            <strong className="text-sm leading-snug">Scannen oder tippen</strong>
            <span className="text-xs leading-snug text-[#cfc8c0]">Für iPhone &amp; Android</span>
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
