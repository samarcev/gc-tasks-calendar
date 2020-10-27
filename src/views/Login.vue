<template>
  <v-app id="inspire">
    <v-main>
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="4">
            <v-card class="elevation-12">
              <v-toolbar color="primary" dark flat>
                <v-toolbar-title>Авторизация</v-toolbar-title>
                <v-spacer></v-spacer>
              </v-toolbar>
              <v-card-text>
                <v-form>
                  <v-text-field
                    label="E-mail"
                    v-model="login"
                    prepend-icon="mdi-account"
                    type="email"
                    :rules="emailRules"
                  ></v-text-field>

                  <v-text-field
                    id="password"
                    label="Пароль"
                    v-model="password"
                    prepend-icon="mdi-lock"
                    type="password"
                  ></v-text-field>
                </v-form>
              </v-card-text>
              <v-card-actions class="justify-space-around">
                <router-link to="/register" style="text-decoration: none">
                  <v-icon>mdi-pencil</v-icon> Создать аккаунт</router-link
                >
                <v-btn color="primary" @click.prevent="Login()">Готово</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import messages from "../utils/messages";

export default {
  name: "Login",

  metaInfo: {
    title: "Авторизация"
  },
  data() {
    return {
      login: "",
      password: "",
      emailRules: [
        v => !!v || "Обязательное поле",
        v => /.+@.+\..+/.test(v) || "E-mail невалидный..."
      ]
    };
  },
  methods: {
    async Login() {
      const formData = {
        email: this.login,
        password: this.password
      };
      try {
        await this.$store.dispatch("login", formData);
        await this.$router.push("/home");
      } catch (e) {
        console.log(e);
      }
    }
  },
  computed: {
    error() {
      return this.$store.getters.error;
    }
  },
  watch: {
    error(fbError) {
      this.$error(messages[fbError.code] || "Что-то пошло не так...");
    }
  }
};
</script>

<style scoped>
body {
  height: 100vh;
  width: 100%;
  justify-content: center;
  align-items: center;
}
</style>
