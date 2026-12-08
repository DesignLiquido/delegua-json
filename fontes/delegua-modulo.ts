import { exportarObjetoParaArquivoJson, importarArquivoJson } from "./node";
import {
    textoParaJson,
    objetoParaTextoJson,
    obterCampo,
    obterItem,
    tamanho,
    valorTexto,
    valorNumero,
    liberar,
    tipo,
    valorLogico,
    contemCampo,
    chaves,
    objetoParaTextoJsonFormatado,
    criarObjeto,
    criarVetor,
    criarTexto,
    criarNumero,
    criarLogico,
    criarNulo,
    definirCampo,
    removerCampo,
    adicionarItem,
} from "./web";

/**
 * Módulo `json`, com a interface da realização llvm, em que valores JSON são objetos opacos
 * (`opaco:json`). No node, esses valores são dicionários, vetores e valores simples do JavaScript:
 * os tipos de cada membro são os do node, e `tipoRetornoPublicado`/`tipoPublicado` dão os tipos
 * publicados em `definicoes-modulos.json`, iguais aos da realização llvm.
 */
export const DeleguaModuloJson = {
    textoParaJson: {
        tipoRetorno: 'dicionário',
        tipoRetornoPublicado: 'opaco:json',
        funcao: textoParaJson,
        argumentos: [
            { nome: 'texto', tipo: 'texto' }
        ],
        documentacao: 'Converte texto JSON em valor JSON, ou `nulo` se o texto for inválido.'
    },
    objetoParaTextoJson: {
        tipoRetorno: 'texto',
        funcao: objetoParaTextoJson,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Converte o valor JSON em texto JSON compacto.'
    },
    importarArquivoJson: {
        tipoRetorno: 'dicionário',
        tipoRetornoPublicado: 'opaco:json',
        funcao: importarArquivoJson,
        argumentos: [
            { nome: 'caminhoArquivo', tipo: 'texto' }
        ],
        documentacao: 'Lê o arquivo e interpreta seu conteúdo como JSON, ou `nulo` em caso de falha.'
    },
    exportarObjetoParaArquivoJson: {
        tipoRetorno: 'vazio',
        funcao: exportarObjetoParaArquivoJson,
        argumentos: [
            { nome: 'conteudoJson', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'caminhoArquivo', tipo: 'texto' }
        ],
        documentacao: 'Escreve o valor JSON no arquivo do caminho informado.'
    },
    obterCampo: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: obterCampo,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'chave', tipo: 'texto' }
        ],
        documentacao: 'Campo `chave` do objeto JSON, ou `nulo` se não existir.'
    },
    obterItem: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: obterItem,
        argumentos: [
            { nome: 'vetor', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'indice', tipo: 'inteiro' }
        ],
        documentacao: 'Item de índice `indice` (a partir de 0) do vetor JSON.'
    },
    tamanho: {
        tipoRetorno: 'inteiro',
        funcao: tamanho,
        argumentos: [
            { nome: 'vetor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Número de itens do vetor (ou campos do objeto) JSON.'
    },
    valorTexto: {
        tipoRetorno: 'texto',
        funcao: valorTexto,
        argumentos: [
            { nome: 'valor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Texto contido no valor JSON, ou `nulo` se não for texto.'
    },
    valorNumero: {
        tipoRetorno: 'número',
        funcao: valorNumero,
        argumentos: [
            { nome: 'valor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Número contido no valor JSON.'
    },
    liberar: {
        tipoRetorno: 'vazio',
        funcao: liberar,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Libera o valor JSON antes do fim do seu ciclo de vida.'
    },
    tipo: {
        tipoRetorno: 'texto',
        funcao: tipo,
        argumentos: [
            { nome: 'valor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Tipo do valor: "objeto", "vetor", "texto", "numero", "logico", "nulo" ou "invalido".'
    },
    valorLogico: {
        tipoRetorno: 'lógico',
        funcao: valorLogico,
        argumentos: [
            { nome: 'valor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Se o valor JSON é `true`.'
    },
    contemCampo: {
        tipoRetorno: 'lógico',
        funcao: contemCampo,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'chave', tipo: 'texto' }
        ],
        documentacao: 'Se o objeto JSON contém o campo `chave`.'
    },
    chaves: {
        tipoRetorno: 'texto[]',
        funcao: chaves,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Chaves do objeto JSON, na ordem do documento.'
    },
    objetoParaTextoJsonFormatado: {
        tipoRetorno: 'texto',
        funcao: objetoParaTextoJsonFormatado,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Converte o valor JSON em texto JSON com indentação.'
    },
    criarObjeto: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: criarObjeto,
        argumentos: [],
        documentacao: 'Novo objeto JSON vazio.'
    },
    criarVetor: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: criarVetor,
        argumentos: [],
        documentacao: 'Novo vetor JSON vazio.'
    },
    criarTexto: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: criarTexto,
        argumentos: [
            { nome: 'texto', tipo: 'texto' }
        ],
        documentacao: 'Novo texto JSON.'
    },
    criarNumero: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: criarNumero,
        argumentos: [
            { nome: 'valor', tipo: 'número' }
        ],
        documentacao: 'Novo número JSON.'
    },
    criarLogico: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: criarLogico,
        argumentos: [
            { nome: 'valor', tipo: 'lógico' }
        ],
        documentacao: 'Novo valor lógico JSON.'
    },
    criarNulo: {
        tipoRetorno: 'qualquer',
        tipoRetornoPublicado: 'opaco:json',
        funcao: criarNulo,
        argumentos: [],
        documentacao: 'Novo valor JSON `null`.'
    },
    definirCampo: {
        tipoRetorno: 'lógico',
        funcao: definirCampo,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'chave', tipo: 'texto' },
            { nome: 'valor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Define o campo `chave` do objeto com uma cópia de `valor`.'
    },
    removerCampo: {
        tipoRetorno: 'lógico',
        funcao: removerCampo,
        argumentos: [
            { nome: 'objeto', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'chave', tipo: 'texto' }
        ],
        documentacao: 'Remove o campo `chave` do objeto.'
    },
    adicionarItem: {
        tipoRetorno: 'lógico',
        funcao: adicionarItem,
        argumentos: [
            { nome: 'vetor', tipo: 'qualquer', tipoPublicado: 'opaco:json' },
            { nome: 'valor', tipo: 'qualquer', tipoPublicado: 'opaco:json' }
        ],
        documentacao: 'Acrescenta uma cópia de `valor` ao final do vetor JSON.'
    },
};
