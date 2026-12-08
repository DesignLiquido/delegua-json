import { DeleguaModuloJson } from "../fontes/delegua-modulo";
import {
    adicionarItem,
    chaves,
    contemCampo,
    criarLogico,
    criarNulo,
    criarNumero,
    criarObjeto,
    criarTexto,
    criarVetor,
    definirCampo,
    importarArquivoJson,
    objetoParaTextoJson,
    objetoParaTextoJsonFormatado,
    obterCampo,
    obterItem,
    removerCampo,
    tamanho,
    textoParaJson,
    tipo,
    valorLogico,
    valorNumero,
    valorTexto,
} from "../fontes";

describe("Interface da realização llvm sobre valores nativos", () => {
    const documento = () => textoParaJson(undefined, '{"nome": "Delégua", "versao": 1.5, "ativo": true, "nada": null, "itens": [10, "dez"]}');

    it("lê campos, itens e valores simples", () => {
        const d = documento();
        expect(valorTexto(undefined, obterCampo(undefined, d, "nome"))).toBe("Delégua");
        expect(valorNumero(undefined, obterCampo(undefined, d, "versao"))).toBe(1.5);
        expect(valorLogico(undefined, obterCampo(undefined, d, "ativo"))).toBe(true);
        const itens = obterCampo(undefined, d, "itens");
        expect(tamanho(undefined, itens)).toBe(2);
        expect(valorNumero(undefined, obterItem(undefined, itens, 0))).toBe(10);
        expect(valorTexto(undefined, obterItem(undefined, itens, 1))).toBe("dez");
        expect(tamanho(undefined, d)).toBe(5);
        expect(chaves(undefined, d)).toEqual(["nome", "versao", "ativo", "nada", "itens"]);
        expect(contemCampo(undefined, d, "nada")).toBe(true);
        expect(contemCampo(undefined, d, "outro")).toBe(false);
    });

    it("trata ausências e tipos errados como a realização llvm", () => {
        const d = documento();
        expect(obterCampo(undefined, d, "outro")).toBeUndefined();
        expect(obterItem(undefined, obterCampo(undefined, d, "itens"), 2)).toBeUndefined();
        expect(valorTexto(undefined, obterCampo(undefined, d, "versao"))).toBeNull();
        expect(valorNumero(undefined, obterCampo(undefined, d, "nome"))).toBeNaN();
        expect(valorNumero(undefined, undefined)).toBe(0);
        expect(tamanho(undefined, "texto")).toBe(0);
        expect(chaves(undefined, [1])).toEqual([]);
        expect(textoParaJson(undefined, "{inválido")).toBeNull();
    });

    it("informa o tipo do valor", () => {
        const d = documento();
        expect(["nome", "versao", "ativo", "nada", "itens"].map((c) => tipo(undefined, obterCampo(undefined, d, c)))).toEqual([
            "texto", "numero", "logico", "nulo", "vetor",
        ]);
        expect(tipo(undefined, d)).toBe("objeto");
        expect(tipo(undefined, obterCampo(undefined, d, "outro"))).toBe("invalido");
    });

    it("constrói documentos, copiando os valores inseridos", () => {
        const objeto = criarObjeto(undefined);
        const vetor = criarVetor(undefined);
        expect(adicionarItem(undefined, vetor, criarNumero(undefined, 1))).toBe(true);
        expect(adicionarItem(undefined, vetor, criarLogico(undefined, false))).toBe(true);
        expect(adicionarItem(undefined, vetor, criarNulo(undefined))).toBe(true);
        expect(definirCampo(undefined, objeto, "nome", criarTexto(undefined, "Delégua"))).toBe(true);
        expect(definirCampo(undefined, objeto, "itens", vetor)).toBe(true);
        vetor.push("depois");
        expect(objetoParaTextoJson(undefined, objeto)).toBe('{"nome":"Delégua","itens":[1,false,null]}');
        expect(removerCampo(undefined, objeto, "nome")).toBe(true);
        expect(removerCampo(undefined, objeto, "nome")).toBe(false);
        expect(definirCampo(undefined, vetor, "x", 1)).toBe(false);
        expect(adicionarItem(undefined, objeto, 1)).toBe(false);
        expect(objetoParaTextoJsonFormatado(undefined, { a: 1 })).toBe('{\n\t"a": 1\n}');
    });

    it("retorna nulo ao importar um arquivo inexistente", async () => {
        expect(await importarArquivoJson({ diretorioBase: __dirname }, "nao-existe.json")).toBeNull();
    });

    it("publica os tipos da realização llvm e mantém os do node para o avaliador sintático", () => {
        const m: any = DeleguaModuloJson;
        expect(m.textoParaJson.tipoRetorno).toBe("dicionário");
        expect(m.textoParaJson.tipoRetornoPublicado).toBe("opaco:json");
        expect(m.obterCampo.argumentos[0]).toEqual({ nome: "objeto", tipo: "qualquer", tipoPublicado: "opaco:json" });
        for (const membro of Object.values<any>(m)) {
            expect(typeof membro.funcao).toBe("function");
            expect(membro.tipoRetorno).not.toMatch(/^opaco:/);
            for (const argumento of membro.argumentos) expect(argumento.tipo).not.toMatch(/^opaco:/);
        }
    });
});
