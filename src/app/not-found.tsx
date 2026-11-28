import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

export default function NotFound() {
  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Trail Not Found" variant="brand" />
      <main className="flex-1 flex flex-col items-center justify-center px-margin pt-16 pb-20 text-center">
        <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-4">
          <span className="material-symbols-outlined text-[32px]">explore_off</span>
        </div>
        <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">
          Route off the map
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-6">
          This trail section is unavailable. Return to Explore to browse verified Indian trekking routes.
        </p>
        <Link
          href="/"
          className="px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm"
        >
          Back to Explore
        </Link>
      </main>
      <BottomNav activeTab="explore" />
    </div>
  );
}
