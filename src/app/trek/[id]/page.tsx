"use client";

import { useParams } from "next/navigation";
import TrekOverviewView from "@/components/TrekOverviewView";

export default function DynamicTrekPage() {
  const params = useParams<{ id: string }>();
  const trekId = typeof params?.id === "string" ? params.id : "kedarkantha";
  return <TrekOverviewView trekId={trekId} />;
}
