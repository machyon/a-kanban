import { Jersey_10_Charted } from "next/font/google";
import background from "@/public/backgrounds/pixel_art_gif.gif"
import Image from "next/image";

const jersey10Charted = Jersey_10_Charted({
    weight: "400",
    subsets: ["latin"],
});

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className={`flex flex-row min-h-screen w-full ${jersey10Charted.className}`}>
            <section className="flex flex-row bg-gray-50 relative w-full justify-between pr-24">
                <Image alt="Background" className="object-cover z-0" fill unoptimized src={background} />
                <h1 className={`font-extrabold ${jersey10Charted.className} text-9xl relative text-center z-10 pt-[15%] pl-[15%] text-white`}>Welcome Aboard!</h1>
                <section className="bg-none max-h-[30vh] w-[30vw] pt-40">
                    {children}
                </section>
            </section>
            {/* 
            <section className="flex flex-2 max-w-190 flex-col justify-center p-12 bg-gray-700 shadow-xl z-10">
            </section> */}
        </main>
    );
}