export type ResultItem = {
  text: string;
  similarity: string;
};

export type ApiResponse = {
  query: string;
  results: ResultItem[];
};
