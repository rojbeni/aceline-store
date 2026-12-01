import { Metadata } from "next"
import { Suspense } from "react"

import FeaturedProducts from "@modules/home/components/featured-products"
import { listCollections } from "@lib/data/collections"
import { listCategories } from "@lib/data/categories"
import { getRegion } from "@lib/data/regions"
import { SortOptions } from "@modules/store/components/sort"
import Hero from "@modules/home/components/hero"
import TrustStrip from "@modules/home/components/trust-strip"
import CategoryTiles from "@modules/home/components/category-tiles"
import SizeLinks from "@modules/home/components/size-links"
import NewArrivals from "@modules/home/components/new-arrivals"
import SkeletonProductRail from "@modules/skeletons/templates/skeleton-product-rail"
import JsonLd from "@modules/common/components/json-ld"
import { buildAlternates, DEFAULT_DESCRIPTION, SITE_NAME } from "@lib/util/seo"
import { getSiteJsonLd } from "@lib/util/structured-data"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params

  return {
    title: {
      absolute: `${SITE_NAME} | Matériel de tennis d'occasion en Tunisie`,
    },
    description: DEFAULT_DESCRIPTION,
    alternates: await buildAlternates(countryCode),
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
    category?: string
  }>
}) {
  const params = await props.params
  const { countryCode } = params
  const region = await getRegion(countryCode)
  if (!region) {
    return null
  }
  const [{ collections }, categories] = await Promise.all([
    listCollections({ fields: "id, handle, title" }),
    listCategories().catch(() => []),
  ])
  const topLevelCategories = categories.filter((c) => !c.parent_category)

  return (
    <>
      <JsonLd data={getSiteJsonLd(countryCode)} />
      <Hero region={region} categories={topLevelCategories} />
      <TrustStrip />
      <CategoryTiles categories={topLevelCategories} />
      <Suspense fallback={null}>
        <SizeLinks region={region} />
      </Suspense>

      <Suspense fallback={<SkeletonProductRail />}>
        <NewArrivals region={region} />
      </Suspense>
      {collections?.length > 0 && (
        <ul className="flex flex-col">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      )}
    </>
  )
}


