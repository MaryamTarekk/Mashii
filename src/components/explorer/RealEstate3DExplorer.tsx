import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Footprints,
  LayoutGrid,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { BUILDINGS, DISTRICTS, PROPERTIES, Property } from '../../data/mashiData';
import { BuildingHotspot, ExteriorDepthStage } from './ExteriorDepthStage';
import { InteractiveFloorPlan } from './InteractiveFloorPlan';
import { InteriorWalkthrough360 } from './InteriorWalkthrough360';

type ExplorerMode = 'exterior' | 'floorplan' | 'walkthrough';

interface DistrictSceneConfig {
  districtId: number;
  imageUrl: string;
  subtitleAr: string;
  subtitleEn: string;
  buildingsCountLabelAr: string;
  buildingsCountLabelEn: string;
  buildings: BuildingHotspot[];
}

/**
 * Pixel-calibrated interactive building selection polygons mapped directly onto
 * each photorealistic golden-hour Riyadh compound aerial visualization (1000×562.5 space).
 */
const DISTRICT_SCENES: DistrictSceneConfig[] = [
  {
    districtId: 7, // Al Olaya
    imageUrl: '/compounds/olaya.jpg',
    subtitleAr: 'سكن عصري في قلب الرياض على شارع العليا العام',
    subtitleEn: 'Contemporary living in the heart of Central Riyadh',
    buildingsCountLabelAr: '3 مبانٍ · 90 وحدة',
    buildingsCountLabelEn: '3 Wings · 90 Units',
    buildings: [
      {
        id: 'olaya-center',
        buildingId: 13,
        nameAr: 'العليا 1 — الجناح الرئيسي',
        nameEn: 'Al Olaya 1 — Central Residence',
        unitsLabelAr: '40 شقة · 6 طوابق',
        unitsLabelEn: '40 Units · 6 Floors',
        floors: 6,
        polygon: '334,167 390,141 584,142 622,170 618,295 352,306',
        pin: { x: 0.48, y: 0.24 },
        focus: { x: -0.02, y: 0.06 },
      },
      {
        id: 'olaya-west',
        buildingId: 13,
        nameAr: 'العليا 1 — الجناح الغربي',
        nameEn: 'Al Olaya 1 — West Wing',
        unitsLabelAr: '26 شقة · 6 طوابق',
        unitsLabelEn: '26 Units · 6 Floors',
        floors: 6,
        polygon: '54,216 90,157 265,157 325,205 331,384 264,415 69,430',
        pin: { x: 0.19, y: 0.27 },
        focus: { x: -0.14, y: -0.02 },
      },
      {
        id: 'olaya-east',
        buildingId: 13,
        nameAr: 'العليا 1 — الجناح الشرقي',
        nameEn: 'Al Olaya 1 — East Wing',
        unitsLabelAr: '24 شقة · 6 طوابق',
        unitsLabelEn: '24 Units · 6 Floors',
        floors: 6,
        polygon: '640,165 712,143 896,158 955,187 936,320 806,356 643,290',
        pin: { x: 0.79, y: 0.25 },
        focus: { x: 0.14, y: 0.04 },
      },
    ],
  },
  {
    districtId: 8, // Al Aqeeq (KAFD)
    imageUrl: '/compounds/aqeeq.jpg',
    subtitleAr: 'إطلالة عصرية بالقرب من كافد والبوليفارد',
    subtitleEn: 'Modern living minutes from KAFD & Boulevard',
    buildingsCountLabelAr: '3 مبانٍ · 20 وحدة',
    buildingsCountLabelEn: '3 Wings · 20 Units',
    buildings: [
      {
        id: 'aqeeq-center',
        buildingId: 12,
        nameAr: 'العقيق 1 — المبنى الأوسط',
        nameEn: 'Al Aqeeq 1 — Central Building',
        unitsLabelAr: '8 شقق · 6 طوابق',
        unitsLabelEn: '8 Units · 6 Floors',
        floors: 6,
        polygon: '337,160 554,142 634,162 634,273 451,310 347,280',
        pin: { x: 0.49, y: 0.24 },
        focus: { x: -0.01, y: 0.06 },
      },
      {
        id: 'aqeeq-west',
        buildingId: 12,
        nameAr: 'العقيق 1 — الجناح الغربي',
        nameEn: 'Al Aqeeq 1 — West Pavilion',
        unitsLabelAr: '6 شقق · 6 طوابق',
        unitsLabelEn: '6 Units · 6 Floors',
        floors: 6,
        polygon: '46,193 175,163 324,180 361,210 361,355 182,408 74,347',
        pin: { x: 0.21, y: 0.28 },
        focus: { x: -0.14, y: 0.0 },
      },
      {
        id: 'aqeeq-east',
        buildingId: 12,
        nameAr: 'العقيق 1 — الجناح الشرقي',
        nameEn: 'Al Aqeeq 1 — East Pavilion',
        unitsLabelAr: '6 شقق · 6 طوابق',
        unitsLabelEn: '6 Units · 6 Floors',
        floors: 6,
        polygon: '672,175 846,154 960,185 936,307 823,359 670,313',
        pin: { x: 0.81, y: 0.27 },
        focus: { x: 0.14, y: 0.02 },
      },
    ],
  },
  {
    districtId: 4, // Al Narjis (3 Buildings)
    imageUrl: '/compounds/narjis.jpg',
    subtitleAr: 'هدوء سكني وحدائق خاصة في شمال الرياض',
    subtitleEn: 'Serene courtyard living in North Riyadh',
    buildingsCountLabelAr: '3 مجمعات · 20 وحدة',
    buildingsCountLabelEn: '3 Complexes · 20 Units',
    buildings: [
      {
        id: 'narjis-center',
        buildingId: 10,
        nameAr: 'النرجس 1 — المجمع المركزي',
        nameEn: 'Al Narjis 1 — Central Block',
        unitsLabelAr: '8 شقق · 5 طوابق',
        unitsLabelEn: '8 Units · 5 Floors',
        floors: 5,
        polygon: '338,167 518,153 624,180 618,292 406,331 350,305',
        pin: { x: 0.48, y: 0.26 },
        focus: { x: -0.02, y: 0.05 },
      },
      {
        id: 'narjis-west',
        buildingId: 10,
        nameAr: 'النرجس 2 — الجناح الغربي',
        nameEn: 'Al Narjis 2 — West Block',
        unitsLabelAr: '6 شقق · 5 طوابق',
        unitsLabelEn: '6 Units · 5 Floors',
        floors: 5,
        polygon: '81,208 214,181 312,235 339,255 344,398 144,458 100,360',
        pin: { x: 0.21, y: 0.31 },
        focus: { x: -0.14, y: -0.03 },
      },
      {
        id: 'narjis-east',
        buildingId: 10,
        nameAr: 'النرجس 3 — الجناح الشرقي',
        nameEn: 'Al Narjis 3 — East Block',
        unitsLabelAr: '6 شقق · 5 طوابق',
        unitsLabelEn: '6 Units · 5 Floors',
        floors: 5,
        polygon: '669,165 814,151 948,187 922,308 823,343 662,286',
        pin: { x: 0.80, y: 0.26 },
        focus: { x: 0.14, y: 0.03 },
      },
    ],
  },
];

export const RealEstate3DExplorer: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const { activeTheme } = useTheme();
  const isDark = activeTheme === 'dark';
  const ChevronDir = isRtl ? ChevronLeft : ChevronRight;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const stageShellRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<ExplorerMode>('exterior');
  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(7);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('olaya-center');
  const [selectedFloor, setSelectedFloor] = useState<number>(3);
  const [selectedUnit, setSelectedUnit] = useState<Property>(PROPERTIES[0]);
  const [districtPanelOpen, setDistrictPanelOpen] = useState<boolean>(true);
  const [buildingFocused, setBuildingFocused] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Exterior 2.5D Zoom & Pan state
  const [exteriorZoom, setExteriorZoom] = useState<number>(1.0);
  const [exteriorPan, setExteriorPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  // Interior 360° FOV zoom state
  const [walkthroughFov, setWalkthroughFov] = useState<number>(72);

  const activeScene = useMemo(
    () => DISTRICT_SCENES.find((s) => s.districtId === selectedDistrictId) ?? DISTRICT_SCENES[0],
    [selectedDistrictId]
  );

  const activeDistrict = useMemo(
    () => DISTRICTS.find((d) => d.id === activeScene.districtId) ?? DISTRICTS[0],
    [activeScene.districtId]
  );

  const activeHotspot = useMemo(
    () => activeScene.buildings.find((b) => b.id === selectedBuildingId) ?? activeScene.buildings[0],
    [activeScene, selectedBuildingId]
  );

  const activeBuildingData = useMemo(
    () =>
      BUILDINGS.find((b) => b.id === activeHotspot.buildingId) ??
      BUILDINGS.find((b) => b.districtId === activeDistrict.id) ??
      BUILDINGS[0],
    [activeHotspot.buildingId, activeDistrict.id]
  );

  const handleSelectDistrict = (districtId: number) => {
    const scene = DISTRICT_SCENES.find((s) => s.districtId === districtId);
    if (!scene) return;
    setSelectedDistrictId(districtId);
    setSelectedBuildingId(scene.buildings[0].id);
    setBuildingFocused(false);
    setExteriorZoom(1.0);
    setExteriorPan({ x: 0, y: 0 });
    const matchProp = PROPERTIES.find((p) => p.districtId === districtId);
    if (matchProp) setSelectedUnit(matchProp);
    if (mode !== 'exterior') setMode('exterior');
  };

  const handleSelectBuilding = (b: BuildingHotspot) => {
    setSelectedBuildingId(b.id);
    setBuildingFocused(true);
    setDistrictPanelOpen(false);
    setExteriorZoom(1.36);
    setExteriorPan({ x: b.focus.x, y: b.focus.y });
  };

  const handleResetView = () => {
    setBuildingFocused(false);
    setDistrictPanelOpen(true);
    setExteriorZoom(1.0);
    setExteriorPan({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    if (mode === 'exterior') {
      setExteriorZoom((z) => Math.min(1.75, Number((z + 0.22).toFixed(2))));
    } else if (mode === 'walkthrough') {
      setWalkthroughFov((f) => Math.max(46, f - 8));
    }
  };

  const handleZoomOut = () => {
    if (mode === 'exterior') {
      setExteriorZoom((z) => {
        const next = Math.max(1.0, Number((z - 0.22).toFixed(2)));
        if (next <= 1.02) setExteriorPan({ x: 0, y: 0 });
        return next;
      });
    } else if (mode === 'walkthrough') {
      setWalkthroughFov((f) => Math.min(88, f + 8));
    }
  };

  const toggleFullscreen = () => {
    const el = stageShellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <section
      aria-label={t('استكشاف المشاريع السكنية الواقعي', 'Interactive Residential Compound Explorer')}
      className="border-b border-[var(--border)] bg-[var(--canvas)] text-[var(--ink)] py-12 lg:py-16 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-5">
        {/* Clean Editorial Section Heading + Progressive Stage Indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="eyebrow text-[var(--primary)]">
              {t('03 / استكشاف معماري تفاعلي', '03 / INTERACTIVE ARCHITECTURAL EXPLORER')}
            </p>
            <h2 className="font-editorial display-title text-2xl sm:text-3xl lg:text-[2.35rem] text-[var(--accent)]">
              {t('استكشف مجمعاتنا السكنية بواقعية', 'Explore Our Residential Projects')}
            </h2>
            <p className="max-w-2xl text-xs sm:text-sm text-[var(--ink-2)]">
              {t(
                'اختر الحي، ثم اضغط مباشرة على أي مبنى في المنظور الجوي 2.5D لاستعراض الطوابق والمخطط المعماري للشقق والدخول في جولة بانورامية داخلية 360° حقيقية.',
                'Select a district, click any building in the 2.5D depth-parallax aerial view to inspect floors and architectural floor plans, then step inside a true 360° panoramic walkthrough.'
              )}
            </p>
          </div>

          {/* Progressive 4-Step Breadcrumb Navigation */}
          <nav
            aria-label={t('مراحل الاستكشاف', 'Exploration stages')}
            className="inline-flex flex-wrap items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => {
                setMode('exterior');
                handleResetView();
              }}
              className={`px-2 py-1 rounded-[4px] font-semibold transition-colors cursor-pointer ${
                mode === 'exterior' && !buildingFocused
                  ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                  : 'text-[var(--ink-2)] hover:text-[var(--accent)]'
              }`}
            >
              {t(`1. حي ${activeDistrict.nameAr}`, `1. ${activeDistrict.nameEn}`)}
            </button>
            <ChevronDir className="h-3.5 w-3.5 text-[var(--ink-2)]" />
            <button
              type="button"
              onClick={() => {
                setMode('exterior');
                setBuildingFocused(true);
              }}
              className={`px-2 py-1 rounded-[4px] font-semibold transition-colors cursor-pointer ${
                mode === 'exterior' && buildingFocused
                  ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                  : 'text-[var(--ink-2)] hover:text-[var(--accent)]'
              }`}
            >
              {t('2. المبنى', '2. Building')}
            </button>
            <ChevronDir className="h-3.5 w-3.5 text-[var(--ink-2)]" />
            <button
              type="button"
              onClick={() => setMode('floorplan')}
              className={`px-2 py-1 rounded-[4px] font-semibold transition-colors cursor-pointer ${
                mode === 'floorplan'
                  ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                  : 'text-[var(--ink-2)] hover:text-[var(--accent)]'
              }`}
            >
              {t(`3. مخطط الطابق ${selectedFloor}`, `3. Floor ${selectedFloor}`)}
            </button>
            <ChevronDir className="h-3.5 w-3.5 text-[var(--ink-2)]" />
            <button
              type="button"
              onClick={() => setMode('walkthrough')}
              className={`px-2 py-1 rounded-[4px] font-semibold transition-colors cursor-pointer ${
                mode === 'walkthrough'
                  ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                  : 'text-[var(--ink-2)] hover:text-[var(--accent)]'
              }`}
            >
              {t('4. جولة 360°', '4. 360° Tour')}
            </button>
          </nav>
        </div>

        {/* =====================================================================
            MAIN REFERENCE-MATCHED INTERACTIVE STAGE
            Matches exact visual composition: full-bleed architectural scene,
            floating right District Selector, bottom-left District/Building Card,
            and bottom frosted Dock Bar (`2.5D View | Floor Plan | Walkthrough`).
        ====================================================================== */}
        <div
          ref={stageShellRef}
          className={`relative w-full overflow-hidden rounded-[12px] border border-[var(--border)] bg-[#21191E] shadow-[var(--shadow-card)] ${
            isFullscreen
              ? 'h-screen rounded-none'
              : mode === 'floorplan'
              ? 'min-h-[520px] lg:min-h-[550px]'
              : 'h-[450px] sm:h-[500px] lg:h-[540px]'
          }`}
        >
          {/* MODE 1: PHOTOREALISTIC 2.5D DEPTH-PARALLAX EXTERIOR */}
          {mode === 'exterior' && (
            <>
              <ExteriorDepthStage
                imageUrl={activeScene.imageUrl}
                buildings={activeScene.buildings}
                selectedBuildingId={activeHotspot.id}
                onSelectBuilding={handleSelectBuilding}
                zoom={exteriorZoom}
                pan={exteriorPan}
                onPanChange={setExteriorPan}
                isDarkTheme={isDark}
              />

              {/* Top-Start Subtle Zoom Reset / Interaction Hint */}
              <div className="absolute top-4 start-4 z-20 flex flex-wrap items-center gap-2">
                <span className="pointer-events-none inline-flex items-center gap-2 rounded-full border border-[#E8C4C5]/35 bg-[#21191E]/78 px-3.5 py-1.5 text-[11px] font-medium text-[#F7EEEE] backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-[#D18B91]" />
                  <span>
                    {exteriorZoom > 1.04
                      ? t('اسحب لتحريك المشهد · اختر الطابق أدناه', 'Drag to Pan · Select a Floor Below')
                      : t('اضغط على أي مبنى لاستكشاف طوابقه وشققه', 'Click Any Building to Inspect Floors & Units')}
                  </span>
                </span>
                {(exteriorZoom > 1.04 || buildingFocused) && (
                  <button
                    type="button"
                    onClick={handleResetView}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C4C5]/40 bg-[#532E3A]/90 px-3 py-1.5 text-[11px] font-semibold text-[#F7EEEE] backdrop-blur-md hover:bg-[#C77C82] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{t('عرض المجمع بالكامل', 'Full Compound View')}</span>
                  </button>
                )}
              </div>

              {/* TOP-END FLOATING "SELECT A DISTRICT" CARD (Matching Reference Screenshot) */}
              {districtPanelOpen ? (
                <aside
                  aria-label={t('اختر الحي', 'Select a District')}
                  className="hidden md:block absolute top-4 end-4 z-20 w-[255px] rounded-[10px] border border-[var(--border)] bg-[var(--card)]/94 text-[var(--ink)] p-3.5 shadow-[0_20px_48px_-16px_rgba(33,25,30,0.48)] backdrop-blur-md animate-page-enter"
                >
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border)]">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" />
                      <span>{t('اختر الحي السكني', 'Select a District')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDistrictPanelOpen(false)}
                      aria-label={t('إخفاء قائمة الأحياء', 'Close district selector')}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--ink-2)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {DISTRICT_SCENES.map((scene) => {
                      const d = DISTRICTS.find((x) => x.id === scene.districtId)!;
                      const selected = scene.districtId === activeScene.districtId;
                      return (
                        <button
                          key={scene.districtId}
                          type="button"
                          onClick={() => handleSelectDistrict(scene.districtId)}
                          className={`group flex w-full items-center gap-3 rounded-[8px] border p-2 text-start transition-all cursor-pointer ${
                            selected
                              ? 'border-[var(--accent)] bg-[var(--surface)] shadow-xs'
                              : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]'
                          }`}
                        >
                          <div className="h-12 w-16 shrink-0 overflow-hidden rounded-[6px] bg-[var(--surface)]">
                            <img
                              src={scene.imageUrl}
                              alt={t(d.nameAr, d.nameEn)}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-display text-xs font-semibold text-[var(--accent)] truncate">
                              {t(`حي ${d.nameAr}`, `${d.nameEn} District`)}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[var(--ink-2)] truncate">
                              {t(scene.buildingsCountLabelAr, scene.buildingsCountLabelEn)}
                            </p>
                          </div>
                          {selected && (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--canvas)]">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </aside>
              ) : (
                <button
                  type="button"
                  onClick={() => setDistrictPanelOpen(true)}
                  className="hidden md:inline-flex absolute top-5 end-5 z-20 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/92 px-4 py-2 text-xs font-semibold text-[var(--accent)] shadow-lg backdrop-blur-md hover:border-[var(--primary)] cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>{t('اختر الحي', 'Select District')}</span>
                </button>
              )}

              {/* BOTTOM-START ACTIVE DISTRICT / BUILDING FOCUS CARD (Matching Reference Screenshot) */}
              <div className="absolute bottom-[82px] start-4 sm:start-6 z-20 max-w-[380px] rounded-[10px] border border-[#E8C4C5]/32 bg-[#21191E]/84 text-[#F7EEEE] p-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)] backdrop-blur-md">
                {buildingFocused ? (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#E8C4C5]/30 bg-[#532E3A]/85 text-[#E8C4C5]">
                          <Building2 className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-[#F7EEEE]">
                            {t(activeHotspot.nameAr, activeHotspot.nameEn)}
                          </p>
                          <p className="text-[11px] text-[#E8C4C5]">
                            {t(activeHotspot.unitsLabelAr, activeHotspot.unitsLabelEn)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Real Floor Selector Chips transitioning straight into the Architectural Floor Plan */}
                    <div className="space-y-1.5 border-t border-[#F7EEEE]/14 pt-2.5">
                      <p className="text-[10.5px] font-medium text-[#C2AEB4]">
                        {t('اختر الطابق لفتح المخطط المعماري للشقق:', 'Select a floor to open its architectural floor plan:')}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.from({ length: activeHotspot.floors }, (_, i) => i + 1).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => {
                              setSelectedFloor(f);
                              setMode('floorplan');
                            }}
                            className="rounded-[4px] border border-[#E8C4C5]/35 bg-[#30232A]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F7EEEE] hover:bg-[#C77C82] hover:border-[#C77C82] transition-colors cursor-pointer"
                          >
                            {t(`الطابق ${f}`, `Floor ${f}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setMode('floorplan')}
                    className="group flex w-full items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#E8C4C5]/30 bg-[#532E3A]/85 text-[#E8C4C5]">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F7EEEE]">
                          {t(`حي ${activeDistrict.nameAr}`, `${activeDistrict.nameEn} District`)}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#C2AEB4] line-clamp-1">
                          {t(activeScene.subtitleAr, activeScene.subtitleEn)}
                        </p>
                      </div>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E8C4C5]/35 text-[#F7EEEE] transition-colors group-hover:bg-[#C77C82] group-hover:border-[#C77C82]">
                      <ChevronDir className="h-4 w-4" />
                    </span>
                  </button>
                )}
              </div>
            </>
          )}

          {/* MODE 2: REAL INTERACTIVE ARCHITECTURAL FLOOR PLAN */}
          {mode === 'floorplan' && (
            <div className="pb-[76px] h-full">
              <InteractiveFloorPlan
                district={activeDistrict}
                building={activeBuildingData}
                floor={selectedFloor}
                onFloorChange={setSelectedFloor}
                selectedUnitSlug={selectedUnit.slug}
                onSelectUnit={setSelectedUnit}
                onOpenWalkthrough={(prop) => {
                  setSelectedUnit(prop);
                  setMode('walkthrough');
                }}
              />
            </div>
          )}

          {/* MODE 3: GENUINE THREE.JS 360° PANORAMIC INTERIOR WALKTHROUGH */}
          {mode === 'walkthrough' && (
            <div className="h-full w-full">
              <InteriorWalkthrough360
                fov={walkthroughFov}
                apartmentTitle={
                  selectedUnit.districtId === activeDistrict.id
                    ? t(selectedUnit.titleAr, selectedUnit.titleEn)
                    : t(
                        `${activeBuildingData.nameAr} — الطابق ${selectedFloor}`,
                        `${activeBuildingData.nameEn} — Floor ${selectedFloor}`
                      )
                }
                onBackToFloorPlan={() => setMode('floorplan')}
              />
            </div>
          )}

          {/* =================================================================
              BOTTOM FROSTED GLASS DOCK BAR (Matching Reference Screenshot)
              3D / 2.5D View | Floor Plan | Walkthrough  +  (-) (+) Fullscreen
          ================================================================== */}
          <div className="absolute inset-x-3 sm:inset-x-5 bottom-3.5 z-30 flex items-center justify-between gap-2 rounded-[10px] border border-[#E8C4C5]/24 bg-[#21191E]/88 px-3 sm:px-5 py-2 text-[#F7EEEE] backdrop-blur-md shadow-[0_14px_40px_-10px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto overflow-y-hidden">
              <button
                type="button"
                onClick={() => setMode('exterior')}
                className={`relative inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'exterior' ? 'text-[#F7EEEE]' : 'text-[#C2AEB4] hover:text-[#F7EEEE]'
                }`}
              >
                <Box className="h-4 w-4 text-[#D18B91]" />
                <span>{t('المنظور الجوي 2.5D', '2.5D Aerial View')}</span>
                {mode === 'exterior' && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#E8C4C5]" />
                )}
              </button>

              <span className="h-4 w-px bg-[#F7EEEE]/18 shrink-0" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setMode('floorplan')}
                className={`relative inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'floorplan' ? 'text-[#F7EEEE]' : 'text-[#C2AEB4] hover:text-[#F7EEEE]'
                }`}
              >
                <LayoutGrid className="h-4 w-4 text-[#D18B91]" />
                <span>{t('مخطط الطابق', 'Floor Plan')}</span>
                {mode === 'floorplan' && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#E8C4C5]" />
                )}
              </button>

              <span className="h-4 w-px bg-[#F7EEEE]/18 shrink-0" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setMode('walkthrough')}
                className={`relative inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'walkthrough' ? 'text-[#F7EEEE]' : 'text-[#C2AEB4] hover:text-[#F7EEEE]'
                }`}
              >
                <Footprints className="h-4 w-4 text-[#D18B91]" />
                <span>{t('جولة داخلية 360°', '360° Walkthrough')}</span>
                {mode === 'walkthrough' && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#E8C4C5]" />
                )}
              </button>
            </div>

            {/* Right Controls: Zoom Out (-), Zoom In (+), Fullscreen */}
            <div className="flex items-center gap-1.5 shrink-0">
              {mode !== 'floorplan' && (
                <>
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    aria-label={t('تبعيد', 'Zoom out')}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7EEEE]/25 bg-white/[0.06] text-[#F7EEEE] hover:border-[#D18B91] hover:bg-[#C77C82] transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label={t('تقريب', 'Zoom in')}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7EEEE]/25 bg-white/[0.06] text-[#F7EEEE] hover:border-[#D18B91] hover:bg-[#C77C82] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={t('ملء الشاشة', 'Toggle fullscreen')}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7EEEE]/25 bg-white/[0.06] text-[#F7EEEE] hover:border-[#D18B91] hover:bg-[#C77C82] transition-colors cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile District Switcher + Quick Directory Link to All 7 Riyadh Districts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {DISTRICT_SCENES.map((scene) => {
              const d = DISTRICTS.find((x) => x.id === scene.districtId)!;
              const selected = scene.districtId === activeScene.districtId;
              return (
                <button
                  key={`strip-${scene.districtId}`}
                  type="button"
                  onClick={() => handleSelectDistrict(scene.districtId)}
                  className={`rounded-[6px] border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-ink)]'
                      : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--primary)]'
                  }`}
                >
                  {t(`حي ${d.nameAr} (${d.unitCount})`, `${d.nameEn} (${d.unitCount})`)}
                </button>
              );
            })}
          </div>

          <Link
            to="/neighborhoods"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:text-[var(--primary)] transition-colors"
          >
            <span>{t('عرض دليل أحياء الرياض السبعة بالكامل', 'Explore All 7 Riyadh Districts')}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
