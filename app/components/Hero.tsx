// components/Hero.tsx
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-20 text-neutral-200">
      {/* subtle gradient blob */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_400px_at_70%_10%,rgba(168,85,247,.25),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-fuchsia-400">Frontend Developer</p>
          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-6xl">
            Hello, I&apos;m <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">Gavin</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-neutral-400">
            I build fast, accessible web apps with Next.js, TypeScript, and Tailwind.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a className="rounded-full bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white hover:bg-fuchsia-600" href="/contact">Hire Me</a>
            <a className="rounded-full border border-fuchsia-500/60 px-5 py-3 text-sm font-semibold hover:bg-white/5" href="/resume.pdf">Download CV</a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-500/20 to-purple-300/20 blur-2xl" />
            <Image
              src="/avatar.png"       // put an image in /public/avatar.png
              alt="Avatar"
              width={360}
              height={360}
              className="relative rounded-full border border-white/10 bg-neutral-900 p-2"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
