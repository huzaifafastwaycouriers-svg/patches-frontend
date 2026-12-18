import parse from "html-react-parser";

export default function QualityPitch() {
  return parse(String.raw`
<section class="py-20 bg-white border-b border-slate-200">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<!-- Left: Real Photo Quality Craftsmanship (Image 16 Bulldog Patch) -->
<div class="lg:col-span-6">
<div class="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-950">
<img alt="Pocklington Olde Dogs bulldog heavy embroidery craftsmanship" class="w-full h-auto object-cover max-h-[500px]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg7iVPSCe1bnDKaARleW6AFWjxxelV0Xy49d9LYpIxDvl2OXBN6HzCQNdZAuyJWr3BVlHOKRKIFwBax3n9Z3z7hanpe4YXXFpuKX1wxzAaz30cYXYPMtjH7m4Yp99vSsDZ30_xmQxHGuOhAsI3ObTW3iCLGLf-5mza45xu7nxNxkptQonnjsD-4Frel_Qap7tqJylm1ZKBCDnNaqwKnHmPOg6bqMKAkhaDqULL-y5hDvSA1ujqLxlx8xZalq5yGinxfg"/>
<div class="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-900 flex items-center gap-2 shadow">
<span class="w-2 h-2 rounded-full bg-red-600"></span>
              High-Luster Satin Stitch &amp; Clean Merrowed Edge
            </div>
</div>
</div>
<!-- Right: Content & 4 Supporting Points -->
<div class="lg:col-span-6 space-y-6">
<span class="text-xs font-bold uppercase tracking-widest text-red-600">QUALITY WITHOUT COMPROMISE</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display leading-tight">
            Built Around Quality, Detail &amp; Reliability
          </h2>
<p class="text-slate-600 text-sm sm:text-base leading-relaxed">
            From logos and rough sketches to finished patches, we focus on precise artwork, durable materials, clean finishing and consistent production.
          </p>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">
<div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
<h3 class="text-sm font-bold text-slate-900 flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                Precision Detail
              </h3>
<p class="text-xs text-slate-500 mt-1">Clean stitching, sharp artwork and carefully finished edges.</p>
</div>
<div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
<h3 class="text-sm font-bold text-slate-900 flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                Durable Materials
              </h3>
<p class="text-xs text-slate-500 mt-1">Materials selected for the intended application.</p>
</div>
<div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
<h3 class="text-sm font-bold text-slate-900 flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                Custom Manufacturing
              </h3>
<p class="text-xs text-slate-500 mt-1">Sizes, shapes, colours, borders and backings tailored to your requirements.</p>
</div>
<div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
<h3 class="text-sm font-bold text-slate-900 flex items-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                Professional Support
              </h3>
<p class="text-xs text-slate-500 mt-1">Clear communication and guidance throughout the ordering process.</p>
</div>
</div>
</div>
</div>
</div>
</section>
`);
}

