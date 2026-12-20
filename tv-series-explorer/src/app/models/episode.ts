
export interface EpisodeType {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
}
