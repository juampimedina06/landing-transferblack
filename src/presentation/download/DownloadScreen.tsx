import { useMemo, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import transferLogo from '../../assets/img/logo_transferblack_sinfodo.png';
import { APP_DOWNLOAD_LINKS, WHATSAPP_LINES } from '../landing/constants/landingData';
import { ROUTE_SEO } from '../seo/seoConfig';
import { usePageSeo } from '../seo/usePageSeo';
import { AppleStoreIcon, GooglePlayIcon } from './components/StoreIcons';
import { detectMobilePlatform, type MobilePlatform } from './utils/detectMobilePlatform';

interface StoreOption {
  platform: Exclude<MobilePlatform, 'other'>;
  href: string;
  /** Para quien es, en palabras de todos los dias. */
  audience: string;
  storeName: string;
  devices: string;
  Icon: ComponentType<{ className?: string }>;
}

const STORE_OPTIONS: readonly StoreOption[] = [
  {
    platform: 'android',
    href: APP_DOWNLOAD_LINKS.passengerAndroidUrl,
    audience: 'Si tenés Android',
    storeName: 'Google Play',
    devices: 'Samsung, Motorola, Xiaomi y otros celulares Android',
    Icon: GooglePlayIcon,
  },
  {
    platform: 'ios',
    href: APP_DOWNLOAD_LINKS.passengerIosUrl,
    audience: 'Si tenés iPhone',
    storeName: 'App Store',
    devices: 'iPhone y iPad de Apple',
    Icon: AppleStoreIcon,
  },
];

function StoreButton({ option, recommended }: { option: StoreOption; recommended: boolean }) {
  const { Icon } = option;

  return (
    <a
      href={option.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${option.audience}: descargar la app en ${option.storeName}`}
      className={`group relative flex w-full min-w-0 flex-col gap-4 rounded-3xl p-5 text-left transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-champagne-gold/60 sm:p-6 ${
        recommended
          ? 'tb-mineral-surface tb-mineral-surface-gold ring-2 ring-champagne-gold'
          : 'tb-mineral-surface ring-1 ring-charcoal hover:ring-champagne-gold/50'
      }`}
    >
      {recommended && (
        <span className="self-start rounded-full bg-champagne-gold px-3 py-1 text-sm font-bold text-obsidian">
          Recomendado para tu celular
        </span>
      )}

      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white sm:h-20 sm:w-20">
          <Icon className={`h-9 w-9 sm:h-11 sm:w-11 ${option.platform === 'ios' ? 'text-obsidian' : ''}`} />
        </span>
        <div className="min-w-0">
          <p className="text-xl font-bold text-platinum sm:text-2xl">{option.audience}</p>
          <p className="mt-1 text-base leading-snug text-ash sm:text-lg">{option.devices}</p>
        </div>
      </div>

      <span
        className={`flex min-h-[60px] items-center justify-center gap-2 rounded-full px-4 text-center text-[17px] font-bold sm:gap-3 sm:px-6 sm:text-xl ${
          recommended ? 'tb-btn-electrum' : 'tb-btn-rhodium-dark group-hover:border-champagne-gold/55'
        }`}
      >
        Descargar en {option.storeName}
        <ArrowRight className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
      </span>
    </a>
  );
}

/**
 * Pagina publica `/descargar`: un boton grande por tienda, con quien lo tiene
 * que usar escrito en criollo ("Si tenés iPhone") para que no haya dudas. Si
 * se abre desde un celular, se destaca y se pone primero la tienda que le toca.
 */
export default function DownloadScreen() {
  usePageSeo(ROUTE_SEO.download);

  const platform = useMemo(
    () =>
      typeof navigator === 'undefined'
        ? 'other'
        : detectMobilePlatform(navigator.userAgent, navigator.maxTouchPoints),
    [],
  );

  const options = useMemo(
    () =>
      platform === 'other'
        ? STORE_OPTIONS
        : [...STORE_OPTIONS].sort((a, b) => Number(b.platform === platform) - Number(a.platform === platform)),
    [platform],
  );

  const supportLine = WHATSAPP_LINES[0];

  return (
    <div className="min-h-screen bg-obsidian font-montserrat text-platinum">
      <header className="border-b border-dark-border px-4 py-4">
        <div className="mx-auto flex max-w-4xl items-center gap-3">
          <Link to="/" aria-label="Ir al inicio de Transfer Black" className="flex items-center gap-3">
            <img src={transferLogo} alt="" width={32} height={32} className="h-8 w-auto" />
            <span className="text-base font-bold tracking-wide">Transfer Black</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            Descargá la app de <span className="text-champagne-gold">Transfer Black</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ash sm:text-xl">
            Elegí el botón según tu celular. Es gratis y se instala en un minuto.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          {options.map((option) => (
            <StoreButton key={option.platform} option={option} recommended={option.platform === platform} />
          ))}
        </div>

        {supportLine && (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-dark-border px-5 py-6 text-center sm:mt-12">
            <p className="text-lg font-semibold">¿No sabés qué celular tenés?</p>
            <p className="text-base text-ash">Escribinos y te ayudamos a instalarla.</p>
            <a
              href={`https://wa.me/${supportLine.number}?text=${encodeURIComponent(
                'Hola, necesito ayuda para descargar la app de Transfer Black.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-base font-bold transition-all tb-btn-emerald"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp {supportLine.displayPhone}
            </a>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link to="/" className="text-base font-medium text-champagne-gold hover:underline">
            Volver a Transfer Black
          </Link>
        </div>
      </main>
    </div>
  );
}
