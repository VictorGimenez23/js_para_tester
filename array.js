const paises = ['Brasil', 'Argentina']; //lista de dados

console.log("Acessando o país: " + paises[0]); // acessando uma posição do array
console.log("Tamanho do array: ",paises.length); //tamanho do array

//operações com array

paises.push("USA"); // ADICIONAR NO FINAL DO ARRAY
console.log("Após adicionar um país: ", paises);

paises.pop(); // REMOVER DO FINAL DO ARRAY
console.log("Após remover um país: ", paises);

paises.unshift("Chile"); // ADICIONAR NO INÍCIO DO ARRAY
console.log("Após adicionar um país no início: ", paises);
paises.shift(); // REMOVER DO INÍCIO DO ARRAY
console.log("Após remover um país do início: ", paises);