import parse from "html-react-parser";

export default function CustomerReviews() {
  return parse(String.raw`
<section class="py-20 bg-white border-b border-slate-200" id="reviews">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Client Feedback</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          Trusted by Customers Across the US
        </h2>
<p class="text-slate-600 text-sm">
          Verified testimonials from organizers, apparel owners, and production managers.
        </p>
</div>
<!-- 3 Testimonial Cards -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Review 1 -->
<div class="p-6 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
<div>
<div class="flex text-amber-500 text-sm mb-3">
              ★★★★★
            </div>
<p class="text-xs text-slate-700 leading-relaxed italic">
              "The digital proofing process was exceptionally fast. Our motorcycle club patches turned out even sharper than our vector files, and the sew-on borders held up flawlessly."
            </p>
</div>
<div class="pt-4 border-t border-slate-200/80 mt-4 flex items-center justify-between text-xs">
<div>
<span class="font-bold text-slate-900 block">Marcus Vance</span>
<span class="text-[11px] text-slate-500">Austin, Texas</span>
</div>
<span class="text-[10px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded">Embroidered Patches</span>
</div>
</div>
<!-- Review 2 -->
<div class="p-6 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
<div>
<div class="flex text-amber-500 text-sm mb-3">
              ★★★★★
            </div>
<p class="text-xs text-slate-700 leading-relaxed italic">
              "Ordered 250 molded PVC patches with velcro backing for our tactical fleet. Crisp dimensional ridges, heavy-duty velcro, and arrived three days before our deadline."
            </p>
</div>
<div class="pt-4 border-t border-slate-200/80 mt-4 flex items-center justify-between text-xs">
<div>
<span class="font-bold text-slate-900 block">David Reynolds</span>
<span class="text-[11px] text-slate-500">Phoenix, Arizona</span>
</div>
<span class="text-[10px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded">PVC Tactical Patches</span>
</div>
</div>
<!-- Review 3 -->
<div class="p-6 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
<div>
<div class="flex text-amber-500 text-sm mb-3">
              ★★★★★
            </div>
<p class="text-xs text-slate-700 leading-relaxed italic">
              "We run an independent streetwear brand. Go Custom Patches handled our woven damask tags and leather patch run with zero defect rate. Reordering our winter batch now."
            </p>
</div>
<div class="pt-4 border-t border-slate-200/80 mt-4 flex items-center justify-between text-xs">
<div>
<span class="font-bold text-slate-900 block">Elena Brooks</span>
<span class="text-[11px] text-slate-500">Denver, Colorado</span>
</div>
<span class="text-[10px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded">Woven &amp; Leather</span>
</div>
</div>
</div>
</div>
</section>
`);
}

