import parse from "html-react-parser";

export default function MainHeader() {
  return parse(String.raw`
<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
<div class="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
<!-- Logo using Image 25 SVG -->
<a class="flex items-center group focus:outline-none" href="#">
<img alt="Go Custom Patches Mfg. Logo" class="h-9 w-auto" src="/images/logo.png"/>
</a>
<!-- Desktop Nav -->
<nav class="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
<a class="hover:text-red-600 transition" href="#patch-types">Patch Types</a>
<a class="hover:text-red-600 transition" href="#how-it-works">How It Works</a>
<a class="hover:text-red-600 transition" href="#industries">Industries</a>
<a class="hover:text-red-600 transition" href="#gallery">Gallery</a>
<a class="hover:text-red-600 transition" href="#quality-showcase">About Us</a>
<a class="hover:text-red-600 transition" href="#faq">FAQ</a>
</nav>
<!-- Right Header CTA -->
<div class="flex items-center gap-4">
<div class="hidden xl:flex flex-col text-right">
<span class="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">US Spec Specialist</span>
<span class="text-xs font-bold text-slate-900">(800) 555-7282</span>
</div>
<a class="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-red-600 hover:bg-red-700 active:scale-[0.98] transition shadow-sm shadow-red-600/20" href="#quote-cta">
          Get a Free Quote
          <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24">
<path d="M14 5l7 7m0 0l-7 7m7-7H3" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</a>
<!-- Mobile Menu Toggle -->
<button aria-label="Toggle Menu" class="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition focus:outline-none" id="mobile-menu-btn">
<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24">
<path d="M4 6h16M4 12h16m-7 6h7" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</button>
</div>
</div>
<!-- Mobile Navigation Drawer -->
<div class="hidden lg:hidden border-t border-slate-200 bg-white px-6 py-6 space-y-4 shadow-lg" id="mobile-menu">
<a class="block font-semibold text-slate-800 hover:text-red-600 transition" href="#patch-types">Patch Types</a>
<a class="block font-semibold text-slate-800 hover:text-red-600 transition" href="#how-it-works">How It Works</a>
<a class="block font-semibold text-slate-800 hover:text-red-600 transition" href="#industries">Industries</a>
<a class="block font-semibold text-slate-800 hover:text-red-600 transition" href="#gallery">Gallery</a>
<a class="block font-semibold text-slate-800 hover:text-red-600 transition" href="#quality-showcase">About Us</a>
<a class="block font-semibold text-slate-800 hover:text-red-600 transition" href="#faq">FAQ</a>
<div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
<span>Speak with an Engineer:</span>
<strong class="text-slate-900 font-bold">(800) 555-7282</strong>
</div>
</div>
</header>
`);
}

