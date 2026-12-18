"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../../lib/api";

function getItems(response) {
  const result = response?.data ?? response;
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  if (Array.isArray(result?.patchTypes)) return result.patchTypes;
  return [];
}

function getImageUrl(image) {
  if (typeof image === "string") return image;
  return image?.url || image?.secure_url || "";
}

export default function PatchTypes() {
  const [patchTypes, setPatchTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function getPatchTypes() {
      try {
        const response = await api.get("/api/v1/patch-types");
        if (mounted) setPatchTypes(getItems(response));
      } catch (error) {
        console.error("Error fetching patch types:", error);
        if (mounted) {
          setPatchTypes([]);
          setHasError(true);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    getPatchTypes();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" id="patch-types">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">Product Catalog</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display">Choose Your Custom Patch Style</h2>
          <p className="text-slate-600 text-sm sm:text-base">Select the patch construction that best fits your design, application and brand.</p>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-slate-500">Loading patch styles…</p>
        ) : hasError ? (
          <p className="py-8 text-center text-sm text-slate-500">Patch styles are temporarily unavailable.</p>
        ) : patchTypes.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No patch styles are available right now.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patchTypes.map((patch, index) => {
              const image = getImageUrl(patch.coverImage || patch.image);
              const href = patch.url || patch.slug || patch._id
                ? `/patch-type/${patch.url || patch.slug || patch._id}`
                : "#quote-cta";

              return (
                <article key={patch._id || patch.id || patch.slug || index} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:shadow-xl hover:border-slate-300 transition duration-300 group">
                  <div>
                    <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 mb-4 border border-slate-100 flex items-center justify-center">
                      {image ? (
                        <img src={image} alt={patch.title || "Custom patch style"} className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500" loading="lazy" />
                      ) : (
                        <span className="text-xs text-slate-400">Image unavailable</span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold">Style {String(index + 1).padStart(2, "0")}</span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">{patch.title}</h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">{patch.description}</p>
                  </div>
                  <div className="pt-5 border-t border-slate-100 mt-5">
                    <a className="inline-flex items-center text-xs font-bold text-red-600 hover:text-red-700 transition" href={href}>
                      Learn More <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
