export type BlogColors = {
  primary: string;
  accent: string;
  bgWarm: string;
  success: string;
  textPrimary: string;
  textSecondary: string;
  alertBg: string;
  alertAccent: string;
};

export type BlogFonts = {
  heading: string;
  headingImport: string;
  headingWeights: string;
  body: string;
  bodyImport: string;
  bodyWeights: string;
};

export type Blog = {
  id: number;
  blog_index: number;
  slug: string;
  name: string;
  description: string;
  colors: BlogColors;
  fonts: BlogFonts;
  created_at: string;
};
