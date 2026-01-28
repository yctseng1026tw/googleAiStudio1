
export interface BirdInfo {
  scientificName: string;
  commonName: string;
  description: string;
  image: string;
  wikiUrl: string;
}

export interface AnalysisResult {
  start: string;
  end: string;
  scientificName: string;
  commonName: string;
  confidence: string;
}

export interface ApiResponse {
  msg: string;
  results: AnalysisResult[];
}

export type AppState = 'HOME' | 'RECORDING' | 'RESULT';

export interface BirdDataMap {
  [scientificName: string]: BirdInfo;
}
