<script setup>
import { ref } from "vue";
const nome = ref("");
const cnpj = ref("");
const email = ref("");
const telefone = ref("");
const endereco = ref("");
function salvar() {
  if (!nome.value.trim() || !email.value.trim() || !cnpj.value.trim()) {
    alert("Preencha os campos obrigatórios!");
    return;
  }

  const clientes = JSON.parse(localStorage.getItem("clientes")) || [];

  const novoCliente = {
    id: Date.now(),
    nome: nome.value,
    cnpj: cnpj.value,
    email: email.value,
    telefone: telefone.value,
    endereco: endereco.value,
  };

  clientes.push(novoCliente);

  localStorage.setItem("clientes", JSON.stringify(clientes));

  // limpar form
  nome.value = "";
  cnpj.value = "";
  email.value = "";
  telefone.value = "";
  endereco.value = "";

  alert("Cliente cadastrado!");
}
</script>
<template>
  <section class="cadastro">
    <h1>Cadastro de Clientes</h1>
    <form @submit.prevent="salvar" class="form">
      <div class="campo">
        <label>Nome</label>
        <input v-model="nome" type="text" />
      </div>
      <div class="campo">
        <label>Cnpj</label>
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
      <button type="submit" class="btn">SALVAR</button>
    </form>
  </section>
</template>
