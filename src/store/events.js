import axios from "axios";

const api = "http://localhost:3000";

export default {
  state: {
    events: [],
    status: ""
  },
  actions: {
    async GET_ALL_EVENTS({ commit }) {
      await axios.get(`${api}/events`).then(events => {
        const array = [];
        events.data.forEach(res => {
          let appData = res;
          appData.name = appData.username + " - " + appData.name;
          array.push(appData);
        });
        commit("setAllEvents", array);
      });
    },
    async POST_EVENT({ commit }, event) {
      await axios
        .post(`${api}/`, event, {
          headers: {
            "Content-Type": "application/json",
            token: localStorage.getItem("token")
          }
        })
        .then(res => {
          commit("Success");
          return res;
        })
        .catch(err => {
          console.log(err);
        });
    }
  },
  mutations: {
    setAllEvents(state, events) {
      state.events = events;
    }
  },
  getters: {
    events: s => s.events
  }
};
