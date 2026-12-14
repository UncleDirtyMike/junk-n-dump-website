import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: "3rem 0" }}>
      <h1>Page not found</h1>
      <p>
        That page is not on this site. <Link href="/">Go back home</Link>.
      </p>
    </div>
  );
}
