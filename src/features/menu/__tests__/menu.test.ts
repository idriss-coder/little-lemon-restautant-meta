import { mockMenuItems, MENU_CATEGORIES } from "../domain/menuItem.entity";

describe("Menu Entity", () => {
  it("devrait avoir des plats définis", () => {
    expect(mockMenuItems).toBeDefined();
    expect(mockMenuItems.length).toBeGreaterThan(0);
  });

  it("chaque plat devrait avoir les propriétés requises", () => {
    mockMenuItems.forEach((item) => {
      expect(item.id).toBeDefined();
      expect(item.name).toBeDefined();
      expect(item.description).toBeDefined();
      expect(item.price).toBeGreaterThan(0);
      expect(item.category).toBeDefined();
    });
  });

  it("chaque catégorie devrait avoir au moins un plat", () => {
    MENU_CATEGORIES.forEach((cat) => {
      const items = mockMenuItems.filter((item) => item.category === cat.value);
      expect(items.length).toBeGreaterThan(0);
    });
  });

  it("les plats végétariens devraient être marqués", () => {
    const vegetarianItems = mockMenuItems.filter((item) => item.isVegetarian);
    expect(vegetarianItems.length).toBeGreaterThan(0);
  });

  it("les allergènes devraient être un tableau si définis", () => {
    mockMenuItems.forEach((item) => {
      if (item.allergens) {
        expect(Array.isArray(item.allergens)).toBe(true);
      }
    });
  });

  it("les prix devraient être des nombres positifs", () => {
    mockMenuItems.forEach((item) => {
      expect(typeof item.price).toBe("number");
      expect(item.price).toBeGreaterThan(0);
    });
  });

  it("les catégories de menu devraient être définies", () => {
    expect(MENU_CATEGORIES).toBeDefined();
    expect(MENU_CATEGORIES.length).toBe(4);
    expect(MENU_CATEGORIES.map((c) => c.value)).toContain("starters");
    expect(MENU_CATEGORIES.map((c) => c.value)).toContain("mains");
    expect(MENU_CATEGORIES.map((c) => c.value)).toContain("desserts");
    expect(MENU_CATEGORIES.map((c) => c.value)).toContain("drinks");
  });
});

