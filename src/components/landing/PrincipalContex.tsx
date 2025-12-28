export const PrincipalContent = () => {
    return(
        <div className="bg-[#17494C]">
            <main className="flex gap-20 justify-between max-w-4xl mx-auto text-white py-20 items-center">
                
                {/* Elemento de la izquierda */}
                <div className="w-1/2">
                    <h2 className="text-7xl font-bold leading-[1.2]">
                        <span className="text-[#CF9FB8]">Champions</span>
                        <br />
                        <span className="text-[#F7D7BB]">of </span>
                        <span className="text-[#04A45B] border-b-4 border-white">customer</span>
                        <br /> 
                        <span className="text-[#37ACB3] border-b-4 border-white">service</span>
                    </h2>
                </div>
                

                {/* Elemento de la derecha */}
                <div className="w-1/2">
                    <div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla cum culpa porro cumque! Error, beatae, ipsa eos natus sequi nostrum unde eveniet veniam debitis facilis incidunt quas totam quisquam quod.
                        </p>
                    </div>
                    <div className="flex mt-5 gap-10">
                        <button className="bg-[#E4F0D2] p-3 text-[#03373F] font-medium px-4">Free trial</button>
                        <button className="border-2 border-white px-3">View Demo</button>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default PrincipalContent;