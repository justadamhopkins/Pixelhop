export type TNavigationLink = {
  label: string;
  href: string;
};

export type TNavigation = {
  label: string;
  links: TNavigationLink[];
  action: TNavigationLink;
  menuAction: TNavigationLink;
};

export type TFooterNavigation = {
  label: string;
  links: TNavigationLink[];
};

export type TFooter = {
  navigation: TFooterNavigation;
  copyright: string;
};
