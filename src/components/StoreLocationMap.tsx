/// <reference types="google.maps" />
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ArrowUpRight, Compass, MapPin, RefreshCw} from 'lucide-react';
import {STOREFRONT_IMAGE, STORE_INFO} from '../data/storeData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

// Broad regional starting view before the live Places API (New) lookup resolves the store coordinates
const INITIAL_TURKEY_MED_CENTER: google.maps.LatLngLiteral = {
  lat: 37.0,
  lng: 32.3,
};

interface ResolvedStorePlace {
  displayName: string;
  formattedAddress: string;
  position: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

function toLatLngLiteral(
  location: google.maps.LatLng | google.maps.LatLngLiteral
): google.maps.LatLngLiteral {
  if (typeof location.lat === 'function' && typeof location.lng === 'function') {
    return {lat: location.lat(), lng: location.lng()};
  }
  return {
    lat: Number(location.lat),
    lng: Number(location.lng),
  };
}

function isQuotaError(error: unknown): boolean {
  if (!error) return false;
  const text =
    error instanceof Error
      ? `${error.name} ${error.message}`
      : typeof error === 'object'
        ? JSON.stringify(error)
        : String(error);
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('OverQuotaMapError') ||
    text.includes('QuotaExceeded')
  );
}

function StoreMapCanvas() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedStorePlace | null>(null);
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [searchStatus, setSearchStatus] = useState<'idle' | 'loading' | 'ready' | 'empty' | 'error'>(
    'idle'
  );
  const [retryNonce, setRetryNonce] = useState(0);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedStorePlace | null>;
  } | null>(null);

  const requestKey = `${STORE_INFO.placesQuery}#${retryNonce}`;

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    setSearchStatus('loading');

    const runLookup = async (): Promise<ResolvedStorePlace | null> => {
      const fields = ['displayName', 'formattedAddress', 'location', 'googleMapsURI'];
      const primaryResponse = await placesLib.Place.searchByText({
        textQuery: STORE_INFO.placesQuery,
        fields,
        language: 'tr',
        region: 'TR',
        maxResultCount: 1,
      });

      let matched = primaryResponse.places?.[0];

      if (!matched?.location) {
        const addressFallback = await placesLib.Place.searchByText({
          textQuery: STORE_INFO.fullAddress,
          fields,
          language: 'tr',
          region: 'TR',
          maxResultCount: 1,
        });
        matched = addressFallback.places?.[0];
      }

      if (!matched?.location) {
        return null;
      }

      return {
        displayName: matched.displayName || STORE_INFO.brandName,
        formattedAddress: matched.formattedAddress || STORE_INFO.fullAddress,
        position: toLatLngLiteral(matched.location),
        googleMapsURI: matched.googleMapsURI || STORE_INFO.googleMapsShareUrl,
      };
    };

    let activePromise: Promise<ResolvedStorePlace | null>;
    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      activePromise = runLookup();
      inFlightRef.current = {key: requestKey, promise: activePromise};
    }

    activePromise
      .then((place) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (place) {
          setResolvedPlace(place);
          setSearchStatus('ready');
          setInfoWindowOpen(true);
        } else {
          setSearchStatus('empty');
        }
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(error)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, requestKey]);

  const resolvedLat = resolvedPlace?.position.lat ?? null;
  const resolvedLng = resolvedPlace?.position.lng ?? null;

  useEffect(() => {
    if (!map || resolvedLat === null || resolvedLng === null) return;
    map.panTo({lat: resolvedLat, lng: resolvedLng});
    map.setZoom(17);
  }, [map, resolvedLat, resolvedLng]);

  const handleRecenter = useCallback(() => {
    if (!map || resolvedLat === null || resolvedLng === null) return;
    map.panTo({lat: resolvedLat, lng: resolvedLng});
    map.setZoom(17);
    setInfoWindowOpen(true);
  }, [map, resolvedLat, resolvedLng]);

  const handleRetry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    inFlightRef.current = null;
    setRetryNonce((prev) => prev + 1);
  }, []);

  if (apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-full min-h-[440px] flex-col items-center justify-center gap-4 bg-[#EFF2F6] p-8 text-center">
        <MapPin className="h-8 w-8 text-[#1B3A5C]" aria-hidden="true" />
        <div className="max-w-sm">
          <p className="font-display text-2xl font-semibold text-[#16212C]">
            Harita şu anda yüklenemedi
          </p>
          <p className="mt-2 text-sm text-[#516072]">{STORE_INFO.fullAddress}</p>
        </div>
        <a
          href={STORE_INFO.googleMapsShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1B3A5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142C47]"
        >
          <span>Google Haritalar&apos;da Aç</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[440px] w-full lg:h-full lg:min-h-[500px]">
      <GoogleMap
        defaultCenter={INITIAL_TURKEY_MED_CENTER}
        defaultZoom={7}
        mapId="DEMO_MAP_ID"
        mapTypeId={mapTypeId}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        {resolvedPlace && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={resolvedPlace.position}
              title={resolvedPlace.displayName}
              onClick={() => setInfoWindowOpen((prev) => !prev)}
            >
              <Pin background="#1B3A5C" borderColor="#142C47" glyphColor="#FFFFFF" scale={1.15} />
            </AdvancedMarker>

            {infoWindowOpen && marker && (
              <InfoWindow
                anchor={marker}
                onCloseClick={() => setInfoWindowOpen(false)}
                maxWidth={300}
              >
                <div className="flex items-start gap-3 p-1 font-sans text-[#16212C]">
                  <img
                    src={STOREFRONT_IMAGE.src}
                    alt={STOREFRONT_IMAGE.alt}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-md border border-[#E2E6EC] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold leading-snug text-[#16212C]">
                      {STORE_INFO.brandName}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#516072]">
                      {STORE_INFO.fullAddress}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[#16212C] tabular-nums">
                      {STORE_INFO.phoneDisplay}
                    </p>
                    <a
                      href={STORE_INFO.googleMapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1B3A5C] underline underline-offset-2 hover:text-[#142C47]"
                    >
                      <span>Yol Tarifi Al</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>

      {/* Map view & recenter controls */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Harita görünümü"
          className="inline-flex rounded-md border border-[#E2E6EC] bg-white/95 p-0.5 shadow-sm backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={() => setMapTypeId('roadmap')}
            className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mapTypeId === 'roadmap'
                ? 'bg-[#1B3A5C] text-white'
                : 'text-[#516072] hover:text-[#16212C]'
            }`}
          >
            Harita
          </button>
          <button
            type="button"
            onClick={() => setMapTypeId('hybrid')}
            className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mapTypeId === 'hybrid'
                ? 'bg-[#1B3A5C] text-white'
                : 'text-[#516072] hover:text-[#16212C]'
            }`}
          >
            Uydu
          </button>
        </div>

        {resolvedPlace && (
          <button
            type="button"
            onClick={handleRecenter}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E6EC] bg-white/95 px-3 py-2 text-xs font-medium text-[#16212C] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#EFF2F6] whitespace-nowrap shrink-0"
          >
            <Compass className="h-3.5 w-3.5 text-[#1B3A5C]" aria-hidden="true" />
            <span>Mağazaya Odaklan</span>
          </button>
        )}
      </div>

      {/* Status overlay when resolving or if lookup fails */}
      {searchStatus === 'loading' && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-md border border-[#E2E6EC] bg-white/95 px-3.5 py-2 text-xs font-medium text-[#516072] shadow-sm">
          Mağaza konumu doğrulanıyor...
        </div>
      )}

      {(searchStatus === 'error' || searchStatus === 'empty') && (
        <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#E2E6EC] bg-white/95 px-4 py-3 text-xs text-[#16212C] shadow-sm sm:right-auto">
          <span>Konum işareti alınamadı. Doğrudan Google Haritalar üzerinden açabilirsiniz.</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1 rounded border border-[#E2E6EC] px-2.5 py-1.5 font-medium text-[#16212C] hover:bg-[#EFF2F6]"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              <span>Tekrar Dene</span>
            </button>
            <a
              href={STORE_INFO.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded bg-[#1B3A5C] px-2.5 py-1.5 font-semibold text-white hover:bg-[#142C47]"
            >
              <span>Haritada Aç</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function StoreLocationMap() {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex h-[440px] w-full flex-col items-center justify-center gap-4 bg-[#EFF2F6] p-8 text-center lg:h-full lg:min-h-[500px]">
        <MapPin className="h-8 w-8 text-[#1B3A5C]" aria-hidden="true" />
        <div className="max-w-sm">
          <p className="font-display text-2xl font-semibold text-[#16212C]">
            {STORE_INFO.brandName} Konumu
          </p>
          <p className="mt-2 text-sm text-[#516072]">{STORE_INFO.fullAddress}</p>
        </div>
        <a
          href={STORE_INFO.googleMapsShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1B3A5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142C47]"
        >
          <span>Google Haritalar&apos;da Yol Tarifi Al</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      language="tr"
      region="TR"
      libraries={['places', 'marker']}
    >
      <StoreMapCanvas />
    </APIProvider>
  );
}
