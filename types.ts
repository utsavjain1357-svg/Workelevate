export interface FaqItem {
  question: string;
  answer: string;
}

export interface Vertical {
  slug: string;
  title: string;
  mainPageDescription: string;
  detailPage: {
    description: string;
    whoShouldEnter: string;
    keyFocusAreas: string[];
  };
}
