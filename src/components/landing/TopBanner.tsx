import Link from "next/link"

export const TopBanner = () => {
    return (
        <div className="bg-[#03373F] text-center p-5">
            <ul className="flex justify-center gap-4 text-white">
                <li>
                    CX TRends 2024
                </li>
                <li>
                    Unlock growth with customer service
                </li>
                <li>
                    <Link href={"#"} className="underline">Get the report</Link>
                </li>
            </ul>
        </div>
    )
}