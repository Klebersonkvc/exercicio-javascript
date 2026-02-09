const readline = require("readline");

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question("Digite sua idade: ", (respost) => {
   let idade = Number(respost); // corrigido

   if (idade >= 18) {
       console.log("Maior de idade");
   } else {
       console.log("Menor de idade");
   }

   r1.close();
});
