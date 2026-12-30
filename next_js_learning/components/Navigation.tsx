import Link from "next/link";

export default function Navigation() {
    return (
      <>
        <header className="grid grid-cols-2 items-center px-8 py-4">
          <div className="text-xl font-bold">
            Sanjib Logo
          </div>
          <nav>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/service">Service</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </header>
      </>
    );
}