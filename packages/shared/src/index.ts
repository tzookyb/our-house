export type GroceryItem = { id: string; name: string; displayName?: string };

export function getDisplayName(item: GroceryItem) {
  return item.displayName ?? item.name;
}
