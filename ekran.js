
const VERI_ADRESI = AYAR.DB_URL + "/" + AYAR.DUGUM + ".json";

const form = document.getElementById("arizaForm");
const kayitlar = document.getElementById("kayitlar");

let duzenlenenId = null;

async function listele() {
  try {
    const cevap = await fetch(VERI_ADRESI);
    if (!cevap.ok) throw new Error("Veriler alınamadı");

    const veriler = await cevap.json();
    kayitlar.innerHTML = "";

    if (!veriler) {
      kayitlar.textContent = "Henüz arıza kaydı bulunmuyor.";
      return;
    }

    Object.entries(veriler).forEach(([id, ariza]) => {
      const kutu = document.createElement("div");
      kutu.className = "kayit";

      const baslik = document.createElement("h3");
      baslik.textContent = ariza.baslik || "";

      const aciklama = document.createElement("p");
      aciklama.textContent = ariza.aciklama || "";

      const konum = document.createElement("p");
      konum.textContent = "Konum: " + (ariza.konum || "");

      const durum = document.createElement("p");
      durum.textContent = "Durum: " + (ariza.durum || "");

      const duzenle = document.createElement("button");
      duzenle.textContent = "Düzenle";
      duzenle.onclick = () => {
        document.getElementById("baslik").value = ariza.baslik || "";
        document.getElementById("aciklama").value = ariza.aciklama || "";
        document.getElementById("konum").value = ariza.konum || "";
        document.getElementById("durum").value = ariza.durum || "Bekliyor";
        duzenlenenId = id;
        window.scrollTo(0, 0);
      };

      const sil = document.createElement("button");
      sil.textContent = "Sil";
      sil.style.background = "#c0392b";
      sil.onclick = () => silAriza(id);

      kutu.append(baslik, aciklama, konum, durum, duzenle, sil);
      kayitlar.appendChild(kutu);
    });
  } catch (hata) {
    kayitlar.textContent = "Hata: " + hata.message;
  }
}

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const ariza = {
    baslik: document.getElementById("baslik").value.trim(),
    aciklama: document.getElementById("aciklama").value.trim(),
    konum: document.getElementById("konum").value.trim(),
    durum: document.getElementById("durum").value
  };

  try {
    let adres = VERI_ADRESI;
    let yontem = "POST";

    if (duzenlenenId) {
      adres = AYAR.DB_URL + "/" + AYAR.DUGUM + "/" + duzenlenenId + ".json";
      yontem = "PATCH";
    }

    const cevap = await fetch(adres, {
      method: yontem,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ariza)
    });

    if (!cevap.ok) throw new Error("Kayıt işlemi başarısız");

    form.reset();
    duzenlenenId = null;
    listele();
    alert("İşlem başarılı!");
  } catch (hata) {
    alert("Hata: " + hata.message);
  }
});

async function silAriza(id) {
  if (!confirm("Bu arızayı silmek istiyor musun?")) return;

  try {
    const cevap = await fetch(
      AYAR.DB_URL + "/" + AYAR.DUGUM + "/" + id + ".json",
      { method: "DELETE" }
    );

    if (!cevap.ok) throw new Error("Silme başarısız");

    listele();
    alert("Arıza silindi.");
  } catch (hata) {
    alert("Hata: " + hata.message);
  }
}

listele();

// Firebase verilerini düzenli aralıklarla kontrol et.
setInterval(listele, 5000);

