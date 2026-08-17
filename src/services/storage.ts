import AsyncStorage from "@react-native-async-storage/async-storage";
import { Product } from "../types/Product"


// Async Storage - Sistema de armazenamento (chave-valor) mantido localmente no dispositivo do usuário. Ele armazena apenas STRINGS, então para salvar objetos ou array TypeScripts, precisamos eonverte-los em string JSON

//CHAVE UNICA como identificador do nosso recurso 
const PRODUCT_KEY = '@todo_app:task'

// Promise<void> -> promise === Prometo que vou executar essa operação 
//Promise<void> -> void === Não vai devolver nenhum valor, apenas avisar se deu certo ou não 

export const saveProduct = async (Product: Product[]): Promise<void> => {
    //JSON.stringify() -> Converte o valor/objeto em string JSON 
const jsonValue = JSON.stringify(Product)
await AsyncStorage.setItem(PRODUCT_KEY, jsonValue)
}

export const loadProduct = async (): Promise<Product[]> => {
    try{
        const jsonValue = await AsyncStorage.getItem(PRODUCT_KEY)

    //JSON.parse() -> tranforma uma STRING JSON em um objet/valor real para a programação 
        return jsonValue != null ? JSON.parse(jsonValue) : []
    }catch (error){
        console.error('Erro ao carregar Produtos do AsyncStorage: ', error)
        return []
    }
}