import gununganBatik from '../assets/gunungan-batik.svg';
import gununganDark from '../assets/gunungan-dark.webp';
import kidJawa from '../assets/kid-jawa.webp';
import locationPin from '../assets/location-pin.svg';
import mandala from '../assets/mandala.svg';
import photoFrame from '../assets/photo-frame.svg';
import { invitation } from '../data/invitation';
import { Countdown } from './Countdown';
import { Reveal } from './Reveal';
import './Detail.css';

export function Detail() {
  const {
    detailSubtitle,
    detailIntro,
    childName,
    childParents,
    countdownTitle,
    closingPrayer,
    closingThanks,
    closingSalam,
    parents,
    event,
    location,
  } = invitation;

  const hasMapsUrl = Boolean(location.mapsUrl && location.mapsUrl.trim());
  const hasMapsEmbed = Boolean(
    location.mapsEmbedUrl && location.mapsEmbedUrl.trim()
  );

  return (
    <section className="detail" aria-label="Detail Acara">
      {/* Top corner mandalas */}
      <img
        src={mandala}
        alt=""
        aria-hidden="true"
        className="detail-mandala detail-mandala--top-left"
        width={810}
        height={810}
        decoding="async"
      />
      <img
        src={mandala}
        alt=""
        aria-hidden="true"
        className="detail-mandala detail-mandala--top-right"
        width={810}
        height={810}
        decoding="async"
      />

      {/* Top Section (2.png upper) */}
      <header className="detail-header">
        <Reveal variant="fade-down" delay={40}>
          <p className="detail-subtitle">{detailSubtitle}</p>
        </Reveal>

        <Reveal variant="fade-up" delay={120}>
          <p className="detail-salam">
            Assalamu’alaikum
            <br />
            Warahmatullahi Wabarakatuh
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={200} className="detail-intro-wrap">
          <p className="detail-intro">{detailIntro}</p>
        </Reveal>

        <Reveal variant="zoom-fade" delay={260} className="detail-photo-wrap">
          <img
            src={photoFrame}
            alt={`Foto ${childName}`}
            className="detail-photo"
            width={810}
            height={706}
            decoding="async"
          />
        </Reveal>

        <Reveal variant="zoom-fade" delay={140}>
          <h2 className="detail-child-name">{childName}</h2>
        </Reveal>

        <Reveal variant="fade-up" delay={200}>
          <p className="detail-child-parents">{childParents}</p>
        </Reveal>
      </header>

      {/* Middle Arch Capsule Section (2.png lower + 3.png upper) */}
      <div className="detail-arch-wrap">
        {/* Flanking dark gunungans & Javanese boys aligned with countdown */}
        <img
          src={gununganDark}
          alt=""
          aria-hidden="true"
          className="detail-gunungan-mid detail-gunungan-mid--left"
          width={320}
          height={581}
          decoding="async"
        />
        <img
          src={gununganDark}
          alt=""
          aria-hidden="true"
          className="detail-gunungan-mid detail-gunungan-mid--right"
          width={320}
          height={581}
          decoding="async"
        />

        <img
          src={kidJawa}
          alt=""
          aria-hidden="true"
          className="detail-kid detail-kid--left"
          width={300}
          height={771}
          decoding="async"
        />
        <img
          src={kidJawa}
          alt=""
          aria-hidden="true"
          className="detail-kid detail-kid--right"
          width={300}
          height={771}
          decoding="async"
        />

        <div className="detail-arch">
          <Reveal variant="fade-up" delay={80}>
            <p className="detail-day-name">{event.dayName}</p>
          </Reveal>
          <Reveal variant="zoom-fade" delay={140}>
            <p className="detail-day-num">{event.day}</p>
          </Reveal>
          <Reveal variant="fade-up" delay={200}>
            <p className="detail-month-year">{event.monthYear}</p>
          </Reveal>
          <Reveal variant="fade-up" delay={250}>
            <p className="detail-time">{event.timeText}</p>
          </Reveal>

          <div className="detail-location">
            <img
              src={locationPin}
              alt=""
              aria-hidden="true"
              className="detail-pin"
              width={718}
              height={1013}
              decoding="async"
            />
            <Reveal variant="fade-up" delay={100}>
              <p className="detail-address">{location.address}</p>
            </Reveal>
          </div>

          {hasMapsEmbed && (
            <Reveal variant="zoom-fade" delay={140} className="detail-map-wrap">
              <div className="detail-map-card">
                <iframe
                  title={`Peta lokasi ${location.address}`}
                  src={location.mapsEmbedUrl}
                  className="detail-map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              {hasMapsUrl && (
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-map-btn"
                >
                  Buka di Google Maps
                </a>
              )}
            </Reveal>
          )}

          <Reveal variant="fade-up" delay={120}>
            <p className="detail-countdown-title">{countdownTitle}</p>
          </Reveal>

          <Reveal variant="fade-up" delay={180} className="detail-countdown-wrap">
            <Countdown targetISO={event.startISO} />
          </Reveal>
        </div>
      </div>

      {/* Bottom Closing Section (3.png lower) */}
      <footer className="detail-footer">
        <Reveal variant="fade-up" delay={80} className="detail-prayer-wrap">
          <p className="detail-prayer">{closingPrayer}</p>
        </Reveal>

        <Reveal variant="fade-up" delay={140} className="detail-thanks-wrap">
          <p className="detail-thanks">{closingThanks}</p>
        </Reveal>

        <Reveal variant="fade-up" delay={200}>
          <p className="detail-closing-salam">{closingSalam}</p>
        </Reveal>

        <Reveal variant="fade-up" delay={250} className="detail-closing">
          <p className="detail-closing-label">Hormat Kami</p>
          <p className="detail-parents">{parents}</p>
        </Reveal>

        {/* Bottom corner layered gunungans */}
        <img
          src={gununganDark}
          alt=""
          aria-hidden="true"
          className="detail-gunungan-bot-dark detail-gunungan-bot-dark--left"
          width={320}
          height={581}
          decoding="async"
        />
        <img
          src={gununganDark}
          alt=""
          aria-hidden="true"
          className="detail-gunungan-bot-dark detail-gunungan-bot-dark--right"
          width={320}
          height={581}
          decoding="async"
        />
        <img
          src={gununganBatik}
          alt=""
          aria-hidden="true"
          className="detail-gunungan-bot-gold detail-gunungan-bot-gold--left"
          width={322}
          height={463}
          decoding="async"
        />
        <img
          src={gununganBatik}
          alt=""
          aria-hidden="true"
          className="detail-gunungan-bot-gold detail-gunungan-bot-gold--right"
          width={322}
          height={463}
          decoding="async"
        />
      </footer>
    </section>
  );
}
