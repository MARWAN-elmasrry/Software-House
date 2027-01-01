import { useEffect, useRef, useState } from "react"
import { Footer } from "../../components/footer/footer"
import { Header } from "../../components/header/header"
import Logo from '../../assets/logo.png'
import Lines from '../../assets/linescont.png'
import Dashed from '../../assets/dashedcont.png'
import "./contact.css"

const CONTACT_EMAIL = "softuuarehouse@gmail.com"
const COPIED_DURATION = 2000

// For browsers or insecure (http) contexts without the Clipboard API
const fallbackCopy = (text) => {
  const previousFocus = document.activeElement
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.top = "0"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)

  try {
    textarea.select()
    return document.execCommand("copy")
  } finally {
    document.body.removeChild(textarea)
    previousFocus?.focus({ preventScroll: true })
  }
}

export const Contact = ({ theme, toggleTheme }) => {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      try {
        if (!fallbackCopy(CONTACT_EMAIL)) return
      } catch {
        return
      }
    }

    // The component may have unmounted while the copy was pending
    if (!mountedRef.current) return

    clearTimeout(timeoutRef.current)
    setCopied(true)
    timeoutRef.current = setTimeout(() => setCopied(false), COPIED_DURATION)
  }

  return (
    <>
      <div data-theme={theme}>
        <Header onToggleTheme={toggleTheme} />
        <div className="contact">
          <img className="lines" src={Lines} alt="" aria-hidden="true" />
          <img className="dashed" src={Dashed} alt="" aria-hidden="true" />

          <div className="container">
            <div className="cont-cont">

              {/* Logo side */}
              <div className="right">
                <img src={Logo} alt="Logo" />
                <div className="right-text">
                  <h2>Let's Work<br />Together</h2>
                </div>
              </div>

              {/* Email side */}
              <div className="left">
                <div className="contact-email-box">
                  <p>Tell us about your project and we'll get back to you within 24 hours.</p>

                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email-link">
                    <span className="mail-icon">✉</span>
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    className={`copy-btn${copied ? " copied" : ""}`}
                    onClick={handleCopy}
                    aria-live="polite"
                  >
                    <span className="copy-icon" aria-hidden="true">{copied ? "✓" : "⧉"}</span>
                    <span className="copy-label">{copied ? "Copied!" : "Copy email"}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}