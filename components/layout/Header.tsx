import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header
      style={{
        backgroundColor: "#0d1a0d",
        borderBottom: "1px solid rgba(76,175,80,0.15)",
        padding: "16px 20px",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <Logo size="md" />
        </Link>
      </div>
    </header>
  );
}
