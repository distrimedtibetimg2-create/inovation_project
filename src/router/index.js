import { createRouter, createWebHistory } from "vue-router";
import PaginaInicial from "../components/PaginaInicial.vue";
import CadastroCliente from "../components/CadastroCliente.vue";
import ListaClientes from "../components/ListaClientes.vue";
import DetalheCliente from "../components/DetalheCliente.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: PaginaInicial,
    },
    {
      path: "/cadastro",
      component: CadastroCliente,
    },
    {
      path: "/clientes",
      component: ListaClientes,
    },
    {
      path: "/clientes/:id",
      component: DetalheCliente,
    },
    {
      path: "/clientes/:id/editar",
      component: () => import("../components/EditarCliente.vue"),
    },
  ],
});
export default router;
