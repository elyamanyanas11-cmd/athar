import { useEffect, useRef, useState } from 'react'

const candles = [
  {
    id: 1,
    name: '11:11',
    subtitle: 'Vanilla Coconut',
    description: 'A soulful blend of warm vanilla and tropical coconut — crafted to be lit at your most sacred moments. Let the scent guide you into stillness.',
    notes: ['Vanilla', 'Coconut Milk', 'White Musk'],
    price: 'Coming Soon',
    image: '/candle-1111.jpg',
    badge: 'Signature',
  },
  {
    id: 2,
    name: 'Whiskey',
    subtitle: 'Amber & Oak',
    description: 'Bold, smoky, and seductively warm. A rich fusion of aged whiskey, dark amber, and cedarwood that commands every room it enters.',
    notes: ['Aged Whiskey', 'Dark Amber', 'Cedarwood'],
    price: 'Coming Soon',
    image: '/candle-whiskey.jpg',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Ice Latte',
    subtitle: 'Espresso & Cream',
    description: 'Cool, creamy, and effortlessly chic. A smooth blend of cold espresso and velvety cream that turns any space into a serene café retreat.',
    notes: ['Cold Espresso', 'Vanilla Cream', 'Sandalwood'],
    price: 'Coming Soon',
    image: '/candle-icelatte.jpg',
    badge: 'New',
  },
]

function Flame() {
  return (
    <div className="flex flex-col items-center">
      <div
        className="animate-flicker"
        style={{
          width: '8px',
          height: '22px',
          background: 'radial-gradient(ellipse at 50% 80%, #fff 0%, #ffe566 30%, #ffb347 60%, #ff6600 85%, transparent 100%)',
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          filter: 'blur(0.5px)',
          boxShadow: '0 0 10px 4px rgba(255,180,50,0.45), 0 0 24px 8px rgba(255,120,0,0.2)',
        }}
      />
      <div style={{
        width: '2px',
        height: '18px',
        background: 'linear-gradient(to bottom, #bbb 0%, #888 100%)',
        margin: '0 auto',
      }} />
    </div>
  )
}

function CandleCard({ candle, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="card-hover"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(50px)',
        transition: `opacity 0.9s ease ${index * 0.2}s, transform 0.9s ease ${index * 0.2}s`,
        background: 'linear-gradient(145deg, #2e2010 0%, #221a0a 50%, #1a1108 100%)',
        border: '1px solid rgba(201,168,76,0.25)',
        borderRadius: '4px',
        overflow: 'hidden',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', height: '380px' }}>
        <img
          src={candle.image}
          alt={candle.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />
        {/* Overlay gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(26,17,8,0.85) 0%, rgba(26,17,8,0.2) 50%, transparent 100%)',
        }} />
        {/* Badge */}
        <div style={{
          position: 'absolute', top: '20px', right: '20px',
          background: 'rgba(201,168,76,0.15)',
          border: '1px solid rgba(201,168,76,0.5)',
          backdropFilter: 'blur(8px)',
          padding: '4px 14px',
          borderRadius: '2px',
        }}>
          <span style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '10px',
            letterSpacing: '3px',
            color: '#c9a84c',
            textTransform: 'uppercase',
          }}>{candle.badge}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '32px' }}>
        {/* Name */}
        <div style={{ marginBottom: '8px' }}>
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '42px',
            fontWeight: 300,
            color: '#e8d9b8',
            lineHeight: 1,
            letterSpacing: '1px',
          }}>{candle.name}</h3>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '11px',
            letterSpacing: '4px',
            color: '#c9a84c',
            textTransform: 'uppercase',
            marginTop: '6px',
          }}>{candle.subtitle}</p>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, rgba(201,168,76,0.6), transparent)',
          margin: '20px 0',
        }} />

        {/* Description */}
        <p style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '17px',
          fontStyle: 'italic',
          color: '#d4b896',
          lineHeight: 1.7,
          marginBottom: '24px',
        }}>{candle.description}</p>

        {/* Scent Notes */}
        <div style={{ marginBottom: '28px' }}>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '9px',
            letterSpacing: '3px',
            color: 'rgba(201,168,76,0.7)',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}>Scent Notes</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {candle.notes.map(note => (
              <span key={note} style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '10px',
                letterSpacing: '1.5px',
                color: '#c9a84c',
                border: '1px solid rgba(201,168,76,0.3)',
                padding: '4px 12px',
                borderRadius: '2px',
              }}>{note}</span>
            ))}
          </div>
        </div>

        {/* Price & CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '9px',
              letterSpacing: '3px',
              color: 'rgba(232,217,184,0.5)',
              textTransform: 'uppercase',
              marginBottom: '2px',
            }}>Price</p>
            <p style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '22px',
              fontWeight: 500,
              color: '#c9a84c',
              letterSpacing: '1px',
            }}>{candle.price}</p>
          </div>

          <button
            className="btn-luxury"
            style={{
              background: 'transparent',
              border: '1px solid rgba(201,168,76,0.5)',
              color: '#c9a84c',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '10px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              padding: '14px 28px',
              cursor: 'pointer',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(201,168,76,0.15)'
              e.currentTarget.style.borderColor = '#c9a84c'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'
            }}
          >
            Notify Me
          </button>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <div style={{ background: '#1a1108', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 40px',
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(26,17,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.15)' : 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Flame />
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '28px',
            fontWeight: 300,
            letterSpacing: '6px',
            color: '#e8d9b8',
            textTransform: 'uppercase',
          }}>Athar</span>
        </div>

        {/* Desktop nav links */}
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          {['Collection', 'About', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '11px',
                letterSpacing: '3px',
                color: 'rgba(232,217,184,0.7)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#c9a84c'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(232,217,184,0.7)'}
            >{link}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 40px 80px',
      }}>
        {/* Background texture */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 60%, rgba(201,168,76,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 80px,
            rgba(201,168,76,0.015) 80px, rgba(201,168,76,0.015) 81px
          ), repeating-linear-gradient(
            90deg, transparent, transparent 80px,
            rgba(201,168,76,0.015) 80px, rgba(201,168,76,0.015) 81px
          )`,
          pointerEvents: 'none',
        }} />

        {/* Content */}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: '900px' }}>

          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '11px',
            letterSpacing: '6px',
            color: '#c9a84c',
            textTransform: 'uppercase',
            marginBottom: '32px',
            opacity: 0,
            animation: 'fade-up 0.8s ease 0.2s forwards',
          }}>Luxury Candle House</p>

          <h1
            className="shimmer-text"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(72px, 12vw, 140px)',
              fontWeight: 300,
              letterSpacing: '12px',
              lineHeight: 0.95,
              textTransform: 'uppercase',
              marginBottom: '32px',
              opacity: 0,
              animation: 'fade-up 0.8s ease 0.4s forwards',
            }}
          >Athar</h1>

          <p style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(18px, 2.5vw, 24px)',
            fontStyle: 'italic',
            color: 'rgba(212,184,150,0.8)',
            lineHeight: 1.8,
            maxWidth: '600px',
            margin: '0 auto 48px',
            opacity: 0,
            animation: 'fade-up 0.8s ease 0.6s forwards',
          }}>
            Crafted for those who believe every moment deserves<br />
            to be adorned with warmth, fragrance & intention.
          </p>

          <div style={{
            opacity: 0,
            animation: 'fade-up 0.8s ease 0.8s forwards',
          }}>
            <a
              href="#collection"
              className="btn-luxury"
              style={{
                display: 'inline-block',
                background: 'rgba(201,168,76,0.1)',
                border: '1px solid rgba(201,168,76,0.6)',
                color: '#c9a84c',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '11px',
                letterSpacing: '4px',
                textTransform: 'uppercase',
                padding: '18px 48px',
                textDecoration: 'none',
                borderRadius: '2px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(201,168,76,0.2)'
                e.currentTarget.style.borderColor = '#c9a84c'
                e.currentTarget.style.letterSpacing = '6px'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(201,168,76,0.1)'
                e.currentTarget.style.borderColor = 'rgba(201,168,76,0.6)'
                e.currentTarget.style.letterSpacing = '4px'
              }}
            >Explore Collection</a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '40px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          opacity: 0, animation: 'fade-up 0.8s ease 1.2s forwards',
        }}>
          <span style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '9px', letterSpacing: '3px',
            color: 'rgba(201,168,76,0.5)', textTransform: 'uppercase',
          }}>Scroll</span>
          <div style={{
            width: '1px', height: '50px',
            background: 'linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)',
          }} />
        </div>
      </section>

      {/* MARQUEE BAND */}
      <div style={{
        borderTop: '1px solid rgba(201,168,76,0.2)',
        borderBottom: '1px solid rgba(201,168,76,0.2)',
        padding: '18px 0',
        overflow: 'hidden',
        background: 'rgba(201,168,76,0.04)',
      }}>
        <div style={{
          display: 'flex',
          gap: '60px',
          animation: 'marquee 20s linear infinite',
          whiteSpace: 'nowrap',
        }}>
          {Array(6).fill(['Hand Poured', '✦', 'Luxury Fragrances', '✦', 'Natural Wax', '✦', 'Athar Collection', '✦']).flat().map((item, i) => (
            <span key={i} style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '11px',
              letterSpacing: '4px',
              color: 'rgba(201,168,76,0.6)',
              textTransform: 'uppercase',
            }}>{item}</span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* COLLECTION */}
      <section id="collection" style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '10px', letterSpacing: '5px',
              color: '#c9a84c', textTransform: 'uppercase',
              marginBottom: '16px',
            }}>The Collection</p>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 300,
              color: '#e8d9b8',
              letterSpacing: '3px',
              marginBottom: '20px',
            }}>Scents That Speak</h2>
            <div className="divider-ornament" style={{ maxWidth: '300px', margin: '0 auto' }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', color: '#c9a84c', fontSize: '20px' }}>✦</span>
            </div>
          </div>

          {/* Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
          }}>
            {candles.map((candle, i) => (
              <CandleCard key={candle.id} candle={candle} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{
        padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)',
        background: 'linear-gradient(180deg, #1a1108 0%, #221a0a 50%, #1a1108 100%)',
      }}>
        <div style={{
          maxWidth: '900px', margin: '0 auto', textAlign: 'center',
        }}>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '10px', letterSpacing: '5px',
            color: '#c9a84c', textTransform: 'uppercase', marginBottom: '20px',
          }}>Our Philosophy</p>

          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 300, color: '#e8d9b8',
            letterSpacing: '2px', marginBottom: '36px', lineHeight: 1.2,
          }}>The Art of Slow Living</h2>

          <p style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '20px', fontStyle: 'italic',
            color: 'rgba(212,184,150,0.85)',
            lineHeight: 1.9, marginBottom: '48px',
          }}>
            Athar was born from the belief that luxury is not a price — it is a feeling.
            Each candle is hand-poured with intention, using only the finest natural wax
            and carefully sourced fragrance oils. We do not create products. We create
            atmospheres. We create memories. We create <em>Athar</em>.
          </p>

          {/* Three pillars */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px', marginTop: '60px',
          }}>
            {[
              { icon: '◈', title: 'Hand Poured', desc: 'Every candle is crafted by hand with meticulous care and love.' },
              { icon: '◈', title: 'Natural Wax', desc: 'Pure, clean-burning wax that fills your space without compromise.' },
              { icon: '◈', title: 'Luxury Scents', desc: 'Premium fragrance oils that evolve beautifully as they burn.' },
            ].map(p => (
              <div key={p.title} style={{
                padding: '32px 24px',
                border: '1px solid rgba(201,168,76,0.15)',
                borderRadius: '4px',
                background: 'rgba(201,168,76,0.03)',
              }}>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '28px', color: '#c9a84c', marginBottom: '16px',
                }}>{p.icon}</div>
                <h3 style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '11px', letterSpacing: '3px',
                  color: '#e8d9b8', textTransform: 'uppercase', marginBottom: '12px',
                }}>{p.title}</h3>
                <p style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '16px', fontStyle: 'italic',
                  color: 'rgba(212,184,150,0.7)', lineHeight: 1.7,
                }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTIFY / CONTACT */}
      <section id="contact" style={{
        padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '10px', letterSpacing: '5px',
            color: '#c9a84c', textTransform: 'uppercase', marginBottom: '20px',
          }}>Be First</p>

          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 300, color: '#e8d9b8',
            letterSpacing: '2px', marginBottom: '16px',
          }}>Join the Inner Circle</h2>

          <p style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '18px', fontStyle: 'italic',
            color: 'rgba(212,184,150,0.75)',
            lineHeight: 1.8, marginBottom: '48px',
          }}>
            Be the first to know when our candles launch. Exclusive access, early prices, and rare scents — reserved for those who understand true luxury.
          </p>

          {submitted ? (
            <div style={{
              padding: '24px 48px',
              border: '1px solid rgba(201,168,76,0.4)',
              background: 'rgba(201,168,76,0.08)',
              borderRadius: '4px',
            }}>
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '22px', fontStyle: 'italic',
                color: '#c9a84c',
              }}>You're on the list. ✦</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{
              display: 'flex', gap: '0',
              maxWidth: '480px', margin: '0 auto',
            }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(201,168,76,0.3)',
                  borderRight: 'none',
                  color: '#e8d9b8',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  padding: '16px 20px',
                  outline: 'none',
                  borderRadius: '2px 0 0 2px',
                }}
              />
              <button
                type="submit"
                className="btn-luxury"
                style={{
                  background: 'rgba(201,168,76,0.15)',
                  border: '1px solid rgba(201,168,76,0.5)',
                  color: '#c9a84c',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '10px',
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  padding: '16px 28px',
                  cursor: 'pointer',
                  borderRadius: '0 2px 2px 0',
                  whiteSpace: 'nowrap',
                }}
              >Notify Me</button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid rgba(201,168,76,0.15)',
        padding: '48px clamp(20px, 5vw, 80px)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Flame />
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '22px', fontWeight: 300,
            letterSpacing: '5px', color: 'rgba(232,217,184,0.6)',
            textTransform: 'uppercase',
          }}>Athar</span>
        </div>

        <p style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '10px', letterSpacing: '2px',
          color: 'rgba(201,168,76,0.4)',
        }}>© 2026 Athar Luxury Candles. All rights reserved.</p>

        <div style={{ display: 'flex', gap: '24px' }}>
          {['Instagram', 'TikTok'].map(s => (
            <a key={s} href="#" style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '10px', letterSpacing: '2px',
              color: 'rgba(201,168,76,0.5)',
              textDecoration: 'none', textTransform: 'uppercase',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#c9a84c'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(201,168,76,0.5)'}
            >{s}</a>
          ))}
        </div>
      </footer>

    </div>
  )
}

export default App
