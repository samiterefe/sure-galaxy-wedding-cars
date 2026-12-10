import type { Metadata } from "next";
import { photoCredits } from "@/data/photoCredits";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Attribution for vehicle photography used in this demo.",
};

export default function CreditsPage() {
  return (
    <section className="container-x py-16 sm:py-24">
      <p className="eyebrow flex items-center gap-3 text-brass-dark">
        <span className="h-px w-8 bg-current" /> Credits
      </p>
      <h1 className="display mt-4 text-5xl sm:text-6xl">Photo credits</h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-graphite">
        Vehicle photos in this demo are representative images of each model from Wikimedia Commons, used under the licences
        below. They are not photos of the rental company&rsquo;s own vehicles.
      </p>

      <div className="mt-12 overflow-x-auto rounded-2xl border border-bone-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-bone-line bg-paper text-xs text-stone">
            <tr>
              <th className="px-5 py-3 font-semibold">Used as</th>
              <th className="px-5 py-3 font-semibold">Original</th>
              <th className="px-5 py-3 font-semibold">Author</th>
              <th className="px-5 py-3 font-semibold">Licence</th>
              <th className="px-5 py-3 font-semibold">Changes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-bone">
            {photoCredits.map((c) => (
              <tr key={c.file}>
                <td className="px-5 py-3 font-mono text-xs text-graphite">{c.file.replace("/images/", "")}</td>
                <td className="px-5 py-3">
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {c.title}
                  </a>
                </td>
                <td className="px-5 py-3 text-graphite">{c.author}</td>
                <td className="px-5 py-3 whitespace-nowrap text-graphite">{c.license}</td>
                <td className="px-5 py-3 text-graphite">{c.changes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
