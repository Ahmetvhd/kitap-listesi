let liste = document.querySelector("#liste")
let hepsi = document.querySelector("#hepsi")
let tarih = document.querySelector("#tarih")
let roman = document.querySelector("#roman")
let masal = document.querySelector("#masal")
let distopya = document.querySelector("#distopya")

const kitaplar = [
    { id: 1, ad: "1984", yazar: "George Orwell", tur: "Distopya", yil: 1949, fiyat: 120 },
    { id: 2, ad: "Hayvan Çiftliği", yazar: "George Orwell", tur: "Politik", yil: 1945, fiyat: 85 },
    { id: 3, ad: "Küçük Prens", yazar: "Antoine de Saint-Exupéry", tur: "Masal", yil: 1943, fiyat: 75 },
    { id: 4, ad: "Suç ve Ceza", yazar: "Fyodor Dostoyevski", tur: "Roman", yil: 1866, fiyat: 150 },
    { id: 5, ad: "Sefiller", yazar: "Victor Hugo", tur: "Roman", yil: 1862, fiyat: 180 },
    { id: 6, ad: "Simyacı", yazar: "Paulo Coelho", tur: "Roman", yil: 1988, fiyat: 95 },
    { id: 7, ad: "Dönüşüm", yazar: "Franz Kafka", tur: "Roman", yil: 1915, fiyat: 70 },
    { id: 8, ad: "Beyaz Diş", yazar: "Jack London", tur: "Macera", yil: 1906, fiyat: 90 },
    { id: 9, ad: "Martin Eden", yazar: "Jack London", tur: "Roman", yil: 1909, fiyat: 110 },
    { id: 10, ad: "Yeraltından Notlar", yazar: "Fyodor Dostoyevski", tur: "Roman", yil: 1864, fiyat: 80 },
  
    { id: 11, ad: "Fahrenheit 451", yazar: "Ray Bradbury", tur: "Distopya", yil: 1953, fiyat: 105 },
    { id: 12, ad: "Cesur Yeni Dünya", yazar: "Aldous Huxley", tur: "Distopya", yil: 1932, fiyat: 115 },
    { id: 13, ad: "Yabancı", yazar: "Albert Camus", tur: "Felsefe", yil: 1942, fiyat: 95 },
    { id: 14, ad: "Veba", yazar: "Albert Camus", tur: "Roman", yil: 1947, fiyat: 130 },
    { id: 15, ad: "Tutunamayanlar", yazar: "Oğuz Atay", tur: "Roman", yil: 1971, fiyat: 160 },
    { id: 16, ad: "Kürk Mantolu Madonna", yazar: "Sabahattin Ali", tur: "Roman", yil: 1943, fiyat: 90 },
    { id: 17, ad: "İçimizdeki Şeytan", yazar: "Sabahattin Ali", tur: "Roman", yil: 1940, fiyat: 85 },
    { id: 18, ad: "Şeker Portakalı", yazar: "José Mauro de Vasconcelos", tur: "Roman", yil: 1968, fiyat: 75 },
    { id: 19, ad: "Fareler ve İnsanlar", yazar: "John Steinbeck", tur: "Roman", yil: 1937, fiyat: 95 },
    { id: 20, ad: "Gazap Üzümleri", yazar: "John Steinbeck", tur: "Roman", yil: 1939, fiyat: 140 },
  
    { id: 21, ad: "Bülbülü Öldürmek", yazar: "Harper Lee", tur: "Roman", yil: 1960, fiyat: 125 },
    { id: 22, ad: "Uçurtma Avcısı", yazar: "Khaled Hosseini", tur: "Roman", yil: 2003, fiyat: 135 },
    { id: 23, ad: "Bin Muhteşem Güneş", yazar: "Khaled Hosseini", tur: "Roman", yil: 2007, fiyat: 145 },
    { id: 24, ad: "Zamanın Kısa Tarihi", yazar: "Stephen Hawking", tur: "Bilim", yil: 1988, fiyat: 170 },
    { id: 25, ad: "Sapiens", yazar: "Yuval Noah Harari", tur: "Tarih", yil: 2011, fiyat: 190 },
    { id: 26, ad: "Homo Deus", yazar: "Yuval Noah Harari", tur: "Tarih", yil: 2015, fiyat: 200 },
    { id: 27, ad: "Karamazov Kardeşler", yazar: "Fyodor Dostoyevski", tur: "Roman", yil: 1880, fiyat: 210 },
    { id: 28, ad: "Anna Karenina", yazar: "Lev Tolstoy", tur: "Roman", yil: 1877, fiyat: 195 },
    { id: 29, ad: "Savaş ve Barış", yazar: "Lev Tolstoy", tur: "Roman", yil: 1869, fiyat: 220 },
    { id: 30, ad: "Don Kişot", yazar: "Miguel de Cervantes", tur: "Roman", yil: 1605, fiyat: 175 }
  ];
  
  function kitaplariYazdir(kitapListesi){
      
    liste.innerHTML = "";


    kitapListesi.forEach(kitap => {
        

        // Elemenleri oluştur
        let card = document.createElement("div");
        let cardFooter = document.createElement("div");
        let image = document.createElement("img")
        let writer = document.createElement("p")
        let bookName = document.createElement("p")
        let priceGroup = document.createElement("div")
        let price = document.createElement("p")
        let since = document.createElement("p")

        // elementlerin içine yazdır
        image.src = "data:image/jpeg;base64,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"
        image.alt = kitap.ad
        writer.innerHTML = "Yazarı: "+kitap.yazar
        bookName.innerHTML = kitap.ad
        price.innerHTML = kitap.fiyat+" ₺"
        since.innerHTML = "Yılı: "+kitap.yil
        priceGroup.classList = "price-group"
        cardFooter.classList = "card-footer"


        // Elementlerin içerisine child yerleştir
        liste.appendChild(card)
        card.appendChild(image)
        card.appendChild(cardFooter)
        cardFooter.appendChild(writer)
        cardFooter.appendChild(bookName)
        cardFooter.appendChild(priceGroup)
        priceGroup.appendChild(price)
        priceGroup.appendChild(since)


    });
  }

  hepsi.addEventListener("click", () => {

    kitaplariYazdir(kitaplar)
  })

  tarih.addEventListener("click", () => {
    let tarihKitaplari = kitaplar.filter(kitap => kitap.tur === "Tarih")

    kitaplariYazdir(tarihKitaplari)
  })
  roman.addEventListener("click", () => {
    let romanKitaplari = kitaplar.filter(kitap => kitap.tur === "Roman")
    
    kitaplariYazdir(romanKitaplari)
  })

masal.addEventListener("click", () => {
  let masalKitaplari = kitaplar.filter(kitap => kitap.tur === "Masal")
  
  kitaplariYazdir(masalKitaplari)
})

distopya.addEventListener("click", () => {
  let distopyaKitaplari = kitaplar.filter(kitap => kitap.tur === "Distopya")

  kitaplariYazdir(distopyaKitaplari)
})
