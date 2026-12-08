/**
 * Inspeção e construção de valores JSON com a mesma interface do módulo `json` da realização
 * llvm, em que valores JSON são objetos opacos (`json.obterCampo(documento, "nome")`).
 *
 * No node, o "objeto opaco" é o próprio valor do JavaScript (dicionário, vetor, texto, número,
 * lógico ou nulo): programas que acessam o valor diretamente (`documento["nome"]`) continuam
 * funcionando. Um campo ou item inexistente é `undefined`, o equivalente ao valor inválido da
 * realização llvm; o `null` do JSON é `nulo`.
 */

function ehObjeto(valor: any): valor is { [chave: string]: any } {
    return valor !== null && typeof valor === 'object' && !Array.isArray(valor);
}

/** Cópia profunda de um valor JSON, como as cópias feitas pela realização llvm ao inserir valores. */
function copiar(valor: any): any {
    return valor === undefined ? null : JSON.parse(JSON.stringify(valor));
}

/** Campo `chave` do objeto JSON, ou `undefined` se não existir. */
export function obterCampo(_: any, objeto: any, chave: string): any {
    return ehObjeto(objeto) && Object.prototype.hasOwnProperty.call(objeto, chave) ? objeto[chave] : undefined;
}

/** Item de índice `indice` (a partir de 0) do vetor JSON, ou `undefined` fora dos limites. */
export function obterItem(_: any, vetor: any, indice: number): any {
    return Array.isArray(vetor) && Number.isInteger(indice) && indice >= 0 && indice < vetor.length
        ? vetor[indice]
        : undefined;
}

/** Número de itens do vetor, ou de campos do objeto; 0 para os demais valores. */
export function tamanho(_: any, valor: any): number {
    if (Array.isArray(valor)) return valor.length;
    if (ehObjeto(valor)) return Object.keys(valor).length;
    return 0;
}

/** Texto contido no valor JSON, ou `nulo` se não for texto. */
export function valorTexto(_: any, valor: any): string | null {
    return typeof valor === 'string' ? valor : null;
}

/** Número contido no valor JSON: `NaN` se o valor não for número, e 0 se for inválido. */
export function valorNumero(_: any, valor: any): number {
    if (valor === undefined) return 0;
    return typeof valor === 'number' ? valor : NaN;
}

/** Se o valor JSON é `true`. */
export function valorLogico(_: any, valor: any): boolean {
    return valor === true;
}

/** Tipo do valor: "objeto", "vetor", "texto", "numero", "logico", "nulo" ou "invalido". */
export function tipo(_: any, valor: any): string {
    if (valor === null) return 'nulo';
    if (Array.isArray(valor)) return 'vetor';
    switch (typeof valor) {
        case 'object':
            return 'objeto';
        case 'string':
            return 'texto';
        case 'number':
            return 'numero';
        case 'boolean':
            return 'logico';
        default:
            return 'invalido';
    }
}

/** Se o objeto JSON contém o campo `chave`. */
export function contemCampo(_: any, objeto: any, chave: string): boolean {
    return ehObjeto(objeto) && Object.prototype.hasOwnProperty.call(objeto, chave);
}

/** Chaves do objeto JSON, na ordem do documento; vetor vazio para os demais valores. */
export function chaves(_: any, objeto: any): string[] {
    return ehObjeto(objeto) ? Object.keys(objeto) : [];
}

/** Converte o valor JSON em texto JSON com indentação. */
export function objetoParaTextoJsonFormatado(_: any, objeto: any): string {
    return JSON.stringify(objeto, null, '\t');
}

/** No node, a memória é liberada pelo coletor de lixo: nada a fazer. */
export function liberar(_: any, _objeto: any): void {}

export function criarObjeto(_: any): { [chave: string]: any } {
    return {};
}

export function criarVetor(_: any): any[] {
    return [];
}

export function criarTexto(_: any, texto: string): string {
    return texto ?? '';
}

export function criarNumero(_: any, valor: number): number {
    return valor;
}

export function criarLogico(_: any, valor: boolean): boolean {
    return Boolean(valor);
}

export function criarNulo(_: any): null {
    return null;
}

/** Define o campo `chave` do objeto com uma cópia de `valor`. */
export function definirCampo(_: any, objeto: any, chave: string, valor: any): boolean {
    if (!ehObjeto(objeto)) return false;
    objeto[chave] = copiar(valor);
    return true;
}

/** Remove o campo `chave` do objeto. */
export function removerCampo(_: any, objeto: any, chave: string): boolean {
    if (!ehObjeto(objeto) || !Object.prototype.hasOwnProperty.call(objeto, chave)) return false;
    delete objeto[chave];
    return true;
}

/** Acrescenta uma cópia de `valor` ao final do vetor JSON. */
export function adicionarItem(_: any, vetor: any, valor: any): boolean {
    if (!Array.isArray(vetor)) return false;
    vetor.push(copiar(valor));
    return true;
}
