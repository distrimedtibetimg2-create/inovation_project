<script setup>
import { ref } from "vue";
import { getClientes } from "../utils/clientes";
import { useRouter } from "vue-router";

const clientes = ref(getClientes());
const router = useRouter();

function verDetalhes(cliente) {
  router.push(`/clientes/${cliente.id}`);
}
</script>

<template>
  <div>
    <div v-for="cliente in clientes" :key="cliente.id" class="linha">
      <div class="info">
        <span @click="verDetalhes(cliente)" style="cursor: pointer">
          {{ cliente.nome }}
        </span>
      </div>
    </div>
  </div>
</template>
