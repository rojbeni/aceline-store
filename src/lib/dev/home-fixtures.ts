import { HttpTypes } from "@medusajs/types"

/**
 * Dev-only homepage datasets for stress-testing the layout (`?data=worst`).
 * Each fixture is derived from the real catalog so the shapes match what
 * Medusa returns; only the values are pushed to their realistic worst case.
 * Never imported outside a `NODE_ENV === "development"` branch.
 */
export const HOME_DATASETS = ["demo", "worst", "empty", "one", "huge"] as const
export type HomeDataset = (typeof HOME_DATASETS)[number]

export const isHomeDataset = (value?: string): value is HomeDataset =>
  !!value && (HOME_DATASETS as readonly string[]).includes(value)

type Fixture = {
  products: HttpTypes.StoreProduct[]
  categories: HttpTypes.StoreProductCategory[]
}

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

const withOption = (
  product: HttpTypes.StoreProduct,
  title: string,
  values: string[]
): HttpTypes.StoreProduct => {
  const others = (product.options ?? []).filter(
    (o) => o.title?.toLowerCase() !== title.toLowerCase()
  )
  return {
    ...product,
    options: [
      ...others,
      {
        id: `opt_${title}_${product.id}`,
        title,
        values: values.map((value, i) => ({
          id: `optval_${title}_${i}_${product.id}`,
          value,
        })),
      } as HttpTypes.StoreProductOption,
    ],
  }
}

/** Overrides the amount (and optionally a sale price) on every variant. */
const withPrice = (
  product: HttpTypes.StoreProduct,
  amount: number,
  originalAmount = amount
): HttpTypes.StoreProduct => ({
  ...product,
  variants: (product.variants ?? []).map((v) => {
    const current = (v as any).calculated_price
    return {
      ...v,
      calculated_price: current
        ? {
            ...current,
            calculated_amount: amount,
            original_amount: originalAmount,
            calculated_price: {
              ...current.calculated_price,
              price_list_type: originalAmount > amount ? "sale" : null,
            },
          }
        : current,
    }
  }),
})

const soldOut = (product: HttpTypes.StoreProduct): HttpTypes.StoreProduct => ({
  ...product,
  variants: (product.variants ?? []).map((v) => ({
    ...v,
    manage_inventory: true,
    allow_backorder: false,
    inventory_quantity: 0,
  })),
})

const inStock = (product: HttpTypes.StoreProduct): HttpTypes.StoreProduct => ({
  ...product,
  variants: (product.variants ?? []).map((v) => ({
    ...v,
    manage_inventory: true,
    allow_backorder: false,
    inventory_quantity: 1,
  })),
})

const EU_RUN = [
  "36", "36 2/3", "37 1/3", "38", "38 2/3", "39 1/3", "40", "40 2/3",
  "41 1/3", "42", "42 2/3", "43 1/3", "44", "44 2/3", "45 1/3", "46",
]

/**
 * One failure per card, spread across the first rows since those are on
 * screen (rail cards 1–4, hero tiles 1–3).
 */
const worstProducts = (base: HttpTypes.StoreProduct[]) => {
  const p = base.map(clone).map(inStock)
  const at = (i: number) => p[i % p.length]

  const rows: HttpTypes.StoreProduct[] = [
    // Long real-world title, long brand, long condition label, sale price
    withPrice(
      withOption(
        {
          ...at(0),
          title:
            "Asics Gel-Resolution 9 Clay Novak Djokovic Édition Limitée Roland-Garros 2023",
          metadata: { ...at(0).metadata, condition: "very_good" },
        },
        "Brand",
        ["Le Coq Sportif Performance"]
      ),
      1250,
      1890
    ),
    // Full Adidas-style size run on one card, fractional sizes
    withOption({ ...at(1), title: "Adidas Barricade" }, "Size", EU_RUN),
    // Arabic title, no brand, no photo
    withOption(
      {
        ...at(2),
        title: "حذاء تنس أسيكس جل ريزوليوشن",
        thumbnail: null,
        images: [],
        collection: null,
      },
      "Brand",
      []
    ),
    // Two-letter title, sold out
    soldOut({ ...at(3), title: "K1" }),
    // No price set in the region
    {
      ...at(4),
      title: "Head Sprint Pro 3.5",
      variants: (at(4).variants ?? []).map((v) => ({
        ...v,
        calculated_price: undefined,
      })) as any,
    },
    // Unbreakable model code, like_new chip
    {
      ...at(5),
      title: "Wilson-Rush-Pro-4.0-Clay-WRS329770U115-Black/White",
      metadata: { ...at(5).metadata, condition: "like_new" },
    },
    // Apparel sizes mixed in with shoe sizes, and a US size
    withOption({ ...at(6) }, "Size", ["XXL", "10.5 US", "44"]),
    ...p.slice(7),
  ]
  return rows
}

const worstCategories = (base: HttpTypes.StoreProductCategory[]) => {
  const [first] = base
  if (!first) return []
  const products = first.products ?? []
  const make = (
    name: string,
    count: number,
    withCover = true
  ): HttpTypes.StoreProductCategory => ({
    ...clone(first),
    id: `pcat_worst_${name}`,
    handle: first.handle,
    name,
    products: Array.from({ length: count }, (_, i) => ({
      ...products[i % Math.max(products.length, 1)],
      thumbnail: withCover ? products[i % products.length]?.thumbnail : null,
    })) as any,
  })
  return [
    make("Chaussures", 1284),
    make("Raquettes & cordages junior", 37),
    make("Sacs", 4, false),
    make("Textile", 9),
    make("Balles", 1),
    make("Grips & surgrips", 2),
    make("Accessoires et pièces de rechange", 3),
  ]
}

export const getHomeFixture = (
  dataset: HomeDataset,
  real: Fixture
): Fixture => {
  switch (dataset) {
    case "worst":
      return {
        products: worstProducts(real.products),
        categories: worstCategories(real.categories),
      }
    case "empty":
      return { products: [], categories: [] }
    case "one": {
      const product = inStock(clone(real.products[0]))
      const category = real.categories[0]
      return {
        products: product ? [product] : [],
        categories: category
          ? [{ ...category, products: product ? [product] : [] }]
          : [],
      }
    }
    case "huge":
      return {
        products: Array.from({ length: 300 }, (_, i) => ({
          ...clone(real.products[i % real.products.length]),
          id: `prod_huge_${i}`,
        })),
        categories: real.categories,
      }
    default:
      return real
  }
}
