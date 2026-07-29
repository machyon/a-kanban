import Image from "next/image";
import Logo from "@/public/icons/trello-tile.svg"

export default function LogoIcon() {
    return (
        <section className="flex flex-row gap-4 items-center pb-4 pt-4">
            <Image alt="Logo" src={Logo} className="w-8 h-8" />
            <h1>A-Kanban</h1>
        </section>
    )
}