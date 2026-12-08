import { GiantTitle } from "@/components/ui/GiantTitle";
import { ArrowLeft } from "@/components/ui/Icons";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="bg-poster">
      <div className="mx-auto flex min-h-[75vh] max-w-[1600px] flex-col justify-center gap-8 px-4 py-24 sm:px-8">
        <p className="label">Error 404 — page not found</p>
        <GiantTitle as="h1" trigger="load" size="hero" text="Not found" className="text-white" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <MagneticButton href="/">
            <ArrowLeft size={16} />
            Back home
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
