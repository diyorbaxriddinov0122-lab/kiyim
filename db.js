const products = [
    // Kostyumlar (8 ta) - Avvalgilar
    {id: 1, name: "Klassik kostyum", category: "Kostyum", price: 120, img: "https://avatars.mds.yandex.net/i?id=ddabfeb3f580ef60c81b9da9d50523b45901b59a-10236784-images-thumbs&n=13"},
    {id: 2, name: "Klassik jinsi", category: "Jinsilar", price: 50, img: "https://avatars.mds.yandex.net/i?id=7c7db9372596483d4d43667b717a66e1fc69aead-10730710-images-thumbs&n=13"},
    {id: 3, name: "Futbolka", category: "Futbolka", price: 20, img: "https://ir.ozone.ru/s3/multimedia-x/c1000/6582438777.jpg"},
    {id: 4, name: "Chiziqli jinsi", category: "Jinsilar", price: 40, img: "https://avatars.mds.yandex.net/i?id=97ece7c064d359fa397d99c712a4a963d1b5bb01-4120605-images-thumbs&n=13"},
    {id: 5, name: "Qishki kurtka", category: "Kurtka", price: 80, img: "https://avatars.mds.yandex.net/i?id=b013f93a20c67e05dd752da67330ae1aca201f94-12922404-images-thumbs&n=13"},
    {id: 6, name: "Deri kurtka", category: "Kurtka", price: 150, img: "https://avatars.mds.yandex.net/i?id=3eb8f068142264192206a7892d863086544863cb-10870279-images-thumbs&n=13"},
    {id: 7, name: "Sport futbolkasi", category: "Futbolka", price: 25, img: "https://avatars.mds.yandex.net/i?id=81970b7131ae6658311a0aa21ba5b92115803fc2-5283235-images-thumbs&n=13"},
    {id: 8, name: "Tantana kostyumi", category: "Kostyum", price: 200, img: "https://avatars.mds.yandex.net/i?id=8ddb2befe0b4df7a7d00a8dcfe987288-4504662-images-thumbs&n=13"},

    // Jinsilar (8 ta) - Avvalgilar
    {id: 9, name: "Klassik jinsi", category: "Jinsilar", price: 50, img: "https://avatars.mds.yandex.net/i?id=d65d529bb1ff5c41d659cc27413785172e0697db-4560943-images-thumbs&n=13"},
    {id: 10, name: "Chiziqli jinsi", category: "Jinsilar", price: 55, img: "https://avatars.mds.yandex.net/i?id=f2a26d380863b3d80ec96d9d88bff4a7008e424c-8310669-images-thumbs&n=13"},
    {id: 11, name: "Kulrang jinsi", category: "Jinsilar", price: 60, img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"},
    {id: 12, name: "Qora jinsi", category: "Jinsilar", price: 65, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"},
    {id: 13, name: "Keng jinsi", category: "Jinsilar", price: 70, img: "https://avatars.mds.yandex.net/i?id=a8f683675f053fe5849ab0157a217f4a3b1b98ab-10755803-images-thumbs&n=13"},
    {id: 14, name: "Tor jinsi", category: "Jinsilar", price: 45, img: "https://avatars.mds.yandex.net/i?id=07d2a2691958bc83a5d1839b91afde10fac83861-9094097-images-thumbs&n=13"},
    {id: 15, name: "Dizayn jinsi", category: "Jinsilar", price: 85, img: "https://avatars.mds.yandex.net/i?id=22938d7e6574207c4028525e4aa8ac50a6a4d62d-12525650-images-thumbs&n=13"},
    {id: 16, name: "Yozgi jinsi", category: "Jinsilar", price: 40, img: "https://avatars.mds.yandex.net/i?id=7686825cf5115d62768596fbf75d8bc6d3162609-4120027-images-thumbs&n=13"},

    // Futbolkalar (8 ta) - Avvalgilar
    {id: 17, name: "Erkaklar futbolkasi", category: "Futbolka", price: 25, img: "https://basket-04.wbbasket.ru/vol475/part47554/47554771/images/big/1.webp"},
    {id: 18, name: "Sport futbolkasi", category: "Futbolka", price: 30, img: "https://n.cdn.cdek.shopping/images/shopping/F6RU2nrpI27kggdb.jpg?v=1"},
    {id: 19, name: "Oddiy futbolka", category: "Futbolka", price: 20, img: "https://avatars.mds.yandex.net/i?id=6ff5492b23b6da2632ab231976a669ba075326f9-5176523-images-thumbs&n=13"},
    {id: 20, name: "Printsiz futbolka", category: "Futbolka", price: 35, img: "https://avatars.mds.yandex.net/i?id=9cc3fa20704b2c7f2ddf22149dbd99ca98016b05-16204729-images-thumbs&n=13"},
    {id: 21, name: "Uzun yengli futbolka", category: "Futbolka", price: 40, img: "https://img.joomcdn.net/62e7ef7c4cfb3bbb499a767ab8fc959b7d19e7d2_original.jpeg"},
    {id: 22, name: "Qisqa yengli futbolka", category: "Futbolka", price: 25, img: "https://avatars.mds.yandex.net/i?id=55c13350a55cc9f172fbed3f60e5e36d61db4cc4-5424817-images-thumbs&n=13"},
    {id: 23, name: "Poloska futbolka", category: "Futbolka", price: 28, img: "https://avatars.mds.yandex.net/i?id=2cbb8c0b54c659ac1b95318a6d82eeec76ac6249-8507274-images-thumbs&n=13"},
    {id: 24, name: "Rangli futbolka", category: "Futbolka", price: 32, img: "https://avatars.mds.yandex.net/i?id=bd3ccfeb41f366c2abc1d9258932874177dc175c-5110698-images-thumbs&n=13"},

    // Kurtkalar (8 ta) - Avvalgilar
    {id: 25, name: "Qishki kurtka", category: "Kurtka", price: 80, img: "https://avatars.mds.yandex.net/i?id=9906bbeef14c4e03ecff9ac95aa74c31c1fe1df3-6432328-images-thumbs&n=13"},
    {id: 26, name: "Deri kurtka", category: "Kurtka", price: 150, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"},
    {id: 27, name: "Yengil kurtka", category: "Kurtka", price: 60, img: "https://avatars.mds.yandex.net/i?id=237a6e5b4e1842d8fdb2b509d6809ecf9693a4b5-5233110-images-thumbs&n=13"},
    {id: 28, name: "Sport kurtka", category: "Kurtka", price: 95, img: "https://avatars.mds.yandex.net/i?id=05954b68b5f8a4797c8c87b4e65b16dc4fab8a11-3823851-images-thumbs&n=13"},
    {id: 29, name: "Kuzgi kurtka", category: "Kurtka", price: 75, img: "https://avatars.mds.yandex.net/i?id=8d144b6a5fbf45a5317e56effa7afd3e07e31ada-5338806-images-thumbs&n=13"},
    {id: 30, name: "Vetrovka", category: "Kurtka", price: 45, img: "https://avatars.mds.yandex.net/i?id=75ea27c0bef75a1650df46bf75afb3bed23ff783-3707062-images-thumbs&n=13"},
    {id: 31, name: "Parka", category: "Kurtka", price: 110, img: "https://avatars.mds.yandex.net/i?id=e3ad3f12ef2fddb59e9c900027bb5100784839de-4571300-images-thumbs&n=13"},
    {id: 32, name: "Bomber kurtka", category: "Kurtka", price: 120, img: "https://avatars.mds.yandex.net/i?id=b5fdcd542a14f343a5a0e9a3bede364c01675e5f-4242799-images-thumbs&n=13"},

    // ========== YANGI 20 TA MAHSULOT ==========

    // Yangi Kostyumlar (5 ta)
    {id: 33, name: "Biznes kostyum", category: "Kostyum", price: 180, img: "https://avatars.mds.yandex.net/i?id=ccdce76b4713de6dd37aa8f0411d3788603f391a-5668549-images-thumbs&n=13"},
    {id: 34, name: "Yozgi kostyum", category: "Kostyum", price: 140, img: "https://avatars.mds.yandex.net/i?id=87472f61e6742209f023ad66cd24d5214112bff1-5527422-images-thumbs&n=13"},
    {id: 35, name: "To'y kostyumi", category: "Kostyum", price: 250, img: "https://avatars.mds.yandex.net/i?id=ee36228bee45a226acda8aa8c4992b52a871a7dd-4577698-images-thumbs&n=13"},
    {id: 36, name: "Oddiy kostyum", category: "Kostyum", price: 95, img: "https://avatars.mds.yandex.net/i?id=ec4e13277fb444c56960f5e1052794fda6bdee44-5234915-images-thumbs&n=13"},
    {id: 37, name: "Kulrang kostyum", category: "Kostyum", price: 160, img: "https://avatars.mds.yandex.net/i?id=2e8b1d8a4e55ed511b81034221bc2ca5a93ae7c3-5236117-images-thumbs&n=13"},

    // Yangi Jinsilar (5 ta)
    {id: 38, name: "Moviy jinsi", category: "Jinsilar", price: 55, img: "https://avatars.mds.yandex.net/i?id=777fc7d16508e5308c71b8f9754ac13bbd687327-12536664-images-thumbs&n=13"},
    {id: 39, name: "Yengil jinsi", category: "Jinsilar", price: 48, img: "https://avatars.mds.yandex.net/i?id=a9a153da20c335e42b81f4433c3dfb0080ba2a19-5236122-images-thumbs&n=13"},
    {id: 40, name: "Sport jinsi", category: "Jinsilar", price: 65, img: "https://avatars.mds.yandex.net/i?id=e7b5db2db95d364a0a453d301f4e4c151624256e-5220548-images-thumbs&n=13"},
    {id: 41, name: "Koyash rang jinsi", category: "Jinsilar", price: 52, img: "https://avatars.mds.yandex.net/i?id=2052d9a0165cfd64a5afdbb2fe87c8a98ba817d3-16299101-images-thumbs&n=13"},
    {id: 42, name: "Kamarlik jinsi", category: "Jinsilar", price: 70, img: "https://img.joomcdn.net/9b2b03463e061b26f5901e3ba494960c3c437d06_original.jpeg"},

    // Yangi Futbolkalar (5 ta)
    {id: 43, name: "Oq futbolka", category: "Futbolka", price: 22, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"},
    {id: 44, name: "Qora futbolka", category: "Futbolka", price: 24, img: "https://avatars.mds.yandex.net/i?id=cea71247f3999acfa5c69db084a1fe67f674f116-9811020-images-thumbs&n=13"},
    {id: 45, name: "Logoli futbolka", category: "Futbolka", price: 35, img: "https://avatars.mds.yandex.net/i?id=a24f544eacd2336bbbd0b99c80d5d752af9401f4-5252220-images-thumbs&n=13"},
    {id: 46, name: "Polo futbolka", category: "Futbolka", price: 38, img: "https://avatars.mds.yandex.net/i?id=c4433597bf0ac591cff1d4c5fcc9abcfe17b4f58-15405836-images-thumbs&n=13"},
    {id: 47, name: "Kulrang futbolka", category: "Futbolka", price: 26, img: "https://avatars.mds.yandex.net/i?id=7640d9ecb7cb0a9aa202e46d26a7e5e52d8f28cf-5251159-images-thumbs&n=13"},

    // Yangi Kurtkalar (5 ta)
    {id: 48, name: "Yozgi kurtka", category: "Kurtka", price: 55, img: "https://avatars.mds.yandex.net/i?id=1ce4fd99ea291a2d07e562dd763adf2b5912e87d-4344700-images-thumbs&n=13"},
    {id: 49, name: "Shtorm kurtka", category: "Kurtka", price: 130, img: "https://avatars.mds.yandex.net/i?id=877d65737f8ff54f1505b87fb05aca57a50be742-7854793-images-thumbs&n=13"},
    {id: 50, name: "Jeans kurtka", category: "Kurtka", price: 85, img: "https://avatars.mds.yandex.net/i?id=a6ebf08a66cadd3dc043ae5977fd22da8da2aab9-5875921-images-thumbs&n=13"},
    {id: 51, name: "Ko'ylak kurtka", category: "Kurtka", price: 70, img: "https://avatars.mds.yandex.net/i?id=89b7dcf625e63c3f0ee94c4d8bd309370f0cda28-5221285-images-thumbs&n=13"},
    {id: 52, name: "Premium kurtka", category: "Kurtka", price: 200, img: "https://avatars.mds.yandex.net/i?id=5cbd2731d3b3028cd6f9fb38e4934ae443d7f8c4-12997438-images-thumbs&n=13"}
];

console.log(` ${products.length} ta mahsulot yuklandi`);