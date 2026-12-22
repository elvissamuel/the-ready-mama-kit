import { Reveal } from "@/components/landing/Reveal";

export function StorySection() {
  return (
    <section id="story" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-coral">
            Cut through the noise
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold leading-tight text-plum md:text-5xl">
            Clear answers when everyone’s advice contradicts itself
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-plum/75 md:text-lg">
              <p>
                Being pregnant or caring for a newborn comes with endless advice
                from family, friends, and social media—and half of it contradicts
                itself. What should you actually eat to prevent low blood
                levels? What belongs in your hospital bag? When is a symptom
                normal, and when do you need to rush to the clinic?
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15} direction="left">
            <div className="relative overflow-hidden rounded-3xl border border-plum/10 bg-gradient-to-br from-white via-cream to-sage/10 p-8 shadow-lg shadow-plum/5 md:p-10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-coral/15 blur-2xl" />
              <p className="relative text-base leading-relaxed text-plum/80 md:text-lg">
                <strong className="font-semibold text-plum">
                  The African Mother&apos;s Pregnancy &amp; Postpartum Survival
                  Kit
                </strong>{" "}
                gives you clear, trustworthy answers in one simple digital
                bundle. Built using{" "}
                <strong className="font-semibold text-plum">
                  World Health Organization (WHO)
                </strong>{" "}
                maternal health standards and tailored to African kitchens and
                clinics, this kit removes the overwhelm so you can focus on
                staying healthy and caring for your baby.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}