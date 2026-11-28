import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import IndiaTopoMapCanvas from "@/components/IndiaTopoMapCanvas";

export default function MapsPage() {
  return (
    <>
      <Header title="Maps" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <IndiaTopoMapCanvas showTrailGuideExtras={false} />
      </main>
      <BottomNav activeTab="maps" />
    </>
  );
}
