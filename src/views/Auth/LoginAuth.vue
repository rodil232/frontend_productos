<template>
  <div class="login-container">
    <div class="login-box">
      <h1>Iniciar Sesión</h1>
      <form @submit.prevent="login">
        <input type="email" v-model="email" placeholder="Correo electrónico" />
        <input type="password" v-model="password" placeholder="Contraseña" />
        <button type="submit">Entrar</button>
      </form>
      <p v-if="errorMsg" class="error-text">{{ errorMsg }}</p>
    </div>
  </div>
</template>

<script>
import productApi from "../../api/productApi"; // Axios configurado con baseURL

export default {
  name: "LoginAuth",
  data() {
    return {
      email: "",
      password: "",
      errorMsg: ""
    };
  },
  methods: {
    async login() {
      this.errorMsg = ""; // limpiar errores previos

      if (!this.email || !this.password) {
        this.errorMsg = "Por favor llena todos los campos";
        return;
      }

      try {
        const res = await productApi.post("/api/login", {
          email: this.email,
          password: this.password
        });

        if (res.data.token) {
          localStorage.setItem("auth_token", res.data.token); // guardar token
          this.$router.push("/dashboard"); // redirigir al dashboard
        } else {
          this.errorMsg = "Correo o contraseña incorrectos";
        }
      } catch (err) {
        if (err.response && err.response.status === 401) {
          this.errorMsg = "Correo o contraseña incorrectos";
        } else {
          this.errorMsg = "Error al conectar con el servidor";
        }
      }
    }
  }
};
</script>

<style scoped>
html, body {
  height: 100%;
  margin: 0;
  background-color: #d0d0d0;
}

.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Arial, sans-serif;
}

.login-box {
  background-color: #fff;
  padding: 50px 40px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  width: 400px;
  text-align: center;
}

.login-box h1 {
  margin-bottom: 25px;
  font-size: 1.8rem;
  color: #333;
}

input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 6px;
  border: 1px solid #aaa;
}

button {
  width: 100%;
  padding: 12px;
  margin-top: 15px;
  border: none;
  border-radius: 6px;
  background-color: #4facfe;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background-color: #3b8edc;
}

.error-text {
  color: red;
  margin-top: 10px;
  font-size: 0.9rem;
}
</style>
