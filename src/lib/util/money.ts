import { isEmpty } from "./isEmpty"

type ConvertToLocaleParams = {
  amount: number
  currency_code: string
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  locale?: string
}

export const convertToLocale = ({
  amount,
  currency_code,
  minimumFractionDigits,
  maximumFractionDigits,
  locale = "en-US",
}: ConvertToLocaleParams) => {
  // Tunisian dinars: Intl renders "TND 150.000" (3-digit millimes), which
  // reads as 150 thousand. Shoppers write "150 DT" — keep millimes only
  // when there are some ("150,500 DT").
  if (currency_code?.toLowerCase() === "tnd") {
    const fractional = Math.round(amount * 1000) % 1000 !== 0
    return `${new Intl.NumberFormat("fr-TN", {
      minimumFractionDigits: fractional ? 3 : 0,
      maximumFractionDigits: 3,
    }).format(amount)} DT`
  }

  return currency_code && !isEmpty(currency_code)
    ? new Intl.NumberFormat(locale, {
        style: "currency",
        currency: currency_code,
        minimumFractionDigits,
        maximumFractionDigits,
      }).format(amount)
    : amount.toString()
}
