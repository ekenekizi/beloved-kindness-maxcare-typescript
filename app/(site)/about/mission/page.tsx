import type { Metadata } from "next";
import { getMissionContent } from "@/sanity/lib/get-mission";
import { getMembershipContent } from "@/sanity/lib/get-membership-content";

import ObjectivesSection from "@/features/about/components/ObjectivesSection";
import VisionMissionSection from "@/features/about/components/VisionMissionSection";
import MembershipSection from "@/features/get-involved/components/MembershipSection";

export const metadata: Metadata = {
  title: "Mission and Vision",
  description:
    "Discover Beloved Kindness Maxcare's vision, mission, and objectives: upholding dignity and supporting marginalised communities through care, counselling, and empowerment.",
  alternates: {
    canonical: "/about/mission",
  },
};

export default async function MissionVisionPage() {
  const [content, membershipContent] = await Promise.all([
    getMissionContent(),
    getMembershipContent(),
  ]);
  return (
    <div className="bg-background">
      <VisionMissionSection vision={content.vision} mission={content.mission} />
      <ObjectivesSection content={content} />
      <MembershipSection content={membershipContent} />
    </div>
  );
}
