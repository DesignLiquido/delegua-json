/**
 * Converte um texto serializável JSON em um objeto JSON.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {string} texto O texto, normalmente uma representação de JSON.
 * @returns O resultado como um objeto do JavaScript, ou `nulo` se o texto for inválido.
 */
export function textoParaJson(_: any, texto: string): any {
    try {
        return JSON.parse(texto);
    } catch {
        return null;
    }
}

/**
 * Converte um objeto do JavaScript, normalmente um dicionário Delégua, para
 * texto representando JSON.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {any} objeto Um objeto JavaScript.
 * @returns {string} A representação do objeto em JSON.
 */
export function objetoParaTextoJson(_: any, objeto: any): string {
    return JSON.stringify(objeto);
}

export * from './manipulacao';
