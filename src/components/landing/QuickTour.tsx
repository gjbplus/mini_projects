import Image from "next/image";
import ImageTour from "@/assets/images/ImageTour.png"

export const QuickTour = ()=>{
    return (
        <section className="bg-[#E4F0D2]">
            <div className="max-w-4xl mx-auto text-center py-10">
                <h3 className="text-[#03373F] text-4xl font-bold mb-5">
                    Take a quick tour
                </h3>
                <p className="text-[#03373F] text-sm max-w-2xl mx-auto">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem soluta magni expedita nobis. Expedita dignissimos illo vel corrupti laborum eos voluptates modi!
                </p>
                <Image className="mx-auto my-16" src={ImageTour} alt="Tour" width={500} height={500} />
            </div>
        </section>
    )
}

export default QuickTour;