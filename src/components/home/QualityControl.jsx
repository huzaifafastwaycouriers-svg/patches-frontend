import parse from "html-react-parser";

export default function QualityControl() {
  return parse(String.raw`
<section class="py-20 bg-white border-b border-slate-200">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Inspection Protocol</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          Quality Checked Before It Leaves Our Facility
        </h2>
<p class="text-slate-600 text-sm">
          Every patch passes through a 6-tier production checkpoint before dispatch.
        </p>
</div>
<!-- Flow line with 6 stages -->
<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
<div class="border border-slate-200 rounded-xl p-4 text-center bg-slate-50/50">
<div class="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">1</div>
<h3 class="text-xs font-bold text-slate-900">Artwork Review</h3>
<p class="text-[10px] text-slate-500 mt-0.5">Digitizing &amp; vector prep</p>
</div>
<div class="border border-slate-200 rounded-xl p-4 text-center bg-slate-50/50">
<div class="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">2</div>
<h3 class="text-xs font-bold text-slate-900">Production</h3>
<p class="text-[10px] text-slate-500 mt-0.5">Precision looms &amp; molds</p>
</div>
<div class="border border-slate-200 rounded-xl p-4 text-center bg-slate-50/50">
<div class="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">3</div>
<h3 class="text-xs font-bold text-slate-900">Edge Finishing</h3>
<p class="text-[10px] text-slate-500 mt-0.5">Laser seal &amp; merrow</p>
</div>
<div class="border border-slate-200 rounded-xl p-4 text-center bg-slate-50/50">
<div class="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">4</div>
<h3 class="text-xs font-bold text-slate-900">Backing</h3>
<p class="text-[10px] text-slate-500 mt-0.5">Thermal bonding or velcro</p>
</div>
<div class="border border-slate-200 rounded-xl p-4 text-center bg-slate-50/50">
<div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">5</div>
<h3 class="text-xs font-bold text-slate-900">Final Inspection</h3>
<p class="text-[10px] text-slate-500 mt-0.5">Stitch &amp; color check</p>
</div>
<div class="border border-slate-200 rounded-xl p-4 text-center bg-slate-50/50">
<div class="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">6</div>
<h3 class="text-xs font-bold text-slate-900">Packaging</h3>
<p class="text-[10px] text-slate-500 mt-0.5">Sealed bulk packing</p>
</div>
</div>
</div>
</section>
`);
}

