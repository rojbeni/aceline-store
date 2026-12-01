import React, { Suspense } from "react"

import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import ProductTrustStrip from "@modules/products/components/product-trust-strip"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonProductRail from "@modules/skeletons/templates/skeleton-product-rail"
import Breadcrumbs from "@modules/common/components/breadcrumbs"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import { getLocale } from "@lib/data/locale-actions"
import { getTranslation } from "@lib/util/translations"

import ProductActionsWrapper from "./product-actions-wrapper"
import Carousel from "@modules/common/components/carousel"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate = async ({
  product,
  region,
  images,
}: ProductTemplateProps) => {
  if (!product || !product.id) {
    return notFound()
  }

  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)
  const category = product.categories?.[0]

  return (
    <>
      <div className="content-container pt-4 small:pt-6">
        <Breadcrumbs
          items={[
            { label: t("Home"), href: "/" },
            { label: t("Store"), href: "/store" },
            ...(category
              ? [{ label: category.name, href: `/categories/${category.handle}` }]
              : []),
            { label: product.title },
          ]}
        />
      </div>
      <div
        className="content-container grid grid-cols-1 gap-y-6 py-6 small:grid-cols-[minmax(0,600px)_minmax(0,420px)] small:justify-center small:items-start small:gap-x-10 medium:gap-x-16"
        data-testid="product-container"
      >
        <div className="block w-full relative">
          <Carousel
            images={images.map((img) => img.url!)}
            alt={product.title}
          />
        </div>

        <div className="flex flex-col small:sticky small:top-24 w-full gap-y-6">
          <ProductInfo product={product} />
          <Suspense
            fallback={
              <ProductActions
                disabled={true}
                product={product}
                region={region}
              />
            }
          >
            <ProductActionsWrapper id={product.id} region={region} />
          </Suspense>

          <ProductTrustStrip />

          <ProductTabs product={product} />
        </div>
      </div>
      <div
        className="border-t border-outline-variant"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonProductRail />}>
          <RelatedProducts product={product} region={region} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
