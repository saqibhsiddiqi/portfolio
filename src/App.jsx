import React, { useEffect, useMemo } from 'react'

const EMAIL = 'saqib.siddiqi@gmail.com'
const LINKEDIN = 'https://linkedin.com/in/saqibsiddiqi'
const RESUME_URL = 'https://saqibsiddiqi.com/resume.pdf'
const ACCENT = '#64ffda' // Green accent

function useSmoothScroll() {
  useEffect(() => {
    const onClick = (e) => {
      const t = e.target
      if (!t) return
      const a = t.closest("a[href^='#']")
      if (!a) return
      const id = a.getAttribute('href')?.slice(1)
      if (!id) return
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.pushState(null, '', `#${id}`)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}

function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 md:px-8 py-20">
      {kicker && (
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-2">
          {kicker}
        </p>
      )}
      <h2 className="text-2xl md:text-3xl font-semibold text-zinc-50 mb-6">
        {title}
      </h2>
      <div className="text-zinc-300 leading-relaxed text-[15px] md:text-base">
        {children}
      </div>
    </section>
  )
}

function Pill({ children }) {
  return (
    <span className="inline-block rounded-full bg-zinc-800/70 text-zinc-200 text-xs px-3 py-1 mr-2 mb-2 border border-zinc-700">
      {children}
    </span>
  )
}

function Card({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 shadow-sm p-6 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-zinc-50">{title}</h3>
      {subtitle && <p className="text-sm text-zinc-400 mt-1">{subtitle}</p>}
      <div className="mt-4 text-sm text-zinc-300 leading-relaxed">
        {children}
      </div>
    </div>
  )
}

export default function App() {
  useSmoothScroll()

  const nav = useMemo(
    () => [
      { id: 'about', label: 'About' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'contact', label: 'Contact' },
    ],
    []
  )

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ccd6f6]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#233554]/50">
        <div className="max-w-4xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <div className="font-mono text-lg font-bold" style={{ color: ACCENT }}>
            Saqib Siddiqi
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm hover:text-[#64ffda] transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#64ffda] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="text-sm border border-[#64ffda] text-[#64ffda] px-4 py-2 rounded hover:bg-[#64ffda]/10 transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-16">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <p className="text-[#64ffda] font-mono text-sm mb-4">Hi, my name is</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#ccd6f6] mb-4">
            Saqib Siddiqi.
          </h1>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#8892b0] mb-6">
            I build systems that move people.
          </h2>
          <p className="text-lg md:text-xl text-[#8892b0] max-w-2xl mb-8 leading-relaxed">
            I'm an engineer specializing in robotics, mobility systems, and hardware-software integration. 
            Currently focused on bringing innovative solutions from prototype to production across 
            medical devices, electric vehicles, and sustainable automation.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block text-[#0a0a0a] bg-[#64ffda] px-6 py-3 rounded border-2 border-[#64ffda] hover:bg-transparent hover:text-[#64ffda] transition-all duration-300 font-mono text-sm"
          >
            Get In Touch
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#ccd6f6] mb-8 flex items-center">
            <span className="text-[#64ffda] font-mono text-lg mr-4">01.</span>
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="text-[#8892b0] leading-relaxed">
              <p className="mb-4">
                Hello! My name is Saqib and I enjoy creating systems that solve real-world problems. 
                My interest in engineering started back in 2008 when I decided to try building 
                electric vehicle prototypes — turns out hacking together hardware taught me a lot about 
                the intersection of software and mechanical systems!
              </p>
              <p className="mb-4">
                Fast-forward to today, and I've had the privilege of working at various companies, 
                from automotive startups to medical device manufacturers. My main focus these days is 
                building accessible, production-grade systems for robotics and mobility applications.
              </p>
              <p className="mb-6">
                Here are a few technologies I've been working with recently:
              </p>
              <ul className="grid grid-cols-2 gap-1 font-mono text-sm">
                <li className="flex items-center">
                  <span className="text-[#64ffda] mr-2">▹</span>
                  BLDC & AC Induction Motors
                </li>
                <li className="flex items-center">
                  <span className="text-[#64ffda] mr-2">▹</span>
                  Linear Actuators & Conveyors
                </li>
                <li className="flex items-center">
                  <span className="text-[#64ffda] mr-2">▹</span>
                  Firmware & Diagnostics
                </li>
                <li className="flex items-center">
                  <span className="text-[#64ffda] mr-2">▹</span>
                  CAD & Rapid Prototyping
                </li>
                <li className="flex items-center">
                  <span className="text-[#64ffda] mr-2">▹</span>
                  Serial & CAN Communication
                </li>
                <li className="flex items-center">
                  <span className="text-[#64ffda] mr-2">▹</span>
                  Field Commissioning
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="w-full max-w-sm mx-auto">
                <div className="relative z-10 rounded-lg bg-[#64ffda]/10 p-4 border border-[#64ffda]/20">
                  <div className="aspect-square bg-gradient-to-br from-[#64ffda]/20 to-[#64ffda]/5 rounded-lg flex items-center justify-center">
                    <span className="text-[#64ffda] text-4xl">🔧</span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg bg-[#64ffda]/20 transform rotate-3 translate-x-2 translate-y-2 -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#ccd6f6] mb-8 flex items-center">
            <span className="text-[#64ffda] font-mono text-lg mr-4">02.</span>
            Where I've Worked
          </h2>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[#233554]"></div>
            <div className="space-y-8">
              <div className="relative pl-8">
                <div className="absolute left-0 w-3 h-3 bg-[#64ffda] rounded-full transform -translate-x-1.5 top-2"></div>
                <div className="bg-[#112240] p-6 rounded-lg border border-[#233554] hover:border-[#64ffda]/50 transition-colors duration-300">
                  <h3 className="text-xl font-semibold text-[#ccd6f6] mb-2">
                    Senior Field Engineer
                    <span className="text-[#64ffda]"> @ A123 Systems</span>
                  </h3>
                  <p className="text-sm text-[#8892b0] mb-4">2020 — 2023</p>
                  <ul className="space-y-2 text-[#8892b0]">
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Built and commissioned battery and motion control systems showcased at the White House
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Managed firmware updates, calibration, and structured bring-up with HV safety discipline
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Led cross-functional teams in prototype-to-production transitions
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="relative pl-8">
                <div className="absolute left-0 w-3 h-3 bg-[#64ffda] rounded-full transform -translate-x-1.5 top-2"></div>
                <div className="bg-[#112240] p-6 rounded-lg border border-[#233554] hover:border-[#64ffda]/50 transition-colors duration-300">
                  <h3 className="text-xl font-semibold text-[#ccd6f6] mb-2">
                    Field Technologist
                    <span className="text-[#64ffda]"> @ ICON Wheelchairs</span>
                  </h3>
                  <p className="text-sm text-[#8892b0] mb-4">2018 — 2020</p>
                  <ul className="space-y-2 text-[#8892b0]">
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Partnered with clinicians and end users to validate medical mobility devices
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Maintained documentation and traceability in a regulated environment
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Developed service protocols for reliable field operation
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative pl-8">
                <div className="absolute left-0 w-3 h-3 bg-[#64ffda] rounded-full transform -translate-x-1.5 top-2"></div>
                <div className="bg-[#112240] p-6 rounded-lg border border-[#233554] hover:border-[#64ffda]/50 transition-colors duration-300">
                  <h3 className="text-xl font-semibold text-[#ccd6f6] mb-2">
                    Automation Engineer
                    <span className="text-[#64ffda]"> @ Maizal Automation</span>
                  </h3>
                  <p className="text-sm text-[#8892b0] mb-4">2016 — 2018</p>
                  <ul className="space-y-2 text-[#8892b0]">
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Designed induction and BLDC-driven conveyor systems for gentle handling
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Embedded preventive maintenance and belt alignment SOPs for uptime
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#64ffda] mr-2 mt-1">▹</span>
                      Implemented zero-waste, zero-packaging production systems
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#ccd6f6] mb-8 flex items-center">
            <span className="text-[#64ffda] font-mono text-lg mr-4">03.</span>
            Some Things I've Built
          </h2>
          <div className="space-y-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <p className="text-[#64ffda] text-sm font-mono mb-2">Featured Project</p>
                <h3 className="text-xl font-semibold text-[#ccd6f6] mb-4">White House PHEV Demo</h3>
                <div className="bg-[#112240] p-6 rounded-lg border border-[#233554] mb-4">
                  <p className="text-[#8892b0] mb-4">
                    Built and commissioned battery and motion control systems for a plug-in hybrid electric vehicle 
                    demonstration at the White House. Managed the complete system integration from prototype to 
                    public showcase.
                  </p>
                  <ul className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">BLDC Motors</span>
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Battery Management</span>
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Safety Systems</span>
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Field Commissioning</span>
                  </ul>
                  <div className="flex space-x-4">
                    <a href="#" className="text-[#64ffda] hover:text-[#ccd6f6] transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                    <a href="#" className="text-[#64ffda] hover:text-[#ccd6f6] transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative">
                  <div className="bg-gradient-to-br from-[#64ffda]/20 to-[#64ffda]/5 rounded-lg p-8 border border-[#64ffda]/20">
                    <div className="aspect-video bg-[#0a0a0a]/50 rounded flex items-center justify-center">
                      <span className="text-[#64ffda] text-6xl">🚗</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-[#64ffda]/20 to-[#64ffda]/5 rounded-lg p-8 border border-[#64ffda]/20">
                    <div className="aspect-video bg-[#0a0a0a]/50 rounded flex items-center justify-center">
                      <span className="text-[#64ffda] text-6xl">🏥</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-2">
                <p className="text-[#64ffda] text-sm font-mono mb-2">Featured Project</p>
                <h3 className="text-xl font-semibold text-[#ccd6f6] mb-4">ICON Medical Mobility</h3>
                <div className="bg-[#112240] p-6 rounded-lg border border-[#233554] mb-4">
                  <p className="text-[#8892b0] mb-4">
                    Partnered with clinicians and end users to assemble, validate, and service medical 
                    mobility devices. Developed comprehensive service protocols and maintained regulatory 
                    compliance documentation.
                  </p>
                  <ul className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Medical Devices</span>
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Regulatory Compliance</span>
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Clinical Validation</span>
                    <span className="text-xs bg-[#233554] text-[#64ffda] px-2 py-1 rounded">Service Protocols</span>
                  </ul>
                  <div className="flex space-x-4">
                    <a href="#" className="text-[#64ffda] hover:text-[#ccd6f6] transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                    <a href="#" className="text-[#64ffda] hover:text-[#ccd6f6] transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#ccd6f6] mb-4 flex items-center justify-center">
            <span className="text-[#64ffda] font-mono text-lg mr-4">04.</span>
            What's Next?
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-[#ccd6f6] mb-6">Get In Touch</h3>
          <p className="text-lg text-[#8892b0] mb-8 max-w-2xl mx-auto">
            Although I'm not currently looking for any new opportunities, my inbox is always open. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block text-[#0a0a0a] bg-[#64ffda] px-6 py-3 rounded border-2 border-[#64ffda] hover:bg-transparent hover:text-[#64ffda] transition-all duration-300 font-mono text-sm"
          >
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#233554]">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-[#8892b0]">
            <p>Built with React & Tailwind CSS</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href={LINKEDIN} target="_blank" className="hover:text-[#64ffda] transition-colors">
                LinkedIn
              </a>
              <a href={RESUME_URL} className="hover:text-[#64ffda] transition-colors">
                Resume
              </a>
              <a href={`mailto:${EMAIL}`} className="hover:text-[#64ffda] transition-colors">
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
