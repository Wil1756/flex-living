import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  Clock,
  Droplets,
  Heart,
  KeyRound,
  Mail,
  MapPin,
  Menu,
  PhoneCall,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import Logo from '../common/Logo';
import {
  FEATURED_DISTRICTS,
  GUEST_QUOTES,
  LONG_STAY_OPTIONS,
  UGANDA_DISTRICTS,
  UGANDA_STAYS,
  UgandaStay,
} from '../../data/ugandaStays';
import './HomePage.css';

const NAV_LINKS = [
  { label: 'Stays', href: '#stays' },
  { label: 'Why Pearl Living', href: '#why' },
  { label: 'Long stays', href: '#long-stays' },
  { label: 'Corporate', href: '#corporate' },
  { label: 'Landlords', href: '#landlords' },
];

function scrollToStays() {
  const target = document.getElementById('stays');
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

const SiteHeader: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="home-header">
      <div className="home-announcement">
        <span className="home-announcement__dot" aria-hidden="true" />
        Now open in 13 districts across the Pearl of Africa
        <span className="home-announcement__flag" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="home-header__bar">
        <Logo linkTo="/" tagline />

        <nav className="home-nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="home-nav__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="home-header__actions">
          <Link to="/dashboard" className="home-btn home-btn--quiet">
            Guest dashboard
          </Link>
          <a href="#stays" className="home-btn home-btn--dark">
            Book a stay
            <ArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className="home-menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="home-mobile-nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="home-mobile-nav__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link to="/dashboard" className="home-mobile-nav__link" onClick={() => setMenuOpen(false)}>
            Guest dashboard
          </Link>
        </nav>
      )}
    </header>
  );
};

interface HeroProps {
  onSearch: (destination: string) => void;
}

const HeroSearch: React.FC<HeroProps> = ({ onSearch }) => {
  const [destination, setDestination] = useState('All');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(destination);
  };

  return (
    <section className="home-hero" aria-label="Find a stay in Uganda">
      <div className="home-hero__media" aria-hidden="true">
        <img src="/images/hero-uganda.jpg" alt="" />
        <div className="home-hero__scrim" />
      </div>

      <div className="home-hero__content">
        <p className="home-hero__eyebrow">
          <span className="home-hero__flag" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Serviced stays in the Pearl of Africa
        </p>
        <h1 className="home-hero__title">
          Where will your next <em>home</em> be?
        </h1>
        <p className="home-hero__subtitle">
          Pick a district, choose your dates and settle into an apartment that is ready to live in.
          From Kampala rooftops to the shores of Lake Victoria.
        </p>

        <form className="hero-search" onSubmit={handleSubmit} role="search" aria-label="Search stays">
          <div className="hero-search__field hero-search__field--grow">
            <label htmlFor="hero-destination">
              <MapPin aria-hidden="true" />
              Destination
            </label>
            <select
              id="hero-destination"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            >
              <option value="All">All of Uganda</option>
              {UGANDA_DISTRICTS.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          <div className="hero-search__field">
            <label htmlFor="hero-checkin">
              <CalendarDays aria-hidden="true" />
              Check-in
            </label>
            <input
              id="hero-checkin"
              type="date"
              value={checkIn}
              onChange={(event) => setCheckIn(event.target.value)}
            />
          </div>

          <div className="hero-search__field">
            <label htmlFor="hero-checkout">
              <CalendarDays aria-hidden="true" />
              Check-out
            </label>
            <input
              id="hero-checkout"
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(event) => setCheckOut(event.target.value)}
            />
          </div>

          <div className="hero-search__field">
            <label htmlFor="hero-guests">
              <Users aria-hidden="true" />
              Guests
            </label>
            <select id="hero-guests" value={guests} onChange={(event) => setGuests(event.target.value)}>
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={String(count)}>
                  {count} traveller{count === 1 ? '' : 's'}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="hero-search__submit">
            <Search aria-hidden="true" />
            Search
          </button>
        </form>

        <div className="home-hero__cities" aria-label="Popular destinations">
          {FEATURED_DISTRICTS.map((district) => (
            <button
              key={district}
              type="button"
              className="home-hero__city"
              onClick={() => onSearch(district)}
            >
              <MapPin aria-hidden="true" />
              {district}
            </button>
          ))}
        </div>
      </div>

      <div className="home-hero__badge" aria-hidden="true">
        <Star />
        <div>
          <strong>9.0 / 10</strong>
          <span>Average guest score</span>
        </div>
      </div>
    </section>
  );
};

const TrustStrip: React.FC = () => {
  const items = [
    { icon: KeyRound, title: 'Self check-in', text: 'Your access details arrive before you land.' },
    { icon: ShieldCheck, title: '24/7 local support', text: 'Call, text or WhatsApp our Kampala team.' },
    { icon: Zap, title: 'Power that stays on', text: 'Backup power and water tanks in every home.' },
    { icon: Sparkles, title: 'Up to 38% off long stays', text: 'Stay a month or a year and save more.' },
  ];

  return (
    <section className="home-trust" aria-label="Why guests choose Pearl Living">
      <div className="home-trust__inner">
        {items.map(({ icon: Icon, title, text }) => (
          <div className="home-trust__item" key={title}>
            <span className="home-trust__icon">
              <Icon aria-hidden="true" />
            </span>
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

interface CatalogProps {
  activeCity: string;
  onCityChange: (city: string) => void;
}

const StayCard: React.FC<{ stay: UgandaStay }> = ({ stay }) => (
  <article className="stay-card">
    <Link to={`/property/${stay.propertyId}`} className="stay-card__media" aria-label={`View ${stay.name}`}>
      <img src={stay.image} alt={`${stay.name} in ${stay.district}`} loading="lazy" />
      {stay.rating >= 8.7 && <span className="stay-card__badge">Guest favourite</span>}
      <span className="stay-card__price">
        <strong>${stay.pricePerNight}</strong> / night
      </span>
    </Link>

    <div className="stay-card__body">
      <p className="stay-card__place">
        <MapPin aria-hidden="true" />
        {stay.district} · {stay.region} Uganda
      </p>
      <div className="stay-card__heading">
        <h3>{stay.name}</h3>
        <span className="stay-card__rating">
          <Star aria-hidden="true" />
          {stay.rating.toFixed(1)}
        </span>
      </div>
      <p className="stay-card__tagline">{stay.tagline}</p>

      <div className="stay-card__specs">
        <span>
          <BedDouble aria-hidden="true" />
          {stay.bedrooms} bed{stay.bedrooms === 1 ? '' : 's'}
        </span>
        <span>
          <Bath aria-hidden="true" />
          {stay.bathrooms} bath{stay.bathrooms === 1 ? '' : 's'}
        </span>
        <span>
          <Users aria-hidden="true" />
          {stay.guests} guests
        </span>
      </div>

      <div className="stay-card__footer">
        <div className="stay-card__features">
          {stay.features.slice(0, 2).map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>
        <Link to={`/property/${stay.propertyId}`} className="stay-card__link">
          View stay
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  </article>
);

const StayCatalog: React.FC<CatalogProps> = ({ activeCity, onCityChange }) => {
  const [showAll, setShowAll] = useState(false);

  const filteredStays = useMemo(() => {
    if (activeCity === 'All') return UGANDA_STAYS;
    return UGANDA_STAYS.filter((stay) => stay.district === activeCity);
  }, [activeCity]);

  const visibleStays = activeCity === 'All' && !showAll ? filteredStays.slice(0, 6) : filteredStays;

  return (
    <section className="home-section home-stays" id="stays" aria-labelledby="stays-title">
      <div className="home-wrap">
        <div className="home-section__head">
          <div>
            <p className="home-eyebrow">Our apartments</p>
            <h2 id="stays-title" className="home-title">
              Where to stay <em>starting today</em>
            </h2>
          </div>
          <p className="home-section__lead">
            Every home is hand-picked, fully furnished and checked by our local team before you arrive.
          </p>
        </div>

        <div className="stay-filters" role="group" aria-label="Filter stays by district">
          <button
            type="button"
            className={`stay-filter ${activeCity === 'All' ? 'is-active' : ''}`}
            aria-pressed={activeCity === 'All'}
            onClick={() => onCityChange('All')}
          >
            All Uganda
            <span>{UGANDA_STAYS.length}</span>
          </button>
          {UGANDA_DISTRICTS.map((district) => {
            const count = UGANDA_STAYS.filter((stay) => stay.district === district).length;
            return (
              <button
                key={district}
                type="button"
                className={`stay-filter ${activeCity === district ? 'is-active' : ''}`}
                aria-pressed={activeCity === district}
                onClick={() => onCityChange(district)}
              >
                {district}
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="stay-grid">
          {visibleStays.map((stay) => (
            <StayCard key={stay.propertyId} stay={stay} />
          ))}
        </div>

        {activeCity === 'All' && !showAll && (
          <div className="home-stays__more">
            <button type="button" className="home-btn home-btn--outline" onClick={() => setShowAll(true)}>
              View all {UGANDA_STAYS.length} apartments
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const WhySection: React.FC = () => {
  const features = [
    {
      number: '01',
      title: 'Stay your way',
      text: 'Nights, weeks or months. Book any time, let yourself in with a smart lock and leave without a checkout queue.',
      points: ['Short and long stays', 'Self check-in', 'Up to 38% off long stays'],
    },
    {
      number: '02',
      title: 'Ready from day one',
      text: 'Hotel-grade linen, a full kitchen, fast Wi-Fi and a smart TV. In Uganda we add the things that matter most.',
      points: ['Backup power and inverter', 'Borehole and tank water', 'Fast fibre Wi-Fi'],
    },
    {
      number: '03',
      title: 'Hand-picked homes',
      text: 'From Kololo rooftops to Lake Victoria sunsets and Mount Elgon views. Quality buildings, styled by our team.',
      points: ['Prime, secure locations', 'Styled interiors', '13 districts, 4 regions'],
    },
    {
      number: '04',
      title: 'Local team, any hour',
      text: 'Call, text or WhatsApp us at any hour. Airport pickup, a driver, a cot or a late checkout: we arrange it.',
      points: ['24/7 WhatsApp line', 'Airport and boda pickups', 'Breakfast on request'],
    },
  ];

  return (
    <section className="home-why" id="why" aria-labelledby="why-title">
      <div className="home-wrap">
        <div className="home-section__head home-section__head--dark">
          <div>
            <p className="home-eyebrow">Why Pearl Living</p>
            <h2 id="why-title" className="home-title">
              Live better with <em>Pearl Living</em>
            </h2>
          </div>
          <p className="home-section__lead">
            Apartments designed like a hotel, lived in like a home. Everything is ready before you arrive.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature) => (
            <article className="why-card" key={feature.number}>
              <span className="why-card__number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <ul>
                {feature.points.map((point) => (
                  <li key={point}>
                    <Check aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="why-strip">
          <div className="why-strip__item">
            <Zap aria-hidden="true" />
            <span>Generator and inverter power</span>
          </div>
          <div className="why-strip__item">
            <Wifi aria-hidden="true" />
            <span>Fibre Wi-Fi for calls and streaming</span>
          </div>
          <div className="why-strip__item">
            <Droplets aria-hidden="true" />
            <span>Hot water with backup tanks</span>
          </div>
          <div className="why-strip__item">
            <ShieldCheck aria-hidden="true" />
            <span>Gated security and night guards</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const LongStays: React.FC = () => {
  const [selected, setSelected] = useState(3);
  const option = LONG_STAY_OPTIONS[selected];
  const sampleNightly = 54;
  const discounted = Math.round(sampleNightly * (1 - option.discount / 100));

  return (
    <section className="home-section home-long" id="long-stays" aria-labelledby="long-title">
      <div className="home-wrap home-long__grid">
        <div className="home-long__copy">
          <p className="home-eyebrow">Long stays</p>
          <h2 id="long-title" className="home-title">
            Stay longer, <em>save more</em>
          </h2>
          <p className="home-section__lead home-section__lead--left">
            Perfect for relocations, extended projects and long holidays. The longer you stay, the lower your
            monthly rate. Bills, Wi-Fi and housekeeping are included.
          </p>
          <div className="home-long__perks">
            <span>
              <Check aria-hidden="true" /> All bills included
            </span>
            <span>
              <Check aria-hidden="true" /> Weekly housekeeping
            </span>
            <span>
              <Check aria-hidden="true" /> Flexible extensions
            </span>
          </div>
          <a href="#stays" className="home-btn home-btn--dark">
            Find a long-stay home
            <ArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="price-panel">
          <p className="price-panel__label">Your discount</p>
          <div className="price-panel__big">
            <span>−{option.discount}%</span>
            <small>for a stay of {option.label}</small>
          </div>

          <div className="price-panel__options" role="group" aria-label="Choose your stay length">
            {LONG_STAY_OPTIONS.map((item, index) => (
              <button
                key={item.label}
                type="button"
                className={`price-option ${selected === index ? 'is-active' : ''}`}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <strong>{item.discount}%</strong>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="price-panel__example">
            <span>Example night</span>
            <span>
              <s>${sampleNightly}</s> <strong>${discounted}</strong> / night
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Corporate: React.FC = () => (
  <section className="home-corporate" id="corporate" aria-labelledby="corporate-title">
    <div className="home-wrap home-corporate__grid">
      <div className="home-corporate__media">
        <img
          src="/spaces/flex-space.jpg"
          alt="A calm workspace inside a Pearl Living apartment"
          loading="lazy"
        />
        <div className="home-corporate__card">
          <strong>150+</strong>
          <span>Teams housed across Africa and Europe</span>
        </div>
      </div>

      <div className="home-corporate__copy">
        <p className="home-eyebrow">Corporate housing</p>
        <h2 id="corporate-title" className="home-title">
          Housing for your teams, <em>simplified</em>
        </h2>
        <p className="home-section__lead home-section__lead--left">
          We house NGO teams, oil and gas crews, tech companies and relocation agencies across Uganda. One
          partner, any district, ready when your people land.
        </p>

        <ul className="corporate-list">
          <li>
            <span>
              <Search aria-hidden="true" />
            </span>
            <div>
              <strong>Booking service</strong>
              <p>We search for you and send the best options for one apartment or a full team.</p>
            </div>
          </li>
          <li>
            <span>
              <PhoneCall aria-hidden="true" />
            </span>
            <div>
              <strong>Dedicated account manager</strong>
              <p>One point of contact, from arrival to extension and check-out.</p>
            </div>
          </li>
          <li>
            <span>
              <Clock aria-hidden="true" />
            </span>
            <div>
              <strong>Flexible leasing</strong>
              <p>Monthly leases, quick extensions and easy exits to keep your business agile.</p>
            </div>
          </li>
        </ul>

        <a href="mailto:stay@pearlliving.ug" className="home-btn home-btn--red">
          Talk to our team
          <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

const Testimonials: React.FC = () => (
  <section className="home-section home-quotes" aria-labelledby="quotes-title">
    <div className="home-wrap">
      <div className="home-section__head">
        <div>
          <p className="home-eyebrow">Guest stories</p>
          <h2 id="quotes-title" className="home-title">
            Loved by guests, <em>district by district</em>
          </h2>
        </div>
        <div className="home-quotes__score">
          <span>
            <Star aria-hidden="true" /> 9.0 / 10
          </span>
          <small>From verified guest reviews across 14 homes</small>
        </div>
      </div>

      <div className="quotes-grid">
        {GUEST_QUOTES.map((item) => (
          <figure className="quote-card" key={item.name}>
            <Quote className="quote-card__icon" aria-hidden="true" />
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              <span>{item.place}</span>
            </figcaption>
            <div className="quote-card__rating">
              <Star aria-hidden="true" />
              {item.rating.toFixed(1)} / 10
            </div>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

const Landlords: React.FC = () => (
  <section className="home-landlords" id="landlords" aria-labelledby="landlords-title">
    <div className="home-wrap home-landlords__grid">
      <div className="home-landlords__copy">
        <p className="home-eyebrow home-eyebrow--yellow">Landlords</p>
        <h2 id="landlords-title" className="home-title home-title--light">
          Rent every month, <em>even when it is empty</em>
        </h2>
        <p className="home-section__lead home-section__lead--left home-section__lead--light">
          We rent your apartment ourselves and take care of the rest. Bills and repairs are on us, and you get
          your property back with one month of notice.
        </p>
        <div className="home-landlords__actions">
          <a href="mailto:landlords@pearlliving.ug" className="home-btn home-btn--yellow">
            List your property
            <ArrowRight aria-hidden="true" />
          </a>
          <Link to="/dashboard" className="home-btn home-btn--ghost-light">
            See the guest dashboard
          </Link>
        </div>
      </div>

      <div className="home-landlords__media">
        <img
          src="/images/stay-kololo.jpg"
          alt="A modern serviced apartment building in Kampala"
          loading="lazy"
        />
        <div className="landlord-points">
          <div>
            <ShieldCheck aria-hidden="true" />
            <span>
              <strong>Guaranteed rent</strong>
              12-month contracts with monthly payouts in UGX.
            </span>
          </div>
          <div>
            <Sparkles aria-hidden="true" />
            <span>
              <strong>We manage everything</strong>
              Cleaning, guest support, repairs and utilities.
            </span>
          </div>
          <div>
            <Heart aria-hidden="true" />
            <span>
              <strong>We care for your home</strong>
              Vetted guests and regular property checks.
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className="home-newsletter" aria-labelledby="newsletter-title">
      <div className="home-wrap home-newsletter__inner">
        <div>
          <p className="home-eyebrow home-eyebrow--ink">Newsletter</p>
          <h2 id="newsletter-title" className="home-title home-title--ink">
            Join Pearl Living
          </h2>
          <p className="home-newsletter__text">
            Sign up for new homes and exclusive offers, including <strong>5% off your first stay</strong>.
          </p>
        </div>

        {subscribed ? (
          <div className="newsletter-success" role="status">
            <span>
              <Check aria-hidden="true" />
            </span>
            <div>
              <strong>You are on the list.</strong>
              <p>Watch your inbox for your 5% welcome code.</p>
            </div>
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label htmlFor="newsletter-email" className="newsletter-form__label">
              Email address
            </label>
            <div className="newsletter-form__row">
              <span className="newsletter-form__icon">
                <Mail aria-hidden="true" />
              </span>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit">Get 5% off</button>
            </div>
            <small>By subscribing you agree to receive news from Pearl Living Uganda. Unsubscribe any time.</small>
          </form>
        )}
      </div>
    </section>
  );
};

const SiteFooter: React.FC = () => (
  <footer className="home-footer">
    <div className="home-wrap home-footer__grid">
      <div className="home-footer__brand">
        <Logo variant="light" tagline />
        <p>
          Hand-picked serviced apartments across the Pearl of Africa. Stay for a night or a year, and feel at
          home from the first step inside.
        </p>
        <div className="home-footer__flag" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="home-footer__col">
        <h3>Stays</h3>
        {['Kampala', 'Entebbe', 'Jinja', 'Gulu', 'Mbarara', 'Fort Portal'].map((city) => (
          <a key={city} href="#stays">
            {city}
          </a>
        ))}
      </div>

      <div className="home-footer__col">
        <h3>Company</h3>
        <a href="#why">Why Pearl Living</a>
        <a href="#long-stays">Long stays</a>
        <a href="#corporate">Corporate housing</a>
        <a href="#landlords">Landlords</a>
        <a href="/brand-kit.html">Brand &amp; marketing kit</a>
      </div>

      <div className="home-footer__col">
        <h3>Guests</h3>
        <Link to="/dashboard">Guest dashboard</Link>
        <a href="mailto:stay@pearlliving.ug">stay@pearlliving.ug</a>
        <a href="tel:+256700000000">+256 700 000 000</a>
        <span>Kampala · Uganda</span>
      </div>
    </div>

    <div className="home-wrap home-footer__bottom">
      <span>© 2026 Pearl Living Uganda. All rights reserved.</span>
      <span>Made with warmth in the Pearl of Africa.</span>
    </div>
    <div className="home-footer__stripe" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  </footer>
);

const HomePage: React.FC = () => {
  const [activeCity, setActiveCity] = useState('All');

  const handleSearch = (destination: string) => {
    setActiveCity(destination);
    scrollToStays();
  };

  return (
    <div className="home">
      <SiteHeader />
      <main>
        <HeroSearch onSearch={handleSearch} />
        <TrustStrip />
        <StayCatalog activeCity={activeCity} onCityChange={setActiveCity} />
        <WhySection />
        <LongStays />
        <Corporate />
        <Testimonials />
        <Landlords />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  );
};

export default HomePage;
