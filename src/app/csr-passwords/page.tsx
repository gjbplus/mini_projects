"use client"

import { SliderBar } from "@/components/password/SliderBar";
import { SwitchInput } from "@/components/password/SwitchInput";
import { CopyButton } from "@/components/ui/CopyButton";
import { MessagePanel } from "@/components/ui/MessagePanel";
import { useEffect, useState, useCallback } from "react";

const PasswordsPage = () => {
    const [inputValue, setInputValue] = useState<string>("");
    const [longitudPass, setLongitudPass] = useState<number>(12);

    const [showMessage, setShowMessage] = useState<boolean>(false);
    const [messageText, setMessageText] = useState("");
    const [messageType, setMessageType] = useState<"success" | "error" | "warning">("success");

    //Switchers
    const [mayusculas, setMayusculas] = useState<boolean>(true);
    const [minusculas, setMinusculas] = useState<boolean>(true);
    const [numeros, setNumeros] = useState<boolean>(true);
    const [simbolos, setSimbolos] = useState<boolean>(true);

    /** 
     * useCallback: 
     * Memoriza la función para que no se recree en cada render.
     * Sus dependencias son los estados que afectan la generación de la contraseña.
     */

    const generatePassword = useCallback(() => {
        let characters = "";

        if (mayusculas) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (minusculas) characters += "abcdefghijklmnopqrstuvwxyz";
        if (numeros) characters += "0123456789";
        if (simbolos) characters += "!@#$%^&*()";

        // Validación: si no hay caracteres seleccionados 
        if (!characters) {
            setInputValue("");
            setMessageText("Selecciona al menos un tipo de carácter");
            setMessageType("error");
            setShowMessage(true);
            return;
        }

        let password = "";
        for (let i = 0; i < longitudPass; i++) {
            password += characters.charAt(Math.floor(Math.random() * characters.length));
        }

        setInputValue(password);
    }, [longitudPass, mayusculas, minusculas, numeros, simbolos]);

    /** 
     * useEffect: 
     * Se ejecuta cada vez que cambian las dependencias. 
     * En este caso, cuando cambian las opciones de generación,
     * se llama automáticamente a generatePassword.
     */

    useEffect(() => {
        generatePassword()
    }, [generatePassword]);


    const copyPassword = () => {
        navigator.clipboard.writeText(inputValue);
        setMessageText("Contraseña Copiada");
        setMessageType("success");
        setShowMessage(true);
    }

    return (
        <div className="bg-slate-100 w-full h-screen flex justify-center items-center">
            <div className="border border-gray-500 rounded p-5 bg-white">
                <h2>Password Generate</h2>
                <hr />

                <div className="flex">
                    <input
                        type="text" value={inputValue}
                        onChange={e => setInputValue(e.target.value)}
                        placeholder="New Password"
                        className="rounded p-2 my-2 border"
                    />
                    <CopyButton value={inputValue} onCopy={copyPassword} />
                </div>
                <SliderBar value={longitudPass} changeValue={setLongitudPass} />

                <div className="flex justify-between pb-3">
                    <SwitchInput title="Mayúsculas" value={mayusculas} changeValue={setMayusculas} />
                    <SwitchInput title="Minúsculas" value={minusculas} changeValue={setMinusculas} />
                </div>

                <div className="flex justify-between pb-3">
                    <SwitchInput title="Números" value={numeros} changeValue={setNumeros} />
                    <SwitchInput title="Simbolos" value={simbolos} changeValue={setSimbolos} />
                </div>

                <button
                    onClick={generatePassword}
                    className="w-full bg-blue-500 text-white p-2 rounded">
                    Generate
                </button>
            </div>

            <div className="absolute bottom-5 right-5">
                {showMessage && (
                    <MessagePanel
                        message={messageText}
                        type={messageType}
                        onClose={() => setShowMessage(false)}
                    />
                )}
            </div>
        </div>
    )
}

export default PasswordsPage; 