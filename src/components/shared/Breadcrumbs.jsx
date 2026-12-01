import Link from "next/link";

export function Breadcrumbs({ items }) {
  return <nav className="breadcrumbs container" aria-label="Breadcrumb">{items.map((item, index) => <span key={item.href}>{index ? " / " : null}{index === items.length - 1 ? <span aria-current="page">{item.label}</span> : <Link href={item.href}>{item.label}</Link>}</span>)}</nav>;
}
