import parse from "html-react-parser";

export default function FrequentlyAskedQuestions() {
  return parse(String.raw`
<section class="py-20 bg-slate-50 border-b border-slate-200" id="faq">
<div class="max-w-4xl mx-auto px-4 md:px-8">
<div class="text-center mb-14 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Buyer Inquiries</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          Quick Answers for US Buyers
        </h2>
<p class="text-slate-600 text-sm">
          Everything you need to know before ordering your custom patches.
        </p>
</div>
<!-- Accordion Container -->
<div class="space-y-4">
<!-- FAQ 1 (Expanded by Default) -->
<div class="border border-red-300 rounded-xl bg-white shadow-sm overflow-hidden faq-item">
<button class="w-full px-6 py-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 text-sm sm:text-base faq-trigger focus:outline-none">
<span>What is the lowest amount I can order?</span>
<span class="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-lg leading-none shrink-0 font-normal icon">−</span>
</button>
<div class="px-6 pb-5 text-xs sm:text-sm text-slate-600 border-t border-red-100 pt-3 accordion-content leading-relaxed">
            Our minimum starts at just 10 pieces per design, so you don't have to order large quantities to get custom gear.
          </div>
</div>
<!-- FAQ 2 -->
<div class="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden faq-item">
<button class="w-full px-6 py-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 text-sm sm:text-base faq-trigger focus:outline-none">
<span>Are there any setup or digitizing costs?</span>
<span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon">+</span>
</button>
<div class="px-6 pb-5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3 hidden accordion-content leading-relaxed">
            Absolutely not. We offer free digital artwork setup and proofs before you pay for production.
          </div>
</div>
<!-- FAQ 3 -->
<div class="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden faq-item">
<button class="w-full px-6 py-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 text-sm sm:text-base faq-trigger focus:outline-none">
<span>What backing options are available?</span>
<span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon">+</span>
</button>
<div class="px-6 pb-5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3 hidden accordion-content leading-relaxed">
            We provide four standard attachment styles: Hook &amp; Loop (Velcro), Iron-On (Heat-activated thermal film), Traditional Sew-On twill backing, and Peel &amp; Stick pressure-sensitive adhesive.
          </div>
</div>
<!-- FAQ 4 -->
<div class="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden faq-item">
<button class="w-full px-6 py-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 text-sm sm:text-base faq-trigger focus:outline-none">
<span>How long does production take?</span>
<span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon">+</span>
</button>
<div class="px-6 pb-5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3 hidden accordion-content leading-relaxed">
            Standard turnaround is 10 to 14 business days from final proof approval. Rush production options are available for urgent time-sensitive events.
          </div>
</div>
<!-- FAQ 5 -->
<div class="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden faq-item">
<button class="w-full px-6 py-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 text-sm sm:text-base faq-trigger focus:outline-none">
<span>Will these patches hold up in the laundry?</span>
<span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon">+</span>
</button>
<div class="px-6 pb-5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3 hidden accordion-content leading-relaxed">
            Yes. Our patches are fully washable and built with fade-resistant threads and premium backings lab-tested to 50+ wash cycles.
          </div>
</div>
<!-- FAQ 6 -->
<div class="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden faq-item">
<button class="w-full px-6 py-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 text-sm sm:text-base faq-trigger focus:outline-none">
<span>Can you make patches from a rough sketch?</span>
<span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon">+</span>
</button>
<div class="px-6 pb-5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3 hidden accordion-content leading-relaxed">
            Yes. You can upload a rough hand sketch, photo, or low-resolution logo. Our in-house digitizing team creates production-ready vector proofs at no extra charge.
          </div>
</div>
</div>
</div>
</section>
`);
}

