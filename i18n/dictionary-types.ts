export interface NavigationDictionary {
  catalog: string;
  business: string;
  delivery: string;
  service: string;
}

export interface HeaderDictionary {
  warehouse: string;
  nationwideDelivery: string;
  onlineCatalog: string;
  primaryNavigationLabel: string;
  mobileNavigationLabel: string;
  openCatalogLabel: string;
  openMenuLabel: string;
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
  navigation: NavigationDictionary;
}

export interface CommonDictionary {
  home: string;
  homeAriaLabel: string;
  catalog: string;
  cart: string;
  currencySuffix: string;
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
