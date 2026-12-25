(function(){
'use strict';

/* ---------- Pengaturan: ubah di sini bila sumber data atau nomor berganti ---------- */
var SHEET_ID  = '1AeRQNoJQHyXWOkfhQ3co3hCdwS9xhJaNITRpmco2CH8';
var SHEET_TAB = 'Master Lokasi';
var WA_NUMBER = '6285158820442';
var SNAPSHOT_DATE = '30 November 2026';
/* Cadangan bila Google Sheets tidak dapat dihubungi: [kode,nama,jenis,kelurahan,kecamatan,status,alamat,koordinat,link] */
var SNAPSHOT = [["A001","Kantor Kelurahan Gedawang","Kantor Kelurahan","Gedawang","Banyumanik","Aktif","Jl. H. Suradi, Gedawang, Kec. Banyumanik, Kota Semarang, Jawa Tengah 50266","-7.082600829313685,110.42826441057115","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Gedawang%2C%20Semarang&query_place_id=ChIJ544HvcyOcC4RQ76oi2WoL88"],["A002","Bank Sampah Lumintu Mijen","Bank Sampah","Mijen","Mijen","Aktif","Jl. Mijen Permai, Mijen, Kec. Mijen, Kota Semarang, Jawa Tengah 50519","-7.058150,110.319264","https://www.google.com/maps/search/?api=1&query=-7.058150,110.319264"],["A003","Kantor Kelurahan Bringin (Bank Sampah Berlian Bringin)","Kantor Kelurahan","Bringin","Ngaliyan","Aktif","Kantor Kelurahan Bringin, Jl. Beringin Raya I No.23","-6.9963719715103245,110.33239576443128","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Bringin%20%28Bank%20Sampah%20Berlian%20Bringin%29%2C%20Semarang&query_place_id=ChIJYxCXEKGKcC4RQs2mGIeIEuo"],["A004","Pujasera Batan Selatan, RW 4","Warga (RT/RW)","Miroto","Semarang Tengah","Aktif","Jl. Batan Selatan, Miroto, Kec. Semarang Tengah, Kota Semarang, Jawa Tengah 50134","-6.985498552986855,110.41688661632367","https://www.google.com/maps/search/?api=1&query=Pujasera%20Batan%20Selatan%2C%20RW%204%2C%20Semarang&query_place_id=ChIJ4aFPeVCLcC4RiFgddlruyqI"],["A005","Kelurahan Gemah","Kantor Kelurahan","Gemah","Pedurungan","Aktif","Jl. Brigjen Sudiarto No.Km. 11","-7.008852068446859,110.465460981073","https://www.google.com/maps/search/?api=1&query=Kelurahan%20Gemah%2C%20Semarang&query_place_id=ChIJr-HIePmMcC4RTMGTPyUDICc"],["A006","TPS3R Pedalangan","TPS3R","Pedalangan","Banyumanik","Aktif","Jl. Tirto Agung, Pedalangan, Kec. Banyumanik, Kota Semarang, Jawa Tengah 50268","-7.063357670677941,110.42797655289951","https://www.google.com/maps/search/?api=1&query=TPS3R%20Pedalangan%2C%20Semarang&query_place_id=ChIJAQBF1hCPcC4Rw6SHFfPeu-k"],["A007","Balai RW 4 Kelurahan Mangunsari","Warga (RT/RW)","Mangunsari","Gunungpati","Aktif","Lapangan Kambing, Jalan Gn Turun II Nomor 1, RT 4/RW 4","-7.083336,110.385430","https://www.google.com/maps/search/?api=1&query=-7.083336,110.385430"],["B001","Kantor Kecamatan Banyumanik","Kantor Kecamatan","Sumurboto","Banyumanik","Aktif","Jl. Prof. Soedarto No.116","-7.053130966110612,110.42853891470638","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Banyumanik%2C%20Semarang&query_place_id=ChIJS5Pa3wCMcC4RhShBEW12JWw"],["B002","Kantor Kecamatan Candisari","Kantor Kecamatan","Jatingaleh","Candisari","Aktif","Jl. Kesatrian No.18","-7.026652658686705,110.42868427367671","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Candisari%2C%20Semarang&query_place_id=ChIJEUE7P4iLcC4RbZ7CJksf0jQ"],["B003","Kantor Kecamatan Gajahmungkur","Kantor Kecamatan","Bendungan","Gajahmungkur","Aktif","Jl. Letnan Jenderal S. Parman No.38 A, Bendungan, Kec. Gajahmungkur, Kota Semarang, Jawa Tengah 50231","-7.00415637012207,110.40941079165593","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Gajahmungkur%2C%20Semarang&query_place_id=ChIJY7pYfG6LcC4RcXn59v8OfM0"],["B004","Kantor Kecamatan Genuk","Kantor Kecamatan","Genuksari","Genuk","Aktif","Jl. Dong Biru No.12, Genuksari, Kec. Genuk, Kota Semarang, Jawa Tengah 50117","-6.965036400559732,110.47792071242063","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Genuk%2C%20Semarang&query_place_id=ChIJRezw8ODycC4Rtu4cMp9NunM"],["B005","Kantor Kecamatan Gunungpati","Kantor Kecamatan","Sumurrejo","Gunungpati","Aktif","Jl. Mr. Wuryanto No.KM 5, Sumurrejo, Kec. Gn. Pati, Kota Semarang, Jawa Tengah 50226","-7.103438142107652,110.38692086269172","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Gunungpati%2C%20Semarang&query_place_id=ChIJyTmXsqOJcC4Rux3JMhzFmg4"],["B006","Kantor Kecamatan Mijen","Kantor Kecamatan","Wonopolo","Mijen","Aktif","Jl. Raya Semarang-Boja No.122, Wonolopo, Kec. Mijen, Kota Semarang, Jawa Tengah 50215","-7.076390234673555,110.31012661913367","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Mijen%2C%20Semarang&query_place_id=ChIJcW6jS_BhcC4R_LgO6ceUAjI"],["B007","Kantor Kecamatan Ngaliyan","Kantor Kecamatan","Ngaliyan","Ngaliyan","Aktif","Jl. Raya Ngaliyan No.234, Ngaliyan, Kec. Ngaliyan, Kota Semarang, Jawa Tengah 50181","-6.99668832550273,110.34788843314061","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Ngaliyan%2C%20Semarang&query_place_id=ChIJaYOqtb2KcC4RFGtfolSw418"],["B008-2","Hutan Kota Krobokan","Fasilitas Milik Pemerintah","Krobokan","Semarang Barat","Aktif","Jl. Jodipati Bar. No.54, Krobokan, Kec. Semarang Barat, Kota Semarang, Jawa Tengah","-6.973392660098898,110.39718873253666","https://www.google.com/maps/search/?api=1&query=Hutan%20Kota%20Krobokan%2C%20Semarang&query_place_id=ChIJrXD8gsv0cC4Rhvxn_R9JRLg"],["B009","Kantor Kecamatan Semarang Selatan","Kantor Kecamatan","Lamper Lor","Semarang Selatan","Aktif","Jl. Taman Sompok No.1, Lamper Lor, Kec. Semarang Sel., Kota Semarang, Jawa Tengah 50249","-7.00179502121156,110.43823955776546","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Semarang%20Selatan%2C%20Semarang&query_place_id=ChIJvZGRa5qMcC4RchetbsHgLDY"],["B010","Kantor Kecamatan Semarang Timur","Kantor Kecamatan","Karangtempel","Semarang Timur","Aktif","Jl. Barito No.5, Karangtempel, Kec. Semarang Tim., Kota Semarang, Jawa Tengah 50232","-6.9868976983274,110.44068343262714","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Semarang%20Timur%2C%20Semarang&query_place_id=ChIJDWSD3bqMcC4RFITAJzvlLYk"],["B011","Kantor Kecamatan Semarang Utara","Kantor Kecamatan","Panggung Kidul","Semarang Utara","Aktif","Jl. Taman Brotojoyo No.2, RT.005, Panggung Kidul, Kec. Semarang Utara, Kota Semarang, Jawa Tengah 50178","-6.965251457282467,110.40791688844956","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Semarang%20Utara%2C%20Semarang&query_place_id=ChIJ44t677n0cC4RTYe-RKkdum0"],["B013","Kantor Kecamatan Tembalang","Kantor Kecamatan","Bulusan","Tembalang","Aktif","Jl. Kol H Iman Soeparto No. 1, Bulusan, Tembalang, Bulusan, Kec. Tembalang, Kota Semarang, Jawa Tengah 50277","-7.059632592567287,110.44861297680472","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Tembalang%2C%20Semarang&query_place_id=ChIJ8UllRZyOcC4R7gLH0ytAUEI"],["B014","Kantor Kecamatan Tugu","Kantor Kecamatan","Tugurejo","Tugu","Aktif","Jl. Walisongo No.KM 10, Tugurejo, Kec. Tugu, Kota Semarang, Jawa Tengah 50182","-6.985377963667841,110.34633777310749","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Tugu%2C%20Semarang&query_place_id=ChIJr6B1pbGKcC4RavIfBYvhKx0"],["B015","Bank Sampah Bina Lestari","Bank Sampah","Pandean Lamper","Gayamsari","Aktif","Jl. Patiunus 3 No.Kav 2, RT.2/RW.11","-6.989418,110.442106","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Bina%20Lestari%2C%20Semarang&query_place_id=ChIJLYgquMyNcC4RfJ-wE1W9ZRI"],["B016","Kantor Kecamatan Pedurungan","Kantor Kecamatan","Gemah","Pedurungan","Aktif","Jl. Majapahit No.357, Gemah, Kec. Pedurungan, Kota Semarang, Jawa Tengah 50191","-7.009325237845314,110.4668601191337","https://www.google.com/maps/search/?api=1&query=Kantor%20Kecamatan%20Pedurungan%2C%20Semarang&query_place_id=ChIJgyPpgfmMcC4RUP_RCBzgq48"],["C001","SMP N 39 Kota Semarang","Sekolah Adiwiyata","Peterongan","Semarang Selatan","Aktif","Jl. Sompok Lama No.43 A, Peterongan, Kec. Semarang Sel., Kota Semarang, Jawa Tengah 50242","-7.003563924380932,110.43748588844957","https://www.google.com/maps/search/?api=1&query=SMP%20N%2039%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJtx8qZYaMcC4RYRdbMtPp_0A"],["C002","SMP N 01 Kota Semarang","Sekolah Adiwiyata","Gisikdrono","Semarang Barat","Aktif","Jl. Ronggolawe Tim., RT.1/RW.8, Gisikdrono, Kec. Semarang Barat, Kota Semarang, Jawa Tengah 50149","-6.980781712590536,110.38969590379163","https://www.google.com/maps/search/?api=1&query=SMP%20N%2001%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJwdmRkCqLcC4RawNHgSn5Ug8"],["C003","SMP N 13 Kota Semarang","Sekolah Adiwiyata","Sampangan","Gajahmungkur","Aktif","Jl. Lamongan Raya, Sampangan, Kec. Gajahmungkur, Kota Semarang, Jawa Tengah 50236","-7.011899065492123,110.39618520379162","https://www.google.com/maps/search/?api=1&query=SMP%20N%2013%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJ936kFwqLcC4R-q7pnLn2f8Y"],["C004","SMP N 42 Kota Semarang","Sekolah Adiwiyata","Sendangmulyo","Tembalang","Aktif","Jl. Klipang Raya, Sendangmulyo, Kec. Tembalang, Kota Semarang, Jawa Tengah 50272","-7.0423100379062396,110.48277190748884","https://www.google.com/maps/search/?api=1&query=SMP%20N%2042%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJT746Qc6NcC4RLpGz5nWRQX4"],["C005","Car Free Day (Drop Box Mobile)","Car Free Day/Portabel","Pleburan","Semarang Selatan","Aktif","Jl. Menteri Supeno No.184, Mugassari, Kec. Semarang Sel., Kota Semarang, Jawa Tengah","-6.992933375378674,110.42137718432363","https://www.google.com/maps/search/?api=1&query=Car%20Free%20Day%20%28Drop%20Box%20Mobile%29%2C%20Semarang&query_place_id=ChIJx1BkLEKLcC4RlXqbvqT1yLM"],["C006","SD N Tembalang Kota Semarang","Sekolah Adiwiyata","Pedalangan","Tembalang","Aktif","Jalan Jatimulyo, Tembalang, Semarang City, Central Java 50268","-7.058026858073031,110.43488567197603","https://www.google.com/maps/search/?api=1&query=SD%20N%20Tembalang%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJY79framOcC4Ru5AkMT-5Pgw"],["C007","SD N Pekunden Kota Semarang","Sekolah Adiwiyata","Pekunden","Semarang Tengah","Aktif","Jl. Taman Pekunden No.9, RT.3/RW.3, Pekunden, Kec. Semarang Tengah, Kota Semarang, Jawa Tengah 50134","-6.9863905624021525,110.41964428660094","https://www.google.com/maps/search/?api=1&query=SD%20N%20Pekunden%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJVTDyZVqLcC4RqU1Uww-hk88"],["C008","SD N Sendangmulyo 01 Kota Semarang","Sekolah Adiwiyata","Sendangmulyo","Tembalang","Aktif","Jl. Tulus Harapan, Sendangmulyo, Kec. Tembalang, Kota Semarang, Jawa Tengah 50272","-7.0353861272514555,110.46973274187015","https://www.google.com/maps/search/?api=1&query=SD%20N%20Sendangmulyo%2001%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJl_D33vqNcC4RA3o5REXHeKo"],["D001","Kantor DLH Kota Semarang","Kantor OPD","Tugurejo","Tugu","Aktif","Jl. Tapak Raya, Tugurejo, Kec. Tugu, Kota Semarang, Jawa Tengah 50151","-6.984118564735545,110.34482793447573","https://www.google.com/maps/search/?api=1&query=Kantor%20DLH%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJU2hp57KKcC4RQ-cp3w10YGY"],["D002","SD N Rejosari 02 Kota Semarang","Sekolah Adiwiyata","Rejosari","Semarang Timur","Aktif","Jl. Kridangga Raya No.352, Rejosari, Kec. Semarang Tim., Kota Semarang, Jawa Tengah 50125","-6.984088312392038,110.4393141631224","https://www.google.com/maps/search/?api=1&query=SD%20N%20Rejosari%2002%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJx26TbrCMcC4RoUEB1JphkS4"],["D003","SD N Rejosari 03 Kota Semarang","Sekolah Adiwiyata","Rejosari","Semarang Timur","Aktif","Jl. Tirtoyoso VI No.10, Rejosari, Kec. Semarang Tim., Kota Semarang, Jawa Tengah 50125","-6.979183257284775,110.44115178660095","https://www.google.com/maps/search/?api=1&query=SD%20N%20Rejosari%2003%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJS171JbKMcC4RL8OWc2cRlJ0"],["D004","Bank Sampah Gedawang Asri","Bank Sampah","Gedawang","Banyumanik","Aktif","Jl. Tejosari Raya","-7.083894753996232,110.42100678532948","https://www.google.com/maps/search/?api=1&query=-7.083894753996232,110.42100678532948"],["D005","Bank Sampah Alamanda Mangunsari","Bank Sampah","Mangunsari","Gunungpati","Aktif","Jalan Ngetuk I, Mangunsari, Gunung Pati, Semarang City, Central Java 50227","-7.086693615661707,110.37421044268334","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Alamanda%20Mangunsari%2C%20Semarang&query_place_id=ChIJ2yx_SgCJcC4RcgYm_vA2WJ4"],["D006","Kantor Kelurahan Cangkiran","Kantor Kelurahan","Cangkiran","Mijen","Aktif","Jl. Raya Cangkiran No.21, Cangkiran, Kec. Mijen, Kota Semarang, Jawa Tengah 50216","-7.087899075759468,110.30806928475235","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Cangkiran%2C%20Semarang&query_place_id=ChIJ6cHG5WlicC4R3uMiGHMP-Wg"],["D007","Kantor Kelurahan Tambangan","Kantor Kelurahan","Tambangan","Mijen","Aktif","Jl. Rm. Hadisoebeno Sosro Wardoyo, Tambangan, Kec. Mijen, Kota Semarang, Jawa Tengah 50216","-7.08092875390873,110.31018176941028","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Tambangan%2C%20Semarang&query_place_id=ChIJycNzIBVicC4RoYfppJa8CAo"],["D008","Kantor Kelurahan Mijen","Kantor Kelurahan","Mijen","Mijen","Aktif","Kantor Kelurahan Mijen, Jalan Nakula","-7.052793393570151,110.31852366996343","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Mijen%2C%20Semarang&query_place_id=ChIJf0eRvnVhcC4RmCvveIVbfko"],["D009","Bank Sampah Mawar Merah","Bank Sampah Induk","Tugurejo","Tugu","Aktif","Jl. Tugurejo Tim. XI No.1, Tugurejo, Kec. Tugu, Kota Semarang, Jawa Tengah","-6.977942982319724,110.35337209156262","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Mawar%20Merah%2C%20Semarang&query_place_id=ChIJKQoqUUP1cC4R_f1roEV9mog"],["D010","Kantor Kelurahan Tambakaji","Kantor Kelurahan","Tambakaji","Ngaliyan","Aktif","2982+QF7, Jalan Siliwangi, Tambakaji, Ngaliyan, Tambakaji, Semarang, Kota Semarang, Jawa Tengah","-6.982830342161202,110.35159782832658","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Tambakaji%2C%20Semarang&query_place_id=ChIJ7VUgO7SKcC4RMAaN44yu-3c"],["D011","Kantor Dinas Perhubungan Kota Semarang","Kantor OPD","Tambakaji","Ngaliyan","Aktif","Jl. Tambak Aji Raya No.5, Tambakaji, Kec. Ngaliyan, Kota Semarang, Jawa Tengah","-6.989579198393306,110.33973379404127","https://www.google.com/maps/search/?api=1&query=Kantor%20Dinas%20Perhubungan%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJpVfbrKWKcC4RN0en6MRFD4U"],["D012","Bank Sampah Sabar","Bank Sampah","Muktiharjo Kidul","Pedurungan","Aktif","Jalan KH. Abdurrohman VI, Muktiharjo Kidul, Kec. Pedurunga, Kota Semarang, Jawa Tengah","-6.980783,110.466827","https://www.google.com/maps/search/?api=1&query=-6.980783,110.466827"],["D013","Bank Sampah Induk Mandiri Jaya","Bank Sampah Induk","Sembungharjo","Genuk","Aktif","Jalan Tlogo Harjo V No.12, Sembungharjo, Kec. Genuk, Kota Semarang, Jawa Tengah","-6.971272291736661,110.48707180003962","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Induk%20Mandiri%20Jaya%2C%20Semarang&query_place_id=ChIJ-XsPXwDzcC4RF1cNdPcJwX0"],["D014","Bank Sampah Kemijen Bahagia (Rumah Petasol)","Bank Sampah","Kemijen","Semarang Timur","Aktif","Jalan Cilosari Dalam, Kemijen, Kec. Semarang Tim., Kota Semarang, Jawa Tengah","-6.951909876091069,110.43969667116345","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Kemijen%20Bahagia%20%28Rumah%20Petasol%29%2C%20Semarang&query_place_id=ChIJZzTsaADzcC4RkDa9-j_sVlU"],["D015","Kantor Kelurahan Bendan Duwur","Kantor Kelurahan","Bendan Duwur","Gajahmungkur","Aktif","Jl. Talangsari No.52, Bendan Duwur, Kec. Gajahmungkur, Kota Semarang, Jawa Tengah","-7.019700965508942,110.3951396","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Bendan%20Duwur%2C%20Semarang&query_place_id=ChIJGxk9sqaLcC4RE93gyssVY3o"],["D016","Kantor Kelurahan Pleburan","Kantor Kelurahan","Pleburan","Semarang Selatan","Aktif","Jalan Kartanegara Selatan II No.11, Jl. Pleburan Barat No.50, Pleburan, Kec. Semarang Sel., Kota Semarang, Jawa Tengah","-6.9993506857832415,110.42457336647442","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Pleburan%2C%20Semarang&query_place_id=ChIJRYUYUmCLcC4RnjMQ-a3ofGA"],["D018","Kantor Kelurahan Gondoriyo","Kantor Kelurahan","Gondoriyo","Ngaliyan","Aktif","Jl. Beringin Raya No.99, Bringin, Kec. Ngaliyan, Kota Semarang, Jawa Tengah","-6.994902481298061,110.33006549943417","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Gondoriyo%2C%20Semarang&query_place_id=ChIJW5odNBxgcC4Rhq2I6fEYRh0"],["D019","Bank Sampah Pesona Bahari","Bank Sampah","Tanjung Mas","Semarang Utara","Aktif","Balai Rw 15 Limolas Hebat, Jl. Tambak Mulyo, RT.04/RW.15, Tj. Mas, Kec. Semarang Utara, Kota Semarang, Jawa Tengah","-6.945939941146591,110.43726442976043","https://www.google.com/maps/search/?api=1&query=-6.945939941146591,110.43726442976043"],["D020","Gedung Baru DLH Kota Semarang","Kantor OPD","Tugurejo","Tugu","Aktif","Jl. Tapak Raya, Tugurejo, Kec. Tugu, Kota Semarang, Jawa Tengah 50151","-6.984118564735545,110.34482793447573","https://www.google.com/maps/search/?api=1&query=Gedung%20Baru%20DLH%20Kota%20Semarang%2C%20Semarang&query_place_id=ChIJU2hp57KKcC4RQ-cp3w10YGY"],["D021","Kantor Kelurahan Barusari","Kantor Kelurahan","Barusari","Semarang Selatan","Aktif","Jalan Suduyono Nomor 177, Kelurahan Barusari, Kecamatan Semarang Selatan,","-6.990799692439392,110.40361402981526","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Barusari%2C%20Semarang&query_place_id=ChIJoTocXACLcC4R4JB6LQDY7hg"],["D022","Bank Sampah Sumber Rejeki","Bank Sampah","Gisikdrono","Semarang Barat","Aktif","Jalan Kumudasmoro Selatan No. 18 RW 05, Kelurahan Gisikdrono","-6.992085555144011,110.39025331687817","https://www.google.com/maps/search/?api=1&query=-6.992085555144011,110.39025331687817"],["D023","Kantor Kelurahan Ngijo","Kantor Kelurahan","Ngijo","Gunungpati","Aktif","Jl. Perum Mangunsari Asri, Ngijo, Kec. Gn. Pati, Kota Semarang, Jawa Tengah","-7.0708193496540845,110.38380817845258","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Ngijo%2C%20Semarang&query_place_id=ChIJs3V_H3eJcC4RRY0z8CAN6Z8"],["B012-2","Bank Sampah Karangkidul","Bank Sampah","Karangkidul","Semarang Tengah","Aktif","Jl. Trengguli III No.28, Karangkidul, Kec. Semarang Tengah, Kota Semarang, Jawa Tengah","-6.987405501489716,110.43027799642076","https://www.google.com/maps/search/?api=1&query=-6.987405501489716,110.43027799642076"],["D024","Kantor Kelurahan Siwalan","Kantor Kelurahan","Siwalan","Gayamsari","Aktif","Jalan Plewan II No.4, Kelurahan Siwalan, Kecamatan Gayamsari, Kota Semarang, Jawa Tengah","-6.981460953737763,110.45106725289877","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Siwalan%2C%20Semarang&query_place_id=ChIJL7YjJraMcC4RiD4WT9iWU98"],["D025","SD Srondol Wetan 01","Sekolah Adiwiyata","Srondol Wetan","Banyumanik","Aktif","Jalan Ace No.41, Srondol Wetan, Kec. Banyumanik, Kota Semarang, Jawa Tengah","-7.062866755824257,110.41682184364727","https://www.google.com/maps/search/?api=1&query=SD%20Srondol%20Wetan%2001%2C%20Semarang&query_place_id=ChIJQwPlVEWJcC4RID9Q3dFBQyg"],["D026","Kantor Kelurahan Kedungmundu","Kantor Kelurahan","Kedungmundu","Tembalang","Aktif","Jalan Kedung Mundu, Sambiroto, Tembalang, Sambiroto, Semarang, Kota Semarang, Jawa Tengah","-7.024294078534068,110.46179202591377","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Kedungmundu%2C%20Semarang&query_place_id=ChIJadzUC1CMcC4RqfLvy7z3wCo"],["D027","Kantor Kelurahan Gisikdrono","Kantor Kelurahan","Gisikdrono","Semarang Barat","Aktif","Jl. Pamularsih Raya, Gisikdrono, Kec. Semarang Barat, Kota Semarang, Jawa Tengah","-6.987717959306171, 110.38959240927886","https://www.google.com/maps/search/?api=1&query=Kantor%20Kelurahan%20Gisikdrono%2C%20Semarang&query_place_id=ChIJgx-4TiWLcC4RGLKWPqJgW5A"],["D028","Bank Sampah Sejahtera","Bank Sampah","Bangetayu","Genuk","Aktif","Jl. Ngablak Indah No.38, RT.11/RW.04, Bangetayu Kulon, Kec. Genuk, Kota Semarang, Jawa Tengah","-6.97057785189361,110.46701704390169","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Sejahtera%2C%20Semarang&query_place_id=ChIJtw2PEADzcC4Rhs73oeyTMdo"],["D029","Bank Sampah Mekar Karya Remaja","Bank Sampah","Wates","Ngaliyan","Aktif","RT.7/RW.2, Wates, Ngaliyan Semarang, Kota Semarang, Jawa Tengah","-7.006370258970883,110.32046774178887","https://www.google.com/maps/search/?api=1&query=Bank%20Sampah%20Mekar%20Karya%20Remaja%2C%20Semarang&query_place_id=ChIJhXGz2kVhcC4R0UazElSG5dc"],["D031","Bank Sampah Resik Sejahtera Tembalang","Bank Sampah","Sambiroto","Tembalang","Aktif","Perum Korpri, Gang Belakang Jl. Kunir 5, Sambiroto, Kec. Tembalang, Kota Semarang, Jawa Tengah ","-7.035582132954583, 110.44963651211445","https://maps.app.goo.gl/B3gW4GVXKRBfwKdG9"]];
/* Daftar 177 kelurahan per kecamatan Kota Semarang, untuk pencarian kelurahan yang belum memiliki drop box */
var GAZ = {"Banyumanik":["Banyumanik","Gedawang","Jabungan","Ngesrep","Padangsari","Pedalangan","Pudakpayung","Srondol Kulon","Srondol Wetan","Sumurboto","Tinjomoyo"],"Candisari":["Candi","Jatingaleh","Jomblang","Kaliwiru","Karanganyar Gunung","Tegalsari","Wonotingal"],"Gajahmungkur":["Bendanduwur","Bendan Ngisor","Bendungan","Gajahmungkur","Karangrejo","Lempongsari","Petompon","Sampangan"],"Gayamsari":["Gayamsari","Kaligawe","Pandean Lamper","Sambirejo","Sawahbesar","Siwalan","Tambakrejo"],"Genuk":["Bangetayu Kulon","Bangetayu Wetan","Banjardowo","Gebangsari","Genuksari","Karangroto","Kudu","Muktiharjo Lor","Penggaron Lor","Sembungharjo","Terboyo Kulon","Terboyo Wetan","Trimulyo"],"Gunungpati":["Cepoko","Gunungpati","Jatirejo","Kalisegoro","Kandri","Mangunsari","Ngijo","Nongkosawit","Pakintelan","Patemon","Plalangan","Pongangan","Sadeng","Sekaran","Sukorejo","Sumurejo"],"Mijen":["Bubakan","Cangkiran","Jatibarang","Jatisari","Karangmalang","Kedungpane","Mijen","Ngadirgo","Pesantren","Polaman","Purwosari","Tambangan","Wonolopo","Wonoplumbon"],"Ngaliyan":["Bambankerep","Bringin","Gondoriyo","Kalipancur","Ngaliyan","Podorejo","Purwoyoso","Tambakaji","Wonosari","Wates"],"Pedurungan":["Gemah","Kalicari","Muktiharjo Kidul","Palebon","Pedurungan Kidul","Pedurungan Lor","Pedurungan Tengah","Penggaron Kidul","Plamongan Sari","Tlogomulyo","Tlogosari Kulon","Tlogosari Wetan"],"Semarang Barat":["Bojongsalaman","Bongsari","Cabean","Gisikdrono","Kalibanteng Kidul","Kalibanteng Kulon","Karangayu","Kembangarum","Krapyak","Krobokan","Manyaran","Ngemplak Simongan","Salaman Mloyo","Tambakharjo","Tawang Mas","Tawangsari"],"Semarang Selatan":["Barusari","Bulustalan","Lamper Kidul","Lamper Lor","Lamper Tengah","Mugassari","Peterongan","Pleburan","Randusari","Wonodri"],"Semarang Tengah":["Bangunharjo","Brumbungan","Gabahan","Jagalan","Karangkidul","Kauman","Kembangsari","Kranggan","Miroto","Pandansari","Pekunden","Pendrikan Kidul","Pendrikan Lor","Purwodinatan","Sekayu"],"Semarang Timur":["Bugangan","Karangtempel","Karangturi","Kebonagung","Kemijen","Mlatibaru","Mlatiharjo","Rejomulyo","Rejosari","Sarirejo"],"Semarang Utara":["Bandarharjo","Bulu Lor","Dadapsari","Kuningan","Panggung Kidul","Panggung Lor","Plombokan","Purwosari","Tanjung Mas"],"Tembalang":["Bulusan","Jangli","Kedungmundu","Kramas","Mangunharjo","Meteseh","Rowosari","Sambiroto","Sendangguwo","Sendangmulyo","Tandang","Tembalang"],"Tugu":["Jerakah","Karanganyar","Mangkang Kulon","Mangkang Wetan","Mangunharjo","Randu Garut","Tugurejo"]};
var ICON = {arah:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 9-9 9-9-9z"/><path d="M9 14v-3h6M13 9l2 2-2 2"/></svg>'};
var FIRST = 5, STEP = 10, ZOOM_KOTA = 12;
/* Barang yang termasuk Sampah B3: f berkas gambar, n nama, g kelompok, a kata lain untuk pencarian */
var BARANG = [
  {"f": "baterai", "n": "Baterai", "g": "elektronik", "a": "batu aa aaa abc"},
  {"f": "lampu", "n": "Lampu", "g": "elektronik", "a": "bohlam neon led tl"},
  {"f": "obatexp", "n": "Obat lama", "g": "kedaluwarsa", "a": "obat kedaluwarsa kadaluarsa expired tablet sirup"},
  {"f": "cat", "n": "Kaleng cat", "g": "kemasan", "a": "thinner tiner pernis"},
  {"f": "hp", "n": "HP", "g": "elektronik", "a": "handphone telepon genggam ponsel hape smartphone"},
  {"f": "aerosol", "n": "Aerosol", "g": "kemasan", "a": "kaleng semprot obat nyamuk pengharum ruangan"},
  {"f": "aki", "n": "Aki", "g": "produk", "a": "accu motor mobil bekas"},
  {"f": "kabel", "n": "Kabel", "g": "elektronik", "a": "charger pengisi daya cas"},
  {"f": "kosmetik", "n": "Kosmetik", "g": "kemasan", "a": "kemasan makeup skincare parfum lotion"},
  {"f": "racun", "n": "Racun tikus", "g": "produk", "a": ""},
  {"f": "laptop", "n": "Laptop", "g": "elektronik", "a": "komputer pc printer notebook"},
  {"f": "pemutih", "n": "Pemutih", "g": "kemasan", "a": "bayclin pakaian botol"},
  {"f": "powerbank", "n": "Powerbank", "g": "elektronik", "a": "power bank baterai"},
  {"f": "kapur", "n": "Kapur barus", "g": "produk", "a": "kamper"},
  {"f": "lantai", "n": "Pembersih lantai", "g": "kemasan", "a": "botol karbol"},
  {"f": "obatrusak", "n": "Obat rusak", "g": "kedaluwarsa", "a": "kemasan obat rusak"},
  {"f": "catkuku", "n": "Cat kuku", "g": "produk", "a": "kutek pembersih cat kuku aseton"},
  {"f": "tv", "n": "Televisi", "g": "elektronik", "a": "tv antena"},
  {"f": "pestisida", "n": "Pestisida", "g": "kemasan", "a": "insektisida racun serangga"},
  {"f": "mainan", "n": "Mainan baterai", "g": "elektronik", "a": "robot mainan berbaterai"},
  {"f": "toilet", "n": "Pembersih toilet", "g": "kemasan", "a": "kloset porselen botol"},
  {"f": "kain", "n": "Kain terkena B3", "g": "produk", "a": "lap majun terkontaminasi"},
  {"f": "setrika", "n": "Setrika", "g": "elektronik", "a": "seterika"},
  {"f": "b3rusak", "n": "B3 tumpah", "g": "kedaluwarsa", "a": "kemasan rusak bocor tumpah"},
  {"f": "kipas", "n": "Kipas angin", "g": "elektronik", "a": ""},
  {"f": "ricecooker", "n": "Rice cooker", "g": "elektronik", "a": "penanak nasi mixer magic com"},
  {"f": "kemasanobat", "n": "Bungkus obat", "g": "kemasan", "a": "kemasan obat dus botol"},
  {"f": "semir", "n": "Semir sepatu", "g": "kemasan", "a": ""}
];
var KELOMPOK = {
  elektronik:{nama:'Elektronik', warna:'hitam', ket:'Elektronik rusak atau tidak dipakai lagi', bg:'#dcdcd7'},
  kemasan:{nama:'Kemasan', warna:'oranye', ket:'Bekas kemasan produk yang mengandung B3', bg:'#ffdcc8'},
  produk:{nama:'Produk', warna:'merah', ket:'Produk rumah tangga yang mengandung B3', bg:'#f5d4d0'},
  kedaluwarsa:{nama:'Kedaluwarsa', warna:'coklat', ket:'B3 kedaluwarsa, tumpah, atau kemasannya rusak', bg:'#eadbc9'}
};
/* Pertanyaan template di layar Hubungi DLH */
var TANYA = [
  {n:'Saya bingung cara membuang Sampah B3 saya', buka:'Halo DLH Kota Semarang, saya ingin bertanya tentang cara membuang Sampah B3 berikut:', lab:'Barangnya apa?', ph:'misalnya obat kedaluwarsa'},
  {n:'Apakah barang ini termasuk Sampah B3?', buka:'Halo DLH Kota Semarang, apakah barang berikut termasuk Sampah B3?', lab:'Barangnya apa?', ph:'misalnya kompor gas bekas'},
  {n:'Kapan drop box di lokasi ini bisa didatangi?', buka:'Halo DLH Kota Semarang, kapan drop box di lokasi berikut bisa didatangi?', lab:'Drop box di mana?', ph:'misalnya Kantor Kelurahan Pleburan'},
  {n:'Saya ingin bertanya mengenai Sampah B3', buka:'Halo DLH Kota Semarang, saya ingin bertanya mengenai Sampah B3:', lab:'Pertanyaannya apa?', ph:'tulis pertanyaan Anda'}
];

/* ---------- Alat bantu ---------- */
var $ = function(id){ return document.getElementById(id); };
function el(tag, cls, text){
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function svg(markup){ var t = document.createElement('template'); t.innerHTML = markup; return t.content.firstChild; }
function norm(s){
  s = String(s == null ? '' : s).toLowerCase();
  if (s.normalize) s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  return s;
}
function squash(s){ return norm(s).replace(/[^a-z0-9]/g, ''); }
function joinDan(a){
  if (a.length < 2) return a.join('');
  if (a.length === 2) return a[0] + ' dan ' + a[1];
  return a.slice(0, -1).join(', ') + ', dan ' + a[a.length - 1];
}

/* ---------- Data ---------- */
function parseCSV(text){
  var rows = [], row = [], cur = '', inq = false, i = 0, c;
  text = text.replace(/^﻿/, '');
  for (; i < text.length; i++){
    c = text[i];
    if (inq){
      if (c === '"'){ if (text[i + 1] === '"'){ cur += '"'; i++; } else inq = false; }
      else cur += c;
    } else if (c === '"') inq = true;
    else if (c === ','){ row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r'){
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cur); cur = ''; rows.push(row); row = [];
    } else cur += c;
  }
  if (cur !== '' || row.length){ row.push(cur); rows.push(row); }
  return rows;
}
function fromCSV(text){
  var t = parseCSV(text);
  if (t.length < 2) return null;
  var head = t[0].map(squash), ix = {};
  head.forEach(function(h, i){
    if (h === 'kode') ix.kode = i;
    else if (h === 'namalokasi') ix.nama = i;
    else if (h === 'jenislokasi') ix.jenis = i;
    else if (h === 'kelurahan') ix.kel = i;
    else if (h === 'kecamatan') ix.kec = i;
    else if (h === 'status') ix.status = i;
    else if (h === 'alamat') ix.alamat = i;
    else if (h.indexOf('koordinat') === 0) ix.koor = i;
    else if (h.indexOf('linkgooglemaps') === 0) ix.link = i;
  });
  if (ix.nama == null || ix.status == null || ix.koor == null || ix.kec == null) return null;
  var g = function(r, k){ return ix[k] == null ? '' : (r[ix[k]] || ''); };
  return t.slice(1).map(function(r){
    return [g(r,'kode'), g(r,'nama'), g(r,'jenis'), g(r,'kel'), g(r,'kec'), g(r,'status'), g(r,'alamat'), g(r,'koor'), g(r,'link')];
  });
}
function parseCoord(s){
  var p = String(s || '').split(',').map(function(x){ return x.trim(); }).filter(Boolean);
  if (p.length === 4) p = [p[0] + '.' + p[1], p[2] + '.' + p[3]];
  if (p.length !== 2) return null;
  var la = parseFloat(p[0]), lo = parseFloat(p[1]);
  if (!isFinite(la) || !isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) return null;
  return [la, lo];
}
function category(jenis){
  var j = norm(jenis);
  if (j.indexOf('kelurahan') >= 0) return 'Kantor kelurahan';
  if (j.indexOf('kecamatan') >= 0) return 'Kantor kecamatan';
  if (j.indexOf('bank sampah') >= 0) return 'Bank sampah';
  if (/sekolah|\bsd\b|\bsmp\b|\bsma\b|\bsmk\b/.test(j)) return 'Sekolah';
  if (/warga|\brt\b|\brw\b/.test(j)) return 'Warga (RT/RW)';
  return 'Fasilitas lain';
}
/* Catatan akses otomatis: jenis lokasi Sekolah atau Warga, atau nama lokasi yang berupa nama sekolah */
var SCHOOL_NAME = /(^|[^a-z])(sd|sdn|sdit|smp|smpn|sma|sman|smk|smkn|mi|mts|man|tk|paud|sekolah|madrasah|pesantren)([^a-z]|$)/;
function shortAddress(a){
  return String(a || '').replace(/,\s*(Kec\.|Kecamatan|Kota Semarang|Semarang City)[\s\S]*$/i, '').trim();
}
function prepare(raw){
  var fixed = [], mobile = [];
  raw.forEach(function(a){
    var status = norm(a[5]).trim(), nama = String(a[1] || '').trim();
    if (!nama || (status !== 'aktif' && status !== 'mobile')) return;
    var c = parseCoord(a[7]);
    var r = {
      kode:String(a[0] || '').trim(), nama:nama, jenis:String(a[2] || '').trim(),
      kel:String(a[3] || '').trim(), kec:String(a[4] || '').trim(),
      alamat:shortAddress(a[6]), lat:c ? c[0] : null, lng:c ? c[1] : null,
      link:String(a[8] || '').trim()
    };
    r.cat = category(r.jenis);
    r.restricted = r.cat === 'Sekolah' || r.cat === 'Warga (RT/RW)' || SCHOOL_NAME.test(norm(r.nama));
    r.hay = squash([r.nama, r.jenis, r.kel, r.kec, a[6]].join(' '));
    r.kecKey = squash(r.kec);
    if (status === 'mobile' || /car free day|portabel|mobile|keliling/.test(norm(r.jenis))) mobile.push(r);
    else fixed.push(r);
  });
  return {fixed:fixed, mobile:mobile};
}
function liveURL(){
  return 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:csv&headers=1&sheet=' + encodeURIComponent(SHEET_TAB);
}
function loadLive(){
  if (!window.fetch) return Promise.reject(new Error('fetch'));
  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function(){ if (ctl) ctl.abort(); }, 9000);
  return fetch(liveURL(), {cache:'no-store', signal:ctl ? ctl.signal : undefined})
    .then(function(res){ if (!res.ok) throw new Error('http ' + res.status); return res.text(); })
    .then(function(text){
      clearTimeout(timer);
      var raw = fromCSV(text);
      if (!raw) throw new Error('format');
      var d = prepare(raw);
      if (!d.fixed.length) throw new Error('empty');
      return d;
    });
}

function haversine(a, b, c, d){
  var R = 6371000, t = Math.PI / 180;
  var x = Math.sin((c - a) * t / 2), y = Math.sin((d - b) * t / 2);
  var h = x * x + Math.cos(a * t) * Math.cos(c * t) * y * y;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}
function distParts(m){
  if (m < 1000) return [String(Math.max(10, Math.round(m / 10) * 10)), 'm'];
  if (m < 10000) return [(Math.round(m / 100) / 10).toFixed(1).replace('.', ','), 'km'];
  return [String(Math.round(m / 1000)), 'km'];
}
function fmtDist(m){ var p = distParts(m); return p[0] + ' ' + p[1]; }
function navURL(r){
  var pid = /[?&]query_place_id=([A-Za-z0-9_-]+)/.exec(r.link || '');
  if (r.lat != null){
    return 'https://www.google.com/maps/dir/?api=1&destination=' + r.lat + ',' + r.lng + (pid ? '&destination_place_id=' + pid[1] : '');
  }
  if (/^https:\/\/((www|maps)\.)?google\.[a-z.]+\/maps[\/?]|^https:\/\/maps\.app\.goo\.gl\/|^https:\/\/goo\.gl\/maps\//.test(r.link)) return r.link;
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.nama + ', ' + (r.alamat || r.kec) + ', Kota Semarang');
}

var STOP = {kelurahan:1, kecamatan:1, kel:1, kec:1, desa:1};
function tokens(q){
  var all = norm(q).split(/\s+/).map(function(t){ return t.replace(/[^a-z0-9]/g, ''); }).filter(Boolean);
  var kept = all.filter(function(t){ return !STOP[t]; });
  return kept.length ? kept : all;
}
function search(){
  var toks = tokens(state.q);
  var umum = function(r){ return !state.pub || !r.restricted; };
  var hit = function(r){ return toks.every(function(t){ return r.hay.indexOf(t) >= 0; }); };
  var base = state.fixed.filter(umum);
  if (!toks.length) return {kind:'all', rows:base};
  var rows = base.filter(hit);
  if (rows.length) return {kind:'match', rows:rows};
  if (state.fixed.some(hit)) return {kind:'terbatas', rows:state.fixed.filter(hit)};
  var sq = toks.join('');
  if (sq.length >= 3){
    var kels = [], kecs = [];
    Object.keys(GAZ).forEach(function(kec){
      GAZ[kec].forEach(function(kel){
        var k = squash(kel);
        if (k.indexOf(sq) >= 0 || toks.every(function(t){ return k.indexOf(t) >= 0; })){
          kels.push(kel);
          if (kecs.indexOf(kec) < 0) kecs.push(kec);
        }
      });
    });
    if (kecs.length && kecs.length <= 3){
      var keys = kecs.map(squash);
      var near = base.filter(function(r){ return keys.indexOf(r.kecKey) >= 0; });
      if (near.length) return {kind:'kec', rows:near, kels:kels, kecs:kecs};
    }
  }
  return {kind:'none', rows:[]};
}

/* ---------- Keadaan ---------- */
var state = {fixed:[], mobile:[], q:'', pub:true, pos:null, limit:FIRST, sel:null, shown:[], view:'cari', detail:null, note:'', wait:false};
var wide = window.matchMedia('(min-width:1000px)');

/* ---------- Pilihan pencarian ---------- */
function setSearch(v){ state.q = v; state.limit = FIRST; state.sel = null; }
function byCode(k){ return state.fixed.concat(state.mobile).filter(function(r){ return r.kode === k; })[0] || null; }
function place(r){ return [r.kel ? 'Kel. ' + r.kel : '', r.kec ? 'Kec. ' + r.kec : ''].filter(Boolean).join(', '); }
function short(r){ return r.kel === r.kec || !r.kel ? r.kec : r.kel + ', ' + r.kec; }
function withDist(r){ r.dist = state.pos && r.lat != null ? haversine(state.pos.lat, state.pos.lng, r.lat, r.lng) : null; return r; }

/* ---------- Daftar lokasi ---------- */
function navLink(r, cls){
  var a = el('a', cls || 'utama');
  a.href = navURL(r); a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', 'Petunjuk arah ke ' + r.nama + ' di Google Maps');
  a.appendChild(svg(ICON.arah));
  a.appendChild(el('span', '', 'Petunjuk arah'));
  return a;
}
function detailLink(r){
  var a = el('a', 'kedua', 'Detail');
  a.href = '#lokasi/' + encodeURIComponent(r.kode);
  a.setAttribute('aria-label', 'Detail ' + r.nama);
  return a;
}
function flagEl(tag){ return el(tag || 'p', 'batas', 'Mungkin tidak tersedia untuk umum'); }
function rowEl(r, i){
  var li = el('li', 'baris'), open = state.sel === r.kode;
  var b = el('button', 'buka');
  b.type = 'button';
  b.setAttribute('aria-expanded', String(open));
  b.setAttribute('data-kode', r.kode);
  var no = el('span', state.pos ? 'no' : 'no titik', state.pos ? String(i + 1) : '');
  no.setAttribute('aria-hidden', 'true');
  b.appendChild(no);
  var isi = el('span', 'isi');
  isi.appendChild(el('b', '', r.nama));
  isi.appendChild(el('small', '', short(r)));
  if (r.restricted) isi.appendChild(flagEl('span'));
  b.appendChild(isi);
  if (r.dist != null) b.appendChild(el('span', 'jarak', fmtDist(r.dist)));
  b.addEventListener('click', function(){ select(open ? null : r.kode, true); });
  li.appendChild(b);
  if (open){
    var ak = el('div', 'aksi');
    ak.appendChild(navLink(r));
    ak.appendChild(detailLink(r));
    li.appendChild(ak);
  }
  return li;
}
function select(kode, focus){
  state.sel = kode;
  var at = state.shown.map(function(r){ return r.kode; }).indexOf(kode);
  if (at >= state.limit) state.limit = at + 1;
  render(true);
  var b = kode && document.querySelector('.buka[data-kode="' + kode + '"]');
  if (b){ if (focus) b.focus({preventScroll:true}); b.scrollIntoView({block:'nearest'}); }
  if (kode) panTo(byCode(kode));
}
function render(keepMap){
  var res = search(), rows = res.rows.slice(), located = !!state.pos, q = state.q.trim();
  rows.forEach(withDist);
  rows.sort(function(a, b){
    if (located) return (a.dist == null ? 1e9 : a.dist) - (b.dist == null ? 1e9 : b.dist);
    return a.kec.localeCompare(b.kec, 'id') || a.nama.localeCompare(b.nama, 'id');
  });
  state.shown = rows;
  if (located && !keepMap && !state.sel && rows.length) state.sel = rows[0].kode;
  $('j-lokasi').textContent = located ? 'Terdekat dari Anda' : rows.length + ' lokasi drop box';
  var note = $('ket-lokasi'); note.textContent = '';
  if (state.wait) note.textContent = 'Mencari lokasi Anda. Izinkan akses lokasi bila browser bertanya.';
  else if (located){
    note.appendChild(document.createTextNode(rows.length && rows[0].dist > 40000 ? 'Lokasi Anda tampaknya berada di luar Kota Semarang. ' : 'Jarak garis lurus dari lokasi Anda. '));
    var off = el('button', 'tautan', 'Berhenti memakai lokasi');
    off.type = 'button';
    off.addEventListener('click', function(){ state.pos = null; state.sel = null; state.limit = FIRST; render(); });
    note.appendChild(off);
  } else note.textContent = state.note || 'Diurutkan per kecamatan.';
  $('dekat2').hidden = located || wide.matches;
  $('s-umum').setAttribute('aria-pressed', String(state.pub));
  $('s-semua').setAttribute('aria-pressed', String(!state.pub));

  var msg = '';
  if (res.kind === 'none') msg = 'Tidak ada drop box yang cocok dengan “' + q + '”. Periksa ejaan, atau ketik nama kecamatan.';
  else if (res.kind === 'terbatas') msg = 'Lokasi yang cocok dengan “' + q + '” mungkin tidak tersedia untuk umum.';
  else if (res.kind === 'kec') msg = (res.kels.length === 1 ? 'Belum ada drop box di Kelurahan ' + res.kels[0] + '. ' : 'Belum ada drop box di kelurahan yang cocok dengan “' + q + '”. ') + 'Berikut drop box di Kecamatan ' + joinDan(res.kecs) + '.';
  $('status').textContent = msg;
  $('status').hidden = !msg;

  var box = $('hasil'); box.textContent = '';
  rows.slice(0, state.limit).forEach(function(r, i){ box.appendChild(rowEl(r, i)); });
  box.hidden = !rows.length;
  $('lagi').hidden = rows.length <= state.limit;

  var kel = $('keliling'); kel.textContent = '';
  if (!q) state.mobile.forEach(function(m){
    var x = el('div', 'kartu catatan');
    x.appendChild(el('b', '', 'Drop box keliling: ' + m.nama));
    x.appendChild(document.createTextNode((m.alamat ? m.alamat + '. ' : '') + 'Tidak menetap di satu tempat, sehingga tidak dihitung dalam urutan jarak. '));
    var a = el('a', 'tautan', 'Lihat di Google Maps');
    a.href = navURL(m); a.target = '_blank'; a.rel = 'noopener';
    x.appendChild(a); kel.appendChild(x);
  });
  drawMap(!keepMap);
}
var kotaKunci = '', kotaPertama = true;
function drawCity(){
  var g = $('titik-kota'), NS = 'http://www.w3.org/2000/svg';
  var pts = state.fixed.filter(function(r){ return r.lat != null; }).map(function(r){
    return [Math.round((r.lng - 110.25) * 9925.46), Math.round((-6.92 - r.lat) * 10000)];
  });
  if (JSON.stringify(pts) === kotaKunci) return;
  kotaKunci = JSON.stringify(pts);
  g.textContent = '';
  var dot = function(p, cls, delay){
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', '31');
    c.setAttribute('class', cls);
    c.style.animationDelay = delay.toFixed(2) + 's';
    g.appendChild(c);
  };
  /* lima titik berdenyut bergantian */
  for (var i = 0; i < 5 && pts.length; i++) dot(pts[Math.floor((i + .5) * pts.length / 5)], 'riak', 2 + i * 1.2);
  pts.forEach(function(p, n){ dot(p, 't', .25 + p[0] / 2600 * .9 + n % 5 * .05); });
  if (kotaPertama){
    kotaPertama = false;
    g.setAttribute('class', 'baru');
    setTimeout(function(){ g.removeAttribute('class'); }, 2600);
  }
}
/* Gambar barang di beranda melompat sekali saat pertama terlihat */
if (window.IntersectionObserver){
  var baris = document.querySelector('#v-cari .empat');
  var io = new IntersectionObserver(function(e){
    if (!e[0].isIntersecting) return;
    io.disconnect();
    setTimeout(function(){ baris.classList.add('lompat'); }, 350);
  }, {threshold:.9});
  io.observe(baris);
}

/* Peta jalan OpenStreetMap di beranda, ditimpa di atas gambar batas kecamatan.
   Skala gambar: 1.488,82 px per derajat bujur, sudut kiri atas 110.09887 BT dan 6.83 LS. */
var ubinSiap = false;
function drawTiles(){
  if (ubinSiap || wide.matches) return;
  ubinSiap = true;
  var Z = ZOOM_KOTA, n = Math.pow(2, Z), k = 1488.82 * 360 / n, box = $('ubin');
  var my = function(lat){ var t = lat * Math.PI / 180; return (1 - Math.log(Math.tan(t) + 1 / Math.cos(t)) / Math.PI) / 2 * n; };
  var x0 = (110.09887 + 180) / 360 * n, y0 = my(-6.83);
  var w = Math.min(560, window.innerWidth), kiri = 421 - w / 2, kanan = 421 + w / 2;
  for (var x = Math.floor(x0 + kiri / k); x <= Math.floor(x0 + kanan / k); x++)
    for (var y = Math.floor(y0 + 120 / k); y <= Math.floor(y0 + 470 / k); y++){
      var im = new Image();
      im.alt = '';
      im.style.cssText = 'left:' + ((x - x0) * k).toFixed(2) + 'px;top:' + ((y - y0) * k).toFixed(2) + 'px;width:' + (k + .3).toFixed(2) + 'px;height:' + (k + .3).toFixed(2) + 'px';
      im.onload = function(){ this.className = 'siap'; };
      im.src = 'https://tile.openstreetmap.org/' + Z + '/' + x + '/' + y + '.png';
      box.appendChild(im);
    }
}

/* ---------- Detail ---------- */
function renderDetail(){
  var r = state.detail;
  if (!r) return;
  withDist(r);
  $('d-jenis').textContent = (r.jenis || r.cat) + (state.mobile.indexOf(r) >= 0 ? ', keliling' : ', aktif');
  $('d-jarak').textContent = r.dist != null ? fmtDist(r.dist) : '';
  $('d-nama').textContent = r.nama;
  var alamat = r.alamat;
  if (r.kel && squash(alamat).slice(-squash(r.kel).length) === squash(r.kel)) alamat = alamat.replace(/,[^,]*$/, '');
  $('d-alamat').textContent = [alamat, place(r)].filter(Boolean).join(', ');
  $('d-batas').hidden = !r.restricted;
  var a = $('d-arah'); a.textContent = '';
  a.appendChild(navLink(r));
}
function share(){
  var r = state.detail, b = $('bagikan');
  var url = location.href.split('#')[0] + '#lokasi/' + encodeURIComponent(r.kode);
  if (navigator.share){ navigator.share({title:'Drop Box Sampah B3: ' + r.nama, url:url}).catch(function(){}); return; }
  var done = function(t){ b.textContent = t; setTimeout(function(){ b.textContent = 'Bagikan'; }, 2200); };
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(function(){ done('Tautan disalin'); }, function(){ done('Gagal menyalin'); });
  else done('Salin dari bilah alamat');
}

/* ---------- Lokasi pengguna ---------- */
function setWait(on){
  state.wait = on;
  ['dekat', 'dekat2'].forEach(function(id){ $(id).disabled = on; $(id).lastElementChild.textContent = on ? 'Mencari lokasi Anda…' : 'Cari yang terdekat dari saya'; });
}
function locate(){
  setSearch(''); $('q').value = '';
  if (state.view !== 'lokasi') location.hash = '#lokasi';
  if (!navigator.geolocation){ state.note = 'Browser ini tidak mendukung pencarian lokasi. Cari dengan mengetik kelurahan atau kecamatan.'; render(); return; }
  setWait(true); render(true);
  navigator.geolocation.getCurrentPosition(function(p){
    setWait(false);
    state.pos = {lat:p.coords.latitude, lng:p.coords.longitude};
    state.note = ''; state.limit = FIRST; state.sel = null;
    render(); renderDetail();
  }, function(e){
    setWait(false);
    state.pos = null;
    state.note = e && e.code === 1
      ? 'Izin lokasi tidak diberikan. Anda tetap dapat mengetik kelurahan atau kecamatan, atau mengizinkan akses lokasi di pengaturan browser.'
      : 'Lokasi Anda tidak dapat ditentukan. Pastikan GPS aktif lalu coba lagi, atau ketik kelurahan atau kecamatan.';
    render();
  }, {enableHighAccuracy:true, timeout:12000, maximumAge:60000});
}

/* ---------- Peta ---------- */
var map = null, layer = null, loading = null;
function mapVisible(){ return wide.matches || state.view === 'lokasi' || state.view === 'detail'; }
function ensureMap(){
  if (map){ map.invalidateSize(); drawMap(true); return; }
  if (loading) return;
  loading = new Promise(function(ok, fail){
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'aset/leaflet.css';
    var css = new Promise(function(d){ l.onload = l.onerror = d; });
    document.head.insertBefore(l, document.head.firstChild);
    var s = document.createElement('script'); s.src = 'aset/leaflet.js';
    s.onload = function(){ css.then(ok); }; s.onerror = fail;
    document.head.appendChild(s);
  });
  loading.then(function(){
    $('peta').textContent = '';
    map = L.map('peta', {zoomControl:false}).setView([-7.02, 110.40], 11);
    L.control.zoom({position:'topright', zoomInTitle:'Perbesar', zoomOutTitle:'Perkecil'}).addTo(map);
    map.attributionControl.setPrefix(false).setPosition('topleft');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19,
      attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
    fetch('aset/batas.json').then(function(r){ return r.json(); }).then(function(b){
      L.polygon(b.map(function(x){ return [x]; }), {color:'#121212', weight:1.4, opacity:.45, dashArray:'5 5', fill:false, interactive:false}).addTo(map);
    }).catch(function(){});
    layer = L.layerGroup().addTo(map);
    if (!wide.matches) map.attributionControl.setPosition('bottomright');
    drawMap(true);
  }).catch(function(){
    loading = null;
    $('peta').textContent = '';
    $('peta').appendChild(el('p', 'petagagal', 'Peta tidak dapat dimuat. Daftar lokasi dan tombol Petunjuk arah tetap dapat dipakai.'));
  });
}
function pinIcon(size, cls, txt){
  var d = el('div', 'mk' + (cls ? ' ' + cls : ''), txt);
  return L.divIcon({className:'', html:d.outerHTML, iconSize:[size, size], iconAnchor:[size / 2, size / 2], popupAnchor:[0, -size / 2 + 2]});
}
function popup(r){
  var p = el('div');
  p.appendChild(el('p', 'pnama', r.nama));
  p.appendChild(el('p', 'kecil', place(r)));
  if (r.restricted) p.appendChild(flagEl());
  p.appendChild(navLink(r));
  var d = detailLink(r); d.className = 'kedua lebar'; p.appendChild(d);
  return p;
}
var redrawing = false;
function drawMap(fit){
  if (!map || !mapVisible()) return;
  redrawing = true; layer.clearLayers(); redrawing = false;
  var one = state.view === 'detail' ? state.detail : null, pts = [], opened = null;
  (one ? [one] : state.shown).forEach(function(r, i){
    if (r.lat == null) return;
    var on = !!one || r.kode === state.sel, num = !one && state.pos && i < state.limit;
    var icon = on ? pinIcon(38, 'pilih', num ? String(i + 1) : '') : num ? pinIcon(28, '', String(i + 1)) : pinIcon(16, 'kecil-titik', '');
    var m = L.marker([r.lat, r.lng], {icon:icon, title:r.nama, alt:r.nama, zIndexOffset:on ? 900 : num ? 300 : 0}).addTo(layer);
    if (wide.matches){
      m.bindPopup(popup(r), {closeButton:true, autoPanPadding:[30, 30]});
      if (on && !one) opened = m;
    }
    m.on('click', function(){ if (!one && state.sel !== r.kode) select(r.kode); });
    pts.push([r.lat, r.lng]);
  });
  if (state.pos) L.marker([state.pos.lat, state.pos.lng], {title:'Lokasi Anda', alt:'Lokasi Anda', zIndexOffset:600,
    icon:L.divIcon({className:'', html:'<div class="me"></div>', iconSize:[22, 22], iconAnchor:[11, 11]})}).addTo(layer);
  if (fit && pts.length){
    if (one) map.setView(pts[0], 16, {animate:false});
    else {
      var f = state.pos ? pts.slice(0, 4).concat([[state.pos.lat, state.pos.lng]]) : pts;
      map.fitBounds(f, wide.matches ? {paddingTopLeft:[60, 130], paddingBottomRight:[60, 150], maxZoom:15, animate:false}
                                    : {paddingTopLeft:[34, 40], paddingBottomRight:[34, 66], maxZoom:15, animate:false});
    }
  }
  if (opened) opened.openPopup();
}
function panTo(r){ if (map && mapVisible() && r && r.lat != null && !wide.matches) map.panTo([r.lat, r.lng]); }

/* ---------- Cek barang ---------- */
var cek = {sel:'Baterai', q:''};
function itemBtn(i, on, cb){
  var b = el('button', 'brg'); b.type = 'button';
  b.setAttribute('aria-pressed', String(on));
  var im = el('img'); im.src = 'aset/' + i.f + '.webp'; im.alt = ''; im.loading = 'lazy';
  b.appendChild(im); b.appendChild(el('span', '', i.n));
  b.addEventListener('click', cb);
  return b;
}
function renderCek(){
  var cur = BARANG.filter(function(i){ return i.n === cek.sel; })[0], g = KELOMPOK[cur.g], t = tokens(cek.q);
  $('panggung').style.background = g.bg;
  $('p-barang').src = 'aset/' + cur.f + '.webp';
  $('p-wadah').src = 'aset/bin_' + cur.g + '.webp';
  $('p-teks').textContent = cur.n + ' ke wadah ' + g.warna;
  $('p-ket').textContent = g.ket + '.';
  var box = $('grid-cek'); box.textContent = '';
  var hit = BARANG.filter(function(i){ var h = squash(i.n + ' ' + i.a); return t.every(function(x){ return h.indexOf(x) >= 0; }); });
  hit.forEach(function(i){ box.appendChild(itemBtn(i, i.n === cek.sel, function(){ cek.sel = i.n; renderCek(); window.scrollTo(0, 0); document.querySelector('.panel').scrollTop = 0; })); });
  $('cek-kosong').hidden = !!hit.length;
}

/* ---------- Hubungi DLH ---------- */
var hub = {mode:'jemput', warga:false, kg:10, tab:'elektronik', t:0};
function pilihan(){ return $('h-barang').value.split(',').map(function(x){ return x.trim(); }).filter(Boolean); }
function press(id, on){ $(id).setAttribute('aria-pressed', String(on)); }
function renderDaftar(){
  var tab = $('h-tab'), grid = $('h-grid'), pilih = pilihan();
  tab.textContent = ''; grid.textContent = '';
  Object.keys(KELOMPOK).forEach(function(k){
    var b = el('button', '', KELOMPOK[k].nama); b.type = 'button';
    b.setAttribute('aria-pressed', String(k === hub.tab));
    b.addEventListener('click', function(){ hub.tab = k; renderDaftar(); });
    tab.appendChild(b);
  });
  $('h-ket').textContent = KELOMPOK[hub.tab].ket + '. Ketuk barang yang Anda punya.';
  BARANG.forEach(function(i){
    if (i.g !== hub.tab) return;
    var on = pilih.indexOf(i.n) >= 0;
    grid.appendChild(itemBtn(i, on, function(){
      $('h-barang').value = (on ? pilih.filter(function(x){ return x !== i.n; }) : pilih.concat(i.n)).join(', ');
      renderDaftar(); renderPesan();
    }));
  });
}
function renderPesan(){
  var j = hub.mode === 'jemput', t = TANYA[hub.t];
  press('m-jemput', j); press('m-tanya', !j); press('a-rumah', !hub.warga); press('a-warga', hub.warga);
  $('f-jemput').hidden = !j; $('f-tanya').hidden = j; $('i-rt').hidden = !hub.warga;
  var buka = hub.warga ? 'Halo DLH, kami ingin Sampah B3 dari warga dijemput.' : 'Halo DLH, saya ingin Sampah B3 saya dijemput.';
  $('h-buka').textContent = buka;
  $('h-kg').textContent = '± ' + hub.kg + ' kg';
  $('kg-min').disabled = hub.kg <= 5;
  $('h-lab').textContent = t.lab; $('h-teks').placeholder = t.ph;
  [].forEach.call($('h-tanya').children, function(b, i){ b.setAttribute('aria-pressed', String(i === hub.t)); });
  var pesan = j ? buka + (hub.warga ? '\nNama RT/RW: ' + $('h-rt').value.trim() : '') + '\nBarangnya: ' + $('h-barang').value.trim() +
      '\nBeratnya: ± ' + hub.kg + ' kg\nAlamatnya: ' + $('h-alamat').value.trim() : t.buka + '\n' + $('h-teks').value.trim();
  $('kirim').href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(pesan);
  var kurang = j && hub.kg < 10;
  $('kirim').hidden = kurang; $('kurang').hidden = !kurang;
}
function setupHub(){
  TANYA.forEach(function(t, i){
    var b = el('button', 'tanya'); b.type = 'button';
    b.appendChild(el('i')); b.appendChild(el('span', '', t.n));
    b.addEventListener('click', function(){ if (hub.t !== i){ hub.t = i; $('h-teks').value = ''; } renderPesan(); });
    $('h-tanya').appendChild(b);
  });
  var on = function(id, f){ $(id).addEventListener('click', function(){ f(); renderPesan(); }); };
  on('m-jemput', function(){ hub.mode = 'jemput'; });
  on('m-tanya', function(){ hub.mode = 'tanya'; });
  on('a-rumah', function(){ hub.warga = false; });
  on('a-warga', function(){ hub.warga = true; });
  on('kg-min', function(){ hub.kg = Math.max(5, hub.kg - 5); });
  on('kg-plus', function(){ hub.kg += 5; });
  ['h-rt', 'h-barang', 'h-alamat', 'h-teks'].forEach(function(id){ $(id).addEventListener('input', function(){ if (id === 'h-barang') renderDaftar(); renderPesan(); }); });
  $('h-lipat').addEventListener('click', function(){
    var o = this.getAttribute('aria-expanded') !== 'true';
    this.setAttribute('aria-expanded', String(o)); $('h-daftar').hidden = !o;
  });
  renderDaftar(); renderPesan();
}

/* ---------- Pindah layar ---------- */
var pos = {}, JUDUL = {cari:'Cari Drop Box Sampah B3 Kota Semarang', lokasi:'Lokasi Drop Box Sampah B3', detail:'Detail lokasi', cek:'Cek barang Sampah B3', hubungi:'Hubungi DLH Kota Semarang'};
function scroller(){ return wide.matches ? document.querySelector('.panel') : (document.scrollingElement || document.documentElement); }
function route(){
  var h = location.hash.replace(/^#/, ''), v = 'cari', kode = null, old = state.view;
  if (h === 'lokasi') v = 'lokasi';
  else if (h.indexOf('lokasi/') === 0){ try { kode = decodeURIComponent(h.slice(7)); } catch (e){ kode = null; } v = 'detail'; }
  else if (h === 'cek' || h === 'hubungi') v = h;
  if (v === 'detail'){
    var r = byCode(kode);
    if (r) state.detail = r; else v = 'lokasi';
  }
  pos[old] = scroller().scrollTop;
  state.view = v;
  document.body.setAttribute('data-view', v);
  document.title = v === 'detail' ? state.detail.nama + ' | Drop Box Sampah B3' : JUDUL[v];
  var menu = v === 'cek' ? 'cek' : v === 'hubungi' ? 'hubungi' : 'cari';
  [].forEach.call(document.querySelectorAll('.menu a'), function(a){
    if (a.getAttribute('data-menu') === menu) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $('balik').href = v === 'detail' ? '#lokasi' : '#cari';
  $('balik').setAttribute('aria-label', v === 'detail' ? 'Kembali ke daftar lokasi' : 'Kembali ke beranda');
  if (v === 'detail') renderDetail();
  scroller().scrollTop = old === 'detail' && v === 'lokasi' ? (pos.lokasi || 0) : 0;
  if (mapVisible()) ensureMap();
  if (v === 'cari') drawTiles();
}

/* ---------- Mulai ---------- */
function apply(d){
  state.fixed = d.fixed; state.mobile = d.mobile;
  if (state.detail) state.detail = byCode(state.detail.kode) || state.detail;
  drawCity(); render(); renderDetail();
}
var timer = null;
$('q').addEventListener('input', function(e){
  clearTimeout(timer);
  var v = e.target.value;
  timer = setTimeout(function(){ setSearch(v); render(); }, 120);
});
$('buka-cari').addEventListener('click', function(){ location.hash = '#lokasi'; route(); $('q').focus(); });
$('dekat').addEventListener('click', locate);
$('dekat2').addEventListener('click', locate);
$('s-umum').addEventListener('click', function(){ state.pub = true; state.limit = FIRST; state.sel = null; render(); });
$('s-semua').addEventListener('click', function(){ state.pub = false; state.limit = FIRST; state.sel = null; render(); });
$('lagi').addEventListener('click', function(){
  var n = state.limit; state.limit += STEP; render(true);
  var b = document.querySelectorAll('.buka')[n]; if (b) b.focus({preventScroll:true});
});
$('bagikan').addEventListener('click', share);
$('qb').addEventListener('input', function(e){ cek.q = e.target.value; renderCek(); });
[].forEach.call(document.querySelectorAll('[data-barang]'), function(a){
  a.addEventListener('click', function(){ cek.sel = a.getAttribute('data-barang'); cek.q = ''; $('qb').value = ''; renderCek(); });
});
renderCek();
setupHub();
apply(prepare(SNAPSHOT));
route();
window.addEventListener('hashchange', route);
loadLive().then(apply).catch(function(){
  $('datanote').textContent = 'Data lokasi terbaru tidak dapat dimuat. Daftar ini menampilkan data per ' + SNAPSHOT_DATE + '.';
});
wide.addEventListener('change', function(){ render(true); if (mapVisible()) ensureMap(); });
})();
