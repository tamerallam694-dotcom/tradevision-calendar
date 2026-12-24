import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Globe2,
  Home,
  MoreHorizontal,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';

type Region = 'all' | 'america' | 'europe' | 'japan';
type Impact = 'مرتفع' | 'متوسط' | 'منخفض';

type RegionInfo = {
  id: Exclude<Region, 'all'>;
  name: string;
  flag: string;
  events: number;
  position: string;
};

type EconomicEvent = {
  id: number;
  title: string;
  country: string;
  region: Exclude<Region, 'all'>;
  flag: string;
  impact: Impact;
  time: string;
};

const regions: RegionInfo[] = [
  {
    id: 'america',
    name: 'أمريكا',
    flag: 'https://flagcdn.com/w80/us.png',
    events: 12,
    position: 'america',
  },
  {
    id: 'europe',
    name: 'أوروبا',
    flag: 'https://flagcdn.com/w80/eu.png',
    events: 8,
    position: 'europe',
  },
  {
    id: 'japan',
    name: 'اليابان',
    flag: 'https://flagcdn.com/w80/jp.png',
    events: 5,
    position: 'japan',
  },
];

const economicEvents: EconomicEvent[] = [
  {
    id: 1,
    title: 'مؤشر أسعار المستهلك (CPI)',
    country: 'أمريكا',
    region: 'america',
    flag: 'https://flagcdn.com/w80/us.png',
    impact: 'مرتفع',
    time: '15:30',
  },
  {
    id: 2,
    title: 'قرار الفائدة للبنك المركزي الأوروبي',
    country: 'منطقة اليورو',
    region: 'europe',
    flag: 'https://flagcdn.com/w80/eu.png',
    impact: 'مرتفع',
    time: '18:00',
  },
  {
    id: 3,
    title: 'مؤشر ثقة الأعمال (Tankan)',
    country: 'اليابان',
    region: 'japan',
    flag: 'https://flagcdn.com/w80/jp.png',
    impact: 'متوسط',
    time: '02:50',
  },
  {
    id: 4,
    title: 'مبيعات التجزئة',
    country: 'أمريكا',
    region: 'america',
    flag: 'https://flagcdn.com/w80/us.png',
    impact: 'متوسط',
    time: '15:30',
  },
  {
    id: 5,
    title: 'الناتج المحلي الإجمالي (ربع سنوي)',
    country: 'منطقة اليورو',
    region: 'europe',
    flag: 'https://flagcdn.com/w80/eu.png',
    impact: 'منخفض',
    time: '12:00',
  },
  {
    id: 6,
    title: 'طلبات إعانة البطالة',
    country: 'أمريكا',
    region: 'america',
    flag: 'https://flagcdn.com/w80/us.png',
    impact: 'منخفض',
    time: '17:00',
  },
];

const navItems = [
  { label: 'الرئيسية', icon: Home },
  { label: 'التقويم', icon: CalendarDays, active: true },
  { label: 'التنبيهات', icon: Bell, count: 3 },
  { label: 'المزيد', icon: MoreHorizontal },
];

function App() {
  const [selectedRegion, setSelectedRegion] = useState<Region>('all');
  const [selectedImpact, setSelectedImpact] = useState<Impact | 'الكل'>('الكل');
  const [isDark, setIsDark] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const visibleEvents = useMemo(
    () =>
      economicEvents.filter(
        (event) =>
          (selectedRegion === 'all' || event.region === selectedRegion) &&
          (selectedImpact === 'الكل' || event.impact === selectedImpact),
      ),
    [selectedImpact, selectedRegion],
  );

  const handleRegionSelect = (region: Region) => {
    setSelectedRegion((currentRegion) => (currentRegion === region ? 'all' : region));
  };

  return (
    <main className={`app-shell${isDark ? ' dark' : ''}`} dir="rtl">
      <div className="app-frame">
        <header className="topbar">
          <button className="icon-button back-button" aria-label="العودة">
            <ArrowLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="brand" aria-label="TradeVision">
            <div className="brand-mark">
              <TrendingUp size={23} strokeWidth={2.6} />
            </div>
            <div className="brand-copy">
              <strong>
                Trade<span>Vision</span>
              </strong>
              <small>التقويم الاقتصادي</small>
            </div>
          </div>
          <div className="topbar-actions">
            <button className="icon-button search-button" aria-label="بحث">
              <Search size={19} />
            </button>
            <button
              className="icon-button theme-button"
              aria-label={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
              onClick={() => setIsDark((current) => !current)}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <section className="date-toolbar" aria-label="اختيار التاريخ">
          <button className="date-arrow" aria-label="اليوم السابق">
            <ChevronRight size={18} />
          </button>
          <div className="date-pill">
            <CalendarDays size={18} />
            <span>اليوم، الأربعاء 12 يونيو</span>
            <small>2024</small>
          </div>
          <button className="date-arrow" aria-label="اليوم التالي">
            <ChevronLeft size={18} />
          </button>
        </section>

        <section className="world-card" aria-labelledby="world-title">
          <div className="section-heading world-heading">
            <div className="heading-icon"><Globe2 size={20} /></div>
            <div>
              <h1 id="world-title">الأحداث حول العالم</h1>
              <p>اضغط على منطقة للتصفية</p>
            </div>
            <button className="text-action" onClick={() => handleRegionSelect('all')}>
              عرض الكل <ChevronDown size={15} />
            </button>
          </div>

          <div className="world-map" aria-label="خريطة الأحداث حول العالم">
            <div className="map-grid" />
            {regions.map((region) => (
              <button
                className={`map-region ${region.position}${selectedRegion === region.id ? ' selected' : ''}`}
                key={region.id}
                onClick={() => handleRegionSelect(region.id)}
                aria-pressed={selectedRegion === region.id}
              >
                <span className="region-label">
                  <span className="flag-circle"><img src={region.flag} alt="" /></span>
                  <span className="region-name">{region.name}</span>
                  <span className="event-count">{region.events} أحداث</span>
                </span>
                <span className="map-pin"><span /></span>
              </button>
            ))}
          </div>

          <div className="filter-row" aria-label="تصفية حسب المنطقة">
            <FilterChip label="الكل" active={selectedRegion === 'all'} onClick={() => handleRegionSelect('all')} icon={<Globe2 size={15} />} />
            <FilterChip label="أمريكا" active={selectedRegion === 'america'} onClick={() => handleRegionSelect('america')} flag="https://flagcdn.com/w40/us.png" />
            <FilterChip label="أوروبا" active={selectedRegion === 'europe'} onClick={() => handleRegionSelect('europe')} flag="https://flagcdn.com/w40/eu.png" />
            <FilterChip label="اليابان" active={selectedRegion === 'japan'} onClick={() => handleRegionSelect('japan')} flag="https://flagcdn.com/w40/jp.png" />
            <button className={`filter-chip filter-trigger${isFilterOpen ? ' active' : ''}`} onClick={() => setIsFilterOpen((current) => !current)}>
              <SlidersHorizontal size={16} />
              <span>تصفية</span>
            </button>
          </div>

          {isFilterOpen && (
            <div className="filter-panel">
              <div className="filter-panel-head">
                <strong>مستوى التأثير</strong>
                <button className="close-filter" aria-label="إغلاق التصفية" onClick={() => setIsFilterOpen(false)}><X size={16} /></button>
              </div>
              <div className="impact-options">
                {(['الكل', 'مرتفع', 'متوسط', 'منخفض'] as const).map((impact) => (
                  <button
                    className={`impact-option ${impactClass(impact)}${selectedImpact === impact ? ' selected' : ''}`}
                    key={impact}
                    onClick={() => setSelectedImpact(impact)}
                  >
                    {impact}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="events-section" aria-labelledby="events-title">
          <div className="events-heading">
            <div>
              <h2 id="events-title">أحداث اليوم</h2>
              <span>{visibleEvents.length} حدث متاح</span>
            </div>
            <button className="view-all" onClick={() => { setSelectedRegion('all'); setSelectedImpact('الكل'); }}>
              عرض الجميع <ChevronLeft size={16} />
            </button>
          </div>

          <div className="event-list">
            {visibleEvents.length > 0 ? visibleEvents.map((event) => (
              <article className="event-card" key={event.id}>
                <div className="event-main">
                  <img className="event-flag" src={event.flag} alt="" />
                  <div className="event-copy">
                    <h3>{event.title}</h3>
                    <p>{event.country}</p>
                  </div>
                </div>
                <div className="event-meta">
                  <span className={`impact-badge ${impactClass(event.impact)}`}>{event.impact}</span>
                  <span className="event-time"><Clock3 size={14} /> {event.time}</span>
                  <small>GMT+3</small>
                </div>
                <ChevronLeft className="event-chevron" size={17} />
              </article>
            )) : (
              <div className="empty-state">
                <CalendarDays size={25} />
                <strong>لا توجد أحداث بهذا الاختيار</strong>
                <button onClick={() => { setSelectedRegion('all'); setSelectedImpact('الكل'); }}>إظهار كل الأحداث</button>
              </div>
            )}
          </div>
        </section>
      </div>

      <nav className="bottom-nav" aria-label="التنقل الرئيسي">
        <div className="bottom-nav-inner">
          {navItems.map(({ label, icon: Icon, active, count }) => (
            <button className={`nav-item${active ? ' active' : ''}`} key={label}>
              <span className="nav-icon"><Icon size={21} strokeWidth={active ? 2.3 : 1.9} />{count && <b>{count}</b>}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}

type FilterChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
  flag?: string;
  icon?: React.ReactNode;
};

function FilterChip({ label, active, onClick, flag, icon }: FilterChipProps) {
  return (
    <button className={`filter-chip${active ? ' active' : ''}`} onClick={onClick}>
      {flag && <img src={flag} alt="" />}
      {icon}
      <span>{label}</span>
    </button>
  );
}

function impactClass(impact: Impact | 'الكل') {
  if (impact === 'مرتفع') return 'high';
  if (impact === 'متوسط') return 'medium';
  if (impact === 'منخفض') return 'low';
  return 'all';
}

export default App;
