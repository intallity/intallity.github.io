/**
 * Конфигурация личной страницы-визитки intally
 */
window.CONFIG = {
  pageTitle: "intally — Ivan Dolinskiy",
  nickname: "intally",
  subtitle: "Ivan Dolinskiy",
  avatar: "./avatar.png",
  statusGif: "./status.gif",

  // Укажите URL (например, "https://t.me/int4lly") для редиректа с телефонов.
  // Если строка пустая "", сайт корректно адаптируется под мобильные экраны.
  mobileRedirectUrl: "",

  links: [
    {
      id: "telegram",
      name: "Telegram",
      group: "contact",
      type: "url",
      url: "https://t.me/int4lly"
    },
    {
      id: "discord",
      name: "Discord",
      group: "contact",
      type: "copy",
      copyValue: "intally"
    },
    {
      id: "youtube",
      name: "YouTube",
      group: "platforms",
      type: "url",
      url: "https://www.youtube.com/@johannesd-4239"
    },
    {
      id: "soundcloud",
      name: "SoundCloud",
      group: "platforms",
      type: "url",
      url: "https://soundcloud.com/revotick"
    },
    {
      id: "steam",
      name: "Steam",
      group: "platforms",
      type: "url",
      url: "https://steamcommunity.com/id/intally_/"
    },
    {
      id: "github",
      name: "GitHub",
      group: "platforms",
      type: "url",
      url: "https://github.com/intallity"
    }
  ]
};
