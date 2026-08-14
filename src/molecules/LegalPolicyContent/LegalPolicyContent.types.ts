export interface ContentItem {
  text: string;
  label?: string;
  bold?: boolean;
}

export interface Section {
  heading: string;
  content: (string | ContentItem)[];
}

export interface SubsectionContent {
  content: string;
}

export interface Subsection {
  title: string;
  contents: SubsectionContent[];
}

export interface LegalPageData {
  title: string;
  description: string;
  subsections: Subsection[];
  last_updated?: string;
}

export interface LegalPolicyContentProps {
  sections: Section[];
  loading?: boolean;
  error?: string | null;
  lastUpdated?: string | null;
}
