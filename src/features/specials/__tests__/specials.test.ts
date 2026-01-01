import { mockSpecials } from "../domain/special.entity";

describe("Specials Entity", () => {
  it("devrait avoir des données de spécialités définies", () => {
    expect(mockSpecials).toBeDefined();
    expect(mockSpecials.length).toBeGreaterThan(0);
  });

  it("chaque spécialité devrait avoir les propriétés requises", () => {
    mockSpecials.forEach((special) => {
      expect(special.id).toBeDefined();
      expect(special.name).toBeDefined();
      expect(special.description).toBeDefined();
      expect(special.price).toBeGreaterThan(0);
      expect(special.image).toBeDefined();
      expect(special.category).toBeDefined();
      expect(typeof special.isWeeklySpecial).toBe("boolean");
    });
  });

  it("devrait avoir au moins une spécialité de la semaine", () => {
    const weeklySpecials = mockSpecials.filter((s) => s.isWeeklySpecial);
    expect(weeklySpecials.length).toBeGreaterThan(0);
  });

  it("les prix promotionnels devraient être inférieurs aux prix originaux", () => {
    mockSpecials.forEach((special) => {
      if (special.originalPrice) {
        expect(special.price).toBeLessThan(special.originalPrice);
      }
    });
  });
});

