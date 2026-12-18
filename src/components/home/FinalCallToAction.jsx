import parse from "html-react-parser";

export default function FinalCallToAction() {
  return parse(String.raw`
<section class="py-20 bg-[#111315] text-white relative overflow-hidden" id="quote-cta">
<div class="max-w-4xl mx-auto px-4 md:px-8 text-center relative z-10 space-y-6">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold tracking-widest text-slate-300 uppercase">
<span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
        START YOUR PROJECT TODAY
      </div>
<h2 class="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
        Ready to Turn Your Design Into Custom Patches?
      </h2>
<p class="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
        Send us your artwork and specifications and we'll help you choose the right patch style, backing and production options.
      </p>
<div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
<a class="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-lg text-base font-bold text-white bg-red-600 hover:bg-red-700 transition shadow-lg shadow-red-600/30" href="mailto:quotes@gocustompatches.com">
          Get a Free Quote
          <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" stroke-width="2.5" viewbox="0 0 24 24">
<path d="M14 5l7 7m0 0l-7 7m7-7H3" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</a>
<a class="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-lg text-base font-bold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/15 transition" href="#faq">
          Contact Us
        </a>
</div>
<div class="pt-6 text-xs text-slate-400 flex items-center justify-center gap-6">
<span>✓ 24-Hour Digital Proofs</span>
<span>✓ 10-Piece Minimums</span>
<span>✓ 100% US Quality Guarantee</span>
</div>
</div>
</section>
`);
}

