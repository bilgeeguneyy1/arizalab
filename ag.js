/* Firebase Realtime Database bağlantı ayarları */

const AG = {
  baglan: function (dugum) {
    const adres = AYAR.DB_URL + "/" + dugum + ".json";

    return new EventSource(adres);
  }
};
