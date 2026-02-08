import Link from "next/link";
export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 height-16">
            <Link href="/"><h1>DigitalGarden</h1></Link>

            <nav>
                <ul className="flex gap-5">
                    <li><Link href="/scraps">Scraps</Link></li>
                    <li><Link href="/references">References</Link></li>
                    <li><Link href="/lists">Lists</Link></li>
                </ul>
            </nav>
        </header>
    );
}