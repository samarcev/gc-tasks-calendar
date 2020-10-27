import Vue from "vue";
import App from "./App.vue";
import VueMeta from "vue-meta";
import "./registerServiceWorker";
import router from "./router";
import store from "./store";
import firebase from "firebase/app";
import vuetify from "./plugins/vuetify";
import VueTextareaAutosize from "vue-textarea-autosize";
import messagePlugin from "./utils/messagePlugin";
import "./registerServiceWorker";

Vue.use(VueTextareaAutosize);
Vue.use(messagePlugin);
Vue.use(VueMeta);

firebase.initializeApp({
  apiKey: "AIzaSyA5S_nlamWrQVv1JjC8JDhoVHST49UGoAo",
  authDomain: "tasks-calendar-golden-city.firebaseapp.com",
  databaseURL: "https://tasks-calendar-golden-city.firebaseio.com",
  projectId: "tasks-calendar-golden-city",
  storageBucket: "tasks-calendar-golden-city.appspot.com",
  messagingSenderId: "1041690763494",
  appId: "1:1041690763494:web:03f6f70e10c800682b5b27",
  measurementId: "G-ZXFEMKCRRH"
});
export const db = firebase.firestore();

let app;
Vue.config.productionTip = false;

firebase.auth().onAuthStateChanged(() => {
  if (!app) {
    app = new Vue({
      router,
      store,
      vuetify,
      render: h => h(App)
    }).$mount("#app");
  }
});
