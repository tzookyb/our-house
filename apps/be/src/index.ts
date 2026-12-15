import { getDisplayName, type GroceryItem } from "@our-house/shared";

const item: GroceryItem = {
  id: "123",
  name: "Melon",
  displayName: "Yellow Melon",
};

console.log(getDisplayName(item));
