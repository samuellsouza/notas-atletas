function calcularMediaAtletasConcisa(atletas) {
    // 1. Laço for para percorrer matriz
    for (let i = 0; i < atletas.length; i++) {
        const atleta = atletas[i];
        
        // 2. Ordenar notas com .sort()
        const notasOrdenadas = [...atleta.notas].sort((a, b) => a - b);
        
        // 4. Usar slice para pegar notas do meio
        const notasValidas = notasOrdenadas.slice(1, 4); // posições 1, 2 e 3
        
        let soma = 0;
        
        // 5. Usar forEach para somar
        notasValidas.forEach(nota => soma += nota);
        
        // 6. Usar length para calcular média
        const media = soma / notasValidas.length;
        
        // 7. Mostrar resultado com console.log
        console.log(`Atleta: ${atleta.nome}`);
        console.log(`Notas: ${atleta.notas.join(', ')}`);
        console.log(`Média válida: ${media.toFixed(2)}\n`);
    }
}

// Exemplo de uso
const competidores = [
    { nome: "Carlos Souza", notas: [7, 6, 8, 5, 9] },
    { nome: "Julia Lima", notas: [8, 9, 7, 9, 10] }
];

console.log("=== RESULTADOS DA COMPETIÇÃO ===");
calcularMediaAtletasConcisa(competidores);