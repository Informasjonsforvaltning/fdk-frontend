import { computeNextOrgPathSelection, hasSelectedOrgPathDescendant, minimizeOrgPathSelection } from "./selection";

describe("computeNextOrgPathSelection", () => {
  it("adds a child without selecting its parent", () => {
    expect(computeNextOrgPathSelection([], "/STAT/912660680", true)).toEqual(["/STAT/912660680"]);
  });

  it("replaces selected descendants when a parent is checked", () => {
    expect(computeNextOrgPathSelection(["/STAT/912660680", "/KOMMUNE/123"], "/STAT", true)).toEqual([
      "/KOMMUNE/123",
      "/STAT",
    ]);
  });

  it("removes only the unchecked node", () => {
    expect(computeNextOrgPathSelection(["/STAT/912660680", "/STAT/974760673"], "/STAT/912660680", false)).toEqual([
      "/STAT/974760673",
    ]);
  });

  it("does not reselect the parent when the last child is unchecked", () => {
    expect(computeNextOrgPathSelection(["/STAT/912660680"], "/STAT/912660680", false)).toEqual([]);
  });

  it("does not duplicate a selected node", () => {
    expect(computeNextOrgPathSelection(["/STAT"], "/STAT", true)).toEqual(["/STAT"]);
  });
});

describe("minimizeOrgPathSelection", () => {
  it("drops descendants covered by a selected ancestor", () => {
    expect(minimizeOrgPathSelection(["/STAT", "/STAT/912660680", "/KOMMUNE/123"])).toEqual(["/STAT", "/KOMMUNE/123"]);
  });

  it("does not treat a shared prefix as an ancestor", () => {
    expect(minimizeOrgPathSelection(["/STAT/91", "/STAT/912660680"])).toEqual(["/STAT/91", "/STAT/912660680"]);
  });
});

describe("hasSelectedOrgPathDescendant", () => {
  it("detects a selected descendant", () => {
    expect(hasSelectedOrgPathDescendant("/STAT", ["/STAT/912660680"])).toBe(true);
    expect(hasSelectedOrgPathDescendant("/STAT", ["/STAT"])).toBe(false);
  });
});
