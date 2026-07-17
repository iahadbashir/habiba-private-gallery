export default function Home() {
  return (
    <div className="flex min-h-dvh items-center bg-neutral-50 px-6 py-16 text-neutral-950">
      <main className="mx-auto w-full max-w-3xl">
        <section
          aria-labelledby="project-title"
          className="border border-neutral-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-12"
        >
          <p className="mb-8 inline-flex border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700">
            Foundation ready
          </p>
          <div className="space-y-4">
            <h1
              id="project-title"
              className="text-4xl font-semibold tracking-normal text-neutral-950 sm:text-5xl"
            >
              Habiba Private Gallery
            </h1>
            <p className="text-lg font-medium text-neutral-700">
              Private client gallery system
            </p>
            <p className="max-w-2xl text-base leading-7 text-neutral-600">
              Authentication foundation connected. Gallery records, uploads,
              and private-link access remain staged for later sprints.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
