<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <RouterLink class="navbar-brand" to="/">Кава-машина</RouterLink>

        <div class="navbar-nav">
          <RouterLink class="nav-link" to="/">Головна</RouterLink>
          <RouterLink class="nav-link" to="/drinks">Напої</RouterLink>
          <RouterLink class="nav-link" to="/customers">Користувачі</RouterLink>
        </div>
      </div>
    </nav>

    <main class="container mt-4">
      <RouterView />
    </main>
  </div>
</template>