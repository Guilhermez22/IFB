const Pessoa = require('./Pessoa');
const Titulo = require('./Titulo');

class PF extends Pessoa {
  #cpf;
  #titulo;

  setCpf(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }
  getCpf() {
    return this.#cpf;
  }
  setTitulo(titulo) {
    if (titulo instanceof Titulo) {
      this.#titulo = titulo;
      return true;
    } else {
      return false;
    }
  }
  getTitulo() {
    return this.#titulo;
  }
}
module.exports = PF;
