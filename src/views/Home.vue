<template>
  <v-app id="inspire">
    <v-navigation-drawer v-model="drawer" app clipped>
      <v-list dense>
        <!--   <v-list-item link>
           <v-list-item-action>
             <v-icon>mdi-cog</v-icon>
           </v-list-item-action>
           <v-list-item-content>
             <v-list-item-title>Settings</v-list-item-title>
           </v-list-item-content>
         </v-list-item> -->
      </v-list>
      <navbar />
    </v-navigation-drawer>
    <v-card color="grey lighten-2" flat tile>
      <v-toolbar dense>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
        <v-toolbar-title class="d-none d-sm-flex"
          >Календарь задач</v-toolbar-title
        >
        <v-spacer></v-spacer>
        <v-icon>mdi-profile</v-icon>
        {{ username }}
        <v-switch class="mx-2 mt-5 d-none" v-model="switchSubscribe">
          <template v-slot:label>
            <v-icon v-if="switchSubscribe === true" color="primary"
              >mdi-bell</v-icon
            >
            <v-icon v-else>mdi-bell-off</v-icon>
          </template>
        </v-switch>
      </v-toolbar>
    </v-card>
    <v-main style="padding: 0;">
      <v-container fluid>
        <calendar />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import Navbar from "../components/Navbar";
import Calendar from "../components/bCalendar";
import messages from "../utils/messages";

export default {
  name: "Home",
  components: { Navbar, Calendar },
  props: {
    source: String
  },
  metaInfo: {
    title: "Календарь задач"
  },
  data: () => ({
    drawer: false,
    left: false,
    switchSubscribe: false
  }),
  computed: {
    username() {
      return this.$store.getters.info.name;
    },
    error() {
      return this.$store.getters.error;
    }
  },
  async mounted() {
    if (messages[this.$route.query.message]) {
      await this.$message(messages[this.$route.query.message]);
    }
    if (!this.$store.getters.info.name) {
      await this.$store.dispatch("fetchInfo");
    }
  },
  watch: {
    error(fbError) {
      this.$error(messages[fbError.code] || "Что-то пошло не так...");
    }
  }
};
</script>

<style scoped></style>
