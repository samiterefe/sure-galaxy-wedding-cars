import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { T } from "@/components/T";
import { CarSilhouette } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="bg-ink text-paper">
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <CarSilhouette className="w-56 text-brass/60" />
        <p className="eyebrow mt-10 text-brass"><T k="404.eyebrow" /></p>
        <h1 className="display mt-4 text-5xl sm:text-6xl"><T k="404.title" /></h1>
        <p className="mt-4 max-w-md text-white/55"><T k="404.body" /></p>
        <Link href="/fleet/" className="btn-brass mt-10">
          <ArrowLeft className="size-4" aria-hidden="true" /> <T k="404.back" />
        </Link>
      </div>
    </section>
  );
}
