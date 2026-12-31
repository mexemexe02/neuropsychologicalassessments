import type { Metadata } from "next";
import { PrivateAssessmentPageView } from "@/components/private-assessment-page";
import { privateAssessmentById } from "@/lib/private-assessments";

const page = privateAssessmentById("adult-adhd");

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: page.path },
};

export default function AdultAdhdAssessmentPage() {
  return <PrivateAssessmentPageView page={page} />;
}
