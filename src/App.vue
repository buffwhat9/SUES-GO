<template>
  <nav>
    <router-link to="/" class="nav-link">Go Platform</router-link>    
    <router-link to="/fupan" class="nav-link">AI Review</router-link>
    <router-link to="/sihuo" class="nav-link">AI Life & Death</router-link>
    <router-link to="/texun" class="nav-link">AI Training</router-link>
    <router-link to="/dingshi" class="nav-link">AI Patterns</router-link>
    <router-link to="/nengli" class="nav-link">AI Challenges</router-link>
    <router-link to="/caijv" class="nav-link">AI Gameplay</router-link>
    <router-link to="/taolun" class="nav-link">AI Discussion</router-link>
  </nav>
  <hr/>
  <router-view></router-view>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}

.nav-link {
  margin-right: 100px; /* 设置nav-link为围棋网,复盘,死活题等相互间的横向距离 */
}
</style>
