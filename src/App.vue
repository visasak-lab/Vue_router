<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
      <router-link to="/projects">Projects</router-link>
      <router-link to="/contact">Contact</router-link>
    </nav>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style>
* {
  box-sizing: border-box;
   padding: 30px 70px;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f4f7fa;
  color: #333;
}

#app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.navbar {
  background: #1e2a3a;
  padding: 1rem 2rem;
  border-radius: 8px;
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 24px;      
  padding: 10px 24px;  
  width: 100%;
}
.router-link-active {
  color: #42b883;
}

.content {
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  min-height: 400px;
}
</style>