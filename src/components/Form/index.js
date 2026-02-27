import React, {useState} from "react"
import { View, Text, TextInput, TouchableOpacity, Vibration, Keyboard, Pressable } from "react-native"
import ResultImc from "./ResultImc"
import styles from "./style"

export default function Form(){

const [height, setHeight] = useState(null)
const [weight, setWeight] = useState(null)
const [messageImc, setMessageImc] = useState("Preencha o peso e altura")
const [imc, setImc] = useState(null)
const [textButton, setTextButton] = useState("Calcular IMC")
const [errorMessage, setErrorMessage] = useState(null)

function imcCalculator(){
    return setImc((weight/(height*height)).toFixed(2))
}

function verificationImc(){
    if(weight == null || height == null){
        setErrorMessage("Campo obrigatório*")
        Vibration.vibrate()
    }
}

function validationImc(){
    if(weight != null && height != null){
        imcCalculator()
        setHeight(null)
        setWeight(null)
        setMessageImc("Seu IMC é igual:")
        setTextButton("Calcular Novamente")
        setErrorMessage(null)
        Keyboard.dismiss()
    } else {
    verificationImc()
    setImc(null)
    setTextButton("Calcular IMC")
    setMessageImc("Preencha o peso e altura")
    }
}





    return(
        <Pressable onPress={Keyboard.dismiss} style={styles.formContext}>
            <View style={styles.form}>

                <Text style={styles.formLabel}>Altura</Text>
                <Text style={styles.errorMessage}>{errorMessage}</Text>
                <TextInput
                onChangeText={setHeight} value={height} 
                placeholder="Digite sua altura (Ex. 1.75)"
                keyboardType="numeric"
                style={styles.input} />

                <Text style={styles.formLabel}>Peso</Text>
                <Text style={styles.errorMessage}>{errorMessage}</Text>
                <TextInput 
                onChangeText={setWeight} value={weight} 
                placeholder="Digite seu peso (Ex. 65.5)"
                keyboardType="numeric"
                style={styles.input} />

                <TouchableOpacity style={styles.buttonCalculator} onPress={validationImc}>
                    <Text style={styles.textButtonCalculator}>{textButton}</Text>
                </TouchableOpacity>
            </View>
            <ResultImc messageResultImc={messageImc} resultImc={imc}/>
        </Pressable>
    )
}