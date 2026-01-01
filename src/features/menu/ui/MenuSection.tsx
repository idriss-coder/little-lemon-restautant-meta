"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { mockMenuItems, MENU_CATEGORIES, type MenuCategory } from "../domain/menuItem.entity";
import { MenuItemCard } from "./MenuItemCard";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") {
      return mockMenuItems;
    }
    return mockMenuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const groupedItems = useMemo(() => {
    if (activeCategory !== "all") {
      return { [activeCategory]: filteredItems };
    }
    return MENU_CATEGORIES.reduce((acc, cat) => {
      const items = mockMenuItems.filter((item) => item.category === cat.value);
      if (items.length > 0) {
        acc[cat.value] = items;
      }
      return acc;
    }, {} as Record<MenuCategory, typeof mockMenuItems>);
  }, [activeCategory, filteredItems]);

  return (
    <section className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        <Button
          variant={activeCategory === "all" ? "default" : "outline"}
          onClick={() => setActiveCategory("all")}
          className={
            activeCategory === "all"
              ? "bg-lemon-green text-white hover:bg-lemon-green/90"
              : "border-lemon-green text-lemon-green hover:bg-lemon-green hover:text-white"
          }
        >
          All
        </Button>
        {MENU_CATEGORIES.map((cat) => (
          <Button
            key={cat.value}
            variant={activeCategory === cat.value ? "default" : "outline"}
            onClick={() => setActiveCategory(cat.value)}
            className={
              activeCategory === cat.value
                ? "bg-lemon-green text-white hover:bg-lemon-green/90"
                : "border-lemon-green text-lemon-green hover:bg-lemon-green hover:text-white"
            }
          >
            {cat.label}
          </Button>
        ))}
      </div>

      <div className="space-y-12">
        {Object.entries(groupedItems).map(([category, items]) => {
          const categoryInfo = MENU_CATEGORIES.find((c) => c.value === category);
          return (
            <div key={category}>
              {activeCategory === "all" && categoryInfo && (
                <h2 className="mb-6 font-display text-3xl font-semibold text-lemon-green">
                  {categoryInfo.label}
                </h2>
              )}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl bg-muted p-6 text-center">
        <h3 className="mb-2 font-display text-xl font-semibold text-lemon-green">
          Allergen Information
        </h3>
        <p className="text-sm text-muted-foreground">
          All our dishes may contain traces of allergens. For any questions
          about ingredients, please consult our team.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
              <span className="text-green-600">🌱</span>
            </span>
            <span>Vegetarian</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-100">
              <span className="text-orange-600">🌶️</span>
            </span>
            <span>Spicy</span>
          </div>
        </div>
      </div>
    </section>
  );
}

