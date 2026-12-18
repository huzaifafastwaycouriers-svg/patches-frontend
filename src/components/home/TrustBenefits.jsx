import parse from "html-react-parser";

export default function TrustBenefits() {
  return parse(String.raw`
<section class="bg-white border-b border-slate-200 py-8">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
<!-- Benefit 1 -->
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24">
<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div>
<div>
<h2 class="text-sm font-bold text-slate-900">Free Digital Proofs</h2>
<p class="text-xs text-slate-500 mt-0.5 leading-relaxed">Review your artwork before production.</p>
</div>
</div>
<!-- Benefit 2 -->
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24">
<path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div>
<div>
<h2 class="text-sm font-bold text-slate-900">Low Minimums</h2>
<p class="text-xs text-slate-500 mt-0.5 leading-relaxed">Order quantities suitable for growing brands and organizations.</p>
</div>
</div>
<!-- Benefit 3 -->
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24">
<path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div>
<div>
<h2 class="text-sm font-bold text-slate-900">Premium Materials</h2>
<p class="text-xs text-slate-500 mt-0.5 leading-relaxed">Built with quality materials and professional finishing.</p>
</div>
</div>
<!-- Benefit 4 -->
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24">
<path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div>
<div>
<h2 class="text-sm font-bold text-slate-900">Reliable Turnaround</h2>
<p class="text-xs text-slate-500 mt-0.5 leading-relaxed">Clear production timelines and dependable service.</p>
</div>
</div>
</div>
</div>
</section>
`);
}

