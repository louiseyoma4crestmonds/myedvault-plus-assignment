import { SubNavItemInterface } from "@/sharedComponents/TypeDefinition/ObjectTypes";

export type CourseNavigationProp = {
  pageTitle: string;
  isMobile?: boolean;
  subNavItems: SubNavItemInterface[];
};
