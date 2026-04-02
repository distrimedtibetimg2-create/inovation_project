export function getClientes() {
  const dados = localStorage.getItem("clientes");
  return dados ? JSON.parse(dados) : [];
}
export function salvarClientes(lista) {
  localStorage.setItem("clientes", JSON.stringify(lista));
}
