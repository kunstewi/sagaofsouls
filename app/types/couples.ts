export type Wedding = {
  couple: string;
  albumUrl?: string;
  filmUrl?: string;
};

export type CoupleSearchProps = { weddings?: Wedding[] };
