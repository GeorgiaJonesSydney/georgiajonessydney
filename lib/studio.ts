import content from "./content.json";

type Studio = {
  name: string;
  intro: string;
  description: string;
  email: string;
  instagram: string;
  advertising: string[];
  editorial: string[];
};

export const studio: Studio = content.studio;

export const { updated } = content;
