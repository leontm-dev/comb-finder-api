export type ResultEntry = {
  agents: string[];
  map: string;
  team: {
    iconUrl: string;
    name: string;
  };
  won: boolean;
  vod: string | null;
  event: {
    iconUrl: string | null;
    title: string | null;
    id: string;
  };
  patch: number | null;
  url: string;
  enemy: {
    iconUrl: string;
    name: string;
    agents: string[];
  } | null;
};
export type CompResult = {
  agents: string[];
  teams: { iconUrl: string; name: string }[];
  patches: number[];
  wins: number;
  entries: ResultEntry[];
};
export type ResultsByEvent = Record<string, ResultEntry[]>;
export type ResultsByComp = Record<string, CompResult>;
export type ResultsByMap = Record<string, ResultEntry[]>;
export type ResultsByTeam = Record<string, ResultEntry[]>;
export type FinderResult = {
  byEvent: ResultsByEvent;
  byMap: ResultsByMap;
  byComp: ResultsByComp;
  byTeam: ResultsByTeam;
  numberOfResults: number;
};
