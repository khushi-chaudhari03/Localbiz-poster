export interface PresetExample {
  id: string;
  name: string;
  businessName: string;
  businessType: string;
  language: string;
  themeVibe: string;
  customObjective: string;
  rawServices: string;
  description: string;
}

export const PRESET_EXAMPLES: PresetExample[] = [
  {
    id: "salon-1",
    name: "🌸 Nouveau Glow Salon",
    businessName: "Nouveau Glow Beauty Lounge",
    businessType: "salon",
    language: "English",
    themeVibe: "luxury",
    customObjective: "Promote our summer glow-up specials, giving customers a sense of luxury, self-pampering, and premium relaxation.",
    rawServices: `Gel Manicure with nourishing cuticle treatment - $45
Express Glow Facial (30m) - normal price is 65 but let's do 55 for summer
Balayage / Hair Painting starts at 180 (includes toner + blowdry)
Signature Pedicure - $60 (includes organic scrub and massage)
Hydrafacial deluxe - $120 (normally 145, intensive hydration)`,
    description: "Premium spa & salon menu. Generates a luxury design with sophisticated descriptions."
  },
  {
    id: "food-1",
    name: "🍕 Luigi's Wood-Fired",
    businessName: "Luigi's Wood-Fired Trattoria",
    businessType: "food",
    language: "English",
    themeVibe: "cozy",
    customObjective: "Highlight our authentic wood-fired process, organic local ingredients, and cozy, family-friendly Italian dining vibe.",
    rawServices: `Margherita Pizza: fresh mozzarella, organic basil, extra virgin olive oil - $18
Fettuccine Tartufo: wild mushrooms, black truffle paste, cream - $26
Luigi's Giant Meatball (1pc) - $12 (secret family recipe since 1984)
Tiramisu Classico - espresso-soaked ladyfingers, fresh mascarpone - $9
House Chianti Classico (Glass) - $11 / Bottle for $40`,
    description: "Authentic rustic restaurant menu. Generates a cozy, warm, serif-themed layout."
  },
  {
    id: "retail-1",
    name: "⚡ The Archive Vintage",
    businessName: "The Archive Vintage Shop",
    businessType: "retail",
    language: "English",
    themeVibe: "retro",
    customObjective: "Create a retro streetwear poster. 10% off for locals who show this poster at checkout.",
    rawServices: `Curated Premium Vintage Tees (90s, band tees, sports) - $35 to $75
Authentic Denim Jackets (Levi's, Wrangler, classic cuts) - Starts at $60
Retro Leather Jackets (handpicked racing & flight jackets) - $120+
Hand-selected Accessories (silver rings, vintage caps, belts) - $15 - $40
Locals Coupon: Show this poster for 10% off your entire purchase!`,
    description: "Trendy retro boutique menu. Generates a vibrant, high-contrast streetwear aesthetic."
  },
  {
    id: "multilingual-1",
    name: "💅 Viva La Nails (Bilingual)",
    businessName: "Viva Bella Nail Spa",
    businessType: "salon",
    language: "Bilingual (English/Spanish)",
    themeVibe: "minimalist",
    customObjective: "Highlight our organic non-toxic gel polishes. We serve both English and Spanish-speaking neighborhoods. Keep it chic and professional.",
    rawServices: `Organic Gel Manicure / Manicura Gel Orgánico - $38
Luxury Spa Pedicure / Pedicura de Lujo - $55
Quick Polish Change / Cambio de Esmalte Rápido - $18
Nail Art Design (Per Nail) / Diseño de Arte (Por uña) - Starts at $5 / Desde $5
Paraffin Smoothing Treatment / Tratamiento de Parafina Suave - $15`,
    description: "Chic bilingual salon menu. Generates clean side-by-side or translated bilingual poster copy."
  }
];
