<template>
  <div>
    <h1>Project Detail</h1>
    <div v-if="project">
      <h2>{{ project.title }}</h2>
      <p>{{ project.description }}</p>
      <p><strong>ID:</strong> {{ project.id }}</p>
    </div>
    <div v-else>
      <p>Project not found.</p>
    </div>
    <router-link to="/projects">← Back to projects</router-link>
  </div>
</template>

<script setup>

const allProjects = [
  { id: 1, title: 'Weather App', description: 'A weather dashboard.' },
  { id: 2, title: 'Task Manager', description: 'A Kanban board.' },
  { id: 3, title: 'Portfolio Site', description: 'This very site.' }
]

const project = allProjects.find(p => p.id === Number(props.id))
</script>

<style scoped>
h1 { color: #8e44ad; }
</style>