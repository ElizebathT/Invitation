"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { InvitationMotion } from "./invitation-motion";

const wedding = {
  names: "John & Elizebath",
  date: "Saturday, 9 January 2027",
  time: "3:30 PM",
  receptionTime: "6:30 PM onwards",
  countdownDate: "2027-01-09T15:30:00+05:30",
  photos: {
    hero: "/john-elizebath-hero.webp",
    story: "/john-elizebath-story.webp",
    closing: "/john-elizebath-closing.webp",
  },
  places: [
    {
      occasion: "Wedding ceremony",
      name: "St. John Bosco Church",
      address: "Mariapuram, Kuttanellur, Thrissur",
      map: "https://www.google.com/maps/dir/?api=1&destination=St.+John+Bosco+Church%2C+Mariapuram%2C+Kuttanellur%2C+Thrissur",
    },
    {
      occasion: "Wedding reception",
      name: "Lourdes Centenary Hall",
      address: "East Fort, Thrissur",
      map: "https://www.google.com/maps/dir/?api=1&destination=Lourdes+Centenary+Hall%2C+East+Fort%2C+Thrissur",
    },
    {
      occasion: "Betrothal ceremony",
      name: "St. Peter's & Paul's Forane Church",
      address: "Elanji",
      map: "https://www.google.com/maps/dir/?api=1&destination=St.+Peter%27s+%26+Paul%27s+Forane+Church%2C+Elanji",
    },
    {
      occasion: "Betrothal reception",
      name: "Parish Hall",
      address: "Elanji",
      map: "https://www.google.com/maps/dir/?api=1&destination=Parish+Hall%2C+Elanji",
    },
  ],
};

const engagement = {
  date: "Saturday, 2 January 2027",
  time: "4:00 PM",
  countdownDate: "2027-01-02T16:00:00+05:30",
};

const families = [
  {
    name: "John's family",
    parents: "Mrs. Jofy Kurian & Mr. E J Kurian",
    home: "Hill Gardens, Kuttanellur, Thrissur",
    grandparents: [
      "Late Rosy Jos & Late E P Jos · Eluvathingal Muttikkal",
      "Mrs. Thankamma Joseph & Late T L Joseph · Chirayath Thekkoodan",
    ],
  },
  {
    name: "Elizebath's family",
    parents: "Mrs. Shybee Thomas & Mr. Thomas John",
    home: "Vallookandathil House, Elanji, Ernakulam",
    grandparents: [
      "VP John & Late Lillykutty · Vallookandathil",
      "Late PU Joseph & Euphrasia · Palathinkal",
    ],
  },
];

type EventType = "engagement" | "wedding" | "combined";
type Countdown = { days: number; hours: number; minutes: number; seconds: number };

function useCountdown(target: string): Countdown {
  const [countdown, setCountdown] = useState<Countdown>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const remaining = Math.max(0, new Date(target).getTime() - Date.now());
      setCountdown({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining / 3600000) % 24),
        minutes: Math.floor((remaining / 60000) % 60),
        seconds: Math.floor((remaining / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return countdown;
}

function BotanicalMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 150 190" fill="none" aria-hidden="true">
      <path d="M74 181C79 139 71 102 87 64 95 44 108 28 127 11M75 143C59 125 43 104 37 77 32 53 37 32 50 12M81 104C96 99 111 88 122 73M70 128C56 124 43 114 32 99M88 61C75 59 64 51 58 38M42 93C54 89 63 81 69 70M100 42C99 29 104 17 114 8M38 61C25 55 18 44 16 31" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M123 73C111 70 106 60 108 49 120 52 126 60 123 73ZM32 99C22 91 19 80 25 70 36 78 39 88 32 99ZM58 38C47 34 42 25 46 15 57 21 62 29 58 38ZM69 70C58 64 54 54 59 45 70 52 74 61 69 70ZM50 12C40 8 35 1 36-8 47-3 52 4 50 12ZM16 31C6 27 1 19 4 9 14 14 19 22 16 31Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export default function JohnAndElizebathInvitation({ eventType = "combined" }: { eventType?: EventType }) {
  const isEngagement = eventType === "engagement";
  const isWedding = eventType === "wedding";
  const countdown = useCountdown(isEngagement ? engagement.countdownDate : wedding.countdownDate);
  const [menuOpen, setMenuOpen] = useState(false);
  const eventPlaces = wedding.places.filter((place) => {
    if (eventType === "combined") return true;
    return isEngagement ? place.occasion.toLowerCase().includes("betrothal") : place.occasion.toLowerCase().includes("wedding");
  });
  const eventDate = isEngagement ? engagement.date : wedding.date;
  const eventTime = isEngagement ? engagement.time : wedding.time;
  const eventLabel = isEngagement ? "The engagement" : isWedding ? "The wedding" : "Our celebrations";
  const eventAnchor = isEngagement ? "#betrothal" : "#invitation";
  const pageLinks = [
    { href: "/engagement", type: "engagement" as const },
    { href: "/wedding", type: "wedding" as const },
    { href: "/", type: "combined" as const },
  ];

  return (
    <main className={`wedding-site event-${eventType}`}>
      <InvitationMotion />

      <section className="opening" id="home" aria-labelledby="hero-title">
        <Image className="opening-photo photo-reveal" src={wedding.photos.hero} alt="John and Elizebath together" fill priority sizes="100vw" />
        <div className="opening-shade" />
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label={`${wedding.names} home`}>J<span>&</span>E</a>
          
        </header>

        <div className="opening-copy">
          <p className="eyebrow opening-eyebrow">{isEngagement ? "A promise begins" : isWedding ? "We are getting married" : "Two celebrations, one story"}</p>
          <h1 id="hero-title">John <span>&</span><br />Elizebath</h1>
          <span className="opening-rule" />
          <p className="opening-date">{eventDate} <i>·</i> {eventTime}</p>
          <p className="opening-place">{isEngagement ? "Elanji" : "Thrissur"}, Kerala</p>
          <a className="scroll-cue" href={eventAnchor}><span>Discover {isEngagement ? "the engagement" : isWedding ? "the wedding" : "our celebrations"}</span><ArrowDown size={16} strokeWidth={1.2} /></a>
        </div>
      </section>

      {!isEngagement && <section className="wedding-invitation" id="invitation" aria-labelledby="invitation-heading">
        <div className="paper-frame">
          <div className="paper-topline"><span>With the blessings of our families</span><span>{isWedding ? "Thrissur · Kerala" : "Elanji · Kerala"}</span></div>
          <BotanicalMark className="paper-botanical" />
          <div className="invitation-letter reveal">
            <p className="eyebrow ink-eyebrow">The wedding invitation</p>
            <h2 id="invitation-heading">A day held close,<br /><em>shared with you</em></h2>
            <p className="family-intro"><strong>Mrs. Jofy Kurian &amp; Mr. E J Kurian</strong><br />Hill Gardens, Kuttanellur, Thrissur</p>
            <p className="request-line">cordially request your blessings and presence<br />at the wedding of their son</p>
            <h3 className="invited-name">John</h3>
            <p className="family-caption">Grandson of</p>
            <p className="family-pair">Late Rosy Jos &amp; Late E P Jos<br /><span>Eluvathingal Muttikkal</span></p>
            <span className="fine-and">and</span>
            <p className="family-pair">Mrs. Thankamma Joseph &amp; Late T L Joseph<br /><span>Chirayath Thekkoodan</span></p>
            <span className="with-word">with</span>
            <h3 className="invited-name bride-name">Elizebath</h3>
            <p className="family-caption">Daughter of</p>
            <p className="family-pair">Mrs. Shybee Thomas &amp; Mr. Thomas John<br /><span>Vallookandathil, Elanji, Ernakulam</span></p>
            <div className="invitation-details">
              <span>{wedding.date}</span>
              <strong>{wedding.time}</strong>
              <span>St. John Bosco Church</span>
              <span>Mariapuram, Kuttanellur, Thrissur</span>
            </div>
            <p className="reception-line">Followed by a reception from <strong>{wedding.receptionTime}</strong><br />at Lourdes Centenary Hall, East Fort, Thrissur</p>
            <div className="sharing-joy"><span>Sharing the joy</span><p>Jos <i>·</i> Eliza <i>·</i> Anna <i>·</i> Simon <i>·</i> Ruth <i>·</i> Ian</p></div>
          </div>
          <div className="paper-bottomline"><span>John &amp; Elizebath</span><span>09 · 01 · 2027</span></div>
        </div>
      </section>}

      <section className="about-section" id="about" aria-labelledby="about-heading">
        <div className="about-copy reveal">
          <BotanicalMark className="about-botanical" />
          <p className="eyebrow ink-eyebrow">A little about us</p>
          <h2 id="about-heading">Two families.<br /><em>One day.</em></h2>
          <span className="small-rule" />
          <p>With the blessings of the Almighty and the love of our families, we invite you to join us as we celebrate the beautiful union of Elizebath and John.</p>
          <p>Your presence and blessings will make our special day even more meaningful.</p>
          <span className="about-signoff">With love, John &amp; Elizebath</span>
        </div>
        <div className="about-image-wrap photo-reveal">
          <Image src={wedding.photos.story} alt="John and Elizebath sharing a quiet moment together" fill sizes="(max-width: 700px) 100vw, 46vw" />
        </div>
      </section>

      <section className="family-section" id="families" aria-labelledby="families-heading">
        <div className="section-heading reveal">
          <h2 id="families-heading">Our <em>families</em></h2>
          <p>With gratitude for the love and blessings that brought us here.</p>
        </div>
        <div className="family-cards">
          {families.map((family, index) => (
            <article className="family-card reveal" key={family.name}>
              <span className="family-card-index">0{index + 1}</span>
              <p className="eyebrow ink-eyebrow">{family.name}</p>
              <h3>{family.parents}</h3>
              <p className="family-home">{family.home}</p>
              <span className="family-card-rule" />
              <p className="family-grandparent-label">Grandparents</p>
              {family.grandparents.map((grandparents) => <p className="family-grandparents" key={grandparents}>{grandparents}</p>)}
            </article>
          ))}
        </div>
      </section>

      {eventType === "combined" && <section className="celebrations-section" id="celebrations" aria-labelledby="celebrations-heading">
        <div className="section-heading reveal">
          <p className="eyebrow ink-eyebrow">Two days, one gathering</p>
          <h2 id="celebrations-heading">The <em>celebrations</em></h2>
          <p>We would be honoured to have your blessings at both occasions.</p>
        </div>
        <div className="celebration-timeline">
          <article className="celebration-row reveal">
            <div className="celebration-date"><span>Saturday</span><strong>02</strong><span>January · 2027</span></div>
            <span className="timeline-stem" aria-hidden="true"><i /></span>
            <div className="celebration-copy">
              <h3>The betrothal</h3>
              <p className="event-time">4:00 PM <span>·</span> St. Peter's &amp; Paul's Forane Church</p>
              <p>Elanji</p>
              <p className="event-reception">Reception at Parish Hall, Elanji <span>·</span> 6:30 PM</p>
            </div>
            <span className="celebration-ornament" aria-hidden="true">✳</span>
          </article>
          <article className="celebration-row wedding-row reveal">
            <div className="celebration-date"><span>Saturday</span><strong>09</strong><span>January · 2027</span></div>
            <span className="timeline-stem" aria-hidden="true"><i /></span>
            <div className="celebration-copy">
              <h3>The wedding</h3>
              <p className="event-time">{wedding.time} <span>·</span> St. John Bosco Church</p>
              <p>Mariapuram, Kuttanellur, Thrissur</p>
              <p className="event-reception">Reception at Lourdes Centenary Hall, East Fort <span>·</span> {wedding.receptionTime}</p>
            </div>
            <span className="celebration-ornament" aria-hidden="true">✳</span>
          </article>
        </div>
      </section>}

      {eventType !== "wedding" && <section className="betrothal-section" id="betrothal" aria-labelledby="betrothal-heading">
        <div className="betrothal-frame">
          <BotanicalMark className="betrothal-botanical" />
          <div className="betrothal-letter reveal">
            <p className="eyebrow ink-eyebrow">The betrothal invitation</p>
            <p className="family-intro"><strong>Mrs. Shybee Thomas &amp; Mr. Thomas John</strong><br />Vallookandathil House, Elanji</p>
            <p className="request-line">cordially request your presence and blessings<br />at the betrothal ceremony of their daughter</p>
            <h2 id="betrothal-heading" className="invited-name bride-name">Elizebath</h2>
            <p className="family-caption">Granddaughter of</p>
            <p className="family-pair">VP John &amp; Late Lillykutty Vallookandathil</p>
            <span className="fine-and">and</span>
            <p className="family-pair">Late PU Joseph &amp; Euphrasia Palathinkal</p>
            <span className="with-word">with</span>
            <h3 className="invited-name">John</h3>
            <p className="family-caption">Son of</p>
            <p className="family-pair">Mrs. Jofy Kurian &amp; Mr. E J Kurian<br /><span>Eluvathingal Muttikkal, Kuttanellur, Thrissur</span></p>
            <div className="betrothal-details">
              <span>Saturday, 2 January 2027 <i>·</i> 4:00 PM</span>
              <strong>St. Peter's &amp; Paul's Forane Church</strong>
              <span>Elanji</span>
              <span className="betrothal-reception">Reception at Parish Hall from 6:30 PM</span>
            </div>
            <div className="sharing-joy"><span>Sharing happiness</span><p>John Thomas</p></div>
          </div>
          <span className="betrothal-edition bottom-edition">Elanji <i>·</i> 02 January 2027</span>
        </div>
      </section>}

      <section className="location-section" id="locations" aria-labelledby="locations-heading">
        <div className="location-heading reveal">
          <p className="eyebrow">The way to our celebrations</p>
          <h2 id="locations-heading">Find your <em>way</em></h2>
          <p>We look forward to welcoming you.</p>
        </div>
        <div className="location-list">
          {eventPlaces.map((place, index) => (
            <article className="location-row reveal" key={place.occasion}>
              <span className="location-number">0{index + 1}</span>
              <div><p className="eyebrow">{place.occasion}</p><h3>{place.name}</h3><span>{place.address}</span></div>
              <a href={place.map} target="_blank" rel="noreferrer" aria-label={`Directions to ${place.name}, ${place.address}`}><MapPin size={16} strokeWidth={1.4} /><span>Directions</span><ArrowUpRight size={13} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="countdown-section" id="countdown" aria-labelledby="countdown-heading">
        <BotanicalMark className="countdown-botanical" />
        <p className="eyebrow">{isEngagement ? "Until we celebrate our engagement" : isWedding ? "Until we say I do" : "Until the celebrations begin"}</p>
        <h2 id="countdown-heading">{isEngagement ? "A promise is" : "The day is"} <em>drawing near</em></h2>
        <div className="countdown-units" aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes and ${countdown.seconds} seconds until ${isEngagement ? "the engagement" : isWedding ? "the wedding" : "the celebrations"}`}>
          {Object.entries(countdown).map(([label, value]) => (
            <div className="countdown-unit" key={label}>
              <span className="countdown-number" key={value}>{String(value).padStart(2, "0")}</span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
        <span className="countdown-date">{eventDate} <i>·</i> {isEngagement ? "Elanji" : "Thrissur"}</span>
      </section>

      <footer className="closing-section">
        <div className="closing-photo photo-reveal">
          <Image src={wedding.photos.closing} alt="A close, joyful portrait of John and Elizebath" fill sizes="(max-width: 700px) 100vw, 45vw" />
        </div>
        <div className="closing-copy reveal">
          <BotanicalMark className="closing-botanical" />
          <p className="eyebrow">With love and gratitude</p>
          <h2>John <span>&amp;</span><br />Elizebath</h2>
          <p className="closing-message">{isEngagement ? "We look forward to sharing the beginning of our next chapter with you." : "We look forward to celebrating our special day with you."}</p>
          <p className="closing-thanks">Thank you for being part of our happiness.</p>
          <span className="closing-date">{isEngagement ? "02" : isWedding ? "09" : "02 & 09"} <i>·</i> 01 <i>·</i> 2027</span>
        </div>
      </footer>
      <div className="colophon"><span>{eventLabel} · 2027</span><a href="#home" aria-label="Back to the beginning"><ArrowDown size={15} /></a><span>John &amp; Elizebath</span></div>
    </main>
  );
}