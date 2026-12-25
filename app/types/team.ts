export type TeamMember = {
  name: string;
  role: string;
  image: string;
  socials: {
    website: string;
    linkedin: string;
  };
};

export type LinkedinIconProps = { size?: number };
