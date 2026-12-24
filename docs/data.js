// 1. STAMP DATABASE
const stamps = [
    {
        name: "Many used stamps from different european countries.(Dead countries)",
        country: "World",
        year: "<b>Year</b>: various",
        priceINR: 999,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D153",
        imageCount: 14,
        //blogUrl: "/blog/german-empire-travelled-covers.html",
        desc: "RN4215: Many stamps from around european countries. What you see is what you get."
    }, {
        name: "105 odd shaped stamps from around the world.",
        country: "World",
        year: "<b>Year</b>: various",
        priceINR: 499,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D152",
        imageCount: 4,
        //blogUrl: "/blog/german-empire-travelled-covers.html",
        desc: "RN4214: 105 different triangle shaped stamps from around the world. What you see is what you get."
    }, {
        name: "Europe various, MNH stamp sheet collection. Rs.99 per sheet.",
        country: "Europe",
        year: "<b>Year</b>: various",
        priceINR: 11880,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D151",
        imageCount: 39,
        //blogUrl: "/blog/german-empire-travelled-covers.html",
        desc: "RN4213: collection about 120 MNH stamp blocks various European countries incl. blackprints, etc.Check the photos to see a small part, but there is a lot more than you can see here."
    }, {
        name: "Jugoslavia mostly MNH stamp collection in stockbook; € 350+",
        country: "Jugoslavia",
        year: "<b>Year</b>: various",
        priceINR: 7475,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D150",
        imageCount: 16,
        //blogUrl: "/blog/german-empire-travelled-covers.html",
        desc: "RN4212: Stockbook with stamp collection Jugoslavia. Former owner counted over € 350 catalogue value.Check the photos. What you see is what you get. Album for free"
    }, {
        name: "29 covers From Weimar to the Third Reich travelled covers",
        country: "German Empire",
        year: "<b>Year</b>:1927-1945",
        priceINR: 5800,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        onSale: true,
        salePriceINR: 4500,
        folder: "D119",
        imageCount: 9,
        blogUrl: "/blog/weimar-to-third-reich-covers.html",
        desc: "RN4211: Around 29 travelled covers.What you see is what you get. Rs.200 per cover"
    }, {
        name: "70 Travelled Covers of the German Reich",
        country: "German Empire",
        year: "<b>Year</b>: 1886-1940",
        priceINR: 14000,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D117",
        imageCount: 16,
        blogUrl: "/blog/german-empire-travelled-covers.html",
        desc: "RN4210: Around 70 travelled covers. What you see is what you get. Rs.200 per cover"
    }, {
        name: "Classic old stamps from Czechoslovakia.",
        country: "Ceskoslovensko",
        year: "<b>Year</b>: 1920-30",
        priceINR: 1350,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D149",
        imageCount: 6,
        desc: "<b>RN4209: Classic old stamps from Czechoslovakia.</b> What you see is what you get."
    }, {
        name: "Stamps from German Reich period",
        country: "German Reich",
        year: "<b>Year</b>: 1940-44",
        priceINR: 950,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        //folder: "D146",
        //imageCount: 428,
        images: "https://filedn.eu/lbu0dswNxxUBjQKg0kNdmLu/philatelyworld-images/images/germanReich.jpg",
        desc: "<b>RN4208: Stamps from German Reich period</b>. What you see is what you get."
    }, {
        name: "8 different postcards from India with cancelled stamps. Puppets of India",
        country: "India",
        year: "<b>Year</b>: 2026",
        priceINR: 860,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D148",
        imageCount: 3,
        desc: "<b>RN4207: 8 different postcards from India with cancelled stamps. Puppets of India (2026)</b>"
    }, {
        name: "150 Years of Red Cross of Montenegro MS.(3 available)",
        country: "Montenegro",
        year: "<b>Year</b>: 2025",
        priceINR: 800,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        //folder: "D146",
        //imageCount: 428,
        images: "https://filedn.eu/lbu0dswNxxUBjQKg0kNdmLu/philatelyworld-images/images/redCrossMont.jpg",
        desc: "<b>RN4206: 150 Years of Red Cross of Montenegro MS.(3 available)</b>. Mint Sheet (MS) of 8 stamps (2025)."
    }, {
        name: "World classic super collection 1840-1900. Ask for Price.",
        country: "Worldwide",
        year: "<b>Year</b>: 1840-1900",
        priceINR: 1,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D146",
        imageCount: 428,
        desc: "RN4205: Very well filled, mint hinged and used world collection 1840-1900, including mountains of good stamps, but a lot of tinted material, in a reasonably good quality 8th edition of Universal Briefmarken Album."
    }, {
        name: "Collection of stamp sheetlets on theme cartoons. Total 15 sheets.",
        country: "Germany",
        year: "<b>Year</b>: 2022-2026",
        priceINR: 18000,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D145",
        imageCount: 15,
        desc: "<b>RN4204: Collection of stamp sheetlets on theme cartoons. Total 15 sheets.</b>Please check the photos. What you see is what you get."
    }, {
        name: "Collection of postal stationery from Indian States 1891-1947",
        country: "India",
        year: "<b>Year</b>: 1891-1947",
        priceINR: 126500,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D144",
        imageCount: 84,
        desc: "RN4203: Collection of postal stationery from Indian States 1891-1947 (mainly Jaipur and Gwalior), in which beautiful postmarks, destinations, additional frankigs, etc. in 2 albums with descriptions."
    }, {
        name: "245 different stamps from Germany Bundespost",
        country: "Germany Bundespost",
        year: "<b>Year</b>: various",
        priceINR: 1250,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D143",
        imageCount: 5,
        desc: "RN4202: <b>245 different stamps from Germany Bundespost</b>.Check the photos. What you see is what you get."
    }, {
        name: "Albania and a.o. North Ingria and Georgia stamp collection in stockbook; CV more than € 5500",
        country: "Albania, North Ingria and Georgia",
        year: "<b>Year</b>: various",
        priceINR: 69000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D142",
        imageCount: 32,
        desc: "RN4201: Stockbook with stamp collection Albania and some various. Former ower counted about € 5500 catalogue value.Check the photos.What you see is what you get."
    }, {
        name: "2 albums of Russia (1954-1965) & (1965-1976)",
        country: "Russia",
        year: "<b>Year</b>: 1954-1976",
        priceINR: 40000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D141",
        imageCount: 60,
        desc: "RN4200: <b>Russia 1954-1965 stamp collection in album, Russia 1965-1976 stamp collection in album</b>. Check the photos to see a small part, but there is a lot more than you can see here.2 Album for free."
    }, {
        name: "India (part of Commonwealth and old states) stamp collection in album",
        country: "India",
        year: "<b>Year</b>: various",
        priceINR: 27000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D140",
        imageCount: 34,
        desc: "RN4199: <b>India (part of Commonwealth and old states) stamp collection in album</b>. About 550 stamps old India and states. Check the photos to see a small part, but there is a lot more than you can see here. Album for free."
    }, {
        name: "French territories large stamp collection in 13 albums",
        country: "French territories",
        year: "<b>Year</b>: various",
        priceINR: 287000,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D139",
        imageCount: 69,
        desc: "RN4198: 13 Leuchtturm binders with stamp collection French territories, countries A-Z, a lot of stamps. Check the photos to see a small part, but there is a lot more than you can see here. Shipment in 2 boxes. 13 Albums for free."
    }, {
        name: "Ukraine cover and postal item collection in 2 albums",
        country: "Ukraine",
        year: "<b>Year</b>: 1992-1994",
        priceINR: 18500,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D138",
        imageCount: 42,
        desc: "RN4197: 2 Luxureous and expensive Leuchtturm albums with collection about 280 covers and postal items Ukraine, also from Russia. Period 1992-1994. Check the photos to see a small part, but there is a lot more than you can see here. 2 Albums for free."
    }, {
        name: "Europa MNH stamp collection in stockbook; Catalogue Value € 1400",
        country: "Europe",
        year: "<b>Year</b>: 1900-1945",
        priceINR: 9999,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D137",
        imageCount: 18,
        desc: "RN4196: <b>Europa MNH stamp collection in stockbook; Catalogue Value € 1400.</b> Check the photos to see a small part, but there is a lot more than you can see here. Stockbook for free."
    }, {
        name: "Germany states, Reich etc. stamp collection in binder",
        country: "Germany",
        year: "<b>Year</b>: 1900-1945",
        priceINR: 24500,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D136",
        imageCount: 47,
        desc: "RN4195: Binder with stamp collection Germany up to 1945 on about 70 pages. Check the photos to see a small part, but there is a lot more than you can see here. Binder for free. Rs.350 per page"
    }, {
        name: "Fundgrube box: Excellent sorting-box stamps, part of chaotic estate",
        country: "worldwide",
        year: "<b>Year</b>: various",
        priceINR: 25000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D135",
        imageCount: 4,
        desc: "RN4194: This is a mixed estate lot from a collectoror small dealer, split into about a dozen unique Fundgrube (treasure-trove) boxes that were barely examined and priced only as a rough indication of possible value. Each box holds a random mix of sorted and unsorted material, such as stockbooks, booklets, stamps on pages, covers, glassines, and even unopened new purchases, so surprises can turn up anywhere. Only a few photos show a small part of each box's contents, and this particular box weighs about 5 kg"
    }, {
        name: "Ornamentaal birds stamp sheet from Netherlands.",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 1800,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        //folder: "D132",
        //imageCount: 12,
        images: "https://shop.postnl.nl/_next/image?url=https%3A%2F%2Fshop.postnl.nl%2Fpub%2Fmedia%2Fcatalog%2Fproduct%2F1%2F7%2F1791551777_siervogels-postzegelvel.jpg&w=1920&q=75",
        desc: "RN4193: <b>Ornamentaal birds stamp sheet from Netherlands.</b> Check the photos. What you see is what you get."
    },
    {
        name: "Stamps from Iraq(Used and MNH)",
        country: "Iraq",
        year: "<b>Year</b>: 1920+",
        priceINR: 4500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D132",
        imageCount: 12,
        //images: "https://filedn.eu/lbu0dswNxxUBjQKg0kNdmLu/philatelyworld-images/images/worldStamps.jpeg",
        desc: "RN4192: <b>Stamps from Iraq(Used and MNH).</b> Check the photos. What you see is what you get."
    },
    {
        name: "Used Stamps from around world around 30gms.(500+ stamps",
        country: "Various Countries",
        year: "<b>Year</b>: 1920+",
        priceINR: 999,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        //folder: "D132",
        //imageCount: 3,
        images: "https://filedn.eu/lbu0dswNxxUBjQKg0kNdmLu/philatelyworld-images/images/worldStamps.jpeg",
        desc: "RN4191: Used Stamps from around world around 30gms.(500+ stamps). Check the photos. What you see is what you get. Small album for free"
    }, {
        name: "Minature sheet folder from India. Shri Ram Janambhoomi. Ayodhya",
        country: "India",
        year: "<b>Year</b>: 2024",
        priceINR: 899,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D131",
        imageCount: 3,
        desc: "RN4190: Shri Ram Janambhoomi. Ayodhya. MS Folder. This is an olfactory issue (smells of sandalwood). Check the photos. What you see is what you get.<br>"
    }, {
        name: "MNH stamps from Germany",
        country: "Germany",
        year: "<b>Year</b>: 1987,88,89",
        priceINR: 1300,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D130",
        imageCount: 3,
        desc: "RN4189: <b>MNH stamps from Germany (1987,88,89). Check the photos. What you see is what you get.</b><br>"
    }, {
        name: "Bundle Crypto Stamp - Heroes of Mythology",
        country: "Austria, Netherlands, Belgium, Portgual",
        year: "<b>Year</b>: 2026",
        priceINR: 9999,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D122",
        imageCount: 1,
        desc: "RN4188: <b>2026 Crypto Stamp: Heroes of Mythology (Austria, Belgium, Netherlands, Portugal)</b><br> Bundle of 5 stamps. All stamps are in Mint Never Used (MNU) condition and come with their original wallets."
    }, {
        name: "Tunisia stamp collection in stockbook",
        country: "Tunisia",
        year: "<b>Year</b>: various",
        priceINR: 15400,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D121",
        imageCount: 23,
        desc: "RN4187: Thick stockbook with stamp collection Tunisia. Check the photos. What you see is what you get. Thick album for free"
    }, {
        name: "Great Britain 7 circulation booklets mostly Machin stamps; CV € 850",
        country: "Great Britain",
        year: "<b>Year</b>: various",
        priceINR: 19000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D120",
        imageCount: 12,
        desc: "RN4186: 7 Circulation booklets with mostly Machin stamps Great Britain incl. regional. Former owner counted € 850 catalogue value.Check the photos to see a small part, but there is a lot more than you can see here."
    },
    {
        name: "Czechoslovakia 1918-1992 stamp collection in album",
        country: "Czechoslovakia",
        year: "<b>Year</b>: 1918-1992",
        priceINR: 28999,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D116",
        imageCount: 84,
        desc: "RN4185: KaBe album (loose binder) Czechoslovakia 1918-1992 with very well filled stamp collection.Check the photos to see a small part, but there is a lot more than you can see here."
    }, {
        name: "Netherlands lot 500 FDC covers",
        country: "Netherlands",
        year: "<b>Year</b>: 1960+",
        priceINR: 19999,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D115",
        imageCount: 4,
        desc: "RN4184: Box with collection about 500 FDC covers Netherlands.<b> Rs.40 per cover</b>. Check the photos to see a small part, but there is a lot more than you can see here."
    }, {
        name: "Germany DDR 1948-1990 overcomplete often duplicate stamp collection in 2 albums",
        country: "Germany",
        year: "<b>Year</b>: 1948-1990",
        priceINR: 41999,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D114",
        imageCount: 59,
        desc: "RN4183: 2 Thick albums Germany DDR 1948-1990 with overcrowded often cancelled as well as MNH stamp collection. Check the photos to see a small part, but there is a lot more than you can see here."
    }, {
        name: "Mixed stamps from from the world on theme - Birds.(lot2)",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 599,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D113",
        imageCount: 1,
        desc: "RN4182: 56 stamps from around the world on theme Birds. Check the photos. What you see is what you get."
    }, {
        name: "Mixed stamps from from the world on theme - Birds.(lot1",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 599,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D112",
        imageCount: 1,
        desc: "RN4181: 58 stamps from around the world on theme Birds. Check the photos. What you see is what you get."
    }, {
        name: "Stamps from around world (Used)",
        country: "Various Countries",
        year: "<b>Year</b>: 1920+",
        priceINR: 699,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D111",
        imageCount: 5,
        desc: "RN4180: Stamps from around world (Used). Check the photos. What you see is what you get."
    }, {
        name: "Germany 1993-2000 MNH stamp collection in 2 albums",
        country: "Germany",
        year: "<b>Year</b>: 1993-2000",
        priceINR: 14999,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D110",
        imageCount: 38,
        desc: "RN4179: 2 Safe dual albums Germany 1993-2000 with what looks like an (almost) complete MNH stamp collection with a lot of extra.Check the photos to see a small part, but there is a lot more than you can see here."
    },
    {
        name: "Europa CEPT 1956-1969 large stamp collection in album.",
        country: "Various Countries",
        year: "<b>Year</b>: 1956-1969",
        priceINR: 22499,
        isSoldOut: true,
        onSale: true,
        salePriceINR: 18500,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D109",
        imageCount: 37,
        desc: "RN4178: Leuchtturm album Europa CEPT 1956-1969 with MNH as well as cancelled stamp collection, looking complete , some duplicates, extra sheets, etc. Check the photos to see a small part, but there is a lot more than you can see here."
    }, {
        name: "Mixed stamps from from the world on theme.",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 799,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D108",
        imageCount: 17,
        desc: "RN4177: Many stamps from around the world on theme. Check the photos. What you see is what you get."
    }, {
        name: "Mixed stamps from from the world on theme - Birds.(lot3)",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 599,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D107",
        imageCount: 1,
        desc: "RN4176: 57 stamps from around the world on theme Birds. Check the photos. What you see is what you get."
    }, {
        name: "Mixed stamps from from the world on theme - Birds.(lot4)",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 599,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D106",
        imageCount: 1,
        desc: "RN4175: 60 stamps from around the world on theme Birds. Check the photos. What you see is what you get."
    }, {
        name: "Mixed stamps from Old Germany used and MNH.",
        country: "Germany",
        year: "<b>Year</b>: 1960+",
        priceINR: 799,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D105",
        imageCount: 11,
        desc: "RN4174: Mixed stamps from Old Germany used and MNH. Check the photos. What you see is what you get."
    }, {
        name: "Dutch Antiles and Aruba lot 450 FDC covers",
        country: "Dutch Antiles and Aruba",
        year: "<b>Year</b>: 1990+",
        priceINR: 29250,
        isSoldOut: true,
        onSale: true,
        salePriceINR: 23999,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D104",
        imageCount: 6,
        desc: "RN4173: Box with collection about 450 FDC Netherlands Antilles incl. some Aruba. <b>Rs.65 per cover</b>\nCheck the photos to see a small part, but there is a lot more than you can see here."
    },
    {
        name: "Liechtenstein lot 700 FDC covers and maximumcaards",
        country: "Liechtenstein",
        year: "<b>Year</b>: 1990+",
        priceINR: 26000,
        isSoldOut: true,
        onSale: true,
        salePriceINR: 22999,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D103",
        imageCount: 6,
        desc: "RN4172: Lot Liechtenstein about 400 FDC and 300 maximumcards. <b>Rs.65 per cover</b>, Maximum cards all for Free\nCheck the photos to see a small part, but there is a lot more than you can see here."
    }, {
        name: "Collection of 360 Mint stamps from GB in Stockbook and old stamps.",
        country: "GB",
        year: "<b>Year</b>: 1900-2000",
        priceINR: 14400,
        isSoldOut: false,
        onSale: true,
        salePriceINR: 8999,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D102",
        imageCount: 24,
        desc: "RN4148: Collection of 360 Mint stamps from GB and old stamps.\
            <b>Rs.40 per stamp.</b>\
            Stock Album for free and Miniature sheets for free"
    },
    {
        name: "Classic collection from Romania",
        country: "Romania",
        year: "<b>Year</b>: 1920+",
        priceINR: 749,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D101",
        imageCount: 5,
        desc: "RN4171: Classic collection from Romania. Check the photos. What you see is what you get."
    },
    {
        name: "9 sets of Stamps from Great Britain (MNH) (38 stamps)",
        country: "Great Britain",
        year: "<b>Year</b>: 1960+",
        priceINR: 949,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D100",
        imageCount: 1,
        desc: "RN4170: 9 sets of Stamps from Great Britain (MNH) (38 stamps). Check the photos. What you see is what you get."
    }, {
        name: "11 sets of Stamps from Great Britain (MNH) (46 stamps)",
        country: "Great Britain",
        year: "<b>Year</b>: 1960+",
        priceINR: 1199,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D99",
        imageCount: 2,
        desc: "RN4169: 11 sets of Stamps from Great Britain (MNH) (46 stamps). Check the photos. What you see is what you get."
    }, {
        name: "75 Stamps from around world (MNH) on theme EUROPA CEPT",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 699,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D98",
        imageCount: 2,
        desc: "RN4168: 75 Stamps from around world (MNH) on theme EUROPA CEPT. Check the photos. What you see is what you get."
    },
    {
        name: "Stamps from around world (Used)",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 899,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D97",
        imageCount: 13,
        desc: "RN4167: Stamps from around world (Used). Check the photos. What you see is what you get."
    }, {
        name: "Stamps from around Europe (Used) (Italy, Belgium, Germany, Sweden)",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 699,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D96",
        imageCount: 6,
        desc: "RN4166: Stamps from around Europe (Used) (Italy, Belgium, Germany, Sweden). Check the photos. What you see is what you get."
    }, {
        name: "Stamps on theme : Satellite and communication",
        country: "Various Countries",
        year: "<b>Year</b>: 1960+",
        priceINR: 399,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D95",
        imageCount: 2,
        desc: "RN4165: Stamps on theme - Satellite and communication. Check the photos. What you see is what you get."
    },
    {
        name: "Stamps of Great Britian(used and MNH mix)",
        country: "Great Britian",
        year: "<b>Year</b>: 1900+",
        priceINR: 999,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D94",
        imageCount: 9,
        desc: "RN4164: Stamps from Great Britian(used and MNH mix). Check the photos. What you see is what you get."
    }, {
        name: "Stamps of Italy",
        country: "Italy",
        year: "<b>Year</b>: 1960+",
        priceINR: 799,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D93",
        imageCount: 5,
        desc: "RN4163: Stamps from Italy. Check the photos. What you see is what you get."
    },
    {
        name: "Birds/Animals stamps of various countries",
        country: "Various Countries",
        year: "<b>Year</b>: 1970+",
        priceINR: 599,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D92",
        imageCount: 4,
        desc: "RN4162: Stamps of various countries - Birds/Animals. Check the photo. What you see is what you get."
    }, {
        name: "Birds stamps of various countries",
        country: "Various Countries",
        year: "<b>Year</b>: 1970+",
        priceINR: 649,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D91",
        imageCount: 3,
        desc: "RN4161: Stamps of various countries - Birds. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D89",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D89",
        imageCount: 2,
        desc: "RN4159: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D88",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D88",
        imageCount: 2,
        desc: "RN4158: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D87",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D87",
        imageCount: 2,
        desc: "RN4157: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D86",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D86",
        imageCount: 2,
        desc: "RN4156: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D85",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D85",
        imageCount: 2,
        desc: "RN4155: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D84",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D84",
        imageCount: 2,
        desc: "RN4154: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D83",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D83",
        imageCount: 2,
        desc: "RN4153: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Empire postcards collection - D82",
        country: "German Empire",
        year: "<b>Year</b>: 1900+",
        priceINR: 500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D82",
        imageCount: 2,
        desc: "RN4160: German Empire time period postcards. Check the photo. What you see is what you get."
    },
    {
        name: "German Reich set of 28 stamps",
        country: "German Reich",
        year: "<b>Year</b>:1941-1944",
        priceINR: 3080,
        onSale: true,
        salePriceINR: 2080,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D81",
        imageCount: 1,
        desc: "RN4152: German Reich set of 28 stamps\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "France MNH stamp collection in stockbook",
        country: "France",
        year: "<b>Year</b>: Various",
        priceINR: 8800,
        isSoldOut: true,
        folder: "D80",
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        imageCount: 14,
        desc: "RN4151: Stockbook with MNH stamp collection France. Check the photos. What you see is what you get."
    }, {
        name: "Used stamps of Belgium",
        country: "Belgium",
        year: "<b>Year</b>: Various",
        priceINR: 900,
        onSale: true,
        salePriceINR: 800,
        isSoldOut: true,
        folder: "D79",
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        imageCount: 6,
        desc: "RN4150: Used stamps of Belgium.\n\nCheck the photos, what you see is what you get."
    }, {
        name: "Davo deluxe album Germany Reich 1872-1945",
        country: "German Reich",
        year: "<b>Year</b>: 1872-1945",
        priceINR: 40000,
        isSoldOut: true,
        folder: "D78",
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        imageCount: 51,
        desc: "RN4149: Davo deluxe album Germany (German Reich 1872-1945) in very good condition very well filled with cancelled stamp collection.\
            Check the photos to see a small part, but there is a lot more than you can see here."
    },
    {
        name: "Collection of 280 First Day Covers (FDC) from around Europe. GB, Finland, Norway, Portugal, Marshall Islands, etc",
        country: "World",
        year: "<b>Year</b>: 1975",
        priceINR: 18200,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D76",
        imageCount: 6,
        desc: "RN4147: Collection of 280 First Day Covers (FDC) from around Europe. GB, Finland, Norway, Portugal, Marshall Islands, etc\
            <b>Rs.65 per cover</b>\
            "
    }, {
        name: "Schaubek's Victoria Postage Stamp Album, which was a very popular German-made album during the late 19th",
        country: "World",
        year: "<b>Year</b>: 1890s",
        priceINR: 42000,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D75",
        imageCount: 63,
        desc: "RN4146: Schaubek's  Victoria Postage Stamp Album, which was a very popular German-made album during the late 19th century.\
            Album has around 700 Hinged stamps.\
            Pictures are taken from all the pages.\
            <b>Rs.60 per stamp</b>\
            "
    }, {
        name: "Small box with about 350 FDC covers United Nations",
        country: "United Nations",
        year: "<b>Year</b>: 2026",
        priceINR: 21000,
        isSoldOut: false,
        onSale: true,
        salePriceINR: 17800,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D74",
        imageCount: 6,
        desc: "RN4145: Small box with about 350 FDC covers UN.\
            I am offering this box as it has arrived and hardly check them.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            <b>Rs.60 per cover</b>\
            "
    }, {
        name: "Postset Birds Saba",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 900,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D73",
        imageCount: 4,
        desc: "RN4144: Postset Birds Saba.The rugged, green island of Saba teems with extraordinary birds.\
            <b>Muliple Sets available</b>\
            "
    }, {
        name: "Collection of 29 GB Postal History Covers (1940-1960s) - Registered, First Flight, High-Value Castles & Wildings",
        country: "Commonwealth",
        year: "<b>Year</b>: 1940-1960s",
        priceINR: 11600,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D72",
        imageCount: 29,
        desc: "RN4143: A diverse and high-quality collection of 29 British Postal History covers, spanning the late King George VI and early Queen Elizabeth II \"Wilding\" eras. \
            This lot is an excellent opportunity for a postal history specialist or a collector of international commercial mail.\
            <b>Rs.400 per cover.</b> \
            "
    }, {
        name: "Hyperinflation stamps from the definitive series of Weimar Republic",
        country: "Germany",
        year: "<b>Year</b>: 1923",
        priceINR: 899,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D71",
        imageCount: 1,
        desc: "RN4142: Fascinating piece of history from the Weimar Republic in Germany, specifically from the hyperinflation period of 1923.\
            "
    },
    {
        name: "Special issued Czechoslovakia album with collection about 180 mint hinged stamps",
        country: "Czechoslovakia",
        year: "<b>Year</b>: 1948+",
        priceINR: 7250,
        isSoldOut: true,
        folder: "D70",
        imageCount: 17,
        desc: "RN4141: Special issued Czechoslovakia album with collection about 180 mint hinged stamps.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            "
    },
    {
        name: "Large lot hundreds stamp sheets and some blocks, a lot topical",
        country: "World",
        year: "<b>Year</b>: Various",
        priceINR: 15000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D69",
        imageCount: 11,
        desc: "RN4140: Large lot hundreds stamp sheets and some blocks, a lot mostly topical.\
            Check the photos. but there is a lot more than you can see here. \
            "
    },
    {
        name: "AIR Mail Covers travelled from around the world to West Germany",
        country: "West Germany",
        year: "<b>Year</b>: 1950-1990",
        priceINR: 15000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D68",
        imageCount: 39,
        desc: "RN4139: 153 different AIR Mail Covers travelled from around the world to West Germany.\
            Check the photos. What you see is what you get.\
            <b>Rs.100 per cover </b> \
            "
    }, {
        name: "70 Years of Diplomatic Ties: Lao PDR & India Joint Postage Stamp Issue",
        country: "Lao PDR & India",
        year: "<b>Year</b>: 2026",
        priceINR: 1750,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "JointIssue",
        imageCount: 3,
        blogUrl: "blog/lao-india-joint-issue-2026.html",
        desc: "RN4138: Commemorating 70 years of friendship between Laos and India (1956-2026). \
            Features deep cultural ties including Buddhism and the Ramayana heritage. \
            Limited edition of 3,000 sets. (+ shipping inside India in April 2026)"
    },
    {
        name: "France stamp collection in stockbook",
        country: "France",
        year: "<b>Year</b>: 1850 onwards",
        priceINR: 9500,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D67",
        imageCount: 19,
        desc: "RN4137: Stockbook with stamp collection France.\
            Check the photos. What you see is what you get.<b> Stock Album for Free</b>\
            "
    },
    {
        name: "12 Reichspfennig stamp from the definitive series of Nazi Germany",
        country: "Germany",
        year: "<b>Year</b>: 1941",
        priceINR: 2000,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D66",
        imageCount: 3,
        desc: "RN4136: 12 Reichspfennig stamp from the definitive series of Nazi Germany. Sheet of 81 stamps\
            "
    },
    {
        name: "4 Reichspfennig stamp from the definitive series of Nazi Germany",
        country: "Germany",
        year: "<b>Year</b>: 1941",
        priceINR: 900,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D65",
        imageCount: 3,
        desc: "RN4135: 4 Reichspfennig stamp from the definitive series of Nazi Germany. Sheet of 72 stamps \
            "
    },
    {
        name: "3 Reichspfennig stamp from the definitive series of Nazi Germany",
        country: "Germany",
        year: "<b>Year</b>: 1941",
        priceINR: 1200,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D64",
        imageCount: 3,
        desc: "RN4134: 3 Reichspfennig stamp from the definitive series of Nazi Germany. Sheet of 90 stamps\
            <b> 5 copies available.</b> \
            "
    },
    {
        name: "The Dutch Water Defence Line",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 1750,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D63",
        imageCount: 1,
        desc: "RN4133: On 30 March 2026, PostNL issued the Dutch Water Defence Line stamp sheetlet, which contains photos and plans of 19th- and early 20th-century \
            defences in the Netherlands. The Dutch Water Defence Lines is the collective name for the New Dutch Water Line and the Defence Line of Amsterdam. \
            By flooding land in war situations, these defense lines could protect the west of the Netherlands against the enemy.\
            <b> muliple copies available.</b> \
            "
    },
    {
        name: "Experience Nature - Butterflies Saba",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 1750,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D62",
        imageCount: 1,
        desc: "RN4132: On 30 March 2026, PostNL issued Experience Nature - Butterflies Saba, a sheet with 10 stamps in 10 different designs\
            <b> muliple copies available.</b> \
            "
    },
    {
        name: "40 Years of André Buzin’s Birds – “From Pen to Brush”",
        country: "Belgium",
        year: "<b>Year</b>: 2025",
        priceINR: 1485,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "Buzin2025",
        imageCount: 1,
        desc: "RN4131: 40 Years of André Buzin’s Birds  'From Pen to Brush'\
            <b> 5 copies available.</b> \
            "
    },
    {
        name: "1 Reichspfennig stamp from the definitive series of Nazi Germany",
        country: "Germany",
        year: "<b>Year</b>: 1941",
        priceINR: 900,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D61",
        imageCount: 3,
        desc: "RN4130: 1 Reichspfennig stamp from the definitive series of Nazi Germany. Sheet of 90 stamps\
            <b> 5 copies available.</b> \
            "
    },
    {
        name: "Berlin 1955-1990 MNH stamp collection in album",
        country: "Germany",
        year: "<b>Year</b>: 1955-1990",
        priceINR: 11500,
        isSoldOut: true,
        folder: "D60",
        imageCount: 19,
        desc: "RN4129:Leuchtturm album Berlin 1955-1990 with from 1960 almost complete MNH stamp collection.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            <b> Album for FREE.</b> \
            "
    },
    {
        name: "MS OF Indian Masks Series 15 APRIL 1974",
        country: "India",
        year: "<b>Year</b>: 1974",
        priceINR: 1300,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D59",
        imageCount: 1,
        desc: "RN4128: MS OF Indian Masks Series 15 APRIL 1974.\
            <b> 3 copies available.</b> \
            "
    },
    {
        name: "Souvenir sheet from Netherlands 1994",
        country: "Netherlands",
        year: "<b>Year</b>:1994",
        priceINR: 150,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D58",
        imageCount: 1,
        desc: "RN4127: Souvenir sheet from Netherlands 1994.\
            "
    },
    {
        name: "Collection over 135 registered travelled covers from DDR Germany",
        country: "Germany",
        year: "<b>Year</b>:1960+",
        priceINR: 3375,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D57",
        imageCount: 2,
        desc: "RN4126: Collection over 135 registered travelled covers from DDR Germany.\
            Check the photos. What you see is what you get.\
            <b>Price: Rs.25/- per cover</b>\
            "
    },
    {
        name: "Collection over 130 registered travelled covers from DDR Germany",
        country: "Germany",
        year: "<b>Year</b>:1960+",
        priceINR: 3250,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D56",
        imageCount: 2,
        desc: "RN4125: Collection over 130 registered travelled covers from DDR Germany.\
            Check the photos. What you see is what you get.\
            <b>Price: Rs.25/- per cover</b>\
            "
    },
    {
        name: "Collection over 205 FDC from DDR Germany",
        country: "Germany",
        year: "<b>Year</b>:1960+",
        priceINR: 8200,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D55",
        imageCount: 2,
        desc: "RN4124: Collection over 205 FDC from DDR Germany.\
            Check the photos. What you see is what you get.\
            <b>Price: Rs.40/- per cover</b>\
            "
    },
    {
        name: "World various postal item collection in stockbook, mostly older incl. Netherlands",
        country: "World",
        year: "<b>Year</b>:1890+",
        priceINR: 9000,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D54",
        imageCount: 16,
        desc: "RN4123: Collection over 100 covers and postal items various.\
            Check the photos. What you see is what you get.\
            <b>Price: Rs.90/- per cover</b>\
            "
    },
    {
        name: "32 FDC's from Deutsche Bundespost Berlin",
        country: "Germany",
        year: "<b>Year</b>:Various",
        priceINR: 1920,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D53",
        imageCount: 8,
        desc: "RN4122: 32 different FDC's from Deutsche Bundespost Berlin. Various thematics\
            <b>Price: Rs.60/- per cover</b>\
            "
    },
    {
        name: "Box with lot estimated over 750 FDC's",
        country: "International",
        year: "<b>Year</b>:Various",
        priceINR: 30000,
        isSoldOut: true,
        folder: "D52",
        imageCount: 11,
        desc: "RN4121: Check this lot estimated over 750 FDC's, \
            covers and postal items world including old. Nice treasure hunting for the coverlover.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            <b>Price: Rs.40/- per cover</b>\
            <b>Free Registered Shipping worldwide from Netherlands</b>. Can ship this immediately this week"
    },
    {
        name: "Box with about 450 stockcards with good stamp variation. A lot Europe and Congo",
        country: "International",
        year: "<b>Year</b>:Various",
        priceINR: 45000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D51",
        imageCount: 26,
        desc: "RN4120: Box with about 450 stockcards with good stamp variation. A lot Europe and Congo, all ready to sell, only few duplicates.\
            Plus engros many duplicates blocks Spain and parts of sheets Uruguay.\
            The pictures of wholesale lots only show a small part. There is a lot more.\
            Total weight: 10 kg.\
            <b>Price: Rs.100/- per stock card.</b>"
    },
    {
        name: "International year of Child 1979 FDC's",
        country: "International",
        year: "<b>Year</b>: 1979+",
        priceINR: 3410,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D50",
        imageCount: 27,
        desc: "RN4116: Around 62 different FDC's on theme IYC 1979.\
            Check the photos. What you see is what you get.\
            <b>Rs.55/- per item.</b> \
            "
    },
    {
        name: "France collection mostly old postal items in binder",
        country: "France",
        year: "<b>Year</b>: 1900+",
        priceINR: 60000,
        isSoldOut: true,
        folder: "D49",
        imageCount: 40,
        desc: "RN4115: Binder with very nice collection about 300 mostly old postal items France, used and unused.\
            Check the photos. What you see is what you get.\
            <b>Rs.200/- per item.</b> Very unique and huge lot.\
            <b> Album for FREE</b>  "
    },
    {
        name: "Czechoslovakia sheetbinder with lot stamp blocks and sheets",
        country: "Czechoslovakia",
        year: "<b>Year</b>: 1930+",
        priceINR: 14500,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D48",
        imageCount: 27,
        desc: "RN4114: Lindner sheetbinder with lot blocks and some sheets Czechoslovakia.\
            Check the photos. What you see is what you get.\
            <b> Album for FREE</b>  "
    },
    {
        name: "France 1849-1983 stamp collection in album",
        country: "France",
        year: "<b>Year</b>: 1849-1983",
        priceINR: 10800,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D47",
        imageCount: 52,
        desc: "RN4113: Davo album France 1849-1983 with collection about 1350 stamps.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            <b> Davo Album for FREE</b>  "
    },
    {
        name: "Collection of 100 FDC's from Sweden",
        country: "Sweden",
        year: "<b>Year</b>: 1958+",
        priceINR: 3500,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D46",
        imageCount: 1,
        desc: "RN4112: Collection of 100 FDC's from Sweden. <b>Rs.35/- per cover</b>\
            "
    },
    {
        name: "Collection of old and modern used/MNH stamps from Different countries",
        country: "Suriname, Spain, Pakistan, Portugal",
        year: "<b>Year</b>: Various",
        priceINR: 899,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D45",
        imageCount: 6,
        desc: "RN4111: Collection of old and modern used/MNH stamps from Different countries,\
            Suriname, Spain, Pakistan, Portugal."
    },
    {
        name: "Collection of old and modern used/MNH stamps from France",
        country: "France",
        year: "<b>Year</b>: Various",
        priceINR: 899,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D44",
        imageCount: 8,
        desc: "RN4110: Collection of old and modern used/MNH stamps from France."
    },
    {
        name: "Definitive series from Belgian Congo",
        country: "Belgian Congo",
        year: "<b>Year</b>: 1960",
        priceINR: 720,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D43",
        imageCount: 1,
        desc: "RN4109: This collection features a colorful 1960 definitive series \
            from Belgian Congo depicting native flora, which was significantly modified \
            with a bold 'CONGO' overprint following the countrys independence that year. \
            These stamps are a perfect example of 'history in your hands'as they physically document \
            the immediate transition from a colonial territory to a sovereign nation."
    },
    {
        name: "Birds set from Suriname",
        country: "Suriname",
        year: "<b>Year</b>: 1980",
        priceINR: 360,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D42",
        imageCount: 1,
        desc: "RN4108: These are postage stamps from Suriname, a country in South America renowned for its \
            immense biodiversity, specifically featuring its vibrant native bird species. \
            This particular series is an airmail set (noted by the word 'luchtpost') issued in the early 1980s, \
            showcasing birds like the Red-billed Toucan and the Paradise Tanager."
    },
    {
        name: "Europa CEPT Great Britain",
        country: "Netherlands",
        year: "<b>Year</b>: 1960-61",
        priceINR: 360,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D41",
        imageCount: 1,
        desc: "RN4107:European Posts and Telecommunications (CEPT). Each features the portrait of Queen Elizabeth II \
            alongside symbolic designs like the 19 doves of 1961 or the stylized wheel of 1960, \
            representing European unity and communication.\
            <b>4 sets available</b>"
    },
    {
        name: "Roses set from Hungary",
        country: "Netherlands",
        year: "<b>Year</b>: 1962",
        priceINR: 350,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D40",
        imageCount: 1,
        desc: "RN4106:These are beautiful examples of Hungarian philately. You have a nearly complete set (7 out of 8) of the Roses series issued by Magyar Posta (Hungary's postal service) in 1962.\
            They are highly regarded by collectors for their striking black background aesthetic, which makes the botanical illustrations pop. All MNH."
    },
    {
        name: "Shoebox with a lot MNH stamps Netherlands.",
        country: "Netherlands",
        year: "<b>Year</b>: 1960+",
        priceINR: 10500,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D39",
        imageCount: 14,
        desc: "RN4104: Shoebox with a lot MNH stamps Netherlands, parts of sheets, etc.\
            Check the photos to see a small part, but there is a lot more than you can see here..\
            "
    },
    {
        name: "Buzin birds collection from Belgium.",
        country: "Belgium",
        year: "<b>Year</b>: 1980+",
        priceINR: 899,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D38",
        imageCount: 2,
        desc: "RN4103: MNH stamps from Belgium on theme birds.\
            Check the photos. What you see is what you get.",
        blogUrl: "blog/buzin.html" // Adding this triggers the icon
    },
    {
        name: "Classic German Reich and DDR used/MH stamp collection.",
        country: "German Reich",
        year: "<b>Year</b>: 1900+",
        priceINR: 12500,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D37",
        imageCount: 48,
        desc: "RN4102: Thick stockbook with classic German Reich and DDR used/MH stamp collection.\
            Check the photos. What you see is what you get.\
            <b>Album for free</b>"
    },
    {
        name: "Great-Britain and spaceship themed stamps.",
        country: "GB and others",
        year: "<b>Year</b>: Various",
        priceINR: 849,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D36",
        imageCount: 8,
        desc: "RN4101: Used stamps from Great-Britain and spaceship themed stamps.\
            Check the photos. What you see is what you get."
    }, {
        name: "Thick stockbook with stamp collection Italy. Old classic high CV.",
        country: "Italy",
        year: "<b>Year</b>: 1900+",
        priceINR: 8499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D35",
        imageCount: 29,
        desc: "RN4100: Thick stockbook with stamp collection Italy.\
            Check the photos. What you see is what you get.\
            + Shipping inside India in April 2026, <b>Album for free</b>"
    },
    {
        name: "Thick stockbook with stamp collection Spain. Old classic high CV.",
        country: "Spain",
        year: "<b>Year</b>: 1900+",
        priceINR: 9999,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D34",
        imageCount: 29,
        desc: "RN4099: Thick stockbook with stamp collection Spain.\
            Check the photos. What you see is what you get.\
            <b>Album for free</b>"
    },
    {
        name: "Stockbook with stamp collection Australia.",
        country: "Australia",
        year: "<b>Year</b>: 1940+",
        priceINR: 6499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D33",
        imageCount: 25,
        desc: "RN4098: Stockbook with stamp collection Australia.\
            Check the photos. What you see is what you get.\
            <b>Album for free</b>"
    },
    {
        name: "Several different definitive stamp sheets from India.",
        country: "India",
        year: "<b>Year</b>: 1980+",
        priceINR: 1615,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D32",
        imageCount: 5,
        desc: "RN4097: Several different definitive stamp sheets from India.\
            Check the photos. What you see is what you get."
    },
    {
        name: "World various stamp collection , Mostly used stamps",
        country: "Australia, Papa new Guinea",
        year: "<b>Year</b>: various",
        priceINR: 1099,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D31",
        imageCount: 8,
        desc: "RN4096: World various stamp collection , Mostly used stamps.\
            Check the photos. What you see is what you get."
    },
    {
        name: "World various stamp collection in stockbook, incl. Indonesia, Japan and China.",
        country: "Indonesia, Japan and China",
        year: "<b>Year</b>: various",
        priceINR: 9999,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D30",
        imageCount: 32,
        desc: "RN4095: World various stamp collection in stockbook, incl. Indonesia, Japan and China.\
            Check the photos. What you see is what you get.\
            <b>Thick album for free</b>"
    },
    {
        name: "Modern/Old used and MNH stamps from Great Britian",
        country: "Great Britain, Ireland",
        year: "<b>Year</b>: 1900+",
        priceINR: 1499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D29",
        imageCount: 21,
        desc: "RN4094: Modern/Old used and MNH stamps from Great Britian.\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "Modern/Old used stamps from Europe.",
        country: "Germany, Sweden",
        year: "<b>Year</b>: Various",
        priceINR: 799,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D28",
        imageCount: 7,
        desc: "RN4093: Modern/Old used stamps from Europe.\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "Hungary 1871-1980 with collection about 2900 stamps",
        country: "Hungary",
        year: "<b>Year</b>:Old",
        priceINR: 14500,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D27",
        imageCount: 33,
        desc: "RN4092: 2 Albums Hungary 1871-1980 with collection about 2900 stamps.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            <b>Rs.5/- per stamp</b>\
            Check the photos. What you see is what you get.  <b> 2 Thick Album for FREE</b>"
    },
    {
        name: "2 Albums with collection over 340 FDC covers from Iceland",
        country: "Iceland",
        year: "<b>Year</b>:1964-1986",
        priceINR: 22100,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D26",
        imageCount: 65,
        desc: "RN4091: 2 Album with collection over 340 FDC covers Iceland 1964-1971, 1968-1986, various editions and colours.\
            Check the photos. What you see is what you get.  <b> Thick Album for FREE</b>"
    },
    {
        name: "Great Britain stamp collection in thick stockbook",
        country: "Great Britain",
        year: "<b>Year</b>:1890 onwards",
        priceINR: 7499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D25",
        imageCount: 28,
        desc: "RN4090: Thick stockbook with stamp collection Great Britain.\
            Check the photos. What you see is what you get.  <b> Thick Album for FREE</b>"
    },
    {
        name: "Huge lot : Extensive mint and used/cancelled thematic Red Cross stamp collection 1917-1980.",
        country: "Worldwide",
        year: "<b>Year</b>:1917-1980",
        priceINR: 243000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D24",
        imageCount: 487,
        desc: "RN4089: Extensive mint and cancelled thematic stamp collection Red Cross 1917-1980, including covers and first-day covers, imperforate stamps, varieties, etc., in 8 albums. \
            High catalogue value!  <b> All 8 Albums for FREE</b>",
        blogUrl: "blog/redcross.html"
    },
    {
        name: "Europa CEPT 1956-2000",
        country: "Europa",
        year: "<b>Year</b>:1956-2000",
        priceINR: 98000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D23",
        imageCount: 363,
        blogUrl: "blog/europa_cept.html",
        desc: "RN4088: 99% complete, mint (year 1956 stamped) stamp collection Europa CEPT 1956-2000 in 3 Leuchtturm albums.. \
            High catalogue value!  <b> All 3 Albums for FREE</b>"
    },
    {
        name: "France Red Cross booklets 1952-2005",
        country: "France",
        year: "<b>Year</b>:1952-2005",
        priceINR: 109000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D22",
        imageCount: 73,
        desc: "RN4087: Beautiful collection of Red Cross stamp booklets from France 1952-2005 in 2 albums, \
            containing 1952 3x (2x mint, 1x cancelled), 1953 (mint and cancelled), 1954, 1955 (2x mint, 2x cancelled) etc. \
            High catalogue value! "
    },
    {
        name: "Very well filled, mainly used stamp collection India 1854-1993",
        country: "India",
        year: "<b>Year</b>:1854-1993",
        priceINR: 215200,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D21",
        imageCount: 105,
        blogUrl: "blog/bharat.html",
        desc: "RN4086: Very well filled, mainly used stamp collection India 1854-1993, \
            including good stamps such as (Stanley Gibbons no's): 66, 119-147, 151-191, 247-264, 305-308 Gandhi), \
            service 72, 102, etc. in 2 blank albums with slipcases."
    },
    {
        name: "Old used stamps from Africa. Mix of MNH and used.(around 500 stamps)",
        country: "Mocambique, Tanzania, Guinea-Bissau, Zaire, SouthAfrica, Rwanda, Egypt,Cameroon, Algeria, Kenya",
        year: "<b>Year</b>:1920 onwards",
        priceINR: 999,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D20",
        imageCount: 16,
        desc: "RN4085: Old used stamps from Africa. Mix of MNH and used.(<b>around 500 stamps</b>)\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "Old used stamps from Europe. Mix of MNH and used.(around 1000 stamps)",
        country: "Germany, German Empire, Indonesia, Poland, Austria",
        year: "<b>Year</b>:1930 onwards",
        priceINR: 1099,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D19",
        imageCount: 14,
        desc: "RN4084: Old used stamps from Europe. Mix of MNH and used.(<b>around 1000 stamps</b>)\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "Germany and Berlin stamp collection in 3 albums",
        country: "Germany and Berlin",
        year: "<b>Year</b>:1956 onwards",
        priceINR: 11499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D18",
        imageCount: 64,
        desc: "RN4083: 2 Davo and 1 Safe album Germany Bund and Berlin with a lot of stamps.\
            Check the photos to see a small part, but there is a lot more than you can see here\
            <b>All 3 Albums for free</b>"
    },
    {
        name: "Asia incl. MNH Bhutan stamp collection",
        country: "Bhutan, Kazakhstan",
        year: "<b>Year</b>:1980 onwards",
        priceINR: 1499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D17",
        imageCount: 9,
        desc: "RN4082: Asia incl. MNH Bhutan stamp collection\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "German Reich set of 27 stamps(few repeated)",
        country: "German Reich",
        year: "<b>Year</b>:1941-1944",
        priceINR: 899,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D16",
        imageCount: 1,
        desc: "RN4081: German Reich set of 27 stamps(few repeated)\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "German Reich set of 22 stamps. (All Block of 2)",
        country: "German Reich",
        year: "<b>Year</b>:1942-1944",
        priceINR: 1199,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D15",
        imageCount: 1,
        desc: "RN4080: German Reich set of 22 stamps. (All Block of 2)\
            Check the photo. What you see is what you get.. "
    },
    {
        name: "France and territories stamp collection in stockbook",
        country: "France",
        year: "",
        priceINR: 7400,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D14",
        imageCount: 19,
        desc: "RN4079: Stockbook with stamp collection France and territories\
            Check the photos. What you see is what you get.. <b>Stock Album for free</b>\
            + shipping inside India in April 2026"
    },
    {
        name: "Eastern European used stamp collection",
        country: "Jugoslavia,Romania,Bulgaria,Poland, Russia",
        year: "",
        priceINR: 899,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D13",
        imageCount: 14,
        desc: "RN4078: Collection of used stamps from different eastern european countries.\
            Check the photos. What you see is what you get. ."
    },
    {
        name: "Germany Bayern postal item collection 2",
        country: "Germany Bayern",
        year: "<b>Year</b>: 1870-1900",
        priceINR: 9000,
        isSoldOut: true,
        folder: "D12",
        imageCount: 10,
        desc: "RN4077: Collection about 90 postal items with many postcards Bayern.\
            Check the photos. What you see is what you get. Price Per postal item <b>Rs.100</b>.\
            Total will be <b>Rs.9000</b> + shipping inside India in April 2026"
    },
    {
        name: "Germany Bayern postal item collection 1",
        country: "Germany Bayern",
        year: "<b>Year</b>: 1870-1900",
        priceINR: 10000,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D11",
        imageCount: 15,
        desc: "RN4076: Collection over 100 postal items with many postcards Bayern.\
            Check the photos. What you see is what you get. Price Per postal item <b>Rs.100</b>.\
            Total will be <b>Rs.10000</b> + shipping inside India in April 2026"
    },
    {
        name: "Israel MNH stamp collection in stockbook",
        country: "Israel",
        year: "<b>Year</b>: Various",
        priceINR: 6499,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D10",
        imageCount: 16,
        desc: "RN4075: Stockbook with stamp collection almost all MNH Israel.\
            Check the photos. What you see is what you get. Stock Album for free + shipping inside India in April 2026"
    },
    {
        name: "Germany 1946-2003 stamp collection in album",
        country: "Netherlands",
        year: "<b>Year</b>: 1946-2003",
        priceINR: 22000,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D9",
        imageCount: 41,
        desc: "RN4074: Davo album Germany 1946-2003 with very well filled used stamp collection.\
            Check the photos to see a small part, but there is a lot more than you can see here.\
            Stock Album for free "
    },
    {
        name: "Around 550 FDC's from Netherlands",
        country: "Netherlands",
        year: "<b>Year</b>: 1965 - 1999",
        priceINR: 22000,
        isSoldOut: false,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "D8",
        imageCount: 3,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4073: Around 550 FDCs from Netherlands Each FDC is atleast with 2 stamps on it.. \
            many are with whole miniature sheets. \
            Price: <b>Rs.40</b> per FDC. \
            Total will be <b>Rs.22000</b>"
    },
    {
        name: "Complete set of 11 MS from India 2025",
        country: "India",
        year: "<b>Year</b>: 2025",
        priceINR: 2150,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D7",
        imageCount: 7,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4072: Complete set of MS from India + Free letter post shipping worldwide"
    },
    {
        name: "Experience Nature - Butterflies of Sint Eustatius",
        country: "Netherlands",
        year: "<b>Year</b>: 2025",
        priceINR: 1640,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D6",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4071:On March 31, 2025, PostNL will release Experience Nature - Butterflies of Sint Eustatius, \
            a sheet of 10 stamps in 10 different designs. "
    },
    {
        name: "Experience Nature - Birds Sint Eustatius",
        country: "Netherlands",
        year: "<b>Year</b>: 2025",
        priceINR: 1640,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D5",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4070:On January 2, 2025, PostNL will release Experience Nature - Birds Sint Eustatius, \
            a sheet of 10 stamps in 10 different designs. "
    },
    {
        name: "Silver stamp – Dutch motorcycle brands – Eysink 1953",
        country: "Netherlands",
        year: "<b>Year</b>: 2025",
        priceINR: 2770,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D4",
        imageCount: 2,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4069:Designer Frank Janse is commemorating this Dutch motorcycle classic with a silver stamp, \
            presented in a luxurious mat. "
    },
    {
        name: "The Bull stamp sheet",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 770,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D3",
        imageCount: 6,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4066: On January 15, 2026, PostNL will issue the The Bull stamp sheet featuring \
            the eponymous painting by Paulus Potter. "
    },
    {
        name: "Experience nature - birds Saba",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 1640,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D2",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4067: On January 5, 2026, PostNL will release Experience Nature - Birds of Saba, \
            a sheet of 10 stamps in 10 different designs. "
    },
    {
        name: "New Dutch Design – Terugkerende Herinneringen (Returning Memories)",
        country: "Netherlands",
        year: "<b>Year</b>: 2026",
        priceINR: 990,
        isSoldOut: false,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "D1",
        imageCount: 3,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4068: On February 16, 2026, PostNL will issue the New Dutch Design – Terugkerende Herinneringen \
            (Returning Memories) stamps, the first sheet of this year's New Dutch Design series."
    },
    {
        name: "Bundle - Crypto Stamp Heroes of Mythology",
        country: "Portugal, Austria, Luxembourg, Belgium, Netherlands",
        year: "<b>Year</b>: 2025",
        priceINR: 9999,
        isSoldOut: true,
        folder: "crypto",
        imageCount: 1,
        blogUrl: "blog/crypto.html", // Adding this triggers the icon
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4002: Bundle - Crypto Stamp Heroes of Mythology Portugal, Austria Post, Post Luxembourg, \
            bpost (Belgium) and PostNL (Netherlands)"
    },
    {
        name: "World stamps",
        country: "worldwide",
        year: "<b>Year</b>: 1970 onwards",
        priceINR: 8999,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "world-stamps",
        imageCount: 31,
        //images: ["https://picsum.photos/400/300?random=1", "https://picsum.photos/400/300?random=2"],
        desc: "RN4057: Thick stockbook with stamp collection various.Check the photos. \
            What you see is what you get. Thick album for free"
    },
    {
        name: "350 different Dutch Antilles and Suriname FDC's",
        country: "Dutch Antilles and Suriname",
        year: "<b>Year</b>: 1965+",
        priceINR: 17500,
        isSoldOut: true,
        freeTrackedShipping: true,
        freeLetterPostShipping: false,
        folder: "FDC",
        imageCount: 23,
        //images: ["https://picsum.photos/400/300?random=3"],
        desc: "RN4059:3 Luxureous Importa albums in excellent condition with collection about 350 FDC covers Dutch Antilles and Suriname. \
            Check the photos to see a small part, but there is a lot more than you can see here.Three albums for FREE "
    },
    {
        name: "TinTin FDC and MS",
        country: "Netherlands",
        year: "<b>Year</b>: 1999",
        priceINR: 899,
        isSoldOut: true,
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        folder: "RN4043",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeLetterPostShipping: true,
        desc: "RN4043: FDC and miniature sheet from Netherlands."
    },
    {
        name: "60 FDC's from Switzerland",
        country: "Switzerland",
        year: "<b>Year</b>: various",
        priceINR: 3000,
        isSoldOut: true,
        folder: "RN4051",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4051: 60 different FDC from Switzerland."
    },
    {
        name: "Used stamps lot",
        country: "Different countries",
        year: "<b>Year</b>: various",
        priceINR: 899,
        isSoldOut: true,
        folder: "RN4056",
        imageCount: 4,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4056: Used stamps from around the world. ( Free letter post shipping worldwide from Netherlands)"
    },
    {
        name: "Indipex 73' India International Philatelic Exhibition",
        country: "India",
        year: "<b>Year</b>: 1973",
        priceINR: 999,
        isSoldOut: false,
        folder: "001",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4060: MNH MS from India"
    },
    {
        name: "UPU Centenary",
        country: "India",
        year: "<b>Year</b>: 1974",
        priceINR: 1820,
        isSoldOut: false,
        folder: "003",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4062: MNH MS from India"
    },
    {
        name: "India 89' world philatelic exhibition",
        country: "India",
        year: "<b>Year</b>: 1989",
        priceINR: 270,
        isSoldOut: true,
        folder: "004",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4063: MNH MS from India"
    },
    {
        name: "India 89' world philatelic exhibition MS2",
        country: "India",
        year: "<b>Year</b>: 1989",
        priceINR: 270,
        isSoldOut: true,
        folder: "005",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4064: MNH MS from India"
    },
    {
        name: "Mahatma Gandhi South Africa joint issue",
        country: "India",
        year: "<b>Year</b>: 1995",
        priceINR: 270,
        isSoldOut: true,
        folder: "006",
        imageCount: 1,
        //images: ["https://picsum.photos/400/300?random=3"],
        freeTrackedShipping: false,
        freeLetterPostShipping: true,
        desc: "RN4065: MNH MS from India"
    }
];

// Collapse historical variants and multi-country labels into one canonical
// country so the filter rail lists each country once and filters group them.
const COUNTRY_ALIASES = {
    'albania, north ingria and georgia': 'Albania',
    'australia': 'Australia',
    'australia, papa new guinea': 'Australia',
    'austria, netherlands, belgium, portgual': 'Austria',
    'belgian congo': 'Belgium',
    'belgium': 'Belgium',
    'bhutan, kazakhstan': 'Bhutan',
    'ceskoslovensko': 'Czechoslovakia',
    'commonwealth': 'Commonwealth',
    'czechoslovakia': 'Czechoslovakia',
    'different countries': 'Worldwide',
    'dutch antiles and aruba': 'Netherlands Antilles',
    'dutch antilles and suriname': 'Netherlands Antilles',
    'europa': 'Europe',
    'europe': 'Europe',
    'france': 'France',
    'french territories': 'France',
    'gb': 'Great Britain',
    'gb and others': 'Great Britain',
    'german empire': 'Germany',
    'german reich': 'Germany',
    'germany': 'Germany',
    'germany bayern': 'Germany',
    'germany bundespost': 'Germany',
    'germany and berlin': 'Germany',
    'germany, german empire, indonesia, poland, austria': 'Germany',
    'germany, sweden': 'Germany',
    'great britain': 'Great Britain',
    'great britain, ireland': 'Great Britain',
    'great britian': 'Great Britain',
    'hungary': 'Hungary',
    'iceland': 'Iceland',
    'india': 'India',
    'indonesia, japan and china': 'Indonesia',
    'international': 'Worldwide',
    'iraq': 'Iraq',
    'israel': 'Israel',
    'italy': 'Italy',
    'jugoslavia,romania,bulgaria,poland, russia': 'Yugoslavia',
    'lao pdr & india': 'Laos',
    'liechtenstein': 'Liechtenstein',
    'mocambique, tanzania, guinea-bissau, zaire, southafrica, rwanda, egypt,cameroon, algeria, kenya': 'Mozambique',
    'montenegro': 'Montenegro',
    'netherlands': 'Netherlands',
    'portugal, austria, luxembourg, belgium, netherlands': 'Portugal',
    'romania': 'Romania',
    'russia': 'Russia',
    'spain': 'Spain',
    'suriname': 'Suriname',
    'suriname, spain, pakistan, portugal': 'Suriname',
    'sweden': 'Sweden',
    'switzerland': 'Switzerland',
    'tunisia': 'Tunisia',
    'ukraine': 'Ukraine',
    'united nations': 'United Nations',
    'various countries': 'Worldwide',
    'west germany': 'Germany',
    'world': 'Worldwide',
    'worldwide': 'Worldwide'
};

function canonicalCountry(name) {
    if (!name) return '';
    const raw = String(name).trim();
    return COUNTRY_ALIASES[raw.toLowerCase()] || raw;
}
