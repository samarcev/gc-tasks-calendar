<template>
  <v-app id="inspire">
    <v-main>
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="4">
            <v-card class="elevation-12">
              <v-toolbar color="primary" dark flat>
                <v-toolbar-title>Регистрация</v-toolbar-title>
                <v-spacer></v-spacer>
                <router-link to="/"> <v-icon>mdi-home</v-icon> </router-link>
              </v-toolbar>
              <v-card-text>
                <v-form ref="form" v-model="valid">
                  <v-text-field
                    label="Фамилия Имя"
                    v-model="name"
                    prepend-icon="mdi-account"
                    type="text"
                    :rules="rules"
                  ></v-text-field>

                  <v-text-field
                    label="E-mail"
                    v-model="login"
                    prepend-icon="mdi-email"
                    type="email"
                    :rules="emailRules"
                  ></v-text-field>

                  <v-text-field
                    id="password"
                    label="Пароль"
                    v-model="password"
                    prepend-icon="mdi-lock"
                    type="password"
                    :rules="rulesPass"
                  ></v-text-field>

                  <v-text-field
                    id="password2"
                    label="Повторите пароль"
                    v-model="password2"
                    prepend-icon="mdi-lock"
                    type="password"
                    :rules="rulesPass"
                  ></v-text-field>
                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn
                      color="primary"
                      @click.prevent="validate()"
                      :disabled="!valid"
                      >Регистрация</v-btn
                    >
                    <v-spacer></v-spacer>
                  </v-card-actions>
                </v-form>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-spacer></v-spacer>
                  <v-btn color="secondary" to="/login">Вход</v-btn>
                </v-card-actions>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { mapActions } from "vuex";
export default {
  name: "Register",
  metaInfo: {
    title: "Регистрация"
  },
  data() {
    return {
      name: "",
      login: "",
      password: "",
      password2: "",

      valid: true,
      emailRules: [
        v => !!v || "Обязательное поле",
        v => /.+@.+\..+/.test(v) || "E-mail невалидный"
      ],
      rules: [value => !!value || "Обязательное поле."],
      rulesPass: [
        v => !!v || "Обязательное поле",
        v => v.length > 6 || "Не менее 6 символов"
      ]
    };
  },
  methods: {
    ...mapActions(["Register"]),
    async registerUser() {
      const formData = {
        email: this.login,
        password: this.password,
        name: this.name
      };

      if (this.password === this.password2) {
        try {
          await this.Register(formData);
          await this.$router.push("/");
        } catch (e) {
          console.log(e);
        }
      }
    },
    validate() {
      this.$refs.form.validate();
      this.registerUser();
    }
  }
};
</script>

<style scoped></style>
