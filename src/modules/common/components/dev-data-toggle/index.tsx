import Link from "next/link"

/**
 * Dev-only switch between homepage datasets. Plain chrome on purpose: it is
 * not part of the design under test. Rendered only in development.
 */
export default function DevDataToggle({
  options,
  current,
  basePath,
}: {
  options: { value: string; label: string }[]
  current: string
  basePath: string
}) {
  return (
    <nav
      aria-label="Dataset"
      style={{
        position: "fixed",
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        display: "flex",
        gap: 2,
        padding: 3,
        borderRadius: 999,
        background: "#d4d4d8",
        font: "12px/1 system-ui, sans-serif",
        boxShadow: "0 2px 8px rgba(0,0,0,.25)",
        maxWidth: "calc(100vw - 32px)",
        overflowX: "auto",
      }}
    >
      {options.map(({ value, label }) => (
        <Link
          key={value}
          href={value === "demo" ? basePath : `${basePath}?data=${value}`}
          scroll={false}
          style={{
            padding: "7px 12px",
            borderRadius: 999,
            whiteSpace: "nowrap",
            color: "#18181b",
            textDecoration: "none",
            background: value === current ? "#fff" : "transparent",
            fontWeight: value === current ? 600 : 400,
          }}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
