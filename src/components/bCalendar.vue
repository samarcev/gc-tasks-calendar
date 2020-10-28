<template>
  <v-row>
    <v-col>
      <v-sheet height="75">
        <v-toolbar flat color="white">
          <v-btn
            outlined
            fab
            small
            class="ml-0 pl-0"
            color="grey darken-2"
            @click="setToday"
          >
            <v-icon>
              mdi-home
            </v-icon>
          </v-btn>
          <v-btn text fab small color="grey darken-2" @click="prev">
            <v-icon small>mdi-chevron-left</v-icon>
          </v-btn>
          <v-btn text fab small color="grey darken-2" @click="getEvents">
            <v-icon small>
              mdi-refresh
            </v-icon>
          </v-btn>
          <v-btn text fab small color="grey darken-2" @click="next">
            <v-icon small>mdi-chevron-right</v-icon>
          </v-btn>
          <v-menu bottom>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                outlined
                small
                color="grey darken-2"
                v-bind="attrs"
                v-on="on"
              >
                <span>{{ filters[typeFilter] }}({{ filterItems.length }})</span>
                <v-icon small right>mdi-filter-menu</v-icon>
              </v-btn>
            </template>
            <v-list>
              <v-list-item @click="typeFilter = 'all'">
                <v-list-item-title>Все</v-list-item-title>
              </v-list-item>
              <v-list-item @click="typeFilter = 'photosession'">
                <v-list-item-title>Фотоссесия</v-list-item-title>
              </v-list-item>
              <v-list-item @click="typeFilter = 'meeting'">
                <v-list-item-title>Встреча</v-list-item-title>
              </v-list-item>
              <v-list-item @click="typeFilter = 'display'">
                <v-list-item-title>Показ</v-list-item-title>
              </v-list-item>
              <v-list-item @click="typeFilter = 'deal'">
                <v-list-item-title>Сделка</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
          <v-spacer class="mr-1"></v-spacer>
          <v-toolbar-title v-if="$refs.calendar" class="mr-3 d-none d-sm-flex">
            {{ $refs.calendar.title }}
          </v-toolbar-title>
          <v-menu bottom class="ml-2">
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                outlined
                small
                color="grey darken-2"
                v-bind="attrs"
                v-on="on"
              >
                <span>{{ typeToLabel[type] }}</span>
                <v-icon right>mdi-menu-down</v-icon>
              </v-btn>
            </template>
            <v-list>
              <v-list-item @click="type = 'month'">
                <v-list-item-title>Месяц</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = 'week'">
                <v-list-item-title>Неделя</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = '4day'">
                <v-list-item-title>4 дня</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = 'day'">
                <v-list-item-title>День</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </v-toolbar>
      </v-sheet>
      <v-sheet height="670">
        <v-calendar
          ref="calendar"
          v-model="focus"
          color="grey lighten-2"
          :events="filterItems"
          locale="ru"
          :weekdays="weekdays"
          :event-color="getEventColor"
          :first-interval="intervals.first"
          :interval-minutes="intervals.minutes"
          :interval-count="intervals.count"
          :interval-height="intervals.height"
          :type="type"
          @click:event="showEvent"
          @click:more="viewDay"
          @click:date="viewDay"
          @change="getEvents"
        ></v-calendar>
        <v-menu
          v-model="selectedOpen"
          :close-on-content-click="false"
          :activator="selectedElement"
          max-width="400px"
        >
          <v-card
            color="grey lighten-4"
            max-width="400px"
            v-if="!selectedEvent.completed"
          >
            <v-toolbar :color="getEventColor(selectedEvent)" dark>
              <v-btn
                icon
                v-if="
                  selectedEvent.uid === this.activeUid ||
                    this.activeUid === '1wg3fbkCRiU4zgdwkNFkO1Ki50D2'
                "
              >
                <v-icon
                  v-if="currentlyEditing !== selectedEvent.id"
                  @click.prevent="editEvent(selectedEvent)"
                  >mdi-pencil</v-icon
                >
                <v-icon v-else @click.prevent="updateEvent(selectedEvent)"
                  >mdi-content-save</v-icon
                >
              </v-btn>
              <v-btn
                icon
                v-if="
                  this.activeUid === selectedEvent.uid ||
                    this.activeUid === '1wg3fbkCRiU4zgdwkNFkO1Ki50D2'
                "
              >
                <v-icon @click.prevent="deleteEvent(selectedEvent.id)"
                  >mdi-delete</v-icon
                >
              </v-btn>
              <v-spacer></v-spacer>
              <v-toolbar-title
                v-html="selectedEvent.name"
                class="mx-1"
              ></v-toolbar-title>
              <v-spacer></v-spacer>
              <v-btn
                icon
                color="white"
                @click="closeEvent"
                rounded
                outlined
                small
                class="mx-2"
              >
                <v-icon small>
                  mdi-close
                </v-icon>
              </v-btn>
            </v-toolbar>
            <v-card-text>
              <form v-if="currentlyEditing !== selectedEvent.id">
                <v-chip
                  v-html="selectedEvent.tag"
                  :color="getColorChips(selectedEvent.tag)"
                  style="color: white"
                  class="mb-3"
                ></v-chip>
              </form>
              <form v-else>
                <v-select
                  v-model="selectedEvent.tag"
                  :items="itemsTag"
                  item-text="type"
                  :chips="chips"
                  label="Выберите тип задачи"
                ></v-select>
              </form>

              <h3 v-if="(currentlyCause || currentlyDie) !== selectedEvent.id">
                {{ String(selectedEvent.name).split("-")[1] }}
              </h3>
              <form v-else>
                <textarea-autosize
                  v-model="selectedEvent.causeCompleted"
                  type="text"
                  style="width: 100%; padding: 10px; border: 1px solid darkred"
                  autofocus
                  :min-height="30"
                  placeholder="Причина:"
                >
                </textarea-autosize>
              </form>
              <br />
              <form v-if="currentlyEditing !== selectedEvent.id">
                {{ selectedEvent.details }}
              </form>
              <form v-else>
                <textarea-autosize
                  v-model="selectedEvent.details"
                  type="text"
                  style="width: 100%"
                  :min-height="100"
                  placeholder="Добавьте подробностей"
                >
                </textarea-autosize>
              </form>
            </v-card-text>
            <v-card-actions
              v-if="
                this.activeUid === selectedEvent.uid ||
                  this.activeUid === '1wg3fbkCRiU4zgdwkNFkO1Ki50D2'
              "
            >
              <v-btn
                class="mx-1 white--text"
                small
                color="red darken-3"
                v-if="currentlyDie !== selectedEvent.id"
                @click.prevent="causeDiedEvent(selectedEvent)"
              >
                Отказ
              </v-btn>
              <v-btn
                color="red darken-2"
                class="white--text"
                small
                v-else
                @click.prevent="dieEvent(selectedEvent)"
              >
                Отказ
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn
                color="grey"
                small
                v-if="currentlyCause !== selectedEvent.id"
                @click.prevent="causeCompletedEvent(selectedEvent)"
              >
                <v-icon class="mr-1" small>mdi-check-circle</v-icon> Завершить
              </v-btn>
              <v-btn
                color="lime"
                small
                v-else
                @click.prevent="completedEvent(selectedEvent)"
              >
                <v-icon class="mr-1" small>mdi-check-circle</v-icon> Завершить
              </v-btn>
            </v-card-actions>
          </v-card>
          <v-card color="grey lighten-4" max-width="400px" v-else>
            <v-toolbar :color="getEventColor(selectedEvent)" dark>
              <v-btn icon disabled>
                <v-icon>mdi-check-circle</v-icon>
              </v-btn>
              <v-spacer></v-spacer>
              <v-toolbar-title v-html="selectedEvent.name"></v-toolbar-title>
              <v-spacer></v-spacer>
            </v-toolbar>
            <v-card-text>
              <form>
                <v-chip
                  v-html="selectedEvent.tag"
                  :color="getColorChips(selectedEvent.tag)"
                  style="color: white"
                  class="mb-3"
                ></v-chip>
              </form>
              <h3 color="red darken-2">
                {{ selectedEvent.died ? "Отказ." : "Задача завершена" }}
                Причина: {{ selectedEvent.causeCompleted }}
              </h3>
              <br />
              <form v-if="currentlyEditing !== selectedEvent.id">
                {{ selectedEvent.details }}
              </form>
            </v-card-text>
            <v-card-actions>
              <v-btn text color="secondary" @click="closeEvent">
                Закрыть
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-menu>
      </v-sheet>
      <v-btn
        class="mx-2 addBtn"
        fab
        dark
        large
        color="primary"
        @click="dialog = true"
      >
        <v-icon dark>mdi-plus</v-icon>
      </v-btn>
    </v-col>
    <!-- Modal addEvent-->
    <v-dialog v-model="dialog" max-width="500" style="z-index: 999999">
      <v-card>
        <v-container>
          <v-form @submit.prevent="addEvent">
            <v-text-field
              v-model="name"
              type="text"
              label="Название задачи"
              :rules="rules"
            ></v-text-field>
            <v-textarea
              v-model="details"
              auto-grow
              label="Описание задачи"
              rows="1"
              :rules="rules"
              clearable
            ></v-textarea>
            <v-row>
              <v-col>
                <v-text-field
                  v-model="start"
                  type="date"
                  label="Начало задачи"
                  :rules="rules"
                ></v-text-field>
              </v-col>
              <v-col>
                <v-text-field
                  v-model="end"
                  type="date"
                  label="Конец задачи"
                  :rules="rules"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col>
                <v-menu
                  ref="menuStart"
                  v-model="menuTimeStart"
                  :close-on-content-click="false"
                  :nudge-right="40"
                  :return-value.sync="timeStart"
                  transition="scale-transition"
                  offset-y
                  max-width="290px"
                  min-width="290px"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                      v-model="timeStart"
                      label="Время начала задачи"
                      readonly
                      v-bind="attrs"
                      v-on="on"
                      prepend-inner-icon="mdi-clock"
                    ></v-text-field>
                  </template>
                  <v-time-picker
                    v-if="menuTimeStart"
                    v-model="timeStart"
                    full-width
                    format="24hr"
                    @click:minute="$refs.menuStart.save(timeStart)"
                  ></v-time-picker>
                </v-menu>
              </v-col>
              <v-col>
                <v-menu
                  ref="menu"
                  v-model="menuTimeEnd"
                  :close-on-content-click="false"
                  :nudge-right="40"
                  :return-value.sync="timeEnd"
                  transition="scale-transition"
                  offset-y
                  max-width="290px"
                  min-width="290px"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                      v-model="timeEnd"
                      label="Время окончания задачи"
                      readonly
                      v-bind="attrs"
                      v-on="on"
                      prepend-inner-icon="mdi-clock"
                    ></v-text-field>
                  </template>
                  <v-time-picker
                    v-if="menuTimeEnd"
                    v-model="timeEnd"
                    full-width
                    format="24hr"
                    @click:minute="$refs.menu.save(timeEnd)"
                  ></v-time-picker>
                </v-menu>
              </v-col>
            </v-row>
            <v-select
              v-model="tag"
              :items="itemsTag"
              item-text="type"
              :rules="rules"
              :chips="chips"
              label="Выберите тип задачи"
              requried
            ></v-select>
            <v-btn
              type="submit"
              color="primary"
              @click.stop="dialog !== dialog"
              :disabled="addEventBtn"
            >
              Добавить задачу
            </v-btn>
          </v-form>
        </v-container>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import firebase from "firebase";
import { mapActions } from "vuex";
const intervalsDefault = {
  first: 8,
  minutes: 60,
  count: 16,
  height: 48
};
export default {
  name: "bCalendar",
  data: () => ({
    //Фильтры
    typeFilter: "all",
    filters: {
      all: "Все",
      photosession: "Фотосессия",
      deal: "Сделка",
      meeting: "Встреча",
      display: "Показ"
    },

    //rules
    rules: [value => !!value || "Обязательное поле."],
    intervals: intervalsDefault,

    // Поля задач в календаре
    today: new Date().toISOString().substr(0, 10),
    focus: new Date().toISOString().substr(0, 10),
    type: "month",
    weekdays: [1, 2, 3, 4, 5, 6, 0],
    typeToLabel: {
      month: "Месяц",
      week: "Неделя",
      day: "День",
      "4day": "4 дня"
    },
    name: null,
    details: null,
    start: null,
    end: null,
    currentlyEditing: null,
    currentlyCause: null,
    currentlyDie: null,
    selectedEvent: {},
    selectedElement: null,
    selectedOpen: false,
    events: [],
    dialog: false,
    tag: null,
    username: null,
    uid: null,
    activeUid: firebase.auth().currentUser.uid,

    //add Event button
    addEventBtn: false,

    //Выбор элементов в тэгах
    itemsTag: [
      {
        type: "Фотосессия",
        color: "orange darken-1"
      },
      {
        type: "Показ",
        color: "blue-grey darken-2"
      },
      {
        type: "Сделка",
        color: "green darken-1"
      },
      {
        type: "Встреча",
        color: "deep-purple darken-3"
      }
    ],
    multiple: true,
    chips: false,

    //Time picker
    timeStart: "",
    timeEnd: "",
    menuTimeStart: false,
    menuTimeEnd: false
  }),
  mounted() {
    this.getEvents();
  },
  methods: {
    ...mapActions(["GET_ALL_EVENTS"]),
    ...mapActions(["POST_EVENT"]),
    ...mapActions(["REMOVE_EVENT"]),
    ...mapActions(["UPDATE_EVENT"]),

    async getEvents() {
      await this.GET_ALL_EVENTS();
      this.events = this.$store.state.events.events;
    },
    async addEvent() {
      this.addEventBtn = true;
      let start = this.start.substr(0, 10);
      let end = this.end.substr(0, 10);
      if (this.timeStart !== "") {
        this.start = this.start + " " + this.timeStart;
        start = this.start.substr(0, 16);
      }
      if (this.timeEnd !== "") {
        this.end = this.end + " " + this.timeEnd;
        end = this.end.substr(0, 16);
      }
      if (this.name && this.details && this.start && this.end && this.tag) {
        const uuid = require("uniqid");
        let event = {
          id: uuid(),
          name: this.name,
          details: this.details,
          start: start,
          end: end,
          tag: this.tag,
          username: this.$store.getters.info.name,
          uid: firebase.auth().currentUser.uid,
          completed: false,
          died: false,
          causeCompleted: ""
        };
        await this.POST_EVENT(event);
      } else {
        alert("Проверьте все-ли поля заполнены....");
      }
      await this.getEvents();
      this.addEventBtn = false;
      this.dialog = false;
      this.name = "";
      this.details = "";
      this.start = "";
      this.end = "";
      this.color = "#1976d2";
      this.tag = "";
      this.username = "";
      this.uid = "";
      this.timeStart = "";
      this.timeEnd = "";
      start = "";
      end = "";
      this.causeCompleted = "";
    },
    async deleteEvent(ev) {
      await this.REMOVE_EVENT(ev);
      this.selectedOpen = false;
      await this.getEvents();
    },
    async updateEvent(ev) {
      await this.UPDATE_EVENT({
        id: this.currentlyEditing,
        data: {
          details: ev.details,
          tag: ev.tag
        }
      });
      this.selectedOpen = false;
      this.currentlyEditing = null;
    },
    async completedEvent(ev) {
      ev.completed = true;
      await this.UPDATE_EVENT({
        id: this.currentlyCause,
        data: {
          completed: ev.completed,
          causeCompleted: ev.causeCompleted
        }
      });
      await this.getEvents();
      this.selectedOpen = false;
      this.currentlyCause = null;
    },
    async dieEvent(ev) {
      ev.died = true;
      let appData = {
        name: ev.name.split("-")[1],
        details: ev.details,
        start: ev.start,
        end: ev.end,
        tag: ev.tag,
        username: ev.username,
        uid: ev.uid,
        completed: true,
        died: ev.died,
        causeCompleted: ev.causeCompleted
      };
      await this.UPDATE_EVENT({
        id: this.currentlyDie,
        data: appData
      });
      console.log(appData);
      this.currentlyDie = null;
      await this.getEvents();
      this.selectedOpen = false;
    },
    editEvent(ev) {
      this.currentlyEditing = ev.id;
    },
    causeCompletedEvent(ev) {
      this.currentlyDie = null;
      this.currentlyCause = ev.id;
    },
    causeDiedEvent(ev) {
      this.currentlyCause = null;
      this.currentlyDie = ev.id;
    },
    viewDay({ date }) {
      this.focus = date;
      this.type = "day";
    },
    getEventColor(ev) {
      let color;
      this.itemsTag.forEach(obj => {
        if (ev.tag === obj.type) {
          color = obj.color;
          if (ev.completed) {
            if (ev.died) {
              color = "red";
            } else {
              color = "primary";
            }
          }
        }
      });
      return color;
    },
    getColorChips(tag) {
      let color;
      this.itemsTag.forEach(obj => {
        if (tag === obj.type) {
          color = obj.color;
        }
      });
      return color;
    },
    setToday() {
      this.focus = "";
    },
    prev() {
      this.$refs.calendar.prev();
    },
    next() {
      this.$refs.calendar.next();
    },
    showEvent({ nativeEvent, event }) {
      const open = () => {
        this.selectedEvent = event;
        this.selectedElement = nativeEvent.target;
        setTimeout(() => (this.selectedOpen = true), 10);
      };

      if (this.selectedOpen) {
        this.selectedOpen = false;
        setTimeout(open, 10);
      } else {
        open();
      }

      nativeEvent.stopPropagation();
    },
    closeEvent() {
      this.currentlyEditing = null;
      this.currentlyCause = null;
      this.currentlyDie = null;
      this.selectedOpen = false;
    }
  },
  computed: {
    filterItems() {
      return this.events.filter(ev => {
        if (this.typeFilter === "all") {
          return ev;
        } else if (this.filters[this.typeFilter] === ev.tag) {
          return ev;
        }
      });
    }
  }
};
</script>

<style scoped>
.addBtn {
  position: fixed;
  bottom: 40px;
  right: 40px;
  z-index: 1;
}
</style>
