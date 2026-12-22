import Image from 'next/image'


export default function page() {
  return (
    <div>  
      
      <div className="bg-gray-50 border-b border-gray-200/60 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-medium text-gray-600 flex items-center gap-2">
          <a href="#" className="hover:text-gray-900">Home</a>
          <span>/</span>
          <a href="#" className="hover:text-gray-900">Patch Types</a>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Custom Embroidered Patches</span>
        </div>
      </div>

      <section className="py-14 lg:py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-xs font-bold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-red-600"></span>
                CUSTOM EMBROIDERED PATCHES
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] leading-[1.12] tracking-tight text-gray-900">
                Custom Embroidered Patches Made to Your Design
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Turn your logo, artwork or idea into professionally embroidered patches with detailed stitching, clean borders and a finish designed around your application.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a href="#quote" className="bg-red-600 hover:bg-red-700 text-white text-base font-semibold px-7 py-3.5 rounded-lg text-center transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  <span>Get a Free Quote</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
                <a href="#calculator" className="bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 text-base font-semibold px-7 py-3.5 rounded-lg text-center transition-all flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                  <span>Calculate Your Price</span>
                </a>
              </div>

              <div className="pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-xs font-semibold text-gray-600">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  <span>High-Density Stitching</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  <span>Free Digital Proofs</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  <span>Merrowed or Laser Cut</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl p-3 bg-gray-50 border border-gray-200 shadow-sm">
                <div className="relative overflow-hidden rounded-xl bg-neutral-900 aspect-[4/3] flex items-center justify-center group">
                  <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFrgtS4xqd2RYXYSSAJqosb7qDn7SWj8iq84U971u51iksREyyg4a1s2SFBuAXJWI3k8oecWekQjzhmH1Ya5hqoZsImfZZBHrAb94wStHNy2I0tjqirpgjYYKiBWx-VLLzh4NmjzmqN25Jaq0CGl4Yl3qCV39g12T95pglDfbA1_5nFkIbjQA_Uee6bqkDK5sRQ212OfBGIn4bzv1HRm0vSahI3gue8kZAmBhKvtTJexd9zdEEk4xn2WDy2__sFNeaWQ" alt="Premium custom manufactured embroidered patches - Texada Harley Club stacked patches with heavy satin stitching" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" width={1200} height={800} unoptimized />

                    <div className="absolute bottom-3 left-3 bg-gray-900/90 backdrop-blur-sm border border-white/10 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                      <span>Real Manufactured Production • Satin Thread Fill & Merrowed Border</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="rounded-lg overflow-hidden border border-gray-200 h-24 bg-white relative">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdcFSjeq7NinTddlrRuG1FNMDw7lhoYFzSkIXv0tyLLjie6ZRsPlVTqTEIqeEqe1R_3--hOcVS3BeR84hAFsMyLTbxtO0umlYL68n99BVnjUL0UIpK6dCyb8IsCm_YtodfuhPyYF3I5JQxdN2ybjkA5AYSeNJJ1W0r_Th8MJALH8SFgzdCM1aISy59MsV0yRlbhFqBYDVfnis3NfnwuxWlv_T-t6bdQgKcei1Lw6_6pQaNaOW-cTGhsy4NFGIcY43O2w" alt="Embroidered skull patch detail" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                      <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">Standard</span>
                  </div>
                  <div className="rounded-lg overflow-hidden border border-gray-200 h-24 bg-white relative">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPmrP_KDtMQUzn-kjwXKvJFbd-34in7vM8gop8O1SV-WloKNJ8N3D00LL9C3LTZvUwZEVMFIkjysIR4jU7CB0-LCNra_dyzZoG31NBp1WxmhyB56tGMa7S2HlZCkgz3WJzoWPgbOgNdkP27usHhTPHZIDph3vAef44V8Bhg-doigt-9uWwGwdIq5wKU55pnTsWcoa0OYTu0IGYLzIc7qNPlAEHO9sTCK5iqidOwVQ1vP6ZdFMaisYqy_NsQMdyJRaDYQ" alt="Pocklington Olde Dogs embroidered patch" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                      <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">Biker Club</span>
                  </div>
                  <div className="rounded-lg overflow-hidden border border-gray-200 h-24 bg-white relative">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc868oNZW7p5yT0676JNNQpd_2U057HJfoczJKN--m0bsTsBkxlZTLT_qOE5oLGigcfmfoZD3enVRyLLVGHqzKupm4bTEwQgd-R5nBHrvde-stfXWSyyiwgsnhs_cntchB0Syyr5Rv9HFZVFNFjAJ0o1XTBdyd1qIVyHyfK7QzXdtx17KXlrL8VRLGU8Z3CUaoatFs6TLuz5j6B-flVumMOUn55PFvE9egnA9dvovnPWL5ckVLKtfXp4PKi-bwUU1EFQ" alt="Brownies Got Talent embroidered diamond patch" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                      <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">Custom Shape</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">VARIETY & SPECIALTY EMBROIDERY</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Explore Our Embroidered Patch Options
            </h2>
            <p className="mt-2 text-gray-600 text-base">
              Tailored embroidery techniques engineered to give your artwork the exact depth, texture, and structural presence it requires.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuC31mO4d517Njr9svO8c2CMd4VvX9jCK1gPjwLeQQQJdVRcC400sT_sQ1DRBoyT_GmNuxby0xsDDhGArp4aQmTqJ0NP0FbdFMbo5wuF-8OgkIhgOehmxdWsZ9yROB6VVKwLfrLg-LZdjwrEnF5NhzNGoyRPgQmLwlAiLuJmjOGSQz2weHwVkZDXVV3qERfjHRd_ZTEtatZQUQLaB3Fo5X-XNfsbQuET2J33daUtsdYSj2xzabuX1RyeZQ2bOfAVQxAQ8A" alt="Standard Embroidered Patches" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  <div className="absolute top-3 left-3 bg-gray-900 text-white text-[11px] font-bold px-2 py-0.5 rounded">01</div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1">Standard Embroidered Patches</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Classic embroidered patches with detailed threadwork and a traditional textured appearance. Ideal for 75% or 100% thread coverage.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-red-600">
                  <span>Standard 100% Twill & Satin</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCVGiSBWrNgcrwleIdG6l9Ro7KnBzfEw_2fl7N46ST1Cl_eXhR2pOHZ4SBkHVatE8MJiiljwHZaMqnuPGwuN_U1fopKMaU_XrqFJu2BlkCjkHAmPBaFQNFf9R8G6x207ZTqjctuCB9HAVubry7rCs2BqiaQxoRn0mjCXczeTzkXOj09srWkZsH5Rv2VPAYvgUzzFPzBu5UaeSv5-FAtHah4awjdTd4XZTenIE69Vcjz9F7i-lu96jhgChkCQiJOxQoNw" alt="3D / Puff Embroidered Patches" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  <div className="absolute top-3 left-3 bg-gray-900 text-white text-[11px] font-bold px-2 py-0.5 rounded">02</div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1">3D / Puff Embroidered Patches</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Raised embroidery that adds depth and dimension to selected elements of the design, creating an unmistakable tactile relief.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-red-600">
                  <span>Raised Foam Underlay</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1f6iNGWfw35YaooLVxr4vVDRniaVAAkK6_uGAVwKZUFEng80K9zT_SBEwpqQbnBPdhK9PAQ45MIcCFh6nGVhxeYZTxStFZxefHJ4RoFOx9pkRZzzjk6Iv5DQxrL7YDixo4kBnM_UCa4HlgJJgKxKeapdXTv-a7AL3VJlfxa9IGkr0bGzZkUzN-_871GKqDRYKVhsNS-sDT6Q1M9SlYsYmYQYUgB9xBMwHSLXb4lRxtY0qzvsawRW1wVddBy7TNNYScA" alt="Custom Name Tag Patches" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  <div className="absolute top-3 left-3 bg-gray-900 text-white text-[11px] font-bold px-2 py-0.5 rounded">03</div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1">Custom Name Tag Patches</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Personalised name, role, team or organisation patches designed for uniforms, workwear and individual staff identification.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-red-600">
                  <span>Custom Roster Matching</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuClM3Ut5ShpbjP6I7Q_ybN8gLA202eLc6jWzy3ZZe1p15iC9sn_yyp5iimS8IUqdVsFcDKvRwyKp9oqRvqyDfVgKerMgCV-2m7P4xYUDjlUVThpPg7RaypsJIVTQRK5ESVa7jdpBIvegURwNN8NMZL8eM9GOc6SenUN9oPvaVlGzk3mm9C_kaoT4UGU_EaRwcUDS-8ejySUYADjXjB2VsctyWFAuQrkG6bfnqGg76R8Wa_LPB8EJqI2YzqHb05T4mpaFg" alt="Biker and Motorcycle Patches" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  <div className="absolute top-3 left-3 bg-gray-900 text-white text-[11px] font-bold px-2 py-0.5 rounded">04</div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1">Biker & Motorcycle Patches</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Bold embroidered designs created for motorcycle clubs, jackets, vests and rider apparel. Built with heavy-duty backing and tight merrowing.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-red-600">
                  <span>Rocker & Centerpiece Ready</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7-7" /></svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-xl border border-gray-200 p-5 lg:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-gray-50">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvXvzSTM857wVEzupKa-lFEH5U91q5C02r_arsNFG1b7CYRmtw6zMilU1bGVKWQ9VIFa6hs-Rjkq4a6J5nZtGgcOZBTW_kfeLSeLvTcsSt3Obi3jDTlHPeb1ytcGBvoAi3pSUZnF--UFq-57hmjfVfyH8PcMU2FjG7dbbvTtxMyi50nHuhdkNQau8xgNBqGOHm6kiYM1ITt8WnbOqqbKtnJcSGjmv-qPUdXoHXfuTxFmWvDcZuMGM98iU3vdwl16ofMA" alt="Police & Security Badges" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div>
                <div className="inline-block bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-1">
                  Uniform Specialty
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900">Police, Tactical & Security Badges</h3>
                <p className="text-xs text-gray-600 max-w-2xl mt-0.5">
                  Professional embroidered identification and badge-style patches manufactured to rigorous department specifications with metallic gold/silver thread options and hook & loop readiness.
                </p>
              </div>
            </div>
            <a href="#quote" className="shrink-0 text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1.5 border border-red-200/20 px-4 py-2 rounded-lg bg-red-50/50 hover:bg-red-50 transition-colors">
              <span>Inquire for Department Orders</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7-7" /></svg>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-5">
              <span className="text-red-600 font-bold text-xs uppercase tracking-wider block">PRODUCT EDUCATION</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
                What Can We Embroider?
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Embroidery works particularly well when the design benefits from visible thread texture, rich luster, and a traditional stitched physical appearance.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our digitizing technicians convert your vectors and artwork into stitch paths, selecting satin, tatami fill, or running stitches to maximize stitch density and clarity.
              </p>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2">
                <span className="text-xs font-bold text-gray-900 flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  Best Suited Artwork Characteristics:
                </span>
                <ul className="text-xs text-gray-600 space-y-1.5 pl-6 list-disc">
                  <li>Defined lines and solid vector color blocks</li>
                  <li>Text at or above 0.2 inches (5mm) high for crisp needle clearance</li>
                  <li>Emblems, shields, roundels, and distinct mascot artwork</li>
                  <li>High-contrast brand marks with clear perimeter outlines</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDksXATHxs6h4DTqH3mfvf1NNhS26eBMGkD3xJ-o1iGqoNNojGrLXpQ65RUmsy7IpCDFmJPk1ZamtzXbhJBm4L8jrpns35rRe9RS1OljOuQ4uqdvvOggWN9vcsK8XUqyEPkx5cvWtnnDZNmg6HENmgqT7qSpMt0uJMTgT5-2k2CHLwLJwhgPjLCKRunIdqEfKKnGHPeWHCqTAjGYY9-glwQMn5fjG7dS77OlMRKBhRKW0K691UBTd0EyUcz8Lsn4qiPFA" alt="Logos embroidered example" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Logos</span>
                  <span className="text-[11px] text-gray-600">Solid vector marks</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuC254akxET0WyNv4sbX3VJn7KTdebWAgU92bMUTpsbGcTuKHEpkPV8l0JHIEuzKbN7aZbSd9mXPCaJ_RrMkmdyjHA02YKtvNbx06nSsVmwcp_cCNCJomgoGlBtZ2wfPqI_ncNuJPHuwA-dn1Pz9U40DMdDztqW8Ai68LvUfELa8_VAH3qgMrq9hSDc4usTazCOsldUjLF2lqI0YpK4kbR9lDQjnay7dLA-n4-Ik-AhsoD0Y6xpCJfhbRCV4zQ96W8WmaA" alt="Text and names embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Text & Names</span>
                  <span className="text-[11px] text-gray-600">Satin block fonts</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0bC2EmnkmLfTpPoF9pRHsjQCK7bp9JBVRTlBnsXx65Walmn7Z4UAlm5ZDq1pQyNFq4AB7kmX2LWLIXAg8SI8ntj3dqX7i3yRVJZVO7YUb7li1zbeONsju4Y4Bqsk7yw5lGG09TOoyl_pwOyTqtSQywpySYo4FmMTDmzD7j2dfSkDhlHmykU2tpaLuUDwVY5J41rfk7GxSgg52XOTWrhtF3Nf0NxwoUmdgwzZJOoTqifsfMkadHpWoWjt2uiBk86lm6Q" alt="Numbers embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Numbers</span>
                  <span className="text-[11px] text-gray-600">Bold athletic numerals</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdWTDuauk95lFbUxSpKFoUJNPlVOYBVBXGpOviZXePQHKIUX2oQgoYq4m2_cNeTzXO2iqM09e5Kj04pVsrNoy1xZbkj8v_2IURc2KngmzsNAfTFu5IbDGMC5A5laWRAo6SBJYh745_zKvijOHIphSQKhVtawAXKC2pTPthNA7bQ1XeE8zcxvb1poQ9gdodSGEnyCXssUa3nH19ty5t90T2x4yELj2UZ3tJWFHrE5J-9vFXhR8GsgOLcBjpvvE2eZI72w" alt="Symbols embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Symbols</span>
                  <span className="text-[11px] text-gray-600">Stars, crests, shields</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIIah4ir2qI-BebGPg4t610GSVj_sxbFmN8TZOk0PvhLUhcmKzhyDPAkJTcLa2yIzg7XnjwnWgkZsNkkwK0hTnq5RYho9nKW3vFpUFfWOZh8XozXwpYOK9lOMiQnkSdvML3TQzMPaidMnGURbh1E5VCCzxgIsNU76H-UDq1IjsyIVCqTZORPxT9jnOwABcchDHEAmawNZwb0YsDh8SVF8t5UxqrGl7u3scaFdYfPVgC14a7TmfAoFmxbg3bVy-SOIEMw" alt="Club artwork embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Club Artwork</span>
                  <span className="text-[11px] text-gray-600">Biker & car clubs</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFgs0OO2FZSUOu4BLfd1t6PD5vtvJ6woe7eBLjVd0tSo-y51jbCJZvwYg6iMKO9M7xp-_rEKOa6KkKddv3OIeCbeY6uWfg4yZ0PseTLAHU65mi70q-OO4-NS92V3bENPk19wpZzz7J9Nn-3GOiBr_5mF95fot1zgQeatl36M-RxUHpHHpZN4KO4F6uJssV2a-8aW-tjv_dRqhNn90TJKWvacHMA_5N-x-Ds0IV0b4r7au8MyOgWNGkzWEBubbk09QvlQ" alt="Uniform insignia embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Uniform Insignia</span>
                  <span className="text-[11px] text-gray-600">Rank, unit & squadron</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKsj-TWWgXJ_jS1iA9DpbcgZeY9_oH9IZNIxlV_oS0g9rlkxi2rmUY2bpAcMITy9KqKJn_KOlvoTmCnuA9GaMKkQaf7qiSwhj1aGNSsa79kjJd34x5eusjOn9d1aqyFRiwDT-P9S8ieCk_f04N8296q0mWimqx1rf-EyV6E5iswZ1U3GMFC93esp2_lPWxNvBXqFT8y5jY_nvUbHLRZFE1xR6zJMBrpHKfBYmo0fFhusozV1lmGtaN7wGS8Md2ceoC9w" alt="Detailed illustrations embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Illustrations</span>
                  <span className="text-[11px] text-gray-600">Characters & mascots</span>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-white mb-2.5 border border-gray-100">
                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCq7g9GjaA5FU10h4iuRqtTuyl7NjoAgrQWCxLvlh1Ipsu8d4QLFONxTMMxIjrcCKugWhYadcoPM2ITV_99vpCZZHQzt59-B1MFFFQ1CMf_RSTw1nEcoTFTH7sqciCmXGZqmTRtN0F1tHAXAmcmZ9J0sbIxLR17yyEmFYpbRzT2t3ZjMo2FSJnTSA_tkljZdNCg63PfIYNh4exOXJ_b3MMcKTGZ9qvJBx5ZlTe3jKFHp30NN81ZJAcOjut8sxRZBt-o4Q" alt="Commemorative patches embroidered" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
                  </div>
                  <span className="font-display font-bold text-xs text-gray-900 block">Commemorative</span>
                  <span className="text-[11px] text-gray-600">Events, trips & dates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-900 text-white border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">CRAFTSMANSHIP & TOLERANCE</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white">
              Designed Around the Details
            </h2>
            <p className="mt-2 text-gray-400 text-sm leading-relaxed">
              Embroidery is evaluated at the thread level. Here is exactly what our production masters inspect on every custom patch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-neutral-900 shadow-sm">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrk_FK9lm6H5SD6cnqzFro88l_q0wacdaTXMQMlcSb6fNdsZ2pgTu-ghgZAEV_8wpEsJoke5_bbf-PD4nE3R6MZ9S_DJr__q5pQh_QLYsnifjOijQxSNH1UVG-i_G4LK10vkv685cPSIKGaiToESJStBWaqKH8DchS5bC1nUaG-FY1pmGROn0_cJLm2s-z1DFmjTDZenFP-o2SJrrHTrLX5G_pZs-YhJtX6KCaEGNlU07SDBf8obo6MzuokUrlHe9QAQ" alt="Extreme close up macro of embroidered patch stitching" className="w-full h-[420px] object-cover object-center" width={1200} height={800} unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                    <div className="text-xs text-gray-300">
                      <span className="text-red-600 font-bold block text-sm uppercase">Micro-Stitch Precision</span>
                      High-tensile polyester threads with over 100,000+ stitch density capacity and tight edge encapsulation.
                    </div>
                  </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">1</div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Clean Stitch Direction</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Optimized stitch angles create dynamic light reflection across satin lettering and fills.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">2</div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Consistent Thread Coverage</h4>
                  <p className="text-xs text-gray-400 mt-0.5">No exposed twill gaps in 100% embroidery; smooth, uniform tatami fill density throughout.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">3</div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Sharp Borders (Merrowed vs Laser Cut)</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Heavy overlock merrowed edging for standard shapes; ultra-clean hot-knife laser edges for intricate contours.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">4</div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Defined Lettering & Micro-Typography</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Micro-needle digitizing ensures distinct letter counters, eliminating thread clumping.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 text-red-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">5</div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Layered & Raised Stitching</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Multi-layer thread stacking provides subtle dimensional elevation for focal elements.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">PRACTICAL SIZING SPECIFICATIONS</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Choose the Right Size for Your Design
            </h2>
            <p className="mt-2 text-gray-600 text-base leading-relaxed">
              Because embroidery is built with physical needles and thread, patch dimensions directly determine what details can be reproduced cleanly.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10 text-xs">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">1. Letter Readability</span>
              <span className="text-gray-600">Larger sizes allow smaller sub-text to remain legible.</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">2. Fine Details</span>
              <span className="text-gray-600">Intricate linework requires sufficient thread room.</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">3. Stitch Density</span>
              <span className="text-gray-600">Prevents puckering or fabric distortion on garments.</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">4. Overall Presence</span>
              <span className="text-gray-600">Matches visual weight with the target apparel type.</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">5. Garment Application</span>
              <span className="text-gray-600">Hat fronts require ≤ 2.5", back jackets span 10"–12".</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-full h-44 rounded-lg bg-white border border-gray-200 overflow-hidden mb-4 flex items-center justify-center p-3">
                  <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH-XET0R0rwYGiiV1yppP3eV8WWVexvr5nC2473rFpFMSw4nPFE2W5LpdUR5A7z2tdw6PVArlhUXN_yX9b4asoqiyakoISzk4lrqauzNH7iLMNdyYe-VC7F3VIDaT0RV-R8ahpwlO1B8LB6cVJz9Etnt3vxfqSEnjE5x90G4BQvD8TJTpGiAqHlmEWffPmk_QuSo0zO9Y7yBlzkLbKOl2gSqfqbR2fOEzW1z0xEbpMU_ECdfhYAtuTbJN_r-XBAltFpA" alt="Small embroidered patch 2.5 inch" className="max-h-full object-contain" width={1200} height={800} unoptimized />
                </div>
                <div className="inline-block text-[11px] font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded uppercase tracking-wider mb-2">
                  Caps, Collars & Sleeves
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900">Small (2.0" – 2.5")</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Best for simple logos, bold initials, or short nameplates. Avoid tiny paragraphs or tight micro-crests at this scale.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-xs text-gray-600 flex justify-between font-medium">
                <span>Ideal for:</span>
                <span className="text-gray-900 font-semibold">Caps, Polo chest, Sleeves</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl border-2 border-gray-900 p-6 flex flex-col justify-between shadow-sm relative">
              <div className="absolute -top-3 right-4 bg-gray-900 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <div className="w-full h-44 rounded-lg bg-white border border-gray-200 overflow-hidden mb-4 flex items-center justify-center p-3">
                  <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB4w3nOcZbr_h9m5A-1q9nbMofEehUEAFtj6hS5k9oNNsrqkNVufUdzsIcnEIFx-fvirdwZHdNwGlsrzDfb2eSlLPefMcg3kyWWNdBvgEFA5q2IWmqbrSXWpgrsYXTxMFB5Q3Z4GSRkRTxXF8iiKZo2aG_V0vjcagXsJDzdtBmZ7MSTpMETl4v3OU6CoSIZ26UfNGWAOS8CUz-lulHI5M0YLjAdrMJgGvUemZE_nD4FXRyfr13NldFHUw0eDFHQqjbEQ" alt="Medium standard embroidered patch 3.5 inch" className="max-h-full object-contain" width={1200} height={800} unoptimized />
                </div>
                <div className="inline-block text-[11px] font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded uppercase tracking-wider mb-2">
                  Chest & Shoulder Badges
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900">Standard (3.0" – 3.5")</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  The universal standard for corporate emblems, tactical morale patches, and organization crests. High detail fidelity.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-xs text-gray-600 flex justify-between font-medium">
                <span>Ideal for:</span>
                <span className="text-gray-900 font-semibold">Hoodies, Jackets, Vests</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-full h-44 rounded-lg bg-white border border-gray-200 overflow-hidden mb-4 flex items-center justify-center p-3">
                  <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqQTG6NcmEDcbCTLjU6DYAZQPIfFGmklfRwPiKjQzRjg2B6JcXJLOlnBHtfaAF5JgWpmEI3SMiCllmKE93rmWfjmsP8Adda1kXgLuh5b3lMGvWJ-XH1CoaRWQtCqDcAJZAVsCn_lOLVQ3EhfqL8_oXwMAjgJstR-T1wO-n9ysfbp-X2ggB3nvYzUo-OplGeGA6dEr6y6eS6v6EA-qCfXKnuSaphpeq35VJn4UVhB6loZEqm6Bbxizr3-ggyCkR9cS2ug" alt="Large motorcycle club back patch" className="max-h-full object-contain" width={1200} height={800} unoptimized />
                </div>
                <div className="inline-block text-[11px] font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded uppercase tracking-wider mb-2">
                  Jacket Backs & Centerpieces
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900">Large (4.0" – 12.0"+)</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Engineered for motorcycle club back-pieces, martial arts gis, and varsity jackets. Accommodates rich, multi-layered artwork.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-xs text-gray-600 flex justify-between font-medium">
                <span>Ideal for:</span>
                <span className="text-gray-900 font-semibold">Full jacket backs, Banners</span>
              </div>
            </div>
          </div>

          <div className="mt-10 bg-white border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </div>
              <div>
                <h4 className="font-display font-bold text-base text-gray-900">Have a detailed design?</h4>
                <p className="text-xs text-gray-600 mt-0.5">Send your artwork to our digitizers and we will evaluate the stitch density and recommend the exact optimal patch dimensions.</p>
              </div>
            </div>
            <a href="#quote" className="bg-gray-900 hover:bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-lg whitespace-nowrap transition-colors">
              Send Your Design →
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">ATTACHMENT SPECIFICATIONS</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
              Choose the Right Backing for Your Embroidered Patch
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              Select the backing engineered specifically for your garment type, wash frequency, and permanence requirement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-900"></span>
                <h3 className="font-display font-bold text-sm text-gray-900">Traditional Sew-On</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Lightweight twill backing with needle channel. Provides maximum permanent durability for leather, denim, and heavy-wash workwear.
              </p>
              <div className="text-[11px] font-semibold text-gray-900 bg-gray-50 px-2.5 py-1 rounded inline-block">
                Permanence: Maximum (Lifetime)
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                <h3 className="font-display font-bold text-sm text-gray-900">Iron-On / Heat Press</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                High-grade industrial thermal adhesive film applied to the back of the embroidery. Bonds firmly with cotton, polyester, and twill apparel.
              </p>
              <div className="text-[11px] font-semibold text-gray-900 bg-gray-50 px-2.5 py-1 rounded inline-block">
                Application: 320°F Heat Press
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                <h3 className="font-display font-bold text-sm text-gray-900">Hook & Loop (Velcro)</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Stitched military-spec male hook backing (with optional female loop piece). Perfect for tactical vests, uniforms, and modular gear.
              </p>
              <div className="text-[11px] font-semibold text-gray-900 bg-gray-50 px-2.5 py-1 rounded inline-block">
                Application: Instant Modular Swap
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <h3 className="font-display font-bold text-sm text-gray-900">Peel & Stick (Self-Adhesive)</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Ultra-tack 3M pressure adhesive for immediate application to bags, phones, conference badges, or temporary event clothing.
              </p>
              <div className="text-[11px] font-semibold text-gray-900 bg-gray-50 px-2.5 py-1 rounded inline-block">
                Application: Peel & Press Firmly
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">PHYSICAL APPAREL & GEAR INTEGRATION</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Made for More Than Just Jackets
            </h2>
            <p className="mt-2 text-gray-600 text-base">
              See how physical embroidered patches look across diverse fabrics, weights, and real-world apparel applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpPX_u6LpiapSdVTMsXO_O1GtM9XD_rv2sEWA4ZP6EZ6OJeICPxBhknMaO2P8n59L0fyy7hizlVcCe8G67Tl3phEkoe2QyzUAhG2gJcWouhYzuW5mGn-MQawx-KBkVuJPnIsKvHu8injifoCaT0T4XpdLn8vLm17O5Df9SE8KJWqesqJmFoRzkeQC-2aEf5tLPATkwjsgbAB0l2B-nWdwQ3Df2R-n2ugxwPd6gEKpyS1l2v83gQlOdw7rHvLMC_b-Crw" alt="Motorcycle jackets embroidered patch application" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-gray-900">Motorcycle Jackets & Leather</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Heavy twill embroidery with thick merrowed edges withstands road wind, friction, and outdoor UV exposure on full-grain leather.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDACQED3FcKsyZDheDl0sKQqeV2YG75LN9g2XqOK9PxkJnJ6TXzr1nxl_8jYOVJeGDzxcjEDIsz44jD6DoScTTLWYTmwGo2FrshA34TDa4eZccGChq6RmpX5JlqVM51pqXd5Op5r--OnYBHR_P8BR8XdVhhoM1t4YdZJWuK4_Fsujm2OQIjKZ64f8993_B7fBvUkXYqsojyfPWm6ommW6g58GaPPLx0S42JSoRGMmsMsErez8GdXAUeyaumE39V6qVByA" alt="Work uniforms embroidered patch application" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-gray-900">Work Uniforms & Coveralls</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Industrial wash-resistant polyester threads hold color vibrancy through commercial laundry cycles and daily job site wear.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj-AiIbOGMnizQfDpqMt_Vrlms0aaUEIiTSAlhcrbubs6791NHJAtmbTa3gR4hvoIe2J80Y035fmmmFbM6730g9PNtvLuLZnWkrk4Xu89j_RrJWguy-9tYWPNW0r6nGhrfMzkeYxVlMQxD_Qq9RbUF03Vmx8cS4favlS463bZO-Qioj62qyn-sXS5J3PRx2P0lLLtQYoiWlwp-0_T3tScjfs3AGUwZg9X8Rruz9ZqKVtEqyOmw8KdqwDDCVfdAnwIZqw" alt="Caps and headwear embroidered patch application" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-gray-900">Caps, Beanies & Headwear</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Contoured flexible buckram backing ensures the patch conforms cleanly to structured 6-panel caps and knit beanies.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZqV7dASq4YAqhSIGxHS_jtix-d5aNAgLZP40eFAjV0jGgwU2EShAXjE2EZlOeIehk57EdLX76rRLtNTK7BILA7Zpk8l8czb9pYXwzKWD1c1_8qf-FDEWX2EyGbaZV5V5-BJnex3X4oAx6ct0p7MYgSMuOn8Kdq6hjSq_Q8RnTzvC3DalwwtLF6b7kktrIESNpzaKBijn1QQkcTIEreaQQop8tCOi7DWSvBoH0QI_VkT7A5kDovO_C1dZuMsfkPBD_LQ" alt="Hoodies and fleece embroidered patch application" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-gray-900">Hoodies & Heavy Fleece</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Heat-press or sew-on attachment provides a premium streetwear aesthetic without stiff puckering on soft 400gsm cotton fleece.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBousnZ_7SAKy6FnOCbsE-K35WIkKINUfBdpmK6VLbJQMJqA3VFIqiaXzHAJRooNK9p8mECBSMtFSyrbqii2__7MyYFIeyYrYCRUm2V73v0i8Z5V4aF81a3VlnCIre-IVaM6HZe9agGG_A5VY6WfHUv_qOhBrwoJ1SpaQKpuJ3LVu1lYIxTJg-Gvv4aQjV_G98HV2V2dtGMoWrjSgaYDFPVg5SCH7swzN7I7pBgvlEzXUDGGQGKMYWas0zgq2JqM9hLMA" alt="Bags and backpacks embroidered patch application" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-gray-900">Bags, Backpacks & Cordura Gear</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Hook & loop morale patches or heavy stitch attachments to rugged nylon packs, range duffels, and travel luggage.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gray-900 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJzkLV0_PYn5uApjWResLx6vv0WfNddfVJGbHy55Z8SHwk7HHEtJ3bWJ_MyTFsGH2NiPBCWKQFfd1ztMIUbdyDQqAtA-7FYXnjx_ajg65hMvTamIr0OW45rM21fAYvoF2MY0wSvimuEfii-7ZZVcWy9zgYnBqgU8ce5ILPhHVUZW_nQKgNnTnPzR5M_K4tnaWfiCddVaeTIoR2lfeF3tOjSoBIzj9UgSVulaVyehjCekE5ThLxTUv8gTEcqG7Z1vuRMQ" alt="Club vests and denim embroidered patch application" className="w-full h-full object-cover" width={1200} height={800} unoptimized />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-gray-900">Club Vests & Raw Denim</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Large rocker layouts and chest emblems hand-sewn or ironed onto denim vests for motorcycle associations and organizations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">EMBROIDERY PRODUCTION PROCESS</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
              From Your Artwork to Finished Embroidery
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              Every patch passes through precise vector-to-thread digitizing and multi-head embroidery machines before finishing.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            
            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-red-600 font-bold text-xs block mb-1">01</span>
                <h4 className="font-display font-bold text-xs text-gray-900">Artwork Review</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Evaluation of line weights, lettering size, and thread color matches.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-3 font-semibold uppercase">Step 1</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-red-600 font-bold text-xs block mb-1">02</span>
                <h4 className="font-display font-bold text-xs text-gray-900">Digitizing</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Converting design into exact needle punch instructions & stitch paths.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-3 font-semibold uppercase">Step 2</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-red-600 font-bold text-xs block mb-1">03</span>
                <h4 className="font-display font-bold text-xs text-gray-900">Stitching</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Tajima embroidery multi-head machines sew high-luster polyester threads.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-3 font-semibold uppercase">Step 3</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-red-600 font-bold text-xs block mb-1">04</span>
                <h4 className="font-display font-bold text-xs text-gray-900">Edge Finishing</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Precision merrowed overlock edging or laser-cut seal to prevent fraying.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-3 font-semibold uppercase">Step 4</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-red-600 font-bold text-xs block mb-1">05</span>
                <h4 className="font-display font-bold text-xs text-gray-900">Backing Application</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Heat-sealing iron-on film, hook & loop, or self-adhesive layer.</p>
              </div>
              <span className="text-[10px] text-gray-400 mt-3 font-semibold uppercase">Step 5</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-red-600 font-bold text-xs block mb-1">06</span>
                <h4 className="font-display font-bold text-xs text-gray-900">Final Inspection</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Manual jump-thread trimming and stitch-density tension verification.</p>
              </div>
              <span className="text-[10px] text-emerald-600 mt-3 font-semibold uppercase">Quality Sign-Off</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">PRODUCTION PORTFOLIO</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
                Embroidered Work
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                A curated gallery showing exclusively real embroidered patches manufactured in our production runs.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-600">Filtered by:</span>
              <span className="text-xs font-bold text-gray-900 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
                All Embroidery Categories
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            
            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV5O48Oz-NZeufJYKnQJdyVlrawMfCXn4Xg-EL-xKNud7O7jaUot5zf4ahm3yCPvn1y0qF3zfzdzKYfMkU0aT-0GwwRpTSypKRXCqJz2QYXI3dbNiz9jTLMka83xlCr1eSDaqr7TNn7mslD0VFKGRTabM_MQeD9hTEsKTixXbQRRCwJ3tKJMnDAkBqtUe_Jn3SyQ1vhvVfeT35YbbMxn-GbQkIu1IrCVd7TPCUa5F_7GTTqjRxx1iFULTcnrEeR--aXQ" alt="Texada Harley Club Stacked Embroidered Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Biker Club</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">Texada Harley Club</h4>
                <p className="text-[11px] text-gray-600">Heavy satin lettering & double shield border</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuA26-kG-W6pSDs5O9DqhUs0vXJtM6xr0sP3n0w1INd724o6FnIJPS9ECfb2bGr4UGLnq9PVWi1Vm0eTREmGblvCXo3ymyOiqoWqRKsE-zaIZAaJb3RnIshC_rcTeabozcHk1x6bNLpvDv26htRgLXD4uqdUSJeLJJ253U0YN09lLjEV-swy8R2M8zKmK1qnpfnUmFhDgIePotJAFOWTf1ZmEMhvNiIakUIQg81Lr9eoem23HTpIWBT6aIY1XtpZO5BJ6w" alt="Grill Reaper Detailed Artwork Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Detailed Artwork</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">Grill Reaper Mascot</h4>
                <p className="text-[11px] text-gray-600">Multi-color flame fill & circular merrowed edge</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEvYwX6cteEIXV8vff7tfaNFnGkNovgeUAC1pOTcr2xmIBHmO4xJjwwbKXX2AZ4N_561IL_wTRXnBbQsuIcmp6RfYWCgoLgxPMm0dtqPv26ss_XEKy3ofSrtOwTkFLmrLPDJIccsVIeIdVAJSsqn2qjKAcrAyTepqbD-USkcKVLt1RHELFnOua5yofKyFHjsT_K2VdqWF4xaD1ldG5YSYAy2Pzzk7KYR7g23iXmHq-SzHi8HbhmJpFeYTyCvXmhDHZTA" alt="Pocklington Olde Dogs Club Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Rocker Patch</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">Pocklington Olde Dogs</h4>
                <p className="text-[11px] text-gray-600">Gothic font embroidery & layered felt center</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHxbrmqmU87rrL0TaWmSmWsRDEz5hBqN2Dh1jdvw2VHk4EWo1K28BoTB6qPn91q3HPFvaKzstYpKhP1Drhmxb34lodySURNByStf9ilvwsuAMRVWhizsU244blvQ73XRW2ISzFepjD5eOqS_7SGQSa9uD1jJynRNjp-M6JCj2vJtC06WTi_LmABk54dmxL25aBf44Dt2I0L0e9ggQQZGnyH4DmPjnzJCERsucR-EN-zHcjn7JMe0pgfKKEZ66yYDhRNw" alt="Ukraine UK Aid Roundel Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Badge Style</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">UK Aid Convoy Insignia</h4>
                <p className="text-[11px] text-gray-600">Sunburst tatami fill & micro-flag embroidery</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2fWO0kTyFfKfOQNtQbmL_CMFukM8fZxfN1bl6RY692trBreqdCrgY60UkbNiLKnY9saI2npU4WGCBNQ5Q2Rwg9yYnFjP91PyW4jgQw8UkRDCo2WAouEfxCuZxe934hf-c0Gb-Rfe6NoxTeYO4My_CMPAxty4zSgeGC15kC96I-W2uE_2DLERqDUSGiI3K-2Gk5UMQPdAXG_U0tc3rejAq37GXunxswY1a7dSwaI0DC1EXmEdtsIc2EKgbaXKCwMjwLA" alt="Snakes and Ladders 2026 Commemorative Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Raised Thread</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">Snakes & Ladders 2026</h4>
                <p className="text-[11px] text-gray-600">Raised red & yellow numerals with heavy twill</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2S4RNm-34OarRXuGfR9ReFrWs_TISwFC4TbV7O60liJAfzohpPaQfV_2SjO95FYr1wC_x07uIcy8fD-TjZ0JwuVCPRSseUbVIgWweMz58li5ZF32rNbZdhAVjyRRrdons63nI4Cae6jMfxw_fxbTGNnt0NsQOiw2GN2e8O8ShfO-FfPv4jRpqcx_Zbv8TmI3RygxTntRjXtvl_Wyjb2QBGJP-5PNe6xK19j87GYXPGIlI-06JUui9PBoL634m_EWOdA" alt="Brownies Got Talent Diamond Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Custom Shape</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">Brownies Talent Diamond</h4>
                <p className="text-[11px] text-gray-600">Diamond contour shape with sharp laser border</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMiCIpnoJ7tXwmtlDFOFkBw0lBrPtei87vJnF9bu3OjtF_ACGZh1GN7ZSA28v-7VD2dx7El6JD5-EsjM83O0EPTs4VowC0ccleF1xiARFXfirUFgq62RXipf4ltWQLSwSZBdWOvMzGG9hu8OWtxRNY-q7WAZfhHDhjceeSCxcggHNfcaVkpWufpWhi8d0g6kIAOIXIAQp20Z1mdDX554K_1V-Xs8qgBpPGUjCJN7I0C1X1L-4Vhs0JJ6m_TQvbpB13bA" alt="Willo's 50th Birthday Bash Spain Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Commemorative</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">Willo's 50th Bash</h4>
                <p className="text-[11px] text-gray-600">Gradient-inspired thread shading on satin</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md shadow-sm">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUSsVUcOZvATdhuInt3HvuKisTiFqnHQX9F2gXLw2VkirPQ26q0QoWYn22pGRvu_HD0PkhgmX7r7ehRT97gxeO2IixN479PJd0Rv6KeRsBYnbZjGsOu1xhtAww1DhKwU72QACqvhiYm1N_4guOtzAOSywt2W1xVH6_rCqE8ncyJRaP52sbCnvSaOonHu83T8YiwsDiSXm4WzHCszaAXybOFFzlJMpusulbE_fpA6F1H6Y7s1HHQtbI4Omq3sojEiVcYw" alt="AnotherLife Nameplate Patch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" width={1200} height={800} unoptimized />
                  <span className="absolute top-2 left-2 bg-gray-900/80 text-white text-[10px] px-2 py-0.5 rounded font-medium">Nameplate</span>
              </div>
              <div className="p-3">
                <h4 className="font-display font-bold text-xs text-gray-900">AnotherLife Bar Nameplate</h4>
                <p className="text-[11px] text-gray-600">Clean block lettering with uniform border</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 lg:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider block mb-1">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              Embroidered Patch FAQs
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Specific answers to common questions regarding embroidery digitizing, thread details, backings, and care.
            </p>
          </div>

          <div className="space-y-3">
            
            <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm" open>
              <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-gray-900 cursor-pointer select-none">
                <span>What artwork works best for embroidery?</span>
                <svg className="chevron w-5 h-5 text-gray-600 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                Vector files (AI, EPS, PDF, SVG) with solid colors and bold lines produce the sharpest embroidery results. Because embroidery uses physical thread rather than ink dots, fine photographic fades or micro-gradients are simplified into stepping thread tones. If you only have a PNG, JPEG, or rough sketch, our in-house digitizers will clean and optimize the artwork for free before production.
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-gray-900 cursor-pointer select-none">
                <span>Can you make small text and fine details?</span>
                <svg className="chevron w-5 h-5 text-gray-600 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                Yes, however embroidery needles require a minimum clearance to loop thread cleanly without bunching. As a general rule, text should be at least 0.20 inches (approx. 5mm) tall to remain crisp and legible. For artwork requiring microscopic detail or sub-millimeter lettering, we often recommend our <em>Woven Patches</em>, which utilize thin yarn threads without needle penetrations.
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-gray-900 cursor-pointer select-none">
                <span>What is the difference between standard and 3D embroidery?</span>
                <svg className="chevron w-5 h-5 text-gray-600 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                Standard embroidery sews threads directly onto the twill fabric foundation, producing a classic textured, flush profile. 3D (or puff) embroidery inserts an underlying EVA foam layer beneath the satin stitches, lifting the thread 2mm to 3mm above the base fabric to create dramatic relief. 3D works best on bold initials, numbers, and simple geometric shapes.
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-gray-900 cursor-pointer select-none">
                <span>Which backing should I choose?</span>
                <svg className="chevron w-5 h-5 text-gray-600 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                Choose <strong>Sew-On</strong> for leather, motorcycle cuts, or garments subjected to heavy industrial washing. Choose <strong>Iron-On / Heat Press</strong> for cotton T-shirts, fleece hoodies, and everyday apparel. Choose <strong>Hook & Loop (Velcro)</strong> for tactical uniforms, operator hats, and modular vests. Choose <strong>Peel & Stick</strong> for events, giveaways, or temporary placement.
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-gray-900 cursor-pointer select-none">
                <span>Are embroidered patches washable?</span>
                <svg className="chevron w-5 h-5 text-gray-600 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                Yes. Our patches are manufactured using 100% colorfast polyester embroidery threads that resist bleeding, shrinking, and chlorine exposure. Traditional Sew-On patches can be washed indefinitely in standard or commercial laundry. For iron-on patches, we recommend cold water washing inside out and low-heat tumble drying to maximize adhesive lifespan.
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <summary className="flex items-center justify-between p-5 text-sm sm:text-base font-bold text-gray-900 cursor-pointer select-none">
                <span>Can you make embroidered name tags and badges?</span>
                <svg className="chevron w-5 h-5 text-gray-600 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                Yes, we regularly produce custom embroidered name tags and department rocker badges for mechanical shops, emergency services, military units, and clubs. You can provide an Excel roster or text list of names, and we will produce matching patches with consistent border, font, and background colors across the entire batch.
              </div>
            </details>
          </div>
        </div>
      </section>

      <section id="quote" className="py-16 lg:py-20 bg-gray-900 text-white relative overflow-hidden border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-red-600 text-xs font-bold tracking-wider uppercase mb-4">
            START YOUR EMBROIDERED PATCH ORDER
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4">
            Ready to Turn Your Design Into an Embroidered Patch?
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Send us your artwork and specifications and we’ll help you choose the right size, embroidery style and backing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#quote-form" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold text-base px-8 py-4 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
              <span>Get a Free Quote</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
            <a id="calculator" href="#" className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white border-2 border-white/20 font-semibold text-base px-8 py-4 rounded-lg transition-all flex items-center justify-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              <span>Calculate Your Price</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 font-medium">
            <span>✓ 24-Hour Digital Proofs</span>
            <span>✓ 10-Piece Low Minimum</span>
            <span>✓ Free Digitizing Optimization</span>
          </div>
        </div>
      </section></div>
  )
}





