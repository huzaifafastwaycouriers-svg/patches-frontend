import parse from "html-react-parser";

export default function HowItWorks() {
  return parse(String.raw`
<section class="py-20 bg-slate-50 border-b border-slate-200" id="how-it-works">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Production Process</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          From Your Idea to Finished Patches
        </h2>
<p class="text-slate-600 text-sm">
          A seamless 5-step manufacturing journey with complete quality verification.
        </p>
</div>
<!-- 5 Steps Horizontal on Desktop -->
<div class="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
<!-- Step 1 -->
<div class="bg-white p-5 rounded-xl border border-slate-200 relative group hover:border-red-300 transition shadow-sm">
<div class="text-2xl font-black text-red-600 font-display">01</div>
<h3 class="text-sm font-bold text-slate-900 mt-2">Send Your Design</h3>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">Upload your logo, artwork or rough sketch.</p>
</div>
<!-- Step 2 -->
<div class="bg-white p-5 rounded-xl border border-slate-200 relative group hover:border-red-300 transition shadow-sm">
<div class="text-2xl font-black text-red-600 font-display">02</div>
<h3 class="text-sm font-bold text-slate-900 mt-2">Review Your Digital Proof</h3>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">We prepare your artwork for approval.</p>
</div>
<!-- Step 3 -->
<div class="bg-white p-5 rounded-xl border border-slate-200 relative group hover:border-red-300 transition shadow-sm">
<div class="text-2xl font-black text-red-600 font-display">03</div>
<h3 class="text-sm font-bold text-slate-900 mt-2">Confirm Your Order</h3>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">Choose size, quantity, patch style and backing.</p>
</div>
<!-- Step 4 -->
<div class="bg-white p-5 rounded-xl border border-slate-200 relative group hover:border-red-300 transition shadow-sm">
<div class="text-2xl font-black text-red-600 font-display">04</div>
<h3 class="text-sm font-bold text-slate-900 mt-2">Production &amp; Quality Check</h3>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">Your patches are manufactured and inspected.</p>
</div>
<!-- Step 5 -->
<div class="bg-white p-5 rounded-xl border border-slate-200 relative group hover:border-red-300 transition shadow-sm">
<div class="text-2xl font-black text-red-600 font-display">05</div>
<h3 class="text-sm font-bold text-slate-900 mt-2">Delivery</h3>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">Your finished patches are packaged and shipped.</p>
</div>
</div>
<!-- Process CTA -->
<div class="mt-12 text-center">
<a class="inline-flex items-center px-7 py-3 rounded-lg text-sm font-bold text-white bg-slate-900 hover:bg-black transition shadow" href="#quote-cta">
          Start Your Custom Order →
        </a>
</div>
</div>
</section>
`);
}

