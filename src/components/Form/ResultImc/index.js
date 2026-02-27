import React from "react"
import { View, Text, Share, TouchableOpacity } from "react-native"
import styles from "./style"


export default function ResultImc(props){
    const onShare = async () => {
    try {
        const result = await Share.share({
        message: "Meu IMC hoje é: " + props.resultImc,
        });
    } catch (error) {
        alert(error.message);
    }
}
    return(
        <View style={styles.resultImc}>
            <View style={styles.boxShareButton}>
                {props.resultImc != null?
                <TouchableOpacity onPress={onShare} style={styles.sharedButton}>
                    <Text style={styles.sharedText}>Compartilhar</Text>
                </TouchableOpacity>
                : null}
            </View>
            <Text style={styles.information}>{props.messageResultImc}</Text>
            <Text style={styles.numberImc}>{props.resultImc}</Text>
        </View>
    )
}