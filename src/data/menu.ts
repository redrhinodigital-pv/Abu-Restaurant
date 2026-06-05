export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  isVeg: boolean;
  image: string;
  description: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES = [
  "BIRYANI",
  "MUGHALAI BIRYANI",
  "STARTERS",
  "VEG STARTERS",
  "NON VEG FRIED RICE",
  "SCHEZWAN NON VEG FRIED RICE",
  "VEG FRIED RICE",
  "SCHEZWAN VEG FRIED RICE",
  "NON VEG NOODLES",
  "SCHEZWAN NON VEG NOODLES",
  "VEG NOODLES",
  "SCHEZWAN VEG NOODLES",
  "VEG MAIN COURSE",
  "NON VEG MAIN COURSE",
  "TANDOORI",
  "KEBAB ITEMS",
  "NAAN ITEMS",
  "EVENING SPECIAL",
  "SHAWARMA SPECIAL"
] as const;

// Helper to generate an image based on an array of IDs and an index
export const getImg = (categoryArr: string[], index: number) => {
  const id = categoryArr[index % categoryArr.length];
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`;
};

export const categoryIds = {
  biryani: [
    "1563379926898-05f452556723", "1631515243349-e0cb75fb8d3a", "1589301760014-d929f3979adc", 
    "1585937421606-2d5440b8a1c8", "1633504581786-316c8002b1f9", "1606491956689-2ea866880c84"
  ],
  chicken: [
    "1604908176997-125f25cc6f3d", "1569058251-507f9ed0e051", "1610057099443-1de52b2b18aa", 
    "1626074961558-86d1ff5b2c7e", "1604908176997-125f25cc6f3d", "1598514982205-f36b96d1e8d4"
  ],
  veg: [
    "1546069901-ba6e22c08a47", "1565557612117-91da71a6ed2f", "1585937421606-2d5440b8a1c8",
    "1598428588506-69661413a1a1", "1592417817098-8fd3d9eb14a5", "1601050690597-df0568f70950"
  ],
  rice: [
    "1512058564366-18510fd2b15e", "1603133872878-684f686360bf", "1564834724105-9a8b730517fc",
    "1602881916960-721bc6cb0bfb", "1516684732162-798a0062be99"
  ],
  noodles: [
    "1569718212165-3a8278d50c1d", "1585032226651-7290c107f10b", "1612929633738-8fe44f73c9ee",
    "1552611052-33e04de081de", "1626804475297-41609ae08bce"
  ],
  tandoori: [
    "1628296582100-5e36e6bd0f66", "1598514982205-f36b96d1e8d4", "1555939594-58d7cb561ad1"
  ],
  kebab: [
    "1555939594-58d7cb561ad1", "1603360946369-dc90e58bf1af", "1599487071295-88899ebf4439"
  ],
  naan: [
    "1604152009509-a152813156ce", "1626074961558-86d1ff5b2c7e", "1668270141671-5079aab5f697"
  ],
  shawarma: [
    "1648937000732-c167727191bb", "1528735602780-2552fd46c7af", "1565299624946-b28f40a0ae38"
  ],
  meat: [
    "1604908176997-125f25cc6f3d", "1588168333981-161713c52e30", "1574484284002-9a6d4bc54e4a"
  ]
};

export const menuData: MenuItem[] = [
  // BIRYANI
  { id: "b1", name: "Chicken Biryani", price: 170, category: "BIRYANI", isVeg: false, image: "/ar-photo/chicken-biryani.png", description: "Authentic dum biryani with tender chicken pieces." },
  { id: "b2", name: "Mutton Biryani", price: 280, category: "BIRYANI", isVeg: false, image: "/ar-photo/mutton-biryani.png", description: "Rich and flavorful biryani with succulent mutton." },
  { id: "b3", name: "Fish Biryani", price: 250, category: "BIRYANI", isVeg: false, image: "/ar-photo/fish-biryani.png", description: "Aromatic basmati rice cooked with fresh fish." },
  { id: "b4", name: "Prawn Biryani", price: 250, category: "BIRYANI", isVeg: false, image: "/ar-photo/prawn-biryani.png", description: "Special prawn dum biryani with coastal spices." },
  { id: "b5", name: "Egg Biryani", price: 140, category: "BIRYANI", isVeg: false, image: "/ar-photo/egg-biryani.png", description: "Classic biryani topped with boiled eggs." },
  { id: "b6", name: "Plain / Khuska", price: 130, category: "BIRYANI", isVeg: true, image: "/ar-photo/plain-khuska.png", description: "Aromatic biryani rice without meat." },
  { id: "b7", name: "Kaadai Biryani", price: 210, category: "BIRYANI", isVeg: false, image: "/ar-photo/kaadai-biryani.png", description: "Delicate quail biryani with exotic spices." },
  { id: "b8", name: "Special Chicken Biryani", price: 200, category: "BIRYANI", isVeg: false, image: "/ar-photo/special-chicken-biryani.png", description: "Chef's special preparation of chicken biryani." },
  { id: "b9", name: "Hyderabadi Chicken Biryani", price: 250, category: "BIRYANI", isVeg: false, image: "/ar-photo/hyderabadi-chicken-biryani.png", description: "Spicy and tangy authentic Hyderabadi biryani." },

  // MUGHALAI BIRYANI
  { id: "mb1", name: "Chicken Mughlai Biryani", price: 250, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/chicken-mughlai-biryani.png", description: "Rich creamy biryani cooked in Mughlai style." },
  { id: "mb2", name: "Mutton Mughlai Biryani", price: 310, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/mutton-mughlai-biryani.png", description: "Luxurious mutton biryani with cashew and cream." },
  { id: "mb3", name: "Fish Mughlai Biryani", price: 280, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/fish-mughlai-biryani.png", description: "Rich Mughlai style biryani with fish." },
  { id: "mb4", name: "Prawn Mughlai Biryani", price: 280, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/prawn-mughlai-biryani.png", description: "Creamy Mughlai biryani with prawns." },
  { id: "mb5", name: "Kaada Mughlai Biryani", price: 280, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/kaadai-biryani.png", description: "Quail cooked in rich Mughlai biryani rice." },
  { id: "mb6", name: "Hyderabad Mughlai Biryani", price: 260, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/hyderabadi-chicken-biryani.png", description: "Fusion of spicy Hyderabadi and creamy Mughlai flavors." },
  { id: "mb7", name: "Ghee Rice with Chicken Masala", price: 160, category: "MUGHALAI BIRYANI", isVeg: false, image: "/ar-photo/ghee-rice-with-chicken-masala.png", description: "Aromatic ghee rice paired with spicy chicken gravy." },

  // STARTERS
  { id: "s1", name: "Chilli Chicken Dry/Gravy", price: 200, category: "STARTERS", isVeg: false, image: "/ar-photo/chilli-chicken-dry.png", description: "Spicy Indo-Chinese style chicken." },
  { id: "s2", name: "Pepper Chicken Dry/Gravy", price: 200, category: "STARTERS", isVeg: false, image: "/ar-photo/pepper-chicken-dry.png", description: "Chicken tossed with freshly ground black pepper." },
  { id: "s3", name: "Garlic Chicken Dry/Gravy", price: 200, category: "STARTERS", isVeg: false, image: "/ar-photo/garlic-chicken-dry.png", description: "Chicken infused with strong garlic flavors." },
  { id: "s4", name: "Ginger Chicken Dry/Gravy", price: 200, category: "STARTERS", isVeg: false, image: "/ar-photo/garlic-chicken-dry.png", description: "Chicken cooked with a prominent ginger flavor." },
  { id: "s5", name: "Special Lollipop", price: 200, category: "STARTERS", isVeg: false, image: "/ar-photo/chicken-lollipop.png", description: "Crispy fried chicken drumettes tossed in special sauce." },
  { id: "s6", name: "Chicken Manchurian", price: 200, category: "STARTERS", isVeg: false, image: "/ar-photo/chicken-manchurian.png", description: "Chicken pieces tossed in a sweet and savory Manchurian sauce." },
  { id: "s7", name: "Chicken 65", price: 170, category: "STARTERS", isVeg: false, image: "/ar-photo/chicken-65.png", description: "Deep-fried spicy chicken morsels." },
  { id: "s8", name: "Chicken Lollipop", price: 180, category: "STARTERS", isVeg: false, image: "/ar-photo/chicken-lollipop.png", description: "Classic crispy chicken drumettes." },
  { id: "s9", name: "Mutton Chukka Dry", price: 250, category: "STARTERS", isVeg: false, image: "/ar-photo/mutton-chukka-dry.png", description: "Spicy roasted dry mutton curry." },
  { id: "s10", name: "Mutton Fry", price: 250, category: "STARTERS", isVeg: false, image: "/ar-photo/mutton-fry.png", description: "Pan-fried spicy mutton pieces." },
  { id: "s11", name: "Kaada Fry", price: 220, category: "STARTERS", isVeg: false, image: "/ar-photo/mutton-fry.png", description: "Crispy fried quail marinated in spices." },
  { id: "s12", name: "Fish 65", price: 220, category: "STARTERS", isVeg: false, image: "/ar-photo/fish-fry.png", description: "Deep-fried spicy fish cubes." },
  { id: "s13", name: "Chilli Fish Dry", price: 220, category: "STARTERS", isVeg: false, image: "/ar-photo/fish-fry-alt.png", description: "Spicy Indo-Chinese fish fry." },
  { id: "s14", name: "Fish Fry", price: 230, category: "STARTERS", isVeg: false, image: "/ar-photo/fish-fry.png", description: "Tawa fried whole fish or fish slices." },
  { id: "s15", name: "Prawn 65", price: 220, category: "STARTERS", isVeg: false, image: "/ar-photo/prawn-65.png", description: "Crispy deep-fried prawns." },
  { id: "s16", name: "Prawn Pepper Fry", price: 230, category: "STARTERS", isVeg: false, image: "/ar-photo/prawn-pepper-fry.png", description: "Prawns roasted with black pepper and spices." },
  { id: "s17", name: "Leg Fry (1 pcs)", price: 100, category: "STARTERS", isVeg: false, image: "/ar-photo/leg-fry.png", description: "Deep-fried chicken leg piece." },
  { id: "s18", name: "Chicken Dry", price: 210, category: "STARTERS", isVeg: false, image: "/ar-photo/chicken-dry.png", description: "Spicy roasted dry chicken." },

  // VEG STARTERS
  { id: "vs1", name: "Gobi Manchurian Dry", price: 160, category: "VEG STARTERS", isVeg: true, image: "/ar-photo/gobi-manchurian-dry.png", description: "Crispy cauliflower florets in Manchurian sauce." },
  { id: "vs2", name: "Chilli Gobi Dry", price: 160, category: "VEG STARTERS", isVeg: true, image: "/ar-photo/chilli-gobi-dry.png", description: "Spicy Indo-Chinese cauliflower bites." },
  { id: "vs3", name: "Paneer Chilli Dry", price: 160, category: "VEG STARTERS", isVeg: true, image: "/ar-photo/paneer-chilli-dry.png", description: "Cottage cheese cubes tossed with chili and capsicum." },
  { id: "vs4", name: "Chilli Mushroom Dry", price: 160, category: "VEG STARTERS", isVeg: true, image: "/ar-photo/chilli-mushroom-dry.png", description: "Spicy pan-fried mushrooms." },
  { id: "vs5", name: "Gobi 65", price: 160, category: "VEG STARTERS", isVeg: true, image: "/ar-photo/gobi-65.png", description: "Deep-fried spicy cauliflower chunks." },
  { id: "vs6", name: "Paneer 65", price: 160, category: "VEG STARTERS", isVeg: true, image: "/ar-photo/paneer-65.png", description: "Crispy fried cottage cheese bites." },

  // NON VEG FRIED RICE
  { id: "nfr1", name: "Egg Fried Rice", price: 150, category: "NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/egg-fried-rice.png", description: "Classic wok-tossed egg fried rice." },
  { id: "nfr2", name: "Chicken Fried Rice", price: 160, category: "NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/chicken-fried-rice.png", description: "Fried rice with tender chicken chunks." },
  { id: "nfr3", name: "Mutton Fried Rice", price: 200, category: "NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/mutton-fried-rice.png", description: "Flavorful fried rice with cooked mutton." },
  { id: "nfr4", name: "Fish Fried Rice", price: 200, category: "NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/chicken-fried-rice.png", description: "Fried rice mixed with spicy fish bits." },
  { id: "nfr5", name: "Prawn Fried Rice", price: 200, category: "NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/prawn-fried-rice.png", description: "Wok-tossed rice with fresh prawns." },
  { id: "nfr6", name: "Mixed Fried Rice", price: 220, category: "NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/mixed-fried-rice.png", description: "Fried rice mixed with egg, chicken, mutton, and prawns." },

  // SCHEZWAN NON VEG FRIED RICE
  { id: "snfr1", name: "Egg Schezwan Fried Rice", price: 160, category: "SCHEZWAN NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/chicken-schezwan-fried-rice.png", description: "Spicy Schezwan sauce mixed with egg fried rice." },
  { id: "snfr2", name: "Chicken Schezwan Fried Rice", price: 170, category: "SCHEZWAN NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/chicken-schezwan-fried-rice.png", description: "Spicy Schezwan chicken fried rice." },
  { id: "snfr3", name: "Mutton Schezwan Fried Rice", price: 210, category: "SCHEZWAN NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/mutton-schezwan-fried-rice.png", description: "Spicy Schezwan mutton fried rice." },
  { id: "snfr4", name: "Fish Schezwan Fried Rice", price: 210, category: "SCHEZWAN NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/prawn-schezwan-fried-rice.png", description: "Spicy Schezwan fish fried rice." },
  { id: "snfr5", name: "Prawn Schezwan Fried Rice", price: 210, category: "SCHEZWAN NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/prawn-schezwan-fried-rice.png", description: "Spicy Schezwan prawn fried rice." },
  { id: "snfr6", name: "Mixed Schezwan Fried Rice", price: 240, category: "SCHEZWAN NON VEG FRIED RICE", isVeg: false, image: "/ar-photo/mixed-schezwan-fried-rice.png", description: "Spicy Schezwan mixed meats fried rice." },

  // VEG FRIED RICE
  { id: "vfr1", name: "Veg Fried Rice", price: 130, category: "VEG FRIED RICE", isVeg: true, image: "/ar-photo/veg-fried-rice.png", description: "Classic vegetable fried rice." },
  { id: "vfr2", name: "Paneer Fried Rice", price: 160, category: "VEG FRIED RICE", isVeg: true, image: "/ar-photo/paneer-fried-rice.png", description: "Fried rice with soft cottage cheese cubes." },
  { id: "vfr3", name: "Gobi Fried Rice", price: 160, category: "VEG FRIED RICE", isVeg: true, image: "/ar-photo/gobi-fried-rice.png", description: "Fried rice tossed with cauliflower bites." },
  { id: "vfr4", name: "Mushroom Fried Rice", price: 160, category: "VEG FRIED RICE", isVeg: true, image: "/ar-photo/mushroom-fried-rice.png", description: "Fried rice with button mushrooms." },
  { id: "vfr5", name: "Veg Mixed Fried Rice", price: 170, category: "VEG FRIED RICE", isVeg: true, image: "/ar-photo/veg-mixed-fried-rice.png", description: "Fried rice with a mix of veggies, paneer, and mushrooms." },

  // SCHEZWAN VEG FRIED RICE
  { id: "svfr1", name: "Veg Schezwan Rice", price: 150, category: "SCHEZWAN VEG FRIED RICE", isVeg: true, image: "/ar-photo/veg-schezwan-rice.png", description: "Spicy vegetable Schezwan rice." },
  { id: "svfr2", name: "Paneer Schezwan Rice", price: 180, category: "SCHEZWAN VEG FRIED RICE", isVeg: true, image: "/ar-photo/paneer-schezwan-rice.png", description: "Spicy cottage cheese Schezwan rice." },
  { id: "svfr3", name: "Gobi Schezwan Rice", price: 180, category: "SCHEZWAN VEG FRIED RICE", isVeg: true, image: "/ar-photo/gobi-schezwan-rice.png", description: "Spicy cauliflower Schezwan rice." },
  { id: "svfr4", name: "Mushroom Schezwan Rice", price: 180, category: "SCHEZWAN VEG FRIED RICE", isVeg: true, image: "/ar-photo/mushroom-schezwan-rice.png", description: "Spicy mushroom Schezwan rice." },
  { id: "svfr5", name: "Veg Mixed Schezwan Rice", price: 190, category: "SCHEZWAN VEG FRIED RICE", isVeg: true, image: "/ar-photo/veg-mixed-schezwan-rice.png", description: "Spicy mixed veg Schezwan rice." },

  // NON VEG NOODLES
  { id: "nvn1", name: "Egg Noodles", price: 150, category: "NON VEG NOODLES", isVeg: false, image: "/ar-photo/egg-noodles.png", description: "Wok-tossed noodles with scrambled eggs." },
  { id: "nvn2", name: "Chicken Noodles", price: 160, category: "NON VEG NOODLES", isVeg: false, image: "/ar-photo/chicken-noodles.png", description: "Classic chicken noodles." },
  { id: "nvn3", name: "Mutton Noodles", price: 200, category: "NON VEG NOODLES", isVeg: false, image: "/ar-photo/mutton-noodles.png", description: "Noodles mixed with flavorful mutton chunks." },
  { id: "nvn4", name: "Prawn Noodles", price: 200, category: "NON VEG NOODLES", isVeg: false, image: "/ar-photo/prawn-noodles.png", description: "Noodles with fresh prawns." },
  { id: "nvn5", name: "Fish Noodles", price: 200, category: "NON VEG NOODLES", isVeg: false, image: "/ar-photo/fish-noodles.png", description: "Noodles tossed with fried fish bits." },
  { id: "nvn6", name: "Mixed Noodles", price: 220, category: "NON VEG NOODLES", isVeg: false, image: "/ar-photo/chicken-noodles.png", description: "Loaded noodles with egg, chicken, mutton, and prawn." },

  // SCHEZWAN NON VEG NOODLES
  { id: "snvn1", name: "Egg Schezwan Noodles", price: 160, category: "SCHEZWAN NON VEG NOODLES", isVeg: false, image: "/ar-photo/egg-schezwan-noodles.png", description: "Spicy egg noodles in Schezwan sauce." },
  { id: "snvn2", name: "Chicken Schezwan Noodles", price: 170, category: "SCHEZWAN NON VEG NOODLES", isVeg: false, image: "/ar-photo/chicken-schezwan-noodles.png", description: "Spicy chicken noodles in Schezwan sauce." },
  { id: "snvn3", name: "Mutton Schezwan Noodles", price: 210, category: "SCHEZWAN NON VEG NOODLES", isVeg: false, image: "/ar-photo/mutton-schezwan-noodles.png", description: "Spicy mutton noodles in Schezwan sauce." },
  { id: "snvn4", name: "Fish Schezwan Noodles", price: 210, category: "SCHEZWAN NON VEG NOODLES", isVeg: false, image: "/ar-photo/fish-schezwan-noodles.png", description: "Spicy fish noodles in Schezwan sauce." },
  { id: "snvn5", name: "Prawn Schezwan Noodles", price: 210, category: "SCHEZWAN NON VEG NOODLES", isVeg: false, image: "/ar-photo/prawn-schezwan-noodles.png", description: "Spicy prawn noodles in Schezwan sauce." },
  { id: "snvn6", name: "Mixed Schezwan Noodles", price: 240, category: "SCHEZWAN NON VEG NOODLES", isVeg: false, image: "/ar-photo/mixed-schezwan-noodles.png", description: "Spicy mixed meat noodles in Schezwan sauce." },

  // VEG NOODLES
  { id: "vn1", name: "Veg Noodles", price: 130, category: "VEG NOODLES", isVeg: true, image: "/ar-photo/veg-noodles.png", description: "Classic vegetable noodles." },
  { id: "vn2", name: "Paneer Noodles", price: 160, category: "VEG NOODLES", isVeg: true, image: "/ar-photo/paneer-noodles.png", description: "Noodles tossed with cottage cheese cubes." },
  { id: "vn3", name: "Gobi Noodles", price: 160, category: "VEG NOODLES", isVeg: true, image: "/ar-photo/gobi-noodles.png", description: "Noodles with crispy cauliflower." },
  { id: "vn4", name: "Mushroom Noodles", price: 160, category: "VEG NOODLES", isVeg: true, image: "/ar-photo/mushroom-noodles.png", description: "Noodles mixed with button mushrooms." },
  { id: "vn5", name: "Veg Mix Noodles", price: 170, category: "VEG NOODLES", isVeg: true, image: "/ar-photo/veg-mix-noodles.png", description: "Loaded vegetarian noodles." },

  // SCHEZWAN VEG NOODLES
  { id: "svn1", name: "Veg Schezwan Noodles", price: 150, category: "SCHEZWAN VEG NOODLES", isVeg: true, image: "/ar-photo/veg-schezwan-noodles.png", description: "Spicy vegetable Schezwan noodles." },
  { id: "svn2", name: "Gobi Schezwan Noodles", price: 180, category: "SCHEZWAN VEG NOODLES", isVeg: true, image: "/ar-photo/gobi-schezwan-noodles.png", description: "Spicy cauliflower Schezwan noodles." },
  { id: "svn3", name: "Paneer Schezwan Noodles", price: 180, category: "SCHEZWAN VEG NOODLES", isVeg: true, image: "/ar-photo/paneer-schezwan-noodles.png", description: "Spicy cottage cheese Schezwan noodles." },
  { id: "svn4", name: "Mushroom Schezwan Noodles", price: 180, category: "SCHEZWAN VEG NOODLES", isVeg: true, image: "/ar-photo/mushroom-schezwan-noodles.png", description: "Spicy mushroom Schezwan noodles." },
  { id: "svn5", name: "Veg Mix Schezwan", price: 190, category: "SCHEZWAN VEG NOODLES", isVeg: true, image: "/ar-photo/veg-mix-schezwan-noodles.png", description: "Spicy loaded vegetarian Schezwan noodles." },

  // VEG MAIN COURSE
  { id: "vmc1", name: "Paneer Manchurian Gravy", price: 180, category: "VEG MAIN COURSE", isVeg: true, image: "/ar-photo/paneer-manchurian-gravy.png", description: "Cottage cheese in Chinese style gravy." },
  { id: "vmc2", name: "Mushroom Manchurian Gravy", price: 180, category: "VEG MAIN COURSE", isVeg: true, image: "/ar-photo/mushroom-manchurian-gravy.png", description: "Mushrooms in Chinese style gravy." },
  { id: "vmc3", name: "Paneer Butter Masala", price: 190, category: "VEG MAIN COURSE", isVeg: true, image: "/ar-photo/paneer-butter-masala.png", description: "Rich and creamy tomato-based cottage cheese curry." },
  { id: "vmc4", name: "Mushroom Masala", price: 180, category: "VEG MAIN COURSE", isVeg: true, image: "/ar-photo/mushroom-masala.png", description: "Spicy mushroom curry." },
  { id: "vmc5", name: "Gobi Masala", price: 180, category: "VEG MAIN COURSE", isVeg: true, image: "/ar-photo/gobi-masala.png", description: "Spicy cauliflower curry." },
  { id: "vmc6", name: "Kadai Masala", price: 200, category: "VEG MAIN COURSE", isVeg: true, image: "/ar-photo/kadai-masala.png", description: "Mixed veggies cooked with bell peppers and whole spices." },

  // NON VEG MAIN COURSE
  { id: "nvmc1", name: "Chicken Masala", price: 190, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chicken-masala.png", description: "Classic spicy chicken curry." },
  { id: "nvmc2", name: "Pepper Chicken Masala", price: 210, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/pepper-chicken-masala.png", description: "Chicken curry with strong black pepper flavor." },
  { id: "nvmc3", name: "Garlic Chicken Masala", price: 220, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/garlic-chicken-masala.png", description: "Chicken curry with distinct garlic notes." },
  { id: "nvmc4", name: "Ginger Chicken Masala", price: 220, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/ginger-chicken-masala.png", description: "Chicken curry with ginger flavor." },
  { id: "nvmc5", name: "Chettinad Chicken Gravy", price: 210, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chettinad-chicken-gravy.png", description: "Spicy and aromatic South Indian Chettinad chicken." },
  { id: "nvmc6", name: "Chilli Chicken Gravy", price: 200, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chilli-chicken-gravy.png", description: "Indo-Chinese style spicy chicken gravy." },
  { id: "nvmc7", name: "Butter Chicken Masala", price: 240, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/butter-chicken-masala.png", description: "Creamy and rich tomato-based chicken curry." },
  { id: "nvmc8", name: "Mutton Pepper Masala", price: 250, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/mutton-pepper-masala.png", description: "Mutton curry with heavy black pepper flavor." },
  { id: "nvmc9", name: "Mutton Masala", price: 250, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/mutton-masala.png", description: "Classic spicy mutton curry." },
  { id: "nvmc10", name: "Chettinad Mutton Curry", price: 250, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chettinad-mutton-curry.png", description: "Spicy Chettinad style mutton." },
  { id: "nvmc11", name: "Chettinad Mutton Masala", price: 250, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chettinad-mutton-masala.png", description: "Rich Chettinad mutton masala." },
  { id: "nvmc12", name: "Fish Pepper Masala", price: 230, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/fish-pepper-masala.png", description: "Spicy pepper fish gravy." },
  { id: "nvmc13", name: "Fish Masala", price: 230, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/fish-masala.png", description: "Classic spicy fish curry." },
  { id: "nvmc14", name: "Prawn Masala", price: 230, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/prawn-masala.png", description: "Classic spicy prawn curry." },
  { id: "nvmc15", name: "Prawn Pepper Masala", price: 230, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/prawn-pepper-masala.png", description: "Prawn curry with black pepper flavor." },
  { id: "nvmc16", name: "Kaada Masala", price: 230, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/mutton-masala.png", description: "Spicy quail curry." },
  { id: "nvmc17", name: "Egg Masala", price: 150, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/egg-masala.png", description: "Boiled eggs in a rich spicy tomato onion gravy." },
  { id: "nvmc18", name: "Chicken Fry", price: 230, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chicken-fry.png", description: "Spicy pan-roasted chicken." },
  { id: "nvmc19", name: "Chicken Manchurian Dry", price: 210, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chicken-manchurian-dry.png", description: "Indo-Chinese dry chicken starter/side." },
  { id: "nvmc20", name: "Chicken 65 Boneless", price: 220, category: "NON VEG MAIN COURSE", isVeg: false, image: "/ar-photo/chicken-65-boneless.png", description: "Boneless version of the classic Chicken 65." },

  // TANDOORI
  { id: "t1", name: "Grilled Chicken Full", price: 450, category: "TANDOORI", isVeg: false, image: "/ar-photo/grilled-chicken-full.png", description: "Whole chicken marinated and grilled to perfection." },
  { id: "t2", name: "Grilled Chicken Half", price: 240, category: "TANDOORI", isVeg: false, image: "/ar-photo/grilled-chicken-half.png", description: "Half chicken marinated and grilled." },
  { id: "t3", name: "Grilled Chicken Quarter", price: 150, category: "TANDOORI", isVeg: false, image: "/ar-photo/grilled-chicken-quarter.png", description: "Quarter chicken marinated and grilled." },
  { id: "t4", name: "Tandoori Chicken Full", price: 450, category: "TANDOORI", isVeg: false, image: "/ar-photo/tandoori-chicken-full.png", description: "Whole chicken roasted in a traditional clay oven." },
  { id: "t5", name: "Tandoori Chicken Half", price: 240, category: "TANDOORI", isVeg: false, image: "/ar-photo/tandoori-chicken-half.png", description: "Half chicken roasted in a traditional clay oven." },
  { id: "t6", name: "Tandoori Chicken Quarter", price: 150, category: "TANDOORI", isVeg: false, image: "/ar-photo/tandoori-chicken-quarter.png", description: "Quarter chicken roasted in a traditional clay oven." },

  // KEBAB ITEMS
  { id: "k1", name: "Reshmi Kebab", price: 200, category: "KEBAB ITEMS", isVeg: false, image: "/ar-photo/reshmi-kebab.png", description: "Silky textured, mildly spiced chicken kebabs." },
  { id: "k2", name: "Malai Kebab", price: 200, category: "KEBAB ITEMS", isVeg: false, image: "/ar-photo/malai-kebab.png", description: "Creamy and mildly spiced chicken kebabs." },
  { id: "k3", name: "Hariyali Kebab", price: 200, category: "KEBAB ITEMS", isVeg: false, image: "/ar-photo/hariyali-kebab.png", description: "Chicken kebabs marinated in green herbs." },
  { id: "k4", name: "Tandoori Kebab", price: 200, category: "KEBAB ITEMS", isVeg: false, image: "/ar-photo/tandoori-kebab.png", description: "Classic spicy tandoori chicken kebabs." },
  { id: "k5", name: "Kali Mirchi Kebab", price: 200, category: "KEBAB ITEMS", isVeg: false, image: "/ar-photo/kali-mirchi-kebab.png", description: "Chicken kebabs spiced with black pepper." },
  { id: "k6", name: "Pepper Kebab", price: 200, category: "KEBAB ITEMS", isVeg: false, image: "/ar-photo/pepper-kebab.png", description: "Peppery and spicy chicken kebabs." },

  // NAAN ITEMS
  { id: "n1", name: "Plain Naan", price: 50, category: "NAAN ITEMS", isVeg: true, image: "/ar-photo/plain-naan.png", description: "Traditional soft Indian flatbread." },
  { id: "n2", name: "Butter Naan", price: 60, category: "NAAN ITEMS", isVeg: true, image: "/ar-photo/butter-naan.png", description: "Soft flatbread brushed with butter." },
  { id: "n3", name: "Butter Roti", price: 60, category: "NAAN ITEMS", isVeg: true, image: "/ar-photo/butter-roti.png", description: "Whole wheat flatbread brushed with butter." },
  { id: "n4", name: "Garlic Naan", price: 70, category: "NAAN ITEMS", isVeg: true, image: "/ar-photo/garlic-naan.png", description: "Flatbread topped with minced garlic and butter." },
  { id: "n5", name: "Cheese Naan", price: 80, category: "NAAN ITEMS", isVeg: true, image: "/ar-photo/cheese-naan.png", description: "Flatbread stuffed with melted cheese." },

  // EVENING SPECIAL
  { id: "es1", name: "Parotta (2 pcs)", price: 50, category: "EVENING SPECIAL", isVeg: true, image: "/ar-photo/parotta.png", description: "Flaky layered South Indian flatbread." },
  { id: "es2", name: "Chappathy (2 pcs)", price: 50, category: "EVENING SPECIAL", isVeg: true, image: "/ar-photo/chappathy.png", description: "Soft whole wheat flatbread." },
  { id: "es3", name: "Egg Ceylon Parotta", price: 150, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/parotta.png", description: "Stuffed parotta with egg." },
  { id: "es4", name: "Chicken Ceylon Parotta", price: 190, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/chicken-kothu-parotta.png", description: "Stuffed parotta with spiced chicken." },
  { id: "es5", name: "Mutton Ceylon Parotta", price: 220, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/mutton-kothu-parotta.png", description: "Stuffed parotta with spiced mutton." },
  { id: "es6", name: "Prawn Ceylon Parotta", price: 220, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/prawn-kothu-parotta.png", description: "Stuffed parotta with spiced prawns." },
  { id: "es7", name: "Kothu Parotta", price: 160, category: "EVENING SPECIAL", isVeg: true, image: "/ar-photo/kothu-parotta.png", description: "Minced parotta tossed with spices." },
  { id: "es8", name: "Chicken Kothu Parotta", price: 170, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/chicken-kothu-parotta.png", description: "Minced parotta tossed with chicken and spices." },
  { id: "es9", name: "Mutton Kothu Parotta", price: 200, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/mutton-kothu-parotta.png", description: "Minced parotta tossed with mutton and spices." },
  { id: "es10", name: "Prawn Kothu Parotta", price: 200, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/prawn-kothu-parotta.png", description: "Minced parotta tossed with prawns and spices." },
  { id: "es11", name: "Egg Veechu", price: 100, category: "EVENING SPECIAL", isVeg: false, image: "/ar-photo/parotta.png", description: "Thin folded parotta with egg." },
  { id: "es12", name: "Plain Veechu", price: 90, category: "EVENING SPECIAL", isVeg: true, image: "/ar-photo/parotta.png", description: "Thin folded parotta." },
  { id: "es13", name: "Phulka (2 pcs)", price: 110, category: "EVENING SPECIAL", isVeg: true, image: "/ar-photo/phulka.png", description: "Soft, puffed Indian flatbread." },

  // SHAWARMA SPECIAL
  { id: "ss1", name: "Shawarma Roll", price: 110, category: "SHAWARMA SPECIAL", isVeg: false, image: "/ar-photo/shawarma-roll.png", description: "Classic grilled chicken wrapped in pita." },
  { id: "ss2", name: "Shawarma Plate", price: 150, category: "SHAWARMA SPECIAL", isVeg: false, image: "/ar-photo/shawarma-plate.png", description: "Deconstructed shawarma served on a plate." },
  { id: "ss3", name: "Special Shawarma Plate", price: 180, category: "SHAWARMA SPECIAL", isVeg: false, image: "/ar-photo/special-shawarma-plate.png", description: "Large shawarma plate with extra meat and fries." },
  { id: "ss4", name: "Shawarma Special Roll", price: 130, category: "SHAWARMA SPECIAL", isVeg: false, image: "/ar-photo/shawarma-special-roll.png", description: "Special loaded shawarma roll." }
];
