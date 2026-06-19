<template>
  <div>
    <h1>My Projects</h1>
    <ul>
      <li v-for="project in projects" :key="project.id">
        <router-link :to="`/projects/${project.id}`">
          {{ project.title }}
        </router-link>
        <p>{{ project.description }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup>

const projects = [
  { id: 1, title: 'Weather App', description: 'A weather dashboard.' },
  { id: 2, title: 'Task Manager', description: 'A Kanban board.' },
  { id: 3, title: 'Portfolio Site', description: 'This very site.' }
]
</script>

<style scoped>

</style>