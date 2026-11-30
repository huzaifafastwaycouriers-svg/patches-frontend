export default function HeatPressGuidePage() {
  const steps = [
    {
      title: "1. Position Your Patch",
      description:
        "Secure your patch to the garment using heat-resistant thermal tape. This keeps it perfectly aligned while placing it on the heat press.",
    },
    {
      title: "2. Load Garment Face Down",
      description:
        "Flip the garment over so the patch faces the lower platen. This allows the adhesive backing to melt properly without damaging the front of the patch.",
    },
    {
      title: "3. Heat Press",
      description:
        "Place a protective guard sheet over the garment and press for 20 seconds at 350°F using medium-firm pressure (70–80 PSI).",
    },
    {
      title: "4. Allow to Cool",
      description:
        "Remove the garment from the press and let it cool for at least 30 seconds before removing the thermal tape. This ensures a strong bond.",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            Heat Press Instructions
          </h1>

          <p className="mt-5 text-lg text-gray-300 max-w-3xl leading-8">
            Follow these simple step-by-step instructions to securely apply your
            custom patches using a heat press for long-lasting durability.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">
          Step-By-Step Pressing Instructions
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-white rounded-xl border shadow-sm p-7 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>

              <p className="text-gray-600 leading-8">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Details */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold mb-8">Additional Details</h2>

        <div className="space-y-8">
          <div className="bg-white border rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-3">For Thick Fabrics</h3>

            <p className="text-gray-600 leading-8">
              If your patch doesn't fully adhere to hoodies, jackets, or other
              thicker garments, turn the garment inside out so the adhesive side
              faces upward. Cover it with a protective guard sheet and press
              again for <strong>20 seconds at 350°F</strong> using medium-firm
              pressure.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-3">
              Applying Patches on Beanies
            </h3>

            <p className="text-gray-600 leading-8">
              When pressing patches onto beanies, keep the same recommended
              settings of <strong>350°F for 20 seconds</strong>. Use thermal
              tape to hold the patch firmly in place before pressing.
            </p>
          </div>
        </div>
      </section>

      {/* Washing */}
      <section className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="text-3xl font-bold mb-5">Washing Instructions</h2>

          <p className="text-gray-600 leading-8 text-lg">
            Our custom patches are designed to withstand up to
            <strong> 50 home washes</strong>. For the best results and maximum
            longevity, machine wash garments using cold water and avoid
            excessive heat during drying.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-8">
          <h2 className="text-2xl font-bold mb-4 text-amber-800">Disclaimer</h2>

          <p className="text-gray-700 leading-8">
            We recommend testing the optimal heat press settings on a sample
            garment before applying your patch. Heat, pressure, and fabric types
            may vary. We are not responsible for any damage caused during the
            application process.
          </p>
        </div>
      </section>
    </main>
  );
}
