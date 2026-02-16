const MENU_NAME_EN: Record<string, string> = {
  "Tatar z łososia": "Salmon tartare",
  "Tatar z tuńczyka": "Tuna tartare",
  "Azjatyckie ogóreczki": "Asian cucumber salad",
  "Koreańska kiszonka kim-chi": "Korean kimchi",
  "Fasolka edamame": "Edamame",
  "Sałatka z glonów wakame": "Wakame seaweed salad",
  "Azjatycki colesław z czerwonej kapusty":
    "Asian red cabbage coleslaw",
  "Goma wakame": "Goma wakame",
  "Poke Łosoś": "Poke Salmon",
  "Poke Krewetka": "Poke Shrimp",
  "Poke Tuńczyk": "Poke Tuna",
  "Box krewetkowy (8 szt.)": "Shrimp box (8 pcs)",
  "Box krewetkowy (12 szt.)": "Shrimp box (12 pcs)",
  "Pad Thai z tofu": "Pad Thai with tofu",
  "Pad Thai z krewetkami 16/20": "Pad Thai with shrimp 16/20",
  "Pad Thai z kurczakiem": "Pad Thai with chicken",
  "Zupa Miso z tofu": "Miso soup with tofu",
  "Zupa Miso z łososiem": "Miso soup with salmon",
  "Zupka Tom z krewetką": "Tom soup with shrimp",
  "Zupka Tom z kurczakiem": "Tom soup with chicken",
  "Zupka Tom z tofu": "Tom soup with tofu",
  "Hosomaki - Krewetka tempura": "Hosomaki - tempura shrimp",
  "Hosomaki - Łosoś pieczony": "Hosomaki - baked salmon",
  "Hosomaki - Węgorz": "Hosomaki - eel",
  "Hosomaki - Tuńczyk": "Hosomaki - tuna",
  "Hosomaki - Łosoś": "Hosomaki - salmon",
  "Hosomaki - Wege": "Hosomaki - veggie",
  "Futomaki/Datemaki - Krewetka tempura":
    "Futomaki/Datemaki - tempura shrimp",
  "Futomaki/Datemaki - Łosoś pieczony":
    "Futomaki/Datemaki - baked salmon",
  "Futomaki/Datemaki - Tuńczyk": "Futomaki/Datemaki - tuna",
  "Futomaki/Datemaki - Węgorz": "Futomaki/Datemaki - eel",
  "Futomaki/Datemaki - Tilapia": "Futomaki/Datemaki - tilapia",
  "Futomaki/Datemaki - Łosoś": "Futomaki/Datemaki - salmon",
  "Futomaki/Datemaki - Wege": "Futomaki/Datemaki - veggie",
  "California - Łosoś": "California - salmon",
  "California - Wege": "California - veggie",
  "California - Węgorz": "California - eel",
  "California - Tilapia": "California - tilapia",
  "California - Tuńczyk": "California - tuna",
  "California - Łosoś pieczony": "California - baked salmon",
  "California - Krewetka tempura": "California - tempura shrimp",
  "Nigiri - Węgorz": "Nigiri - eel",
  "Nigiri - Tuńczyk": "Nigiri - tuna",
  "Nigiri - Łosoś": "Nigiri - salmon",
  "Nigiri - Wege": "Nigiri - veggie",
  "Gunkan - Tatar łosoś": "Gunkan - salmon tartare",
  "Gunkan - Tatar tuńczyk": "Gunkan - tuna tartare",
};

const MENU_DESCRIPTION_EN: Record<string, string> = {
  "Bagietka, chips krewetkowy, awokado, ogórek, majonez japoński, ikra, szczypior, limonka (120 g).":
    "Breadstick, shrimp chips, avocado, cucumber, Japanese mayo, roe, spring onion, lime (120 g).",
  "Chrupiące ogórki w azjatyckiej zalewie.":
    "Crunchy cucumbers in an Asian marinade.",
  "Pikantna kiszonka koreańska.": "Spicy Korean kimchi.",
  "Fasolka edamame.": "Edamame beans.",
  "Sałatka z glonów wakame.": "Wakame seaweed salad.",
  "Colesław w azjatyckim stylu.": "Asian-style coleslaw.",
  "Wakame z sezamem.": "Wakame with sesame.",
  "Smażone wędzone tofu, awokado, ogórek, batat, oshinko, szczypior, sezam.":
    "Fried smoked tofu, avocado, cucumber, sweet potato, oshinko, spring onion, sesame.",
  "Surowy marynowany łosoś, awokado, ogórek, oshinko, goma wakame, szczypior, sezam.":
    "Raw marinated salmon, avocado, cucumber, oshinko, goma wakame, spring onion, sesame.",
  "Krewetki ebi w panko, edamame, awokado, mango, ogórek, kiełki fasoli mung, kolendra.":
    "Ebi shrimp in panko, edamame, avocado, mango, cucumber, mung bean sprouts, cilantro.",
  "Surowy marynowany tuńczyk, omlet tamago, ogórek, goma wakame, oshinko, prażony migdał, szczypior.":
    "Raw marinated tuna, tamago omelette, cucumber, goma wakame, oshinko, toasted almonds, spring onion.",
  "Krewetki black tiger w panko. Dodatki do wyboru: frytki z batata lub bagietka czosnkowa, colesław lub kiszonka z ogórków. Sosy: spicy majo + sweet chilli.":
    "Black tiger shrimp in panko. Choose sides: sweet potato fries or garlic bread, coleslaw or pickled cucumbers. Sauces: spicy mayo + sweet chili.",
  "Makaron ryżowy ze świeżymi warzywami, jajkiem i kiełkami fasoli mung.":
    "Rice noodles with fresh vegetables, egg and mung bean sprouts.",
  "Glony wakame, ryż, kiełki fasoli mung.":
    "Wakame seaweed, rice, mung bean sprouts.",
  "Mleczko kokosowe, trawa cytrynowa, cebula, makaron ryżowy i kiełki fasoli mung.":
    "Coconut milk, lemongrass, onion, rice noodles and mung bean sprouts.",
  "Mleczko kokosowe, trawa cytrynowa, cebula, makaron ryżowy i kiełki fasoli mung (50 g kurczaka).":
    "Coconut milk, lemongrass, onion, rice noodles and mung bean sprouts (50 g chicken).",
  "Mleczko kokosowe, trawa cytrynowa, cebula, makaron ryżowy i kiełki fasoli mung (40 g tofu).":
    "Coconut milk, lemongrass, onion, rice noodles and mung bean sprouts (40 g tofu).",
  "Rolka klasyczna.": "Classic roll.",
  "Nigiri klasyczne.": "Classic nigiri.",
  "Gunkan klasyczne.": "Classic gunkan.",
  "Datemaki z pieczonym łososiem i sosem mango (6 szt.), futomaki z krewetką w tempurze (6 szt.), california z tilapią w tempurze w sezamie (5 szt.), hosomaki z pieczonym łososiem - rolka w panko (8 szt.) + colesław azjatycki.":
    "Datemaki with baked salmon and mango sauce (6 pcs), futomaki with tempura shrimp (6 pcs), california with tempura tilapia in sesame (5 pcs), hosomaki with baked salmon - panko roll (8 pcs) + Asian coleslaw.",
  "Summer roll ebi (8 szt.), california z węgorzem w tempurze obkładana awokado (5 szt.), futomaki z tilapią w tempurze (6 szt.), futomaki z surimi i warzywami - rolka w panko (6 szt.), hosomaki z ogórkiem (4 szt.), hosomaki z oshinko (4 szt.) + azjatyckie ogóreczki.":
    "Summer roll ebi (8 pcs), california with tempura eel topped with avocado (5 pcs), futomaki with tempura tilapia (6 pcs), futomaki with surimi and vegetables - panko roll (6 pcs), hosomaki with cucumber (4 pcs), hosomaki with oshinko (4 pcs) + Asian cucumber salad.",
  "California krewetka w tempurze w sezamie (5 szt.), futomaki z batatem - rolka w migdale (6 szt.), hosomaki z oshinko - rolka w panko (4 szt.), hosomaki z kanpyo - rolka w panko (4 szt.) + fasolka edamame.":
    "California with tempura shrimp in sesame (5 pcs), futomaki with sweet potato - almond roll (6 pcs), hosomaki with oshinko - panko roll (4 pcs), hosomaki with kanpyo - panko roll (4 pcs) + edamame.",
  "California z tilapią w tempurze w sezamie (10 szt.), fuji special roll z tatarem z łososia (6 szt.), hosomaki z awokado - rolka w panko (8 szt.), futomaki z awokado i smażonym tofu - rolka w panko (6 szt.), futomaki z krewetką i surimi - rolka w tempurze (6 szt.) + colesław azjatycki.":
    "California with tempura tilapia in sesame (10 pcs), Fuji special roll with salmon tartare (6 pcs), hosomaki with avocado - panko roll (8 pcs), futomaki with avocado and fried tofu - panko roll (6 pcs), futomaki with shrimp and surimi - tempura roll (6 pcs) + Asian coleslaw.",
  "California z krewetką w tempurze obkładaną opalanym łososiem (5 szt.), california z krewetką w tempurze obkładana awokado (5 szt.), california z pieczonym łososiem w sezamie (5 szt.), fuji special roll z sałatką surimi - rolka w panko (6 szt.), hosomaki z pieczonym łososiem - rolka w migdale (8 szt.), futomaki z tatarem z tuńczyka - rolka w słoneczniku (6 szt.), futomaki z tatarem z łososia - rolka w tempurze (6 szt.) + goma wakame.":
    "California with tempura shrimp topped with flamed salmon (5 pcs), california with tempura shrimp topped with avocado (5 pcs), california with baked salmon in sesame (5 pcs), Fuji special roll with surimi salad - panko roll (6 pcs), hosomaki with baked salmon - almond roll (8 pcs), futomaki with tuna tartare - sunflower roll (6 pcs), futomaki with salmon tartare - tempura roll (6 pcs) + goma wakame.",
  "California z pieczonym łososiem w sezamie (5 szt.), futomaki z krewetką w tempurze obkładane łososiem (6 szt.), gunkan z tatarem z łososia (2 szt.) + fasolka edamame.":
    "California with baked salmon in sesame (5 pcs), futomaki with tempura shrimp topped with salmon (6 pcs), gunkan with salmon tartare (2 pcs) + edamame.",
  "California z awokado i warzywami obkładana tuńczykiem (5 szt.), futomaki z tilapią w tempurze i warzywami (6 szt.), hosomaki z łososiem - rolka w migdale (8 szt.), fuji special roll z sałatką surimi - rolka w panko (6 szt.), nigiri z krewetką gotowaną (2 szt.), gunkan z tatarem z łososia (2 szt.) + azjatyckie ogóreczki.":
    "California with avocado and vegetables topped with tuna (5 pcs), futomaki with tempura tilapia and vegetables (6 pcs), hosomaki with salmon - almond roll (8 pcs), Fuji special roll with surimi salad - panko roll (6 pcs), nigiri with cooked shrimp (2 pcs), gunkan with salmon tartare (2 pcs) + Asian cucumber salad.",
  "Summer roll ebi (8 szt.), futomaki z pieczonym łososiem i mango (6 szt.), california z warzywami obkładana łososiem (5 szt.), california z tilapią obkładana awokado (5 szt.), fuji special roll z tatarem z łososia - rolka w panko (6 szt.), hosomaki z oshinko (4 szt.), hosomaki z ogórkiem (4 szt.), nigiri z tamago (2 szt.) + goma wakame.":
    "Summer roll ebi (8 pcs), futomaki with baked salmon and mango (6 pcs), california with vegetables topped with salmon (5 pcs), california with tilapia topped with avocado (5 pcs), Fuji special roll with salmon tartare - panko roll (6 pcs), hosomaki with oshinko (4 pcs), hosomaki with cucumber (4 pcs), nigiri with tamago (2 pcs) + goma wakame.",
};

export const translateMenuName = (name: string) => MENU_NAME_EN[name] ?? name;

export const translateMenuDescription = (description: string) =>
  MENU_DESCRIPTION_EN[description] ?? description;

