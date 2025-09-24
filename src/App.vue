<template>
  <h1>Hello App!</h1>
  <p>
    <strong>Current route path:</strong> {{ $route.fullPath }}
  </p>
  <nav class="text-xl flex flex-col gap-4">
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink>
    <RouterLink to="/three1">Go to Three</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>
