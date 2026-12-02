import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">A DIFFERENT DIRECTION</span>
      <h1>
        This space is
        <br />
        yet to be imagined.
      </h1>
      <p>The page you’re looking for is unavailable.</p>
      <Link className="btn" href="/">
        Return to the marketplace
      </Link>
    </main>
  );
}
