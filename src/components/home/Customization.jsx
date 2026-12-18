import parse from "html-react-parser";

export default function Customization() {
  return parse(String.raw`
<section class="py-20 bg-slate-50 border-b border-slate-200">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Design Freedom</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          Built Around Your Requirements
        </h2>
<p class="text-slate-600 text-sm">
          Complete customization parameters engineered precisely to match your brand specifications.
        </p>
</div>
<!-- 7 Customization Spec Pillars -->
<div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
<!-- 1. Size -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">01</div>
<h3 class="text-sm font-bold text-slate-900">Size</h3>
<p class="text-[11px] text-slate-500 mt-1">1.5" to 15" custom sizing</p>
</div>
<!-- 2. Shape -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">02</div>
<h3 class="text-sm font-bold text-slate-900">Shape</h3>
<p class="text-[11px] text-slate-500 mt-1">Custom die-cut contours</p>
</div>
<!-- 3. Colours -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">03</div>
<h3 class="text-sm font-bold text-slate-900">Colours</h3>
<p class="text-[11px] text-slate-500 mt-1">Pantone PMS match</p>
</div>
<!-- 4. Border -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">04</div>
<h3 class="text-sm font-bold text-slate-900">Border</h3>
<p class="text-[11px] text-slate-500 mt-1">Merrowed or laser-cut</p>
</div>
<!-- 5. Backing -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">05</div>
<h3 class="text-sm font-bold text-slate-900">Backing</h3>
<p class="text-[11px] text-slate-500 mt-1">Velcro, iron-on, sew, peel</p>
</div>
<!-- 6. Quantity -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">06</div>
<h3 class="text-sm font-bold text-slate-900">Quantity</h3>
<p class="text-[11px] text-slate-500 mt-1">From 10 to 50,000+ pcs</p>
</div>
<!-- 7. Design Details -->
<div class="bg-white p-4 rounded-xl border border-slate-200 text-center col-span-2 md:col-span-2 lg:col-span-1">
<div class="text-xs font-mono text-slate-400 font-bold mb-1">07</div>
<h3 class="text-sm font-bold text-slate-900">Design Details</h3>
<p class="text-[11px] text-slate-500 mt-1">Metallic &amp; glow threads</p>
</div>
</div>
</div>
</section>
`);
}

