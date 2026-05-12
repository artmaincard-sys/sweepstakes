import React, { useState, useEffect, useRef } from 'react'

type InputStatus = 'idle' | 'validating' | 'error' | 'success'

type BubbleContent = {
  title: string
  body: string
  extra?: React.ReactNode
}

/* ─── Icon: 18×18 clip box, icon area inset 4.17% top/bottom, 29.17% left/right ─── */
function FigmaIcon({ src, rotate }: { src: string; rotate?: string }) {
  const clipBox = (
    <div style={{ position: 'relative', width: 18, height: 18, overflow: 'clip', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: '4.17%', right: '29.17%', bottom: '4.17%', left: '29.17%' }}>
        <img
          src={src}
          alt=""
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, display: 'block', width: '100%', height: '100%', maxWidth: 'none' }}
        />
      </div>
    </div>
  )
  if (!rotate) return clipBox
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 18, height: 18, flexShrink: 0 }}>
      <div style={{ transform: rotate, flexShrink: 0 }}>
        {clipBox}
      </div>
    </div>
  )
}

function BackButton() {
  return (
    <button style={{
      background: 'rgba(255,255,255,0.06)',
      border: 'none',
      borderRadius: 100,
      width: 40, height: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 10, cursor: 'pointer', flexShrink: 0,
    }}>
      <FigmaIcon src="/assets/arrow-up.svg" rotate="rotate(-90deg)" />
    </button>
  )
}

function SendButton({ active, onClick }: { active: boolean; onClick?: () => void }) {
  return (
    <div
      onClick={active ? onClick : undefined}
      style={{
        background: active ? '#3d5ddf' : 'rgba(255,255,255,0.03)',
        borderRadius: 6, width: 36, height: 36,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 10, cursor: active ? 'pointer' : 'default',
        transition: 'background 0.2s', flexShrink: 0,
      }}>
      <FigmaIcon src={active ? '/assets/send-active.svg' : '/assets/send-disabled.svg'} />
    </div>
  )
}

/* ─── Spinner for validation state ─── */
function Spinner() {
  return (
    <div style={{
      width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
      border: '2px solid rgba(255,255,255,0.15)',
      borderTopColor: 'white',
      animation: 'spin 0.8s linear infinite',
    }} />
  )
}

/* ─── Next button for success state ─── */
function NextButton() {
  return (
    <div style={{ paddingTop: 10 }}>
      <button style={{
        background: '#3d5ddf',
        border: 'none',
        borderRadius: 8,
        padding: '0 20px',
        height: 40,
        fontFamily: '"Sofia Sans Condensed", sans-serif',
        fontWeight: 700, fontSize: 14,
        color: 'white', textTransform: 'uppercase',
        cursor: 'pointer',
        filter: 'drop-shadow(0px 0px 8px #3459ff) drop-shadow(0px 0px 8px #3459ff)',
      }}>
        Next
      </button>
    </div>
  )
}

function getValContent(status: InputStatus): BubbleContent {
  if (status === 'error') return {
    title: 'Oops! Enter a different name',
    body: 'This name is already taken, try choosing another one',
  }
  if (status === 'success') return {
    title: 'Very nice name!',
    body: "This name is available! Let's proceed to create the casino.",
    extra: <NextButton />,
  }
  return {
    title: 'Hello, I am Val!',
    body: 'Welcome to Maincard Sandbox. You can build your casino or sportsbook in just 30 minutes. Come up with a name for your casino.',
  }
}

/* ─── Erase icon: 16×16 clip box, 21.88% inset all sides ─── */
function EraseIcon() {
  return (
    <div style={{ position: 'relative', width: 16, height: 16, overflow: 'clip', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: '21.88%', right: '21.88%', bottom: '21.88%', left: '21.88%' }}>
        <img
          src="/assets/erase.svg"
          alt=""
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, display: 'block', width: '100%', height: '100%', maxWidth: 'none' }}
        />
      </div>
    </div>
  )
}

/* ─── Robot: scaleY(-1) rotate(180) as in Figma ─── */
function Robot() {
  return (
    <div style={{ width: 164, height: 215, position: 'relative', flexShrink: 0 }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'scaleY(-1) rotate(180deg)', flexShrink: 0 }}>
          <div style={{ width: 164, height: 215, overflow: 'hidden', position: 'relative' }}>
            <img src="/assets/val-robot.png" alt="VAL" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Chat bubble: dynamic height, bg SVG stretches with content ─── */
function ChatBubble({ content }: { content: BubbleContent }) {
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', padding: '20px 20px 20px 30px' }}>
      {/* SVG bubble bg: fills outer div height, image expands ±56px via inset */}
      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 317.994, overflow: 'visible', pointerEvents: 'none' }}>
        <img
          src="/assets/chat-bg.svg"
          alt=""
          style={{
            position: 'absolute',
            top: -56, left: -56,
            width: 'calc(100% + 112px)',
            height: 'calc(100% + 112px)',
            display: 'block',
            maxWidth: 'none',
          }}
        />
      </div>

      {/* Text content */}
      <div style={{ position: 'relative', width: 268, display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
        <p style={{
          fontFamily: '"Sofia Sans Condensed", sans-serif',
          fontWeight: 700, fontSize: 18, color: 'white',
          textTransform: 'uppercase', lineHeight: 'normal',
          fontFeatureSettings: "'lnum' 1, 'pnum' 1",
          transition: 'opacity 0.25s ease',
        }}>
          {content.title}
        </p>
        <p style={{
          fontFamily: '"Sofia Sans", sans-serif',
          fontWeight: 400, fontSize: 16,
          color: 'rgba(255,255,255,0.8)',
          letterSpacing: '-0.4px', lineHeight: '20px',
          transition: 'opacity 0.25s ease',
        }}>
          {content.body}
        </p>
        {content.extra}
      </div>
    </div>
  )
}

/* ─── Val section: 532×312 fixed ─── */
function Val({ content }: { content: BubbleContent }) {
  return (
    <div style={{ width: 532, height: 312, position: 'relative', flexShrink: 0, overflow: 'visible' }}>
      {/* Shadow: 114×8 at (25, 272) */}
      <div style={{ position: 'absolute', left: 25, top: 272, width: 114, height: 8, overflow: 'visible' }}>
        <img src="/assets/val-shadow.svg" alt="" style={{
          position: 'absolute',
          top: '-4px', left: '-4px',
          width: 'calc(100% + 8px)', height: 'calc(100% + 8px)',
          display: 'block', maxWidth: 'none',
        }} />
      </div>

      {/* Robot at (0, 37) */}
      <div style={{ position: 'absolute', left: 0, top: 37 }}>
        <Robot />
      </div>

      {/* Chat bubble at (184, 48) */}
      <div style={{ position: 'absolute', left: 184, top: 48 }}>
        <ChatBubble content={content} />
      </div>
    </div>
  )
}

/* ─── Main Page ────────────────────────────────────────── */
export default function MainPage() {
  const [inputValue, setInputValue] = useState('')
  const [status, setStatus] = useState<InputStatus>('idle')
  const [isFocused, setIsFocused] = useState(false)

  const hasText = inputValue.length > 0
  const isActive = hasText || isFocused
  const inputRef = useRef<HTMLInputElement>(null)

  /* Scale the 800px-wide left panel content to fit the actual container */
  const panelRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const update = () => {
      if (!panelRef.current) return
      setScale(Math.min(1, panelRef.current.offsetWidth / 800))
    }
    update()
    const ro = new ResizeObserver(update)
    if (panelRef.current) ro.observe(panelRef.current)
    return () => ro.disconnect()
  }, [])

  const handleSubmit = () => {
    if (!hasText || status !== 'idle') return
    setStatus('validating')
    setTimeout(() => {
      const taken = ['casino', 'test', 'maincard', 'paul']
      setStatus(taken.some(w => inputValue.toLowerCase().includes(w)) ? 'error' : 'success')
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    if (status === 'error' || status === 'success') setStatus('idle')
  }

  const handleErase = (e: React.MouseEvent) => {
    e.stopPropagation()
    setInputValue('')
    setStatus('idle')
    inputRef.current?.focus()
  }

  /* Input border/glow based on status */
  const borderColor = status === 'error' ? '#e83337'
    : (isActive || status === 'validating') ? '#6e87ff'
    : 'rgba(255,255,255,0.03)'

  const boxShadow = status === 'error' ? '0px 0px 26px 0px rgba(232,51,55,0.45)'
    : (isActive || status === 'validating') ? '0px 0px 26px 0px rgba(52,89,255,0.45)'
    : 'none'

  const sendActive = hasText && status === 'idle'

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'stretch', position: 'relative', overflow: 'hidden', backgroundColor: '#070720' }}>

      {/* Background glows */}
      <img src="/assets/bg-glow-bottom.svg" alt="" aria-hidden style={{ position: 'absolute', left: '-25vw', top: '26vh', width: '116vw', height: '45vh', pointerEvents: 'none' }} />
      <img src="/assets/bg-glow-left.svg"   alt="" aria-hidden style={{ position: 'absolute', left: '-6vw',  top: '20vh', width: '43vw',  height: '27vh', pointerEvents: 'none' }} />

      {/* ── LEFT PANEL ── */}
      <div
        ref={panelRef}
        style={{ flex: '0 0 54%', height: '100%', position: 'relative', zIndex: 1, overflow: 'hidden' }}
      >
        <div
          ref={innerRef}
          style={{
            width: 800,
            transformOrigin: 'top left',
            transform: `scale(${scale})`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: `${100 / scale}%`,
            padding: '40px 80px',
            boxSizing: 'border-box',
          }}
        >
          <BackButton />

          {/* Main content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>

            {/* Logo */}
            <div style={{ display: 'inline-grid', gridTemplateColumns: 'max-content', gridTemplateRows: 'max-content', placeItems: 'start' }}>
              <div style={{ gridColumn: 1, gridRow: 1, display: 'inline-grid', gridTemplateColumns: 'max-content', gridTemplateRows: 'max-content', placeItems: 'start' }}>
                <div style={{ gridColumn: 1, gridRow: 1, background: '#7a9bff', width: 29.744, height: 39.221, marginLeft: 0,     marginTop: 7.41, borderRadius: 4.026 }} />
                <div style={{ gridColumn: 1, gridRow: 1, background: '#7a9bff', width: 29.744, height: 39.221, marginLeft: 11.07, marginTop: 0,    borderRadius: 4.026, opacity: 0.8 }} />
              </div>
              <p style={{
                gridColumn: 1, gridRow: 1,
                fontFamily: '"Sofia Sans Condensed", sans-serif', fontWeight: 800,
                fontSize: 26.613, color: 'white', lineHeight: '22.899px',
                letterSpacing: '-0.2661px', textTransform: 'uppercase',
                whiteSpace: 'pre', marginLeft: 51.95, marginTop: 0,
                fontFeatureSettings: "'lnum' 1, 'pnum' 1",
              }}>{'Maincard \nSANDBOX'}</p>
            </div>

            {/* Headline */}
            <p style={{
              fontFamily: '"Sofia Sans Condensed", sans-serif', fontWeight: 800,
              fontSize: 80, color: 'white', lineHeight: '64.5px',
              letterSpacing: '-2.1692px', textTransform: 'uppercase',
              width: 550, whiteSpace: 'pre-wrap',
              fontFeatureSettings: "'lnum' 1, 'pnum' 1",
            }}>{'Build your brand \nunder 30 minutes'}</p>

            {/* Input card */}
            <div style={{ background: 'rgba(0,0,0,0.1)', borderRadius: 8, padding: 20, boxShadow: '0px 0px 56px 0px #3459ff', width: '100%', boxSizing: 'border-box' }}>
              <div
                onClick={() => inputRef.current?.focus()}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${borderColor}`,
                  borderRadius: 8, height: 52,
                  display: 'flex', alignItems: 'center',
                  paddingLeft: 12, paddingRight: 10,
                  boxShadow,
                  transition: 'border-color 0.18s ease, box-shadow 0.18s ease',
                  cursor: 'text', boxSizing: 'border-box',
                }}
              >
                {/* Floating label + input */}
                <div style={{
                  position: 'relative', flex: '1 0 0', minWidth: 1, height: '100%',
                  opacity: status === 'validating' ? 0.5 : 1,
                  transition: 'opacity 0.18s ease',
                }}>
                  <span style={{
                    position: 'absolute', left: 0,
                    top: isActive ? 9 : '50%',
                    transform: isActive ? 'none' : 'translateY(-50%)',
                    fontSize: isActive ? 12 : 16,
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: '"Sofia Sans Condensed", sans-serif',
                    fontWeight: 700, textTransform: 'uppercase',
                    lineHeight: 'normal', whiteSpace: 'nowrap',
                    fontFeatureSettings: "'lnum' 1, 'pnum' 1",
                    transition: 'font-size 0.18s ease, top 0.18s ease, transform 0.18s ease',
                    pointerEvents: 'none',
                  }}>
                    Enter the name of your casino
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={handleChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                    disabled={status === 'validating'}
                    style={{
                      position: 'absolute', bottom: 9, left: 0, right: 0,
                      background: 'transparent', border: 'none', outline: 'none',
                      padding: 0, margin: 0,
                      fontFamily: '"Sofia Sans Condensed", sans-serif',
                      fontWeight: 700, fontSize: 16, color: 'white',
                      textTransform: 'uppercase', lineHeight: '1.1',
                      fontFeatureSettings: "'lnum' 1, 'pnum' 1",
                      caretColor: 'white',
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                </div>

                {/* Right side: spinner | erase+send */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  {status === 'validating' ? (
                    <Spinner />
                  ) : (
                    <>
                      {hasText && (
                        <button
                          onClick={handleErase}
                          style={{
                            background: 'rgba(255,255,255,0.03)', border: 'none',
                            borderRadius: 4, width: 24, height: 24,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', flexShrink: 0, padding: 0,
                          }}
                        >
                          <EraseIcon />
                        </button>
                      )}
                      <SendButton active={sendActive} onClick={handleSubmit} />
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* VAL */}
            <Val content={getValContent(status)} />
          </div>

          {/* Copyright */}
          <p style={{ fontFamily: '"Sofia Sans Condensed", sans-serif', fontWeight: 700, fontSize: 14, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', lineHeight: 'normal' }}>
            (c) MAINCARD SANDBOX 2025. all rights reserved
          </p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={{ flex: '1 0 0', height: '100%', minWidth: 0, position: 'relative' }}>
        <img src="/assets/casino-1.png" alt="" aria-hidden style={{ position: 'absolute', left: '15%', top: '11vh', width: '155%', height: 'auto', borderRadius: 8, boxShadow: '0 0 76px 0 rgba(255,0,120,0.7)' }} />
        <img src="/assets/casino-2.png" alt="" aria-hidden style={{ position: 'absolute', left: '0%', top: '29vh', width: '155%', height: 'auto', borderRadius: 8, boxShadow: '0 0 46px 0 #7c31ff' }} />
      </div>
    </div>
  )
}
