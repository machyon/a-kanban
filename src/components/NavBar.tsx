import Link from "next/link";

export default function HomepageNavbar() {
    return (
        <>
            <header className="flex flex-row w-screen justify-between items-center border-b pl-24 pr-24 bg-gray-800">
                
                <nav className="flex flex-row gap-16 self-center pb-4 pt-4">
                    <ul>Home</ul>
                    <ul>About Us</ul>
                    <ul>Contact Us</ul>
                </nav>
                <section className="flex flex-row ml-24 items-center gap-8">
                    <Link href="/login">Login</Link>
                    <Link href="/register" className="p-5 bg-blue-800">Create an Account!</Link>
                </section>
            </header>
        </>
    )
}