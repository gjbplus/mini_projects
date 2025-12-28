import { SingleCharacter } from "@/models/SingleCharacter";
import Image from "next/image";
import { notFound } from "next/navigation";

interface IPropsSingleCharacter {
    params: Promise<{ id: string }>;
}

// crear la funcion que solicite la información
const getSingleCharacter = async (id: string) => {
    const requestApi = await fetch("https://dragonball-api.com/api/characters/" + id)
    const data: SingleCharacter = await requestApi.json();
    return data;
}

const SingleCharacterById = async ({ params }: IPropsSingleCharacter) => {

    const { id } = await params;

    //Validar parametros
    if (!id) {
        notFound();
    }

    const character = await getSingleCharacter(id);
    
    if (!character) { 
        notFound(); 
    }

    return (
        <div>
            <header className="bg-slate-900 text-white p-5 text-center">
                <h1>Dragon Ball Characters</h1>
            </header>

            <main className="max-w-4xl mx-auto py-5">

                <section className="flex justify-between items-start">
                    <div className="w-1/3">
                        <Image
                        src={character.image}
                        alt={character.name}
                        height={240}
                        width={240} 
                        className="h-60 w-auto mx-auto" />
                    </div>
                    <div className="w-2/3">
                        <h2 className="font-bold text-2xl">
                            {
                                character.name
                            }
                            <span className="font-normal text-gray-500 text-sm ml-2">{character.race}</span>
                        </h2>
                        <p>
                            {
                                character.description
                            }
                        </p>
                    </div>
                </section>
                <section>
                    {
                        character.transformations.length == 0 && (
                            <p>Este personaje no tiene transformaciones</p>
                        )
                    }
                    {
                        character.transformations.length > 0 && (
                            <div className="flex gap-5 flex-wrap mt-10">
                                {
                                    character.transformations.map((transformation) => {
                                        return (
                                            <div key={transformation.id} className="text-center p-5 bg-slate-100 rounded">
                                                <Image
                                                src={transformation.image}
                                                alt={transformation.name}
                                                height={80}
                                                width={80} 
                                                className="h-20 w-auto mx-auto"
                                                />
                                                <h4>
                                                    {
                                                        transformation.name
                                                    }
                                                </h4>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        )
                    }
                </section>
            </main>
        </div>
    )
}

export default SingleCharacterById;