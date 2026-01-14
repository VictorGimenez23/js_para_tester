// Ele pode ser alterado
var nome = 'Victor'
nome = 'Augusto'
console.log(nome)

//Ele pode ser alterado
let idade = '26'
idade = '27'

// NÃO pode ser alterado
const cidade = 'São paulo'

// objeto
let devices = {
    nome: 'iphone 14',
    preco: 7000,
    cores: {
        cor1: 'preto',
        cor2: 'branco'
    }
}

console.log("Nome do dispositivo: " + devices.nome +"\npreco: " + devices.preco + "\ncor: " + devices.cores.cor1);