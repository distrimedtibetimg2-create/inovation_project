<script setup>
import { useRoute, useRouter } from "vue-router";
import { getClientes, salvarClientes } from "../utils/clientes";

const route = useRoute();
const router = useRouter();
const id = Number(route.params.id);
const clientes = getClientes();
const cliente = clientes.find((c) => c.id === id);

function excluir() {
  const confirmar = confirm("Tem certeza que deseja excluir este cliente?");
  if (!confirmar) return;

  const novaLista = clientes.filter((c) => c.id !== id);

  salvarClientes(novaLista);

  alert("Cliente excluído!");

  router.push("/");
}
</script>

<template>
  <section class="cadastro">
    <h1>Detalhes do Cliente</h1>

    <div class="form">
      <div class="campo">
        <label>Nome</label>
        <p>{{ cliente.nome }}</p>
      </div>

      <div class="campo">
        <label>CNPJ</label>
        <p>{{ cliente.cnpj }}</p>
      </div>

      <div class="campo">
        <label>Email</label>
        <p>{{ cliente.email }}</p>
      </div>

      <div class="campo">
        <label>Telefone</label>
        <p>{{ cliente.telefone }}</p>
      </div>

      <div class="campo">
        <label>Endereço</label>
        <p>{{ cliente.endereco }}</p>
      </div>

      <div style="display: flex; gap: 10px; margin-top: 15px">
        <button class="btn" @click="router.push(`/clientes/${cliente.id}/editar`)">Editar</button>

        <button class="btn-excluir" @click="excluir">Excluir</button>
      </div>
    </div>
  </section>
</template>
