import bismillah from '../assets/bismillah.svg';
import kidJawa from '../assets/kid-jawa.webp';
import mandala from '../assets/mandala.svg';
import photoFrame from '../assets/photo-frame.svg';
import { invitation } from '../data/invitation';
import { Divider } from './Divider';
import { Reveal } from './Reveal';
import './Cover.css';

interface CoverProps {
  guestName: string;
  isPersonalized: boolean;
  isClosing: boolean;
  onOpen: () => void;
}

export function Cover({
  guestName,
  isPersonalized,
  isClosing,
  onOpen,
}: CoverProps) {
  return (
    <section
      className={`cover${isClosing ? ' cover--closing' : ''}`}
      aria-label="Sampul Undangan"
    >
      <img
        src={mandala}
        alt=""
        aria-hidden="true"
        className="cover-mandala cover-mandala--top-left"
        width={810}
        height={810}
        decoding="async"
      />
      <img
        src={mandala}
        alt=""
        aria-hidden="true"
        className="cover-mandala cover-mandala--top-right"
        width={810}
        height={810}
        decoding="async"
      />

      <header className="cover-top">
        <Reveal variant="fade-down" delay={100}>
          <h1 className="cover-title-group">
            <span className="cover-title-main">
              {invitation.coverTitle.toUpperCase()}
            </span>
            <span className="cover-title-sub">
              {invitation.coverSubtitle.toUpperCase()}
            </span>
          </h1>
        </Reveal>
      </header>

      <div className="cover-middle">
        <Reveal variant="zoom-fade" delay={260} className="cover-bismillah-wrap">
          <img
            src={bismillah}
            alt="Bismillahirrahmanirrahim"
            className="cover-bismillah"
            width={738}
            height={224}
            decoding="async"
          />
        </Reveal>

        <Reveal variant="fade-up" delay={440}>
          <p className="cover-salam">Assalamu’alaikum Wr. Wb.</p>
        </Reveal>

        <Reveal variant="fade-up" delay={620} className="cover-intro-wrap">
          <p className="cover-intro">{invitation.coverIntro}</p>
        </Reveal>

        <Reveal variant="zoom-fade" delay={800} className="cover-photo-wrap">
          <img
            src={photoFrame}
            alt={`Foto ${invitation.childName}`}
            className="cover-photo"
            width={810}
            height={706}
            decoding="async"
          />
        </Reveal>

        <Reveal variant="zoom-fade" delay={980}>
          <p className="cover-child-name">{invitation.childName}</p>
        </Reveal>
      </div>

      <div className="cover-bottom">
        <Reveal variant="fade-up" delay={1120} className="cover-guest-block">
          <p className="cover-guest-label">
            {isPersonalized
              ? 'Kepada Yth.:'
              : `Kepada Yth. ${invitation.defaultGuest}:`}
          </p>
          {isPersonalized && <p className="cover-guest-name">{guestName}</p>}
        </Reveal>

        <Reveal variant="fade-up" delay={1180}>
          <Divider />
        </Reveal>

        <Reveal variant="fade-up" delay={1260} className="cover-cta-wrap">
          <button
            type="button"
            className="cover-open-btn"
            onClick={onOpen}
          >
            Buka Undangan
          </button>
        </Reveal>

        <img
          src={kidJawa}
          alt=""
          aria-hidden="true"
          className="cover-kid cover-kid--left"
          width={300}
          height={771}
          decoding="async"
        />
        <img
          src={kidJawa}
          alt=""
          aria-hidden="true"
          className="cover-kid cover-kid--right"
          width={300}
          height={771}
          decoding="async"
        />
      </div>
    </section>
  );
}
