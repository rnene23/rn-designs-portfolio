import {
  ClipboardListIcon,
  CodeXmlIcon,
  LayersIcon,
  PencilIcon,
  SearchIcon,
  SendIcon,
  type LucideIcon,
} from "lucide-react";

/*
 * Six-step process (PRD v0.2 §4: Discover, Research, Plan, Design, Develop,
 * Deliver; EP-03 Step 6.8). Descriptions are first person and describe how
 * I work, without claims of results. Awaiting owner review.
 */

export type ProcessStep = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processIntro = {
  title: "From idea to live website",
  description:
    "A simple, repeatable process for turning an idea into a real, usable website, from discovery to delivery.",
} as const;

export const processSteps: readonly ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    description: "Understand the problem, the goals and the people involved before choosing a solution.",
    icon: SearchIcon,
  },
  {
    id: "research",
    title: "Research",
    description: "Gather insights about users and context, and turn the findings into clear design direction.",
    icon: LayersIcon,
  },
  {
    id: "plan",
    title: "Plan",
    description: "Define the scope, structure and key requirements so the build stays focused.",
    icon: ClipboardListIcon,
  },
  {
    id: "design",
    title: "Design",
    description: "Turn insights into wireframes and user-centred designs that are clear and effective.",
    icon: PencilIcon,
  },
  {
    id: "develop",
    title: "Develop",
    description: "Build the design as a responsive, accessible website, a skill I'm growing through AI-assisted development.",
    icon: CodeXmlIcon,
  },
  {
    id: "deliver",
    title: "Deliver",
    description: "Test, refine and launch, then check the result against the original goals.",
    icon: SendIcon,
  },
];
