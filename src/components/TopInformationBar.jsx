import parse from "html-react-parser";

export default function TopInformationBar() {
  return parse(String.raw`
<!-- ========================================== -->
<!-- SECTION 1 — TOP INFORMATION BAR            -->
<!-- ========================================== -->
<div class="bg-[#111315] text-[#94A3B8] border-b border-white/10 text-[11px] sm:text-xs py-2 px-4 md:px-8">
<div class="max-w-7xl mx-auto flex items-center justify-between font-medium tracking-wide">
<div class="flex items-center gap-2 sm:gap-3">
<span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
<span class="text-white/90">Custom Patches • Free Digital Proofs • Low Minimums</span>
</div>
<div class="flex items-center gap-4 sm:gap-6">
<span class="hidden md:inline-flex items-center text-slate-300">
          Toll-Free USA: <strong class="text-white ml-1.5 font-bold tracking-tight">1-800-555-PATCH</strong>
</span>
<a class="text-white hover:text-red-400 font-bold transition flex items-center gap-1" href="#quote-cta">
          Get a Quote <span aria-hidden="true">→</span>
</a>
</div>
</div>
</div>
<!-- ========================================== -->
<!-- SECTION 2 — MAIN HEADER                    -->
<!-- ========================================== -->
`);
}

