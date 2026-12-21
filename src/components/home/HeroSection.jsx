import parse from "html-react-parser";

export default function HeroSection() {
  return (
    <section className="relative bg-white pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* <!-- Left Hero Copy --> */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-[11px] font-bold tracking-widest text-red-700 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
              CUSTOM PATCH MANUFACTURING
            </div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-[#111315] leading-[1.08] font-display">
              Custom Patches Made to Represent Your Brand
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              Premium embroidered, PVC, woven, leather and chenille patches made to your specifications with professional craftsmanship and consistent quality.
            </p>
            {/* <!-- CTAs --> */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-base font-bold text-white bg-red-600 hover:bg-red-700 active:scale-[0.98] transition shadow-md shadow-red-600/25" href="#quote-cta">
                Get a Free Quote
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" stroke-width="2.5" viewbox="0 0 24 24">
                  <path d="M14 5l7 7m0 0l-7 7m7-7H3" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
              </a>
              <a className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-base font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 active:scale-[0.98] transition border border-slate-200" href="#patch-types">
                Explore Patch Types
              </a>
            </div>
            {/* <!-- Trust Line --> */}
            <div className="pt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="currentColor" viewbox="0 0 20 20">
                <path clip-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fill-rule="evenodd"></path>
              </svg>
              <span>Free Digital Proofs • Custom Sizes • Multiple Backing Options</span>
            </div>
          </div>
          {/* <!-- Right Hero Product Showcase: Authentic Physical Patch Composition --> */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/90 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 p-6 md:p-8">
              {/* <!-- Studio Stage Arrangement of Real Uploaded Patches --> */}
              <div className="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center">
                {/* <!-- Background Elements (Layer 1) -->
                <!-- Chenille Letter B (Top Left) --> */}
                <div className="absolute -top-3 left-0 w-32 sm:w-40 aspect-[3/4] rounded-xl overflow-hidden shadow-md -rotate-12 border-2 border-white/80 transition transform hover:rotate-0 hover:scale-105 z-10 duration-300">
                  <img alt="Varsity plush chenille letter B patch" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV4hD-OSeSzwtKnIPyjKVCTaAaNt72mW-41NhZHb4dLPlBo1TRNu-8p9LsavYxqxBGtjQ7C21IN7LUnPRbneDPRLn1jQ9m1VUzhTSjX8nSncImKdGm0MbxMJOH9HLWUr37IyuSN3Y5WlH6W6py9QxC8vpxSL3mGTrogItLwyiKzvrJivQFF2vI12TO6IWDIpWKuEkxCTOhcQ2kt1I2E-6px6pkTqRrfq8AZk-6d2v3-Jd1afNiny2dbpn06IBn5KCN8Q" />
                  <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 bg-black/60 backdrop-blur-sm text-[9px] font-mono text-white rounded">Chenille</span>
                </div>
                {/* <!-- Leather Debossed Patch ATS (Top Right) --> */}
                <div className="absolute top-1 right-2 w-32 sm:w-40 aspect-square rounded-xl overflow-hidden shadow-md rotate-6 border-2 border-white/80 transition transform hover:rotate-0 hover:scale-105 z-10 duration-300">
                  <img alt="ATS Engineering saddle tan debossed leather patch" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQqI5T_iLjxwS1Og6ok8BtBebPPVP-O3Zg0ss3hehPjZE69cSd1m8wfiSJwUhulb3E6bu7KK8prp-S-Ky2_g2NqY1h_R1ukZtVCtdq0LtqijKqxabxhTSiQozYUTB_K48Z-nDKz8ZvIt24wQ49U8Jb0HhNEKweHiDyEHI8QwYRw_wsqCpMxDMRkH68MhOlWw4jHzpnvgx3LcnkA8VQXBO_5erfRom_Ax7vArPS24__jLcRQxPzMPYUHMvOSNM9L1jaAA" />
                  <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 bg-black/60 backdrop-blur-sm text-[9px] font-mono text-white rounded">Leather</span>
                </div>
                {/* <!-- Tactical 3D PVC Patch (Bottom Left) --> */}
                <div className="absolute bottom-2 left-2 w-36 sm:w-44 aspect-square rounded-2xl overflow-hidden shadow-lg -rotate-6 border-2 border-white/80 transition transform hover:rotate-0 hover:scale-105 z-20 duration-300">
                  <img alt="The Weekend War Criminals 3D molded tactical PVC rubber patch" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp8tmwhz5EKhm-Lj84y0b1AJpXbiriRnCWzaJRkcPZa8VoAL-qd8pAUFOHG_tF8Lj_g4MOgGol6as8CPeHvyy9Sf2Crolw6wk8fxyn6w3KrXH-sDAgusBkTVrexa97Jc7MDpqH-RTJYkDCJF_b76XirCvfqHloEPHDFdPK9G6UglrPFjv-iDESmpi3FkLBYdSreTmaHpOu9KgyFm4B6LFcwCJpgCyeyP2-d5rxoB0cduDIR1sIo4gRkhgTe7bnurQ5Iw" />
                  <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 bg-black/60 backdrop-blur-sm text-[9px] font-mono text-white rounded">3D PVC</span>
                </div>
                {/* <!-- Fine Woven Solar Eclipse Patch (Bottom Right) --> */}
                <div className="absolute bottom-0 right-2 w-36 sm:w-44 aspect-square rounded-full overflow-hidden shadow-lg rotate-12 border-2 border-white/80 transition transform hover:rotate-0 hover:scale-105 z-20 duration-300">
                  <img alt="Bridgend Astronomical Society ultra-fine woven round patch" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKwWwanS_SQTuM1WJN79uW3mWoe0OECTogMQSVOlwpqk2sxLKK6XsOJ6g6sxmVM7B8m5-sk2W7Mq9OrYitWImBjz3328JjiWmPKhnmD9gqE4sjGsRnt-mzoJ6Qg5jxuniG_PhiOKxd_j8SYOo4MhFOM6G4_0xOPv9PdGuVVal4nfPiFVYpeDOmvI4vhVJzlZFzgeLpGy50vUq8W2qhw6BawKm3PmzkOk5G35Pg_OvcN1_DrRo8PviEAA0EjWyShJSCow" />
                  <span className="absolute bottom-2 left-6 px-1.5 py-0.5 bg-black/60 backdrop-blur-sm text-[9px] font-mono text-white rounded">Fine Woven</span>
                </div>
                {/* <!-- Foreground Centerpiece: Texada Harley Club Heavy Embroidered Patch Stack --> */}
                <div className="relative z-30 w-52 sm:w-64 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition duration-300">
                  <img alt="Texada Harley Club gold and black premium embroidered patch stack" className="w-full h-full object-cover object-center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeIEwGNibYysUMnQUaq092xilGPEEFke9xnc_R6k5FcyhPiPzS6ifPvRj4C3_VIUMnnmKIBeB-U5dhFcfWaRgYgB_oh8MoxJu13lNpkCsOp8QVQ3IbJaSDu7osGJO0QJt5V2ymt8lSi9KypZ4JM_tWpFLlP401CwESMG58GrZRZwzInYvscc6j9BBBqbE1gQWxFMIvIRTmEA0y1lrTI2-5qjcgmYwqZgPlyw-hqMEk2WEBa7yKIi9_Hb9dxVlMdB8maA" />
                  <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    100% Embroidery
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 bg-slate-900/85 backdrop-blur-sm text-white px-2.5 py-1.5 rounded-lg text-center">
                    <p className="text-xs font-bold leading-none">Genuine Physical Samples</p>
                    <p className="text-[10px] text-slate-300 mt-0.5">High-density stitching &amp; heavy merrow</p>
                  </div>
                </div>
              </div>
              {/* <!-- Showcase Bottom Spec Bar --> */}
              <div className="mt-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-6 rounded-full bg-red-600"></span>
                  <span className="h-2 w-2 rounded-full bg-slate-300"></span>
                  <span className="h-2 w-2 rounded-full bg-slate-300"></span>
                  <span className="h-2 w-2 rounded-full bg-slate-300"></span>
                  <span className="h-2 w-2 rounded-full bg-slate-300"></span>
                  <span className="h-2 w-2 rounded-full bg-slate-300"></span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>6 Real Manufacturing Disciplines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


