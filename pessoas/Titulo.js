class Titulo {
  #numero;
  #zona;
  #secao;
  #pessoaFísica;

  setNumero(numero) {
    this.#numero = numero;
  }
  getNumero() {
    return this.#numero;
  }
  setZona(zona) {
    this.#zona = zona;
  }
  getZona() {
    return this.#zona;
  }
  setSecao(secao) {
    this.#secao = secao;
  }
  getSecao() {
    return this.#secao;
  }
}

module.exports = Titulo;
