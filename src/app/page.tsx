import { Suspense } from "react";
import Experience from "./experience";
import { isAuthenticated } from "@/lib/auth";

async function SessionExperience() {
  return <Experience initiallyUnlocked={await isAuthenticated()} />;
}

export default function Home() {
  return <Suspense fallback={<Experience initiallyUnlocked={false} />}><SessionExperience /></Suspense>;
}
