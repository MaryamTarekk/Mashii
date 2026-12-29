import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  CheckCircle2,
  Compass,
  Eye,
  Sofa,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  Building,
  District,
  PROPERTIES,
  Property,
  formatClassification,
  formatPrice,
} from '../../data/mashiData';

interface FloorUnitSlot {
  id: string;
  unitNumber: string;
  property: Property;
  rect: { x: number; y: number; w: number; h: number };
  balcony: { x: number; y: number; w: number; h: number };
  labelPos: { x: number; y: number };
}

interface InteractiveFloorPlanProps {
  district: District;
  building: Building;
  floor: number;
  onFloorChange: (floor: number) => void;
  selectedUnitSlug: string;
  onSelectUnit: (property: Property) => void;
  onOpenWalkthrough: (property: Property) => void;
}

export const InteractiveFloorPlan: React.FC<InteractiveFloorPlanProps> = ({
  district,
  building,
  floor,
  onFloorChange,
  selectedUnitSlug,
  onSelectUnit,
  onOpenWalkthrough,
}) => {
  const { locale, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [billingMode, setBillingMode] = useState<'monthly' | 'annual'>('monthly');

  const floorUnits: FloorUnitSlot[] = useMemo(() => {
    const sameDistrict = PROPERTIES.filter((p) => p.districtId === district.id);
    const others = PROPERTIES.filter((p) => p.districtId !== district.id);
    const ordered = [...sameDistrict, ...others];
    const pick = (offset: number) => ordered[(floor + offset) % ordered.length];

    return [
      {
        id: 'A',
        unitNumber: `${floor}01`,
        property: pick(0),
        rect: { x: 64, y: 66, w: 280, h: 168 },
        balcony: { x: 64, y: 36, w: 170, h: 30 },
        labelPos: { x: 204, y: 150 },
      },
      {
        id: 'B',
        unitNumber: `${floor}02`,
        property: pick(1),
        rect: { x: 456, y: 66, w: 280, h: 168 },
        balcony: { x: 566, y: 36, w: 170, h: 30 },
        labelPos: { x: 596, y: 150 },
      },
      {
        id: 'C',
        unitNumber: `${floor}03`,
        property: pick(2),
        rect: { x: 64, y: 286, w: 280, h: 168 },
        balcony: { x: 64, y: 454, w: 170, h: 30 },
        labelPos: { x: 204, y: 370 },
      },
      {
        id: 'D',
        unitNumber: `${floor}04`,
        property: pick(3),
        rect: { x: 456, y: 286, w: 280, h: 168 },
        balcony: { x: 566, y: 454, w: 170, h: 30 },
        labelPos: { x: 596, y: 370 },
      },
    ];
  }, [district.id, floor]);

  const activeSlot =
    floorUnits.find((u) => u.property.slug === selectedUnitSlug) ?? floorUnits[0];
  const activeProp = activeSlot.property;
  const isExactDistrictUnit = activeProp.districtId === district.id;
  const displayUnitTitle = isExactDistrictUnit
    ? t(activeProp.titleAr, activeProp.titleEn)
    : t(
        `${building.nameAr} — شقة ${activeSlot.unitNumber} (${formatClassification(activeProp.classification, 'ar')})`,
        `${building.nameEn} — Apt ${activeSlot.unitNumber} (${formatClassification(activeProp.classification, 'en')})`
      );
  const isAvailable = activeProp.status === 'available';
  const displayPrice =
    billingMode === 'monthly'
      ? activeProp.monthlyPrice
      : activeProp.annualPrice ?? activeProp.monthlyPrice * 11;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 h-full w-full bg-[var(--canvas)] text-[var(--ink)]">
      {/* Interactive Architectural CAD Floor Plan (8 cols) */}
      <div className="lg:col-span-8 flex flex-col justify-between p-4 sm:p-5 border-b lg:border-b-0 lg:border-e border-[var(--border)] bg-[var(--surface)]">
        {/* Floor Selector Bar & Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-[var(--ink-2)] me-2">
              {t('اختر الطابق:', 'Select Floor:')}
            </span>
            {[1, 2, 3, 4, 5, 6].map((f) => {
              const active = f === floor;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => onFloorChange(f)}
                  className={`h-8 min-w-[36px] px-2.5 rounded-[4px] border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--primary-ink)] border-[var(--primary)]'
                      : 'bg-[var(--card)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--primary)]'
                  }`}
                >
                  {t(`ط ${f}`, `F${f}`)}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[var(--ink-2)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
              {t('متاحة للسكن', 'Available')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              {t('مشغولة', 'Rented')}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[var(--accent)] font-semibold">
              <Compass className="h-3.5 w-3.5 text-[var(--primary)]" />
              N ↑
            </span>
          </div>
        </div>

        {/* Crisp Architectural SVG Floor Plan */}
        <div className="relative flex-1 flex items-center justify-center py-2.5 min-h-[290px]">
          <svg
            viewBox="0 0 800 520"
            className="w-full max-w-[660px] h-auto select-none"
            role="img"
            aria-label={t(
              `مخطط الطابق ${floor} — ${building.nameAr}`,
              `Floor ${floor} Plan — ${building.nameEn}`
            )}
          >
            <defs>
              <pattern id="archGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect x="20" y="16" width="760" height="488" rx="6" fill="url(#archGrid)" />

            {/* Outer Structural Envelope */}
            <rect
              x="56"
              y="58"
              width="688"
              height="404"
              rx="4"
              fill="var(--card)"
              stroke="var(--accent)"
              strokeWidth="3"
            />

            {/* Central Corridor + Lift & Staircase Core */}
            <rect
              x="344"
              y="66"
              width="112"
              height="388"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <rect
              x="362"
              y="196"
              width="76"
              height="56"
              rx="3"
              fill="var(--canvas)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <line x1="362" y1="196" x2="438" y2="252" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="438" y1="196" x2="362" y2="252" stroke="var(--border-strong)" strokeWidth="1" />
            <text
              x="400"
              y="274"
              textAnchor="middle"
              fill="var(--ink-2)"
              fontSize="10.5"
              fontWeight="600"
            >
              {t('المصعد والدرج', 'LIFT & CORE')}
            </text>

            {[0, 1, 2, 3, 4, 5].map((s) => (
              <line
                key={s}
                x1="366"
                y1={296 + s * 10}
                x2="434"
                y2={296 + s * 10}
                stroke="var(--border-strong)"
                strokeWidth="1.1"
              />
            ))}

            {/* 4 Interactive Clickable Apartments */}
            {floorUnits.map((slot) => {
              const selected = slot.property.slug === activeProp.slug;
              const avail = slot.property.status === 'available';
              const { x, y, w, h } = slot.rect;
              const b = slot.balcony;

              return (
                <g
                  key={slot.id}
                  onClick={() => onSelectUnit(slot.property)}
                  className="cursor-pointer group"
                >
                  {/* Private Balcony */}
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx="2"
                    fill={selected ? 'var(--primary-soft)' : 'var(--surface)'}
                    stroke={selected ? 'var(--primary)' : 'var(--border-strong)'}
                    strokeWidth={selected ? '1.8' : '1.1'}
                    strokeDasharray="4 3"
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + b.h / 2 + 4}
                    textAnchor="middle"
                    fill="var(--ink-2)"
                    fontSize="9.5"
                    fontWeight="500"
                  >
                    {t('شرفة خاصة', 'BALCONY')}
                  </text>

                  {/* Apartment Plan Polygon */}
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    fill={
                      selected
                        ? 'var(--primary-soft)'
                        : avail
                        ? 'var(--card)'
                        : 'var(--surface)'
                    }
                    stroke={selected ? 'var(--primary)' : 'var(--border-strong)'}
                    strokeWidth={selected ? '2.8' : '1.4'}
                    className="transition-all duration-200"
                  />

                  {/* Room Partition Lines */}
                  <line
                    x1={x + w * 0.54}
                    y1={y}
                    x2={x + w * 0.54}
                    y2={y + h * 0.64}
                    stroke="var(--border)"
                    strokeWidth="1.2"
                  />
                  <line
                    x1={x}
                    y1={y + h * 0.64}
                    x2={x + w * 0.42}
                    y2={y + h * 0.64}
                    stroke="var(--border)"
                    strokeWidth="1.2"
                  />

                  {/* Unit Tag */}
                  <rect
                    x={x + 14}
                    y={y + 14}
                    width="74"
                    height="22"
                    rx="3"
                    fill={avail ? 'var(--primary)' : 'var(--border-strong)'}
                  />
                  <text
                    x={x + 51}
                    y={y + 29}
                    textAnchor="middle"
                    fill={avail ? 'var(--primary-ink)' : 'var(--ink)'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {t(`شقة ${slot.unitNumber}`, `APT ${slot.unitNumber}`)}
                  </text>

                  <text
                    x={slot.labelPos.x}
                    y={slot.labelPos.y - 4}
                    textAnchor="middle"
                    fill="var(--accent)"
                    fontSize="14"
                    fontWeight="700"
                  >
                    {formatClassification(slot.property.classification, locale)}
                  </text>
                  <text
                    x={slot.labelPos.x}
                    y={slot.labelPos.y + 18}
                    textAnchor="middle"
                    fill="var(--ink-2)"
                    fontSize="12"
                    fontWeight="600"
                  >
                    {formatPrice(slot.property.monthlyPrice, locale)} / {t('شهري', 'mo')}
                  </text>
                  <text
                    x={slot.labelPos.x}
                    y={slot.labelPos.y + 38}
                    textAnchor="middle"
                    fill={avail ? 'var(--primary)' : 'var(--ink-2)'}
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    {avail ? t('● متاحة للسكن', '● Available') : t('○ مشغولة', '○ Rented')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-[11px] text-[var(--ink-2)] text-center">
          {t(
            `مخطط الطابق ${floor} في مجمع ${building.nameAr} — اضغط على أي شقة لاستعراض مواصفاتها والبدء في الجولة الداخلية 360°`,
            `Floor ${floor} architectural plan for ${building.nameEn} — select any unit to inspect specs and enter the 360° Walkthrough`
          )}
        </p>
      </div>

      {/* Selected Apartment Details & 360° Walkthrough Launch Drawer (4 cols) */}
      <div className="lg:col-span-4 flex flex-col justify-between p-4 sm:p-5 bg-[var(--card)] space-y-3.5">
        <div className="space-y-3">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)]">
            <img
              src={activeProp.mainImage}
              alt={t(activeProp.titleAr, activeProp.titleEn)}
              className="h-full w-full object-cover"
            />
            <span
              className={`absolute top-3 start-3 rounded-[4px] px-2.5 py-1 text-[11px] font-semibold ${
                isAvailable
                  ? 'bg-[#532E3A]/92 text-[#F7EEEE]'
                  : 'bg-[#21191E]/85 text-[#C2AEB4]'
              }`}
            >
              {isAvailable ? t('متاحة الآن', 'Available Now') : t('مشغولة حالياً', 'Rented')}
            </span>
          </div>

          <div>
            <p className="eyebrow text-[var(--primary)]">
              {t(
                `الطابق ${floor} · شقة ${activeSlot.unitNumber}`,
                `FLOOR ${floor} · APT ${activeSlot.unitNumber}`
              )}
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[var(--accent)] mt-1 leading-snug">
              {displayUnitTitle}
            </h3>
            {!isExactDistrictUnit && (
              <p className="mt-1 text-[11px] text-[var(--ink-2)]">
                {t(
                  `نموذج تخطيط وتشطيب مماثل ضمن مجمع ${building.nameAr}`,
                  `Representative unit layout & interior finish for ${building.nameEn}`
                )}
              </p>
            )}
          </div>

          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10.5px] font-medium text-[var(--ink-2)]">
                {billingMode === 'monthly' ? t('الإيجار الشهري', 'Monthly') : t('الإيجار السنوي', 'Annual')}
              </p>
              <p className="font-display text-2xl font-semibold text-[var(--accent)] mt-0.5">
                {formatPrice(displayPrice, locale)}
              </p>
            </div>
            <div className="inline-flex rounded-[4px] border border-[var(--border)] bg-[var(--card)] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setBillingMode('monthly')}
                className={`rounded-[3px] px-2.5 py-1 cursor-pointer ${
                  billingMode === 'monthly'
                    ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                    : 'text-[var(--ink-2)]'
                }`}
              >
                {t('شهري', 'Mo')}
              </button>
              <button
                type="button"
                onClick={() => setBillingMode('annual')}
                className={`rounded-[3px] px-2.5 py-1 cursor-pointer ${
                  billingMode === 'annual'
                    ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                    : 'text-[var(--ink-2)]'
                }`}
              >
                {t('سنوي', 'Yr')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-2.5 text-center">
              <BedDouble className="h-4 w-4 text-[var(--primary)] mx-auto" />
              <p className="mt-1 font-semibold text-[var(--ink)]">
                {activeProp.classification === 'studio'
                  ? t('استديو', 'Studio')
                  : t(`${activeProp.rooms} غرف`, `${activeProp.rooms} Bed`)}
              </p>
            </div>
            <div className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-2.5 text-center">
              <Sofa className="h-4 w-4 text-[var(--primary)] mx-auto" />
              <p className="mt-1 font-semibold text-[var(--ink)]">
                {activeProp.halls > 0
                  ? t(`${activeProp.halls} صالة`, `${activeProp.halls} Hall`)
                  : t('مفتوحة', 'Open')}
              </p>
            </div>
            <div className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-2.5 text-center">
              <Bath className="h-4 w-4 text-[var(--primary)] mx-auto" />
              <p className="mt-1 font-semibold text-[var(--ink)]">
                {t(`${activeProp.bathrooms} حمام`, `${activeProp.bathrooms} Bath`)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--ink-2)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--primary)] shrink-0" />
            <span>
              {t(
                'مفروشة بالكامل · شاملة الكهرباء والمياه والإنترنت وتوثيق إيجار',
                'Fully furnished · Utilities, Wi-Fi & Ejar lease included'
              )}
            </span>
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => onOpenWalkthrough(activeProp)}
            className="btn-primary w-full text-xs"
          >
            <Eye className="h-4 w-4" />
            <span>{t('ابدأ الجولة الداخلية 360°', 'Start 360° Interior Walkthrough')}</span>
          </button>
          <Link
            to={`/properties/${activeProp.slug}`}
            className="btn-outline-dark w-full !py-2.5 text-xs"
          >
            <span>{t('صفحة الشقة والحجز الكامل', 'Full Apartment Page & Booking')}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
