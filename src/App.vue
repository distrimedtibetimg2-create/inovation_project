<script setup>
import { useRouter } from "vue-router";
import TheNav from "./components/TheNav.vue";
import homeIcon from "./assets/home-button.png";
const router = useRouter();
function irHome() {
  router.push("/");
}
</script>
<template>
  <header class="header">
    <h1>Intranet Distrimed</h1>
    <button class="home-button" @click="irHome">
      <img :src="homeIcon" alt="Home" />
    </button>
    <TheNav />
  </header>
  <main class="container">
    <router-view />
  </main>
  <footer class="footer">Desenvolvido por Erick Martins</footer>
</template>
