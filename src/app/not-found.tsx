import Link from "next/link";
import PhoneCTA from "@/components/PhoneCTA";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl">Page not found</h1>
        <p className="mt-4">The page you&apos;re looking for doesn&apos;t exist. Try the homepage, or talk to a person.</p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <PhoneCTA location="not-found" />
          <Link href="/" className="font-semibold text-navy underline">
            Back to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
