import React, { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown, ArrowDownRight, ArrowRight, BarChart3, Check, Droplets,
  Gauge, Globe2, Leaf, Menu, Recycle, RotateCcw, ShieldCheck, Sprout, Waves, X,
} from 'lucide-react';
import {
  Cell, Pie, PieChart, ResponsiveContainer, Tooltip,
} from 'recharts';

const links = [
  { to: '/', label: 'Home' },
  { to: '/resources', label: 'Water resources' },
  { to: '/groundwater', label: 'Groundwater' },
  { to: '/rainwater-calculator', label: 'Rainwater calculator' },
  { to: '/allocation-simulator', label: 'Allocation simulator' },
  { to: '/management', label: 'Management' },
  { to: '/india-sdg6', label: 'India & SDG 6' },
  { to: '/about', label: 'About project' },
];

const allocationCategories = [
  { key: 'agriculture', label: 'Agriculture', color: '#1fae91' },
  { key: 'domestic', label: 'Domestic', color: '#3295d3' },
  { key: 'industry', label: 'Industry', color: '#f0a94b' },
  { key: 'environment', label: 'Environment', color: '#7563d8' },
];

const defaultAllocation = {
  available: '1000000',
  agriculture: '500000',
  domestic: '200000',
  industry: '150000',
  environment: '100000',
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="AquaWise home">
            <span className="brand-mark"><Droplets size={23} strokeWidth={2.2} /></span>
            <span className="brand-name">aqua<span>wise</span><small>WATER, WISELY MANAGED</small></span>
          </Link>
          <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="header-cta" to="/allocation-simulator">Explore simulator <ArrowRight size={15} /></Link>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/groundwater" element={<GroundwaterPage />} />
          <Route path="/rainwater-calculator" element={<RainwaterPage />} />
          <Route path="/allocation-simulator" element={<AllocationPage />} />
          <Route path="/management" element={<ManagementPage />} />
          <Route path="/india-sdg6" element={<IndiaPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</div>;
}

function PageIntro({ eyebrow, title, description, icon: Icon }) {
  return (
    <section className="page-intro">
      <div className="page-intro-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {Icon && <div className="intro-icon"><Icon size={28} /></div>}
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <div className={`section-heading ${center ? 'centered' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function StatCard({ value, unit, label, icon: Icon, tone = 'mint', source }) {
  return (
    <article className="stat-card">
      <span className={`stat-icon ${tone}`}><Icon size={19} /></span>
      <p className="stat-value">{value}<span>{unit}</span></p>
      <p className="stat-label">{label}</p>
      {source && <small>{source}</small>}
    </article>
  );
}

function FeatureCard({ to, number, icon: Icon, title, description, action = 'Explore topic' }) {
  return (
    <Link to={to} className="feature-card">
      <div className="feature-card-top"><span className="feature-icon"><Icon size={21} /></span><span className="feature-number">{number}</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="text-link">{action}<ArrowRight size={15} /></span>
    </Link>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <Eyebrow light>INTEGRATED WATER RESOURCE MANAGEMENT</Eyebrow>
          <h1>Every drop has<br />a <span>greater purpose.</span></h1>
          <p>Explore how thoughtful planning, responsible use, and healthy ecosystems can shape a more water-secure future.</p>
          <div className="hero-actions">
            <Link to="/allocation-simulator" className="button button-aqua">Try the water simulator <ArrowRight size={16} /></Link>
            <Link to="/resources" className="button button-outline-light">Explore the system <ArrowDown size={16} /></Link>
          </div>
          <div className="hero-note"><span className="status-dot" /> An educational prototype for a water-aware future</div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-watermark"><Droplets size={142} strokeWidth={1} /></div>
          <div className="hero-data-card"><span className="mini-label">INDIA · 2025</span><strong>407.75 <small>BCM</small></strong><span>annual extractable groundwater</span><div className="mini-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
          <div className="hero-caption"><span className="caption-line" /> A shared resource. A shared responsibility.</div>
        </div>
        <div className="hero-bottom"><span>01 / 08</span><span className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>WATER IS LIFE</span></div>
      </section>

      <section className="stats-section section-pad">
        <div className="stats-intro"><Eyebrow>THE RESOURCE WE SHARE</Eyebrow><h2>Understanding the<br />water beneath the numbers.</h2><p>Groundwater is a vital part of India’s water picture. These national assessment figures help inform more sustainable decisions.</p></div>
        <div className="stats-grid">
          <StatCard value="448.52" unit=" BCM" label="Annual groundwater recharge" icon={Waves} source="2025 national assessment" />
          <StatCard value="407.75" unit=" BCM" label="Annual extractable resources" icon={Droplets} tone="blue" source="2025 national assessment" />
          <StatCard value="247.22" unit=" BCM" label="Annual groundwater extraction" icon={Gauge} tone="amber" source="2025 national assessment" />
        </div>
        <p className="source-note">Source: Central Ground Water Board (CGWB), <em>Dynamic Ground Water Resources of India, 2025</em>. BCM = billion cubic metres. Values are national assessment figures, not real-time measurements.</p>
      </section>

      <section className="explore-section section-pad">
        <SectionHeading eyebrow="EXPLORE AQUAWISE" title="A connected view of water" description="From the source to the tap and back to the watershed, every part of water management is connected." />
        <div className="feature-grid">
          <FeatureCard to="/resources" number="01" icon={Waves} title="Water resources" description="Meet the interconnected sources that sustain people, farms, industry, and nature." />
          <FeatureCard to="/groundwater" number="02" icon={Droplets} title="Groundwater" description="Explore aquifers, recharge, and the balance beneath our feet." />
          <FeatureCard to="/management" number="03" icon={Recycle} title="Water management" description="Discover practical pathways to use water more efficiently and reuse it." />
          <FeatureCard to="/india-sdg6" number="04" icon={Globe2} title="India & SDG 6" description="Connect integrated planning with global goals and Indian initiatives." />
        </div>
      </section>

      <section className="tool-banner section-pad">
        <div className="tool-banner-copy"><Eyebrow light>LEARN BY DOING</Eyebrow><h2>Turn water awareness<br />into better decisions.</h2><p>Try two simple, educational tools. Adjust the assumptions and see how everyday choices change the numbers.</p><div className="tool-banner-links"><Link to="/rainwater-calculator" className="button button-white">Rainwater calculator <ArrowRight size={15} /></Link><Link to="/allocation-simulator" className="button button-outline-light">Allocation simulator <ArrowRight size={15} /></Link></div></div>
        <div className="banner-illustration" aria-hidden="true"><div className="banner-ring ring-a" /><div className="banner-ring ring-b" /><div className="banner-drop"><Droplets size={54} /></div><div className="banner-chip chip-one"><Leaf size={15} /> reuse</div><div className="banner-chip chip-two"><Waves size={15} /> conserve</div></div>
      </section>

      <section className="home-bottom section-pad">
        <div className="home-bottom-icon"><ShieldCheck size={24} /></div>
        <div><h3>Built for learning, not live monitoring.</h3><p>AquaWise is an academic prototype. Figures and calculator outputs are educational and do not represent live infrastructure or official operational advice.</p></div>
        <Link to="/about" className="text-link">About this project <ArrowRight size={15} /></Link>
      </section>
    </>
  );
}

function ResourcesPage() {
  const resources = [
    { icon: Waves, name: 'Surface water', tag: 'RIVERS · LAKES · RESERVOIRS', desc: 'Water that collects or flows over land. Rivers, lakes, wetlands, and reservoirs support ecosystems, livelihoods, irrigation, and public supply.', detail: 'Its availability changes with seasons, rainfall, land use, and upstream withdrawals. Healthy catchments help maintain both water quality and flow.' },
    { icon: Droplets, name: 'Groundwater', tag: 'AQUIFERS · WELLS · SPRINGS', desc: 'Water stored below the ground in pores and fractures of soil and rock. It is accessed through wells and can sustain rivers during dry periods.', detail: 'Groundwater often responds slowly to use and recharge. Managing it well means understanding local aquifers and balancing withdrawals with replenishment.' },
    { icon: Sprout, name: 'Rainwater', tag: 'PRECIPITATION · RUNOFF · RECHARGE', desc: 'Rain is a renewable source that can be captured where it falls, stored for later use, or guided into the ground to replenish aquifers.', detail: 'Rooftop collection, rain gardens, and local recharge structures can reduce runoff and make rainfall more useful at the household and community scale.' },
    { icon: Globe2, name: 'Glaciers & freshwater', tag: 'SNOW · ICE · HEADWATERS', desc: 'Glaciers and seasonal snow store freshwater and feed rivers, particularly in mountain regions. Their meltwater contributes to downstream flows.', detail: 'A small share of Earth’s water is freshwater, and much of it is held in ice or underground. Protecting headwaters supports communities far downstream.' },
  ];
  return (
    <PageLayout>
      <PageIntro eyebrow="THE WATER CYCLE" title={<>One resource, many<br /><span>connected sources.</span></>} description="Water moves through landscapes, aquifers, rivers, and communities. Understanding those connections is the first step to managing them responsibly." icon={Waves} />
      <section className="content-section">
        <SectionHeading eyebrow="A SHARED WATER SYSTEM" title="Where water comes from" description="Each source has its own rhythms, benefits, and pressures. Sustainable planning considers them together." />
        <div className="resource-grid">{resources.map(({ icon: Icon, name, tag, desc, detail }, index) => <article className="resource-card" key={name}><div className="resource-card-top"><span className="resource-icon"><Icon size={22} /></span><span className="resource-index">0{index + 1}</span></div><span className="card-kicker">{tag}</span><h3>{name}</h3><p>{desc}</p><div className="resource-detail">{detail}</div></article>)}</div>
      </section>
      <section className="two-column-section">
        <div><Eyebrow>AVAILABILITY IS NOT EQUAL ACCESS</Eyebrow><h2>Scarcity is about more than rainfall.</h2></div>
        <div><p>Water availability varies by place and season. Even where water exists, pollution, infrastructure gaps, competing demand, and unequal access can make safe water scarce.</p><p>In India, monsoon variability, population and agricultural demand, groundwater stress, floods, droughts, and water-quality challenges make coordinated basin-level planning important.</p><Callout icon={ShieldCheck} title="Think in connections">Water quantity, water quality, ecosystems, and the needs of people are linked. Decisions in one part of a catchment affect the others.</Callout></div>
      </section>
      <div className="page-next"><span>Continue exploring</span><Link to="/groundwater">Groundwater management <ArrowRight size={16} /></Link></div>
    </PageLayout>
  );
}

function Callout({ icon: Icon, title, children }) {
  return <div className="callout"><span className="callout-icon"><Icon size={19} /></span><div><strong>{title}</strong><p>{children}</p></div></div>;
}

function PageLayout({ children }) {
  return <div className="page-wrap">{children}</div>;
}

function GroundwaterPage() {
  return (
    <PageLayout>
      <PageIntro eyebrow="BELOW THE SURFACE" title={<>A hidden reserve<br /><span>that needs balance.</span></>} description="Groundwater supports homes, farms, and ecosystems. Understanding how it moves and replenishes helps us protect this shared resource." icon={Droplets} />
      <section className="groundwater-lead">
        <div><Eyebrow>THE UNDERGROUND SYSTEM</Eyebrow><h2>Out of sight.<br />Never out of the picture.</h2><p>An aquifer is a water-bearing layer of permeable rock, sediment, or fractured material that stores and transmits groundwater. Wells draw from this connected underground system.</p><p>When abstraction persistently exceeds recharge, water levels can fall. This may raise pumping costs, reduce well yields, and affect connected streams and wetlands.</p></div>
        <div className="water-cycle-card"><div className="cycle-label">AQUIFER AT A GLANCE</div><div className="cycle-stat"><span>01</span><div><strong>Recharge</strong><small>Water infiltrates through soil</small></div><ArrowDownRight size={18} /></div><div className="cycle-stat"><span>02</span><div><strong>Storage</strong><small>Water moves through aquifer layers</small></div><ArrowDownRight size={18} /></div><div className="cycle-stat"><span>03</span><div><strong>Use & discharge</strong><small>Wells, springs, and streams</small></div></div></div>
      </section>
      <section className="diagram-section">
        <div className="diagram-heading"><div><Eyebrow>ILLUSTRATIVE CROSS-SECTION</Eyebrow><h2>What lies beneath</h2></div><span className="diagram-tag"><span /> NOT TO SCALE</span></div>
        <AquiferDiagram />
        <p className="diagram-caption">Illustrative educational diagram. Actual geology, water-table depth, and recharge conditions vary by location.</p>
      </section>
      <section className="content-section compact">
        <SectionHeading eyebrow="RECHARGE WITH CARE" title="Giving groundwater a chance to recover" description="Artificial recharge helps increase infiltration into suitable aquifers. It must be designed for local geology and water quality." />
        <div className="method-grid">
          <MethodCard num="01" title="Percolation ponds" body="Shallow basins hold runoff temporarily, allowing water to infiltrate where soil and geology are suitable." />
          <MethodCard num="02" title="Recharge pits & trenches" body="Small structures direct filtered rooftop or surface runoff into permeable ground layers." />
          <MethodCard num="03" title="Check dams" body="Low barriers slow seasonal flows in suitable drainage channels and can increase local infiltration." />
        </div>
        <Callout icon={ShieldCheck} title="Recharge needs safeguards">Only clean, appropriately filtered water should be directed toward aquifers. Local hydrogeology and applicable technical guidance should inform any real project.</Callout>
      </section>
      <SourceLine>Groundwater resource figures: Central Ground Water Board, Dynamic Ground Water Resources of India, 2025. Diagram and methods are educational illustrations.</SourceLine>
    </PageLayout>
  );
}

function AquiferDiagram() {
  return (
    <div className="aquifer-diagram" role="img" aria-label="Cross-section of soil, water table, unsaturated zone, aquifer and bedrock, showing rain infiltration, a well, and a recharge pond">
      <div className="diagram-sky"><span className="rain-streak rain-one" /><span className="rain-streak rain-two" /><span className="rain-streak rain-three" /><span className="diagram-label label-rain">Rainfall</span><span className="sun-disc" /></div>
      <div className="diagram-ground"><div className="ground-topline" /><div className="ground-layer soil-layer" /><div className="ground-layer unsat-layer" /><div className="water-table"><span>WATER TABLE</span></div><div className="ground-layer aquifer-layer"><span className="aquifer-label">PERMEABLE AQUIFER</span><span className="water-flow flow-one" /><span className="water-flow flow-two" /><span className="water-flow flow-three" /></div><div className="ground-layer rock-layer"><span>LOW-PERMEABILITY BEDROCK</span></div><div className="recharge-pool" /><div className="diagram-well"><span className="well-top" /><span className="well-pipe" /><span className="well-water" /><span className="well-pump">WELL</span></div><div className="infiltration-arrow arrow-left" /><div className="infiltration-arrow arrow-mid" /><div className="diagram-label label-unsat">Unsaturated zone</div><div className="diagram-label label-recharge">Recharge area</div></div>
    </div>
  );
}

function MethodCard({ num, title, body }) {
  return <article className="method-card"><span>{num}</span><h3>{title}</h3><p>{body}</p></article>;
}

function SourceLine({ children }) {
  return <p className="source-line">{children}</p>;
}

function RainwaterPage() {
  const [area, setArea] = useState('100');
  const [rainfall, setRainfall] = useState('1000');
  const [coefficient, setCoefficient] = useState('0.8');
  const [touched, setTouched] = useState(false);
  const areaNumber = Number(area);
  const rainNumber = Number(rainfall);
  const coefficientNumber = Number(coefficient);
  const valid = area.trim() !== '' && rainfall.trim() !== '' && coefficient.trim() !== ''
    && Number.isFinite(areaNumber) && areaNumber > 0
    && Number.isFinite(rainNumber) && rainNumber >= 0
    && Number.isFinite(coefficientNumber) && coefficientNumber >= 0 && coefficientNumber <= 1;
  const litres = valid ? areaNumber * rainNumber * coefficientNumber : 0;
  const format = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n);

  function reset() {
    setArea('100');
    setRainfall('1000');
    setCoefficient('0.8');
    setTouched(false);
  }

  return (
    <PageLayout>
      <PageIntro eyebrow="INTERACTIVE TOOL · 01" title={<>Make rain work<br /><span>for your roof.</span></>} description="Estimate the potential rainwater your roof could collect in a year. Adjust the inputs to explore a simple, illustrative calculation." icon={Droplets} />
      <section className="calculator-layout">
        <div className="calculator-panel">
          <div className="panel-title"><span className="panel-icon"><Gauge size={20} /></span><div><h2>Enter your estimates</h2><p>Use local rainfall data when available.</p></div></div>
          <div className="form-field"><label htmlFor="roof-area">Roof area <span>(square metres)</span></label><div className="input-wrap"><input id="roof-area" type="number" min="0.01" step="any" value={area} onChange={(e) => setArea(e.target.value)} onBlur={() => setTouched(true)} /><span>m²</span></div>{touched && area.trim() !== '' && (!Number.isFinite(areaNumber) || areaNumber <= 0) && <small className="field-error">Enter a roof area greater than zero.</small>}</div>
          <div className="form-field"><label htmlFor="annual-rainfall">Annual rainfall <span>(millimetres)</span></label><div className="input-wrap"><input id="annual-rainfall" type="number" min="0" step="any" value={rainfall} onChange={(e) => setRainfall(e.target.value)} onBlur={() => setTouched(true)} /><span>mm</span></div>{touched && rainfall.trim() !== '' && (!Number.isFinite(rainNumber) || rainNumber < 0) && <small className="field-error">Rainfall must be zero or more.</small>}</div>
          <div className="form-field"><label htmlFor="runoff">Runoff coefficient <span>(0–1)</span></label><div className="input-wrap"><input id="runoff" type="number" min="0" max="1" step="0.01" value={coefficient} onChange={(e) => setCoefficient(e.target.value)} onBlur={() => setTouched(true)} /><span>factor</span></div>{touched && coefficient.trim() !== '' && (!Number.isFinite(coefficientNumber) || coefficientNumber < 0 || coefficientNumber > 1) && <small className="field-error">Use a coefficient between 0 and 1.</small>}<small className="field-hint">The share of rainfall that can be collected after losses.</small></div>
          <div className="formula-box"><span>THE FORMULA</span><strong>Area × rainfall × runoff coefficient</strong><small>1 mm of rain on 1 m² = 1 litre</small></div>
          <button className="button button-quiet" onClick={reset}><RotateCcw size={15} /> Reset example</button>
        </div>
        <div className="result-panel">
          <div className="result-panel-top"><span>ESTIMATED ANNUAL HARVEST</span><span className="result-pill"><span /> ILLUSTRATIVE</span></div>
          {valid ? <><div className="result-number">{format(litres)}<span>litres</span></div><div className="result-secondary">{format(litres / 1000)} <span>kilolitres</span></div><div className="result-divider" /><div className="calculation-breakdown"><span>Calculation breakdown</span><p>{format(areaNumber)} m² <b>×</b> {format(rainNumber)} mm <b>×</b> {format(coefficientNumber)} <b>=</b> {format(litres)} L</p></div><div className="result-footnote"><Check size={16} /> Estimated potential based on the inputs above.</div></> : <div className="invalid-result"><ShieldCheck size={28} /><h3>Check your inputs</h3><p>Enter a positive roof area, non-negative rainfall, and a runoff coefficient from 0 to 1.</p></div>}
        </div>
      </section>
      <Callout icon={Globe2} title="An estimate, not a guarantee">Actual collection depends on rainfall distribution, roof material, first-flush diversion, storage capacity, maintenance, and local regulations.</Callout>
      <div className="page-next"><span>Continue exploring</span><Link to="/allocation-simulator">Try the allocation simulator <ArrowRight size={16} /></Link></div>
    </PageLayout>
  );
}

function AllocationPage() {
  const [values, setValues] = useState(() => {
    try {
      const saved = localStorage.getItem('aquawise-allocation-v1');
      if (!saved) return defaultAllocation;
      const parsed = JSON.parse(saved);
      return Object.fromEntries(Object.keys(defaultAllocation).map((key) => [key, typeof parsed[key] === 'string' || typeof parsed[key] === 'number' ? String(parsed[key]) : defaultAllocation[key]]));
    } catch (error) {
      console.error('Unable to load saved allocation settings.', error);
      return defaultAllocation;
    }
  });
  const [notice, setNotice] = useState('');
  useEffect(() => {
    try {
      localStorage.setItem('aquawise-allocation-v1', JSON.stringify(values));
    } catch (error) {
      console.error('Unable to save allocation settings.', error);
      setNotice('Your browser could not save these settings. The simulator still works for this visit.');
    }
  }, [values]);
  const availableText = values.available.trim();
  const available = Number(values.available);
  const amounts = allocationCategories.map(({ key, label, color }) => ({ name: label, value: Number(values[key]), color, key }));
  const inputsValid = availableText !== '' && Number.isFinite(available) && available > 0
    && amounts.every(({ value, key }) => values[key].trim() !== '' && Number.isFinite(value) && value >= 0);
  const total = inputsValid ? amounts.reduce((sum, item) => sum + item.value, 0) : 0;
  const remaining = inputsValid ? available - total : 0;
  const exceeded = inputsValid && total > available;
  const format = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n);
  const chartData = inputsValid
    ? [...amounts.filter((item) => item.value > 0), ...(remaining > 0 ? [{ key: 'remaining', name: 'Remaining', value: remaining, color: '#e8eef0' }] : [])]
    : [];

  function update(key, value) {
    setNotice('');
    setValues((current) => ({ ...current, [key]: value }));
  }
  function reset() {
    setValues({ available: '', agriculture: '', domestic: '', industry: '', environment: '' });
    setNotice('');
  }
  function loadExample() {
    setValues(defaultAllocation);
    setNotice('');
  }

  return (
    <PageLayout>
      <PageIntro eyebrow="INTERACTIVE TOOL · 02" title={<>A fairer balance<br /><span>starts with a plan.</span></>} description="Explore how a limited water budget could be shared across different needs. Adjust the values and see the balance update instantly." icon={BarChart3} />
      <div className="simulator-note"><span className="simulator-note-icon"><ShieldCheck size={18} /></span><p><strong>Illustrative scenario only.</strong> This tool does not provide operational guidance or represent real-time water availability.</p></div>
      <section className="simulator-layout">
        <div className="calculator-panel simulator-input-panel">
          <div className="panel-title"><span className="panel-icon"><Droplets size={20} /></span><div><h2>Set the water budget</h2><p>Enter volumes in litres.</p></div></div>
          <div className="form-field"><label htmlFor="total-available">Total available water</label><div className="input-wrap"><input id="total-available" type="number" min="0" step="any" value={values.available} onChange={(e) => update('available', e.target.value)} placeholder="e.g. 1,000,000" /><span>litres</span></div></div>
          <div className="allocation-input-heading"><span>Allocate across sectors</span><span>VOLUME · L</span></div>
          {allocationCategories.map(({ key, label, color }) => (
            <div className="allocation-field" key={key}><span className="allocation-dot" style={{ backgroundColor: color }} /><label htmlFor={`allocation-${key}`}>{label}</label><div className="allocation-input-wrap"><input id={`allocation-${key}`} type="number" min="0" step="any" value={values[key]} onChange={(e) => update(key, e.target.value)} placeholder="0" /><span>L</span></div></div>
          ))}
          {inputsValid && <div className="budget-line"><span>Total allocated</span><strong>{format(total)} L</strong></div>}
          {!inputsValid && <p className="input-validation">Enter a positive available volume and non-negative allocations.</p>}
          <div className="simulator-actions"><button className="button button-quiet" onClick={reset}><RotateCcw size={15} /> Reset</button><button className="button button-soft" onClick={loadExample}><ArrowDownRight size={15} /> Load example</button></div>
          {notice && <p className="storage-warning" role="status">{notice}</p>}
        </div>
        <div className="simulator-results">
          <div className={`balance-banner ${!inputsValid ? 'balance-idle' : exceeded ? 'balance-alert' : 'balance-ok'}`}>
            <span className="balance-icon">{inputsValid ? (exceeded ? <ShieldCheck size={19} /> : <Check size={19} />) : <Gauge size={19} />}</span>
            <div><strong>{!inputsValid ? 'Complete the budget' : exceeded ? 'Allocation exceeds availability' : 'Within the available budget'}</strong><p>{!inputsValid ? 'Add valid water volumes to see the balance.' : exceeded ? `Reduce allocations by ${format(Math.abs(remaining))} L to balance the budget.` : 'Current allocations fit within the water budget.'}</p></div>
          </div>
          <div className="allocation-chart-card">
            <div className="chart-card-heading"><div><h2>Allocation overview</h2><p>Share of total available water</p></div><span className="chart-live"><i /> LIVE</span></div>
            <div className="chart-content">
              <div className="donut-wrap">
                {inputsValid && chartData.length > 0 ? <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius="66%" outerRadius="92%" paddingAngle={3} stroke="none">{chartData.map((item) => <Cell key={item.key} fill={item.color} />)}</Pie><Tooltip formatter={(value) => [`${format(Number(value))} L`, 'Allocated']} contentStyle={{ borderRadius: '12px', border: '1px solid #e8eef0', fontSize: '12px' }} /></PieChart></ResponsiveContainer> : <div className="donut-empty"><Droplets size={24} /><span>Enter allocations</span></div>}
                {inputsValid && <div className="donut-center"><strong>{format((total / available) * 100)}<small>%</small></strong><span>allocated</span></div>}
              </div>
              <div className="chart-legend">
                {allocationCategories.map((item) => {
                  const amount = inputsValid ? Number(values[item.key]) : 0;
                  return <div className="legend-row" key={item.key}><span className="legend-label"><i style={{ backgroundColor: item.color }} />{item.label}</span><span>{inputsValid ? format((amount / available) * 100) : '—'}%</span></div>;
                })}
                {inputsValid && remaining > 0 && <div className="legend-row"><span className="legend-label"><i style={{ backgroundColor: '#e8eef0' }} />Remaining</span><span>{format((remaining / available) * 100)}%</span></div>}
              </div>
            </div>
            {inputsValid && <div className="balance-summary"><div><span>Total allocated</span><strong>{format(total)} <small>L</small></strong></div><div className={remaining < 0 ? 'negative' : ''}><span>{remaining < 0 ? 'Over budget' : 'Remaining'}</span><strong>{format(remaining)} <small>L</small></strong></div></div>}
          </div>
        </div>
      </section>
      <Callout icon={ShieldCheck} title="Water allocation is context-specific">Real-world allocation requires reliable local data, community participation, legal frameworks, and ecosystem needs. This simplified simulator is for classroom exploration only.</Callout>
      <SourceLine>Simulator preferences are saved in this browser’s local storage. No data is sent to a server.</SourceLine>
    </PageLayout>
  );
}

function ManagementPage() {
  const items = [
    { icon: Sprout, title: 'Efficient irrigation', body: 'Match irrigation to crop needs and local conditions. Practices such as scheduling, soil-moisture awareness, and well-maintained delivery systems can help reduce avoidable losses.' },
    { icon: Droplets, title: 'Domestic conservation', body: 'Fix leaks, choose water-efficient fixtures, and use water thoughtfully outdoors. Small household choices add up when supported by reliable services and public awareness.' },
    { icon: Gauge, title: 'Industrial water management', body: 'Measure water use, improve process efficiency, segregate wastewater streams, and identify safe opportunities to recirculate water within facilities.' },
    { icon: Recycle, title: 'Wastewater treatment', body: 'Treat wastewater to a standard appropriate for its intended discharge or reuse. Good operations protect health, rivers, lakes, and downstream users.' },
    { icon: RotateCcw, title: 'Recycling & reuse', body: 'Fit-for-purpose reuse can reduce demand on freshwater sources. Clear quality standards, monitoring, and safe handling are essential.' },
    { icon: Leaf, title: 'Watershed management', body: 'Coordinate land, water, and vegetation management across a catchment to support infiltration, soil health, cleaner flows, and ecosystem resilience.' },
  ];
  return (
    <PageLayout>
      <PageIntro eyebrow="BETTER USE, BETTER OUTCOMES" title={<>Make every use<br /><span>count for more.</span></>} description="Water management connects daily habits with infrastructure, farming, industry, and landscape stewardship. Progress comes from combining practical actions." icon={Recycle} />
      <section className="content-section">
        <SectionHeading eyebrow="A PRACTICAL TOOLKIT" title="Six levers for smarter water use" description="Different places need different solutions. These approaches work best when adapted to local needs and managed together." />
        <div className="management-grid">{items.map(({ icon: Icon, title, body }, i) => <article className="management-card" key={title}><span className="management-number">0{i + 1}</span><span className="management-icon"><Icon size={22} /></span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="management-quote"><span className="quote-mark">“</span><blockquote>Good water management is not one big solution. It is many connected choices, made thoughtfully, at every scale.</blockquote><span className="quote-caption">AQUAWISE · LEARNING THROUGH CONNECTION</span></section>
      <Callout icon={Globe2} title="Start with the local context">Water conditions, infrastructure, and priorities differ between communities. Use local data and qualified guidance when moving from learning to action.</Callout>
      <div className="page-next"><span>Explore the wider framework</span><Link to="/india-sdg6">India & SDG 6 <ArrowRight size={16} /></Link></div>
    </PageLayout>
  );
}

function IndiaPage() {
  const initiatives = [
    { title: 'Jal Jeevan Mission', tag: 'RURAL DRINKING WATER', body: 'A Government of India programme focused on providing functional household tap connections to rural households, alongside source sustainability and community participation.', source: 'jaljeevanmission.gov.in', url: 'https://jaljeevanmission.gov.in/' },
    { title: 'Atal Bhujal Yojana', tag: 'COMMUNITY-LED GROUNDWATER', body: 'A participatory groundwater management programme that supports water budgeting and community-led planning in selected water-stressed areas.', source: 'ataljal.mowr.gov.in', url: 'https://ataljal.mowr.gov.in/' },
    { title: 'Namami Gange', tag: 'RIVER CONSERVATION', body: 'An integrated mission for the conservation and rejuvenation of the River Ganga, including pollution abatement and riverfront and ecosystem-related work.', source: 'nmcg.nic.in', url: 'https://nmcg.nic.in/' },
    { title: 'PM Krishi Sinchayee Yojana', tag: 'IRRIGATION & WATER USE', body: 'A national scheme framework supporting irrigation access, water-use efficiency, and watershed development through its components.', source: 'pmksy.gov.in', url: 'https://pmksy.gov.in/' },
  ];
  return (
    <PageLayout>
      <PageIntro eyebrow="GLOBAL GOALS · LOCAL ACTION" title={<>Water security is<br /><span>a shared ambition.</span></>} description="Integrated Water Resource Management brings sectors and communities together to plan for water as a connected system. SDG 6 puts that ambition into a global framework." icon={Globe2} />
      <section className="sdg-hero">
        <div className="sdg-number"><span>UNITED NATIONS</span><strong>6</strong><span>CLEAN WATER<br />& SANITATION</span></div>
        <div className="sdg-copy"><Eyebrow light>SUSTAINABLE DEVELOPMENT GOAL</Eyebrow><h2>Ensure availability and sustainable management of water and sanitation for all.</h2><p>SDG target 6.5 calls for implementing integrated water resources management at all levels, including through transboundary cooperation as appropriate.</p><span className="sdg-reference">United Nations · Sustainable Development Goal 6</span></div>
      </section>
      <section className="iwrm-section">
        <div><Eyebrow>THE IWRM APPROACH</Eyebrow><h2>Plan across the whole water system.</h2><p>Integrated Water Resource Management (IWRM) coordinates water, land, and related resources to support social and economic wellbeing equitably, without compromising the sustainability of vital ecosystems.</p></div>
        <div className="iwrm-pillars"><div><span>01</span><strong>Across sectors</strong><small>People, agriculture, industry, ecosystems</small></div><div><span>02</span><strong>Across scales</strong><small>Community, basin, state, national</small></div><div><span>03</span><strong>Across generations</strong><small>Fairness today, resilience tomorrow</small></div></div>
      </section>
      <section className="content-section india-programmes">
        <SectionHeading eyebrow="INDIAN WATER INITIATIVES" title="Programmes shaping action" description="A selection of national initiatives related to drinking water, groundwater, rivers, and irrigation. Programme scope and implementation evolve over time." />
        <div className="initiative-grid">{initiatives.map((item, i) => <article className="initiative-card" key={item.title}><span className="initiative-num">0{i + 1}</span><span className="card-kicker">{item.tag}</span><h3>{item.title}</h3><p>{item.body}</p><a className="initiative-source" href={item.url} target="_blank" rel="noreferrer">Official source · {item.source}<ArrowRight size={12} /></a></article>)}</div>
        <SourceLine>Programme summaries are introductory, not comprehensive. For current guidelines, coverage, and status, consult the relevant official ministry source linked above.</SourceLine>
      </section>
      <section className="planning-strip"><span className="planning-icon"><Leaf size={22} /></span><div><h3>Sustainable planning starts with good information.</h3><p>Use reliable local data, make trade-offs visible, include affected communities, and plan for ecosystem needs as well as human demand.</p></div></section>
      <div className="references-box"><strong>Useful references</strong><p>United Nations SDG 6: <a href="https://sdgs.un.org/goals/goal6" target="_blank" rel="noreferrer">sdgs.un.org/goals/goal6</a> · CGWB Dynamic Ground Water Resources of India (2025) · Ministry of Jal Shakti programme information.</p></div>
    </PageLayout>
  );
}

function AboutPage() {
  const objectives = [
    'Introduce the principles and interconnected nature of integrated water resource management.',
    'Explain water resources, groundwater processes, and sustainable management practices.',
    'Demonstrate rainwater harvesting potential and water allocation through interactive tools.',
    'Connect Indian water initiatives with SDG 6 and responsible resource planning.',
  ];
  return (
    <PageLayout>
      <PageIntro eyebrow="ABOUT THE ACADEMIC PROJECT" title={<>A small prototype<br /><span>for a big resource.</span></>} description="AquaWise is a B.Tech Second Year Environmental Studies project designed to make water resource concepts accessible through clear explanations and simple interactive tools." icon={Droplets} />
      <section className="about-project-grid">
        <div className="about-primary"><Eyebrow>PROJECT OVERVIEW</Eyebrow><h2>Integrated Water Resource Management System</h2><p>This website demonstrates how educational content and transparent calculations can help students explore water conservation, resource availability, and allocation trade-offs.</p><div className="project-meta"><div><span>PROJECT TYPE</span><strong>Academic prototype</strong></div><div><span>SUBJECT</span><strong>Environmental Studies</strong></div><div><span>DATA MODE</span><strong>Illustrative · not live</strong></div></div></div>
        <div className="objectives-card"><h3>Project objectives</h3>{objectives.map((objective) => <div className="objective" key={objective}><span><Check size={14} /></span><p>{objective}</p></div>)}</div>
      </section>
      <section className="method-section">
        <SectionHeading eyebrow="HOW IT WAS PUT TOGETHER" title="Methodology & technology" />
        <div className="methodology-grid"><MethodCard num="01" title="Review & structure" body="Organize core water-resource concepts and public programme references into accessible learning sections." /><MethodCard num="02" title="Model & calculate" body="Use transparent formulas for roof runoff estimation and a simplified sector-allocation budget." /><MethodCard num="03" title="Build & reflect" body="Develop a responsive React interface and identify prototype limitations and future improvements." /></div>
        <div className="tech-stack"><span>BUILT WITH</span>{['React', 'Vite', 'JavaScript', 'CSS', 'React Router', 'Recharts', 'Lucide React', 'LocalStorage'].map((tech) => <span className="tech-chip" key={tech}>{tech}</span>)}</div>
      </section>
      <section className="limitations-section"><div><Eyebrow>TRANSPARENT BY DESIGN</Eyebrow><h2>Prototype limitations</h2></div><ul><li>Not connected to IoT sensors, government databases, or live water infrastructure.</li><li>Calculator results are simplified estimates and do not include site-specific engineering factors.</li><li>Allocation values are hypothetical and do not constitute operational or policy advice.</li><li>Programme details and national assessments should be checked against current official publications.</li><li>The site is an educational demonstration, not a substitute for expert or regulatory guidance.</li></ul></section>
      <section className="team-section">
        <SectionHeading eyebrow="THE PEOPLE BEHIND THE PROJECT" title="Project team" description="Replace the editable placeholders with your team’s names and student IDs before submission." />
        <div className="team-grid">{[1, 2, 3, 4, 5].map((person) => <article className="team-card" key={person}><span className="team-avatar">0{person}</span><span className="team-role">TEAM MEMBER</span><label className="team-input-label">NAME<input type="text" placeholder="Enter name" aria-label={`Team member ${person} name`} /></label><label className="team-input-label">STUDENT ID<input type="text" placeholder="Enter student ID" aria-label={`Team member ${person} student ID`} /></label></article>)}</div>
      </section>
      <div className="project-footer-note"><Droplets size={18} /><span>Thoughtful water stewardship begins with understanding how everything is connected.</span></div>
    </PageLayout>
  );
}

function NotFound() {
  return <PageLayout><div className="not-found"><Droplets size={34} /><Eyebrow>PAGE NOT FOUND</Eyebrow><h1>This waterway ends here.</h1><p>The page you’re looking for may have moved.</p><Link className="button button-aqua" to="/">Return to home <ArrowRight size={15} /></Link></div></PageLayout>;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Link className="brand brand-footer" to="/"><span className="brand-mark"><Droplets size={23} /></span><span className="brand-name">aqua<span>wise</span><small>WATER, WISELY MANAGED</small></span></Link><p>An educational prototype exploring integrated water resource management and a more water-aware future.</p></div>
        <div className="footer-links"><strong>EXPLORE</strong><div>{links.slice(1, 5).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div></div>
        <div className="footer-links"><strong>LEARN MORE</strong><div>{links.slice(5).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div></div>
        <div className="footer-disclaimer"><span><ShieldCheck size={16} /> EDUCATIONAL PROTOTYPE</span><p>Not connected to live sensors or water infrastructure. Figures and calculator outputs are educational and illustrative.</p></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} AquaWise · B.Tech Environmental Studies project</span><span>Made for a more water-aware future <Droplets size={14} /></span></div>
    </footer>
  );
}

export default App;
