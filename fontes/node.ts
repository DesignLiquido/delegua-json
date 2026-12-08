import { SistemaArquivosInterface } from './interfaces/sistema-arquivos-interface';
import { SistemaArquivosNode } from './infraestruturas/sistema-arquivos-node';

const sistemaArquivosPadrao: SistemaArquivosInterface = new SistemaArquivosNode();

/**
 * Importa um arquivo como JSON.
 * @param {{diretorioBase: string}} interpretador O visitante da instrução, normalmente um interpretador.
 *                                  Aqui apenas usamos uma informação que é o diretório base.
 * @param {string} caminhoArquivo O caminho absoluto do arquivo.
 * @returns O resultado da avaliação do arquivo em JSON, ou `nulo` se o arquivo não puder ser lido ou não for JSON.
 */
export async function importarArquivoJson(interpretador: {diretorioBase: string}, caminhoArquivo: string): Promise<any> {
    try {
        const caminhoResolvido = sistemaArquivosPadrao.resolverCaminho(interpretador.diretorioBase, caminhoArquivo);
        return JSON.parse(await sistemaArquivosPadrao.lerArquivoTexto(caminhoResolvido));
    } catch {
        return null;
    }
}

/**
 * Exporta um objeto, normalmente um dicionário Delégua, para um arquivo JSON.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {any} conteudoJson O dicionário em Delégua a ser transformado em JSON.
 * @param {string} caminhoArquivo O caminho absoluto do arquivo JSON.
 */
export async function exportarObjetoParaArquivoJson(_: any, conteudoJson: any, caminhoArquivo: string): Promise<void> {
    const conteudoTratado = JSON.stringify(conteudoJson);
    await sistemaArquivosPadrao.escreverArquivoTexto(caminhoArquivo, conteudoTratado);
}

// Operações que não dependem do sistema de arquivos.
export * from './web';
