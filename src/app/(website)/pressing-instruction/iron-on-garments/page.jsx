export default function IronPressGuidePage() {
  const steps = [
    {
      title: "1. Prepare Your Garment",
      description:
        "Lay your garment flat on an ironing board and remove any wrinkles from the application area. Iron the surface first to ensure it is smooth before positioning your patch.",
    },
    {
      title: "2. Position the Patch",
      description:
        "Place your patch in the desired location and secure it with heat-resistant thermal tape. This keeps the patch firmly in place while ironing.",
    },
    {
      title: "3. Iron the Patch",
      description:
        "Flip the garment over so the patch is facing down against the ironing board. Using your iron at maximum temperature, press firmly over the back of the garment for 20–25 seconds.",
    },
    {
      title: "4. Allow It to Cool",
      description:
        "Turn the garment back over and let it cool for at least 30 seconds before removing the thermal tape. Cooling allows the adhesive to harden and securely bond the patch to the fabric.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold md:text-5xl">
            Iron-On Patch Instructions
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">
            Easily apply your custom patches at home using a standard household
            iron. Follow these simple steps for a secure, long-lasting
            application.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-3xl font-bold">
          Step-By-Step Pressing Instructions
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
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
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-8 text-3xl font-bold">Additional Details</h2>

        <div className="space-y-8">
          <div className="rounded-xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-2xl font-semibold">For Thick Fabrics</h3>

            <p className="leading-8 text-gray-600">
              If you're applying patches to hoodies, jackets, or other thick
              fabrics, turn the garment inside out after securing the patch.
              Place a protective guard sheet over the application area and iron
              for <strong>40 seconds at maximum temperature</strong> using firm
              pressure for the best adhesion.
            </p>
          </div>
        </div>
      </section>

      {/* Washing Instructions */}
      <section className="border-y bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="mb-5 text-3xl font-bold">Washing Instructions</h2>

          <p className="text-lg leading-8 text-gray-600">
            Iron-on patches are built to withstand up to
            <strong> 25 home washes</strong>. For maximum durability, machine
            wash garments in <strong>cold water</strong> and avoid excessive
            heat when drying.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-amber-800">Disclaimer</h2>

          <p className="leading-8 text-gray-700">
            We recommend testing your iron settings on a sample garment before
            applying patches to your final product. Heat levels, fabric
            materials, and pressure may vary. We are not responsible for any
            damage that may occur during the application process.
          </p>
        </div>
      </section>
    </main>
  );
}
