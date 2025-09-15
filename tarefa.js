class Tarefa {
  #tarefa = [];
  #contagem = 0;

  setTarefa(tarefa) {
    this.#contagem++; // ✅ agora funciona
    this.#tarefa.push({
      numero: this.getContagem(),
      atividade: tarefa,
    });
    console.log(this.#tarefa);
  }

  getContagem() {
    return this.#contagem;
  }
}

const k = new Tarefa();
k.setTarefa('k'); // [{ numero: 1, atividade: "k" }]
k.setTarefa('a');
console.log(k);
