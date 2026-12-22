import { CategoryTile, JournalArticle, Product, ProductCategory } from '../types';

export const EDITORIAL_IMAGES = {
  heroCake:
    'https://lh3.googleusercontent.com/aida/ALJJyrDV2q3oa60CE4Qz6PnjU1Z7Fv61Pbvqsf8Q547Eq6GgQSqkDnfopLJxlSWD8pFuhsInkRx0QK-s5KFXRuKFN52yHxMtBsLl86eNv9guw3-tLXgs5G6fsjWx-17F34YFGqX5YTofL_l52MBhDBebgk2gSfumjMoVe4sGeSlqV4E9p16X2TUv4tTaaFlKnAkpk9icZfby0-93xZ4rskZ5U8LD8hD4gC6Wej26GC5QU18En5yz_yOPK5crwJPGJLwX',
  storyKitchen:
    'https://lh3.googleusercontent.com/aida/ALJJyrBsdyeRf6ujGsHqtpnNS7V9cskArerqWcV6bqgVyXpYueQ3F_1ptgg0QiMZurGd1n2hcb12WCJlieG68oG_8xUNsvK9Bt_nTnBHUZtrl5XZ4B25vKDvd1zTC-TZACUoJZZg-dBz7EVbR7s63mEvOKOqhL0wSO7KB9IoHwsP5auAokS_A6X-DmWz6AwJv0Ko_BK5-56Uc1LnjDds-ppFOr4ffqyGqCv-FvR2cIOTz2lJu_Lm47ArUznO457jt4xbeg',
  signatureEntremet:
    'https://lh3.googleusercontent.com/aida/ALJJyrB1clMT-VXDqQZaJ2P9RY4JpS2hfXoqp_N7uEkk0lgmLFNIynSnLlndvifURWUpIvz8ZCkib46n8Yoy3yqthZn17D0j-DUnpWh0Ss47gNWqwKBZ_Ot2ohzVKgC2oovnEm1EYDkDaB0dgUuA4dBV_ZjdBIDdE68sgBBaIQsNht3LXQwfwt6YuTH-jdPAY_-8QOmQP6dak2O7O3dgvdECdJJW6MPbfCHEXXtPb7XPfkQV5Na7QBoyioN4Ym2P7A',
  blogChocolate:
    'https://lh3.googleusercontent.com/aida/ALJJyrDd_y8hwRET-2AwahFYspa0el69Ds0udDKtw3L_OrhnNmWWr-pIS3vsjAfy5McABgiqqEoCca9Sfztm6ImRYuM7ClDVoT4IEEJzI0ag9-6e77d3mdERMZiVL4oLKCUyS8Z4eSX4frO0_ijnKZPTrKddJ7Tq075pYx8uzoPAumivjLy0hSrg_HK6Cee-O6gqKAnxKoUjv_788bujMq0wjhHNVD1_DCi59jokouRXBlS99igQbT7HsmYs-ELzhVvztyiUVQ',
  blogBrownie:
    'https://lh3.googleusercontent.com/aida/ALJJyrDD-hTo1eQb1RHCCen1e7bmFShKHrIHk5TbsKOZrAZc_TdbfSS4y0BcvnpX0dfDu0eXE8fjbWQ3tsyeZo4ONfV4LVrBcVxraRayqqbhdi-8Iq0ifE4YnFTK3YbMs54gbfQzVlEU9depqS6pCYAvSkCEppx6CxmELqHRWYGa_Hxa-cU7YZ35i0S14TvKkXU9jR32wTDI9M9clMIhr5hD6k-EzNB6g1z1W2_CBdAM8iTxKC4M3im8RvnEaGFQgBUbwA',
  blogCelebration:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3g6vEaSwdFb8os71Tav1nlksN4X7o3LZlM1vsZd27tOOjdcjCIxhXLQLSXn4GNChHM590PhnSSwdRA-AHbaFTLEGhvYG9B0C6xwsf5SlQbs2e8N7cKdpPPsNU8y6z_OvEEkTgW2O4BYWDnVNCMf8foy0mXpFGkKju8V05le_uO5AYrX-QcCQ32d-ZBBeO7aJ8Dbz5iAxzn3H3kA_0xM0eE_Yg-sTuSz83FiaO4GD9fUsn6O2eG8FZWuiiAEogVm4',
} as const;

export const FEATURED_CATEGORIES: CategoryTile[] = [
  { id: 'Cakes', label: 'Cakes', iconName: 'cake' },
  { id: 'Cupcakes', label: 'Cupcakes', iconName: 'cupcake' },
  { id: 'Brownies', label: 'Brownies', iconName: 'brownie' },
  { id: 'Pastries', label: 'Pastries', iconName: 'pastry' },
  { id: 'Cookies', label: 'Cookies', iconName: 'cookie' },
  { id: 'Donuts', label: 'Donuts', iconName: 'donut' },
  { id: 'Cheesecakes', label: 'Cheesecakes', iconName: 'cheesecake' },
  { id: 'Chocolates', label: 'Chocolates', iconName: 'chocolate' },
  { id: 'Breads', label: 'Breads', iconName: 'bread' },
  { id: 'Desserts', label: 'Desserts', iconName: 'dessert' },
  { id: 'Beverages', label: 'Beverages', iconName: 'beverage' },
  { id: 'Hampers', label: 'Celebration Hampers', iconName: 'hamper' },
];

export const MENU_FILTER_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Cakes',
  'Pastries',
  'Brownies',
  'Cookies',
  'Cupcakes',
  'Donuts',
  'Cheesecakes',
  'Chocolates',
  'Breads',
  'Desserts',
  'Beverages',
  'Hampers',
];

export const CATALOGUE: Product[] = [
  {
    id: 'belgian-truffle',
    name: 'Belgian Chocolate Truffle Cake',
    category: 'Cakes',
    price: 1250,
    popularity: 99,
    eggless: true,
    isBestSeller: true,
    featuredLabel: '#1 Best Seller',
    desc: 'Velvety 70% dark chocolate ganache layered over moist Dutch-cocoa sponge.',
    ingredients:
      'Key Ingredients: 70% Belgian Couverture, Cultured Butter, Dutch Cocoa, Fresh Cream. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCi-2yv1UXgvIW7U2Kv3p_vhGO8qZeyDZB955Mshn5L6p6gWH6TMug2qouT4KtVkM6d1DVb9RvScWzL0V9Imqb0IdOajzE589TUUzAqWk0e7-lg9GaOlVm64_XRbYy-VrD1Bhic6gGtDbI67HM7_gIAdNf5MiZ7kjpNW9pNWOwZbxKpQ58aoh5kBjcIDThBTN-9BXPmBmoHTqCWlYFknKMQjBW6PxuimKEPRtOaQqqWSvnWKBFBAN2wccgkvl6LhBpXrA',
  },
  {
    id: 'red-velvet-cheesecake',
    name: 'Red Velvet Cheesecake',
    category: 'Cheesecakes',
    price: 980,
    popularity: 95,
    eggless: true,
    isBestSeller: true,
    desc: 'Crimson cocoa velvet sponge crowned with whipped Madagascar vanilla cream cheese.',
    ingredients:
      'Key Ingredients: Cream Cheese, Cocoa, Cultured Buttermilk, Vanilla Bean. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCe8RtGHKOJJQldXok86pO47Sx0HerpsSVUau1OerCaaHMuasnjAZyA6bSzD8_AdnjkgIYK3qSWm-f6cejv88b4qr6W6xNBrM0dnkERNwC8aCmthSjfiAzJuECKIMxrDOURq-S68yA49HGZXF7OzM6gS8Er7QL1xUK5tmYtjFT3-KdNiCY7JPWTs16jemThOSAe4s4Tpne8zMuvpcHLnGiu2E6jcYZneIhpLGWqMGjZwYUyuYFRMJeqbtN4WA',
  },
  {
    id: 'choc-fudge-brownie',
    name: 'Chocolate Fudge Brownie',
    category: 'Brownies',
    price: 240,
    popularity: 98,
    eggless: true,
    isBestSeller: true,
    desc: 'Crackly-top dark chocolate brownie with a molten fudge centre and sea salt.',
    ingredients:
      'Key Ingredients: Dark Chocolate, Browned Butter, Raw Cane Sugar, Sea Salt. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDGYlz7dCQy-9Qq_rJ0gijHsuQOtCbOyASOwdq4wqJRAXIU3uX08MiN34i574M0OlzxlfDexrLcdLtdyxVqiibFMqJbLiahQnQzsX2_kolK0LCnWZQXc2heQt4xRkElvnpgTUWD3AV4lL0hei0an08ob3Nu6jXSSomawOrmXZGbZPulhxosALNhckd09gT_fOoz3p5_uVkzoTkkh3M3CjFNZ5hRRV8ebYS4TcCiC0Uafgd7Emu3rv40DOBPxI6gwvM',
  },
  {
    id: 'raspberry-dark-choc',
    name: 'Raspberry Dark Chocolate Cake',
    category: 'Cakes',
    price: 1450,
    popularity: 96,
    eggless: false,
    isBestSeller: true,
    desc: 'Intense dark chocolate sponge layered with house-simmered ruby raspberry compote.',
    ingredients:
      'Key Ingredients: Fresh Raspberries, 70% Dark Chocolate, Cocoa Sponge, Berry Compote. Allergens: Dairy, Gluten, Egg.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAZcE9bDDObZjFvtpK-aka91a7zuHxZ_0DqoCL4TQv75mHZaQ_5MWHtpjEZFsf-L8oHg5O0z5NOP6hHnlq2AOMuIZNHTpMeJwEWZrAcVyArAuz8RbUE2a5Nbfp_gRgB7S_HBGzWx1qCM0wKwmXrgWQEMeP0XW8cS1-J4b7iptI82QMsgeb1zLGIJWA2WHxr8f9m9SvWTrLiBbgntPhg-0uxxuiUxVMQLNKdfhOMTfw4B01Y066BLhhbBZkc62fmPWR5Fm4TV04',
  },
  {
    id: 'lotus-biscoff-cheesecake',
    name: 'Lotus Biscoff Cheesecake',
    category: 'Cheesecakes',
    price: 1120,
    popularity: 93,
    eggless: true,
    isBestSeller: true,
    desc: 'Baked spiced-caramel cheesecake finished with warm Biscoff spread and cookie crumble.',
    ingredients:
      'Key Ingredients: Speculoos Biscuits, Cream Cheese, Caramelized Spread. Allergens: Dairy, Gluten, Soy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrACqkYgRsDSOwrfTVGkACrqHTJKuy8vmzHuxbXN1GPiO8eCV2k7c_dP0warY8f6CH4u1wPQaIYpxCtT2dqvcdXMpye6TsIlHQgWBzZv9s3ml4v9Or8j8gDpn7YtPs5eJeiB5PjBaGYkvP1OUJHTi4a8ICR8TPA4tqOIzBfmAd7-emNq79QG79XrjibU2qDMOvxCstHxzuvuJmNK1qNKn8RjJHCq1uTmUpJ-NCyzmTHa8FjBK46sE3l_aEam5FV1rdi04CvF3g',
  },
  {
    id: 'classic-butter-croissant',
    name: 'Classic Butter Croissant',
    category: 'Pastries',
    price: 195,
    popularity: 92,
    eggless: true,
    isBestSeller: true,
    desc: '27-layer laminated French-butter pastry baked to a crisp, golden honeycomb.',
    ingredients:
      'Key Ingredients: Cultured Normandy-Style Butter, Stone-Ground Flour, Milk. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC8RXZ3oO9GnoCryUFS3vvtCXgR7Tn9UkbPRN9fqq0JVDGLLNr3wQD8G7UhAq0kpvNmtK-Fuc7jryRLSYEnYCENB0omZgUbcwZLPvKCxbXXmP701-1pBTchUMkVOjl87rw6qY94MkMFdGbLr7-rXTEBh46cVgqCnSVgVRYHX-2-lk5JDrExVdsaN29ev1ppAvg71I4TP060Bsof1AinUX6io4zc7Lr0VYO7ERkzXHukzIeZ3PZbB9MJqrY93me42gp0woU',
  },
  {
    id: 'choc-chip-cookies',
    name: 'Chocolate Chip Cookies (Box of 4)',
    category: 'Cookies',
    price: 320,
    popularity: 91,
    eggless: true,
    isBestSeller: true,
    desc: 'Thick bakery cookies studded with melted dark chocolate chunks and sea salt.',
    ingredients:
      'Key Ingredients: Brown Butter, Dark Chocolate Chunks, Demerara Sugar. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC3jQrJ5vjfFhxb0Qs7O10sb186uxzmcBX_3HPwbz_nJzOaycTqNQOMj6iU3ZsaN0KoEWkByqRc8BLw3sZkygLGVqKSxZJcb3ydgTePQT5dm4FV-A_JEYVgCedvLKg0j-s0XpVjpkKOhgOB7AS48lQdfJkIUja9kxAb58ncSY8bHXFzYtTzkf1ujcflSEJ6sKihhD0nJjWipEuVbyaZPruAXzo0WwVjdIiLXSYuO9XVl-Kp4XdGqB0G7N96lvSTHGUd8k_y',
  },
  {
    id: 'strawberry-cupcake',
    name: 'Strawberry Velvet Cupcake',
    category: 'Cupcakes',
    price: 180,
    popularity: 90,
    eggless: true,
    isBestSeller: true,
    desc: 'Fluffy vanilla bean sponge topped with whipped fresh strawberry buttercream.',
    ingredients:
      'Key Ingredients: Fresh Strawberries, Madagascar Vanilla, Cultured Butter. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFEvbGUSrWNRMmvipboEq23gZfQ_4M1qMhS16Gkq88QZoRTP9i_hx3_5wZOFlq0w09nmDww5oSj43L7KGhhC4dPyzukEElWWEUAMem9sRyQYExsW42vSTR0tngT0dAGR-UkxJe_qgmfgvHW-ALodQ3YzEgSh9ATRJFS-tQHLW5HEfM-QswOoXg9wCx6_Ql263qmEcfbzPVg5KxRNoaaa7k-zZT9usE2VJdzjIOFYZPigbrZUm-C5z3Ne2Z7F8scUWYyTZ-xA',
  },
  {
    id: 'ruby-noir-entremet',
    name: 'Ruby Noir Signature Entremet',
    category: 'Cakes',
    price: 1650,
    popularity: 94,
    eggless: false,
    featuredLabel: "Chef's Signature",
    desc: 'Mirror-glazed berry mousse dome over crisp hazelnut praline feuilletine.',
    ingredients:
      'Key Ingredients: Raspberry Puree, Dark Couverture, Hazelnut Praline. Allergens: Dairy, Nuts, Egg.',
    image: EDITORIAL_IMAGES.signatureEntremet,
  },
  {
    id: 'walnut-espresso-brownie',
    name: 'Roasted Walnut Espresso Brownie',
    category: 'Brownies',
    price: 270,
    popularity: 87,
    eggless: true,
    desc: 'Rich espresso-infused fudge brownie studded with toasted Kashmir walnuts.',
    ingredients:
      'Key Ingredients: Dark Chocolate, Arabica Espresso, Walnuts, Butter. Allergens: Dairy, Gluten, Tree Nuts.',
    image: EDITORIAL_IMAGES.blogBrownie,
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'Pastries',
    price: 230,
    popularity: 89,
    eggless: true,
    desc: 'Flaky croissant dough wrapped around two batons of 70% dark chocolate.',
    ingredients:
      'Key Ingredients: Cultured Butter, Dark Chocolate Batons, Flour. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC8RXZ3oO9GnoCryUFS3vvtCXgR7Tn9UkbPRN9fqq0JVDGLLNr3wQD8G7UhAq0kpvNmtK-Fuc7jryRLSYEnYCENB0omZgUbcwZLPvKCxbXXmP701-1pBTchUMkVOjl87rw6qY94MkMFdGbLr7-rXTEBh46cVgqCnSVgVRYHX-2-lk5JDrExVdsaN29ev1ppAvg71I4TP060Bsof1AinUX6io4zc7Lr0VYO7ERkzXHukzIeZ3PZbB9MJqrY93me42gp0woU',
  },
  {
    id: 'double-cocoa-cookie',
    name: 'Double Cocoa Sea Salt Cookies',
    category: 'Cookies',
    price: 340,
    popularity: 84,
    eggless: true,
    desc: 'Fudgy Dutch-cocoa cookies folded with white and dark chocolate chips.',
    ingredients:
      'Key Ingredients: Dutch Cocoa, White & Dark Couverture, Butter. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC3jQrJ5vjfFhxb0Qs7O10sb186uxzmcBX_3HPwbz_nJzOaycTqNQOMj6iU3ZsaN0KoEWkByqRc8BLw3sZkygLGVqKSxZJcb3ydgTePQT5dm4FV-A_JEYVgCedvLKg0j-s0XpVjpkKOhgOB7AS48lQdfJkIUja9kxAb58ncSY8bHXFzYtTzkf1ujcflSEJ6sKihhD0nJjWipEuVbyaZPruAXzo0WwVjdIiLXSYuO9XVl-Kp4XdGqB0G7N96lvSTHGUd8k_y',
  },
  {
    id: 'salted-caramel-cupcake',
    name: 'Salted Caramel Cocoa Cupcake',
    category: 'Cupcakes',
    price: 190,
    popularity: 85,
    eggless: true,
    desc: 'Dark cocoa cupcake filled with liquid caramel and caramelised frosting.',
    ingredients:
      'Key Ingredients: Cocoa, Sea Salt Caramel, Whipped Cream. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFEvbGUSrWNRMmvipboEq23gZfQ_4M1qMhS16Gkq88QZoRTP9i_hx3_5wZOFlq0w09nmDww5oSj43L7KGhhC4dPyzukEElWWEUAMem9sRyQYExsW42vSTR0tngT0dAGR-UkxJe_qgmfgvHW-ALodQ3YzEgSh9ATRJFS-tQHLW5HEfM-QswOoXg9wCx6_Ql263qmEcfbzPVg5KxRNoaaa7k-zZT9usE2VJdzjIOFYZPigbrZUm-C5z3Ne2Z7F8scUWYyTZ-xA',
  },
  {
    id: 'dark-glaze-donut',
    name: 'Belgian Ganache Brioche Donut',
    category: 'Donuts',
    price: 175,
    popularity: 88,
    eggless: true,
    desc: 'Pillow-soft brioche ring dipped in glossy dark chocolate and pistachios.',
    ingredients:
      'Key Ingredients: Brioche Dough, Belgian Chocolate, Pistachios. Allergens: Dairy, Gluten, Nuts.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBP8pQlD_Vhy1k17WlgHErhWeoGTylF-ELr1ZpXiEB6zU3jmeeQ8wHez4OlLyM2upDL8a4fKBH1fn1E829Z9_Ydm2cktD8K52qfrxir1vWqlXiBPIVmGnn6bLNHIZNzbuIF2utauE8EML3s6HAO6oYLkFrbHVqLkIurahAm0VMH3AH4lm1CN2URKl0UVWUYAe8l0FnUasiutlWWQynz3Z3N872FLzZSQY-qzkeHgJR55odAXSrj9wAWdLlpN5QZgw',
  },
  {
    id: 'raspberry-pistachio-donut',
    name: 'Raspberry Rose Glazed Donut',
    category: 'Donuts',
    price: 185,
    popularity: 83,
    eggless: true,
    desc: 'Hand-glazed berry icing finished with crushed Iranian pistachios.',
    ingredients:
      'Key Ingredients: Brioche Dough, Fresh Raspberry Glaze, Pistachios. Allergens: Dairy, Gluten, Nuts.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBP8pQlD_Vhy1k17WlgHErhWeoGTylF-ELr1ZpXiEB6zU3jmeeQ8wHez4OlLyM2upDL8a4fKBH1fn1E829Z9_Ydm2cktD8K52qfrxir1vWqlXiBPIVmGnn6bLNHIZNzbuIF2utauE8EML3s6HAO6oYLkFrbHVqLkIurahAm0VMH3AH4lm1CN2URKl0UVWUYAe8l0FnUasiutlWWQynz3Z3N872FLzZSQY-qzkeHgJR55odAXSrj9wAWdLlpN5QZgw',
  },
  {
    id: 'artisan-truffle-box',
    name: 'Artisan Cocoa Truffle Box (12 pcs)',
    category: 'Chocolates',
    price: 890,
    popularity: 86,
    eggless: true,
    desc: 'Hand-rolled dark ganache truffles dusted in bittersweet cocoa and espresso.',
    ingredients:
      'Key Ingredients: 70% Dark Couverture, Fresh Cream, Cocoa Powder. Allergens: Dairy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBCEQ5f1mlPA1C08SBEm1nrjOnCG8jM1evRnzHIufHghvZyL_MKfx5OoPsoEqkdVWBYX6-96kvC-5K8fHgfNRvvndpwMrE-0Yuz0QNVsbhxgO8GQ52Pv6JKbeUDxX0b0k103CJukVvBMCn1RzkfTbEkNm3zIGeS5T7KkL7qGKwPbq5bcvKQyQfFFzbEE9zo6lWAApbBT3QUPCWuU8YrqMqNbi5QrkoHvbbqAg26teiDy-EkWSZSfm0c2hUEmvUfaDbLDA8',
  },
  {
    id: 'hazelnut-praline-bonbons',
    name: 'Hazelnut Praline Bonbons (9 pcs)',
    category: 'Chocolates',
    price: 780,
    popularity: 81,
    eggless: true,
    desc: 'Crisp chocolate shells filled with silky roasted Piedmont hazelnut praline.',
    ingredients:
      'Key Ingredients: Roasted Hazelnuts, Milk & Dark Chocolate. Allergens: Dairy, Tree Nuts.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBCEQ5f1mlPA1C08SBEm1nrjOnCG8jM1evRnzHIufHghvZyL_MKfx5OoPsoEqkdVWBYX6-96kvC-5K8fHgfNRvvndpwMrE-0Yuz0QNVsbhxgO8GQ52Pv6JKbeUDxX0b0k103CJukVvBMCn1RzkfTbEkNm3zIGeS5T7KkL7qGKwPbq5bcvKQyQfFFzbEE9zo6lWAApbBT3QUPCWuU8YrqMqNbi5QrkoHvbbqAg26teiDy-EkWSZSfm0c2hUEmvUfaDbLDA8',
  },
  {
    id: 'country-sourdough',
    name: '36-Hour Country Sourdough Boule',
    category: 'Breads',
    price: 290,
    popularity: 85,
    eggless: true,
    desc: 'Naturally leavened artisan boule with caramelized crust and open crumb.',
    ingredients:
      'Key Ingredients: Organic Stone-Ground Wheat, Sea Salt, Wild Levain. Allergens: Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrALBpDfxCsM_fq2G1WR2idIjuaTfmNbrMQJzqITWxKFJWxLAlAilVsQ1vyDHj4oPkQz-3QbgjCh_2lK3y6fTGXjND4-0IaqXIYt8gnKhTFOm9O-YA49OKneysrR5UIrOPp1sBkXc5UD3RHX_J80AeMH2PUmnnXtiAYI6Eo_h3Of3y5C5OdnBvtazrleHsrJMfq57xlAALT-xAgZUCSllsBghgSO3tKme_QLcqfYQJ-Gg-9yDJyFE3zthgXttlnj1v2t',
  },
  {
    id: 'french-brioche-loaf',
    name: 'Golden Butter Brioche Loaf',
    category: 'Breads',
    price: 310,
    popularity: 82,
    eggless: false,
    desc: 'Featherlight, rich French brioche loaf ideal for weekend French toast.',
    ingredients:
      'Key Ingredients: Cultured Butter, Free-Range Eggs, Flour, Milk. Allergens: Dairy, Gluten, Egg.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrALBpDfxCsM_fq2G1WR2idIjuaTfmNbrMQJzqITWxKFJWxLAlAilVsQ1vyDHj4oPkQz-3QbgjCh_2lK3y6fTGXjND4-0IaqXIYt8gnKhTFOm9O-YA49OKneysrR5UIrOPp1sBkXc5UD3RHX_J80AeMH2PUmnnXtiAYI6Eo_h3Of3y5C5OdnBvtazrleHsrJMfq57xlAALT-xAgZUCSllsBghgSO3tKme_QLcqfYQJ-Gg-9yDJyFE3zthgXttlnj1v2t',
  },
  {
    id: 'espresso-tiramisu-jar',
    name: 'Classic Espresso Tiramisu Jar',
    category: 'Desserts',
    price: 360,
    popularity: 94,
    eggless: true,
    desc: 'House-baked savoiardi soaked in Arabica espresso with mascarpone cream.',
    ingredients:
      'Key Ingredients: Mascarpone, Espresso, Savoiardi, Cocoa. Allergens: Dairy, Gluten.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAIml0YqUDmB_j09NxXN7_Nm9GVhe_-MUpI7nbQsiYYkvEUmpywXmq81VekXpKJiP5E4nKK71SLde8qB1HcYzzirzpQ76sf2pWYkzCPJ8RBupmzmsjGRP03QxpGXem86SM2y5Wm76nMdfjGsnuw2JsMheSmq-dTzYb03IfE-tUxfHfcESPZqB4h0Vvp6qw8YQB7G7KM_VNTDHsMKhzX2MFv-qHTcUCuwekdR1CylCWRMiZU2oD9k4xIw3Pe3ZhD',
  },
  {
    id: 'berry-panna-cotta',
    name: 'Vanilla Bean Berry Jar',
    category: 'Desserts',
    price: 320,
    popularity: 80,
    eggless: true,
    desc: 'Silky Madagascar vanilla cream layered with tart cherry-raspberry compote.',
    ingredients:
      'Key Ingredients: Fresh Cream, Vanilla Bean, Mixed Berries. Allergens: Dairy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAIml0YqUDmB_j09NxXN7_Nm9GVhe_-MUpI7nbQsiYYkvEUmpywXmq81VekXpKJiP5E4nKK71SLde8qB1HcYzzirzpQ76sf2pWYkzCPJ8RBupmzmsjGRP03QxpGXem86SM2y5Wm76nMdfjGsnuw2JsMheSmq-dTzYb03IfE-tUxfHfcESPZqB4h0Vvp6qw8YQB7G7KM_VNTDHsMKhzX2MFv-qHTcUCuwekdR1CylCWRMiZU2oD9k4xIw3Pe3ZhD',
  },
  {
    id: 'belgian-iced-mocha',
    name: 'Belgian Dark Chocolate Iced Mocha',
    category: 'Beverages',
    price: 260,
    popularity: 88,
    eggless: true,
    desc: 'Double-shot house espresso shaken with melted dark chocolate and cold milk.',
    ingredients:
      'Key Ingredients: Single-Origin Espresso, 70% Dark Chocolate, Milk. Allergens: Dairy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCi7ryGIsvSPLbX2GqQJCL0Abdvqk03uOc6EBmVZvKWtak3GlqqsImwf9XBbyuSjej0h-Gkn9VuCUTh_MLwEWSJT883dz6UzeKu3hJUTkWt4JKpI1t9Djx4Ny35wGiCLfdvvNnNDp8zj-7xdsy2Yvr6fSelb8mukZiLBGvW_ZXvCNKwkGy0h-xcGmyT1esqbZEwnzVVTk-4T9gmgqpHU8c9L0ay_Aj68X2p6xR0AJnlufTR3EtuZghf-BN_p0A',
  },
  {
    id: 'spiced-hot-chocolate',
    name: 'Velvet Spiced Hot Chocolate',
    category: 'Beverages',
    price: 250,
    popularity: 86,
    eggless: true,
    desc: 'Thick European-style melted couverture hot chocolate with cinnamon warmth.',
    ingredients:
      'Key Ingredients: Belgian Couverture, Fresh Cream, Cinnamon. Allergens: Dairy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCi7ryGIsvSPLbX2GqQJCL0Abdvqk03uOc6EBmVZvKWtak3GlqqsImwf9XBbyuSjej0h-Gkn9VuCUTh_MLwEWSJT883dz6UzeKu3hJUTkWt4JKpI1t9Djx4Ny35wGiCLfdvvNnNDp8zj-7xdsy2Yvr6fSelb8mukZiLBGvW_ZXvCNKwkGy0h-xcGmyT1esqbZEwnzVVTk-4T9gmgqpHU8c9L0ay_Aj68X2p6xR0AJnlufTR3EtuZghf-BN_p0A',
  },
  {
    id: 'grand-celebration-hamper',
    name: 'Grand Celebration Gift Hamper',
    category: 'Hampers',
    price: 2450,
    popularity: 97,
    eggless: true,
    featuredLabel: 'Gift Favorite',
    desc: 'Signature burgundy ribbon box with brownies, cookies, truffles, and mini cake.',
    ingredients:
      'Key Ingredients: Assorted Eggless Brownies, Cookies, Truffles, Mini Cake. Allergens: Dairy, Gluten, Nuts.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBlS0HTdAiPaOf2Nr2o84QJEq3eflVkxJHjLOLoZhFht9x1tT7TbUkUIGklzU99dtCBNfkvvmNZAF6V_BdNDDtQsYvUcyRUKvQrnsh8icR9WKozgNTfGrR_XNOkFB2AVS9BIke6E0rdxMpisqbOyaI3MfMHu-pr9Mg6sX7Fa2fsX-S54WsoHTPfV0I-pC0WqH_ESW5K-yGaa8R6PFE0rjWZMLpgOZoRX-4qznRHxaZC2PXIfDXr6f35RDCDPdJsxKlv6P43zQ',
  },
];

export const BEST_SELLERS: Product[] = CATALOGUE.filter((p) => p.isBestSeller);

export const FEATURED_PICKS: Product[] = [
  CATALOGUE.find((p) => p.id === 'belgian-truffle')!,
  CATALOGUE.find((p) => p.id === 'ruby-noir-entremet')!,
  CATALOGUE.find((p) => p.id === 'grand-celebration-hamper')!,
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'chocolate-desserts',
    slug: '5-desserts-every-chocolate-lover-must-try',
    category: 'Dessert Stories',
    date: 'Dec 12, 2026',
    isoDate: '2026-12-12',
    readTime: '4 min read',
    title: '5 Desserts Every Chocolate Lover Must Try',
    seoTitle: '5 Chocolate Desserts to Try | Crumb & Co.',
    seoDescription:
      'Discover five must-try chocolate desserts from Crumb & Co., from velvety Belgian truffle cake to raspberry dark chocolate layers and truffles.',
    keywords: [
      'chocolate desserts',
      'Belgian chocolate truffle cake',
      'raspberry dark chocolate cake',
      'artisan bakery journal',
    ],
    excerpt:
      'From velvety Belgian truffle ganache to tart raspberry dark chocolate layers, explore our five most-ordered cocoa creations.',
    image: EDITORIAL_IMAGES.blogChocolate,
    imageAlt: 'Five artisan chocolate desserts arranged on warm cream linen',
    author: 'Chef Aarav Mehta',
    body: [
      'Great chocolate desserts are rarely about sweetness alone. At Crumb & Co., we build every cocoa recipe around contrast: the bitter snap of 70% single-origin Belgian couverture balanced against silky cultured cream, bright fruit acidity, or a whisper of flaky sea salt.',
      'Our Belgian Chocolate Truffle Cake remains the undisputed favourite for good reason. Warm ganache is emulsified slowly in small copper bowls before being swept between three plush layers of Dutch-process cocoa sponge. It is completely eggless, yet cuts with the dense, satin richness of a classic European torte.',
      'If you love fruit with cocoa, our Raspberry Dark Chocolate Cake pairs deep roasted chocolate notes with house-simmered ruby berry compote. The gentle tartness lifts every bite, making it a favourite for dinner parties and anniversary tables.',
      'For moments that call for drama, the Ruby Noir Signature Entremet layers mirror-glazed berry mousse over crisp hazelnut praline feuilletine. Each forkful moves from glossy glaze to airy mousse to delicate crunch.',
      'Finally, round out your tasting box with our Roasted Walnut Espresso Brownie and our hand-rolled Artisan Cocoa Truffle Box. Together, these five creations showcase the full range of our pastry kitchen—from fudgy everyday comfort to celebration centrepieces.',
    ],
    chefTip:
      'Bring refrigerated chocolate cakes to cool room temperature for 25 minutes before slicing—dip your knife in warm water and wipe dry between cuts for bakery-clean layers.',
  },
  {
    id: 'perfect-brownie',
    slug: 'art-of-baking-the-perfect-brownie',
    category: 'Baking Tips',
    date: 'Dec 05, 2026',
    isoDate: '2026-12-05',
    readTime: '5 min read',
    title: 'The Art of Baking the Perfect Brownie',
    seoTitle: 'Baking the Perfect Brownie | Crumb & Co.',
    seoDescription:
      'Learn how browned butter, dissolved sugar, and exact oven timing create a glossy crackly top and rich fudgy centre in every brownie batch.',
    keywords: [
      'perfect fudge brownie',
      'how to bake brownies',
      'crackly brownie top',
      'bakery baking tips',
    ],
    excerpt:
      'Learn how browned butter, whipped sugar, and exact oven timing create that signature crackly top and fudgy centre.',
    image: EDITORIAL_IMAGES.blogBrownie,
    imageAlt: 'Freshly baked dark chocolate fudge brownies cooling on a brass rack',
    author: 'Chef Meera Rao',
    body: [
      'The difference between a cakey square and a truly unforgettable fudge brownie lives in two quiet decisions: how patiently you dissolve your sugar and how early you pull the tray from the oven. Over-baking by even four minutes turns a molten heart dry and crumbly.',
      'At Crumb & Co., every batch begins by browning cultured butter gently until the milk solids turn golden and smell deeply toasted and nutty. We then pour that warm butter straight over finely chopped 70% dark chocolate so the couverture melts smoothly without scorching delicate aromatics.',
      'A pinch of freshly brewed Arabica espresso and flaky sea salt amplify the roasted cocoa without making the batter taste strongly of coffee. If you prefer texture, toasted Kashmir walnuts fold in beautifully at the very end alongside minimal sifted flour.',
      'The iconic paper-thin shiny crust comes from whisking sugar thoroughly so it forms a fine meringue-like skin as soon as the batter meets steady oven heat. Resist the urge to open the oven door during the first twenty minutes while that delicate surface sets.',
      'We pull every tray the moment the outer edges firm up while the centre still carries a gentle wobble. Residual heat finishes cooking the interior cleanly on the rack, giving you dense ribbons of fudge in every square.',
    ],
    chefTip:
      'Chill baked brownies overnight before slicing. Cooling sets the cocoa butter cleanly and concentrates both the espresso and toasted-butter notes.',
  },
  {
    id: 'celebration-cake',
    slug: 'how-to-choose-the-perfect-celebration-cake',
    category: 'Celebrations',
    date: 'Nov 28, 2026',
    isoDate: '2026-11-28',
    readTime: '3 min read',
    title: 'How to Choose the Perfect Celebration Cake',
    seoTitle: 'Choosing a Celebration Cake | Crumb & Co.',
    seoDescription:
      'Match sponge flavours, guest counts, and eggless cake options with our practical guide to ordering birthday and milestone celebration cakes.',
    keywords: [
      'celebration cake guide',
      'eggless birthday cakes',
      'cake portion sizing',
      'Crumb and Co cakes',
    ],
    excerpt:
      'A practical guide to matching sponge flavours, guest counts, and eggless options for birthdays and milestone gatherings.',
    image: EDITORIAL_IMAGES.blogCelebration,
    imageAlt: 'Two-tier celebration cake adorned with fresh berries and cream frosting',
    author: 'Chef Aarav Mehta',
    body: [
      'Choosing a centrepiece cake starts with the table and time of day around it. For daytime garden brunches, bridal showers, and family birthdays, bright profiles like Strawberry Velvet or Red Velvet Cheesecake feel light, fragrant, and welcoming after a generous meal.',
      'For evening milestones, candlelit anniversaries, or dinner parties served with coffee, lean into deeper, richer flavours such as Belgian Chocolate Truffle, Lotus Biscoff Cheesecake, or our mirror-glazed Ruby Noir Signature Entremet.',
      'Portion planning keeps hosting stress-free. As a reliable rule of thumb, allow 100g to 125g per guest for rich truffle cakes or baked cheesecakes. A classic 1kg cake comfortably serves eight to ten generous slices, while gatherings of twenty or more shine with two complementary flavours side by side.',
      'Dietary inclusivity matters on every celebration table. Almost every cake, brownie, and cheesecake on our menu is clearly marked Eggless so everyone can share the exact same dessert without settling for a separate slice.',
      'When transporting your cake home, place the box flat on the vehicle floor rather than a tilted car seat, keep air conditioning running lightly, and refrigerate promptly until thirty minutes before serving.',
    ],
    chefTip:
      'Pair one rich dark chocolate cake with a lighter fruit tart or box of assorted cookies when hosting 12 or more guests with mixed tastes.',
  },
];
