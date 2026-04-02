<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const aberto = ref(false);
const menuRef = ref(null);

function toggleMenu() {
  aberto.value = !aberto.value;
}

function handleClickOutside(event) {
  if (!menuRef.value) return;

  if (!menuRef.value.contains(event.target) && !event.target.closest(".hamburger")) {
    aberto.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>
<template>
  <button class="hamburger" @click="toggleMenu">☰</button>
  <nav ref="menuRef" :class="['menu', { ativo: aberto }]">
    <ul>
      <li><button>Logística (não implementado)</button></li>
      <li><button>Rh (não implementado)</button></li>
      <li><button>Inovação (não implementado)</button></li>
      <li><button>TI (não implementado)</button></li>
      <li><button>Relatórios (não implementado)</button></li>
    </ul>
  </nav>
</template>
<style>
.hamburger {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 1000;
  font-size: 22px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
}
.menu {
  position: fixed;
  top: 0;
  left: 0;
  width: 200px;
  height: 100vh;
  background: var(--secondary);
  color: white;
  padding: 20px;
  transform: translateX(-100%);
  transition: 0.3s;
  z-index: 999;
}
.menu.ativo {
  transform: translateX(0);
  padding-top: 50px;
}
.menu ul {
  list-style: none;
  padding-left: 20px;
}
.menu li {
  margin: 15px 0;
}
/* lista */
.menu ul {
  list-style: none;
  padding: 0;
}
/* cada item */
.menu li {
  margin: 10px 0;
}
/* botão */
.menu button {
  width: 100%;
  padding: 10px;
  background: transparent;
  border: none;
  color: white;
  text-align: left;
  font-size: 14px;
  cursor: pointer;
  border-radius: 5px;
  transition: 0.2s;
}
/* hover */
.menu button:hover {
  background: var(--primary);
}
/* botão ativo (opcional) */
.menu button:active {
  background: var(--terciary);
}
</style>
