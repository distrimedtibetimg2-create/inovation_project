<script setup>
import { useRouter } from "vue-router";
import { ref } from "vue";
import { getClientes } from "../utils/clientes";

const router = useRouter();
const clientes = ref(getClientes());

function irCadastro() {
  router.push("/cadastro");
}

function irDetalhe(id) {
  router.push(`/clientes/${id}`);
}
</script>
<template>
  <div class="home">
    <section class="menu-lateral">
      <button @click="irCadastro">Cadastrar Cliente</button>
    </section>

    <section class="clientes">
      <h1>Lista Clientes</h1>
      <div class="lista-clientes">
        <div
          v-for="cliente in clientes"
          :key="cliente.id"
          class="card-cliente"
          @click="irDetalhe(cliente.id)"
        >
          <h3>{{ cliente.nome }}</h3>
          <p>{{ cliente.email }}</p>
          <span>{{ cliente.telefone }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
