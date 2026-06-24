// faultLinesData.js
// Türkiye Aktif (Diri) Fay Hatları - Genişletilmiş Veri Seti
// MTA Diri Fay Haritası referans alınarak oluşturulmuştur.
window.faultLinesJson = {
    "type": "FeatureCollection",
    "features": [
        // ===== KUZEY ANADOLU FAY HATTI (KAF) - ANA SEGMENT =====
        {
            "type": "Feature",
            "properties": { "name": "Kuzey Anadolu Fay Hattı (KAF) - Ana Hat", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.10, 40.60], [26.50, 40.62], [26.90, 40.65], [27.20, 40.68],
                    [27.60, 40.72], [28.00, 40.75], [28.40, 40.73], [28.80, 40.72],
                    [29.20, 40.73], [29.50, 40.74], [29.90, 40.72], [30.30, 40.70],
                    [30.60, 40.68], [30.90, 40.72], [31.30, 40.75], [31.60, 40.78],
                    [32.00, 40.82], [32.40, 40.85], [32.80, 40.88], [33.20, 40.90],
                    [33.60, 40.88], [34.00, 40.85], [34.40, 40.80], [34.80, 40.75],
                    [35.20, 40.70], [35.60, 40.62], [36.00, 40.55], [36.40, 40.45],
                    [36.80, 40.35], [37.20, 40.25], [37.60, 40.15], [38.00, 40.05],
                    [38.40, 39.95], [38.80, 39.88], [39.20, 39.82], [39.60, 39.78],
                    [40.00, 39.75], [40.40, 39.68], [40.80, 39.60], [41.00, 39.55],
                    [41.20, 39.50]
                ]
            }
        },
        // KAF - Kuzey Kol (Marmara Denizi altı)
        {
            "type": "Feature",
            "properties": { "name": "KAF Kuzey Kolu (Marmara Segmenti)", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.60, 40.35], [27.00, 40.50], [27.40, 40.62], [27.80, 40.70],
                    [28.20, 40.72], [28.60, 40.73], [29.00, 40.74], [29.40, 40.75],
                    [29.80, 40.76], [30.30, 40.72]
                ]
            }
        },
        // KAF - Güney Kol (İznik-Mekece Segmenti)
        {
            "type": "Feature",
            "properties": { "name": "KAF Güney Kolu (İznik-Mekece)", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [28.50, 40.42], [28.80, 40.45], [29.10, 40.43], [29.40, 40.45],
                    [29.70, 40.48], [30.00, 40.50], [30.30, 40.52], [30.60, 40.55],
                    [30.90, 40.60], [31.20, 40.65]
                ]
            }
        },
        // KAF - Düzce-Bolu Segmenti
        {
            "type": "Feature",
            "properties": { "name": "KAF Düzce-Bolu Segmenti", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [30.90, 40.72], [31.10, 40.74], [31.30, 40.74], [31.50, 40.73],
                    [31.70, 40.74], [31.90, 40.76], [32.10, 40.78]
                ]
            }
        },
        // KAF - Erzincan Segmenti
        {
            "type": "Feature",
            "properties": { "name": "KAF Erzincan Segmenti", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [38.80, 39.88], [39.10, 39.82], [39.40, 39.78], [39.70, 39.76],
                    [39.90, 39.75], [40.10, 39.73]
                ]
            }
        },

        // ===== DOĞU ANADOLU FAY HATTI (DAF) =====
        {
            "type": "Feature",
            "properties": { "name": "Doğu Anadolu Fay Hattı (DAF) - Ana Hat", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [35.50, 36.10], [35.70, 36.20], [35.90, 36.35], [36.10, 36.50],
                    [36.30, 36.65], [36.50, 36.80], [36.70, 36.95], [36.90, 37.10],
                    [37.10, 37.25], [37.30, 37.40], [37.50, 37.55], [37.70, 37.65],
                    [37.90, 37.80], [38.10, 37.95], [38.30, 38.10], [38.50, 38.25],
                    [38.70, 38.35], [38.90, 38.50], [39.10, 38.65], [39.30, 38.80],
                    [39.50, 38.90], [39.70, 39.05], [39.90, 39.20], [40.20, 39.35],
                    [40.50, 39.45], [40.80, 39.52], [41.00, 39.55], [41.20, 39.50]
                ]
            }
        },
        // DAF - Sürgü-Misis Segmenti
        {
            "type": "Feature",
            "properties": { "name": "DAF Sürgü-Misis Segmenti", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.00, 36.90], [36.30, 37.10], [36.60, 37.30], [36.90, 37.50],
                    [37.20, 37.60], [37.50, 37.70], [37.80, 37.85], [38.00, 38.00]
                ]
            }
        },
        // DAF - Çelikhan Segmenti
        {
            "type": "Feature",
            "properties": { "name": "DAF Çelikhan Segmenti", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [38.00, 38.10], [38.20, 38.22], [38.40, 38.35], [38.60, 38.45],
                    [38.80, 38.55], [39.00, 38.65]
                ]
            }
        },
        // DAF - Palu-Hazar Segmenti
        {
            "type": "Feature",
            "properties": { "name": "DAF Palu-Hazar Segmenti", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [39.00, 38.65], [39.20, 38.70], [39.40, 38.72], [39.60, 38.75],
                    [39.80, 38.80], [40.00, 38.85], [40.20, 38.90]
                ]
            }
        },

        // ===== BİTLİS-ZAGROS BINDIRME KUŞAĞI =====
        {
            "type": "Feature",
            "properties": { "name": "Bitlis-Zagros Bindirme Kuşağı", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [41.20, 39.50], [41.50, 39.30], [42.00, 39.00], [42.50, 38.50],
                    [43.00, 38.20], [43.50, 37.80], [43.80, 37.50], [44.00, 37.20],
                    [44.20, 37.00]
                ]
            }
        },
        // Muş Fayı
        {
            "type": "Feature",
            "properties": { "name": "Muş Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [41.00, 39.00], [41.30, 38.90], [41.60, 38.80], [41.90, 38.70],
                    [42.20, 38.65], [42.50, 38.60], [42.80, 38.55], [43.10, 38.50]
                ]
            }
        },
        // Van Fayı
        {
            "type": "Feature",
            "properties": { "name": "Van Fay Zonu", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [43.00, 38.80], [43.20, 38.65], [43.40, 38.50], [43.50, 38.35],
                    [43.60, 38.20]
                ]
            }
        },
        // Süphan Fayı
        {
            "type": "Feature",
            "properties": { "name": "Süphan Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [42.60, 39.00], [42.80, 38.85], [43.00, 38.70], [43.20, 38.55]
                ]
            }
        },

        // ===== EGE GRABEN SİSTEMİ =====
        // Gediz (Alaşehir) Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Gediz (Alaşehir) Grabeni", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.00, 38.70], [27.30, 38.65], [27.60, 38.58], [27.90, 38.52],
                    [28.20, 38.48], [28.50, 38.45], [28.80, 38.40], [29.10, 38.35]
                ]
            }
        },
        // Büyük Menderes Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Büyük Menderes Grabeni", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.20, 37.60], [27.50, 37.65], [27.80, 37.68], [28.10, 37.72],
                    [28.40, 37.75], [28.70, 37.78], [29.00, 37.80], [29.30, 37.82],
                    [29.60, 37.80]
                ]
            }
        },
        // Küçük Menderes Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Küçük Menderes Grabeni", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.80, 38.00], [27.10, 38.05], [27.40, 38.08], [27.70, 38.12],
                    [28.00, 38.15], [28.30, 38.10]
                ]
            }
        },
        // Simav Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Simav Grabeni", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [28.50, 39.10], [28.80, 39.05], [29.10, 39.00], [29.40, 38.95],
                    [29.70, 38.90]
                ]
            }
        },
        // Bakırçay Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Bakırçay Grabeni", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.80, 39.00], [27.10, 39.05], [27.40, 39.10], [27.70, 39.08],
                    [28.00, 39.05]
                ]
            }
        },
        // İzmir Fayı
        {
            "type": "Feature",
            "properties": { "name": "İzmir Fay Zonu", "type": "minor", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.70, 38.40], [26.90, 38.42], [27.10, 38.45], [27.30, 38.42],
                    [27.50, 38.38]
                ]
            }
        },
        // Manisa Fayı
        {
            "type": "Feature",
            "properties": { "name": "Manisa Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.30, 38.65], [27.50, 38.58], [27.70, 38.52], [27.90, 38.48]
                ]
            }
        },
        // Denizli Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Denizli Grabeni", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [28.80, 37.70], [29.00, 37.75], [29.20, 37.78], [29.40, 37.80],
                    [29.60, 37.78]
                ]
            }
        },
        // Soma-Kırkağaç Fayı
        {
            "type": "Feature",
            "properties": { "name": "Soma-Kırkağaç Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.50, 39.20], [27.70, 39.15], [27.90, 39.10], [28.10, 39.05]
                ]
            }
        },
        // Bergama Fayı
        {
            "type": "Feature",
            "properties": { "name": "Bergama Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.90, 39.15], [27.10, 39.12], [27.30, 39.10], [27.50, 39.08]
                ]
            }
        },

        // ===== FETHİYE-BURDUR FAY ZONU =====
        {
            "type": "Feature",
            "properties": { "name": "Fethiye-Burdur Fay Zonu", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.00, 36.60], [29.20, 36.80], [29.40, 37.00], [29.60, 37.20],
                    [29.80, 37.40], [30.00, 37.55], [30.20, 37.70], [30.40, 37.80],
                    [30.60, 37.90]
                ]
            }
        },
        // Burdur Fayı
        {
            "type": "Feature",
            "properties": { "name": "Burdur Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.80, 37.60], [30.00, 37.70], [30.20, 37.75], [30.40, 37.80],
                    [30.60, 37.82]
                ]
            }
        },
        // Acıgöl Fayı
        {
            "type": "Feature",
            "properties": { "name": "Acıgöl Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.80, 37.70], [30.00, 37.78], [30.20, 37.85], [30.40, 37.90]
                ]
            }
        },

        // ===== ECEMİŞ FAY ZONU =====
        {
            "type": "Feature",
            "properties": { "name": "Ecemiş Fay Zonu", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [34.60, 36.50], [34.70, 36.70], [34.80, 36.90], [34.90, 37.10],
                    [35.00, 37.30], [35.10, 37.50], [35.15, 37.70], [35.20, 37.90],
                    [35.25, 38.10], [35.30, 38.30]
                ]
            }
        },

        // ===== TUZ GÖLÜ FAY ZONU =====
        {
            "type": "Feature",
            "properties": { "name": "Tuz Gölü Fay Zonu", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [33.00, 37.80], [33.10, 38.00], [33.20, 38.20], [33.30, 38.40],
                    [33.40, 38.60], [33.50, 38.80], [33.55, 39.00], [33.60, 39.20],
                    [33.65, 39.40]
                ]
            }
        },

        // ===== ANKARA CIVARI FAYLARI =====
        // Kırıkkale Fayı
        {
            "type": "Feature",
            "properties": { "name": "Kırıkkale Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [33.20, 39.70], [33.50, 39.75], [33.80, 39.80], [34.10, 39.85]
                ]
            }
        },
        // Eskişehir Fay Zonu
        {
            "type": "Feature",
            "properties": { "name": "Eskişehir Fay Zonu", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.80, 39.60], [30.10, 39.65], [30.40, 39.70], [30.70, 39.75],
                    [31.00, 39.80], [31.30, 39.82], [31.60, 39.80]
                ]
            }
        },

        // ===== HATAY-K.MARAŞ BÖLGE FAYLARI =====
        // Amanos Fayı
        {
            "type": "Feature",
            "properties": { "name": "Amanos Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.00, 36.00], [36.10, 36.15], [36.20, 36.30], [36.30, 36.45],
                    [36.35, 36.60], [36.40, 36.75]
                ]
            }
        },
        // Karasu Fayı
        {
            "type": "Feature",
            "properties": { "name": "Karasu Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.10, 36.20], [36.20, 36.40], [36.25, 36.60], [36.30, 36.80],
                    [36.35, 37.00]
                ]
            }
        },

        // ===== BATI ANADOLU EK FAYLARI =====
        // Yenice-Gönen Fayı
        {
            "type": "Feature",
            "properties": { "name": "Yenice-Gönen Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.20, 40.10], [27.40, 40.05], [27.60, 40.00], [27.80, 39.95],
                    [28.00, 39.90]
                ]
            }
        },
        // Edremit Fayı
        {
            "type": "Feature",
            "properties": { "name": "Edremit Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.60, 39.60], [26.80, 39.58], [27.00, 39.55], [27.20, 39.52],
                    [27.40, 39.50]
                ]
            }
        },
        // Burhaniye Fayı
        {
            "type": "Feature",
            "properties": { "name": "Burhaniye Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.80, 39.55], [27.00, 39.48], [27.20, 39.42], [27.40, 39.38]
                ]
            }
        },
        // Havran Fayı
        {
            "type": "Feature",
            "properties": { "name": "Havran Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.00, 39.60], [27.10, 39.52], [27.20, 39.45], [27.30, 39.38]
                ]
            }
        },
        // Etili Fayı (Çanakkale)
        {
            "type": "Feature",
            "properties": { "name": "Etili (Çanakkale) Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.30, 39.80], [26.50, 39.85], [26.70, 39.90], [26.90, 39.92]
                ]
            }
        },

        // ===== ANTALYA KÖRFEZ FAYLARI =====
        // Isparta Büklümü
        {
            "type": "Feature",
            "properties": { "name": "Isparta Büklümü Fay Zonu", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [30.40, 37.50], [30.50, 37.60], [30.60, 37.75], [30.70, 37.85],
                    [30.75, 37.95]
                ]
            }
        },
        // Akşehir-Afyon Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Akşehir-Afyon Grabeni", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [30.30, 38.00], [30.50, 38.15], [30.70, 38.30], [30.90, 38.45],
                    [31.10, 38.55], [31.30, 38.65]
                ]
            }
        },
        // Antalya Körfezi Fayı
        {
            "type": "Feature",
            "properties": { "name": "Antalya Körfez Fayı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.80, 36.60], [30.10, 36.65], [30.40, 36.70], [30.70, 36.75],
                    [31.00, 36.80]
                ]
            }
        },

        // ===== İÇ ANADOLU FAYLARI =====
        // Yalvaç Fayı
        {
            "type": "Feature",
            "properties": { "name": "Yalvaç Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [31.00, 38.15], [31.20, 38.10], [31.40, 38.05], [31.60, 38.00]
                ]
            }
        },
        // Cihanbeyli Fayı
        {
            "type": "Feature",
            "properties": { "name": "Cihanbeyli Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [32.60, 38.50], [32.80, 38.60], [33.00, 38.65], [33.20, 38.70]
                ]
            }
        },
        // Salanda Fayı (Niğde)
        {
            "type": "Feature",
            "properties": { "name": "Salanda Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [34.50, 37.80], [34.60, 38.00], [34.70, 38.15], [34.80, 38.30]
                ]
            }
        },

        // ===== SİVAS-TOKAT BÖLGE FAYLARI =====
        // Almus Fayı
        {
            "type": "Feature",
            "properties": { "name": "Almus Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.20, 40.10], [36.40, 40.20], [36.60, 40.30], [36.80, 40.35],
                    [37.00, 40.35]
                ]
            }
        },
        // Ezinepazarı Fayı
        {
            "type": "Feature",
            "properties": { "name": "Ezinepazarı Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [35.60, 40.20], [35.80, 40.25], [36.00, 40.30], [36.20, 40.35]
                ]
            }
        },
        // Sivas Fayı
        {
            "type": "Feature",
            "properties": { "name": "Sivas Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.40, 39.50], [36.70, 39.55], [37.00, 39.60], [37.30, 39.65],
                    [37.50, 39.70]
                ]
            }
        },

        // ===== DOĞU ANADOLU EK FAYLARI =====
        // Ağrı (Doğubayazıt) Fayı
        {
            "type": "Feature",
            "properties": { "name": "Doğubayazıt Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [43.50, 39.80], [43.70, 39.70], [43.90, 39.65], [44.10, 39.60]
                ]
            }
        },
        // Iğdır Fayı
        {
            "type": "Feature",
            "properties": { "name": "Iğdır Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [43.60, 39.95], [43.80, 39.90], [44.00, 39.88], [44.20, 39.85]
                ]
            }
        },
        // Çaldıran Fayı
        {
            "type": "Feature",
            "properties": { "name": "Çaldıran Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [43.50, 39.20], [43.70, 39.15], [43.90, 39.10], [44.10, 39.05]
                ]
            }
        },
        // Horasan-Tekman Fayı
        {
            "type": "Feature",
            "properties": { "name": "Horasan-Tekman Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [42.00, 39.90], [42.30, 39.85], [42.60, 39.80], [42.90, 39.75],
                    [43.10, 39.72]
                ]
            }
        },
        // Karlıova Üçlü Eklemi (KAF-DAF Kavşağı)
        {
            "type": "Feature",
            "properties": { "name": "Karlıova Üçlü Eklemi", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [40.80, 39.60], [41.00, 39.55], [41.20, 39.50], [41.40, 39.45],
                    [41.60, 39.40]
                ]
            }
        },
        // Varto Fayı
        {
            "type": "Feature",
            "properties": { "name": "Varto Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [41.20, 39.50], [41.40, 39.35], [41.60, 39.20], [41.80, 39.10]
                ]
            }
        },

        // ===== KARADENİZ KIYI FAYLARI =====
        // Trabzon-Rize Kıyı Fayı
        {
            "type": "Feature",
            "properties": { "name": "Doğu Karadeniz Kıyı Fayı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [39.50, 41.00], [39.80, 40.95], [40.10, 40.90], [40.40, 40.85],
                    [40.70, 40.80], [41.00, 40.75]
                ]
            }
        },

        // ===== GÜNEYDOĞU ANADOLU FAYLARI =====
        // Suriye Sınırı Fayı
        {
            "type": "Feature",
            "properties": { "name": "Ölüdeniz Transform Fayı (Güneydoğu)", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.00, 35.80], [36.10, 36.00], [36.15, 36.20], [36.20, 36.40],
                    [36.25, 36.60]
                ]
            }
        },

        // ===== MARMARA DENİZİ ALT FAYLARI =====
        // Adalar Fayı
        {
            "type": "Feature",
            "properties": { "name": "Adalar (Prens Adaları) Fay Segmenti", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [28.80, 40.85], [29.00, 40.82], [29.10, 40.78], [29.20, 40.74],
                    [29.30, 40.72]
                ]
            }
        },
        // Yalova-Çınarcık Segmenti
        {
            "type": "Feature",
            "properties": { "name": "Yalova-Çınarcık Fay Segmenti", "type": "major", "risk": "very-high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.20, 40.68], [29.30, 40.65], [29.40, 40.62], [29.50, 40.60],
                    [29.60, 40.58]
                ]
            }
        },
        // Ganos Fayı (Tekirdağ)
        {
            "type": "Feature",
            "properties": { "name": "Ganos (Tekirdağ) Fay Segmenti", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.50, 40.55], [26.80, 40.58], [27.10, 40.60], [27.40, 40.62],
                    [27.60, 40.65]
                ]
            }
        },
        // Saros Fayı (Çanakkale Boğazı)
        {
            "type": "Feature",
            "properties": { "name": "Saros Fay Segmenti", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [26.00, 40.40], [26.20, 40.45], [26.40, 40.50], [26.60, 40.55]
                ]
            }
        },

        // ===== BATI AKDENİZ FAYLARI =====
        // Muğla-Datça Fayı
        {
            "type": "Feature",
            "properties": { "name": "Datça Fay Zonu", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.50, 36.70], [27.70, 36.72], [27.90, 36.74], [28.10, 36.76],
                    [28.30, 36.78]
                ]
            }
        },
        // Gökova Grabeni
        {
            "type": "Feature",
            "properties": { "name": "Gökova Grabeni", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.30, 36.90], [27.60, 36.95], [27.90, 37.00], [28.20, 37.05],
                    [28.50, 37.10]
                ]
            }
        },
        // Ören Fayı
        {
            "type": "Feature",
            "properties": { "name": "Ören Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [27.90, 37.10], [28.10, 37.15], [28.30, 37.20], [28.50, 37.25]
                ]
            }
        },
        // Muğla Fayı
        {
            "type": "Feature",
            "properties": { "name": "Muğla Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [28.20, 37.10], [28.40, 37.18], [28.60, 37.25], [28.80, 37.32]
                ]
            }
        },

        // ===== ORTA ANADOLU EK FAYLARI =====
        // Sakarya Fayı
        {
            "type": "Feature",
            "properties": { "name": "Sakarya Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [30.10, 40.55], [30.30, 40.58], [30.50, 40.62], [30.70, 40.65],
                    [30.90, 40.68]
                ]
            }
        },
        // Hendek Fayı
        {
            "type": "Feature",
            "properties": { "name": "Hendek Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [30.50, 40.72], [30.70, 40.70], [30.80, 40.68], [30.90, 40.65]
                ]
            }
        },
        // Yenişehir Fayı (Bursa)
        {
            "type": "Feature",
            "properties": { "name": "Yenişehir (Bursa) Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.20, 40.20], [29.40, 40.22], [29.60, 40.25], [29.80, 40.28]
                ]
            }
        },
        // İnegöl Fayı
        {
            "type": "Feature",
            "properties": { "name": "İnegöl Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.40, 40.08], [29.60, 40.10], [29.80, 40.12], [30.00, 40.15]
                ]
            }
        },
        // Kütahya Fayı
        {
            "type": "Feature",
            "properties": { "name": "Kütahya Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.60, 39.30], [29.80, 39.35], [30.00, 39.40], [30.20, 39.45],
                    [30.40, 39.50]
                ]
            }
        },

        // ===== ELBİSTAN-GÖKSUN FAYLARI =====
        {
            "type": "Feature",
            "properties": { "name": "Elbistan Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.80, 38.00], [37.00, 38.10], [37.20, 38.15], [37.40, 38.20],
                    [37.60, 38.25]
                ]
            }
        },
        // Göksun Fayı
        {
            "type": "Feature",
            "properties": { "name": "Göksun Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [36.40, 37.90], [36.60, 38.00], [36.80, 38.08], [37.00, 38.12]
                ]
            }
        },

        // ===== ELAZIĞ-BİNGÖL FAYLARI =====
        // Karakoçan Fayı
        {
            "type": "Feature",
            "properties": { "name": "Karakoçan Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [39.80, 38.95], [40.00, 39.00], [40.20, 39.05], [40.40, 39.10]
                ]
            }
        },
        // Bingöl Fayı
        {
            "type": "Feature",
            "properties": { "name": "Bingöl Fay Hattı", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [40.30, 39.10], [40.50, 39.00], [40.70, 38.90], [40.90, 38.85]
                ]
            }
        },

        // ===== MALATYA-OVACIK FAYLARI =====
        {
            "type": "Feature",
            "properties": { "name": "Ovacık Fay Zonu", "type": "minor", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [38.50, 39.40], [38.70, 39.35], [38.90, 39.30], [39.10, 39.20],
                    [39.30, 39.10], [39.50, 39.00]
                ]
            }
        },
        // Malatya Fayı
        {
            "type": "Feature",
            "properties": { "name": "Malatya Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [38.00, 38.30], [38.20, 38.35], [38.40, 38.40], [38.60, 38.42]
                ]
            }
        },

        // ===== AKDENİZ KIYISI FAYLARI =====
        // Kıbrıs Yayı (Türkiye güneyinde)
        {
            "type": "Feature",
            "properties": { "name": "Kıbrıs Yay Fayı (Akdeniz)", "type": "major", "risk": "high" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [29.00, 35.50], [30.00, 35.30], [31.00, 35.20], [32.00, 35.10],
                    [33.00, 35.10], [34.00, 35.20], [35.00, 35.50], [35.50, 35.80]
                ]
            }
        },
        // Mersin Offshore Fayı
        {
            "type": "Feature",
            "properties": { "name": "Mersin Açığı Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [33.50, 36.20], [33.80, 36.30], [34.10, 36.35], [34.40, 36.40],
                    [34.70, 36.42]
                ]
            }
        },
        // Silifke Fayı
        {
            "type": "Feature",
            "properties": { "name": "Silifke Fay Hattı", "type": "minor", "risk": "medium" },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [33.60, 36.30], [33.80, 36.38], [34.00, 36.42], [34.20, 36.45]
                ]
            }
        }
    ]
};
