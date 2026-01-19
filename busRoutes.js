// Bus route data extracted from CSV with stops information
const BUS_ROUTES = [
    {
        routeNo: 1, vehicleNo: "TN85Y2133", routeName: "ENNORE", parkingArea: "ENNORE", type: "AC", seats: 62, driver: "ALEX", driverPhone: "9791153608",
        stops: ["Ennore Bus stop", "Ernavoor", "Left gate", "Winco nagar metro", "Ajax bus stop", "Pariyar nagar", "Theradi market", "Ellai Amman kovil", "Tollgate bus stand", "N4 Beach", "Kasimedu Signal", "Kalmandabam police station", "Royapuram", "Thambu Chetty Bus Stop", "Mannady bus stop", "Beach station", "HP Petrol Bunk"]
    },
    {
        routeNo: 2, vehicleNo: "TN85Y2407", routeName: "TIRUVETRIUR", parkingArea: "ENNORE", type: "AC", seats: 62, driver: "SARAVANAN", driverPhone: "9790739266",
        stops: ["Pattinattar temple", "Lakshmi Kovil Bus Stop", "Agarwal eye hospital opp.", "Tondiarpet Depot", "Apollo Hospital Tondiarapet", "Tondiarpet Metro", "Tondiarpet IOC", "Maharani", "Singapore", "Barth Theatre", "Dina Thanthi", "Aminjikarai signal"]
    },
    {
        routeNo: 3, vehicleNo: "TN85W0895", routeName: "MINT", parkingArea: "ENNORE", type: "AC", seats: 58, driver: "BABU", driverPhone: "6379324262",
        stops: ["H8 Police Station", "Kaladipet Metro", "Mint Clock Tower", "Konditope", "Choolai Post Office", "Saravana stores", "Nehru Park", "Kilpauk", "Pachaiyappa College"]
    },
    {
        routeNo: 4, vehicleNo: "TN85W1141", routeName: "MANALI", parkingArea: "THAPALPETTI CHURCH", type: "AC", seats: 62, driver: "MANIVANNAN", driverPhone: "8148027216",
        stops: ["Manali Market", "Mathur", "Madhavaram Milk Colony", "Arul Nagar Bus Stop", "Thapalpetti", "Moolakadai", "Kalpana lamps", "RTO", "Temple school"]
    },
    {
        routeNo: 5, vehicleNo: "TN85Y1548", routeName: "PERAMBUR", parkingArea: "KVT-MADAVARAM", type: "AC", seats: 62, driver: "THIYAGARAJA", driverPhone: "8939697969",
        stops: ["B.B Road", "Don Bosco bus stop", "Lakshmi amma Kovil", "Sr tea shop", "Pazhamudir cholai", "Perambur Bus Depot", "Mangalapuram", "Ambekar nagar", "Reliance Smart", "Perambur Bus Stand", "K1 police station", "Gandhi Statue", "Near S2 Perambur", "Venus", "Agaram", "Moogambigai"]
    },
    {
        routeNo: 6, vehicleNo: "TN85W1198", routeName: "PERIYAR NAGAR", parkingArea: "VINAYAGAPURAM", type: "AC", seats: 62, driver: "NANDAGOPAL", driverPhone: "7358824489",
        stops: ["Vinayagapuram kolathur retteri", "Periyar Nagar EB", "G.k.m colony", "Everwin school", "Welding shop", "Moogambigai"]
    },
    {
        routeNo: 7, vehicleNo: "TN85T6388", routeName: "PERAVALUR", parkingArea: "KVT-MADAVARAM", type: "AC", seats: 55, driver: "VASANTHARAJAN", driverPhone: "9345026262",
        stops: ["Donbosco peravallur", "Peravallur", "Srinivasa bakery", "Thathankuppam", "Puthagaram Kolathur", "Lucas padi", "Padi flyover", "Anna Nagar West Depot", "Thirumangalam"]
    },
    {
        routeNo: 8, vehicleNo: "TN85T7015", routeName: "RETTRI", parkingArea: "VINAYAGAPURAM", type: "AC", seats: 55, driver: "MOHANRAJ", driverPhone: "8124258211",
        stops: ["Retteri", "Senthil nagar"]
    },
    {
        routeNo: 9, vehicleNo: "TN85V9046", routeName: "KKD NAGAR", parkingArea: "BINNY MILL", type: "AC", seats: 62, driver: "GOKUL", driverPhone: "8148505744",
        stops: ["K.K.D Nagar Bus Stand", "Kodungaiyur", "MR Nagar", "Ceelam bakery", "Erkencherry signal", "Sharma nagar", "Ambedkar college", "Jeeva railway station", "Otteri", "Nammalwarpet"]
    },
    {
        routeNo: 10, vehicleNo: "TN85Y2446", routeName: "AYNAVARAM", parkingArea: "BINNY MILL", type: "AC", seats: 62, driver: "DATCHANAMOORTHY", driverPhone: "9080185143",
        stops: ["Sayani Complex", "Noor hotel", "Joint office", "Railway quarters", "ICF", "Villivakkam Bus stop", "Kallukadai bus stop", "Nadhamuni theatre", "Kalpana hotel", "Villivakkam"]
    },
    {
        routeNo: 11, vehicleNo: "TN85T5730", routeName: "ICF", parkingArea: "KONE", type: "AC", seats: 55, driver: "KUMAR", driverPhone: "9600772124",
        stops: ["ICF Mahal", "Thiruvalluvar Mahal Opposite", "K4 Police Station", "Bougainvillea park", "Kaveri Nagar Bus stop", "L Block Stop", "Chindhamani Giryas Bus Stop", "Shainthi colony signal", "Dindigul thalapakatti", "Bharat petrol bunk stop", "Shanthi Colony 12TH Avainu", "Shanthi Colony Police Booth", "VR mall"]
    },
    {
        routeNo: 12, vehicleNo: "TN85Y2482", routeName: "SKYWALK", parkingArea: "KONE", type: "AC", seats: 62, driver: "SATHIK", driverPhone: "9962074268",
        stops: ["Skywalk", "Sky One", "NSK Nagar", "Arumbakkam", "D.G Vaishnava college", "Panchali amman koil", "Rohini theatre metro", "Nerkundram"]
    },
    {
        routeNo: 13, vehicleNo: "TN85V9534", routeName: "KORATOOR", parkingArea: "KONE", type: "AC", seats: 62, driver: "MASTHAN", driverPhone: "8428134007",
        stops: ["Telephone exchange", "Korattur 41D bus stop", "ESI Bus Stop Korattur", "Lucas TVS", "Saravana stores adjacent stop", "Padi Lucas", "Padi Signal", "Padi Britannia", "Mannurpet Bus Stop", "Ambattur estate", "DR Super Market"]
    },
    {
        routeNo: 14, vehicleNo: "TN85V9528", routeName: "MUGAPAIR EAST", parkingArea: "KONE", type: "AC", seats: 62, driver: "JAGADEESH", driverPhone: "9042725315",
        stops: ["DAV school", "Vellamal signal", "MMM signal", "Variety Center", "Dharma fancy", "Masoodhi"]
    },
    {
        routeNo: 15, vehicleNo: "TN85T6311", routeName: "MUGAPAIR WEST 1", parkingArea: "KONE", type: "AC", seats: 55, driver: "SARAVANAN", driverPhone: "9790450157",
        stops: ["Golden Flats", "7H Bus Depo", "Grace Super Market", "Ambedkar Ground", "Vellamal West School", "Kovai Pazhamudhir"]
    },
    {
        routeNo: 16, vehicleNo: "TN85Y2049", routeName: "MUGAPAIR WEST", parkingArea: "KONE", type: "AC", seats: 62, driver: "SIVA", driverPhone: "8110862862",
        stops: ["DR Super Market", "Chai wala", "Velammal hall (Service Road)"]
    },
    {
        routeNo: 17, vehicleNo: "TN85Y2036", routeName: "AYAPAKKAM", parkingArea: "KONE", type: "AC", seats: 62, driver: "VETRI", driverPhone: "7904807388",
        stops: ["Athipet", "Cake One Bakery Shop", "Ayappakkam Water Tank", "ICF colony junction", "Ayapakkam", "Ganga sweets", "ICMR", "Baba Kovil Stop", "Ayapakkam EB", "Chelli amman kovil", "Selvi Mahal", "Tonakale camp", "Ganesh bhavan", "Kaduvetti bus stop"]
    },
    {
        routeNo: 18, vehicleNo: "TN85T5744", routeName: "THIRUVERKADU", parkingArea: "KONE", type: "AC", seats: 55, driver: "NAGARAJA", driverPhone: "9600106247",
        stops: ["KONE Parking", "Royal Club", "VGN Platina", "Ramalaya Kalyana Mandapam", "Thiruverkadu bus stand", "Vethalai thottam", "Seeneerkuppam EB", "Karayanchavadi"]
    },
    {
        routeNo: 19, vehicleNo: "TN85V9097", routeName: "MADURAVAYAL", parkingArea: "KONE", type: "AC", seats: 62, driver: "BASKAR", driverPhone: "9500438344",
        stops: ["Maduravoyal MRG university", "Maduravoyal ration shop", "Maduravoyal market", "Maduravoyal Arikarai", "Velapanchavadi", "ACS Medical College", "Saveetha Dental College", "Parivakkam", "Malayambakkam"]
    },
    {
        routeNo: 20, vehicleNo: "TN85R9506", routeName: "VANAGARAM", parkingArea: "KONE", type: "AC", seats: 62, driver: "ESWARAN", driverPhone: "6383389681",
        stops: ["Vanagaram Bus Stop", "Vanagaram Signal", "Velapanchavadi", "AGS College", "Parivakkam Signal", "Poonamallee Service Road", "Malayambakkam"]
    },
    {
        routeNo: 21, vehicleNo: "TN85V8308", routeName: "REDHILS", parkingArea: "REDHILS", type: "AC", seats: 62, driver: "RANJITH", driverPhone: "8438001279",
        stops: ["Padiyanallur", "Redhills", "Vadakarai Signal", "Kavangarai", "Puzhal Jail Bus Stop", "Camp-Puzhal", "Velammal engineering college", "Shanmugapuram"]
    },
    {
        routeNo: 22, vehicleNo: "TN85Y2167", routeName: "SURAPET", parkingArea: "KALLIKUPPAM", type: "AC", seats: 62, driver: "RAMESH", driverPhone: "8015511378",
        stops: ["Surapet bus stand", "Kallikuppam", "Wireless", "Pudur Bus Stop"]
    },
    {
        routeNo: 23, vehicleNo: "TN85W0619", routeName: "PUDUR", parkingArea: "KALLIKUPPAM", type: "AC", seats: 62, driver: "RAMESH", driverPhone: "9043304699",
        stops: ["Pudur", "Oragadam", "Ambattur OT"]
    },
    {
        routeNo: 24, vehicleNo: "TN85W0821", routeName: "AMBATTUR CANARA", parkingArea: "BKONE", type: "AC", seats: 62, driver: "SURIYA", driverPhone: "8438478143",
        stops: ["Ambattur Canara bank", "Ambattur OT", "Stedford hospital", "Saraswati Nagar", "Manikandapuram", "Thirumulaivayol"]
    },
    {
        routeNo: 25, vehicleNo: "TN85Y1544", routeName: "MITNAMALLI", parkingArea: "MORAI", type: "AC", seats: 62, driver: "KRISHNAMOORTHY", driverPhone: "9176344757",
        stops: ["Morai", "Palavedu Bridge", "Mittanamalli", "CRPF Gate", "Vel Tech Junction", "Kannadapalayam junction", "Nazareth College", "Kovilpadagai", "Ajeya Stadium"]
    },
    {
        routeNo: 26, vehicleNo: "TN85R9508", routeName: "TIRUMULAIVAYAL", parkingArea: "PATTABIRAM", type: "AC", seats: 55, driver: "SELVAGANAPATHY", driverPhone: "8220167210",
        stops: ["Thirumullaivoyal Bus Stop", "Vaishnavi Nagar", "Murugappa", "Avadi bus depot", "Kavarapalayam", "Sekkadu Statue", "GJ Hospital", "Pattabiram MGR Statue", "Gandhi Nagar", "Nemilicheri"]
    },
    {
        routeNo: 27, vehicleNo: "TN85Y1550", routeName: "AVADI CHECK POST", parkingArea: "SEKADU", type: "AC", seats: 62, driver: "LATHEESH KUMAR", driverPhone: "7010344857",
        stops: ["Ponnu Super Market", "Ramarathna Stop", "Avadi Check Post", "Hindu college", "Thandurai"]
    },
    {
        routeNo: 28, vehicleNo: "TN85V7817", routeName: "AVADI", parkingArea: "SEKADU", type: "AC", seats: 62, driver: "HARIBABU", driverPhone: "8925269092",
        stops: ["JB Estate", "Moorthy Nagar", "Govarthanagiri", "Iyankullam", "Kendriya Vihar paruthipattu", "MAX", "Paruthipattu check post"]
    },
    {
        routeNo: 29, vehicleNo: "TN85T6377", routeName: "THIRUVALLUR 2", parkingArea: "TIRUVALLUR SBI", type: "AC", seats: 55, driver: "SRINIVASAN", driverPhone: "9159285872",
        stops: ["Collector Office", "Mira TH", "Parapur Srinivasa", "Tiruvallur Bus Stop", "Municipal corporation office", "MLA Office", "Manavala Nagar", "HP Petrol Bank", "Killnallathur", "Gudapakkam petrol pump", "Vilavedu", "Thirumazhisai Bus Stop", "Thirumazhisai kovil stop", "KFC", "Nazarathpettai"]
    },
    {
        routeNo: 30, vehicleNo: "TN85T6318", routeName: "THIRUVALLUR", parkingArea: "TIRUVALLUR SBI", type: "AC", seats: 55, driver: "MEGANATHAN", driverPhone: "7708860085",
        stops: ["GRT", "LIC", "Post office", "Max", "Old collector office", "Kakkalur Bus Stop", "Sevapet", "Kandhan kollai", "AJWA Bus Stop", "Veppambattu Railway Station"]
    },
    {
        routeNo: 31, vehicleNo: "TN21AU8343", routeName: "TIRUNIRAVUR", parkingArea: "VEPAMPATTU", type: "NON AC", seats: 59, driver: "KANNIMUTHU", driverPhone: "9943986434",
        stops: ["Veppambattu Puliya Maram", "Vela Theatre", "Thiruninravur Railway Station", "Thiruniravur Gandhi Statue", "Pandiyan Rice Mill", "Jaya School", "Prakash Nagar", "Nemilichery"]
    },
    {
        routeNo: 32, vehicleNo: "TN85T5734", routeName: "KANCHIPURAM 1", parkingArea: "KANCHIPURAM", type: "AC", seats: 62, driver: "DINESH", driverPhone: "8015438304",
        stops: ["GEM Nagar", "Collector Office Bus Stop", "Moongil Mandapam", "Kanchipuram Bus stand", "Pookadai chattiram", "Kammala street", "New railway station"]
    },
    {
        routeNo: 33, vehicleNo: "TN85V9066", routeName: "KANCHIPURAM 2", parkingArea: "KANCHIPURAM", type: "AC", seats: 62, driver: "DEVARAJ", driverPhone: "7639674369",
        stops: ["Ayyangarkulam", "Sevilimedu", "Orikkai Bus Stop", "Keeraimandapam", "Rangaswamy Kulam", "Cheety street", "Tollgate", "Periyar Nagar", "Pachaiyappas", "Ayyampettai", "Kaarkupettai", "Rajampettai", "Walajabad", "Kandigai", "Mathur"]
    },
    {
        routeNo: 34, vehicleNo: "TN85Y2055", routeName: "ARCOT", parkingArea: "ARCOT", type: "AC", seats: 62, driver: "ELANGO", driverPhone: "9994499081",
        stops: ["Arcot by pass", "Ranipet", "Muthukadai", "Walajapet Bus stand", "Housing Board", "AAA College", "Vedavalli School", "Kaveripakkam", "Ocheri", "Perungudi Pakkam", "Vellaigate", "Meenakshi Hospital", "Rajakulam", "Santhavellore", "Sunguvachatram bus stop", "Mambakkam sriperumbudur", "Vadamangalam"]
    },
    {
        routeNo: 35, vehicleNo: "TN21AU2074", routeName: "PADAPAI", parkingArea: "VANDALUR", type: "AC", seats: 50, driver: "VIJAYAKUMAR", driverPhone: "7550265575",
        stops: ["Slamangalam", "Padappai Bus Stop", "Mainimangalam", "Mannivakkam junction", "Mudichur Petrol Bunk", "CSI Church Mudichur", "Mudichur attai company", "Kishkindha", "Tharkas"]
    },
    {
        routeNo: 36, vehicleNo: "TN85V8366", routeName: "CHENGALPATTU", parkingArea: "CHENGALPATTU", type: "AC", seats: 62, driver: "FRANCIES", driverPhone: "8524991193",
        stops: ["Chengalpattu GH", "Rattina Kinnaru", "Chengalpet new bus stand", "Chengalpet By-pass", "Mahindra world city", "Singaperumal koil", "Thirutheri"]
    },
    {
        routeNo: 37, vehicleNo: "TN85W0627", routeName: "MARAIMALAI NAGAR", parkingArea: "MARAIMALAI NAGAR", type: "AC", seats: 62, driver: "SIVAKUMAR", driverPhone: "9047669045",
        stops: ["Maraimalai Nagar Railway Station", "Maraimalai Nagar", "Kattankulathur bus stop", "Potheri bus stop", "Vandalur Hall"]
    },
    {
        routeNo: 38, vehicleNo: "TN85W0695", routeName: "GUDUVANCHERY", parkingArea: "URAPAKKAM", type: "AC", seats: 62, driver: "ESAKKI", driverPhone: "9003181718",
        stops: ["Srinivasapuram", "Guduvanchery", "Urapakkam", "Kilambakkam", "Near Singapore Komalas", "Ganapathy nagar", "Urapakkam school bus stop", "Vandalur Gate"]
    },
    {
        routeNo: 39, vehicleNo: "TN85Y2460", routeName: "KELAMPAKKAM", parkingArea: "THAYAMBOOR", type: "AC", seats: 62, driver: "DEVA", driverPhone: "7550300470",
        stops: ["Navalur", "Padur", "Chettinad college", "Kelambakkam signal", "Rajini Stop", "Pudhupakkam L Bus Stop", "Polachery", "Mambakkam bus stop", "Keelakottiyur", "Melakottaiyur bus stop", "Kandigai", "Tagore engineering college", "Kolapakkam bus stop"]
    },
    {
        routeNo: 40, vehicleNo: "TN85Y2053", routeName: "URAPPAKKAM", parkingArea: "VANDALUR", type: "AC", seats: 62, driver: "MANIKANDAN", driverPhone: "7550266025",
        stops: ["Urapakkam school stop signal", "Perungalathur", "Erikarai", "Irumbuliyur bus stop"]
    },
    {
        routeNo: 41, vehicleNo: "TN85T7017", routeName: "CHEPAUK", parkingArea: "BINNY MILL", type: "AC", seats: 55, driver: "SOUNDARAJAN", driverPhone: "8680808189",
        stops: ["Chepauk", "Mount Road", "Pudupet", "Egmore", "Loyola College", "Choolaimedu", "Metha Nagar"]
    },
    {
        routeNo: 42, vehicleNo: "TN85T6342", routeName: "KOTURPURAM", parkingArea: "TRADE CENTER", type: "AC", seats: 55, driver: "VALLARASU", driverPhone: "6381238142",
        stops: ["Kotturpuram", "Yellow Pages", "Billroth Hospital", "Mandaveli post office", "Patinapakkam Signal", "Santhome church", "City center", "Music academy", "Chola hotel Gopalapuram", "Teynampet", "Siet college", "Nandanam metro", "Saidapet court", "Saidapet bus stand", "Saidapet Metro station"]
    },
    {
        routeNo: 43, vehicleNo: "TN85Y1563", routeName: "ADAYAR", parkingArea: "TRADE CENTER", type: "AC", seats: 55, driver: "ANBARASU", driverPhone: "8925097725",
        stops: ["Adyar Depot", "Malar hospital", "Sathya studio", "Light house", "Vivikanatha Illam", "Triplicane", "Meersahibpet Market", "New college bus stop"]
    },
    {
        routeNo: 44, vehicleNo: "TN85W0613", routeName: "THIRUVANMYUR", parkingArea: "VGP", type: "AC", seats: 62, driver: "GANESAN R", driverPhone: "9894883902",
        stops: ["Thiruvanmiyur", "Thiruvanmiyur Depo", "RTO Office", "Kottivakkam", "Palavakkam", "Small Neelankarai", "Neelankarai", "Vasan Eye", "Vottuvankeni", "Injambakkam", "Akkarai", "Prathyangira Kovil"]
    },
    {
        routeNo: 45, vehicleNo: "TN85Y1507", routeName: "SHOLINGANALLUR", parkingArea: "VGP", type: "AC", seats: 62, driver: "SURYA", driverPhone: "7806949604",
        stops: ["Sholinganallur", "Karapakkam", "Kannagi Nagar signal", "Mettukuppam signal", "Okkiampettai", "Curi Hospital", "Thoraipakkam", "Perungudi", "Kandhanchavadi", "Tharamani", "SRP tools bus stand", "Womens polytechnic", "Madhya Kailash", "IIT Madras", "Rajbhavan quarters signal"]
    },
    {
        routeNo: 46, vehicleNo: "TN85V7575", routeName: "PERUMPAKKAM", parkingArea: "MEDAVAKKAM", type: "AC", seats: 62, driver: "RAJA K", driverPhone: "7550250073",
        stops: ["Gobul Hospital Road", "Perumbakkam", "Reliance Shop", "Masuthi", "Medavakkam", "Nilgiris", "Small Kamachi"]
    },
    {
        routeNo: 47, vehicleNo: "TN85R9682", routeName: "SITHALAPAKKAM", parkingArea: "ARASANKENI", type: "AC", seats: 55, driver: "SAMPATH", driverPhone: "9150470440",
        stops: ["Sithalapakkam", "Yamaha showroom", "Panchayat office", "Navins Starwood", "Amudhu supermarket", "Jothi nagar", "Manikam nagar busstop", "Noothancheri", "Madambakkam", "Kozhippanai bus stop", "ALS Nagar Bus Stop", "Yeswanth Nagar Bus Stop"]
    },
    {
        routeNo: 48, vehicleNo: "TN85V9056", routeName: "PALLIKARANAI", parkingArea: "KOVILAMPAKKAM", type: "AC", seats: 62, driver: "GANDHI", driverPhone: "9677752686",
        stops: ["Kavari Hospital", "Amman Kovil", "Vinayagapuram Bus Stop", "S.Kolathur", "Arikari A2B", "Kamatchi Hospital", "Kamatchi Bus Stop", "Latha Super Market", "Narayanapuram", "Appaswami Plot", "Pallikaranai Police Booth", "Oil Mill Turning", "High School", "Jalladianpet"]
    },
    {
        routeNo: 49, vehicleNo: "TN85T7025", routeName: "KOVILAMPAKKAM", parkingArea: "KOVILAMPAKKAM", type: "AC", seats: 55, driver: "VENKATESAN", driverPhone: "7550201474",
        stops: ["Kovilambakkam", "Nanmangalam", "Vadakupattu", "Vellakal", "Medavakkam X Road", "Santhoshapuram"]
    },
    {
        routeNo: 50, vehicleNo: "TN85Y2070", routeName: "MAPEDU", parkingArea: "MAPEDU", type: "AC", seats: 62, driver: "RATHINASAMY", driverPhone: "9176563394",
        stops: ["Agaram Then", "Paduvanchery", "Kaspapuram", "Mappedu Junction", "Thiruvanchery", "Bharath University", "Indira Nagar", "Airforce road East Tambaram", "Camp road"]
    },
    {
        routeNo: 51, vehicleNo: "TN85K2172", routeName: "SELAIYUR", parkingArea: "MAPEDU", type: "AC", seats: 59, driver: "VENKATESHAN", driverPhone: "8651901900",
        stops: ["Selaiyur", "Aadhi nagar", "Christ the King School", "MCC College Main Gate", "Tambaram ESI", "Kulam bus stop"]
    },
    {
        routeNo: 52, vehicleNo: "TN85T5706", routeName: "VARADARAJA THEATRE", parkingArea: "VELS", type: "AC", seats: 55, driver: "N VINOTH", driverPhone: "9176730980",
        stops: ["Varadharaja Theatre", "Chitlapakkam", "Chrompet bus stop", "Near Saravana stores", "Nagalkani"]
    },
    {
        routeNo: 53, vehicleNo: "TN85Y2012", routeName: "HASTHINAPURAM", parkingArea: "VELS", type: "AC", seats: 62, driver: "SENTHILKUMAR", driverPhone: "9952926801",
        stops: ["Hasthinapuram bus stand", "Muthumariamman kovil", "Kumaran Kundram Kovil Bus Stop", "MIT"]
    },
    {
        routeNo: 54, vehicleNo: "TN85V8383", routeName: "VELACHERY", parkingArea: "BABY NAGAR", type: "AC", seats: 62, driver: "BALAJI", driverPhone: "8807047778",
        stops: ["Velachery", "100ft road", "Phoenix mall", "Velachery Checkpost", "Maduvankarai"]
    },
    {
        routeNo: 55, vehicleNo: "TN85Y1578", routeName: "ADAMPAKKAM", parkingArea: "KOVILAMPAKKAM", type: "AC", seats: 62, driver: "DURAI", driverPhone: "8056062069",
        stops: ["NGO Colony", "Kakkan bridge", "Ganesh bakery", "DAV school", "Primecare"]
    },
    {
        routeNo: 56, vehicleNo: "TN85Y1523", routeName: "PUZHUTHIVAKKAM", parkingArea: "KOVILAMPAKKAM", type: "AC", seats: 62, driver: "VIJAYAKUMAR", driverPhone: "9344461092",
        stops: ["Vijay Nagar Bus Stop", "Velachery Chennai Silks", "Police booth puzhuthivakkam", "Near maharaja furnitures", "Puzhuthivakkam", "KG Pinnicle", "Sakthivel Traders Signal", "Church stop", "Alandur court", "Meenanbakkam Metro"]
    },
    {
        routeNo: 57, vehicleNo: "TN85T5776", routeName: "NANGANALLUR", parkingArea: "VELS", type: "AC", seats: 55, driver: "JAYAKUMAR", driverPhone: "9941373073",
        stops: ["V V Mart", "Roja Medical", "Independence Day Park", "Pazhvanthangal subway", "Shanthi petrol bunk"]
    },
    {
        routeNo: 58, vehicleNo: "TN85Y2056", routeName: "MADIPAKKAM", parkingArea: "VELS", type: "AC", seats: 62, driver: "KARTHIK", driverPhone: "9361024457",
        stops: ["Madipakam Bus Stop", "Poiniamman Kovil", "Ram Nagar", "Balaiah Garden", "Sadhasivam Nagar", "Sudhar Hospital", "Kaiveli", "Balaji nagar"]
    },
    {
        routeNo: 59, vehicleNo: "TN85V7884", routeName: "KEELKATALAI", parkingArea: "KOVILAMPAKKAM", type: "AC", seats: 62, driver: "SURESH", driverPhone: "9710920931",
        stops: ["UTI Bank", "Keelkattalai", "Echangadu signal"]
    },
    {
        routeNo: 60, vehicleNo: "TN85R9515", routeName: "ZAMIN PALLAVARAM", parkingArea: "VELS", type: "AC", seats: 62, driver: "ARAVIND K", driverPhone: "6381744802",
        stops: ["Arulmurgan Towers", "Shell Petrol Bunk", "TVS Apartments", "Radiance Apartments", "Vels Signal", "Renault Show Room"]
    },
    {
        routeNo: 61, vehicleNo: "TN85V6006", routeName: "T NAGAR", parkingArea: "TRADE CENTER", type: "AC", seats: 62, driver: "BARATH", driverPhone: "9092575762",
        stops: ["T Nagar", "Aranganathan Subway", "Srinivasa threatre", "West Mambalam", "Mettupalayam", "Pilayar Kovil", "KFC Ashok Pillar", "Nandambakkam bus stand"]
    },
    {
        routeNo: 62, vehicleNo: "TN85T7016", routeName: "VALLUVARKOTTAM", parkingArea: "TRADE CENTER", type: "AC", seats: 55, driver: "SURESH", driverPhone: "9884498864",
        stops: ["Valluvar kottam Signal", "North usman road", "Liberty", "Meenakshi College", "Trustpurm", "Powerhouse", "Lakshman Sruthi", "Thai Sathya School"]
    },
    {
        routeNo: 63, vehicleNo: "TN85V1990", routeName: "KK NAGAR", parkingArea: "TRADE CENTER", type: "AC", seats: 62, driver: "SURESH", driverPhone: "9500041797",
        stops: ["Link Road", "Water tank K K nagar", "Shivan Park", "Nagathamman Kovil bus stop", "KK Nagar", "Ajantha", "MGR Nagar Market", "Data Udipi Hotel", "Nesapakkam bus stand", "Pondicherry Guest House", "RTO"]
    },
    {
        routeNo: 64, vehicleNo: "TN85Y1579", routeName: "CHINMAYA NAGAR", parkingArea: "TRADE CENTER", type: "AC", seats: 62, driver: "PACHIYAPPAN", driverPhone: "9384508871",
        stops: ["Reddy street", "Natesan Nagar Bus Stop", "Ilango nagar", "RTO", "Chinmaya nagar", "True Gas", "Koyembedu Bus Stand", "MMDA signal"]
    },
    {
        routeNo: 65, vehicleNo: "TN85Y1557", routeName: "MMDA", parkingArea: "KONE", type: "AC", seats: 62, driver: "MUTHUKUMAR", driverPhone: "9047583773",
        stops: ["Valavan hotel", "Thiru Nagar", "Ambika Empire signal", "Vadapalani Sivan Kovil", "Nagathamman Kovil bus stop", "Thai sathya", "Sridevi Kuppam"]
    },
    {
        routeNo: 66, vehicleNo: "TN85T7004", routeName: "VIRUGAMBAKKAM", parkingArea: "KONE", type: "AC", seats: 55, driver: "RAJI", driverPhone: "8870087694",
        stops: ["INOX", "Church", "Lachat School", "Kesavertini", "Sridevi Kuppam"]
    },
    {
        routeNo: 67, vehicleNo: "TN85R9515", routeName: "VALASARAVAKKAM", parkingArea: "KONE", type: "AC", seats: 55, driver: "VENKATESAN", driverPhone: "9710847623",
        stops: ["Corporation Office Opps", "Hotel Saravana Bhavan", "Lakshmi Nagar", "Thalapakatti", "Karrambakkam bus stop", "Porur"]
    },
    {
        routeNo: 68, vehicleNo: "TN85K0508", routeName: "PORUR TOLL", parkingArea: "KATTUPAKKAM", type: "NON AC", seats: 55, driver: "DINESH", driverPhone: "9940523629",
        stops: ["Porur Toll Plaza", "Rettari", "Iyappanthangal"]
    },
    {
        routeNo: 69, vehicleNo: "TN21AU7882", routeName: "KATTUPAKKAM", parkingArea: "KONE", type: "NON AC", seats: 55, driver: "SANKAR", driverPhone: "8629467041",
        stops: ["Katupakkam Bus Stop", "Maran Nagar Pradice Hotel", "Mutichivaran Kovil", "Kumanachavadi", "SB Cinemas", "Gangai Amman Koil", "MGR S", "Thodarayar kovil", "Parumal Kovil Mangadu", "Muthukumaran College"]
    },
    {
        routeNo: 70, vehicleNo: "TN21AU7902", routeName: "MANAPAKKAM", parkingArea: "TRADE CENTER", type: "NON AC", seats: 59, driver: "GANESH", driverPhone: "9176264651",
        stops: ["Manapakkam Bus Stop", "Ramapuram", "Porur Junction", "Valasaravakkam", "Virugambakkam"]
    },
    {
        routeNo: 71, vehicleNo: "TN85K0524", routeName: "PORUR", parkingArea: "KONE", type: "NON AC", seats: 59, driver: "RAJA", driverPhone: "9962448878",
        stops: ["Porur Bus Stand", "Porur Signal", "Arcot Road", "Vadapalani", "Ashok Pillar"]
    },
    {
        routeNo: 72, vehicleNo: "TN8K0580", routeName: "MADANANTHAPURAM", parkingArea: "BOYEKADAI", type: "NON AC", seats: 59, driver: "NETHAJI", driverPhone: "7010421223",
        stops: ["Madananthapuram", "Kovur", "Kundrathur", "Anakaputhur"]
    },
    {
        routeNo: 73, vehicleNo: "TN21AU8128", routeName: "BAI KADAI", parkingArea: "BOYEKADAI", type: "NON AC", seats: 59, driver: "SIVASAKTHIVEL", driverPhone: "8754395449",
        stops: ["Bai Kadai", "Kundrathur Main Road", "Anakaputhur Junction"]
    },
    {
        routeNo: 74, vehicleNo: "TN85K0542", routeName: "MANGADU 2", parkingArea: "KONE", type: "NON AC", seats: 55, driver: "VISWANATHAN", driverPhone: "9751570040",
        stops: ["Mangadu Bus Stand", "Mangadu Temple", "Porur", "Ramapuram"]
    },
    {
        routeNo: 75, vehicleNo: "TN21AT4830", routeName: "POZHICHALUR", parkingArea: "KARIMA NAGAR", type: "NON AC", seats: 59, driver: "RAJACHIDAMBARAM", driverPhone: "9498479355",
        stops: ["Pozhichalur Bus Stand", "Pozhichalur Railway Station", "Pammal", "Anakaputhur"]
    },
    {
        routeNo: 76, vehicleNo: "TN85B1507", routeName: "PAMMAL", parkingArea: "PAMMAL", type: "NON AC", seats: 62, driver: "JAYABALAJI", driverPhone: "9092889019",
        stops: ["Pammal Bus Terminus", "Pammal Railway Station", "Pallavaram", "Chrompet"]
    },
    {
        routeNo: 77, vehicleNo: "TN85B2373", routeName: "METHA NAGAR", parkingArea: "VELS", type: "NON AC", seats: 59, driver: "MANESAN", driverPhone: "8939206245",
        stops: ["Metha Nagar", "Metha Nagar Bus Stop", "Aminjikarai", "Choolaimedu"]
    },
    {
        routeNo: 78, vehicleNo: "TN85T5734", routeName: "KASI THEATER", parkingArea: "TRADE CENTER", type: "AC", seats: 55, driver: "PARASURAMAN", driverPhone: "9500026372",
        stops: ["Kasi Theater", "Ashok Pillar", "Vadapalani", "Kodambakkam"]
    },
    {
        routeNo: 79, vehicleNo: "TN21AT5443", routeName: "TIRUMUDIVAKKAM", parkingArea: "VELS", type: "NON AC", seats: 59, driver: "GANDHI", driverPhone: "9884777919",
        stops: ["Tirumudivakkam Bus Stand", "Tirumudivakkam Railway Station", "Kunrathur", "Porur"]
    },
    {
        routeNo: 80, vehicleNo: "TN85T7068", routeName: "TAMBARAM", parkingArea: "ATTA COMPANY", type: "AC", seats: 55, driver: "PACHAMUTHU", driverPhone: "8248324949",
        stops: ["Tambaram Bus Stand", "Tambaram Railway Station", "Tambaram East", "Selaiyur", "Chrompet"]
    },
    {
        routeNo: 81, vehicleNo: "TN85T7033", routeName: "GOWRIWAKKAM", parkingArea: "MEDAVAKKAM", type: "AC", seats: 55, driver: "ARAVINDAN", driverPhone: "9094661849",
        stops: ["Gowriwakkam Bus Stop", "Medavakkam", "Perumbakkam", "Sholinganallur"]
    },
    {
        routeNo: 82, vehicleNo: "CIT-BUS-82", routeName: "SRIPERAMPATHUR", parkingArea: "CIT", type: "NON AC", seats: 50, driver: "PRAVEEN KUMAR", driverPhone: "6382039461",
        stops: ["Sriperumbudur Bus Stand", "Oragadam", "Sunguvarchatram", "Kundrathur"]
    },
    {
        routeNo: 83, vehicleNo: "CIT-BUS-83", routeName: "KUNDRATHUR", parkingArea: "CIT", type: "NON AC", seats: 59, driver: "IYAPPAN", driverPhone: "6369837167",
        stops: ["Kundrathur Bus Stand", "Kundrathur Temple", "Anakaputhur", "CIT"]
    },
    {
        routeNo: 84, vehicleNo: "CIT-BUS-84", routeName: "KUNDRATHUR 2", parkingArea: "BOYEKADAI", type: "NON AC", seats: 59, driver: "SUBASH", driverPhone: "9600816467",
        stops: ["Kundrathur Main Road", "Boyekadai", "Kamaraj Nagar", "Anakaputhur"]
    },
    {
        routeNo: 85, vehicleNo: "CIT-BUS-85", routeName: "MUDICHUR", parkingArea: "MAPEDU", type: "NON AC", seats: 57, driver: "RITHISH", driverPhone: "9150991232",
        stops: ["Mudichur Bus Stop", "Mudichur Junction", "Tambaram", "Perungalathur"]
    }
];

// College location (CIT - Chennai Institute of Technology)
const COLLEGE_LOCATION = {
    name: "Chennai Institute of Technology",
    coords: [80.0456, 13.0183], // Kundrathur area
    shortName: "CIT"
};
