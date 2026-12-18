import parse from "html-react-parser";

export default function AttachmentStyles() {
  return parse(String.raw`
<section class="py-20 bg-white border-b border-slate-200">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
<span class="text-xs font-bold uppercase tracking-wider text-red-600">Attachment Systems</span>
<h2 class="text-3xl sm:text-4xl font-black text-slate-950 font-display">
          Choose Your Patch Backing
        </h2>
<p class="text-slate-600 text-sm sm:text-base">
          Select the attachment style that best suits your garment, gear or application.
        </p>
</div>
<!-- 4 Backing Cards with Real Patch Photographs -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
<!-- 1. Hook & Loop (Velcro) - PVC Patch (Image 8) -->
<div class="bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-lg transition">
<div>
<div class="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-900 mb-4 border border-slate-200">
<img alt="Hook &amp; Loop Velcro tactical PVC patch sample" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqju9tnentUIeRCOO3kNIQFEL6DZka-rSc_ILWywB_-OLxI8gJlnwpzn2zBPiIM2eQLQY6cvam1cgqo_7j5VObIlKgTClxba4J0AC-ntUZq3twEYZeF8U-Z5d6ZlYtrrg1wYQDVAaThOg3sF8deB8_NzyAk_v_F0lbV9ZehTKLDRrrRvD-IEGVIgE4pTsbj3boL1INVApSKdOpi7FOOUugaVUxK63J6fFDHJnrhNEkJb-e-btA8B8MWCv2aUK0WJ4D-Q"/>
</div>
<span class="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold">Modular</span>
<h3 class="text-base font-bold text-slate-900 mt-1">Hook &amp; Loop (Velcro)</h3>
<p class="text-xs text-slate-600 mt-2 leading-relaxed">
              Ideal for tactical vests, uniforms, jackets and removable combat gear.
            </p>
</div>
<div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
<span>Attachment:</span>
<span class="text-slate-900 font-semibold">Instant Swap</span>
</div>
</div>
<!-- 2. Iron-On / Heat Press - Printed Scout Patch (Image 11) -->
<div class="bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-lg transition">
<div>
<div class="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-900 mb-4 border border-slate-200">
<img alt="Iron-On Heat Press Backing applied to event patches" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuq68iTRoP17LW3N4Tmu0Jtpi04SKaQJWFWzqotgjBudrBl7O_1fu7QHPQwIS_GjiN7-WhTo8jScXL_HJY4ik_LmaWIauMw--3-rY2ZiyA8Bdbrbset8uYet6kND5itF1laNOqmWCvNMo_Qz8nnYp7sBNH74BOPn3-pdzkviiregMdv12BT4sd7uiFaOOUKqs6co718F-wxZ5bmK-4XneBA8ZSl2XNm7KHhW3H7_beSHZsUrC5wl3fW3xspvQdii3_Xw"/>
</div>
<span class="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold">Thermal</span>
<h3 class="text-base font-bold text-slate-900 mt-1">Iron-On / Heat Press</h3>
<p class="text-xs text-slate-600 mt-2 leading-relaxed">
              Great for hoodies, T-shirts, caps, vests and casual merchandise.
            </p>
</div>
<div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
<span>Application:</span>
<span class="text-slate-900 font-semibold">Heat Press 320°F</span>
</div>
</div>
<!-- 3. Traditional Sew-On - Harley Club Stitched Stack (Image 4) -->
<div class="bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-lg transition">
<div>
<div class="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-900 mb-4 border border-slate-200">
<img alt="Traditional Sew-On heavy embroidered backing for motorcycle cuts" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFmFWGpnRogi0J3zuLkrPPbi-6w5DZc134h4rD5B8uEFt759mlIRnbQ-XiiBPt_ndKtX-nYh2A0nq58jWP8ceqXhoaX4O6OkvoTHh19DKhF5AgZShU7aPg6yn_ws-qDd2WitHDQB10SZMG1hk4SNzG3FhhYhBw10GUjLsG-1PspY6LK2pvO5mFUB2CtUVDMBcDw4EmIkzCUAQo4yo9E5F8Mzzr3yryVgt5OZ-Jrdxrnsc4AzJlbDVT0aJDzdaJuMwb4Q"/>
</div>
<span class="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold">Permanent</span>
<h3 class="text-base font-bold text-slate-900 mt-1">Traditional Sew-On</h3>
<p class="text-xs text-slate-600 mt-2 leading-relaxed">
              Maximum durability for leather cuts, denim vests and heavy outerwear.
            </p>
</div>
<div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
<span>Method:</span>
<span class="text-slate-900 font-semibold">Heavy Needle / Thread</span>
</div>
</div>
<!-- 4. Peel & Stick - Willo's 50th Event Patches (Image 10) -->
<div class="bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-lg transition">
<div>
<div class="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-900 mb-4 border border-slate-200">
<img alt="Peel &amp; Stick pressure-sensitive adhesive backing on event patches" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTRzMGucY9dHjrUiI5vZFt2BOXVBMxnQVzsp5e_NVgSX_v9rDcroMsNkeCjpain9NvkOSj8f2w-_9BXcqutxwTL5jcZSyyAV90JGvwL2-1l14oOW6yMlAG3ARFHJYJ3DKNTMk1p-n-2k3f1wmAiAGw2pueYjCpxE0-ghlkXraUG3ldhskMeEUaNOqJKISLD2yHsT1IQEOakKHWpdYz5zl7WBhvKUKmXAAsmrQC6shSc4Az3dBeVqzaR8mlI7GqpiDIxA"/>
</div>
<span class="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold">Self-Adhesive</span>
<h3 class="text-base font-bold text-slate-900 mt-1">Peel &amp; Stick</h3>
<p class="text-xs text-slate-600 mt-2 leading-relaxed">
              Perfect for temporary branding, conventions, festivals, and giveaways.
            </p>
</div>
<div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
<span>Surface:</span>
<span class="text-slate-900 font-semibold">Peel-Off Liner</span>
</div>
</div>
</div>
</div>
</section>
`);
}

