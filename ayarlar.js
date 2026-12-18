/* =========================================================
   Padelizm — gelir ayarları
   Bu dosyadaki boş alanları doldurman yeterli; kodun geri
   kalanına dokunmana gerek yok. Boş bırakılan özellik kapalı
   kalır ve site bugünkü gibi çalışmaya devam eder.
   ========================================================= */
window.PADELIZM = {

  /* 1) ZİYARETÇİ ÖLÇÜMÜ — Google Analytics 4
     analytics.google.com > Yönetici > Veri akışları > Web
     "Ölçüm kimliği" (G-XXXXXXXXXX) buraya. */
  ga4: "G-N7MNFJ0868",

  /* 2) BÜLTEN — e-posta adreslerinin gideceği servis
     endpoint : formun gönderileceği adres
     emailField: e-posta alanının adı
     Örnekler:
       MailerLite  -> endpoint: "https://assets.mailerlite.com/jsonp/HESAP_ID/forms/FORM_ID/subscribe",
                      emailField: "fields[email]"
       Google Form -> endpoint: "https://docs.google.com/forms/d/e/FORM_ID/formResponse",
                      emailField: "entry.123456789"
     Not: MailerLite'ta "dashboard.mailerlite.com" adresi yönlendirme yapar ve
     kayıt kaybolur; mutlaka "assets.mailerlite.com" kullan.
     Boşken form eskisi gibi sadece teşekkür mesajı gösterir. */
  newsletter: { endpoint: "https://assets.mailerlite.com/jsonp/2875792/forms/207176899343942739/subscribe", emailField: "fields[email]" },

  /* 3) ÖNE ÇIKAN KULÜPLER (ücretli listeleme)
     Kort rehberindeki kulüp adını birebir yaz. Kulüp listenin başına
     çıkar, vurgulu görünür ve "Sponsorlu" etiketi alır (yasal zorunluluk).
     link: rezervasyon ya da kulüp sitesi (isteğe bağlı)
     Örnek:
       "Orange Padel Club Westpark": { link: "https://..." },
  */
  featured: {
  },

  /* 4) SATIŞ ORTAKLIĞI (affiliate) LİNKLERİ
     Raket testi (ana sayfa): "Marka Model" -> senin affiliate linkin.
     Boş bırakılan modeller Google Alışveriş aramasına gider. */
  finder: {
    "Nox ML10 Pro Cup": "",
    "Adidas Adipower CTRL": "",
    "Babolat Contact": "",
    "Nox AT10 Genius": "",
    "Babolat Air Viper": "",
    "Bullpadel Neuron": "",
    "Adidas Metalbone": "",
    "Babolat Technical Viper": "",
    "Bullpadel Vertex 04": ""
  },

  /* Rehberlerdeki ürün linkleri: üretici sayfası -> senin affiliate linkin.
     Doldurulan linkler sayfada otomatik değişir ve sayfaya
     "satış ortaklığı" açıklaması eklenir (yasal zorunluluk). */
  links: {
    "https://noxsport.com/en/products/blister-overgrips-tacky-blanco-3-unidades": "",
    "https://noxsport.com/en/products/cajon-de-24-botes-de-3-bolas-nerbo-speed": "",
    "https://noxsport.com/en/products/calzado-at10-pro-black-white": "",
    "https://noxsport.com/en/products/calzado-ml10-hexa-black-white": "",
    "https://noxsport.com/en/products/equation-hard-advanced-2027": "",
    "https://noxsport.com/en/products/overgrips-pro-12-unidades-blanco": "",
    "https://noxsport.com/en/products/pala-ventus-control-3k-miguel-lamperti-2027": "",
    "https://noxsport.com/en/products/pala-x-zero-blue": "",
    "https://noxsport.com/en/products/paletero-pro-series-azul-marino-2023": "",
    "https://noxsport.com/en/products/paletero-street-series-sky-blue": "",
    "https://noxsport.com/en/products/pro-cup-soft-agustin-tapia-2027": "",
    "https://noxsport.com/en/products/ventus-12k-hybrid-lite-2027": "",
    "https://www.babolat.com/gb/ace-x3/501104.html": "",
    "https://www.babolat.com/gb/air-origin/150153.html": "",
    "https://www.babolat.com/gb/air-veron-2.6/150180.html": "",
    "https://www.babolat.com/gb/counter-origin/150154.html": "",
    "https://www.babolat.com/gb/counter-vertuo-2.6/150185.html": "",
    "https://www.babolat.com/gb/counter-viper-2.6/150177.html": "",
    "https://www.babolat.com/gb/court-backpack-lite/759023.html": "",
    "https://www.babolat.com/gb/court-x3/501098.html": "",
    "https://www.babolat.com/gb/jet-viva-men/4153-30F26934A.html": "",
    "https://www.babolat.com/gb/movea-2-men/1114-3A0F26B571.html": "",
    "https://www.babolat.com/gb/premura-3-men/1113-3A0F26B752.html": "",
    "https://www.babolat.com/gb/pro-tour-2.0-x3/653053.html": "",
    "https://www.babolat.com/gb/rh-pro-padel/759020.html": "",
    "https://www.babolat.com/gb/sensa-rise-women/1045-3A1F25C950.html": "",
    "https://www.babolat.com/gb/stima-spirit/150129.html": "",
    "https://www.babolat.com/gb/stima-vita/150155.html": "",
    "https://www.babolat.com/gb/technical-veron-3.0/150183.html": "",
    "https://www.babolat.com/gb/technical-viper-3.0/150175.html": "",
    "https://www.babolat.com/gb/vs-original-x3/653040.html": "",
  }
};
