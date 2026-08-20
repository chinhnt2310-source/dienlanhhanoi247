export interface BrandInfo {
  name: string;
  shortName: string;
  tagline: string;
  hotlines: string[];
  zalo: string;
  responseTime: string;
  workingHours: string;
  warrantyCommitment: string;
}

export interface NavItem {
  id: string;
  label: string;
  slideIndex: number;
}

export interface HighlightItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  bentoSpan: string;
  badge: string;
  bullets: string[];
}

export interface PricingItem {
  category: string;
  scope: string;
  price: string;
  warranty: string;
  badge?: string;
}

export interface DetailedSection {
  id: string;
  title: string;
  icon: string;
  items: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  desc: string;
  icon: string;
}

export interface PolicyItem {
  title: string;
  desc: string;
  icon: string;
}

export interface GalleryItem {
  image: string;
  title: string;
  desc: string;
  ratio: string;
  tag: string;
}

export interface AreaInfo {
  primary: Array<{ name: string; sub: string }>;
  districts: string[];
}

export interface SiteContent {
  brand: BrandInfo;
  navigation: NavItem[];
  slides: {
    slide1: {
      id: string;
      slideNumber: string;
      layoutType: string;
      primaryTitle: string;
      secondaryTitle: string;
      bodyContent: string;
      bgImage: string;
      highlights: HighlightItem[];
    };
    slide2: {
      id: string;
      slideNumber: string;
      layoutType: string;
      primaryTitle: string;
      secondaryTitle: string;
      categories: ServiceCategory[];
    };
    slide3: {
      id: string;
      slideNumber: string;
      layoutType: string;
      primaryTitle: string;
      secondaryTitle: string;
      tableColumns: string[];
      pricingRows: PricingItem[];
    };
    slide4: {
      id: string;
      slideNumber: string;
      layoutType: string;
      primaryTitle: string;
      secondaryTitle: string;
      sections: DetailedSection[];
    };
    slide5: {
      id: string;
      slideNumber: string;
      layoutType: string;
      primaryTitle: string;
      secondaryTitle: string;
      workflowSteps: WorkflowStep[];
      policies: PolicyItem[];
    };
    slide6: {
      id: string;
      slideNumber: string;
      layoutType: string;
      primaryTitle: string;
      secondaryTitle: string;
      gallery: GalleryItem[];
      mapAsset: string;
      areas: AreaInfo;
    };
  };
}
