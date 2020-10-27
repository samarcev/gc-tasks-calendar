module.exports = {
  transpileDependencies: ["vuetify"],
  pwa: {
    name: "Календарь задач",
    themeColor: "#1976d2",
    msTileColor: "#ffffff",
    appleMobileWebAppCapable: "yes",
    appleMobileWebAppStatusBarStyle: "black",

    // настройки манифеста
    manifestOptions: {
      display: "landscape",
      background_color: "#1976d2"
      // ...другие настройки манифеста...
    }
  }
};
