/** Story copy shown on a product page, without spoilers. */
export type GameHighlights = {
  missionHook: string;
  whatYouWillSee: { name: string; note: string }[];
  whatToExpect: string[];
  whoIsItFor: string;
  metaDescriptionSuggestion: string;
};
