import {
  BLOG_INSIGHTS,
  DISPATCH_IMAGES,
  ConversationalLetter,
  BigQuestionAnswer,
  BookExcerpt,
  AeoDirectAnswer,
  DispatchFaqItem,
} from './blogInsights';
import { DISPATCHES_PART_1 } from './dispatchesPart1';
import { DISPATCHES_PART_2 } from './dispatchesPart2';
import { DISPATCH_GUIDES_PART_1 } from './dispatchGuidesPart1';
import { DISPATCH_GUIDES_PART_2 } from './dispatchGuidesPart2';

export type {
  ConversationalLetter,
  BigQuestionAnswer,
  BookExcerpt,
  AeoDirectAnswer,
  DispatchFaqItem,
};

export interface ThreeStepItem {
  title: string;
  action: string;
  workingScript?: string;
  deliverable: string;
}

export interface ThreeStepSolution {
  step1: ThreeStepItem;
  step2: ThreeStepItem;
  step3: ThreeStepItem;
}

export interface ResearchCitation {
  source: string;
  paper: string;
  finding: string;
}

export interface ParaStory {
  point: string;
  action: string;
  result: string;
  ask: string;
}

export interface ArchitectureDiagram {
  caption: string;
  asciiFlow: string;
  metricComparison: {
    label: string;
    brokenState: string;
    sovereignState: string;
  }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  hook: string;
  problemDirectCallout: string;
  mythBusted: string;
  controversialOpening: string;
  readTime: string;
  category: string;
  keywords: string[];
  imageUrl?: string;
  executiveSummary: string;
  researchCitation: ResearchCitation;
  powerOfThreeTitle: string;
  threeStepSolution: ThreeStepSolution;
  paraStory: ParaStory;
  paraParagraphs?: string[];
  architectureShiftNarrative?: string[];
  diagram: ArchitectureDiagram;
  bodySections: {
    heading: string;
    subheading?: string;
    content: string[];
    executiveFramework?: {
      problemStory: string;
      affects: string;
      solution: string;
    };
  }[];
  keyTakeaways: string[];
  introspectiveQuestion: string;
  curiosityNextLoop: string;
  tulcSolutionCallout: string;
  callToAction: {
    primaryText: string;
    description: string;
  };
  linkedInPostSummary: string;
  conversationalLetter?: ConversationalLetter;
  theBigQuestion?: BigQuestionAnswer;
  bookExcerpt?: BookExcerpt;
  aeoDirectAnswer?: AeoDirectAnswer;
  faqItems?: DispatchFaqItem[];
}

const RAW_BLOG_POSTS: BlogPost[] = [
  ...DISPATCHES_PART_1,
  ...DISPATCHES_PART_2,
];

const ALL_DISPATCH_GUIDES = {
  ...DISPATCH_GUIDES_PART_1,
  ...DISPATCH_GUIDES_PART_2,
};

export const BLOG_POSTS: BlogPost[] = RAW_BLOG_POSTS.map((post) => {
  const insight = BLOG_INSIGHTS[post.id];
  const guide = ALL_DISPATCH_GUIDES[post.id];
  const imageUrl = DISPATCH_IMAGES[post.id] || post.imageUrl;
  return {
    ...post,
    imageUrl,
    ...(insight || {}),
    ...(guide
      ? {
          paraParagraphs: guide.paraParagraphs,
          architectureShiftNarrative: guide.architectureShiftNarrative,
          threeStepSolution: guide.threeStepSolution,
        }
      : {}),
  };
});
