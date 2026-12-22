import { Wrench } from "lucide-react";

export default function Maintainace() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#fbf8f1] px-4 py-8 text-shop_dark_green sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-shop_light_green/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-shop_orange/10 blur-3xl" />
      </div>

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-shop_dark_green/10 bg-white shadow-[0_30px_100px_-40px_rgba(6,60,40,0.35)] md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-shop_dark_green via-[#0a5034] to-shop_light_green p-10 sm:min-h-96">
          <div
            aria-hidden="true"
            className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/10"
          />

          <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-64 sm:w-64">
            <div className="absolute inset-5 rounded-full border border-white/20" />
            <div className="flex h-32 w-32 items-center justify-center rounded-[2rem] bg-shop_orange shadow-lg shadow-black/15 sm:h-36 sm:w-36">
              <Wrench
                aria-hidden="true"
                className="h-16 w-16 rotate-[-18deg] text-white sm:h-[4.5rem] sm:w-[4.5rem]"
                strokeWidth={1.7}
              />
            </div>
          </div>

          <p className="absolute bottom-7 text-sm font-medium tracking-wide text-white/80">
            A little care behind the scenes
          </p>
        </div>

        <div className="flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-14">
          <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-shop_orange/20 bg-shop_orange/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-shop_dark_green">
            <span className="h-2.5 w-2.5 rounded-full bg-shop_orange" />
            Sweet shop refresh
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-shop_light_green">
            Sweet Gourmet
          </p>
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-shop_dark_green sm:text-5xl">
            We&apos;ll be back
            <span className="mt-1 block bg-gradient-to-r from-shop_light_green to-shop_orange bg-clip-text text-transparent">
              with something sweet.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Our website is currently under maintenance while we make a few
            improvements behind the scenes. We&apos;ll be ready to welcome you
            back soon.
          </p>

          <div className="mt-9 border-t border-shop_dark_green/10 pt-6 text-sm leading-6 text-gray-500">
            <p>Thank you for your patience and for supporting our little shop.</p>
          </div>
        </div>
      </section>
    </main>
  );
}