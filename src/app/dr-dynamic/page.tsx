
import { Characters } from "@/models/Characters.model";
import Link from "next/link";
import Image from "next/image";

const getCharacters = async () => {
    const requestApi = await fetch("https://dragonball-api.com/api/characters")
    const data: Characters = await requestApi.json();
    return data.items;
}

const DragonBallPage = async () => {

    const characters = await getCharacters();

    return (
        <div className="bg-slate-100 min-h-screen">
            <header className="bg-slate-900 text-white p-5 text-center">
                <h1>Dragon Ball Characters</h1>
            </header>
            <main className="max-w-4xl mx-auto py-5">
                {
                    characters.length == 0 && (
                        <p>No se encontraron personajes</p>
                    )
                }

                {
                    characters.length > 0 && (
                        <div className="grid grid-cols-4 gap-5">
                            {
                                characters.map((character) => {
                                    return (
                                        <div className="text-center p-5" key={character.id}>
                                            <Link href={`/dr-dynamic/${character.id}`}>
                                                <Image 
                                                src={character.image} 
                                                alt={character.name} 
                                                height={240}
                                                width={240} 
                                                className="h-60 w-auto mx-auto" />
                                                <h3 className="font-bold">{character.name}</h3>
                                            </Link>
                                        </div>
                                    )
                                })

                            }
                        </div>
                    )
                }
            </main>
        </div>
    )
}

export default DragonBallPage;