

export interface ShowType {
  id: number;
  name: string;
  image: {
    medium: string;
    original: string;
  } | null;

  language: string | null;
  genres: string[];
  rating: {
    average: number | null;
  };

  runtime: number | null;
  status: string;
  premiered: string | null;
  officialSite: string | null;
  summary: string | null;
}
