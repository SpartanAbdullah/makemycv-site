"use client";

import * as React from "react";
import { FloatingIconsHero } from "@/components/ui/floating-icons-hero-section";
import { LINKEDIN_URL, INSTAGRAM_URL } from "@/lib/social";
import { IconLinkedIn, IconInstagram } from "@/components/SocialIcons";

/* Social follow section — currently LinkedIn + Instagram only.
   Floating brand tiles alternate between the two networks; every tile links
   to the profile it shows. Below 1024px the words fill the middle of the section,
   so only four tiles are drawn, in the space above and below them. */

const socialIcons = [
  { id: 1, icon: IconLinkedIn, className: "top-4 left-[8%] lg:top-[12%]", href: LINKEDIN_URL, label: "MakeMyCV on LinkedIn" },
  { id: 2, icon: IconInstagram, className: "top-5 right-[10%] lg:top-[18%]", href: INSTAGRAM_URL, label: "MakeMyCV on Instagram" },
  { id: 3, icon: IconInstagram, className: "bottom-4 left-[14%] lg:bottom-[14%]", href: INSTAGRAM_URL, label: "MakeMyCV on Instagram" },
  { id: 4, icon: IconLinkedIn, className: "bottom-5 right-[16%] lg:bottom-[10%]", href: LINKEDIN_URL, label: "MakeMyCV on LinkedIn" },
  { id: 5, icon: IconLinkedIn, className: "hidden lg:block top-[8%] left-[42%]", href: LINKEDIN_URL, label: "MakeMyCV on LinkedIn" },
  { id: 6, icon: IconInstagram, className: "hidden lg:block bottom-[6%] left-[46%]", href: INSTAGRAM_URL, label: "MakeMyCV on Instagram" },
  { id: 7, icon: IconInstagram, className: "hidden lg:block top-[45%] left-[4%]", href: INSTAGRAM_URL, label: "MakeMyCV on Instagram" },
  { id: 8, icon: IconLinkedIn, className: "hidden lg:block top-[48%] right-[5%]", href: LINKEDIN_URL, label: "MakeMyCV on LinkedIn" },
];

export function SocialSection() {
  return (
    <FloatingIconsHero
      title="Follow MakeMyCV"
      subtitle="CV tips, UAE hiring insights and new free tools — first on LinkedIn and Instagram."
      ctaText="Follow on LinkedIn"
      ctaHref={LINKEDIN_URL}
      secondaryCtaText="Follow on Instagram"
      secondaryCtaHref={INSTAGRAM_URL}
      icons={socialIcons}
    />
  );
}
