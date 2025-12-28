export const HeaderLanding = () => {
    return (
        <div className="bg-[#17494C]">
            <header className="flex justify-between max-w-4xl mx-auto text-white py-5 items-center">
                <h2 className="text-2xl">Zendesk</h2>
                <menu>
                    <ul className="flex gap-16 items-center">
                        <li>
                            Product
                        </li>
                        <li>
                            Pricing
                        </li>
                        <li>
                            Solutions
                        </li>
                        <li>
                            Demo
                        </li>
                        <li>
                            Resources
                        </li>
                        <li className="bg-[#E4F0D2] p-3 text-[#03373F] font-bold">
                            Free trial
                        </li>
                    </ul>
                </menu>
            </header>
        </div>
    )
}

export default HeaderLanding;