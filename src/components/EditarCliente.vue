<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getClientes, salvarClientes } from "../utils/clientes";

const route = useRoute();
const router = useRouter();

const id = Number(route.params.id);

const clientes = getClientes();
const cliente = clientes.find((c) => c.id === id);

// campos
const nome = ref(cliente.nome);
const cnpj = ref(cliente.cnpj);
const email = ref(cliente.email);
const telefone = ref(cliente.telefone);
const endereco = ref(cliente.endereco);

function salvar() {
  if (!nome.value.trim() || !email.value.trim()) {
    alert("Preencha os campos obrigatórios!");
    return;
  }

  const index = clientes.findIndex((c) => c.id === id);

  clientes[index] = {
    ...clientes[index],
    nome: nome.value,
    cnpj: cnpj.value,
    email: email.value,
    telefone: telefone.value,
    endereco: endereco.value,
  };

  salvarClientes(clientes);

  alert("Cliente atualizado!");
  router.push(`/clientes/${id}`);
}
</script>

<template>
  <section class="cadastro">
    <h1>Editar Cliente</h1>

    <form @submit.prevent="salvar" class="form">
      <div class="campo">
        <label>Nome</label>
        <input v-model="nome" type="text" />
      </div>

      <div class="campo">
        <label>CNPJ</label>
        <input v-model="cnpj" type="text" />
      </div>

      <div class="campo">
        <label>Email</label>
        <input v-model="email" type="email" />
      </div>

      <div class="campo">
        <label>Telefone</label>
        <input v-model="telefone" type="text" />
      </div>

      <div class="campo">
        <label>Endereço</label>
        <input v-model="endereco" type="text" />
      </div>

      <button class="btn">Salvar Alterações</button>
    </form>
  </section>
</template>
