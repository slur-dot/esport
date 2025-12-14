"use client"

// Import social media icons
import { FaTwitter, FaInstagram, FaDiscord } from "react-icons/fa"

const socialLinks = [
  {
    name: "Twitter",
    icon: <FaTwitter />,
    url: "https://x.com/GateEsport",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    url: "https://www.instagram.com/esportgatee/",
  },
  {
    name: "Discord",
    icon: <FaDiscord />,
    url: "https://discord.gg/AzRqydWey2",
  },
]

export function MajorPlayers() {
  return (
    <section className="social-links-section">
      <h2 className="social-links-title">CONNECT WITH US</h2>
      <p className="social-links-subtitle">
        Join our community across all platforms and stay updated with the latest tournaments and events.
      </p>
      <div className="social-links-grid">
        {socialLinks.map((social, idx) => (
          <a
            key={idx}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link-item"
            aria-label={`Follow us on ${social.name}`}
          >
            <div className="social-icon-large">{social.icon}</div>
            <p className="social-name">{social.name}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
