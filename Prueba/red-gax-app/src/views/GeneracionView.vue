<template>
<div class="container-md">
<div class="card mt-4">

<div class="card-header">
<h1>Lista de Generaciones</h1>
</div>

<div class="card-body">
<table class="table">

<thead>
<tr>
<th>Codigo</th>
<th>Nombre</th>
<th class="text-end">Acciones</th>
</tr>
</thead>

<tbody>
<tr
v-for="generacion in generaciones"
:key="generacion.id"
>
<td>{{ generacion.id }}</td>
<td>{{ generacion.nombre }}</td>

<td class="text-end">
<button class="btn btn-warning m-2">
Editar
</button>

<button class="btn btn-danger m-2">
Eliminar
</button>
</td>
</tr>
</tbody>

</table>
</div>

</div>
</div>
</template>

<script setup>

import { getAll } from "../services/generacionesService.js";
import { onMounted, ref } from "vue";

const generaciones = ref([]);

onMounted(async () => {

const data = await getAll();

generaciones.value = data.data;

console.log(generaciones.value);

});

</script>

<style scoped>
</style>