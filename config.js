/**
 * Конфигурация личной страницы-визитки intally
 */
window.CONFIG = {
  pageTitle: "intally — Ivan Dolinskiy",
  nickname: "intally",
  subtitle: "Ivan Dolinskiy",
  tagline: "dev · sound · gaming",
  avatar: "./avatar.png",
  statusGif: "./status.gif",

  // Укажите URL (например, "https://t.me/int4lly") для редиректа с телефонов.
  // Если строка пустая "", сайт корректно адаптируется под мобильные экраны.
  mobileRedirectUrl: "",

  links: [
    {
      id: "telegram",
      name: "Telegram",
      type: "url",
      url: "https://t.me/int4lly"
    },
    {
      id: "youtube",
      name: "YouTube",
      type: "url",
      url: "https://www.youtube.com/@johannesd-4239"
    },
    {
      id: "discord",
      name: "Discord",
      type: "copy",
      copyValue: "intally"
    },
    {
      id: "soundcloud",
      name: "SoundCloud",
      type: "url",
      url: "https://soundcloud.com/revotick"
    },
    {
      id: "steam",
      name: "Steam",
      type: "url",
      url: "https://steamcommunity.com/id/intally_/"
    },
    {
      id: "github",
      name: "GitHub",
      type: "url",
      url: "https://github.com/intallity"
    }
  ]
};
