// The Tour's owner's page, folded to a line (the owner, 6 December 2026:
// "it's taking up loads of space for no reason... make sure it's minimized
// for one, make sure it's then highlighted once there's something to
// review").
//
// The page (tourpanel.js ownerHtml; the relay's /tour/owner) lists what's
// held for a look, what's been reported and what's hidden. Only the first
// two want anything of the owner: a hidden entry has been dealt with. So
// the line says how many of each are waiting, lit when there are any, and
// the lists open at a press - never by themselves.

const count = (list) => (Array.isArray(list) ? list.length : 0);

// What the folded line says of the page as the relay last gave it (null
// while it's being fetched): how many to look at, and the words.
export function ownerSummary(page) {
  if (!page) return { review: 0, waiting: true, words: "Checking..." };
  const held = count(page.held);
  const reports = count(page.reports);
  const hidden = count(page.hidden);
  const review = held + reports;
  const parts = [];
  if (held) parts.push(`${held} held`);
  if (reports) parts.push(`${reports} reported`);
  const words = review ? `${parts.join(", ")} - to look at` : `Nothing to look at${hidden ? ` (${hidden} hidden)` : ""}`;
  return { review, waiting: false, words, held, reports, hidden };
}
