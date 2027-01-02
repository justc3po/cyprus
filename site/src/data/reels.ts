// The "Editors' choice" rule by the number of videos (site owner, 2 January 2027): a place whose page carries more than
// three reels is an editors' choice in every section, whatever else it has; dive sites need more than two. The loaders
// of the sections call markByReels on their lists, so the mark follows the posts without anyone setting `pick` by hand.
export const reelCount = (posts?: readonly { reel?: boolean }[]) => (posts ?? []).filter((p) => p.reel).length;
export const MANY_REELS = 3;
export const markByReels = <T extends { pick?: boolean; posts?: readonly { reel?: boolean }[] }>(list: T[], over = MANY_REELS): T[] => {
  for (const d of list) if (!d.pick && reelCount(d.posts) > over) (d as { pick?: boolean }).pick = true;
  return list;
};
