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
          appData.id = res.id;
          appData.name = appData.username + " - " + appData.name;
          array.push(appData);
        });
        commit("setAllEvents", array);
      });
    },
    async POST_EVENT({ dispatch, commit }, event) {
      const uid = await dispatch("getUid");
      await axios
        .post(`${api}/events/`, event, {
          headers: {
            Authorization: uid
          }
        })
        .then(res => {
          commit("Success", "Success");
          return res;
        })
        .catch(err => {
          commit("Success", err);
        });
    },
    async REMOVE_EVENT({ dispatch, commit }, id) {
      const uid = await dispatch("getUid");
      await axios
        .delete(`${api}/events/${id}`, {
          headers: {
            Authorization: uid
          }
        })
        .then(res => {
          console.log("Deleted");
          return res;
        })
        .catch(err => {
          commit("Status");
          return err;
        });
    },
    async UPDATE_EVENT({ dispatch }, { id, data }) {
      const uid = dispatch("getUid");
      await axios
        .patch(`${api}/events/${id}`, data, {
          headers: {
            Authorization: uid
          }
        })
        .then(res => {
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
    },
    Success(state, msg) {
      state.status = msg;
    }
  },
  getters: {
    events: s => s.events
  }
};
