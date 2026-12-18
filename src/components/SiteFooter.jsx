import parse from "html-react-parser";

export default function SiteFooter() {
  return parse(String.raw`
<footer class="bg-[#0B0C0E] text-slate-400 text-xs border-t border-white/10 pt-16 pb-12">
<div class="max-w-7xl mx-auto px-4 md:px-8">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/10">
<!-- Col 1 & 2: Company Info -->
<div class="lg:col-span-2 space-y-4">
<div class="flex items-center gap-3">
<img alt="Go Custom Patches" class="h-8 w-auto brightness-0 invert" src="/images/logo.png"/>
</div>
<p class="text-slate-400 leading-relaxed pr-6">
            A professional custom patch manufacturing company offering premium embroidered, PVC, woven, leather and chenille patches for brands, teams, and organizations across the United States.
          </p>
<div class="text-slate-300 space-y-1 pt-2">
<div><strong class="text-white">US Production Support:</strong> (800) 555-7282</div>
<div><strong class="text-white">Inquiries:</strong> support@gocustompatches.com</div>
</div>
</div>
<!-- Col 3: Products -->
<div class="space-y-3">
<h4 class="text-white font-bold text-sm tracking-wide">Products</h4>
<ul class="space-y-2">
<li><a class="hover:text-white transition" href="#patch-types">Embroidered Patches</a></li>
<li><a class="hover:text-white transition" href="#patch-types">PVC Patches</a></li>
<li><a class="hover:text-white transition" href="#patch-types">Woven Patches</a></li>
<li><a class="hover:text-white transition" href="#patch-types">Leather Patches</a></li>
<li><a class="hover:text-white transition" href="#patch-types">Chenille Patches</a></li>
</ul>
</div>
<!-- Col 4: Resources -->
<div class="space-y-3">
<h4 class="text-white font-bold text-sm tracking-wide">Resources</h4>
<ul class="space-y-2">
<li><a class="hover:text-white transition" href="#how-it-works">How It Works</a></li>
<li><a class="hover:text-white transition" href="#patch-types">Patch Backings</a></li>
<li><a class="hover:text-white transition" href="#quote-cta">Patch Size Guide</a></li>
<li><a class="hover:text-white transition" href="#quote-cta">Artwork Requirements</a></li>
<li><a class="hover:text-white transition" href="#faq">FAQ</a></li>
</ul>
</div>
<!-- Col 5: Company -->
<div class="space-y-3">
<h4 class="text-white font-bold text-sm tracking-wide">Company</h4>
<ul class="space-y-2">
<li><a class="hover:text-white transition" href="#quality-showcase">About Us</a></li>
<li><a class="hover:text-white transition" href="#gallery">Gallery</a></li>
<li><a class="hover:text-white transition" href="#reviews">Reviews</a></li>
<li><a class="hover:text-white transition" href="#quote-cta">Contact</a></li>
</ul>
</div>
<!-- Col 6: Legal -->
<div class="space-y-3">
<h4 class="text-white font-bold text-sm tracking-wide">Legal</h4>
<ul class="space-y-2">
<li><a class="hover:text-white transition" href="#">Privacy Policy</a></li>
<li><a class="hover:text-white transition" href="#">Terms &amp; Conditions</a></li>
<li><a class="hover:text-white transition" href="#">Shipping Policy</a></li>
<li><a class="hover:text-white transition" href="#">Refund Policy</a></li>
</ul>
</div>
</div>
<!-- Copyright & Bottom Bar -->
<div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-4">
<div>
          © 2025 Go Custom Patches Manufacturing Co. All rights reserved.
        </div>
<div class="flex items-center gap-6">
<span>Designed for US Standards</span>
<span>OEKO-TEX® Threads</span>
<span>ISO 9001 Facility Audited</span>
</div>
</div>
</div>
</footer>
`);
}

