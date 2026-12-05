import React, { useRef, useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import SplashCursor from './SplashCursor'

// Builds an SVG mask that replaces the straight bottom edge of the portrait
// with an irregular, torn dry-brush edge. `b` is where the image bottom sits
// inside its box (in %). Only the bottom strip is touched.
const buildTornMask = (b) => {
  let seed = 11
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  let d = `M0 0 H100 V${(b + 2).toFixed(2)}`
  for (let x = 100; x >= 0; x -= 0.45) {
    const wave =
      1.6 * (0.5 + 0.5 * Math.sin(x * 0.22 + 1.0)) +
      1.1 * (0.5 + 0.5 * Math.sin(x * 0.9 + 2.0))
    const bite = Math.pow(rnd(), 3) * 2.4
    const y = b - 0.8 - wave - bite - rnd() * 0.7
    d += ` L${x.toFixed(2)} ${y.toFixed(2)}`
  }
  d += ` L0 ${(b + 2).toFixed(2)} Z`
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='${d}' fill='black'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const Herosection = () => {
  const navigate = useNavigate()
  const headingRef = useRef(null)
  const subheadingRef = useRef(null)
  const pillRef = useRef(null)
  const stackRef = useRef(null)
  const quoteRef = useRef(null)
  const buttonRef = useRef(null)
  // where the image bottom sits inside its 3:4 box (%), updated on image load
  const [imgBottom, setImgBottom] = useState(92.7)
  const tornMask = useMemo(() => buildTornMask(imgBottom), [imgBottom])

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'back.out(1.7)' } })

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 26, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'back.out(1.2)' }
    )
      .fromTo(
        subheadingRef.current,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.2)' },
        '-=0.55'
      )
      .fromTo(
        pillRef.current,
        { opacity: 0, x: -50, rotate: -8 },
        { opacity: 1, x: 0, rotate: 0, duration: 0.45 },
        '-=0.35'
      )
      .fromTo(
        stackRef.current,
        { opacity: 0, scale: 0.7, rotate: -10 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.55, ease: 'elastic.out(1, 0.6)' },
        '-=0.3'
      )
      .fromTo(
        quoteRef.current,
        { opacity: 0, x: 50, rotate: 8 },
        { opacity: 1, x: 0, rotate: 0, duration: 0.45 },
        '-=0.4'
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 20, scale: 0.85 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35 },
        '-=0.15'
      )

    return () => tl.kill()
  }, [])

  return (
    <section
      className="hero-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        width: '100%',
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 'clamp(2.5rem, 6vh, 5rem)',
      }}
    >
      <style>{`
        .hero-shiny-text {
          display: inline-block;
          background: linear-gradient(
            110deg,
            #1a4fff 0%,
            #3d6fff 30%,
            #8fb0ff 42%,
            #dce6ff 50%,
            #8fb0ff 58%,
            #3d6fff 70%,
            #1a4fff 100%
          );
          background-size: 250% 100%;
          background-position: 100% 0;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: heroShine 3.5s linear infinite;
        }

        @keyframes heroShine {
          0%   { background-position: 100% 0; }
          100% { background-position: 0% 0; }
        }

        .hero-middle-row {
          flex-wrap: wrap;
        }

        .hero-heading-block {
          margin-top: clamp(0.75rem, 2vh, 1.75rem);
        }

        /* "Available for new opportunities" pill — back in its original
           left-column slot, nudged right a bit so it doesn't sit flush
           against the edge. */
        .hero-pill-label {
          transform: translateX(clamp(10px, 2vw, 40px));
        }

        /* Portrait gap — hosts Arya's photo, biased right-of-center,
           sized up from the original card-stack footprint. */
        .hero-portrait-space {
          width: clamp(280px, 34vw, 440px);
          aspect-ratio: 3 / 4;
          flex-shrink: 0;
          transform: translateX(clamp(20px, 4vw, 90px));
        }

        @media (max-width: 760px) {
          .hero-section {
            min-height: auto !important;
            padding-bottom: clamp(2rem, 6vh, 3.5rem);
          }

          .hero-heading-block {
            margin-top: clamp(1.25rem, 5vh, 2.5rem);
          }

          .hero-heading {
            font-size: clamp(2rem, 9vw, 3rem) !important;
          }

          .hero-subheading {
            font-size: clamp(2rem, 10vw, 3.5rem) !important;
          }

          .hero-subheading img {
            width: clamp(42px, 14vw, 70px) !important;
            height: clamp(42px, 14vw, 70px) !important;
          }

          .hero-middle-row {
            display: flex !important;
            flex: 0 1 auto !important;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 1.25rem !important;
            margin-top: clamp(2rem, 8vh, 4rem);
            margin-bottom: clamp(1.5rem, 5vh, 2.5rem);
          }

          .hero-pill-label {
            transform: translateX(0);
          }

          .hero-portrait-space {
            width: clamp(230px, 68vw, 320px);
            transform: translateX(0);
          }

          .hero-quote {
            max-width: 320px !important;
          }

          .hero-bottom-row {
            flex-direction: column;
            gap: 1.25rem;
            align-items: center !important;
          }
        }
      `}</style>

      <div
        style={{
          position: 'absolute',
          bottom: '-35%',
          left: '-20%',
          width: '85vw',
          height: '85vh',
          maxWidth: 950,
          maxHeight: 950,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #1a4fff 0%, #3d6fff 50%, #8fb0ff 75%, transparent 92%)',
          filter: 'blur(100px)',
          opacity: 1,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '-35%',
          right: '-20%',
          width: '85vw',
          height: '85vh',
          maxWidth: 950,
          maxHeight: 950,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #1a4fff 0%, #3d6fff 50%, #8fb0ff 75%, transparent 92%)',
          filter: 'blur(100px)',
          opacity: 1,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '-45%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '75vw',
          height: '75vh',
          maxWidth: 850,
          maxHeight: 850,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #2f6bff 0%, #5b8fff 55%, transparent 85%)',
          filter: 'blur(110px)',
          zIndex: 0,
        }}
      />

      <SplashCursor color="#FFFFFF" />

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 'clamp(200px, 40vh, 460px)',
          background: 'linear-gradient(to bottom, rgba(74,116,255,0) 0%, rgba(74,116,255,0.9) 55%, rgba(74,116,255,0.9) 70%, rgba(74,116,255,0) 100%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 'clamp(100px, 18vh, 220px)',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, #ffffff 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div className="hero-heading-block" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h1
          ref={headingRef}
          className="hero-heading"
          style={{
            margin: 0,
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            fontWeight: 600,
            color: '#0a0a0a',
            lineHeight: 1.1,
          }}
        >
          Hi I'm Arya
        </h1>

        <div
          ref={subheadingRef}
          className="hero-subheading"
          style={{
            margin: '4px 0 0',
            fontSize: 'clamp(2.6rem, 6.5vw, 5rem)',
            color: '#0a0a0a',
            lineHeight: 1.1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(4px, 0.7vw, 10px)',
          }}
        >
          <span>Design <span className="hero-shiny-text">Better</span></span>
          <img
            src="/butterfly.svg"
            alt=""
            style={{
              width: 'clamp(55px, 7vw, 100px)',
              height: 'clamp(55px, 7vw, 100px)',
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
        </div>
      </div>

      <div
        className="hero-middle-row"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 1200,
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: 'clamp(1rem, 4vw, 3rem)',
          padding: '0 clamp(1.5rem, 5vw, 4rem)',
        }}
      >
        <div
          ref={pillRef}
          className="hero-pill-label"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            justifySelf: 'start',
            width: 'fit-content',
            whiteSpace: 'nowrap',
            background: '#0a0a0a',
            border: '1px solid #ffffff',
            borderRadius: 999,
            padding: '8px 14px',
            fontSize: '0.85rem',
            color: '#ffffff',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#22c55e',
              display: 'inline-block',
            }}
          />
          Available for new opportunities
        </div>

        <div ref={stackRef} className="hero-portrait-space" style={{ justifySelf: 'center' }}>
          <img
            src="/Portfolio_Image.webp"
            alt="Arya Sankar Ram TS"
            onLoad={(e) => {
              const { naturalWidth: w, naturalHeight: h } = e.currentTarget
              if (w && h) {
                const frac = Math.min((h / w) / (4 / 3), 1)
                setImgBottom(50 + frac * 50)
              }
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              WebkitMaskImage: tornMask,
              maskImage: tornMask,
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />
        </div>

        <p
          ref={quoteRef}
          className="hero-body hero-quote"
          style={{
            maxWidth: 260,
            justifySelf: 'end',
            fontSize: 'clamp(0.9rem, 1.3vw, 1rem)',
            fontWeight: 600,
            lineHeight: 1.5,
            color: '#1a1a1a',
            margin: 0,
          }}
        >
          "Design is the quiet art of making the complex feel obvious, "I build
          interfaces that get out of the user's way!"
        </p>
      </div>

      <div
        className="hero-bottom-row"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 1200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1.5rem, 5vw, 4rem) clamp(3.5rem, 11vh, 6.5rem)',
        }}
      >
        <div />

        <button
          ref={buttonRef}
          className="hero-body"
          onClick={() => navigate('/contact')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#0a0a0a',
            color: '#ffffff',
            border: '1px solid #ffffff',
            borderRadius: 999,
            padding: '14px 22px',
            fontSize: '0.95rem',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
          </span>
          Get in Touch
        </button>
      </div>
    </section>
  )
}

export default Herosection