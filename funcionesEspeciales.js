function saludar(nombre){
    console.log(`Hola, ${nombre}!`);
}

function sumar(a, b, c) {
    return a + b + c
}

export {saludar, sumar}

/* 

Forma 1: para que la función pueda usarse en cualquier otro archivo
export {saludar} 

*/