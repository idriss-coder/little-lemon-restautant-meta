import { mockReviews } from "../domain/review.entity";

describe("Reviews Entity", () => {
  it("devrait avoir des avis définis", () => {
    expect(mockReviews).toBeDefined();
    expect(mockReviews.length).toBeGreaterThan(0);
  });

  it("chaque avis devrait avoir les propriétés requises", () => {
    mockReviews.forEach((review) => {
      expect(review.id).toBeDefined();
      expect(review.author).toBeDefined();
      expect(review.rating).toBeGreaterThanOrEqual(1);
      expect(review.rating).toBeLessThanOrEqual(5);
      expect(review.comment).toBeDefined();
      expect(review.date).toBeDefined();
    });
  });

  it("les notes devraient être entre 1 et 5", () => {
    mockReviews.forEach((review) => {
      expect(review.rating).toBeGreaterThanOrEqual(1);
      expect(review.rating).toBeLessThanOrEqual(5);
    });
  });

  it("les dates devraient être au format ISO valide", () => {
    mockReviews.forEach((review) => {
      const date = new Date(review.date);
      expect(date.toString()).not.toBe("Invalid Date");
    });
  });

  it("la note moyenne devrait être calculable", () => {
    const average =
      mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length;
    expect(average).toBeGreaterThanOrEqual(1);
    expect(average).toBeLessThanOrEqual(5);
  });
});

