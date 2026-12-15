import { describe, it, expect } from "vitest";
import { getDisplayName, type GroceryItem } from "./index";

describe("getDisplayName", () => {
  it("should return displayName if the item has one", () => {
    const item: GroceryItem = {
      id: "123",
      name: "Asparagus",
      displayName: "Asparagus 100g",
    };
    expect(getDisplayName(item)).toBe("Asparagus 100g");
  });

  it("should return name in case the item doesn't have displayName", () => {
    const item: GroceryItem = {
      id: "123",
      name: "Asparagus",
    };
    expect(getDisplayName(item)).toBe("Asparagus");
  });
});
