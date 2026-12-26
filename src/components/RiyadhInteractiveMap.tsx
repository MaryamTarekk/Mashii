import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  ExternalLink,
  Layers,
  Map as MapIcon,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { BUILDINGS, DISTRICTS, formatPrice } from '../data/mashiData';

/** Exact real-world Riyadh GPS coordinates for Mashi's 7 verified neighborhoods */
const DISTRICT_COORDS: Record<number, { lat: number; lng: number; zoom: number }> = {
  7: { lat: 24.6905, lng: 46.6852, zoom: 13 }, // Al Olaya (Central Riyadh — Olaya St)
  8: { lat: 24.7745, lng: 46.6316, zoom: 13 }, // Al Aqeeq (North Riyadh — KAFD & Boulevard)
  4: { lat: 24.8355, lng: 46.6475, zoom: 13 }, // Al Narjis (North Riyadh)
  5: { lat: 24.6725, lng: 46.7375, zoom: 13 }, // Al Malaz - Jarir (Central-East Riyadh)
  3: { lat: 24.8695, lng: 46.6125, zoom: 13 }, // Al Arid (North-Northwest Riyadh)
  6: { lat: 24.5945, lng: 46.5975, zoom: 13 }, // West Al Uraija (West Riyadh)
  2: { lat: 24.8125, lng: 46.7645, zoom: 13 }, // Al Munsiyah (Northeast Riyadh)
};

const RIYADH_OVERVIEW_CENTER: [number, number] = [24.738, 46.678];
const RIYADH_OVERVIEW_ZOOM = 11;

export const RiyadhInteractiveMap: React.FC = () => {
  const { locale, isRtl, t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(7);
  const [mapStyle, setMapStyle] = useState<'street' | 'satellite'>('street');
  const [isOverview, setIsOverview] = useState<boolean>(true);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayersRef = useRef<L.TileLayer[]>([]);
  const markersRef = useRef<Map<number, L.Marker>>(new Map());

  const activeDistrict = useMemo(
    () => DISTRICTS.find((d) => d.id === selectedDistrictId) ?? DISTRICTS[0],
    [selectedDistrictId]
  );

  const districtBuildings = useMemo(
    () => BUILDINGS.filter((b) => b.districtId === activeDistrict.id),
    [activeDistrict.id]
  );

  const activeCoords = DISTRICT_COORDS[activeDistrict.id] ?? {
    lat: RIYADH_OVERVIEW_CENTER[0],
    lng: RIYADH_OVERVIEW_CENTER[1],
    zoom: 12,
  };

  // Initialize Leaflet Map once
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: RIYADH_OVERVIEW_CENTER,
      zoom: RIYADH_OVERVIEW_ZOOM,
      minZoom: 10,
      maxZoom: 17,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    map.attributionControl.setPrefix(false);
    mapRef.current = map;

    const rafId = window.requestAnimationFrame(() => {
      map.invalidateSize({ animate: false });
      map.setView(RIYADH_OVERVIEW_CENTER, RIYADH_OVERVIEW_ZOOM, { animate: false });
    });

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      tileLayersRef.current = [];
      markersRef.current.clear();
    };
  }, []);

  // Update real-world keyless ArcGIS tile layers cleanly when Light/Dark or Street/Satellite changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    tileLayersRef.current.forEach((l) => map.removeLayer(l));
    tileLayersRef.current = [];

    if (mapStyle === 'satellite') {
      const sat = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Imagery © Esri · Maxar',
          maxZoom: 18,
          zIndex: 1,
        }
      ).addTo(map);
      const labels = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 18,
          opacity: 0.92,
          zIndex: 2,
        }
      ).addTo(map);
      tileLayersRef.current = [sat, labels];
    } else if (isDark) {
      const darkBase = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles © Esri',
          maxZoom: 16,
        }
      ).addTo(map);
      const darkLabels = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 16,
        }
      ).addTo(map);
      tileLayersRef.current = [darkBase, darkLabels];
    } else {
      const street = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles © Esri',
          maxZoom: 18,
        }
      ).addTo(map);
      tileLayersRef.current = [street];
    }
  }, [mapStyle, isDark]);

  // Render & sync custom architectural price/unit pins for all 7 Riyadh districts
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current.clear();

    DISTRICTS.forEach((district) => {
      const coords = DISTRICT_COORDS[district.id];
      if (!coords) return;

      const isSelected = district.id === selectedDistrictId;
      const label = locale === 'ar' ? district.nameAr : district.nameEn;
      const unitWord = locale === 'ar' ? 'وحدة' : 'units';

      const icon = L.divIcon({
        className: 'mashi-map-pin-wrapper',
        html: `
          <div class="mashi-map-pin ${isSelected ? 'is-active' : ''}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}">
            <span class="mashi-map-pin-dot"></span>
            <span class="mashi-map-pin-name">${label}</span>
            <span class="mashi-map-pin-count">${district.unitCount} ${unitWord}</span>
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([coords.lat, coords.lng], {
        icon,
        zIndexOffset: isSelected ? 600 : 100,
      }).addTo(map);

      marker.on('click', () => {
        setSelectedDistrictId(district.id);
        setIsOverview(false);
        map.flyTo([coords.lat, coords.lng], coords.zoom, {
          duration: 0.85,
          easeLinearity: 0.25,
        });
      });

      markersRef.current.set(district.id, marker);
    });
  }, [selectedDistrictId, locale]);

  const handleSelectDistrict = (districtId: number) => {
    setSelectedDistrictId(districtId);
    setIsOverview(false);
    const coords = DISTRICT_COORDS[districtId];
    if (coords && mapRef.current) {
      mapRef.current.flyTo([coords.lat, coords.lng], coords.zoom, {
        duration: 0.85,
        easeLinearity: 0.25,
      });
    }
  };

  const handleResetOverview = () => {
    setIsOverview(true);
    mapRef.current?.flyTo(RIYADH_OVERVIEW_CENTER, RIYADH_OVERVIEW_ZOOM, {
      duration: 0.75,
    });
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${activeCoords.lat},${activeCoords.lng}`;

  return (
    <section
      aria-label={t('خريطة أحياء ماشي في الرياض', 'Interactive Riyadh Neighborhoods Map')}
      className="border-b border-[var(--border)] bg-[var(--canvas)] text-[var(--ink)] py-16 lg:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Section Editorial Header & Map Layer Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <p className="eyebrow text-[var(--primary)]">
              {t('03 / مواقعنا الحقيقية في الرياض', '03 / VERIFIED RIYADH LOCATIONS')}
            </p>
            <h2 className="font-editorial display-title text-3xl sm:text-5xl text-[var(--accent)]">
              {t('خريطة مجمعاتنا عبر أحياء الرياض', 'Explore Our Riyadh Neighborhood Map')}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--ink-2)]">
              {t(
                'استعرض المواقع الجغرافية الفعلية لمجمعات ماشي الـ 11 على خريطة الرياض التفاعلية أو عبر عرض القمر الصناعي، واختر أي حي لمعاينة أقرب المعالم ومحطات المترو.',
                'Browse the exact geographic locations of Mashi’s 11 residential complexes on a live Riyadh map or aerial satellite view, and select any district to inspect nearby landmarks.'
              )}
            </p>
          </div>

          {/* Real Street Map vs Real Satellite Aerial Toggle */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-[4px] border border-[var(--border)] bg-[var(--card)] p-1">
              <button
                type="button"
                onClick={() => setMapStyle('street')}
                className={`inline-flex items-center gap-1.5 rounded-[3px] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mapStyle === 'street'
                    ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>{t('خريطة الشوارع', 'Street Map')}</span>
              </button>
              <button
                type="button"
                onClick={() => setMapStyle('satellite')}
                className={`inline-flex items-center gap-1.5 rounded-[3px] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mapStyle === 'satellite'
                    ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{t('قمر صناعي', 'Satellite')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetOverview}
              className={`inline-flex items-center gap-1.5 rounded-[4px] border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isOverview
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--primary)]'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>{t('كل الرياض', 'All Riyadh')}</span>
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Split: Real Interactive Map (7 cols) + Real Photo & Details Card (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Real-World Riyadh Map */}
          <div className="lg:col-span-7 xl:col-span-8 relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] rounded-[6px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[var(--shadow-card)]">
            <div
              ref={mapContainerRef}
              dir="ltr"
              className={`h-full w-full min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] z-0 ${
                mapStyle === 'satellite'
                  ? 'mashi-map-satellite'
                  : isDark
                  ? 'mashi-map-dark'
                  : 'mashi-map-light'
              }`}
            />

            {/* Top-Start Subtle Live Coordinates / Hint Pill */}
            <div className="pointer-events-none absolute top-4 start-4 z-[400] hidden sm:flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border)] bg-[var(--card)]/92 px-3 py-1.5 text-[11px] font-medium text-[var(--ink)] backdrop-blur-sm shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" />
                <span>
                  {t(
                    'اضغط على أي حي على الخريطة لمعاينة الموقع والمباني',
                    'Click any Riyadh district pin to inspect location & buildings'
                  )}
                </span>
              </span>
            </div>

            {/* Clean Bespoke Zoom & Overview Controls */}
            <div className="absolute bottom-5 end-4 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn()}
                aria-label={t('تكبير الخريطة', 'Zoom in map')}
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)]/95 text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors shadow-sm cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut()}
                aria-label={t('تصغير الخريطة', 'Zoom out map')}
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)]/95 text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors shadow-sm cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleResetOverview}
                aria-label={t('إعادة ضبط عرض الرياض', 'Reset Riyadh overview')}
                title={t('إعادة ضبط عرض الرياض', 'Reset Riyadh overview')}
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)]/95 text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors shadow-sm cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Real Architectural Photo & Neighborhood Details Panel */}
          <div
            key={activeDistrict.id}
            className="lg:col-span-5 xl:col-span-4 flex flex-col rounded-[6px] border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-[var(--shadow-card)] animate-page-enter"
          >
            {/* Actual Verified Building Photo for this District */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface)]">
              <img
                src={activeDistrict.image}
                alt={t(`حي ${activeDistrict.nameAr}`, `${activeDistrict.nameEn} District`)}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#21191E]/75 via-[#21191E]/15 to-transparent" />
              <div className="absolute top-3.5 start-3.5 flex items-center gap-2">
                <span className="rounded-[4px] bg-[#532E3A]/92 border border-[#E8C4C5]/35 px-2.5 py-1 text-[11px] font-semibold text-[#F7EEEE]">
                  {t(activeDistrict.regionAr, activeDistrict.regionEn)}
                </span>
              </div>
              <div className="absolute bottom-3.5 start-3.5 end-3.5 flex items-end justify-between text-[#F7EEEE]">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold leading-tight">
                    {t(`حي ${activeDistrict.nameAr}`, `${activeDistrict.nameEn}`)}
                  </h3>
                  <p className="text-[11px] text-[#E8C4C5] mt-0.5" dir="ltr">
                    {activeCoords.lat.toFixed(4)}° N, {activeCoords.lng.toFixed(4)}° E
                  </p>
                </div>
                <span className="rounded-[4px] bg-[#21191E]/80 border border-[#E8C4C5]/35 px-2.5 py-1 text-xs font-semibold text-[#F7EEEE]">
                  {t(`${activeDistrict.unitCount} وحدة`, `${activeDistrict.unitCount} Units`)}
                </span>
              </div>
            </div>

            {/* Editorial Neighborhood Information */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5">
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[var(--ink-2)]">
                  {t(activeDistrict.summaryAr, activeDistrict.summaryEn)}
                </p>

                {/* Verified Metrics */}
                <div className="grid grid-cols-2 gap-3 border-y border-[var(--border)] py-3.5">
                  <div>
                    <p className="text-[11px] font-medium text-[var(--ink-2)]">
                      {t('تبدأ الإيجارات من', 'Starting Monthly')}
                    </p>
                    <p className="font-display text-xl font-semibold text-[var(--accent)] mt-0.5">
                      {formatPrice(activeDistrict.startingPrice, locale)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[var(--ink-2)]">
                      {t('المجمعات المدارة', 'Managed Complexes')}
                    </p>
                    <p className="font-display text-xl font-semibold text-[var(--ink)] mt-0.5 inline-flex items-center gap-1.5">
                      <Building2 className="h-4 w-4 text-[var(--primary)]" />
                      <span>{activeDistrict.buildingCount}</span>
                      {districtBuildings[0] && (
                        <span className="text-xs font-normal text-[var(--ink-2)] truncate">
                          ({t(districtBuildings[0].nameAr, districtBuildings[0].nameEn)})
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Nearby Landmarks List */}
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold text-[var(--accent)]">
                    {t('أبرز المعالم والقرب', 'Key Landmarks & Access')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(locale === 'ar' ? activeDistrict.landmarksAr : activeDistrict.landmarksEn).map(
                      (lm) => (
                        <span
                          key={lm}
                          className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] text-[var(--ink)]"
                        >
                          {lm}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="space-y-2.5 pt-2">
                <Link
                  to={`/properties-list?district_id=${activeDistrict.id}`}
                  className="btn-primary w-full text-xs"
                >
                  <span>
                    {t(`استكشف شقق حي ${activeDistrict.nameAr}`, `Explore ${activeDistrict.nameEn} Units`)}
                  </span>
                  <ArrowIcon className="h-3.5 w-3.5" />
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-dark !py-2 !px-3 !text-xs w-full"
                  >
                    <span>{t('خرائط جوجل', 'Google Maps')}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <Link
                    to="/neighborhoods"
                    className="btn-outline-dark !py-2 !px-3 !text-xs w-full"
                  >
                    <span>{t('دليل الأحياء', 'All Districts')}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 7-District Editorial Selector Strip Synced 2-Way With Map */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {DISTRICTS.map((district) => {
            const isSelected = district.id === selectedDistrictId;
            return (
              <button
                key={district.id}
                type="button"
                onClick={() => handleSelectDistrict(district.id)}
                className={`group text-start rounded-[6px] border p-3.5 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-ink)] -translate-y-0.5'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--primary)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm sm:text-base font-semibold truncate">
                    {t(district.nameAr, district.nameEn)}
                  </p>
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      isSelected
                        ? 'bg-[var(--primary-ink)]'
                        : 'bg-[var(--primary)]/55 group-hover:bg-[var(--primary)]'
                    }`}
                  />
                </div>
                <p
                  className={`mt-1 text-[11px] font-medium ${
                    isSelected ? 'opacity-90' : 'text-[var(--ink-2)]'
                  }`}
                >
                  {t(
                    `${district.unitCount} وحدة · ${district.buildingCount} مجمع`,
                    `${district.unitCount} units · ${district.buildingCount} bldg`
                  )}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
