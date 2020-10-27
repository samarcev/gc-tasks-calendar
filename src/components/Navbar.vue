<template>
  <nav>
    <v-list dense style="position: absolute; bottom: 0; right: 0; left: 0">
      <v-list-item link @click.prevent="Logout()">
        <v-list-item-action>
          <v-icon>mdi-login</v-icon>
        </v-list-item-action>
        <v-list-item-content>
          <v-list-item-title>Выход</v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  props: {
    source: String
  },
  data: () => ({
    drawer: null,
    left: false
  }),
  methods: {
    async Logout() {
      await this.$store.dispatch("logout");
      await this.$router.replace("/login?message=logout");
    }
  }
};
</script>

<style scoped></style>
