import { HttpTypes } from "@medusajs/types";

export const isSimpleProduct = (product: HttpTypes.StoreProduct): boolean => {
    // Nothing to choose: every option (if any) has a single value
    return (product.options ?? []).every((o) => (o.values?.length ?? 0) <= 1);
}