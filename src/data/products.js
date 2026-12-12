// Demo catalog: 10 products in each of 6 categories.
// Product images are built-in SVG illustrations (see productArt.js), so no internet is needed.
import { makeProductArt } from "./productArt";
import { photoLinks } from "./photoLinks";

// Real photos: drop image files into  src/assets/products/  (jpg, jpeg, png, webp, avif).
// The file name just needs to match the product name, e.g. "Paracetamol Tablets.png" or "paracetamol-tablets.jpg".
// Products without a photo automatically show the built-in illustration.
export const slugify = (name) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const photoFiles = import.meta.glob("../assets/products/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", { eager: true, query: "?url", import: "default" });
const photos = {};
Object.entries(photoFiles).forEach(([path, url]) => { photos[slugify(path.split("/").pop().replace(/\.[^.]+$/, ""))] = url; });

const groups = [
  { category: "Medicines", items: [
    ["Paracetamol Tablets","Pain & fever relief",49],["Antacid Chewable Tablets","Digestive care",85],["ORS Electrolyte Sachets","Hydration support",35],
    ["Antiseptic Liquid","First-aid essential",110],["Cough Lozenges","Throat comfort",65],["Saline Nasal Spray","Nasal care",125],
    ["Digital Fever Care Pack","Home health essential",199],["Adhesive Bandage Pack","First-aid essential",55],["Cooling Pain Relief Gel","External-use product",145],["Hand Sanitizer","Daily hygiene",79]
  ]},
  { category: "Vitamins & Supplements", items: [
    ["Vitamin C Tablets","Daily nutrition",199],["Vitamin D3 Capsules","Vitamin supplement",249],["Multivitamin Tablets","Daily wellness",299],
    ["Calcium Tablets","Mineral supplement",220],["Zinc Tablets","Mineral supplement",149],["Vitamin B-Complex","Vitamin supplement",179],
    ["Omega-3 Capsules","Nutrition supplement",399],["Iron Tablets","Iron supplement",159],["Electrolyte Powder","Hydration support",99],["Protein Nutrition Mix","Nutrition product",499]
  ]},
  { category: "Skin Care", items: [
    ["Daily Gentle Cleanser","Face cleansing",249],["Hydrating Moisturizer","Skin hydration",299],["SPF 50 Sunscreen","Sun protection",349],
    ["Aloe Vera Gel","Skin soothing",149],["Niacinamide Serum","Face serum",399],["Lip Care Balm","Lip care",99],
    ["Body Lotion","Daily moisturising",229],["Gentle Face Wash","Face cleansing",179],["Hand Cream","Hand care",129],["Micellar Cleansing Water","Makeup cleansing",279]
  ]},
  { category: "Hair Care", items: [
    ["Nourishing Shampoo","Hair cleansing",249],["Daily Conditioner","Hair conditioning",229],["Coconut Hair Oil","Hair nourishment",179],
    ["Anti-Dandruff Shampoo","Scalp care",299],["Hair Serum","Hair styling care",349],["Repair Hair Mask","Hair treatment",399],
    ["Gentle Baby Shampoo","Mild hair cleansing",199],["Wide Tooth Comb","Hair accessory",79],["Herbal Hair Wash","Hair cleansing",159],["Leave-in Conditioner","Hair conditioning",279]
  ]},
  { category: "Baby Care", items: [
    ["Baby Gentle Lotion","Baby skincare",249],["Soft Baby Wipes","Baby hygiene",99],["Baby Shampoo","Baby hair care",199],
    ["Baby Diaper Pack","Baby essentials",499],["Baby Massage Oil","Baby care",229],["Baby Wash","Gentle cleansing",179],
    ["Baby Powder","Baby skincare",149],["Diaper Rash Cream","Baby skincare",189],["Baby Feeding Bottle","Feeding essential",299],["Baby Cotton Buds","Baby hygiene",89]
  ]},
  { category: "Health Devices", items: [
    ["Digital Thermometer","Temperature monitoring",299],["Pulse Oximeter","Oxygen monitoring",899],["BP Monitor","Blood pressure monitor",1499],
    ["Glucometer Kit","Blood glucose monitoring",799],["Heating Pad","Personal comfort device",599],["Nebulizer Machine","Respiratory care device",1299],
    ["Weighing Scale","Body weight monitoring",999],["Steam Inhaler","Personal care device",499],["First Aid Kit","Home safety essential",399],["Pill Organizer","Medication organizer",149]
  ]}
];

export const categories = [
  { name: "Medicines", icon: "bi-capsule", tint: "mint", description: "Everyday pharmacy essentials" },
  { name: "Vitamins & Supplements", icon: "bi-heart-pulse", tint: "peach", description: "Support your daily wellness" },
  { name: "Skin Care", icon: "bi-droplet", tint: "lavender", description: "Care that feels like you" },
  { name: "Hair Care", icon: "bi-stars", tint: "cream", description: "Healthy hair, happy days" },
  { name: "Baby Care", icon: "bi-balloon-heart", tint: "pink", description: "Gentle care for little ones" },
  { name: "Health Devices", icon: "bi-activity", tint: "blue", description: "Everyday health monitoring" }
];

export const initialProducts = groups.flatMap((group, groupIndex) =>
  group.items.map((item, itemIndex) => {
    const id = `${groupIndex + 1}-${itemIndex + 1}`;
    return {
      id, name: item[0], category: group.category, description: item[1],
      price: item[2], stock: [0, 3, 12, 7, 18, 2, 9, 15, 5, 21][itemIndex],
      rating: [4.2, 4.5, 4.0, 4.7, 4.3][(itemIndex + groupIndex) % 5],
      reviews: 18 + itemIndex * 7 + groupIndex * 4,
      image: photos[slugify(item[0])] || photoLinks[slugify(item[0])] || makeProductArt(item[0], groupIndex, itemIndex),
      fallbackImage: makeProductArt(item[0], groupIndex, itemIndex),
      reviewText: [
        "Good quality and neatly packed. The product details were clear.",
        "Useful for everyday home care. Delivery experience was smooth.",
        "The packaging was nice and the product matched the description."
      ]
    };
  })
);

