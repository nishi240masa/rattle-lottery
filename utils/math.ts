export const calcSegmentWidth = (radius: number, segments: number) => {
  return 2 * radius * Math.tan(Math.PI / segments);
};

