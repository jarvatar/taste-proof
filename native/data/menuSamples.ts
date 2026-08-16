import type { OfficialMenuSample } from "@/lib/types";

/** Neighbourhood Field Notes: dated first-party menu samples, never a live menu, recommendation, or availability claim. */
export const officialMenuSamples: Record<string, OfficialMenuSample> = {
  "base-camp": {
    placeId: "base-camp", sourceName: "Base Camp official menu", sourceUrl: "https://basecampsf.com/menu/", retrievedOn: "2026-08-16", notice: "A dated official menu sample. Confirm current dishes, pricing, and availability with Base Camp.",
    items: [{ label: "Fried Chicken", category: "Small plates" }, { label: "Tangy Spicy Ribs", category: "Small plates" }, { label: "Tandoori Octopus", category: "Small plates" }, { label: "Chatamari", category: "Small plates" }, { label: "Chicken Momo", category: "Momos" }, { label: "Vegetable Momo", category: "Momos" }]
  },
  papalote: {
    placeId: "papalote", sourceName: "Papalote official Mission site", sourceUrl: "https://papalote-sf.com/", retrievedOn: "2026-08-16", notice: "The official site describes these menu types and links to Mission ordering. Confirm current item-level availability and pricing with Papalote.",
    items: [{ label: "Burrito", category: "From grill to tortilla" }, { label: "Taco", category: "From grill to tortilla" }, { label: "Quesadilla", category: "From grill to tortilla" }, { label: "Grilled meats", category: "From grill to tortilla" }, { label: "Sautéed seafood offerings", category: "From grill to tortilla" }, { label: "Vegan and vegetarian options", category: "From grill to tortilla" }]
  },
  "lers-ros": {
    placeId: "lers-ros", sourceName: "Lers Ros official menu PDF", sourceUrl: "https://lersros.com/menu.pdf", retrievedOn: "2026-08-16", notice: "A dated official PDF menu sample. Confirm the current 16th Street menu, pricing, and availability with Lers Ros Thai.",
    items: [{ label: "Crab Roll Cake", category: "Appetizer" }, { label: "Thai Curry Puff", category: "Appetizer" }, { label: "Ginger Scallops", category: "Chef specials" }, { label: "Pad Cha Rockfish Fillet", category: "Chef specials" }, { label: "Prawns Asparagus", category: "Chef specials" }, { label: "Pad Thai", category: "Pan-fried noodles" }]
  },
  delfina: {
    placeId: "delfina", sourceName: "Delfina official dinner menu", sourceUrl: "https://www.delfinasf.com/s/Delfina-Dinner-Menu-081526.pdf", retrievedOn: "2026-08-16", notice: "The official dinner menu is dated 08.15.26. This is a short sample, not the current complete menu. Confirm availability with Delfina.",
    items: [{ label: "Spaghetti Pomodoro", category: "Primi" }, { label: "Paccheri all'Amalfitana", category: "Primi" }, { label: "Tagliatelle al Ragù Nostrano", category: "Primi" }, { label: "Pappardelle & Duck Sugo", category: "Primi" }, { label: "Beef Cheek Agnolotti", category: "Primi" }, { label: "Margherita DOP", category: "Pizza" }, { label: "Poco Tempo", category: "Cocktails" }, { label: "Spritz da Delfina", category: "Cocktails" }]
  },
  beretta: {
    placeId: "beretta", sourceName: "Beretta Valencia official menu", sourceUrl: "https://www.berettasf.com/valencia/", retrievedOn: "2026-08-16", notice: "A short official Valencia menu sample. Service, prices, and availability can change. Confirm details with Beretta.",
    items: [{ label: "Eggplant Caponatina", category: "Antipastini" }, { label: "Crab Arancini", category: "Antipasti" }, { label: "Linguini alle Vongole", category: "Pasta & risotto" }, { label: "Spaghetti Cacio e Pepe", category: "Pasta & risotto" }, { label: "Margherita", category: "Pizza" }, { label: "Funghi Misti", category: "Pizza" }, { label: "Sbagliato", category: "Cocktails" }, { label: "Negroni", category: "Cocktails" }]
  },
  "pizzeria-delfina": {
    placeId: "pizzeria-delfina", sourceName: "Pizzeria Delfina Mission official site", sourceUrl: "https://www.pizzeriadelfina.com/location/mission-district/", retrievedOn: "2026-08-16", notice: "The official Mission page confirms these menu groups and links to pickup ordering. Confirm current items, pricing, and availability before ordering.",
    items: [{ label: "Wood-fired Neapolitan-style pizzas", category: "Menu group" }, { label: "Salads", category: "Menu group" }, { label: "Pastas", category: "Menu group" }]
  }
};
