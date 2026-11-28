export type TNavigationLink = {
  label: string;
  href: string;
};

export type TNavigation = {
  links: TNavigationLink[];
  action: TNavigationLink;
  email: string;
};
