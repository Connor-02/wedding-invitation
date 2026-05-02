"use client";

const NAV_ITEMS_LEFT  = ["HOME", "OUR STORY"];
const NAV_ITEMS_RIGHT = ["RSVP", "GALLERY"];

const CELEBRATION_ITEMS = [
  { label: "CEREMONY",   time: "5:00 PM" },
  { label: "COCKTAIL",   time: "6:00 PM" },
  { label: "RECEPTION",  time: "7:00 PM" },
  { label: "DANCING",    time: "9:00 PM" },
];

function SmallFlourish() {
  return (
    <svg width="120" height="12" viewBox="0 0 120 12" fill="none" aria-hidden="true">
      <path d="M0 6 H48"   stroke="rgba(201,148,42,0.5)"  strokeWidth="0.75" />
      <circle cx="54" cy="6" r="1"   fill="rgba(201,148,42,0.45)" />
      <circle cx="60" cy="6" r="2"   fill="rgba(201,148,42,0.7)" />
      <circle cx="66" cy="6" r="1"   fill="rgba(201,148,42,0.45)" />
      <path d="M72 6 H120" stroke="rgba(201,148,42,0.5)"  strokeWidth="0.75" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="11" height="15" viewBox="0 0 12 16" fill="none" aria-hidden="true">
      <path
        d="M6 0.6C3.26 0.6 1.03 2.83 1.03 5.57C1.03 9.31 6 15.4 6 15.4C6 15.4 10.97 9.31 10.97 5.57C10.97 2.83 8.74 0.6 6 0.6ZM6 7.55C4.9 7.55 4.02 6.67 4.02 5.57C4.02 4.47 4.9 3.59 6 3.59C7.1 3.59 7.98 4.47 7.98 5.57C7.98 6.67 7.1 7.55 6 7.55Z"
        fill="rgba(201,148,42,0.75)"
      />
    </svg>
  );
}

function CeremonyIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 36 40" fill="none" aria-hidden="true">
      <line x1="18" y1="2"  x2="18" y2="7"  stroke="#c9942a" strokeWidth="1.4" />
      <line x1="15" y1="4"  x2="21" y2="4"  stroke="#c9942a" strokeWidth="1.4" />
      <path d="M7 14 L18 8 L29 14" stroke="#c9942a" strokeWidth="1.2" fill="none" />
      <rect x="9" y="14" width="18" height="21" stroke="#c9942a" strokeWidth="1.2" fill="none" />
      <path d="M14 35 L14 28 Q18 23 22 28 L22 35" stroke="#c9942a" strokeWidth="1.1" fill="none" />
      <rect x="15" y="17" width="6" height="5" rx="3" stroke="#c9942a" strokeWidth="1" fill="none" />
    </svg>
  );
}

function CocktailIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 36 40" fill="none" aria-hidden="true">
      <path d="M4 5 L14 5 L10 19 L8 19 L8 31"   stroke="#c9942a" strokeWidth="1.2" fill="none" />
      <line x1="5"  y1="31" x2="14" y2="31"      stroke="#c9942a" strokeWidth="1.2" />
      <path d="M32 5 L22 5 L26 19 L28 19 L28 31" stroke="#c9942a" strokeWidth="1.2" fill="none" />
      <line x1="22" y1="31" x2="31" y2="31"      stroke="#c9942a" strokeWidth="1.2" />
    </svg>
  );
}

function ReceptionIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 36 40" fill="none" aria-hidden="true">
      <circle cx="18" cy="23" r="12" stroke="#c9942a" strokeWidth="1.2" fill="none" />
      <circle cx="18" cy="23" r="8"  stroke="#c9942a" strokeOpacity="0.4" strokeWidth="0.8" fill="none" />
      <line x1="6"  y1="7"  x2="6"  y2="18" stroke="#c9942a" strokeWidth="1.1" />
      <line x1="4"  y1="7"  x2="4"  y2="14" stroke="#c9942a" strokeWidth="1" />
      <line x1="8"  y1="7"  x2="8"  y2="14" stroke="#c9942a" strokeWidth="1" />
      <line x1="30" y1="7"  x2="30" y2="38" stroke="#c9942a" strokeWidth="1.2" />
      <path d="M30 7 Q34 10 30 18" stroke="#c9942a" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

function DancingIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 36 40" fill="none" aria-hidden="true">
      <ellipse cx="10" cy="32" rx="5" ry="3.2" stroke="#c9942a" strokeWidth="1.2" fill="none" transform="rotate(-15 10 32)" />
      <line x1="14.5" y1="30" x2="14.5" y2="13" stroke="#c9942a" strokeWidth="1.2" />
      <ellipse cx="24" cy="34" rx="5" ry="3.2" stroke="#c9942a" strokeWidth="1.2" fill="none" transform="rotate(-15 24 34)" />
      <line x1="28.5" y1="32" x2="28.5" y2="15" stroke="#c9942a" strokeWidth="1.2" />
      <line x1="14.5" y1="13" x2="28.5" y2="15" stroke="#c9942a" strokeWidth="1.5" />
    </svg>
  );
}

const CELEBRATION_ICONS = [CeremonyIcon, CocktailIcon, ReceptionIcon, DancingIcon];

export default function LuxuryBackgroundLayer() {
  return (
    <section className="luxury-bg-stage" aria-label="Wedding invitation">
      {/* Decorative header band — natural proportions, no stretch */}
      <div className="lux-header-img-wrap">
        <img src="/bg-final-header.png" alt="" aria-hidden="true" className="lux-header-img" />
      </div>
      <h1 className="lux-script-name">Ayden</h1>

          <div className="lux-and-row">
            <div className="lux-and-rule" />
            <span className="lux-and">and</span>
            <div className="lux-and-rule" />
          </div>

          <h1 className="lux-script-name">Sarah</h1>

          <p className="lux-invite-line">Invite you to celebrate their wedding</p>

          <div className="lux-ornament-row">
            <SmallFlourish />
          </div>

          <div className="lux-date-row">
            <div className="lux-date-side">SATURDAY</div>
            <div className="lux-date-center">
              <span className="lux-month">SEPTEMBER</span>
              <span className="lux-day">28</span>
              <span className="lux-year">2025</span>
            </div>
            <div className="lux-date-side">AT<br/>5:00 PM</div>
          </div>

          <div className="lux-venue">
            <PinIcon />
            <p className="lux-venue-title">The Oaks Estate</p>
            <p className="lux-venue-sub">Casselberry, Florida</p>
          </div>

          <button type="button" className="lux-rsvp" aria-label="RSVP to the wedding">
            RSVP
          </button>

        {/* ── Our Story ── */}
        <section className="lux-story" aria-labelledby="story-heading">
          <div className="lux-story-copy">
            <h2 id="story-heading">Our Story</h2>
            <div className="lux-story-ornament"><SmallFlourish /></div>
            <p>
              Two hearts, one journey.
              From the moment we met, we knew
              our story was meant to be.
              We can&apos;t wait to celebrate
              this next chapter with you.
            </p>
            <a href="#story-heading" aria-label="Read our full story">
              Read our story &rsaquo;
            </a>
          </div>
          <div className="lux-photo-frame" aria-label="Couple photo">
            <span className="lux-photo-placeholder">Photo</span>
          </div>
        </section>

        {/* ── The Celebration ── */}
        <section className="lux-celebration" aria-labelledby="celebration-heading">
          <h2 id="celebration-heading">The Celebration</h2>
          <div className="lux-celebration-ornament"><SmallFlourish /></div>
          <div className="lux-event-grid">
            {CELEBRATION_ITEMS.map((item, index) => {
              const Icon = CELEBRATION_ICONS[index];
              return (
                <div key={item.label} className="lux-event-item">
                  <Icon />
                  <p className="lux-event-label">{item.label}</p>
                  <p className="lux-event-time">{item.time}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Closing quote ── */}
        <footer className="lux-quote">
          <span aria-hidden="true">&ldquo;</span>
          <p>We can&apos;t wait to celebrate with you</p>
          <span aria-hidden="true">&rdquo;</span>
        </footer>
    </section>
  );
}
