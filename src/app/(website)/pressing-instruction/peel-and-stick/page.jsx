export default function PeelStickGuidePage() {
  const steps = [
    {
      title: "1. Prepare the Surface",
      description:
        "Choose where you'd like to place your patch and thoroughly clean the surface beforehand. Removing dust, dirt, and oils helps create a stronger bond between the adhesive backing and the surface for longer-lasting results.",
    },
    {
      title: "2. Apply the Patch",
      description:
        "Remove the backing from the patch and place it in the desired position. Firmly press with the palm of your hand for 10–15 seconds, then use your fingertips to press around the edges to ensure the patch is fully secured.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold md:text-5xl">
            Peel & Stick Patch Instructions
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">
            Apply your peel-and-stick patches in seconds without heat or sewing.
            Follow these simple instructions for the best temporary adhesion.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-3xl font-bold">
          Step-By-Step Application Instructions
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
          {/* Recommended Use */}
          <div className="rounded-xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-2xl font-semibold">Recommended Use</h3>

            <p className="leading-8 text-gray-600">
              Peel & Stick patches work best on smooth, hard surfaces such as
              toolboxes, hardback notebooks, laptops, water bottles, lunch
              boxes, storage cases, and other similar items. They can also be
              applied to clothing for short-term use, but should be removed
              before washing.
            </p>
          </div>

          {/* Temporary Use */}
          <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-8">
            <h3 className="mb-3 text-2xl font-semibold text-amber-700">
              Temporary Use
            </h3>

            <p className="leading-8 text-gray-700">
              Peel & Stick patches are designed for temporary applications. If
              applied to garments, remove the patch before washing to prevent
              damage to the adhesive backing and maintain its reusability.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
