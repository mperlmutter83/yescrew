import type { Metadata } from "next";
import BookingEmbed from "@/components/BookingEmbed";

export const metadata: Metadata = {
  title: "Book a Call - Yes Crew",
  description:
    "Book a free strategy call with Mike Perlmutter of Yes Crew. Available Monday–Friday, 11am–2pm Pacific. Risk Free Marketing® — $0 upfront.",
  alternates: { canonical: "https://www.yescrew.com/book" },
};

export default function BookPage() {
  return (
    <div className="bg-black">
      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-neutral-400 mb-4">
            Book a Call
          </p>
          <h1 className="text-4xl md:text-6xl text-white mb-4">
            Schedule Time With Mike
          </h1>
          <p className="text-neutral-300 text-lg">
            Pick a time that works for you. Calls are available Monday–Friday,
            11am–2pm Pacific.
          </p>
        </div>
      </section>

      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg p-2 overflow-hidden">
            <BookingEmbed />
          </div>
          <p className="text-center text-neutral-400 mt-8">
            Prefer to talk now? Call{" "}
            <a href="tel:+14249990653" className="text-[#2ea3f2] font-semibold">
              (424) 999-0653
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
