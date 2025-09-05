class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {


      // 🔹 Transformar entradas em arrays
    const pessoa1 = brinquedosPessoa1.split(',').map(x => x.trim().toUpperCase());
    const pessoa2 = brinquedosPessoa2.split(',').map(x => x.trim().toUpperCase());
    const animaisEntrada = listaAnimais.split(',').map(x => x.trim());

    // 🔹 Base de dados dos animais
    const dadosAnimais = {
      Rex:   { tipo: 'cão',   brinquedos: ['RATO','BOLA'] },
      Mimi:  { tipo: 'gato',  brinquedos: ['BOLA','LASER'] },
      Fofo:  { tipo: 'gato',  brinquedos: ['BOLA','RATO','LASER'] },
      Zero:  { tipo: 'gato',  brinquedos: ['RATO','BOLA'] },
      Bola:  { tipo: 'cão',   brinquedos: ['CAIXA','NOVELO'] },
      Bebe:  { tipo: 'cão',   brinquedos: ['LASER','RATO','BOLA'] },
      Loco:  { tipo: 'jabuti', brinquedos: ['SKATE','RATO'] }
    };

    const brinquedosValidos = new Set(['RATO','BOLA','LASER','CAIXA','NOVELO','SKATE']);

    // 🔹 Validar duplicados
    const checarDuplicados = (arr) => new Set(arr).size !== arr.length;

    if (checarDuplicados(pessoa1) || checarDuplicados(pessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // 🔹 Validar brinquedos
    for (let b of [...pessoa1, ...pessoa2]) {
      if (!brinquedosValidos.has(b)) {
        return { erro: 'Brinquedo inválido' };
      }
    }

    // 🔹 Validar animais
    if (checarDuplicados(animaisEntrada)) {
      return { erro: 'Animal inválido' };
    }
    for (let a of animaisEntrada) {
      if (!dadosAnimais[a]) {
        return { erro: 'Animal inválido' };
      }
    }

    // 🔹 Função auxiliar: verifica se pessoa pode adotar
    function podeAdotar(brinquedosPessoa, brinquedosAnimal) {
      let idx = 0;
      for (let b of brinquedosPessoa) {
        if (b === brinquedosAnimal[idx]) {
          idx++;
          if (idx === brinquedosAnimal.length) return true;
        }
      }
      return false;
    }

    let resultado = [];
    let contadorP1 = 0, contadorP2 = 0;

    // 🔹 Processar cada animal na ordem de entrada
    for (let animal of animaisEntrada) {
      const dados = dadosAnimais[animal];

      const pessoa1Pode = podeAdotar(pessoa1, dados.brinquedos);
      const pessoa2Pode = podeAdotar(pessoa2, dados.brinquedos);

      let destino = "abrigo"; // default

      // Regras de adoção
      if (pessoa1Pode && !pessoa2Pode && contadorP1 < 3) {
        destino = "pessoa 1";
        contadorP1++;
      } else if (pessoa2Pode && !pessoa1Pode && contadorP2 < 3) {
        destino = "pessoa 2";
        contadorP2++;
      } else if (pessoa1Pode && pessoa2Pode) {
        destino = "abrigo"; // empate -> abrigo
      }

      // 🔹 Regra especial dos gatos (não dividir brinquedos)
      if (dados.tipo === "gato" && pessoa1Pode && pessoa2Pode) {
        destino = "abrigo";
      }

      // 🔹 Regra especial do Loco (jabuti)
      if (animal === "Loco") {
        if (contadorP1 + contadorP2 === 0) {
          destino = "abrigo"; // só pode se já houver outro animal
        }
      }

      resultado.push(`${animal} - ${destino}`);
    }

    // 🔹 Ordenar alfabeticamente
    resultado.sort();

    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
