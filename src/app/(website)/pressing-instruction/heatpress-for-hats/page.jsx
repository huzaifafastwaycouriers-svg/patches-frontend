export default function HatPressGuidePage() {
  const steps = [
    {
      title: "1. Position Your Patch",
      description:
        "Place your patch in the desired position on your hat and secure it using heat-resistant thermal tape. This ensures the patch stays perfectly aligned during the pressing process.",
    },
    {
      title: "2. Load the Hat onto the Press",
      description:
        "With the brim pointing upward, fit the hat around the lower platen of your hat press. Cover the patch with a protective guard sheet and tape it in place to prevent heat damage during pressing.",
    },
    {
      title: "3. Heat Press",
      description:
        "Set the top platen temperature to 280°F and the bottom platen to 320°F. Use medium pressure (4–6) and press for 45 seconds. Once finished, allow the hat to cool for at least 30 seconds before removing the thermal tape.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            Hat Heat Press Instructions
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">
            Follow these instructions to securely apply custom patches to hats
            using a heat press for a clean, durable, and professional finish.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">
          Step-By-Step Pressing Instructions
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <h3 className="mb-4 text-xl font-semibold">{step.title}</h3>

              <p className="leading-8 text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Details */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="mb-8 text-3xl font-bold">Additional Details</h2>

        <div className="space-y-8">
          {/* Top Heat Only */}
          <div className="rounded-xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-2xl font-semibold">
              Hat Presses with Top Heat Only
            </h3>

            <p className="leading-8 text-gray-600">
              If your hat press only provides heat from the top platen, set the
              temperature to <strong>340°F</strong> and press for
              <strong> 45 seconds</strong> using firm pressure. The additional
              heat ensures the adhesive backing melts properly for a secure
              bond.
            </p>
          </div>

          {/* Beanies */}
          <div className="rounded-xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-2xl font-semibold">
              Applying Patches on Beanies
            </h3>

            <p className="leading-8 text-gray-600">
              For beanies, use the recommended settings of
              <strong> 350°F for 20 seconds</strong>. Secure the patch with
              thermal heat tape before pressing to prevent movement.
            </p>
          </div>

          {/* Note */}
          <div className="rounded-xl border-l-4 border-blue-500 bg-blue-50 p-8">
            <h3 className="mb-3 text-2xl font-semibold text-blue-700">
              Important Note
            </h3>

            <p className="leading-8 text-gray-700">
              PVC Rubber Patches and Metallic Flex Patches require both
              <strong> top and bottom platen heat</strong> for proper adhesion.
              Using only top heat may damage the patch material and prevent it
              from bonding correctly.
            </p>
          </div>
        </div>
      </section>

      {/* Washing Instructions */}
      <section className="border-y bg-white">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="mb-5 text-3xl font-bold">Washing Instructions</h2>

          <p className="text-lg leading-8 text-gray-600">
            Our custom patches are designed to withstand up to
            <strong> 50 home washes</strong>. For the best results, machine wash
            hats and garments in <strong>cold water</strong> and avoid excessive
            heat during drying.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-amber-800">Disclaimer</h2>

          <p className="leading-8 text-gray-700">
            We recommend testing your heat press settings on a sample material
            before applying patches to your final product. Heat, pressure, and
            fabric types may vary. We are not responsible for any damage caused
            during the heat application process.
          </p>
        </div>
      </section>
    </main>
  );
}
