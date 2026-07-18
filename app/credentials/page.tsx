import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import CredentialsHero from "@/app/components/CredentialsHero";
import CareerTimeline from "@/app/components/CareerTimeline";
import CertificationsGrid from "@/app/components/CertificationsGrid";
import LabSpecialties from "@/app/components/LabSpecialties";
import CtaBand from "@/app/components/CtaBand";

export const metadata: Metadata = {
  title: "Credentials — Shamba Diagnostics",
  description:
    "KEPHIS background, certifications, and laboratory experience in molecular and mycology plant diagnostics.",
};

export default function CredentialsPage() {
  return (
    <>
      <Header />
      <main>
        <CredentialsHero />
        <CareerTimeline />
        <CertificationsGrid />
        <LabSpecialties />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}