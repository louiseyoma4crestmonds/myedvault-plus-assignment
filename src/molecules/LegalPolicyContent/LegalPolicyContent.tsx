import PolicyLoading from "@/atoms/PolicyLoading";
import PolicyError from "@/atoms/PolicyError";
import PolicyEmpty from "@/atoms/PolicyEmpty";
import PolicySectionHeading from "@/atoms/PolicySectionHeading";
import PolicyLabeledContent from "@/atoms/PolicyLabeledContent";
import PolicyHtmlContent from "@/atoms/PolicyHtmlContent";
import PolicyPlainContent from "@/atoms/PolicyPlainContent";
import PolicyLastUpdated from "@/atoms/PolicyLastUpdated";
import {
  LegalPolicyContentProps,
  ContentItem,
} from "./LegalPolicyContent.types";
import styles from "./LegalPolicyContent.module.css";

function normalize(item: string | ContentItem): ContentItem {
  return typeof item === "string" ? { text: item } : item;
}

function isHtml(str: string): boolean {
  return /<[a-z][\s\S]*>/i.test(str);
}

export default function LegalPolicyContent({
  sections,
  loading,
  error,
  lastUpdated,
}: LegalPolicyContentProps): JSX.Element {
  if (loading) {
    return <PolicyLoading />;
  }

  if (error) {
    return <PolicyError error={error} />;
  }

  if (!sections || sections.length === 0) {
    return <PolicyEmpty />;
  }

  return (
    <div className={styles.container}>
      {sections.map((section) => (
        <div key={section.heading} className={styles.section}>
          <PolicySectionHeading heading={section.heading} />
          <div className={styles.contentList}>
            {section.content.map((raw) => {
              const item = normalize(raw);
              const contentKey = `${section.heading}-${typeof raw === "string" ? raw.substring(0, 40) : item.text.substring(0, 40)}`;
              if (item.label !== undefined && item.label !== null) {
                return (
                  <PolicyLabeledContent
                    key={contentKey}
                    label={item.label}
                    text={item.text}
                  />
                );
              }
              if (isHtml(item.text)) {
                return <PolicyHtmlContent key={contentKey} html={item.text} />;
              }
              return (
                <PolicyPlainContent
                  key={contentKey}
                  text={item.text}
                  bold={item.bold}
                />
              );
            })}
          </div>
        </div>
      ))}
      {lastUpdated && <PolicyLastUpdated date={lastUpdated} />}
    </div>
  );
}
