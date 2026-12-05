import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page narrow nf">
      <p className="label">404</p>
      <h1 className="display" style={{ marginTop: 12 }}>This page is <em>missing.</em></h1>
      <p style={{ marginTop: 24 }}>
        It may have moved. Try the <Link href="/blog">writing index</Link> or go back <Link href="/">home</Link>.
      </p>
    </div>
  );
}
