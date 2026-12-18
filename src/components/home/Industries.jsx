import parse from "html-react-parser";

export default function Industries() {
  return parse(String.raw`
<section class="py-20 bg-white border-b border-slate-200" id="industries">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Client Sectors</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          Made for Brands, Teams &amp; Organizations
        </h2>
<p class="text-slate-600 text-sm">
          Tailored manufacturing specifications engineered for diverse US industries.
        </p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
<!-- 1. Clothing Brands -->
<div class="border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition bg-slate-50/50">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm mb-4">
            CB
          </div>
<h3 class="text-base font-bold text-slate-900">Clothing Brands</h3>
<p class="text-xs text-slate-600 mt-1 leading-relaxed">High-definition woven and debossed leather tags built for apparel merchandise lines.</p>
</div>
<!-- 2. Motorcycle Clubs -->
<div class="border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition bg-slate-50/50">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm mb-4">
            MC
          </div>
<h3 class="text-base font-bold text-slate-900">Motorcycle Clubs</h3>
<p class="text-xs text-slate-600 mt-1 leading-relaxed">Heavy-gauge embroidery and reinforced twill borders built for leather riding cuts.</p>
</div>
<!-- 3. Military & Tactical -->
<div class="border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition bg-slate-50/50">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm mb-4">
            MT
          </div>
<h3 class="text-base font-bold text-slate-900">Military &amp; Tactical</h3>
<p class="text-xs text-slate-600 mt-1 leading-relaxed">Mil-spec 3D PVC rubber patches with industrial Hook &amp; Loop backings for gear.</p>
</div>
<!-- 4. Sports Teams -->
<div class="border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition bg-slate-50/50">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm mb-4">
            ST
          </div>
<h3 class="text-base font-bold text-slate-900">Sports Teams</h3>
<p class="text-xs text-slate-600 mt-1 leading-relaxed">Classic varsity chenille lettering and vibrant embroidered crests for jerseys and letterman jackets.</p>
</div>
<!-- 5. Workwear -->
<div class="border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition bg-slate-50/50">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm mb-4">
            WW
          </div>
<h3 class="text-base font-bold text-slate-900">Workwear</h3>
<p class="text-xs text-slate-600 mt-1 leading-relaxed">Industrial-wash tested flame/fade resistant patches for utility uniforms and service fleets.</p>
</div>
<!-- 6. Events & Organizations -->
<div class="border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition bg-slate-50/50">
<div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm mb-4">
            EO
          </div>
<h3 class="text-base font-bold text-slate-900">Events &amp; Organizations</h3>
<p class="text-xs text-slate-600 mt-1 leading-relaxed">Cost-effective commemorative patches with Peel &amp; Stick options for conferences and rallies.</p>
</div>
</div>
</div>
</section>
`);
}

