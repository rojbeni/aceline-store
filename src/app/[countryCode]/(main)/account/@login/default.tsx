// The login slot only defines a page for /account itself. Without this
// fallback, a logged-out visit to any deeper account URL (e.g. an order link
// from an email) has no match in this slot and renders a 404.
export { default, metadata } from "./page"
