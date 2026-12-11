import { computeNextLosThemeSelection, minimizeLosThemeSelection } from "./selection";

describe("computeNextLosThemeSelection", () => {
  it("adds a child without selecting its parent", () => {
    expect(computeNextLosThemeSelection([], "naring/landbruk", true)).toEqual(["naring/landbruk"]);
  });

  it("replaces selected descendants when a parent is checked", () => {
    expect(computeNextLosThemeSelection(["naring/landbruk", "helse"], "naring", true)).toEqual(["helse", "naring"]);
  });

  it("does not reselect the parent when the last child is unchecked", () => {
    expect(computeNextLosThemeSelection(["naring/landbruk"], "naring/landbruk", false)).toEqual([]);
  });
});

describe("minimizeLosThemeSelection", () => {
  it("drops descendants covered by a selected ancestor", () => {
    expect(minimizeLosThemeSelection(["naring", "naring/landbruk", "helse"])).toEqual(["naring", "helse"]);
  });
});
