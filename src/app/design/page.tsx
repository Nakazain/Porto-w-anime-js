import { readdirSync } from "node:fs";
import Image from "next/image";
import { PageLink } from "../component/pageTransition";

export const metadata = { title: "Design Project | Nakazain" };

export default function DesignPage() {
  // Read at build time: images added to public/design show up after the next build.
  const images = readdirSync("public/design")
    .filter((file) => /\.(png|jpe?g|webp|avif|gif)$/i.test(file))
    .sort();

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-5 py-10">
      <PageLink href="/" className="text-neutral-400 hover:underline">
        &larr; Back
      </PageLink>
      <h1 className="my-6 text-3xl text-center font-bold">Design Project</h1>
      {images.length ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {images.map((file) => (
            <Image
              key={file}
              className="mb-4 w-full h-auto rounded-xl"
              src={`/design/${encodeURIComponent(file)}`}
              width={800}
              height={800}
              alt={file.replace(/\.\w+$/, "").replace(/[-_]+/g, " ")}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-neutral-400">No designs yet.</p>
      )}
    </main>
  );
}
