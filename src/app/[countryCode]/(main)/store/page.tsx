import { Metadata } from "next"

import StoreTemplate from "@modules/store/templates"
import { listCategories } from "@lib/data/categories"
import { listProductGrid } from "@lib/data/products"
import { buildAlternates } from "@lib/util/seo"
import { SortOptions } from "@modules/store/components/sort"

type Params = {
  params: Promise<{
    countryCode: string
  }>
  searchParams: Promise<{
    sortBy?: SortOptions
    category?: string
    q?: string
  }>
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { countryCode } = await props.params

  return {
    title: "Tout le matériel de tennis d'occasion",
    description:
      "Parcourez toutes nos chaussures, sacs et vêtements de tennis d'occasion : authentifiés, inspectés et à petit prix sur Aceline Store, en Tunisie.",
    alternates: await buildAlternates(countryCode, "/store"),
  }
}

export default async function StorePage(props: Params) {
  const params = await props.params
  const { sortBy, category, q } = await props.searchParams
  const [categories, initialData] = await Promise.all([
    // Only the category filter chips need these; the default fields include
    // every product, which would be serialized into the page.
    listCategories({ fields: "id,name" }),
    // Match the client's first render, which reads category/q from the URL
    listProductGrid({
      countryCode: params.countryCode,
      sortBy,
      categoryId: category,
      q,
    }),
  ])

  return (
    <StoreTemplate
      countryCode={params.countryCode}
      sortBy={sortBy}
      categories={categories}
      initialData={initialData}
    />
  )
}
