export interface NavigationDictionary {
  catalog: string;
  appliances: string;
  cleaning: string;
  business: string;
  warehouse: string;
  sport: string;
}

export interface HeaderDictionary {
  warehouse: string;
  nationwideSupply: string;
  stagingCatalog: string;
  primaryNavigationLabel: string;
  mobileNavigationLabel: string;
  openCatalogLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  catalogCta: string;
  languageSwitcherLabel: string;
  switchToRussian: string;
  switchToUzbek: string;
  navigation: NavigationDictionary;
}

export interface FooterDictionary {
  description: string;
  navigationHeading: string;
  nextStepHeading: string;
  selectEquipment: string;
  location: string;
  nationwideWork: string;
  stagingNotice: string;
  navigation: NavigationDictionary;
}

export interface CommonDictionary {
  home: string;
  homeAriaLabel: string;
  catalog: string;
  selection: string;
  siteTitle: string;
  siteDescription: string;
  socialDescription: string;
  socialImageAlt: string;
  keywords: readonly string[];
}

export interface Dictionary {
  header: HeaderDictionary;
  footer: FooterDictionary;
  common: CommonDictionary;
}
