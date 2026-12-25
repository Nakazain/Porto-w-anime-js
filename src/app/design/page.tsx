import { readdirSync } from "node:fs";
import { PageLink } from "../component/pageTransition";
import ZoomImage from "../component/zoomImage";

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
            <ZoomImage
              key={file}
              src={`/design/${encodeURIComponent(file)}`}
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
