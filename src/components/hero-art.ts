/** The route artwork settings of a page hero, shared by PageHero and the adventures filter. */
export function heroArtProps(dark: boolean) {
  return {
    stops: 10,
    variant: dark ? ("adult" as const) : ("city" as const),
    showNumbers: false,
    band: [40, 260] as [number, number],
    className:
      "absolute inset-y-0 right-0 hidden h-full w-[55%] opacity-80 [mask-image:linear-gradient(to_right,transparent,black_45%)] md:block",
  };
}
