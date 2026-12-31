// Airports with scheduled flights: code|city|time zone index|latitude|longitude
// Sources: OurAirports (public domain), mwgg/Airports (MIT) for time zones
const AIRPORT_ZONES=["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Adak", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Catamarca", "America/Argentina/Cordoba", "America/Argentina/Jujuy", "America/Argentina/La_Rioja", "America/Argentina/Mendoza", "America/Argentina/Rio_Gallegos", "America/Argentina/Salta", "America/Argentina/San_Juan", "America/Argentina/San_Luis", "America/Argentina/Tucuman", "America/Argentina/Ushuaia", "America/Aruba", "America/Asuncion", "America/Atikokan", "America/Bahia", "America/Bahia_Banderas", "America/Barbados", "America/Belem", "America/Belize", "America/Blanc-Sablon", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Cambridge_Bay", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Ciudad_Juarez", "America/Costa_Rica", "America/Cuiaba", "America/Curacao", "America/Dawson", "America/Dawson_Creek", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/El_Salvador", "America/Fort_Nelson", "America/Fortaleza", "America/Glace_Bay", "America/Goose_Bay", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Inuvik", "America/Iqaluit", "America/Jamaica", "America/Juneau", "America/Kentucky/Louisville", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Merida", "America/Mexico_City", "America/Miquelon", "America/Moncton", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nome", "America/Noronha", "America/Nuuk", "America/Panama", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Punta_Arenas", "America/Rankin_Inlet", "America/Recife", "America/Regina", "America/Resolute", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/Scoresbysund", "America/Sitka", "America/St_Barthelemy", "America/St_Johns", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Tegucigalpa", "America/Thule", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Whitehorse", "America/Winnipeg", "America/Yakutat", "Arctic/Longyearbyen", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Anadyr", "Asia/Aqtau", "Asia/Aqtobe", "Asia/Ashgabat", "Asia/Atyrau", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Choibalsan", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Famagusta", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Hovd", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuching", "Asia/Kuwait", "Asia/Macau", "Asia/Magadan", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Oral", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Qostanay", "Asia/Qyzylorda", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Srednekolymsk", "Asia/Taipei", "Asia/Tashkent", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Ust-Nera", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yangon", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Azores", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Madeira", "Atlantic/Reykjavik", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Broken_Hill", "Australia/Darwin", "Australia/Hobart", "Australia/Lindeman", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Europe/Amsterdam", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kirov", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Mariehamn", "Europe/Minsk", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/Sarajevo", "Europe/Saratov", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "Indian/Antananarivo", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Bougainville", "Pacific/Chatham", "Pacific/Chuuk", "Pacific/Easter", "Pacific/Efate", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Galapagos", "Pacific/Gambier", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Kiritimati", "Pacific/Kosrae", "Pacific/Kwajalein", "Pacific/Majuro", "Pacific/Marquesas", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wake", "Pacific/Wallis"];
const AIRPORT_ROWS=`AAA|Anaa|361|-17.35|-145.51
AAC|El Arish|12|31.06|33.83
AAE|Annaba|3|36.83|7.81
AAL|Aalborg|283|57.09|9.85
AAN|Al Ain|198|24.26|55.61
AAP|Samarinda|219|-0.37|117.25
AAR|Aarhus|283|56.30|10.62
AAT|Altay|237|47.75|88.09
AAX|Araxá|157|-19.56|-46.96
AAY|Al Ghaydah|176|16.19|52.17
ABA|Abakan|213|53.74|91.39
ABB|Asaba|29|6.20|6.67
ABD|Abadan|243|30.37|48.23
ABE|Allentown/Bethlehem|137|40.65|-75.44
ABI|Abilene|86|32.41|-99.68
ABJ|Abidjan|0|5.26|-3.93
ABK|Kebri Dahar|2|6.73|44.24
ABL|Ambler|52|67.11|-157.86
ABQ|Albuquerque|94|35.04|-106.61
ABR|Aberdeen|86|45.45|-98.42
ABS|Abu Simbel|12|22.38|31.61
ABT|Al-Baha|233|20.30|41.64
ABV|Abuja|29|9.01|7.26
ABX|East Albury|270|-36.07|146.96
ABY|Albany|137|31.53|-84.20
ABZ|Aberdeen|295|57.20|-2.20
ACA|Acapulco|130|16.76|-99.75
ACC|Accra|1|5.61|-0.17
ACE|San Bartolomé|257|28.95|-13.61
ACH|St. Gallen|317|47.49|9.56
ACI|Saint Anne|286|49.71|-2.21
ACK|Nantucket|137|41.25|-70.06
ACT|Waco|86|31.61|-97.23
ACV|Arcata/Eureka|121|40.98|-124.11
ACX|Xingyi|237|25.08|104.96
ACY|Atlantic City|137|39.46|-74.58
ADB|Gaziemir|289|38.29|27.16
ADD|Addis Ababa|2|8.98|38.80
ADE|Aden|176|12.83|45.03
ADF|Adıyaman|289|37.73|38.47
ADJ|Amman|178|31.97|35.99
ADK|Adak|51|51.88|-176.64
ADL|Adelaide|264|-34.95|138.53
ADQ|Kodiak|52|57.75|-152.49
ADU|Ardabil|243|38.33|48.42
ADZ|San Andrés|78|12.58|-81.71
AEB|Baise (Tianyang)|237|23.72|106.96
AEP|Buenos Aires|56|-34.56|-58.42
AER|Sochi|301|43.45|39.96
AES|Ålesund|302|62.56|6.11
AEU|Abu Musa|243|25.88|55.03
AEX|Alexandria|86|31.33|-92.55
AEY|Akureyri|261|65.66|-18.07
AFA|San Rafael|61|-34.59|-68.40
AFL|Alta Floresta|90|-9.87|-56.11
AFZ|Sabzevar|243|36.17|57.60
AGA|Agadir (Temsia)|13|30.32|-9.41
AGH|Ängelholm|313|56.30|12.85
AGP|Málaga|297|36.68|-4.50
AGR|Agra|212|27.16|77.96
AGS|Augusta|137|33.37|-81.96
AGT|Ciudad del Este|69|-25.46|-54.84
AGU|Aguascalientes|130|21.70|-102.32
AGX|Agatti|212|10.82|72.18
AHB|Abha|233|18.24|42.66
AHE|Ahe Atoll|361|-14.43|-146.26
AHO|Alghero|307|40.63|8.29
AHU|Al Hoceima|13|35.18|-3.84
AIA|Alliance|94|42.05|-102.80
AIN|Wainwright|52|70.64|-159.99
AJA|Ajaccio|303|41.92|8.80
AJF|Al-Jawf|233|29.78|40.10
AJI|Ağrı|289|39.66|43.03
AJL|Aizawl (Lengpui)|212|23.84|92.62
AJN|Ouani|326|-12.13|44.43
AJR|Arvidsjaur|313|65.59|19.28
AJU|Aracaju|123|-10.98|-37.07
AKF|Kufra|48|24.18|23.31
AKJ|Higashikagura|245|43.67|142.45
AKL|Auckland|333|-37.01|174.79
AKN|King Salmon|52|58.68|-156.65
AKP|Anaktuvuk Pass|52|68.13|-151.74
AKR|Akure|29|7.25|5.30
AKU|Aksu (Onsu)|237|41.26|80.29
AKX|Aktobe|181|50.25|57.20
AKY|Sittwe|252|20.13|92.87
ALA|Almaty|177|43.35|77.04
ALB|Albany|137|42.75|-73.80
ALC|Alicante|297|38.28|-0.56
ALF|Alta|302|69.98|23.37
ALG|Algiers|3|36.69|3.21
ALH|Albany|271|-34.94|117.81
ALO|Waterloo|86|42.56|-92.40
ALP|Aleppo|195|36.18|37.23
ALS|Alamosa|94|37.43|-105.87
ALW|Walla Walla|121|46.09|-118.29
AMA|Amarillo|86|35.22|-101.71
AMD|Ahmedabad|212|23.08|72.63
AMH|Arba Minch|2|6.04|37.59
AMM|Amman|178|31.72|35.99
AMQ|Ambon|206|-3.71|128.09
AMS|Amsterdam|273|52.31|4.76
AMV|Amderma|301|69.76|61.56
ANC|Anchorage|52|61.18|-149.99
ANF|Antofagasta|155|-23.45|-70.45
ANI|Aniak|52|61.58|-159.54
ANR|Antwerp|279|51.19|4.46
ANU|Osbourn|54|17.14|-61.79
ANV|Anvik|52|62.65|-160.19
ANX|Andenes|302|69.30|16.14
AOE|Eskişehir|289|39.81|30.52
AOG|Anshan|237|41.11|122.85
AOI|Falconara Marittima (AN)|307|43.62|13.36
AOJ|Aomori|245|40.73|140.69
AOK|Karpathos Island|275|35.42|27.15
AOO|Altoona|137|40.30|-78.32
AOR|Alor Satar|214|6.19|100.40
APF|Naples|137|26.15|-81.78
APL|Nampula|36|-15.11|39.28
APN|Alpena|95|45.08|-83.56
APO|Carepa|78|7.81|-76.72
APW|Apia|332|-13.83|-172.01
AQA|Araraquara|157|-21.81|-48.13
AQG|Anqing|237|30.58|117.05
AQI|Qaisumah|233|28.34|46.13
AQJ|Aqaba|178|29.61|35.02
AQP|Arequipa|120|-16.34|-71.57
ARC|Arctic Village|52|68.11|-145.58
ARH|Archangelsk|301|64.60|40.72
ARI|Arica|120|-18.35|-70.34
ARK|Arusha|16|-3.37|36.63
ARM|Armidale|272|-30.53|151.62
ARN|Stockholm|313|59.65|17.93
ART|Watertown|137|43.99|-76.02
ARU|Araçatuba|157|-21.14|-50.42
ARW|Arad|280|46.18|21.26
ASB|Ashgabat|182|37.99|58.36
ASD|Andros Town|136|24.70|-77.80
ASE|Aspen|94|39.22|-106.87
ASF|Astrakhan|274|46.28|48.01
ASI|Cat Hill|262|-7.97|-14.39
ASJ|Amami|245|28.43|129.71
ASM|Asmara|4|15.29|38.91
ASO|Asosa|2|10.02|34.59
ASP|Alice Springs|267|-23.81|133.90
ASR|Kayseri|289|38.77|35.50
ASU|Asunción|69|-25.24|-57.52
ASV|Ol Tukai|41|-2.64|37.25
ASW|Aswan|12|23.96|32.82
ATC|Arthur's Town|136|24.63|-75.67
ATH|Athens|275|37.94|23.94
ATK|Atqasuk|52|70.47|-157.44
ATL|Atlanta|137|33.64|-84.43
ATM|Altamira|154|-3.25|-52.25
ATQ|Amritsar|212|31.71|74.80
ATW|Appleton|86|44.26|-88.52
ATY|Watertown|86|44.91|-97.15
ATZ|Asyut|12|27.05|31.01
AUA|Oranjestad|68|12.50|-70.01
AUC|Arauca|78|7.07|-70.74
AUG|Augusta|137|44.32|-69.80
AUH|Abu Dhabi|198|24.44|54.65
AUQ|Hiva Oa Island|350|-9.77|-139.01
AUR|Aurillac|303|44.89|2.42
AUS|Austin|86|30.19|-97.67
AUX|Araguaína|55|-7.23|-48.24
AVA|Anshun (Xixiu)|237|26.26|105.87
AVK|Arvaikheer|247|46.25|102.80
AVL|Asheville|137|35.44|-82.54
AVN|Avignon|303|43.91|4.90
AVP|Wilkes-Barre/Scranton|137|41.34|-75.72
AVR|Amravati|293|20.81|77.72
AVV|Geelong/Melbourne|270|-38.04|144.47
AWA|Hawassa|2|7.10|38.40
AWK|Wake Island|364|19.28|166.64
AWZ|Ahvaz|243|31.34|48.76
AXA|The Valley|53|18.20|-63.05
AXD|Alexandroupolis|275|40.86|25.96
AXF|Bayanhot|237|38.75|105.58
AXJ|Amakusa|245|32.48|130.16
AXM|Armenia|78|4.45|-75.77
AXP|Spring Point|136|22.44|-73.97
AXR|Arutua Airport|361|-15.25|-146.62
AXT|Akita|245|39.62|140.22
AXU|Axum|2|14.15|38.77
AYJ|Faizabad|212|26.75|82.16
AYP|Ayacucho|120|-13.15|-74.20
AYQ|Yulara|267|-25.19|130.98
AYT|Antalya|289|36.90|30.80
AZA|Mesa|143|33.31|-111.65
AZD|Yazd|243|31.90|54.28
AZN|Andijan|241|40.73|72.29
AZO|Kalamazoo|95|42.23|-85.55
AZR|Adrar|3|27.84|-0.19
AZS|Samana|156|19.27|-69.74
BAH|Manama|185|26.27|50.64
BAL|Batman|289|37.93|41.12
BAQ|Barranquilla|78|10.89|-74.78
BAR|Qionghai (Basuo)|237|19.14|110.45
BAV|Baotou|237|40.56|110.00
BAX|Barnaul|188|53.36|83.54
BAY|Tăuții-Măgherăuș|280|47.66|23.46
BBA|Balmaceda|155|-45.92|-71.69
BBI|Bhubaneswar|212|20.25|85.81
BBK|Kasane|21|-17.83|25.17
BBM|Battambang|227|13.10|103.22
BBN|Bario|215|3.73|115.48
BBO|Berbera|39|10.39|44.94
BBQ|Codrington|54|17.62|-61.80
BBU|Bucharest|280|44.50|26.10
BCA|Baracoa|110|20.37|-74.51
BCD|Bacolod City|220|10.78|123.02
BCH|Baucau|197|-8.49|126.40
BCI|Barcaldine|265|-23.57|145.30
BCM|Bacău|280|46.52|26.91
BCN|Barcelona|297|41.30|2.08
BCO|Jinka|2|5.75|36.56
BDA|Hamilton|256|32.36|-64.68
BDB|Bundaberg|265|-24.91|152.32
BDH|Bandar Lengeh|243|26.53|54.82
BDJ|Banjarbaru|219|-3.44|114.76
BDL|Hartford|137|41.94|-72.69
BDO|Bandung|205|-6.90|107.58
BDQ|Vadodara|212|22.34|73.23
BDS|Brindisi|307|40.66|17.95
BDT|Gbadolite|28|4.25|20.98
BDU|Målselv|302|69.06|18.54
BEB|Balivanich, Eilean Siar|295|57.48|-7.36
BED|Bedford|137|42.47|-71.29
BEF|Bluefields|124|11.99|-83.77
BEG|Belgrade|276|44.82|20.31
BEJ|Tanjung Redeb - Borneo Island|219|2.15|117.43
BEK|Bareilly|212|28.42|79.45
BEL|Belém|74|-1.38|-48.48
BEM|Oulad Yaich|13|32.40|-6.32
BEN|Benina|48|32.10|20.27
BER|Berlin|277|52.37|13.50
BES|Brest|303|48.45|-4.42
BET|Bethel|52|60.78|-161.84
BEU|Bedourie|265|-24.35|139.46
BEW|Beira|36|-19.80|34.91
BEY|Beirut|189|33.82|35.49
BFD|Bradford|137|41.80|-78.64
BFF|Scottsbluff|94|41.87|-103.60
BFI|Seattle|121|47.53|-122.30
BFJ|Bijie|237|27.27|105.47
BFL|Bakersfield|121|35.43|-119.06
BFN|Bloemfontein|23|-29.09|26.30
BFS|Belfast|295|54.66|-6.22
BFV|Buriram|187|15.23|103.25
BGA|Bucaramanga|78|7.13|-73.18
BGC|Bragança|293|41.86|-6.71
BGF|Bangui|6|4.40|18.52
BGG|Bingöl|289|38.86|40.59
BGI|Bridgetown|73|13.07|-59.49
BGM|Binghamton|137|42.21|-75.98
BGO|Bergen|302|60.29|5.22
BGR|Bangor|137|44.81|-68.83
BGW|Baghdad|184|33.26|44.23
BGY|Orio al Serio (BG)|307|45.67|9.71
BHB|Bar Harbor|137|44.45|-68.36
BHD|Belfast|295|54.62|-5.87
BHE|Blenheim|333|-41.52|173.87
BHH|Bisha|233|19.98|42.62
BHI|Bahía Blanca|56|-38.73|-62.17
BHJ|Bhuj|212|23.29|69.67
BHK|Bukhara|235|39.78|64.48
BHM|Birmingham|86|33.56|-86.75
BHO|Bhopal|212|23.29|77.34
BHQ|Broken Hill|266|-32.00|141.47
BHS|Bathurst|272|-33.41|149.65
BHU|Bhavnagar|212|21.75|72.19
BHV|Bahawalpur|210|29.35|71.72
BHX|Birmingham, West Midlands|295|52.45|-1.75
BHY|Beihai|237|21.54|109.29
BIA|Bastia|303|42.55|9.48
BIH|Bishop|121|37.37|-118.36
BIK|Biak|206|-1.19|136.11
BIL|Billings|94|45.81|-108.54
BIM|South Bimini|136|25.70|-79.26
BIO|Bilbao|297|43.30|-2.91
BIQ|Biarritz|303|43.47|-1.52
BIR|Biratnagar|211|26.48|87.26
BIS|Bismarck|86|46.77|-100.75
BJA|Béjaïa|3|36.71|5.07
BJB|Bojnord|243|37.49|57.31
BJF|Båtsfjord|302|70.60|29.69
BJL|Banjul (Yundum)|7|13.34|-16.65
BJM|Bujumbura|11|-3.32|29.32
BJR|Bahir Dar|2|11.61|37.32
BJV|Bodrum|289|37.25|27.66
BJX|Silao|130|20.99|-101.48
BJZ|Badajoz|297|38.89|-6.82
BKG|Branson|86|36.53|-93.20
BKI|Kota Kinabalu|215|5.93|116.05
BKK|Bangkok|187|13.69|100.75
BKN|Balkanabat|182|39.68|54.21
BKO|Bamako|5|12.53|-7.95
BKQ|Blackall|265|-24.43|145.43
BKS|Bengkulu|205|-3.86|102.34
BKW|Beaver|137|37.79|-81.12
BLA|Barcelona|83|10.11|-64.69
BLB|Panamá City|141|8.91|-79.60
BLD|Boulder City|121|35.95|-114.86
BLE|Borlange|313|60.42|15.52
BLI|Bellingham|121|48.79|-122.54
BLJ|Batna|3|35.75|6.31
BLL|Billund|283|55.74|9.16
BLQ|Bologna|307|44.54|11.29
BLR|Bengaluru|212|13.20|77.71
BLV|Belleville|86|38.55|-89.84
BLZ|Blantyre|9|-15.68|34.97
BMA|Stockholm|313|59.35|17.94
BME|Broome|271|-17.95|122.23
BMI|Bloomington/Normal|86|40.48|-88.92
BMU|Bima|219|-8.54|118.69
BMV|Buon Ma Thuot|201|12.67|108.12
BMW|Bordj Badji Mokhtar|3|21.38|0.93
BNA|Nashville|86|36.12|-86.68
BND|Bandar Abbas|243|27.22|56.38
BNE|Brisbane|265|-27.38|153.12
BNI|Benin|29|6.32|5.60
BNK|Ballina|272|-28.83|153.56
BNN|Brønnøy|302|65.46|12.22
BNS|Barinas|83|8.62|-70.21
BNX|Mahovljani|309|44.94|17.30
BOB|Motu Mute|361|-16.44|-151.75
BOC|Isla Colón|141|9.34|-82.25
BOD|Bordeaux|303|44.83|-0.72
BOG|Bogota|78|4.70|-74.15
BOH|Bournemouth|295|50.78|-1.84
BOI|Boise|79|43.56|-116.22
BOJ|Burgas|312|42.57|27.52
BOM|Mumbai|212|19.09|72.87
BON|Kralendijk|118|12.13|-68.27
BOO|Bodø|302|67.27|14.37
BOR|Ton Phueng|303|20.32|100.17
BOS|Boston|137|42.36|-71.01
BOY|Bobo Dioulasso|45|11.16|-4.33
BPL|Bole|237|44.90|82.30
BPN|Balikpapan|219|-1.27|116.89
BPS|Porto Seguro|71|-16.44|-39.08
BPT|Beaumont/Port Arthur|86|29.95|-94.02
BPX|Bangda|237|30.55|97.11
BPY|Besalampy|323|-16.74|44.48
BQK|Brunswick|137|31.26|-81.47
BQL|Boulia Airport|265|-22.91|139.90
BQN|Aguadilla|147|18.49|-67.13
BQS|Blagoveschensk|251|50.43|127.42
BQT|Brest|300|52.11|23.90
BQU|Bequia|165|12.99|-61.26
BRC|San Carlos de Bariloche|63|-41.15|-71.16
BRD|Brainerd|86|46.40|-94.13
BRE|Bremen|277|53.05|8.79
BRI|Bari|307|41.14|16.76
BRK|Bourke Airport|272|-30.04|145.95
BRL|Burlington|86|40.78|-91.13
BRM|Barquisimeto|83|10.04|-69.36
BRN|Bern|322|46.91|7.50
BRO|Brownsville|86|25.91|-97.43
BRQ|Brno|305|49.15|16.69
BRR|Eoligarry, Eilean Siar|295|57.02|-7.44
BRS|Bristol|295|51.38|-2.72
BRU|Zaventem|279|50.90|4.48
BRW|Utqiaġvik|52|71.29|-156.77
BRX|Barahona|156|18.25|-71.12
BSA|Bosaso|39|11.28|49.14
BSB|Brasília|157|-15.87|-47.92
BSC|Bahía Solano|78|6.20|-77.39
BSD|Baoshan (Longyang)|237|25.05|99.17
BSG|Bata|35|1.91|9.81
BSK|Biskra|3|34.79|5.74
BSL|Bâle / Mulhouse|303|47.60|7.52
BSO|Basco|220|20.45|121.98
BSR|Basra|184|30.55|47.66
BSZ|Bishkek|190|43.06|74.48
BTC|Batticaloa|194|7.71|81.68
BTH|Batam|205|1.12|104.12
BTI|Barter Island|52|70.13|-143.58
BTJ|Banda Aceh|205|5.53|95.42
BTK|Bratsk|204|56.37|101.70
BTM|Butte|94|45.95|-112.50
BTR|Baton Rouge|86|30.53|-91.15
BTS|Bratislava|278|48.17|17.21
BTU|Bintulu|215|3.12|113.02
BTV|Burlington|137|44.47|-73.15
BUA|Buka Island|334|-5.42|154.67
BUD|Budapest|281|47.43|19.26
BUF|Buffalo|137|42.94|-78.73
BUN|Buenaventura|78|3.82|-76.99
BUQ|Bulawayo|22|-20.02|28.62
BUR|Burbank|121|34.20|-118.36
BUS|Batumi|242|41.61|41.60
BUX|Bunia|33|1.57|30.22
BUZ|Bushehr|243|28.94|50.83
BVA|Beauvais|303|49.45|2.11
BVB|Boa Vista|77|2.85|-60.69
BVC|Rabil|258|16.14|-22.89
BVE|Brive|303|45.04|1.49
BVG|Berlevåg|302|70.87|29.03
BVH|Vilhena|146|-12.69|-60.10
BVI|Birdsville Airport|265|-25.90|139.35
BVJ|Bovanenkovo|253|70.32|68.33
BWA|Siddharthanagar (Bhairahawa)|211|27.50|83.41
BWI|Baltimore|137|39.18|-76.67
BWK|Gornji Humac|321|43.28|16.68
BWN|Bandar Seri Begawan|191|4.94|114.93
BWO|Balakovo|310|51.86|47.75
BWT|Burnie|268|-41.00|145.73
BXH|Balkhash|177|46.89|75.00
BXR|Bam|243|29.08|58.45
BXU|Butuan|220|8.95|125.48
BXY|Baikonur|232|45.62|63.21
BYK|Bouaké|0|7.74|-5.07
BYM|Bayamo|110|20.40|-76.62
BYN|Bayankhongor|247|46.16|100.70
BZE|Belize City|75|17.54|-88.30
BZG|Bydgoszcz|320|53.10|17.98
BZI|Balıkesir|289|39.62|27.93
BZL|Barisal|196|22.80|90.30
BZN|Bozeman|94|45.78|-111.15
BZO|Bolzano (BZ)|307|46.46|11.33
BZR|Béziers|303|43.32|3.35
BZV|Brazzaville|10|-4.25|15.25
BZX|Bazhong|237|31.74|106.64
CAB|Cabinda|32|-5.60|12.19
CAC|Cascavel|157|-25.00|-53.50
CAE|Columbia|137|33.94|-81.12
CAG|Cagliari|307|39.25|9.05
CAH|Ca Mau City|201|9.18|105.18
CAI|Cairo|12|30.11|31.40
CAJ|Canaima|83|6.23|-62.85
CAK|Akron|137|40.92|-81.44
CAL|Campbeltown|295|55.44|-5.69
CAN|Guangzhou (Huadu)|237|23.39|113.30
CAP|Cap Haitien|144|19.73|-72.20
CAT|Cascais|293|38.72|-9.36
CAW|Campos dos Goytacazes|157|-21.70|-41.30
CAY|Matoury|84|4.82|-52.36
CAZ|Cobar Airport|272|-31.54|145.79
CBB|Cochabamba|119|-17.42|-66.18
CBH|Béchar|3|31.65|-2.27
CBO|Datu Odin Sinsuat|220|7.16|124.21
CBQ|Calabar|29|4.98|8.35
CBR|Canberra|272|-35.31|149.20
CBT|Catumbela|32|-12.48|13.49
CCC|Cayo Coco|110|22.46|-78.33
CCE|New Cairo|12|30.06|31.84
CCF|Carcassonne|303|43.22|2.31
CCJ|Calicut|212|11.14|75.96
CCK|West Island|325|-12.19|96.83
CCP|Concepcion|155|-36.77|-73.06
CCR|Concord|121|37.99|-122.06
CCS|Maiquetía|83|10.60|-66.99
CCU|Kolkata|212|22.65|88.45
CCZ|Chub Cay|136|25.42|-77.88
CDB|Cold Bay|138|55.21|-162.73
CDC|Cedar City|94|37.70|-113.10
CDE|Chengde|237|41.12|118.07
CDG|Paris|303|49.01|2.55
CDP|Kadapa|212|14.51|78.77
CDR|Chadron|94|42.84|-103.10
CDT|Castellón de la Plana|297|40.21|0.07
CDV|Cordova|52|60.49|-145.48
CEB|Cebu City/Lapu-Lapu City|220|10.31|123.98
CEC|Crescent City|121|41.78|-124.24
CED|Ceduna Airport|264|-32.13|133.71
CEE|Cherepovets|301|59.27|38.02
CEI|Chiang Rai|187|19.95|99.88
CEK|Chelyabinsk|253|55.30|61.50
CEN|Ciudad Obregón|111|27.39|-109.83
CEZ|Cortez|94|37.30|-108.63
CFE|Clermont-Ferrand|303|45.79|3.17
CFG|Cienfuegos|110|22.15|-80.41
CFK|Chlef|3|36.22|1.34
CFN|Donegal|284|55.04|-8.34
CFR|Caen|303|49.18|-0.45
CFS|Coffs Harbour|272|-30.32|153.12
CFU|Kerkyra (Corfu)|275|39.60|19.91
CGB|Cuiabá|90|-15.65|-56.12
CGD|Changde (Dingcheng)|237|28.92|111.64
CGH|São Paulo|157|-23.63|-46.65
CGI|Cape Girardeau|86|37.23|-89.57
CGK|Jakarta|205|-6.13|106.66
CGM|Mambajao|220|9.25|124.71
CGN|Köln (Cologne)|277|50.87|7.14
CGO|Zhengzhou|237|34.53|113.85
CGP|Chattogram (Chittagong)|196|22.25|91.81
CGQ|Changchun|237|44.00|125.68
CGR|Campo Grande|81|-20.47|-54.67
CGY|Laguindingan|220|8.61|124.46
CHA|Chattanooga|137|35.04|-85.20
CHC|Christchurch|333|-43.49|172.53
CHG|Shuangta, Chaoyang|237|41.54|120.43
CHH|Chachapoyas|120|-6.20|-77.86
CHM|Chimbote|120|-9.15|-78.52
CHO|Charlottesville|137|38.14|-78.45
CHQ|Souda|275|35.53|24.15
CHS|Charleston|137|32.90|-80.04
CHT|Te One|335|-43.81|-176.47
CHX|Changuinola|141|9.46|-82.52
CIA|Rome|307|41.80|12.60
CID|Cedar Rapids|86|41.88|-91.71
CIF|Chifeng|237|42.16|118.84
CIJ|Cobija|119|-11.04|-68.78
CIT|Shymkent|177|42.37|69.48
CIU|Kincheloe|95|46.24|-84.46
CIW|Canouan|165|12.70|-61.34
CIX|Chiclayo|120|-6.79|-79.83
CIY|Comiso|307|37.00|14.61
CJA|Cajamarca|120|-7.14|-78.49
CJB|Coimbatore|212|11.03|77.04
CJC|Calama|155|-22.50|-68.90
CJJ|Cheongju|236|36.72|127.50
CJL|Chitral|210|35.89|71.80
CJM|Chumphon|187|10.71|99.36
CJS|Ciudad Juárez|88|31.64|-106.43
CJU|Jeju City|236|33.51|126.49
CKB|Bridgeport|137|39.30|-80.23
CKG|Chongqing|237|29.71|106.65
CKH|Chokurdah|239|70.62|147.90
CKS|Parauapebas|74|-6.12|-50.00
CKY|Conakry|14|9.58|-13.61
CKZ|Çanakkale|289|40.14|26.43
CLD|Carlsbad|121|33.13|-117.28
CLE|Cleveland|137|41.41|-81.85
CLJ|Cluj-Napoca|280|46.79|23.69
CLL|College Station|86|30.59|-96.36
CLO|Cali|78|3.54|-76.38
CLQ|Colima|130|19.28|-103.58
CLT|Charlotte|137|35.21|-80.94
CLY|Calvi|303|42.53|8.79
CMA|Cunnamulla Airport|265|-28.03|145.62
CMB|Colombo|194|7.18|79.88
CME|Ciudad del Carmen|129|18.65|-91.80
CMF|Chambéry|303|45.64|5.88
CMG|Corumbá|81|-19.01|-57.67
CMH|Columbus|137|40.00|-82.89
CMI|Savoy|86|40.04|-88.28
CMN|Casablanca|13|33.37|-7.59
CMU|Kundiawa|358|-6.02|144.97
CMW|Camaguey|110|21.42|-77.85
CMX|Hancock|95|47.17|-88.49
CNB|Coonamble Airport|272|-30.98|148.38
CND|Constanța|280|44.36|28.49
CNF|Belo Horizonte|157|-19.64|-43.97
CNJ|Cloncurry|265|-20.67|140.50
CNM|Carlsbad|94|32.34|-104.26
CNN|Kannur|212|11.92|75.54
CNP|Neerlerit Inaat|158|70.74|-22.65
CNQ|Corrientes|58|-27.45|-58.76
CNS|Cairns|265|-16.88|145.75
CNX|Chiang Mai|187|18.77|98.96
CNY|Moab|94|38.76|-109.75
COD|Cody|94|44.52|-109.02
COK|Kochi|212|10.15|76.40
COO|Cotonou|46|6.36|2.38
COQ|Choibalsan Airport|193|48.14|114.65
COR|Cordoba|58|-31.31|-64.21
COS|Colorado Springs|94|38.81|-104.70
COU|Columbia|86|38.82|-92.22
COV|Tarsus|289|36.89|35.07
CPC|Chapelco/San Martin de los Andes|63|-40.08|-71.14
CPD|Coober Pedy|264|-29.04|134.72
CPE|Campeche|129|19.82|-90.50
CPH|Copenhagen|283|55.62|12.65
CPO|Copiapo|155|-27.26|-70.78
CPR|Casper|94|42.91|-106.46
CPT|Cape Town|23|-33.97|18.60
CPV|Campina Grande|100|-7.27|-35.90
CPX|Culebra|147|18.31|-65.30
CQW|Wulong|237|29.47|107.69
CRA|Craiova|280|44.32|23.89
CRD|Comodoro Rivadavia|57|-45.79|-67.46
CRI|Colonel Hill|136|22.75|-74.18
CRK|Mabalacat|220|15.19|120.56
CRL|Charleroi|279|50.46|4.46
CRM|Catarman|220|12.50|124.64
CRP|Corpus Christi|86|27.77|-97.50
CRV|Isola di Capo Rizzuto (KR)|307|39.00|17.08
CRW|Charleston|137|38.37|-81.59
CRZ|Türkmenabat|182|38.93|63.56
CSG|Columbus|137|32.52|-84.94
CSK|Cap Skirring|15|12.40|-16.75
CSX|Changsha (Changsha)|237|28.19|113.22
CSY|Cheboksary|301|56.09|47.35
CTA|Catania|307|37.47|15.07
CTC|Catamarca|57|-28.59|-65.75
CTD|Chitré|141|7.99|-80.41
CTG|Cartagena|78|10.44|-75.51
CTL|Charleville|265|-26.41|146.26
CTM|Chetumal|82|18.50|-88.33
CTN|Cooktown Airport|265|-15.44|145.18
CTS|Sapporo|245|42.77|141.69
CTU|Chengdu (Shuangliu)|237|30.56|103.95
CUC|Cúcuta|78|7.93|-72.51
CUE|Cuenca|107|-2.89|-78.98
CUF|Levaldigi (CN)|307|44.55|7.62
CUL|Culiacán|128|24.77|-107.48
CUM|Cumaná|83|10.45|-64.13
CUN|Cancún|82|21.04|-86.87
CUP|Carúpano|83|10.66|-63.26
CUQ|Coen|265|-13.76|143.11
CUR|Willemstad|91|12.19|-68.96
CUU|Chihuahua|87|28.70|-105.96
CUZ|Cusco|120|-13.54|-71.94
CVG|Cincinnati|137|39.05|-84.66
CVM|Ciudad Victoria|133|23.70|-98.96
CVN|Clovis|94|34.43|-103.08
CVQ|Carnarvon|271|-24.88|113.67
CWA|Mosinee|86|44.78|-89.67
CWB|Curitiba|157|-25.53|-49.18
CWL|Cardiff|295|51.40|-3.34
CXB|Cox's Bazar|196|21.46|91.96
CXI|Kiritimati|346|1.99|-157.35
CXJ|Caxias do Sul|157|-29.20|-51.19
CXP|Cilacap|205|-7.65|109.03
CXR|Nha Trang/nha Trang aiurportCam Ranh|201|12.00|109.22
CYA|Les Cayes|144|18.27|-73.79
CYB|West End|85|19.69|-79.88
CYI|Shuishang|240|23.46|120.39
CYO|Cayo Largo del Sur|110|21.62|-81.55
CYP|Calbayog City|220|12.07|124.55
CYS|Cheyenne|94|41.16|-104.81
CYX|Cherskiy|239|68.74|161.34
CYZ|Cauayan City|220|16.93|121.75
CZE|Coro|83|11.41|-69.68
CZL|Constantine|3|36.28|6.62
CZM|Cozumel|82|20.51|-86.93
CZS|Cruzeiro Do Sul|153|-7.60|-72.77
CZU|Corozal|78|9.33|-75.29
CZX|Changzhou|237|31.92|119.78
DAB|Daytona Beach|137|29.18|-81.06
DAC|Dhaka|196|23.84|90.40
DAD|Da Nang|201|16.04|108.20
DAL|Dallas|86|32.84|-96.85
DAM|Damascus|195|33.41|36.52
DAR|Dar es Salaam|16|-6.87|39.21
DAT|Datong|237|40.06|113.48
DAU|Daru|358|-9.09|143.21
DAV|David|141|8.39|-82.44
DAY|Dayton|137|39.90|-84.22
DBB|El Alamein|12|30.92|28.46
DBO|Dubbo|272|-32.22|148.57
DBQ|Dubuque|86|42.40|-90.71
DBR|Darbhanga|212|26.19|85.92
DBV|Dubrovnik|321|42.56|18.27
DCA|Washington|137|38.85|-77.04
DCF|Canefield|96|15.34|-61.39
DCM|Castres|303|43.56|2.29
DCY|Garzê (Daocheng)|237|29.32|100.06
DDC|Dodge City|86|37.76|-99.97
DDG|Dandong (Zhenxing)|237|40.03|124.29
DDR|Xigazê (Dingri)|237|28.60|86.80
DEA|Dera Ghazi Khan|210|29.96|70.49
DEB|Debrecen|281|47.49|21.62
DEC|Decatur|86|39.83|-88.87
DED|Dehradun (Jauligrant)|212|30.19|78.18
DEF|Dezful|243|32.43|48.40
DEL|New Delhi|212|28.56|77.10
DEN|Denver|94|39.86|-104.67
DFW|Dallas|86|32.90|-97.04
DGA|Dangriga|75|16.98|-88.23
DGO|Durango|133|24.13|-104.53
DGT|Dumaguete City|220|9.33|123.30
DHM|Kangra|212|32.16|76.26
DHN|Dothan|86|31.32|-85.45
DIB|Dibrugarh|212|27.48|95.02
DIE|Antisiranana|323|-12.35|49.29
DIG|Diqing (Shangri-La)|237|27.79|99.68
DIK|Dickinson|94|46.80|-102.80
DIL|Dili|197|-8.55|125.52
DIN|Dien Bien Phu|187|21.40|103.01
DIR|Dire Dawa|2|9.62|41.86
DIY|Diyarbakır|289|37.89|40.20
DJE|Mellita|49|33.88|10.78
DJG|Djanet|3|24.29|9.46
DJJ|Sentani|206|-2.58|140.52
DJT|West Palm Beach|137|26.68|-80.10
DLA|Douala|18|4.01|9.72
DLC|Dalian (Ganjingzi)|237|38.97|121.54
DLE|Dole|303|47.04|5.43
DLG|Dillingham|52|59.04|-158.51
DLH|Duluth|86|46.84|-92.20
DLI|Da Lat|201|11.75|108.37
DLM|Dalaman|289|36.71|28.79
DLU|Dali (Xiaguan)|237|25.65|100.32
DLZ|Dalanzadgad|247|43.61|104.37
DMB|Taraz|177|42.85|71.30
DME|Moscow|301|55.41|37.91
DMK|Bangkok|187|13.91|100.61
DMM|Ad Dammam|233|26.47|49.80
DMU|Dimapur|212|25.88|93.77
DND|Dundee|295|56.45|-3.03
DNH|Dunhuang|237|40.16|94.81
DNZ|Denizli|289|37.79|29.70
DOD|Dodoma|16|-6.17|35.76
DOG|Dongola|26|19.15|30.43
DOH|Doha|230|25.27|51.61
DOL|Deauville|303|49.37|0.15
DOM|Marigot|96|15.55|-61.30
DOV|Dover|137|39.13|-75.47
DOY|Dongying (Kenli)|237|37.50|118.79
DPL|Dipolog|220|8.60|123.34
DPO|Devonport|268|-41.17|146.43
DPS|Kuta, Badung|219|-8.75|115.17
DQM|Duqm|221|19.50|57.63
DRG|Deering|138|66.07|-162.77
DRO|Durango|94|37.15|-107.75
DRP|Legazpi|220|13.11|123.68
DRS|Dresden|277|51.13|13.77
DRW|Darwin|267|-12.41|130.88
DSI|Destin|86|30.40|-86.47
DSM|Des Moines|86|41.53|-93.66
DSN|Ordos|237|39.49|109.86
DSO|Sŏndŏng-ni|229|39.75|127.47
DSS|Dakar|15|14.67|-17.07
DTM|Dortmund|277|51.52|7.61
DTW|Detroit|95|42.21|-83.35
DUB|Dublin|284|53.42|-6.27
DUD|Dunedin|333|-45.93|170.20
DUE|Chitato|32|-7.40|20.82
DUJ|Dubois|137|41.18|-78.90
DUM|Dumai|205|1.61|101.43
DUR|Durban|23|-29.61|31.12
DUS|Düsseldorf|277|51.29|6.77
DUT|Unalaska|138|53.90|-166.54
DVL|Devils Lake|86|48.12|-98.91
DVO|Davao|220|7.13|125.65
DWC|Dubai(Jebel Ali)|198|24.90|55.16
DWD|Dawadmi|233|24.45|44.12
DXB|Dubai|198|25.25|55.36
DXN|Gautam Buddha Nagar|212|28.18|77.61
DYG|Zhangjiajie (Yongding)|237|29.10|110.44
DYR|Anadyr|179|64.73|177.74
DYU|Dushanbe|199|38.54|68.82
DZA|Dzaoudzi|330|-12.81|45.28
DZH|Dazhou (Dachuan)|237|31.05|107.44
DZN|Zhezkazgan|177|47.71|67.74
EAM|Najran|233|17.61|44.42
EAR|Kearney|86|40.73|-99.01
EAS|Hondarribia|297|43.36|-1.79
EAT|Wenatchee|121|47.40|-120.21
EAU|Eau Claire|86|44.87|-91.48
EBA|Campo nell'Elba (LI)|307|42.76|10.24
EBB|Entebbe|25|0.04|32.44
EBD|El-Obeid|26|13.15|30.23
EBJ|Esbjerg|283|55.53|8.55
EBL|Arbil|184|36.24|43.95
ECN|Tymbou (Kirklar)|200|35.15|33.51
ECP|Panama City Beach|86|30.36|-85.80
EDI|Ingliston, Edinburgh|295|55.95|-3.37
EDL|Eldoret|41|0.40|35.24
EDO|Edremit|289|39.55|27.01
EFL|Kefallinia Island|275|38.12|20.50
EGC|Bergerac|303|44.83|0.52
EGE|Eagle|94|39.64|-106.92
EGS|Egilsstaðir|261|65.28|-14.40
EGX|Egegik|52|58.18|-157.37
EHU|Ezhou|237|30.34|115.04
EIE|Yeniseysk|213|58.47|92.11
EIN|Eindhoven|273|51.45|5.37
EIS|Beef Island|170|18.45|-64.54
EJA|Barrancabermeja|78|7.02|-73.81
EJH|Al Wajh|233|26.20|36.48
EKO|Elko|121|40.82|-115.79
ELC|Elcho Island|267|-12.02|135.57
ELD|El Dorado|86|33.22|-92.81
ELF|El Fasher|26|13.61|25.32
ELG|El Menia|3|30.58|2.86
ELH|North Eleuthera|136|25.48|-76.68
ELM|Elmira/Corning|137|42.16|-76.89
ELP|El Paso|94|31.81|-106.38
ELQ|Qassim|233|26.30|43.77
ELS|East London|23|-33.04|27.83
ELU|Guemar|3|33.51|6.78
EMA|Nottingham, Leicestershire|295|52.83|-1.33
EMD|Emerald|265|-23.57|148.18
EMK|Emmonak|138|62.79|-164.49
ENA|Kenai|52|60.57|-151.25
ENF|Enontekio|287|68.36|23.42
ENH|Enshi (Enshi)|237|30.32|109.49
ENO|Encarnación|69|-27.23|-55.84
ENU|Enegu|29|6.47|7.56
ENY|Yan'an (Baota)|237|36.48|109.46
EOH|Medellín|78|6.22|-75.59
EOI|Eday|295|59.19|-2.77
EPR|Esperance|271|-33.68|121.82
EPU|Pärnu|314|58.42|24.47
EQS|Esquel|57|-42.91|-71.14
ERC|Erzincan|289|39.71|39.53
ERF|Erfurt|277|50.98|10.96
ERH|Errachidia|13|31.95|-4.40
ERI|Erie|137|42.08|-80.17
ERL|Erenhot|237|43.42|112.09
ERS|Windhoek|50|-22.60|17.08
ERZ|Erzurum|289|39.96|41.17
ESB|Ankara|289|40.13|33.00
ESC|Escanaba|95|45.72|-87.09
ESD|Eastsound|121|48.71|-122.91
ESL|Elista|301|46.37|44.33
ESM|Tachina|107|0.98|-79.63
ESR|El Salvador|155|-26.31|-69.77
ESU|Essaouira|13|31.40|-9.68
ETM|Eilat|178|29.73|35.01
ETR|Santa Rosa|107|-3.44|-80.00
ETZ|Goin|303|48.98|6.25
EUG|Eugene|121|44.12|-123.21
EUN|El Aaiún|19|27.14|-13.22
EUX|Oranjestad|118|17.50|-62.98
EVE|Evenes|302|68.49|16.68
EVN|Yerevan|254|40.15|44.40
EVV|Evansville|86|38.04|-87.53
EWB|New Bedford|137|41.68|-70.96
EWN|New Bern|137|35.07|-77.04
EWR|Newark|137|40.69|-74.17
EXT|Exeter, Devon|295|50.73|-3.41
EYP|Yopal|78|5.32|-72.38
EYW|Key West|137|24.56|-81.76
EZE|Buenos Aires (Ezeiza)|56|-34.82|-58.54
EZS|Elazığ|289|38.60|39.28
FAE|Vágar|259|62.06|-7.28
FAI|Fairbanks|52|64.82|-147.86
FAO|Faro|293|37.02|-7.97
FAR|Fargo|86|46.92|-96.82
FAT|Fresno|121|36.78|-119.72
FAV|Fakarava Airport|361|-16.05|-145.66
FAY|Fayetteville|137|34.99|-78.88
FBM|Lubumbashi|33|-11.59|27.53
FCA|Kalispell|94|48.31|-114.26
FCO|Rome|307|41.80|12.25
FDF|Fort-de-France|126|14.59|-61.00
FDH|Friedrichshafen|277|47.67|9.51
FDU|Bandundu|28|-3.31|17.38
FEG|Fergana|241|40.36|71.75
FEN|Fernando de Noronha|139|-3.85|-32.42
FEZ|Saïss|13|33.93|-4.98
FGU|Fangatau|361|-15.82|-140.89
FIH|Kinshasa|28|-4.39|15.44
FIZ|Fitzroy Crossing Airport|271|-18.18|125.56
FJR|Fujairah|198|25.11|56.33
FKB|Rheinmünster|277|48.78|8.08
FKI|Kisangani|33|0.48|25.34
FKQ|Fakfak|206|-2.92|132.27
FKS|Sukagawa|245|37.23|140.43
FLA|Florencia|78|1.59|-75.56
FLG|Flagstaff|143|35.14|-111.67
FLL|Fort Lauderdale|137|26.07|-80.15
FLN|Florianópolis|157|-27.67|-48.55
FLO|Florence|137|34.19|-79.72
FLR|Firenze (FI)|307|43.81|11.20
FLW|Santa Cruz das Flores|255|39.46|-31.13
FLZ|Sibolga (Pinangsori)|205|1.56|98.89
FMA|Formosa|58|-26.21|-58.23
FMI|Kalemie|33|-5.88|29.25
FMM|Memmingen|277|47.99|10.24
FMO|Greven|277|52.13|7.69
FNA|Freetown (Lungi-Town)|20|8.62|-13.20
FNC|Funchal|260|32.70|-16.77
FNI|Nîmes/Garons|303|43.76|4.42
FNJ|Pyongyang|229|39.22|125.67
FNT|Flint|95|42.97|-83.74
FOC|Fuzhou (Changle)|237|25.93|119.67
FOD|Fort Dodge|86|42.55|-94.19
FOG|Foggia (FG)|307|41.43|15.53
FON|La Fortuna|89|10.47|-84.58
FOR|Fortaleza|100|-3.78|-38.53
FPO|Freeport|136|26.56|-78.70
FRA|Frankfurt|277|50.04|8.56
FRD|Friday Harbor|121|48.52|-123.02
FRL|Forlì (FC)|307|44.19|12.07
FRO|Florø|302|61.58|5.02
FRS|San Benito|106|16.91|-89.87
FRW|Francistown|21|-21.16|27.47
FSC|Figari|303|41.50|9.10
FSD|Sioux Falls|86|43.59|-96.74
FSM|Fort Smith|86|35.34|-94.37
FSP|Saint-Pierre|131|46.76|-56.17
FSZ|Makinohara / Shimada|245|34.80|138.19
FTE|El Calafate|62|-50.28|-72.05
FTU|Tôlanaro|323|-25.04|46.96
FTW|Fort Worth|86|32.82|-97.36
FUE|El Matorral|257|28.45|-13.86
FUG|Yingzhou, Fuyang|237|32.88|115.73
FUJ|Goto|245|32.67|128.83
FUK|Fukuoka|245|33.59|130.45
FUN|Funafuti|340|-8.52|179.20
FUO|Foshan (Nanhai)|237|23.08|113.07
FWA|Fort Wayne|112|40.98|-85.19
FYU|Fort Yukon|52|66.57|-145.25
GAJ|Higashine|245|38.41|140.37
GAL|Galena|52|64.74|-156.94
GAM|Gambell|138|63.77|-171.73
GAN|Gan|328|-0.69|73.15
GAQ|Gao|5|16.25|-0.01
GAU|Guwahati|212|26.11|91.59
GAY|Gaya|212|24.74|84.95
GBB|Gabala|186|40.81|47.73
GBE|Gaborone|21|-24.56|25.92
GBJ|Grand-Bourg|105|15.87|-61.27
GCC|Gillette|94|44.35|-105.54
GCH|Gachsaran|243|30.33|50.83
GCI|Saint Peter Port|286|49.44|-2.60
GCK|Garden City|86|37.93|-100.72
GCM|George Town|85|19.29|-81.36
GCN|Grand Canyon - Tusayan|143|35.95|-112.15
GDE|Gode|2|5.94|43.58
GDL|Guadalajara|130|20.52|-103.31
GDN|Gdańsk|320|54.38|18.47
GDQ|Azezo|2|12.52|37.43
GDT|Cockburn Town|103|21.44|-71.14
GDV|Glendive|94|47.14|-104.81
GDX|Magadan|218|59.91|150.72
GDZ|Gelendzhik|301|44.58|38.01
GEA|Nouméa|354|-22.26|166.47
GEG|Spokane|121|47.62|-117.53
GEL|Santo Ângelo|157|-28.28|-54.17
GEO|Georgetown|108|6.50|-58.25
GER|Nueva Gerona|110|21.83|-82.78
GES|General Santos|220|6.06|125.10
GET|Moonyoonooka|271|-28.80|114.71
GEV|Gällivare|313|67.13|20.81
GFF|Griffith|272|-34.25|146.07
GFK|Grand Forks|86|47.95|-97.18
GGG|Longview|86|32.38|-94.71
GGT|Moss Town|136|23.56|-75.88
GGW|Glasgow|94|48.21|-106.61
GHA|El Atteuf|3|32.38|3.79
GHB|Governor's Harbour|136|25.28|-76.33
GHV|Brașov (Ghimbav)|280|45.71|25.52
GIB|Gibraltar|285|36.15|-5.35
GID|Gitega|11|-3.42|29.91
GIG|Rio De Janeiro|157|-22.81|-43.25
GIL|Gilgit|210|35.92|74.33
GIS|Gisborne|333|-38.66|177.98
GIZ|Jizan|233|16.90|42.59
GJA|Guanaja|166|16.45|-85.91
GJL|Tahir|3|36.79|5.87
GJT|Grand Junction|94|39.13|-108.53
GKA|Goronka|358|-6.08|145.39
GKN|Gulkana|52|62.16|-145.45
GLA|Glasgow|295|55.87|-4.43
GLF|Golfito|89|8.65|-83.18
GLH|Greenville|86|33.48|-90.99
GLT|Gladstone|265|-23.87|151.23
GMA|Gemena|28|3.24|19.77
GMB|Gambela|2|8.13|34.56
GME|Gomel|300|52.53|31.02
GMO|Gombe|29|10.30|10.90
GMP|Seoul|236|37.56|126.79
GMR|Totegegie Airport|342|-23.08|-134.89
GNB|Grenoble|303|45.36|5.33
GND|Saint George's|104|12.00|-61.79
GNJ|Ganja|186|40.74|46.32
GNS|Gunungsitoli|205|1.17|97.71
GNV|Gainesville|137|29.69|-82.27
GNY|Şanlıurfa|289|37.45|38.90
GOA|Genova (GE)|307|44.41|8.84
GOH|Nuuk|140|64.19|-51.68
GOI|Vasco da Gama|212|15.38|73.83
GOJ|Nizhny Novgorod|301|56.23|43.79
GOM|Goma|27|-1.67|29.24
GOP|Gorakhpur|212|26.74|83.45
GOQ|Golmud|237|36.40|94.79
GOT|Göteborg|313|57.66|12.28
GOU|Garoua|18|9.33|13.37
GOV|Nhulunbuy|267|-12.27|136.82
GOX|Mopa|212|15.74|73.86
GPA|Patras|275|38.15|21.43
GPI|Guapi|78|2.57|-77.90
GPS|Isla Baltra|341|-0.45|-90.27
GPT|Gulfport|86|30.41|-89.07
GRB|Green Bay|86|44.48|-88.13
GRI|Grand Island|86|40.97|-98.31
GRJ|George|23|-34.01|22.38
GRK|Fort Cavazos|86|31.07|-97.83
GRO|Girona|297|41.90|2.76
GRQ|Groningen|273|53.12|6.58
GRR|Grand Rapids|95|42.88|-85.52
GRU|São Paulo|157|-23.43|-46.47
GRV|Grozny|301|43.39|45.70
GRW|Santa Cruz da Graciosa|255|39.09|-28.03
GRX|Granada|297|37.19|-3.78
GRY|Grímsey/Sandvík|261|66.55|-18.02
GRZ|Feldkirchen bei Graz|317|46.99|15.44
GSM|Qeshm(Dayrestan)|243|26.75|55.90
GSO|Greensboro|137|36.10|-79.94
GSP|Greenville/Greer/Spartanburg|137|34.90|-82.22
GST|Gustavus|116|58.43|-135.71
GSV|Saratov|310|51.71|46.17
GTE|Groote Eylandt|267|-13.97|136.46
GTF|Great Falls|94|47.48|-111.37
GTR|Columbus/W Point/Starkville|86|33.45|-88.59
GUA|Guatemala City|106|14.58|-90.53
GUC|Gunnison|94|38.53|-106.93
GUM|Hagåtña|344|13.48|144.80
GUP|Gallup|94|35.51|-108.79
GUR|Gurney|358|-10.31|150.33
GUW|Atyrau|183|47.12|51.82
GVA|Geneva|303|46.24|6.11
GVR|Governador Valadares|157|-18.90|-41.98
GWD|Gurandani|210|25.30|62.50
GWL|Gwalior|212|26.29|78.23
GWT|Sylt|277|54.91|8.34
GXF|Seiyun|176|15.97|48.79
GXG|Negage|32|-7.75|15.29
GYA|Guayaramerín|119|-10.89|-65.38
GYD|Baku|186|40.47|50.05
GYE|Guayaquil|107|-2.16|-79.88
GYM|Guaymas|111|27.97|-110.93
GYN|Goiânia|157|-16.63|-49.22
GYS|Guangyuan (Lizhou)|237|32.39|105.69
GYU|Guyuan (Yuanzhou)|237|36.08|106.22
GYY|Gary|86|41.62|-87.41
GZP|Gazipaşa|289|36.30|32.30
GZT|Gaziantep|289|36.95|37.48
HAC|Hachijojima|245|33.11|139.79
HAD|Halmstad|313|56.69|12.82
HAH|Moroni|326|-11.53|43.27
HAJ|Hannover|277|52.46|9.69
HAK|Haikou (Meilan)|237|19.93|110.46
HAM|Hamburg|277|53.63|9.99
HAN|Hanoi (Soc Son)|187|21.22|105.81
HAQ|Haa Dhaalu Atoll|328|6.74|73.17
HAS|Hail|233|27.44|41.69
HAU|Karmøy|302|59.35|5.21
HAV|Havana|110|22.99|-82.41
HBA|Hobart (Cambridge)|268|-42.84|147.51
HBE|Alexandria|12|30.93|29.70
HBX|Hubballi|212|15.36|75.08
HCR|Holy Cross|52|62.19|-159.77
HCZ|Chenzhou|237|25.75|112.85
HDF|Zirchow|277|53.88|14.15
HDG|Handan|237|36.52|114.42
HDM|Hamadan|243|34.87|48.56
HDN|Hayden|94|40.48|-107.22
HDS|Hoedspruit|23|-24.36|31.05
HDY|Hat Yai|187|6.93|100.39
HEA|Guzara|208|34.21|62.23
HEH|Heho|252|20.75|96.79
HEK|Heihe|237|50.17|127.31
HEL|Helsinki (Vantaa)|287|60.32|24.96
HER|Heraklion|275|35.34|25.18
HET|Hohhot|237|40.48|111.57
HFA|Haifa|207|32.81|35.04
HFE|Hefei|237|31.99|116.98
HFN|Höfn|261|64.30|-15.23
HFT|Hammerfest|302|70.68|23.67
HGA|Hargeisa|39|9.51|44.08
HGH|Hangzhou|237|30.24|120.43
HGI|Hollongi|212|26.97|93.64
HGN|Mae Hong Son|187|19.30|97.98
HGO|Korhogo|0|9.39|-5.56
HGR|Hagerstown|137|39.71|-77.73
HGU|Mount Hagen|358|-5.83|144.30
HHH|Hilton Head Island|137|32.22|-80.70
HHN|Frankfurt am Main (Lautzenhausen)|277|49.95|7.26
HHQ|Hua Hin|187|12.64|99.95
HHR|Hawthorne|121|33.92|-118.33
HIA|Huai'an|237|33.79|119.13
HIB|Hibbing|86|47.38|-92.84
HID|Horn|265|-10.59|142.29
HII|Lake Havasu City|143|34.57|-114.36
HIJ|Hiroshima|245|34.44|132.92
HIN|Sacheon|236|35.09|128.07
HIR|Honiara|343|-9.43|160.05
HJJ|Huaihua|237|27.44|109.70
HJR|Khajuraho|212|24.82|79.92
HKD|Hakodate|245|41.77|140.82
HKG|Hong Kong|202|22.31|113.91
HKK|Hokitika Airfield|333|-42.71|170.99
HKN|Kimbe|358|-5.46|150.41
HKT|Phuket|187|8.11|98.32
HLA|Johannesburg|23|-25.94|27.93
HLD|Hailar|237|49.21|119.82
HLE|Jamestown|262|-15.96|-5.65
HLN|Helena|94|46.61|-111.98
HLP|Jakarta|205|-6.27|106.89
HLZ|Hamilton|333|-37.87|175.33
HMA|Khanty-Mansiysk|253|61.03|69.09
HMB|Suhaj|12|26.34|31.74
HME|Hassi Messaoud|3|31.67|6.14
HMI|Hami|237|42.84|93.67
HMO|Hermosillo|111|29.09|-111.05
HNA|Hanamaki|245|39.43|141.13
HND|Tokyo Haneda|245|35.55|139.78
HNL|Honolulu, Oahu|345|21.32|-157.93
HNM|Hana|345|20.80|-156.01
HNS|Haines|116|59.24|-135.52
HNY|Hengyang|237|26.72|112.62
HOB|Hobbs|94|32.69|-103.22
HOF|Hofuf|233|25.29|49.49
HOG|Holguin|110|20.79|-76.32
HOI|Otepa|361|-18.07|-140.95
HOM|Homer|52|59.64|-151.48
HOR|Horta|255|38.52|-28.72
HOT|Hot Springs|86|34.48|-93.10
HOU|Houston|86|29.65|-95.28
HOV|Ørsta|302|62.18|6.07
HPA|Lifuka|363|-19.78|-174.34
HPH|Haiphong (Hai An)|187|20.82|106.72
HPN|White Plains|137|41.07|-73.71
HQL|Tashikuergan|237|37.66|75.29
HRB|Harbin|237|45.62|126.25
HRE|Harare|22|-17.93|31.09
HRG|Hurghada|12|27.18|33.80
HRI|Mattala|194|6.28|81.12
HRL|Harlingen|86|26.23|-97.65
HRO|Harrison|86|36.26|-93.15
HSA|Turkıstan|177|43.31|68.55
HSC|Shaoguan|237|24.98|113.42
HSG|Saga|245|33.15|130.30
HSL|Huslia|52|65.70|-156.35
HSN|Zhoushan|237|29.93|122.36
HSR|Rajkot|212|22.38|71.04
HSS|Hisar|212|29.19|75.74
HSV|Huntsville|86|34.64|-86.77
HTA|Chita|192|52.03|113.31
HTG|Khatanga|213|71.98|102.49
HTI|Hamilton Island|269|-20.36|148.95
HTN|Hotan|237|37.04|79.86
HTS|Huntington|137|38.37|-82.56
HTY|Antakya|289|36.36|36.29
HUH|Fare|361|-16.69|-151.02
HUI|Huế|201|16.40|107.70
HUN|Hualien City|240|24.02|121.62
HUO|Holingol|237|45.49|119.41
HUU|Huánuco|120|-9.88|-76.20
HUX|Huatulco|130|15.78|-96.26
HUY|Grimsby, Lincolnshire|295|53.58|-0.35
HUZ|Huizhou (Pingtan)|237|23.05|114.60
HVB|Hervey Bay|265|-25.32|152.88
HVD|Khovd|203|47.95|91.63
HVG|Honningsvåg|302|71.01|25.98
HVN|New Haven|137|41.26|-72.89
HVR|Havre|94|48.54|-109.76
HXD|Delingha|237|37.13|97.27
HYA|Hyannis|137|41.67|-70.28
HYD|Hyderabad|212|17.23|78.43
HYN|Taizhou (Luqiao)|237|28.56|121.43
HYS|Hays|86|38.84|-99.27
HZG|Hanzhong (Chenggu)|237|33.13|107.20
HZH|Liping|237|26.32|109.15
IAA|Igarka|213|67.44|86.62
IAD|Washington|137|38.95|-77.46
IAG|Niagara Falls|137|43.11|-78.95
IAH|Houston|86|29.98|-95.34
IAM|In Aménas|3|28.05|9.64
IAN|Kiana|52|66.98|-160.44
IAR|Tunoshna|301|57.56|40.16
IAS|Iaşi|280|47.18|27.62
IBA|Ibadan|29|7.36|3.98
IBE|Ibagué|78|4.42|-75.13
IBR|Omitama|245|36.18|140.41
IBZ|Ibiza (Eivissa)|297|38.87|1.37
ICN|Seoul|236|37.47|126.45
ICT|Wichita|86|37.65|-97.43
IDA|Idaho Falls|79|43.51|-112.07
IDR|Indore|212|22.72|75.80
IEG|Nowe Kramsko|320|52.14|15.80
IFJ|Ísafjörður|261|66.06|-23.14
IFN|Isfahan|243|32.76|51.88
IGA|Matthew Town|136|20.98|-73.67
IGD|Iğdır|289|39.98|43.88
IGR|Puerto Iguazu|58|-25.74|-54.47
IGT|Sunzha|301|43.32|45.01
IGU|Foz do Iguaçu|58|-25.59|-54.49
IJK|Izhevsk|308|56.83|53.46
IKA|Tehran|243|35.42|51.15
IKI|Iki|245|33.75|129.79
IKS|Tiksi|251|71.70|128.90
IKT|Irkutsk|204|52.27|104.40
IKU|Tamchy|190|42.59|76.70
ILD|Lleida|297|41.73|0.54
ILG|Wilmington|137|39.68|-75.61
ILI|Iliamna|52|59.75|-154.91
ILM|Wilmington|137|34.27|-77.91
ILO|Cabatuan|220|10.83|122.49
ILP|Île des Pins|354|-22.59|167.46
ILQ|Ilo|120|-17.70|-71.34
ILR|Ilorin/Ogbomosho|29|8.44|4.49
ILS|San Salvador|98|13.70|-89.12
ILY|Isle of Islay, Argyll and Bute|295|55.68|-6.26
IMF|Imphal|212|24.76|93.90
IMP|Imperatriz|100|-5.53|-47.46
IMT|Kingsford|86|45.82|-88.11
INC|Yinchuan|237|38.32|106.39
IND|Indianapolis|112|39.72|-86.29
INH|Inhambane|36|-23.88|35.41
INI|Niš|276|43.34|21.86
INL|International Falls|86|48.57|-93.40
INN|Innsbruck|317|47.26|11.34
INU|Yaren|351|-0.55|166.92
INV|Inverness, Highland|295|57.54|-4.05
INZ|In Salah|3|27.25|2.51
IOA|Ioannina|275|39.70|20.82
IOM|Castletown, Rushen|288|54.08|-4.62
IOS|Ilhéus|71|-14.82|-39.03
IPC|Isla De Pascua|337|-27.17|-109.42
IPH|Ipoh|214|4.57|101.09
IPI|Ipiales|78|0.86|-77.67
IPL|Imperial|121|32.84|-115.57
IPN|Ipatinga|157|-19.47|-42.49
IPT|Williamsport|137|41.24|-76.92
IQM|Qiemo|237|38.23|85.47
IQN|Qingyang (Xifeng)|237|35.80|107.60
IQQ|Iquique|155|-20.54|-70.18
IQT|Iquitos|120|-3.78|-73.31
IRG|Lockhart River|265|-12.79|143.30
IRJ|La Rioja|60|-29.38|-66.80
IRK|Kirksville|86|40.09|-92.54
IRP|Isiro|33|2.83|27.59
ISA|Mount Isa|265|-20.67|139.49
ISB|Attock|210|33.55|72.83
ISE|Isparta|289|37.86|30.37
ISG|Ishigaki|245|24.40|124.25
ISK|Nashik|212|20.12|73.91
ISP|Islip|137|40.80|-73.10
IST|Istanbul|289|41.26|28.74
ISU|Sulaymaniyah|184|35.56|45.32
ITB|Itaituba|154|-4.24|-56.00
ITH|Ithaca|137|42.49|-76.46
ITM|Osaka|245|34.78|135.44
ITO|Hilo|345|19.72|-155.05
IUE|Alofi|352|-19.08|-169.92
IVC|Invercargill|333|-46.41|168.31
IVL|Ivalo|287|68.61|27.41
IWA|Ivanovo|301|56.94|40.94
IWJ|Masuda|245|34.68|131.79
IWK|Iwakuni|245|34.15|132.25
IXA|Agartala|212|23.89|91.24
IXB|Siliguri|212|26.68|88.33
IXC|Chandigarh|212|30.67|76.79
IXD|Allahabad|212|25.44|81.73
IXE|Mangaluru|212|12.95|74.89
IXG|Belgaum|212|15.86|74.62
IXI|Lilabari|212|27.30|94.10
IXJ|Jammu|212|32.69|74.84
IXK|Keshod|212|21.32|70.27
IXL|Leh|212|34.14|77.55
IXM|Madurai|212|9.83|78.09
IXP|Pathankot|212|32.23|75.63
IXR|Ranchi|212|23.31|85.32
IXS|Silchar|212|24.91|92.98
IXU|Aurangabad|212|19.86|75.40
IXY|Kandla|212|23.11|70.10
IXZ|Port Blair|212|11.64|92.73
IZA|Juiz de Fora|157|-21.51|-43.17
IZO|Izumo|245|35.41|132.89
IZT|Ixtepec|130|16.45|-95.09
JAC|Jackson|94|43.61|-110.74
JAE|Jaén|120|-5.59|-78.77
JAF|Jaffna|194|9.79|80.07
JAI|Jaipur|212|26.82|75.81
JAN|Jackson|86|32.31|-90.08
JAU|Jauja|120|-11.78|-75.47
JAV|Ilulissat|140|69.25|-51.05
JAX|Jacksonville|137|30.49|-81.69
JBQ|La Isabela|156|18.57|-69.99
JBR|Jonesboro|86|35.83|-90.65
JDF|Juiz de Fora|157|-21.79|-43.39
JDH|Jodhpur|212|26.25|73.05
JDZ|Jingdezhen|237|29.34|117.18
JED|Jeddah|233|21.68|39.16
JEE|Carrefour Sanon|144|18.66|-74.17
JEG|Aasiaat|140|68.72|-52.78
JER|St. Peter|290|49.21|-2.20
JFK|New York|137|40.64|-73.78
JGA|Jamnagar|212|22.47|70.01
JGN|Jiayuguan|237|39.86|98.34
JGS|Ji'an|237|26.86|114.74
JHB|Johor Bahru|214|1.64|103.67
JHG|Jinghong (Gasa)|237|21.97|100.76
JHM|Lahaina|345|20.96|-156.67
JHS|Sisimiut|140|66.95|-53.73
JIB|Djibouti City|17|11.55|43.16
JIC|Jinchang|237|38.54|102.35
JIJ|Jijiga|2|9.33|42.91
JIM|Jimma|2|7.67|36.82
JIQ|Qianjiang|237|29.51|108.83
JJD|Cruz|100|-2.91|-40.36
JJN|Quanzhou|237|24.80|118.59
JKG|Jönköping|313|57.76|14.07
JKH|Chios Island|275|38.34|26.14
JKR|Janakpur|211|26.71|85.92
JLN|Joplin|86|37.15|-94.50
JLR|Jabalpur|212|23.18|80.05
JMK|Mykonos|275|37.44|25.35
JMS|Jamestown|86|46.93|-98.68
JMU|Jiamusi|237|46.84|130.46
JNB|Johannesburg|23|-26.14|28.25
JNG|Jining|237|35.65|116.74
JNH|Xiuzhou, Hangzhou|237|30.70|120.66
JNU|Juneau|116|58.35|-134.57
JNZ|Jinzhou (Linghai)|237|40.94|121.28
JOE|Joensuu|287|62.66|29.62
JOG|Yogyakarta|205|-7.79|110.43
JOI|Joinville|157|-26.22|-48.80
JOL|Jolo|220|6.05|121.01
JOS|Jos|29|9.64|8.87
JPA|João Pessoa|100|-7.15|-34.95
JRH|Jorhat|212|26.73|94.18
JRO|Arusha|16|-3.43|37.07
JSA|Jaisalmer Airport|212|26.89|70.86
JSH|Crete Island|275|35.22|26.10
JSI|Skiathos|275|39.18|23.50
JSR|Jashore (Jessore)|196|23.18|89.16
JST|Johnstown|137|40.32|-78.83
JTC|Bauru|157|-22.16|-49.07
JTR|Santorini Island|275|36.40|25.48
JUB|Juba|24|4.87|31.60
JUJ|San Salvador de Jujuy|59|-24.39|-65.10
JUL|Juliaca|120|-15.47|-70.16
JUZ|Quzhou (Kezheng)|237|28.97|118.90
JXA|Jixi|237|45.29|131.19
JYV|Jyväskylän Maalaiskunta|287|62.40|25.68
JZH|Ngawa (Songpan)|237|32.85|103.68
KAB|Kariba|22|-16.52|28.89
KAC|Qamishli|195|37.02|41.19
KAD|Kaduna|29|10.70|7.32
KAJ|Kajaani|287|64.29|27.69
KAN|Kano|29|12.05|8.52
KAO|Kuusamo|287|65.99|29.24
KAT|Awanui|333|-35.07|173.29
KAW|Kawthoung|252|10.05|98.54
KBL|Kabul|208|34.57|69.21
KBR|Kota Baharu|214|6.17|102.29
KBV|Krabi|187|8.10|98.99
KCH|Kuching|215|1.49|110.35
KCM|Kahramanmaraş|289|37.54|36.95
KCT|Galle|194|5.99|80.32
KCZ|Nankoku|245|33.55|133.67
KDH|Kandahar|208|31.51|65.85
KDL|Kärdla|314|58.99|22.83
KDM|Huvadhu Atoll|328|0.49|73.00
KDO|Kadhdhoo|328|1.86|73.52
KDU|Skardu|210|35.34|75.54
KEF|Reykjavík|261|63.99|-22.61
KEJ|Kemerovo|223|55.27|86.11
KEM|Kemi / Tornio|287|65.78|24.58
KEP|Nepalgunj|211|28.10|81.67
KER|Kerman|243|30.27|56.95
KET|Kengtung|252|21.30|99.64
KFS|Kastamonu|289|41.31|33.80
KGA|Kananga|33|-5.90|22.47
KGC|Kingscote Airport|264|-35.71|137.52
KGD|Kaliningrad|291|54.89|20.60
KGF|Karaganda|177|49.67|73.33
KGI|Broadwood|271|-30.79|121.46
KGL|Kigali|27|-1.97|30.14
KGP|Kogalym|253|62.19|74.53
KGS|Kos Island|275|36.79|27.09
KHD|Khoram Abad Airport|243|33.44|48.28
KHG|Kashgar|237|39.54|76.02
KHH|Kaohsiung (Xiaogang)|240|22.58|120.35
KHI|Karachi|210|24.91|67.16
KHK|Khark|243|29.26|50.32
KHN|Nanchang|237|28.86|115.90
KHS|Khasab|221|26.17|56.24
KHT|Khost|208|33.28|69.81
KHV|Khabarovsk|250|48.53|135.19
KIH|Kish Island|243|26.53|53.98
KIJ|Niigata|245|37.95|139.11
KIK|Kirkuk|184|35.47|44.35
KIM|Kimberley|23|-28.81|24.76
KIN|Kingston|115|17.94|-76.79
KIR|Farranfore|284|52.18|-9.52
KIS|Kisumu|41|-0.09|34.73
KIX|Osaka|245|34.43|135.24
KJA|Krasnoyarsk|213|56.18|92.49
KJB|Orvakal|212|15.72|78.17
KJH|Kaili  (Huangping)|237|26.97|107.99
KJT|Kertajati|205|-6.65|108.17
KKC|Khon Kaen|187|16.47|102.78
KKE|Kerikeri|333|-35.26|173.91
KKJ|Kitakyushu|245|33.85|131.04
KKN|Kirkenes|302|69.73|29.89
KKR|Raitahiti|361|-15.66|-146.88
KKS|Kashan|243|33.90|51.58
KKW|Kikwit|28|-5.04|18.79
KKX|Kikai|245|28.32|129.93
KLH|Kolhapur|212|16.66|74.29
KLO|Kalibo|220|11.68|122.38
KLR|Kalmar|313|56.69|16.29
KLU|Klagenfurt am Wörthersee|317|46.64|14.34
KLV|Karlovy Vary|305|50.20|12.91
KLW|Klawock|159|55.58|-133.08
KLX|Kalamata|275|37.07|22.03
KMA|Kerema|358|-7.96|145.77
KME|Kamembe|27|-2.46|28.91
KMG|Kunming|237|25.11|102.94
KMI|Miyazaki|245|31.88|131.45
KMJ|Kumamoto|245|32.84|130.85
KMQ|Kanazawa|245|36.39|136.41
KMS|Kumasi|1|6.71|-1.59
KMW|Kostroma|301|57.80|41.02
KND|Kindu|33|-2.92|25.92
KNG|Kaimana|206|-3.64|133.70
KNH|Shang-I|240|24.43|118.36
KNO|Beringin|205|3.64|98.87
KNQ|Koné|354|-21.05|164.84
KNS|King Island Airport|268|-39.88|143.88
KNU|Kanpur|212|26.40|80.41
KNX|Kununurra|271|-15.78|128.71
KOA|Kailua-Kona|345|19.74|-156.05
KOE|Kupang|219|-10.17|123.67
KOI|Kirkwall, Orkney Islands|295|58.96|-2.91
KOJ|Kagoshima|245|31.80|130.72
KOK|Kokkola / Kruunupyy|287|63.72|23.14
KOP|Nakhon Phanom|187|17.38|104.64
KOS|Preah Sihanouk|227|10.57|103.63
KOV|Kokshetau|177|53.33|69.59
KPO|Pohang|236|35.99|129.42
KPW|Keperveem|179|67.85|166.14
KQH|Ajmer (Kishangarh)|212|26.59|74.81
KQT|Bokhtar|199|37.87|68.86
KRF|Nyland|313|63.05|17.77
KRK|Balice|320|50.08|19.78
KRL|Korla|237|41.61|86.14
KRN|Kiruna|313|67.82|20.34
KRO|Kurgan|253|55.48|65.42
KRP|Karup|283|56.30|9.10
KRR|Krasnodar|301|45.03|39.17
KRS|Kristiansand(Kjevik)|302|58.20|8.09
KRT|Khartoum|26|15.59|32.55
KRW|Turkmenbaşy|182|40.06|53.01
KSA|Okat|347|5.36|162.96
KSC|Košice|278|48.66|21.24
KSD|Karlstad|313|59.44|13.34
KSF|Calden|277|51.42|9.39
KSH|Kermanshah|243|34.35|47.16
KSL|Kassala|26|15.39|36.33
KSN|Kostanay|231|53.21|63.55
KSQ|Karshi|235|38.80|65.77
KSU|Kvernberget|302|63.11|7.82
KSY|Kars|289|40.56|43.12
KSZ|Kotlas|301|61.24|46.70
KTA|Karratha|271|-20.71|116.77
KTD|Kitadaitōjima|245|25.94|131.33
KTG|Ketapang|228|-1.82|109.96
KTI|Phnom Penh (Boeng Khyang)|227|11.36|104.92
KTM|Kathmandu|211|27.70|85.36
KTN|Ketchikan|159|55.36|-131.71
KTP|Tinson Pen|115|17.99|-76.82
KTT|Kittilä|287|67.70|24.85
KTW|Katowice|320|50.48|19.08
KUA|Kuantan|214|3.78|103.21
KUF|Samara|308|53.50|50.16
KUH|Kushiro|245|43.04|144.19
KUL|Kuala Lumpur|214|2.74|101.71
KUM|Yakushima|245|30.39|130.66
KUN|Kaunas|318|54.96|24.09
KUO|Kuopio / Siilinjärvi|287|63.01|27.80
KUS|Kulusuk|140|65.57|-37.12
KUT|Kopitnari|242|42.18|42.49
KUU|Bhuntar|212|31.88|77.15
KUV|Gunsan|236|35.90|126.62
KVA|Kavala|275|40.91|24.62
KVG|Kavieng|358|-2.58|150.81
KVX|Kirov|292|58.50|49.35
KWA|Kwajalein|348|8.72|167.73
KWE|Guiyang (Nanming)|237|26.54|106.80
KWI|Kuwait City|216|29.22|47.97
KWJ|Gwangju|236|35.12|126.81
KWL|Guilin (Lingui)|237|25.22|110.04
KWM|Kowanyama|265|-15.49|141.75
KWZ|Kolwezi|33|-10.77|25.51
KXB|Kolaka|219|-4.34|121.52
KXK|Komsomolsk-on-Amur|250|50.41|136.93
KYA|Konya|289|37.98|32.56
KYD|Orchid Island|240|22.03|121.54
KYP|Kyaukpyu|252|19.43|93.53
KYS|Kayes|5|14.48|-11.40
KYZ|Kyzyl|213|51.67|94.40
KZI|Kozani|275|40.29|21.84
KZN|Kazan|301|55.61|49.28
KZO|Kyzylorda|232|44.71|65.59
KZR|Altıntaş|289|39.11|30.13
LAE|Lae|358|-6.57|146.73
LAF|West Lafayette|112|40.41|-86.94
LAJ|Lages|157|-27.78|-50.28
LAL|Lakeland|137|27.99|-82.02
LAN|Lansing|95|42.78|-84.59
LAO|Laoag City|220|18.18|120.53
LAP|La Paz|128|24.07|-110.36
LAQ|Al Albraq|48|32.79|21.95
LAR|Laramie|94|41.31|-105.68
LAS|Las Vegas|121|36.08|-115.15
LAU|Lamu|41|-2.25|40.91
LAW|Lawton|86|34.57|-98.42
LAX|Los Angeles|121|33.94|-118.41
LBA|Leeds, West Yorkshire|295|53.87|-1.66
LBB|Lubbock|86|33.66|-101.82
LBC|Lübeck|277|53.81|10.72
LBD|Khujand|199|40.22|69.69
LBE|Latrobe|137|40.28|-79.40
LBF|North Platte|86|41.13|-100.68
LBL|Liberal|86|37.04|-100.96
LBS|Labasa|339|-16.47|179.34
LBU|Labuan|215|5.30|115.25
LBV|Libreville|30|0.46|9.41
LCA|Larnaca|222|34.88|33.62
LCE|La Ceiba|166|15.74|-86.85
LCG|Culleredo|297|43.30|-8.38
LCH|Lake Charles|86|30.13|-93.22
LCJ|Łódź|320|51.72|19.40
LCK|Columbus|137|39.81|-82.93
LCX|Longyan (Liancheng)|237|25.68|116.75
LCY|London|295|51.51|0.06
LDB|Londrina|157|-23.33|-51.13
LDE|Tarbes/Lourdes/Pyrénées|303|43.18|-0.01
LDS|Yichun|237|47.75|129.02
LDU|Lahad Datu|215|5.03|118.32
LDX|Saint-Laurent-du-Maroni|84|5.48|-54.03
LDY|Derry, Derry and Strabane|295|55.04|-7.16
LEA|Exmouth|271|-22.24|114.09
LEB|Lebanon|137|43.63|-72.30
LED|St. Petersburg|301|59.80|30.26
LEI|Almería|297|36.84|-2.37
LEJ|Schkeuditz|277|51.42|12.23
LEN|La Virgen del Camino|297|42.59|-5.65
LER|Leinster Airport|271|-27.84|120.70
LET|Leticia|78|-4.19|-69.94
LEU|La Seu d'Urgell Pyrenees and Andorra|297|42.34|1.41
LEX|Lexington|137|38.04|-84.61
LFM|Lamerd|243|27.37|53.19
LFT|Lafayette|86|30.21|-91.99
LFW|Lomé|31|6.17|1.25
LGA|New York|137|40.78|-73.87
LGB|Long Beach|121|33.82|-118.15
LGG|Grâce-Hollogne|279|50.64|5.44
LGI|Deadman's Cay|136|23.18|-75.09
LGK|Langkawi|214|6.33|99.73
LGW|London|295|51.15|-0.19
LHE|Lahore|210|31.52|74.40
LHG|Lightning Ridge Airport|272|-29.45|147.98
LHR|London|295|51.47|-0.45
LHS|Las Heras|62|-46.54|-68.97
LHW|Lanzhou (Yongdeng)|237|36.52|103.62
LIF|Lifou|354|-20.77|167.24
LIG|Limoges/Bellegarde|303|45.86|1.18
LIH|Lihue, Kauai|345|21.97|-159.34
LIL|Lesquin|303|50.57|3.10
LIM|Lima|120|-12.02|-77.11
LIN|Segrate (MI)|307|45.45|9.28
LIO|Limón|89|9.96|-83.02
LIR|Liberia|89|10.59|-85.54
LIS|Lisbon|293|38.77|-9.13
LIT|Little Rock|86|34.73|-92.22
LIW|Loikaw|252|19.69|97.21
LJG|Lijiang|237|26.68|100.24
LJU|Zgornji Brnik|294|46.22|14.46
LKL|Lakselv|302|70.07|24.97
LKN|Leknes|302|68.15|13.61
LKO|Lucknow|212|26.76|80.89
LLA|Luleå|313|65.54|22.12
LLF|Yongzhou|237|26.34|111.61
LLW|Lumbadzi|9|-13.79|33.78
LMM|Los Mochis|128|25.69|-109.08
LMN|Limbang|191|4.81|115.01
LMP|Lampedusa|307|35.50|12.62
LNJ|Lincang|237|23.74|100.03
LNK|Lincoln|86|40.84|-96.76
LNL|Longnan (Cheng)|237|33.79|105.79
LNO|Leonora|271|-28.88|121.32
LNS|Lancaster|137|40.12|-76.30
LNY|Lanai City|345|20.79|-156.95
LNZ|Linz|317|48.24|14.19
LOE|Loei Airport|187|17.44|101.72
LOO|Laghouat|3|33.76|2.93
LOP|Mataram (Pujut, Lombok Tengah)|219|-8.76|116.28
LOS|Lagos|29|6.58|3.32
LPA|Gran Canaria Island|257|27.93|-15.39
LPB|La Paz / El Alto|119|-16.51|-68.19
LPF|Liupanshui (Zhongshan)|237|26.61|104.98
LPI|Linköping|313|58.40|15.68
LPL|Liverpool|295|53.33|-2.85
LPP|Lappeenranta|287|61.04|28.14
LPQ|Luang Phabang|249|19.90|102.17
LPT|Lampang Airport|187|18.27|99.50
LRD|Laredo|86|27.54|-99.46
LRE|Longreach|265|-23.43|144.28
LRH|La Rochelle|303|46.18|-1.20
LRM|La Romana|156|18.45|-68.91
LRR|Lar|243|27.67|54.38
LRU|Las Cruces|94|32.29|-106.92
LSC|La Serena-Coquimbo|155|-29.92|-71.20
LSE|La Crosse|86|43.88|-91.26
LSH|Lashio|252|22.98|97.75
LSI|Lerwick, Shetland|295|59.88|-1.30
LSP|Paraguaná|83|11.78|-70.15
LST|Launceston (Western Junction)|268|-41.54|147.21
LSY|Lismore|272|-28.83|153.26
LTD|Ghadames|48|30.15|9.70
LTI|Altai|203|46.38|96.22
LTM|Lethem|77|3.37|-59.79
LTN|Luton, Luton|295|51.87|-0.37
LTO|Loreto|128|25.99|-111.35
LTU|Latur|212|18.41|76.46
LTX|Latacunga|107|-0.91|-78.62
LUA|Lukla|211|27.69|86.73
LUD|Luderitz|50|-26.69|15.24
LUG|Agno|322|46.00|8.91
LUK|Cincinnati|137|39.10|-84.42
LUM|Dehong (Mangshi)|237|24.40|98.53
LUN|Lusaka|34|-15.33|28.45
LUQ|San Luis|65|-33.27|-66.36
LUR|Cape Lisburne|138|68.88|-166.11
LUV|Langgur|206|-5.76|132.76
LUX|Luxembourg|296|49.63|6.21
LUZ|Lublin|320|51.24|22.71
LVI|Livingstone|34|-17.82|25.82
LWB|Lewisburg|137|37.86|-80.40
LWN|Gyumri|254|40.75|43.86
LWS|Lewiston|121|46.37|-117.01
LXA|Shannan (Gonggar)|237|29.30|90.91
LXR|Luxor|12|25.67|32.71
LYA|Luoyang (Laocheng)|237|34.74|112.39
LYC|Lycksele|313|64.55|18.72
LYG|Lianyungang|237|34.41|119.18
LYH|Lynchburg|137|37.33|-79.20
LYI|Linyi (Hedong)|237|35.05|118.41
LYP|Faisalabad|210|31.36|73.00
LYR|Longyearbyen|175|78.25|15.47
LYS|Colombier-Saugnieu, Rhône|303|45.73|5.09
LZG|Nanchong (Langzhong)|237|31.50|106.03
LZH|Liuzhou (Liujiang)|237|24.21|109.39
LZN|Matsu (Nangan)|240|26.16|119.96
LZO|Luzhou (Yunlong)|237|29.03|105.47
LZY|Nyingchi (Mainling)|237|29.30|94.34
MAA|Chennai|212|12.99|80.17
MAB|Marabá|74|-5.37|-49.14
MAD|Madrid|297|40.49|-3.57
MAF|Midland|86|31.94|-102.20
MAG|Madang|358|-5.21|145.79
MAH|Mahón (Maó)|297|39.86|4.22
MAJ|Majuro Atoll|349|7.07|171.27
MAK|Malakal|24|9.56|31.65
MAM|Matamoros|127|25.77|-97.53
MAN|Manchester, Greater Manchester|295|53.35|-2.28
MAO|Manaus|125|-3.04|-60.05
MAQ|Mae Sot Airport|187|16.70|98.55
MAR|Maracaibo|83|10.56|-71.73
MAS|Manus Island|358|-2.06|147.42
MAU|Maupiti Airport|361|-16.43|-152.24
MAZ|Mayaguez|147|18.26|-67.15
MBA|Mombasa|41|-4.03|39.59
MBD|Mafeking|23|-25.80|25.55
MBE|Monbetsu|245|44.30|143.40
MBI|Mbeya|16|-8.92|33.27
MBJ|Montego Bay|115|18.50|-77.91
MBS|Freeland|95|43.53|-84.08
MBT|Masbate|220|12.37|123.63
MBW|Melbourne|270|-37.98|145.10
MBX|Maribor|294|46.48|15.69
MCE|Merced|121|37.28|-120.51
MCG|McGrath|52|62.95|-155.61
MCI|Kansas City|86|39.30|-94.71
MCK|McCook|86|40.21|-100.59
MCN|Macon|137|32.69|-83.65
MCO|Orlando|137|28.43|-81.31
MCP|Macapá|74|0.05|-51.07
MCT|Muscat/Seeb|221|23.60|58.29
MCW|Mason City|86|43.16|-93.33
MCX|Makhachkala|301|42.82|47.65
MCY|Maroochydore|265|-26.59|153.08
MCZ|Maceió|123|-9.51|-35.79
MDC|Manado|219|1.55|124.93
MDE|Medellín|78|6.16|-75.42
MDG|Mudanjiang|237|44.53|129.57
MDI|Makurdi|29|7.70|8.61
MDK|Mbandaka|28|0.02|18.29
MDL|Mandalay|252|21.70|95.98
MDQ|Mar del Plata|56|-37.93|-57.57
MDT|Harrisburg|137|40.19|-76.76
MDU|Mendi|358|-6.15|143.66
MDW|Chicago|86|41.79|-87.75
MDZ|Mendoza|61|-32.83|-68.79
MEB|Essendon Fields|270|-37.73|144.90
MEC|Manta|107|-0.95|-80.68
MED|Medina|233|24.55|39.71
MEE|Maré|354|-21.48|168.04
MEG|Malanje|32|-9.53|16.31
MEH|Mehamn|302|71.03|27.83
MEI|Meridian|86|32.33|-88.75
MEL|Melbourne|270|-37.67|144.84
MEM|Memphis|86|35.04|-89.98
MEQ|Kuala Pesisir|205|4.04|96.25
MEX|Mexico City|130|19.44|-99.07
MFE|McAllen|86|26.18|-98.24
MFK|Matsu (Beigan)|240|26.22|120.00
MFM|Nossa Senhora do Carmo|217|22.15|113.59
MFR|Medford|121|42.37|-122.87
MFU|Mfuwe|34|-13.26|31.94
MGA|Managua|124|12.14|-86.17
MGB|Mount Gambier|264|-37.74|140.78
MGC|Michigan City|86|41.70|-86.82
MGF|Maringá|157|-23.48|-52.02
MGH|Margate|23|-30.86|30.34
MGM|Montgomery|86|32.30|-86.39
MGQ|Mogadishu|39|2.01|45.30
MGW|Morgantown|137|39.64|-79.92
MGZ|Mkeik|252|12.44|98.62
MHD|Mashhad|243|36.23|59.64
MHG|Mannheim|277|49.47|8.51
MHH|Marsh Harbour|136|26.51|-77.08
MHK|Manhattan|86|39.14|-96.67
MHQ|Mariehamn|299|60.12|19.90
MHT|Manchester|137|42.93|-71.44
MHU|Mount Hotham|270|-37.05|147.33
MIA|Miami|137|25.79|-80.29
MID|Mérida|129|20.93|-89.65
MIG|Mianyang (Fucheng)|237|31.43|104.74
MII|Marília|157|-22.20|-49.93
MIM|Merimbula|272|-36.91|149.90
MIR|Monastir|49|35.76|10.75
MIU|Maiduguri|29|11.85|13.08
MJF|Mosjøen|302|65.78|13.21
MJI|Tripoli|48|32.89|13.29
MJK|Denham|271|-25.90|113.58
MJM|Mbuji Mayi|33|-6.12|23.57
MJN|Mahajanga|323|-15.67|46.35
MJT|Mytilene|275|39.06|26.60
MJZ|Mirny|251|62.53|114.04
MKE|Milwaukee|86|42.95|-87.90
MKG|Muskegon|95|43.17|-86.24
MKK|Kaunakakai|345|21.15|-157.10
MKL|Jackson|86|35.60|-88.92
MKM|Mukah|215|2.88|112.04
MKP|Makemo|361|-16.58|-143.66
MKQ|Merauke|206|-8.52|140.42
MKR|Meekatharra Airport|271|-26.61|118.55
MKU|Makokou|30|0.58|12.89
MKW|Manokwari|206|-0.89|134.05
MKY|Mackay|265|-21.17|149.18
MKZ|Malacca|214|2.27|102.25
MLA|Valletta|298|35.85|14.49
MLB|Melbourne|137|28.10|-80.64
MLE|Malé|328|4.19|73.53
MLG|Malang|205|-7.93|112.71
MLI|Moline|86|41.45|-90.51
MLM|Morelia|130|19.85|-101.03
MLN|Melilla|13|35.28|-2.96
MLU|Monroe|86|32.51|-92.04
MLW|Monrovia|40|6.29|-10.76
MLX|Malatya|289|38.44|38.09
MMB|Ōzora|245|43.88|144.16
MMD|Minamidaito|245|25.85|131.26
MME|Darlington, Durham|295|54.51|-1.43
MMG|Mount Magnet Airport|271|-28.12|117.84
MMH|Mammoth Lakes|121|37.63|-118.84
MMJ|Matsumoto|245|36.17|137.92
MMK|Murmansk|301|68.78|32.75
MMO|Vila do Maio|258|15.16|-23.21
MMX|Malmö|313|55.54|13.38
MMY|Miyakojima|245|24.78|125.29
MNC|Nacala|36|-14.49|40.71
MNG|Maningrida|267|-12.06|134.23
MNI|Gerald's Park|135|16.79|-62.19
MNJ|Mananjary|323|-21.20|48.36
MNL|Manila (Pasay)|220|14.51|121.02
MNX|Manicoré|125|-5.81|-61.28
MOB|Mobile|86|30.69|-88.24
MOC|Montes Claros|157|-16.71|-43.82
MOG|Mong Hsat|252|20.52|99.26
MOL|Årø|302|62.74|7.26
MOQ|Morondava|323|-20.28|44.32
MOT|Minot|86|48.26|-101.28
MOV|Moranbah|265|-22.06|148.08
MOZ|Moorea-Maiao|361|-17.49|-149.76
MPA|Mpacha|50|-17.63|24.18
MPH|Caticlan|220|11.92|121.95
MPL|Montpellier/Méditerranée|303|43.58|3.96
MPM|Maputo|36|-25.92|32.57
MPN|Mount Pleasant|263|-51.82|-58.45
MPY|Maripasoula|84|3.66|-54.04
MQF|Magnitogorsk|253|53.39|58.76
MQJ|Khonuu|239|66.45|143.26
MQL|Mildura|270|-34.23|142.09
MQM|Mardin|289|37.22|40.63
MQN|Mo i Rana|302|66.36|14.30
MQP|Mbombela|23|-25.38|31.11
MQS|Lovell|165|12.89|-61.18
MQT|Gwinn|95|46.35|-87.40
MQX|Mekele|2|13.47|39.53
MRE|Serena|41|-1.40|35.01
MRI|Anchorage|52|61.21|-149.84
MRS|Marignane, Bouches-du-Rhône|303|43.44|5.21
MRU|Plaine Magnien|329|-20.43|57.68
MRV|Mineralnyye Vody|301|44.23|43.08
MRX|Mahshahr|243|30.56|49.15
MRY|Monterey|121|36.59|-121.84
MRZ|Moree|272|-29.50|149.85
MSJ|Misawa|245|40.70|141.37
MSL|Muscle Shoals|86|34.75|-87.61
MSN|Madison|86|43.14|-89.34
MSO|Missoula|94|46.92|-114.09
MSP|Minneapolis|86|44.88|-93.22
MSQ|Minsk|300|53.89|28.04
MSR|Muş|289|38.75|41.66
MSS|Massena|137|44.94|-74.84
MST|Maastricht|273|50.91|5.77
MSU|Maseru(Mazenod)|37|-29.46|27.55
MSY|New Orleans|86|29.99|-90.26
MSZ|Moçâmedes|32|-15.26|12.15
MTJ|Montrose|94|38.51|-107.89
MTR|Montería|78|8.82|-75.83
MTT|Cosoleacaque|130|18.10|-94.58
MTY|Monterrey|133|25.78|-100.11
MUA|Munda|343|-8.33|157.26
MUB|Maun|21|-19.97|23.43
MUC|Munich|277|48.35|11.79
MUE|Waimea (Kamuela)|345|20.00|-155.67
MUH|Marsa Matruh|12|31.32|27.22
MUN|Maturín|83|9.75|-63.15
MUR|Marudi|215|4.18|114.33
MUX|Multan|210|30.20|71.42
MVB|Franceville|30|-1.66|13.44
MVD|Ciudad de la Costa|134|-34.84|-56.03
MVF|Mossoró|100|-5.20|-37.36
MVP|Mitú|78|1.25|-70.23
MVQ|Mogilev|300|53.95|30.10
MVR|Maroua|18|10.45|14.26
MVT|Mataiva Airport|361|-14.87|-148.71
MWA|Marion|86|37.75|-89.02
MWL|Mineral Wells|86|32.78|-98.06
MWX|Muan (Piseo-ri)|236|34.99|126.38
MWZ|Mwanza|16|-2.45|32.94
MXL|Mexicali|168|32.63|-115.24
MXP|Ferno (VA)|307|45.63|8.73
MXV|Mörön|247|49.66|100.10
MXX|Mora|313|60.96|14.51
MYA|Moruya|272|-35.90|150.14
MYD|Malindi|41|-3.23|40.10
MYE|Miyakejima|245|34.07|139.56
MYG|Abraham Bay Settlement|136|22.38|-73.01
MYJ|Matsuyama|245|33.83|132.70
MYL|McCall|79|44.89|-116.10
MYP|Mary|182|37.62|61.90
MYQ|Mysore|212|12.23|76.65
MYR|Myrtle Beach|137|33.68|-78.93
MYT|Myitkyina|252|25.38|97.35
MYU|Mekoryuk|138|60.37|-166.27
MYW|Mtwara|16|-10.34|40.18
MYY|Miri|215|4.32|113.99
MZG|Huxi|240|23.57|119.63
MZH|Amasya|289|40.83|35.52
MZI|Sévaré|5|14.51|-4.08
MZL|Manizales|78|5.03|-75.46
MZO|Manzanillo|110|20.29|-77.09
MZQ|Mkuze|23|-27.63|32.04
MZR|Mazar-i-Sharif|208|36.70|67.21
MZT|Mazatlàn|128|23.16|-106.26
MZV|Mulu|215|4.05|114.81
MZW|Mecheria|3|33.54|-0.24
NAA|Narrabri|272|-30.32|149.83
NAG|Nagpur|212|21.09|79.05
NAH|Tabukan Utara, Sangihe Islands|219|3.68|125.53
NAJ|Nakhchivan|186|39.19|45.46
NAL|Nalchik|301|43.51|43.64
NAM|Namniwel|206|-3.14|126.98
NAN|Nadi|339|-17.76|177.44
NAP|Napoli|307|40.89|14.29
NAQ|Qaanaaq|167|77.49|-69.39
NAS|Nassau|136|25.04|-77.47
NAT|Natal|100|-5.77|-35.37
NAV|Nevşehir|289|38.77|34.53
NAW|Narathiwat Airport|187|6.52|101.74
NBC|Nizhnekamsk|301|55.56|52.09
NBE|Enfidha|49|36.08|10.44
NBJ|Luanda (Ícolo e Bengo)|32|-9.05|13.50
NBO|Nairobi|41|-1.32|36.93
NBS|Baishan|237|42.07|127.60
NCA|North Caicos|103|21.92|-71.94
NCE|Nice, Alpes-Maritimes|303|43.66|7.22
NCL|Newcastle upon Tyne, Tyne and Wear|295|55.04|-1.69
NCU|Nukus|235|42.49|59.62
NCY|Annecy|303|45.93|6.10
NDB|Nouadhibou|19|20.93|-17.03
NDC|Nanded|212|19.18|77.32
NDG|Qiqihar|237|47.23|123.91
NDJ|N'Djamena|42|12.13|15.03
NDR|Al Aaroui|13|34.99|-3.03
NDU|Rundu|50|-17.96|19.72
NEC|Necochea|56|-38.49|-58.82
NER|Neryungri|251|56.91|124.91
NEV|Charlestown|162|17.21|-62.59
NGB|Ningbo|237|29.83|121.46
NGE|N'Gaoundéré|18|7.36|13.56
NGO|Tokoname|245|34.86|136.80
NGQ|Shiquanhe|237|32.10|80.05
NGS|Nagasaki|245|32.92|129.91
NHV|Nuku Hiva|350|-8.80|-140.23
NIM|Niamey|43|13.48|2.18
NJC|Nizhnevartovsk|253|60.95|76.48
NJF|Najaf|184|31.99|44.41
NKC|Nouakchott|44|18.31|-15.97
NKG|Nanjing|237|31.74|118.87
NKM|Nagoya|245|35.26|136.92
NLA|Ndola|34|-12.97|28.52
NLD|Nuevo Laredo|127|27.44|-99.57
NLI|Nikolayevsk-na-Amure Airport|250|53.15|140.65
NLK|Burnt Pine|353|-29.04|167.94
NLU|Mexico City|130|19.74|-99.02
NMA|Namangan|241|40.98|71.56
NMF|Noonu Atoll|328|5.82|73.47
NMI|Navi Mumbai|212|18.98|73.07
NNG|Nanning (Jiangnan)|237|22.60|108.18
NNM|Naryan Mar|301|67.64|53.12
NNT|Nan Airport|187|18.81|100.78
NOB|Nicoya|89|9.98|-85.65
NOC|Charlestown|284|53.91|-8.82
NOJ|Noyabrsk|253|63.18|75.27
NOP|Sinop|289|42.02|35.07
NOS|Nosy Be|323|-13.31|48.31
NOU|Nouméa (La Tontouta)|354|-22.01|166.21
NOV|Huambo|32|-12.81|15.76
NOZ|Novokuznetsk|223|53.81|86.88
NPE|Napier|333|-39.47|176.87
NPL|New Plymouth|333|-39.01|174.18
NPO|Nanga Pinoh-Borneo Island|228|-0.35|111.75
NPT|Newport|137|41.53|-71.28
NQN|Neuquén|63|-38.95|-68.16
NQY|Newquay, Cornwall|295|50.44|-5.00
NQZ|Astana|177|51.03|71.47
NRA|Narrandera|272|-34.70|146.51
NRK|Norrköping|313|58.59|16.25
NRN|Weeze|273|51.60|6.14
NRR|Ceiba|147|18.25|-65.64
NRT|Tokyo Narita|245|35.77|140.39
NSH|Nowshahr|243|36.66|51.46
NSI|Yaoundé|18|3.72|11.55
NSK|Norilsk|213|69.31|87.33
NSN|Nelson|333|-41.30|173.22
NST|Nakhon Si Thammarat|187|8.54|99.94
NTE|Nantes|303|47.15|-1.61
NTG|Nantong (Tongzhou)|237|32.07|120.98
NTL|Williamtown|272|-32.80|151.84
NTN|Normanton|265|-17.68|141.07
NTQ|Wajima|245|37.29|136.96
NTX|Ranai-Natuna Besar Island|205|3.91|108.39
NUE|Nuremberg|277|49.50|11.08
NUI|Nuiqsut|52|70.21|-151.01
NUM|Sharma|233|27.92|35.29
NUX|Novy Urengoy|253|66.07|76.52
NVA|Neiva|78|2.95|-75.29
NVI|Navoi|235|40.12|65.17
NVT|Navegantes|157|-26.88|-48.65
NWI|Norwich, Norfolk|295|52.68|1.28
NYA|Nyagan|253|62.11|65.61
NYI|Sunyani|1|7.36|-2.33
NYK|Gathiuru|41|-0.06|37.04
NYM|Nadym|253|65.48|72.70
NYO|Nyköping|313|58.79|16.91
NYT|Naypyitaw|252|19.62|96.20
NZC|Nazca|120|-14.85|-74.96
NZH|Manzhouli|237|49.57|117.33
NZL|Zhalantun|237|47.87|122.77
OAJ|Richlands|137|34.83|-77.61
OAK|Oakland|121|37.72|-122.22
OAX|Oaxaca|130|17.00|-96.73
OBO|Obihiro|245|42.73|143.22
OCC|Coca|107|-0.46|-76.99
OCE|Ocean City|137|38.31|-75.12
OCJ|Boscobel|115|18.40|-76.97
ODB|Córdoba|297|37.84|-4.85
ODE|Odense|283|55.48|10.33
OEC|Oecussi-Ambeno|197|-9.20|124.34
OER|Örnsköldsvik|313|63.41|18.99
OGD|Ogden|94|41.20|-112.01
OGG|Kahului|345|20.90|-156.43
OGL|Ogle|108|6.81|-58.11
OGN|Yonaguni|245|24.47|122.98
OGS|Ogdensburg|137|44.68|-75.47
OGU|Ordu|289|40.97|38.09
OGX|Ouargla|3|31.92|5.41
OGZ|Beslan|301|43.21|44.61
OHD|Ohrid|311|41.18|20.74
OHE|Mohe|237|52.92|122.42
OHO|Okhotsk|250|59.41|143.06
OHS|Suhar|221|24.39|56.63
OIM|Izu Oshima|245|34.78|139.36
OIR|Okushiri Island|245|42.07|139.43
OIT|Oita|245|33.48|131.74
OKA|Naha|245|26.19|127.64
OKC|Oklahoma City|86|35.39|-97.60
OKD|Sapporo|245|43.12|141.38
OKE|Wadomari|245|27.43|128.71
OKI|Okinoshima|245|36.18|133.32
OKJ|Okayama|245|34.76|133.85
OKL|Oksibil|206|-4.91|140.63
OKY|Oakey Army Aviation Centre|265|-27.41|151.74
OLA|Ørland|302|63.70|9.60
OLB|Olbia (SS)|307|40.90|9.52
OLF|Wolf Point|94|48.09|-105.57
OLM|Olympia|121|46.97|-122.90
OLZ|Olyokminsk|251|60.40|120.48
OMA|Omaha|86|41.30|-95.89
OMD|Oranjemund|23|-28.59|16.45
OME|Nome|138|64.51|-165.45
OMH|Urmia|243|37.67|45.07
OMN|Zomin|241|40.01|68.41
OMO|Mostar|309|43.28|17.85
OMR|Oradea|280|47.03|21.90
OMS|Omsk|225|54.96|73.31
OND|Ondangwa|50|-17.88|15.95
ONJ|Kitaakita|245|40.19|140.37
ONQ|Zonguldak|289|41.51|32.09
ONT|Ontario|121|34.06|-117.60
ONX|Colón|141|9.36|-79.87
OOL|Gold Coast|265|-28.17|153.51
OOM|Cooma|272|-36.30|148.97
OPF|Miami|137|25.91|-80.28
OPO|Porto|293|41.25|-8.68
OPU|Balimo|358|-8.05|142.93
ORB|Örebro|313|59.22|15.04
ORD|Chicago|86|41.97|-87.91
ORF|Norfolk|137|36.90|-76.20
ORH|Worcester|137|42.27|-71.88
ORK|Cork|284|51.84|-8.49
ORN|Es-Sénia|3|35.62|-0.62
ORT|Northway|52|62.96|-141.93
ORU|Oruro|119|-17.96|-67.08
ORY|Paris (Orly, Val-de-Marne)|303|48.73|2.36
OSD|Östersund|313|63.19|14.50
OSI|Osijek(Klisa)|321|45.46|18.81
OSL|Oslo (Gardermoen)|302|60.19|11.10
OSR|Mošnov|305|49.70|18.11
OSS|Osh|190|40.61|72.79
OST|Oostende|279|51.20|2.87
OSW|Orsk|253|51.07|58.60
OTH|North Bend|121|43.42|-124.25
OTP|Otopeni|280|44.57|26.10
OTZ|Kotzebue|138|66.88|-162.60
OUA|Ouagadougou|45|12.35|-1.51
OUD|Ahl Angad|13|34.79|-1.93
OUL|Oulu / Oulunsalo|287|64.93|25.35
OUZ|Zouérate|44|22.76|-12.48
OVB|Novosibirsk|224|55.02|82.62
OVD|Ranón|297|43.56|-6.03
OVS|Sovetskiy|253|61.33|63.60
OWB|Owensboro|86|37.74|-87.17
OXB|Bissau|8|11.89|-15.65
OYE|Oyem|30|1.54|11.58
OZC|Ozamiz|220|8.18|123.84
OZG|Zagora|13|30.27|-5.86
OZZ|Ouarzazate|13|30.94|-6.91
PAB|Bilaspur|212|21.99|82.11
PAC|Albrook|141|8.97|-79.56
PAD|Büren|277|51.61|8.62
PAE|Everett|121|47.91|-122.28
PAG|Pagadian|220|7.83|123.46
PAH|Paducah|86|37.06|-88.77
PAP|Port-au-Prince|144|18.58|-72.29
PAT|Patna|212|25.59|85.09
PAV|Paulo Afonso|71|-9.40|-38.25
PAZ|Poza Rica|130|20.60|-97.46
PBC|Puebla|130|19.16|-98.37
PBD|Porbandar|212|21.65|69.66
PBG|Plattsburgh|137|44.65|-73.47
PBH|Paro|244|27.40|89.42
PBM|Paramaribo|142|5.45|-55.19
PBO|Paraburdoo|271|-23.17|117.75
PBR|Puerto Barrios|106|15.73|-88.58
PBU|Putao|252|27.33|97.43
PCL|Pucallpa|120|-8.38|-74.57
PCP|São Tomé & Príncipe|47|1.66|7.41
PCR|Puerto Carreño|78|6.18|-67.49
PDA|Puerto Inírida|78|3.85|-67.91
PDG|Padang (Katapiang)|205|-0.79|100.28
PDK|Atlanta|137|33.88|-84.30
PDL|Ponta Delgada|255|37.74|-25.70
PDO|Talang Gudang-Sumatra Island|205|-3.29|103.88
PDP|Punta del Este|134|-34.86|-55.09
PDS|Piedras Negras|127|28.63|-100.54
PDT|Pendleton|121|45.70|-118.84
PDV|Plovdiv|312|42.07|24.85
PDX|Portland|121|45.59|-122.60
PED|Pardubice|305|50.02|15.74
PEE|Perm|253|57.91|56.02
PEG|Perugia (PG)|307|43.10|12.51
PEI|Pereira|78|4.81|-75.74
PEK|Beijing|237|40.08|116.60
PEM|Puerto Maldonado|120|-12.61|-69.23
PEN|Penang|214|5.30|100.28
PER|Perth|271|-31.94|115.97
PES|Petrozavodsk|301|61.89|34.15
PET|Pelotas|157|-31.72|-52.33
PEV|Pécs|281|45.99|18.24
PEW|Peshawar|210|33.99|71.51
PEX|Pechora|301|65.12|57.13
PEZ|Penza|301|53.11|45.02
PFB|Passo Fundo|157|-28.24|-52.33
PFO|Paphos|222|34.72|32.49
PGA|Page|143|36.92|-111.45
PGD|Punta Gorda|137|26.92|-81.99
PGF|Perpignan/Rivesaltes|303|42.74|2.87
PGH|Pantnagar|212|29.03|79.47
PGK|Pangkal Pinang|205|-2.16|106.14
PGU|Khiyaroo|243|27.38|52.74
PGV|Greenville|137|35.64|-77.38
PGZ|Ponta Grossa|157|-25.18|-50.14
PHB|Parnaíba|100|-2.89|-41.73
PHC|Port Harcourt|29|5.02|6.95
PHE|Port Hedland|271|-20.38|118.63
PHF|Newport News|137|37.13|-76.49
PHH|Pokhara|211|28.18|84.01
PHL|Philadelphia|137|39.87|-75.24
PHS|Phitsanulok|187|16.78|100.28
PHW|Phalaborwa|23|-23.94|31.16
PHX|Phoenix|143|33.44|-112.01
PHY|Phetchabun Airport|187|16.68|101.19
PIA|Peoria|86|40.66|-89.69
PIB|Moselle|86|31.47|-89.34
PIE|Pinellas Park|137|27.91|-82.69
PIH|Pocatello|79|42.91|-112.60
PIK|Prestwick, South Ayrshire|295|55.50|-4.58
PIR|Pierre|86|44.38|-100.29
PIS|Poitiers/Biard|303|46.59|0.31
PIT|Pittsburgh|137|40.49|-80.23
PIU|Piura|120|-5.21|-80.62
PIX|Pico Island|255|38.55|-28.44
PIZ|Point Lay|138|69.73|-163.01
PJM|Puerto Jimenez|89|8.53|-83.30
PKB|Parkersburg (Williamstown)|137|39.35|-81.44
PKC|Petropavlovsk-Kamchatsky|209|53.17|158.45
PKE|Parkes|272|-33.13|148.24
PKR|Pokhara|211|28.20|83.98
PKU|Pekanbaru|205|0.46|101.44
PKV|Pskov|301|57.78|28.39
PKX|Beijing|237|39.50|116.41
PKY|Palangkaraya|228|-2.23|113.94
PKZ|Pakse|249|15.13|105.78
PLM|Palembang|205|-2.90|104.70
PLN|Pellston|95|45.57|-84.80
PLO|Port Lincoln|264|-34.61|135.88
PLQ|Palanga|318|55.97|21.09
PLS|Providenciales|103|21.77|-72.27
PLW|Palu|219|-0.92|119.91
PLX|Semey|177|50.35|80.23
PLZ|Gqeberha (Port Elizabeth)|23|-33.99|25.62
PMC|Puerto Montt|155|-41.44|-73.09
PMF|Parma (PR)|307|44.83|10.30
PMG|Ponta Porã|69|-22.55|-55.70
PMI|Palma de Mallorca|297|39.55|2.74
PMO|Palermo|307|38.18|13.09
PMQ|Perito Moreno|62|-46.54|-70.98
PMR|Palmerston North|333|-40.32|175.62
PMV|Isla Margarita|83|10.91|-63.97
PMW|Palmas|55|-10.29|-48.36
PMY|Puerto Madryn|57|-42.76|-65.10
PNA|Pamplona|297|42.77|-1.65
PNI|Pohnpei Island|357|6.99|158.21
PNK|Pontianak|228|-0.15|109.40
PNL|Pantelleria (TP)|307|36.82|11.97
PNP|Popondetta|358|-8.80|148.31
PNQ|Pune|212|18.58|73.92
PNR|Pointe Noire|10|-4.82|11.89
PNS|Pensacola|86|30.47|-87.19
PNT|Puerto Natales|148|-51.67|-72.53
PNY|Puducherry (Pondicherry)|212|11.97|79.81
PNZ|Petrolina|150|-9.36|-40.57
POA|Porto Alegre|157|-29.99|-51.17
POG|Port Gentil|30|-0.71|8.75
POL|Pemba|36|-12.99|40.52
POM|Port Moresby|358|-9.44|147.22
POP|Puerto Plata|156|19.76|-70.57
POR|Pori|287|61.46|21.80
POS|Port of Spain|145|10.60|-61.34
POZ|Poznań|320|52.42|16.82
PPB|Presidente Prudente|157|-22.18|-51.42
PPG|Pago Pago|355|-14.33|-170.71
PPK|Petropavl|177|54.78|69.19
PPN|Popayán|78|2.45|-76.61
PPP|Proserpine|265|-20.49|148.55
PPS|Puerto Princesa|220|9.74|118.76
PPT|Papeete|361|-17.55|-149.61
PQC|Phu Quoc Island|201|10.17|103.99
PQI|Presque Isle|137|46.69|-68.04
PQQ|Port Macquarie|272|-31.44|152.86
PRA|Parana|58|-31.79|-60.48
PRC|Prescott|143|34.65|-112.42
PRG|Prague|305|50.10|14.26
PRI|Praslin Island|327|-4.32|55.69
PRM|Portimão|293|37.15|-8.58
PRN|Prishtina|276|42.57|21.04
PSA|Pisa (PI)|307|43.68|10.39
PSC|Pasco|121|46.26|-119.12
PSD|Port Said|12|31.28|32.24
PSE|Ponce|147|18.01|-66.56
PSG|Petersburg|159|56.80|-132.95
PSM|Portsmouth|137|43.08|-70.82
PSO|Chachagüí|78|1.40|-77.29
PSP|Palm Springs|121|33.83|-116.51
PSR|Pescara|307|42.43|14.18
PSS|Posadas|58|-27.39|-55.97
PSU|Putussibau-Borneo Island|228|0.83|112.94
PSZ|Puerto Suárez|119|-18.98|-57.82
PTG|Polokwane|23|-23.85|29.46
PTH|Port Heiden|52|56.96|-158.63
PTJ|Portland Airport|270|-38.32|141.47
PTP|Pointe-à-Pitre|105|16.27|-61.53
PTU|Platinum|52|59.02|-161.83
PTY|Tocumen|141|9.07|-79.38
PUB|Pueblo|94|38.29|-104.50
PUD|Puerto Deseado|62|-47.74|-65.90
PUF|Pau/Pyrénées (Uzein)|303|43.38|-0.42
PUG|Port Augusta Airport|264|-32.51|137.72
PUJ|Punta Cana|156|18.57|-68.36
PUQ|Punta Arenas|148|-53.00|-70.85
PUS|Busan|236|35.18|128.94
PUU|Puerto Asís|78|0.51|-76.50
PUW|Pullman|121|46.74|-117.11
PUY|Pula|321|44.89|13.92
PUZ|Puerto Cabezas|124|14.05|-83.39
PVA|Providencia|78|13.36|-81.36
PVD|Providence/Warwick|137|41.73|-71.43
PVG|Shanghai (Pudong)|237|31.14|121.81
PVH|Porto Velho|146|-8.71|-63.90
PVK|Preveza|275|38.93|20.77
PVR|Puerto Vallarta|72|20.68|-105.25
PVU|Provo|94|40.22|-111.72
PWE|Apapelgino|179|69.78|170.60
PWM|Portland|137|43.65|-70.31
PWQ|Pavlodar|177|52.19|77.07
PXM|Puerto Escondido|130|15.88|-97.09
PXO|Vila Baleira|260|33.07|-16.35
PXR|Surin|187|14.87|103.50
PXU|Pleiku|201|14.00|108.02
PYJ|Yakutia|251|66.40|112.03
PYK|Karaj|243|35.78|50.83
PZB|Pietermaritzburg|23|-29.65|30.40
PZH|Fort Sandeman|210|31.36|69.46
PZI|Panzhihua (Renhe)|237|26.54|101.80
PZO|Guyana City|83|8.29|-62.76
PZU|Port Sudan|26|19.43|37.23
QBC|Bella Coola|171|52.39|-126.60
QOW|Owerri|29|5.43|7.21
QRO|Querétaro|130|20.62|-100.19
QSF|Sétif|3|36.18|5.33
QSR|Salerno|307|40.62|14.91
RAB|Kokopo|358|-4.34|152.38
RAE|Arar|233|30.91|41.14
RAH|Rafha|233|29.63|43.49
RAI|Praia|258|14.94|-23.48
RAK|Marrakesh|13|31.60|-8.04
RAO|Ribeirão Preto|157|-21.13|-47.77
RAP|Rapid City|94|44.05|-103.06
RAR|Avarua|359|-21.20|-159.81
RAS|Rasht|243|37.32|49.62
RBA|Rabat|13|34.05|-6.75
RBR|Rio Branco|153|-9.87|-67.89
RBY|Ruby|52|64.73|-155.47
RCB|Richards Bay|23|-28.74|32.09
RCH|Riohacha|78|11.53|-72.93
RDD|Redding|121|40.51|-122.29
RDM|Redmond|121|44.25|-121.15
RDO|Radom|320|51.39|21.21
RDU|Raleigh|137|35.88|-78.79
RDZ|Rodez/Marcillac|303|44.41|2.48
REC|Recife|150|-8.13|-34.92
REG|Reggio Calabria|307|38.07|15.65
REL|Rawson|57|-43.21|-65.27
REN|Orenburg|253|51.79|55.46
RER|Retalhuleu|106|14.52|-91.70
RES|Resistencia|58|-27.45|-59.06
REU|Reus|297|41.15|1.17
REX|Reynosa|127|26.01|-98.23
RFD|Chicago/Rockford|86|42.20|-89.10
RFP|Uturoa|361|-16.72|-151.47
RGA|Rio Grande|67|-53.78|-67.75
RGI|Rangiroa Airport|361|-14.95|-147.66
RGL|Rio Gallegos|62|-51.61|-69.31
RGN|Yangon|252|16.91|96.13
RGO|Hoemun-ri|229|41.43|129.65
RHD|Termas de Río Hondo|58|-27.50|-64.94
RHI|Rhinelander|86|45.63|-89.47
RHO|Rhodes|275|36.41|28.09
RIA|Santa Maria|157|-29.71|-53.69
RIB|Riberalta|119|-11.01|-66.08
RIC|Richmond|137|37.51|-77.32
RIS|Rishiri|245|45.24|141.19
RIW|Riverton|94|43.06|-108.46
RIX|Riga|306|56.92|23.97
RIY|Mukalla(Riyan)|176|14.66|49.38
RJA|Madhurapudi|212|17.11|81.81
RJH|Rajshahi|196|24.44|88.62
RJK|Rijeka(Omišalj)|321|45.22|14.57
RJL|Logroño|297|42.46|-2.32
RJN|Rafsanjan|243|30.30|56.05
RKD|Rockland|137|44.06|-69.10
RKE|Roskilde|283|55.59|12.13
RKS|Rock Springs|94|41.59|-109.07
RKT|Ras Al Khaimah|198|25.61|55.94
RKV|Reykjavík|261|64.13|-21.94
RLG|Laage|277|53.92|12.28
RLK|Bayannur|237|40.93|107.74
RMA|Roma|265|-26.55|148.77
RMF|Marsa Alam|12|25.56|34.59
RMI|Rimini (RN)|307|44.02|12.61
RML|Colombo|194|6.82|79.89
RMO|Chişinău|282|46.93|28.93
RMQ|Taichung (Qingshui)|240|24.26|120.62
RMU|Corvera|297|37.80|-1.12
RNB|Ronneby|313|56.27|15.27
RNJ|Yoron|245|27.04|128.40
RNN|Rønne|283|55.06|14.76
RNO|Reno|121|39.50|-119.77
RNS|Saint-Jacques-de-la-Lande, Ille-et-Vilaine|303|48.07|-1.73
ROA|Roanoke|137|37.33|-79.98
ROB|Monrovia|40|6.23|-10.36
ROC|Rochester|137|43.12|-77.67
ROI|Roi Et|187|16.12|103.77
ROK|Rockhampton|265|-23.38|150.48
ROO|Rondonópolis|90|-16.58|-54.72
ROP|Rota Island|360|14.17|145.24
ROR|Babelthuap Island|356|7.37|134.54
ROS|Rosario|58|-32.90|-60.78
ROT|Rotorua|333|-38.11|176.32
ROW|Roswell|94|33.30|-104.53
RPR|Raipur|212|21.18|81.74
RQA|Ruoqiang Town|237|38.97|88.01
RRG|Port Mathurin|329|-19.76|63.36
RRS|Røros|302|62.58|11.34
RSA|Santa Rosa|63|-36.59|-64.28
RSD|Rock Sound|136|24.89|-76.18
RSI|Hanak|233|25.63|37.09
RST|Rochester|86|43.91|-92.50
RSU|Yeosu|236|34.84|127.62
RSW|Fort Myers|137|26.53|-81.75
RTB|Coxen Hole|166|16.32|-86.52
RTM|Rotterdam|273|51.96|4.44
RUA|Arua|25|3.05|30.91
RUH|Riyadh|233|24.96|46.70
RUN|Sainte-Marie|331|-20.89|55.52
RUR|Rurutu Airport|361|-22.43|-151.36
RUT|Rutland|137|43.53|-72.95
RVK|Rørvik|302|64.84|11.15
RVN|Rovaniemi|287|66.56|25.83
RVY|Rivera/Santana do Livramento|134|-30.97|-55.48
RXS|Roxas City|220|11.60|122.75
RYK|Rahim Yar Khan|210|28.38|70.28
RZE|Jasionka|320|50.11|22.02
RZR|Ramsar|243|36.91|50.69
RZV|Rize|289|41.18|40.85
SAB|Zion's Hill|118|17.65|-63.22
SAF|Santa Fe|94|35.62|-106.09
SAG|Kakadi|212|19.69|74.37
SAH|Sanaa|176|15.48|44.22
SAI|Siem Reap|227|13.37|104.22
SAL|San Salvador (San Luis Talpa)|98|13.44|-89.06
SAN|San Diego|121|32.73|-117.19
SAP|San Pedro Sula|166|15.45|-87.92
SAQ|Andros Island|136|25.05|-78.05
SAT|San Antonio|86|29.53|-98.47
SAV|Savannah|137|32.13|-81.20
SAW|Pendik, Istanbul|289|40.90|29.31
SBA|Santa Barbara|121|34.43|-119.84
SBD|San Bernardino|121|34.10|-117.24
SBH|Gustavia|160|17.90|-62.84
SBN|South Bend|112|41.71|-86.32
SBP|San Luis Obispo|121|35.24|-120.64
SBT|Sabetta|253|71.22|72.05
SBW|Sibu|215|2.26|111.99
SBY|Salisbury|137|38.34|-75.51
SBZ|Sibiu|280|45.79|24.09
SCC|Deadhorse|52|70.19|-148.46
SCE|State College|137|40.85|-77.85
SCK|Stockton|121|37.89|-121.24
SCL|Santiago|155|-33.39|-70.79
SCN|Saarbrücken|277|49.21|7.11
SCO|Aktau|180|43.86|51.09
SCQ|Santiago de Compostela|297|42.90|-8.42
SCR|Malung-Sälen|313|61.17|12.83
SCT|Mori|176|12.63|53.91
SCU|Santiago|110|19.97|-75.84
SCV|Suceava|280|47.69|26.35
SCW|Syktyvkar|301|61.65|50.85
SDD|Lubango|32|-14.92|13.58
SDE|Santiago del Estero|58|-27.77|-64.31
SDF|Louisville|117|38.17|-85.74
SDG|Sanandaj Airport|243|35.25|47.01
SDJ|Natori|245|38.14|140.92
SDK|Sandakan|215|5.90|118.06
SDL|Sundsvall/ Härnösand|313|62.53|17.44
SDP|Sand Point|52|55.31|-160.52
SDQ|Santo Domingo|156|18.43|-69.67
SDR|Santander|297|43.43|-3.82
SDS|Sado|245|38.06|138.41
SDU|Rio de Janeiro|157|-22.91|-43.16
SDY|Sidney|94|47.71|-104.19
SEA|Seattle|121|47.45|-122.31
SEB|Sabha|48|26.99|14.47
SEN|Southend-on-Sea, Essex|295|51.57|0.69
SEZ|Victoria|327|-4.67|55.52
SFA|Sfax|49|34.72|10.69
SFB|Orlando|137|28.77|-81.23
SFG|Grand Case|122|18.10|-63.05
SFJ|Kangerlussuaq|140|67.01|-50.72
SFN|Santa Fe|58|-31.71|-60.81
SFO|San Francisco|121|37.62|-122.38
SFS|Olongapo|220|14.79|120.27
SFT|Skellefteå|313|64.62|21.08
SGC|Surgut|253|61.34|73.41
SGD|Sønderborg|283|54.96|9.79
SGF|Springfield|86|37.25|-93.39
SGN|Ho Chi Minh City|201|10.82|106.65
SGU|St George|94|37.04|-113.51
SHA|Shanghai (Minhang)|237|31.20|121.33
SHB|Nakashibetsu|245|43.58|144.96
SHD|Weyers Cave|137|38.26|-78.90
SHE|Shenyang|237|41.64|123.48
SHI|Miyakojima|245|24.83|125.14
SHJ|Sharjah|198|25.33|55.52
SHL|Shillong|212|25.70|91.98
SHM|Shirahama|245|33.66|135.36
SHO|Mpaka|38|-26.36|31.72
SHR|Sheridan|94|44.77|-106.98
SHS|Jingzhou (Shashi)|237|30.29|112.45
SHV|Shreveport|86|32.44|-93.83
SHW|Sharurah|233|17.47|47.12
SID|Espargos|258|16.74|-22.95
SIG|San Juan|147|18.46|-66.10
SIN|Singapore|238|1.36|103.99
SIS|Sishen|23|-27.65|23.00
SIT|Sitka|159|57.05|-135.36
SJC|San Jose|121|37.36|-121.93
SJD|San José del Cabo|128|23.15|-109.72
SJE|San José Del Guaviare|78|2.58|-72.64
SJI|San Jose|220|12.36|121.05
SJJ|Sarajevo|309|43.82|18.33
SJK|São José Dos Campos|157|-23.23|-45.86
SJL|São Gabriel da Cachoeira|125|-0.15|-66.99
SJO|San José (Alajuela)|89|9.99|-84.21
SJP|São José do Rio Preto|157|-20.82|-49.41
SJT|San Angelo|86|31.36|-100.50
SJU|San Juan|147|18.44|-66.00
SJW|Shijiazhuang|237|38.28|114.70
SJZ|Velas|255|38.67|-28.18
SKB|Basseterre|162|17.31|-62.72
SKD|Samarkand|235|39.70|66.98
SKG|Thessaloniki|275|40.52|22.97
SKN|Hadsel|302|68.58|15.03
SKO|Sokoto|29|12.92|5.21
SKP|Ilinden|311|41.96|21.62
SKT|Sialkot|210|32.54|74.36
SKX|Saransk|301|54.13|45.21
SKZ|Sukkur|210|27.72|68.79
SLA|Salta|63|-24.86|-65.49
SLC|Salt Lake City|94|40.79|-111.98
SLD|Sliač|278|48.64|19.13
SLE|Salem|121|44.91|-123.00
SLK|Saranac Lake|137|44.39|-74.20
SLL|Salalah|221|17.04|54.09
SLM|Salamanca|297|40.95|-5.50
SLN|Salina|86|38.79|-97.65
SLP|San Luis Potosí|130|22.26|-100.94
SLU|Castries|163|14.02|-60.99
SLW|Saltillo|133|25.54|-100.93
SLY|Salekhard|253|66.59|66.61
SLZ|São Luís|100|-2.59|-44.24
SMA|Vila do Porto|255|36.97|-25.17
SMF|Sacramento|121|38.70|-121.59
SMI|Samos Island|275|37.69|26.91
SML|Stella Maris|136|23.58|-75.27
SMN|Salmon|79|45.12|-113.88
SMR|Santa Marta|78|11.12|-74.23
SMS|Vohilava|323|-17.09|49.82
SMW|Smara|19|26.73|-11.68
SMX|Santa Maria|121|34.90|-120.46
SNA|Santa Ana|121|33.68|-117.87
SNB|Milikapiti|267|-11.42|130.65
SNC|Salinas/La Libertad|107|-2.21|-80.99
SNE|Preguiça|258|16.59|-24.28
SNN|Shannon|284|52.70|-8.92
SNO|Sakon Nakhon Airport|187|17.20|104.12
SNP|St Paul Island|138|57.17|-170.22
SNU|Santa Clara|110|22.49|-79.94
SNV|Santa Elena de Uairén|83|4.55|-61.15
SNW|Thandwe|252|18.46|94.30
SOB|Sármellék|281|46.69|17.16
SOC|Surakarta|205|-7.52|110.76
SOF|Sofia|312|42.70|23.42
SOJ|Sørkjosen|302|69.79|20.96
SOM|El Tigre|83|8.95|-64.15
SON|Luganville|338|-15.51|167.22
SOQ|Sorong|206|-0.89|131.29
SOU|Southampton|295|50.95|-1.36
SOW|Show Low|143|34.26|-110.01
SPC|Sta Cruz de la Palma, La Palma Island|257|28.63|-17.76
SPD|Saidpur|196|25.76|88.91
SPI|Springfield|86|39.84|-89.68
SPN|I Fadang, Saipan|360|15.12|145.73
SPP|Menongue|32|-14.66|17.72
SPS|Wichita Falls|86|33.99|-98.49
SPU|Split|321|43.54|16.30
SPX|Al Jiza|12|30.11|30.90
SPY|San Pedro Airport|0|4.75|-6.66
SQD|Shangrao (Hengfeng)|120|28.38|117.96
SQG|Sintang|228|-0.05|111.46
SQJ|Sanming (Sha)|237|26.43|117.83
SQL|San Carlos|121|37.51|-122.25
SRE|Sucre|119|-19.25|-65.15
SRG|Semarang|205|-6.97|110.37
SRP|Leirvik|302|59.79|5.34
SRQ|Sarasota/Bradenton|137|27.39|-82.55
SRT|Soroti|25|1.73|33.62
SRY|Sari|243|36.64|53.19
SRZ|Santa Cruz|119|-17.81|-63.17
SSA|Salvador|71|-12.91|-38.32
SSG|Malabo|35|3.76|8.71
SSH|Sharm El Sheikh|12|27.98|34.39
SSJ|Alstahaug|302|65.96|12.47
SST|Santa Teresita|56|-36.54|-56.72
SSY|Mbanza Congo|32|-6.27|14.25
STC|Saint Cloud|86|45.55|-94.06
STD|Santo Domingo|83|7.57|-72.04
STG|St George|138|56.58|-169.66
STI|Santiago|156|19.40|-70.60
STL|St Louis|86|38.75|-90.37
STM|Santarém|154|-2.42|-54.79
STN|London, Essex|295|51.88|0.23
STR|Stuttgart|277|48.69|9.22
STS|Santa Rosa|121|38.51|-122.81
STT|Charlotte Amalie|164|18.34|-64.97
STV|Surat|212|21.12|72.74
STW|Stavropol|301|45.11|42.11
STX|Christiansted|164|17.70|-64.80
SUB|Surabaya|205|-7.38|112.79
SUF|Lamezia Terme (CZ)|307|38.91|16.25
SUG|Surigao City|220|9.76|125.48
SUI|Sukhumi|242|42.86|41.13
SUJ|Satu Mare|280|47.70|22.89
SUN|Hailey|79|43.50|-114.30
SUV|Nausori|339|-18.04|178.56
SUX|Sioux City|86|42.40|-96.38
SVA|Savoonga|138|63.69|-170.49
SVB|Sambava|323|-14.28|50.17
SVC|Silver City|94|32.64|-108.15
SVD|Kingstown|165|13.16|-61.15
SVG|Stavanger|302|58.88|5.64
SVI|San Vicente Del Caguán|78|2.15|-74.77
SVJ|Svolvær|302|68.24|14.67
SVL|Savonlinna|287|61.94|28.95
SVO|Moscow|301|55.98|37.39
SVQ|Seville|297|37.42|-5.89
SVX|Yekaterinburg|253|56.74|60.80
SVZ|San Antonio del Tachira|78|7.84|-72.44
SWA|Jieyang (Rongcheng)|237|23.55|116.50
SWF|Newburgh|137|41.50|-74.11
SWO|Stillwater|86|36.16|-97.09
SXB|Strasbourg|303|48.54|7.63
SXM|Sint Maarten|122|18.04|-63.11
SXR|Srinagar|212|33.99|74.77
SYD|Sydney (Mascot)|272|-33.95|151.18
SYO|Shonai|245|38.81|139.79
SYQ|San Jose|89|9.96|-84.14
SYR|Syracuse|137|43.11|-76.11
SYS|Saskylakh|251|71.93|114.08
SYX|Sanya (Tianya)|237|18.30|109.41
SYY|Stornoway, Western Isles|295|58.22|-6.33
SYZ|Shiraz|243|29.54|52.59
SZA|Soyo|32|-6.14|12.37
SZB|Subang|214|3.13|101.55
SZF|Samsun|289|41.25|36.57
SZG|Salzburg|277|47.79|13.00
SZH|Shuozhou|237|39.27|112.69
SZK|Skukuza|23|-24.96|31.59
SZX|Shenzhen|237|22.64|113.80
SZY|Szymany|320|53.48|20.94
SZZ|Szczecin(Glewice)|320|53.58|14.90
TAB|Scarborough|145|11.15|-60.83
TAC|Tacloban City|220|11.23|125.03
TAE|Daegu|236|35.89|128.66
TAG|Panglao|220|9.57|123.77
TAH|Tanna Island|338|-19.46|169.22
TAI|Taiz|176|13.69|44.14
TAK|Takamatsu|245|34.21|134.02
TAM|Ciudad Madero|133|22.29|-97.87
TAO|Qingdao (Jiaozhou)|237|36.36|120.09
TAP|Tapachula|130|14.79|-92.37
TAS|Tashkent|241|41.26|69.28
TAT|Poprad|278|49.07|20.24
TAY|Tartu|314|58.31|26.69
TAZ|Daşoguz|182|41.76|59.84
TBB|Tuy Hoa|201|13.05|109.33
TBH|Tablas Island|220|12.31|122.08
TBI|Cat Island|136|24.32|-75.45
TBJ|Tabarka|49|36.98|8.88
TBN|Fort Leonard Wood|86|37.74|-92.14
TBP|Tumbes|120|-3.55|-80.38
TBS|Tbilisi|242|41.67|44.95
TBT|Tabatinga|78|-4.26|-69.94
TBU|Nuku'alofa|363|-21.24|-175.15
TBZ|Tabriz|243|38.13|46.24
TCA|Tennant Creek|267|-19.63|134.18
TCB|Treasure Cay|136|26.75|-77.39
TCO|Tumaco|78|1.81|-78.75
TCP|Taba|12|29.59|34.78
TCQ|Tacna|120|-18.05|-70.28
TCZ|Baoshan (Tengchong)|237|24.94|98.49
TDD|Trinidad|119|-14.82|-64.92
TDK|Taldykorgan|177|45.12|78.44
TDX|Laem Ngop|187|12.27|102.32
TEB|Teterboro|137|40.85|-74.06
TEE|Tébessi|3|35.43|8.12
TEN|Tongren (Daxing)|237|27.88|109.31
TEQ|Çorlu|289|41.14|27.92
TER|Praia da Vitória|255|38.76|-27.09
TET|Tete|36|-16.10|33.64
TEX|Telluride|94|37.95|-107.91
TEZ|Tezpur Airport|212|26.71|92.78
TFF|Tefé|125|-3.38|-64.72
TFN|Tenerife|257|28.48|-16.34
TFS|Tenerife|257|28.04|-16.57
TFU|Chengdu (Jianyang)|237|30.31|104.44
TGD|Podgorica|304|42.36|19.25
TGG|Kuala Terengganu|214|5.38|103.10
TGJ|Tiga|354|-21.10|167.80
TGM|Recea|280|46.47|24.41
TGO|Tongliao|237|43.56|122.20
TGR|Touggourt|3|33.07|6.09
TGT|Tanga|16|-5.09|39.07
TGU|Tegucigalpa|166|14.06|-87.22
TGZ|Tuxtla Gutiérrez|130|16.56|-93.03
THE|Teresina|100|-5.06|-42.82
THG|Biloela|265|-24.49|150.58
THL|Tachileik|252|20.48|99.94
THN|Trollhättan|313|58.32|12.35
THQ|Tianshui (Maiji)|237|34.56|105.86
THR|Tehran|243|35.69|51.31
THS|Sukhothai Airport|187|17.24|99.82
TIA|Rinas|315|41.41|19.72
TIF|Taif|233|21.48|40.54
TIH|Tuherahera|361|-15.12|-148.23
TIJ|Tijuana|121|32.54|-116.97
TIM|Timika|206|-4.53|136.89
TIN|Tindouf|3|27.70|-8.17
TIQ|Tinian Island|360|15.00|145.62
TIR|Tirupati|212|13.63|79.54
TIU|Timaru Airport|333|-44.30|171.23
TIV|Tivat|304|42.40|18.72
TIW|Tacoma|121|47.27|-122.58
TJA|Tarija|119|-21.56|-64.70
TJG|Tanta-Tabalong|219|-2.22|115.44
TJH|Toyooka|245|35.51|134.79
TJK|Tokat|289|40.32|36.39
TJM|Tyumen|253|57.18|65.33
TJU|Kulob|199|37.99|69.81
TKD|Sekondi-Takoradi|1|4.90|-1.77
TKF|Truckee|121|39.32|-120.14
TKG|Bandar Lampung|205|-5.25|105.18
TKK|Weno Island|336|7.46|151.84
TKN|Amagi|245|27.84|128.88
TKP|Takapoto Airport|361|-14.71|-145.25
TKS|Tokushima|245|34.13|134.61
TKU|Turku|287|60.51|22.26
TKX|Takaroa Airport|361|-14.46|-145.02
TLC|Toluca|130|19.34|-99.57
TLE|Toliara|323|-23.38|43.73
TLH|Tallahassee|137|30.40|-84.35
TLL|Tallinn|314|59.41|24.83
TLM|Zenata|3|35.01|-1.46
TLN|Hyères, Var|303|43.10|6.15
TLQ|Turpan|237|43.03|89.10
TLS|Toulouse/Blagnac|303|43.63|1.36
TLV|Tel Aviv|207|32.01|34.89
TME|Tame|78|6.45|-71.76
TMH|Tanah Merah|206|-6.10|140.30
TMJ|Termez|235|37.29|67.31
TML|Tamale|1|9.55|-0.87
TMM|Toamasina|323|-18.11|49.39
TMP|Tampere / Pirkkala|287|61.41|23.60
TMR|Tamanrasset|3|22.81|5.45
TMS|São Tomé|47|0.38|6.71
TMT|Oriximiná|154|-1.49|-56.40
TMW|Tamworth|272|-31.08|150.85
TMX|Timimoun|3|29.24|0.28
TNA|Jinan (Licheng)|237|36.86|117.22
TND|Trinidad|110|21.79|-80.00
TNE|Tanegashima|245|30.61|130.99
TNG|Tangier|13|35.73|-5.92
TNH|Tonghua|237|42.05|125.73
TNJ|Tanjung Pinang-Bintan Island|205|0.92|104.53
TNN|Tainan (Rende)|240|22.95|120.21
TNR|Antananarivo|323|-18.80|47.48
TOD|Tioman Island|214|2.82|104.16
TOE|Tozeur|49|33.94|8.11
TOF|Tomsk|246|56.38|85.21
TOL|Toledo|137|41.59|-83.81
TOM|Timbuktu|5|16.73|-3.01
TOS|Tromsø|302|69.68|18.92
TOU|Touho|354|-20.79|165.26
TOY|Toyama|245|36.65|137.19
TPA|Tampa|137|27.98|-82.53
TPE|Taoyuan|240|25.08|121.23
TPJ|Taplejung|211|27.35|87.70
TPP|Tarapoto|120|-6.51|-76.37
TPQ|Tepic|128|21.42|-104.84
TPS|Trapani (TP)|307|37.91|12.49
TQO|Tulum|82|20.17|-87.66
TRA|Tarama|245|24.65|124.68
TRC|Torreón|133|25.56|-103.40
TRD|Trondheim|302|63.46|10.92
TRE|Balemartine, Argyll and Bute|295|56.50|-6.87
TRF|Sandefjord(Torp)|302|59.19|10.26
TRG|Tauranga|333|-37.67|176.20
TRI|Blountville|137|36.48|-82.41
TRK|Tarakan|219|3.33|117.56
TRN|Caselle Torinese (TO)|307|45.20|7.65
TRR|Trincomalee|194|8.54|81.18
TRS|Ronchi dei Legionari/Trieste|307|45.83|13.47
TRU|Trujillo|120|-8.08|-79.11
TRV|Thiruvananthapuram|212|8.48|76.92
TRW|South Tarawa|362|1.38|173.15
TRZ|Tiruchirappalli|212|10.76|78.72
TSA|Taipei (Songshan)|240|25.07|121.55
TSF|Treviso (TV)|307|45.65|12.19
TSJ|Tsushima|245|34.28|129.33
TSM|Taos|94|36.45|-105.68
TSN|Tianjin|237|39.12|117.35
TSR|Timişoara|280|45.81|21.34
TST|Trang|187|7.51|99.62
TSV|Townsville|265|-19.25|146.77
TTA|Tan Tan|13|28.45|-11.16
TTE|Ternate|206|0.83|127.38
TTJ|Tottori|245|35.53|134.17
TTN|Ewing Township|137|40.28|-74.81
TTT|Taitung City|240|22.75|121.10
TTU|Tétouan|13|35.59|-5.32
TUA|Tulcán|107|0.81|-77.71
TUB|Tubuai Airport|361|-23.37|-149.52
TUC|San Miguel de Tucumán|66|-26.84|-65.10
TUF|Tours, Indre-et-Loire|303|47.43|0.73
TUG|Tuguegarao City|220|17.64|121.73
TUI|Turaif|233|31.69|38.73
TUK|Turbat|210|25.98|63.03
TUL|Tulsa|86|36.20|-95.89
TUN|Tunis|49|36.85|10.23
TUO|Taupo|333|-38.74|176.08
TUP|Tupelo|86|34.27|-88.77
TUR|Tucuruí|74|-3.79|-49.72
TUS|Tucson|143|32.12|-110.94
TUU|Tabuk|233|28.37|36.62
TVC|Traverse City|95|44.74|-85.58
TVF|Thief River Falls|86|48.07|-96.18
TVY|Dawei|252|14.10|98.20
TWF|Twin Falls|79|42.48|-114.49
TWU|Tawau|215|4.31|118.12
TXK|Texarkana|86|33.45|-93.99
TXN|Huangshan|237|29.73|118.26
TYF|Torsby|313|60.16|12.99
TYL|Talara|120|-4.58|-81.25
TYN|Taiyuan|237|37.75|112.63
TYR|Tyler|86|32.35|-95.40
TYS|Knoxville/Maryville|137|35.81|-83.99
TZL|Dubrave Gornje|309|44.46|18.72
TZX|Trabzon|289|41.00|39.79
UAI|Suai|197|-9.30|125.29
UAQ|San Juan|64|-31.57|-68.42
UAR|Bouarfa|13|32.51|-1.98
UBA|Uberaba|157|-19.77|-47.96
UBJ|Ube|245|33.93|131.28
UBN|Ulaanbaatar (Sergelen)|247|47.65|106.82
UBP|Ubon Ratchathani|187|15.25|104.87
UCB|Ulanqab|237|41.13|113.11
UCT|Ukhta|301|63.57|53.80
UDI|Uberlândia|157|-18.88|-48.23
UDR|Udaipur|212|24.62|73.90
UEL|Quelimane|36|-17.86|36.87
UEO|Kumejima|245|26.36|126.71
UET|Quetta|210|30.25|66.94
UFA|Ufa|253|54.56|55.87
UGA|Bulgan|247|48.85|103.48
UGC|Urgench|235|41.58|60.64
UIB|Quibdó|78|5.69|-76.64
UIH|Quy Nohn|201|13.96|109.04
UIN|Quincy|86|39.94|-91.19
UIO|Quito|107|-0.13|-78.35
UKB|Kobe|245|34.63|135.22
UKK|Ust-Kamenogorsk (Oskemen)|177|50.04|82.50
UKX|Ust-Kut|204|56.86|105.73
ULG|Ölgii|203|48.99|89.92
ULH|Al-Ula|233|26.48|38.12
ULK|Lensk|251|60.72|114.83
ULO|Ulaangom|203|50.07|91.94
ULP|Quilpie Airport|265|-26.61|144.25
ULU|Gulu|25|2.81|32.27
ULV|Ulyanovsk|316|54.27|48.23
ULY|Cherdakly|316|54.40|48.80
UME|Umeå|313|63.79|20.28
UNI|Union Island|165|12.60|-61.41
UNK|Unalakleet|52|63.89|-160.80
UNN|Ranong|187|9.78|98.59
UPG|Makassar|219|-5.08|119.55
UPN|Uruapan|130|19.40|-102.04
URA|Uralsk|226|51.15|51.54
URC|Ürümqi|237|43.91|87.48
URE|Kuressaare|314|58.23|22.51
URG|Uruguaiana|157|-29.78|-57.04
URJ|Uray|253|60.10|64.83
URT|Surat Thani|187|9.13|99.14
URY|Gurayat|233|31.41|37.28
USA|Concord|137|35.39|-80.71
USH|Ushuaia|67|-54.84|-68.30
USK|Usinsk|301|66.00|57.37
USM|Na Thon (Ko Samui Island)|187|9.55|100.06
USN|Ulsan|236|35.59|129.35
USR|Ust-Nera|248|64.55|143.12
UST|St Augustine|137|29.96|-81.34
USU|Coron|220|12.12|120.10
UTH|Udon Thani|187|17.39|102.79
UTN|Upington|23|-28.40|21.26
UTO|Utopia Creek|52|65.99|-153.70
UTP|Rayong|187|12.68|101.00
UTT|Mthatha|23|-31.55|28.67
UUA|Bugulma|301|54.64|52.80
UUD|Ulan Ude|204|51.81|107.44
UUS|Yuzhno-Sakhalinsk|234|46.89|142.72
UVE|Ouvéa|354|-20.64|166.57
UVF|Vieux Fort|163|13.73|-60.95
UYL|Nyala|26|12.05|24.96
UYN|Yulin|237|38.36|109.59
UYU|Quijarro|119|-20.44|-66.86
VAA|Vaasa|287|63.05|21.76
VAI|Vanimo|358|-2.69|141.30
VAM|Maamigili|328|3.47|72.83
VAN|Van|289|38.47|43.33
VAR|Varna|312|43.23|27.83
VAS|Sivas|289|39.81|36.90
VAV|Vava'u Island|363|-18.59|-173.96
VAW|Vardø|302|70.36|31.04
VBS|Montichiari (BS)|307|45.43|10.33
VBY|Visby|313|57.66|18.35
VCA|Can Tho|201|10.08|105.71
VCE|Venezia (VE)|307|45.51|12.35
VCP|Campinas|157|-23.01|-47.13
VCS|Con Dao|201|8.73|106.63
VCT|Victoria|86|28.85|-96.92
VDC|Vitória da Conquista|71|-14.91|-40.91
VDE|El Hierro Island|257|27.81|-17.89
VDH|Dong Hoi|187|17.52|106.59
VDM|Viedma / Carmen de Patagones|63|-40.87|-63.00
VDO|Van Don|187|21.12|107.42
VDS|Vadsø|302|70.07|29.84
VDZ|Valdez|52|61.13|-146.25
VEL|Vernal|94|40.44|-109.51
VER|Veracruz|130|19.14|-96.19
VFA|Victoria Falls|22|-18.10|25.84
VGA|Vijayawada|212|16.53|80.80
VGO|Vigo|297|42.23|-8.63
VHM|Vilhelmina|313|64.58|16.83
VIE|Vienna|317|48.11|16.57
VIG|El Vigía|83|8.62|-71.67
VII|Vinh|187|18.74|105.67
VIJ|Spanish Town|170|18.45|-64.43
VIL|Dakhla|19|23.72|-15.93
VIT|Alava|297|42.88|-2.72
VIX|Vitória|157|-20.26|-40.28
VKG|Rach Gia|201|9.96|105.13
VKO|Moscow|301|55.59|37.26
VKT|Vorkuta|301|67.49|63.99
VLC|Valencia|297|39.49|-0.48
VLD|Valdosta|137|30.78|-83.28
VLI|Port Vila|338|-17.70|168.32
VLL|Valladolid|297|41.71|-4.85
VLN|Valencia|83|10.15|-67.93
VLV|Valera|83|9.34|-70.58
VMU|Baimuru|358|-7.50|144.82
VNO|Vilnius|318|54.63|25.29
VNS|Varanasi|212|25.45|82.86
VNX|Vilanculo|36|-22.02|35.31
VOG|Volgograd|319|48.78|44.34
VOL|Nea Anchialos|275|39.22|22.79
VOZ|Voronezh|301|51.81|39.23
VPE|Ngiva|32|-17.04|15.68
VPN|Vopnafjörður|261|65.72|-14.85
VPS|Valparaiso|86|30.48|-86.52
VPY|Chimoio|36|-19.15|33.43
VQS|Vieques|147|18.13|-65.49
VRA|Matanzas|110|23.03|-81.44
VRB|Vero Beach|137|27.66|-80.42
VRC|Virac|220|13.58|124.21
VRL|Vila Real|293|41.27|-7.72
VRN|Caselle (VR)|307|45.39|10.89
VSA|Villahermosa|130|17.99|-92.82
VSE|Viseu|293|40.73|-7.89
VST|Stockholm / Västerås|313|59.59|16.63
VTE|Vientiane|249|17.99|102.57
VTU|Las Tunas|110|20.99|-76.94
VTZ|Visakhapatnam|212|17.97|83.50
VUP|Valledupar|78|10.44|-73.25
VUS|Velikiy Ustyug|301|60.79|46.26
VVC|Villavicencio|78|4.17|-73.61
VVI|Santa Cruz|119|-17.64|-63.14
VVO|Artyom|250|43.40|132.15
VVZ|Illizi|3|26.72|8.62
VXC|Lichinga|36|-13.27|35.27
VXE|São Pedro|258|16.83|-25.06
VXO|Växjö|313|56.93|14.73
VYI|Vilyuisk|251|63.76|121.69
WAE|Wadi Al Dawasir|233|20.50|45.20
WAG|Wanganui|333|-39.96|175.02
WAW|Warsaw|320|52.17|20.97
WBM|Wapenamanda|358|-5.64|143.89
WDH|Windhoek|50|-22.48|17.47
WEF|Weifang (Kuiwen)|237|36.65|119.12
WEH|Weihai|237|37.19|122.23
WEI|Weipa|265|-12.68|141.92
WGA|Forest Hill|272|-35.16|147.47
WGE|Walgett Airport|272|-30.03|148.13
WHA|Wuhu|237|31.10|118.67
WHK|Whakatāne|333|-37.92|176.92
WIC|Wick|295|58.46|-3.09
WIL|Nairobi|41|-1.32|36.81
WIN|Winton Airport|265|-22.36|143.09
WJR|Wajir|41|1.73|40.09
WJU|Wonju|236|37.44|127.96
WKA|Wanaka|333|-44.72|169.25
WKJ|Wakkanai|245|45.40|141.80
WLG|Wellington|333|-41.33|174.81
WLS|Wallis Island|365|-13.24|-176.20
WMI|Nowy Dwór Mazowiecki|320|52.45|20.65
WMN|Maroantsetra|323|-15.44|49.69
WMT|Zunyi|237|27.96|106.44
WMX|Wamena|206|-4.10|138.95
WNP|Naga|220|13.58|123.27
WNR|Windorah|265|-25.41|142.67
WNS|Nawabashah|210|26.22|68.39
WNZ|Wenzhou (Longwan)|237|27.91|120.85
WPU|Puerto Williams|67|-54.93|-67.63
WRE|Whangarei|333|-35.77|174.36
WRG|Wrangell|159|56.48|-132.37
WRO|Wrocław|320|51.10|16.88
WSI|Sydney|272|-33.88|150.71
WST|Westerly|137|41.35|-71.80
WSZ|Westport|333|-41.74|171.58
WTB|Toowoomba|265|-27.56|151.79
WUA|Wuhai|237|39.79|106.80
WUH|Wuhan (Huangpi)|237|30.77|114.21
WUN|Wiluna Airport|271|-26.63|120.22
WUS|Wuyishan|237|27.70|118.00
WUU|Wau|24|7.73|27.98
WUX|Wuxi|237|31.50|120.43
WUZ|Tangbu|237|23.40|111.09
WVB|Walvis Bay(Rooikop)|50|-22.98|14.65
WWK|Wewak|358|-3.58|143.67
WYA|Whyalla|264|-33.06|137.51
WYS|West Yellowstone|94|44.69|-111.12
XAI|Xinyang|237|32.54|114.08
XAP|Chapecó|157|-27.13|-52.66
XBJ|Birjand|243|32.90|59.28
XCH|Flying Fish Cove|324|-10.45|105.69
XCR|Chalons en Champagne|303|48.77|4.21
XFN|Xiangyang (Xiangzhou)|237|32.15|112.29
XIC|Liangshan (Xichang)|237|27.99|102.18
XIL|Xilinhot|237|43.92|115.96
XIY|Xi'an|237|34.44|108.76
XKS|Kasabonika|173|53.52|-88.64
XMH|Manihi Airport|361|-14.44|-146.07
XMN|Xiamen|237|24.54|118.13
XMS|Macas|107|-2.30|-78.12
XNA|Fayetteville/Springdale/Rogers|86|36.28|-94.31
XNN|Haidong (Huzhu Tu Autonomous County)|237|36.53|102.04
XPL|Palmerola|166|14.38|-87.62
XQP|Quepos|89|9.44|-84.13
XRY|Jerez de la Frontera|297|36.74|-6.06
XSC|South Caicos|103|21.52|-71.53
XSP|Seletar|214|1.42|103.87
XTG|Thargomindah|265|-27.99|143.81
XUZ|Xuzhou|237|34.06|117.56
XWA|Williston|86|48.26|-103.75
YAA|Anahim Lake|171|52.45|-125.30
YAG|Fort Frances|173|48.66|-93.44
YAK|Yakutat|174|59.51|-139.66
YAM|Sault Ste Marie|95|46.48|-84.51
YAP|Yap Island|336|9.50|138.08
YAY|St. Anthony|161|51.39|-56.08
YAZ|Tofino|171|49.08|-125.78
YBC|Baie-Comeau|169|49.13|-68.20
YBG|Saguenay|169|48.33|-70.99
YBK|Baker Lake|149|64.30|-96.08
YBL|Campbell River|171|49.95|-125.27
YBP|Yibin (Cuiping)|237|28.86|104.53
YBR|Brandon|173|49.91|-99.95
YBX|Blanc-Sablon|76|51.44|-57.19
YBY|Bonnyville|97|54.30|-110.74
YCB|Cambridge Bay|80|69.11|-105.14
YCD|Nanaimo|171|49.05|-123.87
YCG|Castlegar|171|49.30|-117.63
YCM|Niagara-on-the-Lake|169|43.19|-79.17
YCU|Yuncheng (Yanhu)|237|35.12|111.03
YDA|Dawson City|92|64.04|-139.13
YDF|Deer Lake|161|49.21|-57.40
YDN|Dauphin|173|51.10|-100.05
YEG|Edmonton|97|53.31|-113.58
YEI|Yenişehir|289|40.26|29.56
YEV|Inuvik|113|68.30|-133.48
YFB|Iqaluit|114|63.76|-68.56
YFC|Fredericton|132|45.87|-66.53
YFS|Fort Simpson|113|61.76|-121.24
YGJ|Yonago|245|35.49|133.24
YGL|La Grande Rivière|169|53.63|-77.70
YGP|Gaspé|169|48.77|-64.48
YGR|Les Îles-de-la-Madeleine|109|47.43|-61.78
YGV|Havre-Saint-Pierre|169|50.28|-63.61
YGW|Kuujjuarapik|114|55.28|-77.77
YHM|Hamilton|169|43.17|-79.93
YHU|Montréal|169|45.52|-73.42
YHY|Hay River|97|60.84|-115.78
YHZ|Halifax|109|44.88|-63.51
YIA|Yogyakarta|205|-7.91|110.06
YIE|Arxan|237|47.31|119.91
YIF|St-Augustin|76|51.21|-58.66
YIH|Yichang (Xiaoting)|237|30.55|111.48
YIN|Ili (Yining / Ghulja)|237|43.96|81.33
YIV|Island Lake|173|53.86|-94.65
YIW|Yiwu/Jinhua|237|29.34|120.03
YKA|Kamloops|171|50.70|-120.45
YKF|Breslau|169|43.46|-80.38
YKH|Yingkou (Laobian)|237|40.54|122.36
YKL|Schefferville|169|54.81|-66.81
YKM|Yakima|121|46.57|-120.54
YKO|Hakkari|289|37.55|44.24
YKS|Yakutsk|251|62.09|129.77
YLK|Barrie|169|44.49|-79.55
YLL|Lloydminster|97|53.31|-110.07
YLW|Kelowna|171|49.96|-119.38
YLX|Yulin|237|22.43|110.12
YMM|Fort McMurray|97|56.65|-111.22
YMO|Moosonee|169|51.29|-80.61
YMS|Yurimaguas|120|-5.89|-76.12
YMT|Chibougamau|169|49.77|-74.53
YMX|Montréal|169|45.68|-74.04
YNA|Natashquan|76|50.19|-61.79
YNB|Yanbu|233|24.14|38.06
YND|Gatineau|169|45.52|-75.56
YNJ|Yanji|237|42.88|129.45
YNL|Points North Landing|151|58.28|-104.08
YNT|Yantai|237|37.66|120.98
YNY|Gonghang-ro|236|38.06|128.67
YNZ|Yancheng (Tinghu)|237|33.43|120.21
YOJ|High Level|97|58.62|-117.17
YOL|Yola|29|9.26|12.43
YOW|Ottawa|169|45.32|-75.67
YPA|Prince Albert|151|53.21|-105.67
YPE|Peace River|97|56.23|-117.45
YPL|Pickle Lake|70|51.45|-90.21
YPN|Port-Menier|169|49.84|-64.29
YPQ|Peterborough|169|44.23|-78.36
YPR|Prince Rupert|171|54.29|-130.45
YPW|Powell River|171|49.83|-124.50
YPX|Puvirnituq|114|60.05|-77.29
YPY|Fort Chipewyan|97|58.77|-111.12
YPZ|Burns Lake|171|54.38|-125.95
YQA|Gravenhurst|169|44.98|-79.31
YQB|Quebec|169|46.79|-71.39
YQD|The Pas|173|53.97|-101.09
YQG|Windsor|169|42.28|-82.96
YQH|Watson Lake|172|60.12|-128.82
YQK|Kenora|173|49.79|-94.36
YQL|Lethbridge|97|49.63|-112.80
YQM|Moncton|132|46.11|-64.68
YQN|Nakina|169|50.18|-86.70
YQQ|Comox|171|49.71|-124.89
YQR|Regina|151|50.43|-104.66
YQT|Thunder Bay|169|48.37|-89.32
YQU|Grande Prairie|97|55.18|-118.89
YQX|Gander|161|48.94|-54.57
YQY|Sydney|101|46.16|-60.05
YQZ|Quesnel|171|53.03|-122.51
YRB|Resolute Bay|152|74.72|-94.97
YRJ|Roberval|169|48.52|-72.27
YRL|Red Lake|173|51.07|-93.79
YRT|Rankin Inlet|149|62.81|-92.12
YSB|Sudbury|169|46.62|-80.80
YSF|Stony Rapids|151|59.25|-105.84
YSJ|Saint John|132|45.32|-65.89
YSM|Fort Smith|97|60.02|-111.96
YSQ|Qian Gorlos Mongol Autonomous County|237|44.93|124.55
YTH|Thompson|173|55.80|-97.86
YTS|Timmins|169|48.57|-81.38
YTY|Yangzhou|237|32.56|119.72
YTZ|Toronto|169|43.63|-79.40
YUL|Montréal|169|45.47|-73.74
YUM|Yuma|143|32.65|-114.61
YUS|Yushu (Batang)|237|32.84|97.04
YUX|Sanirajak|114|68.78|-81.24
YUY|Rouyn-Noranda|169|48.21|-78.84
YVB|Bonaventure|169|48.07|-65.46
YVC|La Ronge|151|55.15|-105.26
YVO|Val-d'Or|169|48.05|-77.78
YVP|Kuujjuaq|169|58.10|-68.43
YVQ|Norman Wells|113|65.28|-126.80
YVR|Vancouver|171|49.19|-123.18
YVV|Wiarton|169|44.75|-81.11
YWG|Winnipeg|173|49.91|-97.24
YWK|Wabush|102|52.92|-66.86
YWL|Williams Lake|171|52.18|-122.05
YXC|Cranbrook|97|49.61|-115.78
YXE|Saskatoon|151|52.17|-106.70
YXH|Medicine Hat|97|50.02|-110.72
YXJ|Fort Saint John|93|56.24|-120.74
YXL|Sioux Lookout|173|50.11|-91.91
YXS|Prince George|171|53.88|-122.67
YXT|Terrace|171|54.47|-128.58
YXU|London|169|43.03|-81.15
YXX|Abbotsford|121|49.03|-122.36
YXY|Whitehorse|172|60.71|-135.07
YYA|Yueyang (Yueyanglou)|237|29.31|113.28
YYB|North Bay|169|46.36|-79.42
YYC|Calgary|97|51.12|-114.01
YYD|Smithers|171|54.82|-127.18
YYE|Fort Nelson|99|58.84|-122.60
YYF|Penticton|171|49.46|-119.60
YYG|Charlottetown|109|46.29|-63.13
YYJ|Victoria|171|48.65|-123.43
YYL|Lynn Lake|173|56.86|-101.08
YYQ|Churchill|173|58.74|-94.07
YYR|Goose Bay|102|53.32|-60.43
YYT|St. John's|161|47.62|-52.75
YYY|Mont-Joli|169|48.61|-68.21
YYZ|Toronto|169|43.68|-79.63
YZF|Yellowknife|97|62.46|-114.44
YZP|Sandspit|171|53.25|-131.81
YZS|Coral Harbour|70|64.19|-83.36
YZT|Port Hardy|171|50.68|-127.37
YZU|Whitecourt|97|54.14|-115.79
YZV|Sept-Îles|169|50.22|-66.27
YZY|Zhangye (Ganzhou)|171|38.80|100.68
ZAD|Zadar|321|44.10|15.35
ZAG|Velika Gorica|321|45.74|16.07
ZAH|Zahedan|243|29.48|60.91
ZAL|Valdivia|155|-39.65|-73.09
ZAM|Zamboanga|220|6.92|122.06
ZAT|Zhaotong|237|27.21|103.69
ZAZ|Zaragoza|297|41.67|-1.04
ZBF|South Tetagouche|132|47.63|-65.74
ZBR|Konarak|243|25.44|60.38
ZCL|Zacatecas|130|22.89|-102.69
ZCO|Temuco|155|-38.93|-72.65
ZEL|Bella Bella|171|52.19|-128.16
ZHA|Zhanjiang|237|21.48|110.59
ZHY|Zhongwei (Shapotou)|237|37.57|105.15
ZIA|Moscow|301|55.55|38.15
ZIG|Ziguinchor|15|12.56|-16.28
ZIH|Ixtapa|130|17.60|-101.46
ZIX|Zhigansk|251|66.80|123.36
ZKP|Zyryanka|239|65.75|150.89
ZLO|Manzanillo|130|19.14|-104.56
ZMT|Masset|171|54.03|-132.12
ZND|Zinder|43|13.78|8.98
ZNE|Newman|271|-23.42|119.80
ZNZ|Zanzibar|16|-6.22|39.22
ZOS|Osorno|155|-40.61|-73.06
ZQN|Queenstown|333|-45.02|168.75
ZRH|Zurich|322|47.46|8.55
ZSA|San Salvador|136|24.06|-74.52
ZSE|Saint-Pierre|331|-21.32|55.42
ZSJ|Sandy Lake|173|53.06|-93.34
ZTH|Zakynthos|275|37.75|20.88
ZUH|Zhuhai (Jinwan)|237|22.01|113.38
ZYI|Zunyi|237|27.81|107.25
ZYL|Sylhet|196|24.96|91.86`;
