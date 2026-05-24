<template>
  <div class="p-4 bg-light rounded">
    <h1>Система «Кава-машина»</h1>

    <p>
      Клієнт-серверний застосунок створено з використанням Spring Boot 3,
      REST API, MySQL, Vue JS 3, axios, vue-router та Bootstrap.
    </p>

    <div class="mt-4">
      <RouterLink to="/drinks" class="btn btn-primary me-2">
        Перейти до напоїв
      </RouterLink>

      <RouterLink to="/customers" class="btn btn-secondary">
        Перейти до користувачів
      </RouterLink>
    </div>
  </div>
</template>