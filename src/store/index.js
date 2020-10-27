import Vue from "vue";
import Vuex from "vuex";
//modules
import auth from "./auth";
import info from "./info";
import events from "./events";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    error: null
  },
  mutations: {
    setError(state, error) {
      state.error = error;
    },
    clearError(state) {
      state.error = null;
    }
  },
  getters: {
    error: s => s.error
  },
  actions: {},
  modules: {
    auth,
    info,
    events
  }
});
