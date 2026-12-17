'use strict';
// PhoneBox interface translations for the simpler settings page: the Phone area, the folded "Not in use" list,
// the header theme's scope and the headings inside Display. See docs/DEVELOPMENT.md for the locale checks.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {
    "strings": {
      "s.area.phone": "Phone",
      "s.idx.unused": "Not in use",
      "s.hdr.themeHint": "Only changes how this settings page looks, not the phone's panel.",
      "s.display.sec.look": "Colours & wallpaper",
      "s.display.sec.screen": "Screen & power",
      "s.display.sec.time": "Date & time",
      "s.display.sec.alerts": "Sounds & vibration",
      "s.display.sec.night": "Brightness & night screen"
    }
  },
  "tr": {
    "strings": {
      "s.area.phone": "Telefon",
      "s.idx.unused": "Kullanılmıyor",
      "s.hdr.themeHint": "Yalnızca bu ayarlar sayfasının görünümünü değiştirir, telefonun panelini değil.",
      "s.display.sec.look": "Renkler ve duvar kâğıdı",
      "s.display.sec.screen": "Ekran ve güç",
      "s.display.sec.time": "Tarih ve saat",
      "s.display.sec.alerts": "Sesler ve titreşim",
      "s.display.sec.night": "Parlaklık ve gece ekranı"
    }
  },
  "de": {
    "strings": {
      "s.area.phone": "Telefon",
      "s.idx.unused": "Nicht verwendet",
      "s.hdr.themeHint": "Ändert nur das Aussehen dieser Einstellungsseite, nicht das Panel auf dem Telefon.",
      "s.display.sec.look": "Farben & Hintergrundbild",
      "s.display.sec.screen": "Bildschirm & Energie",
      "s.display.sec.time": "Datum & Uhrzeit",
      "s.display.sec.alerts": "Töne & Vibration",
      "s.display.sec.night": "Helligkeit & Nachtbildschirm"
    }
  },
  "fr": {
    "strings": {
      "s.area.phone": "Téléphone",
      "s.idx.unused": "Non utilisés",
      "s.hdr.themeHint": "Change uniquement l'apparence de cette page de réglages, pas le panneau du téléphone.",
      "s.display.sec.look": "Couleurs et fond d'écran",
      "s.display.sec.screen": "Écran et alimentation",
      "s.display.sec.time": "Date et heure",
      "s.display.sec.alerts": "Sons et vibration",
      "s.display.sec.night": "Luminosité et écran de nuit"
    }
  },
  "es": {
    "strings": {
      "s.area.phone": "Teléfono",
      "s.idx.unused": "Sin usar",
      "s.hdr.themeHint": "Solo cambia el aspecto de esta página de ajustes, no el panel del teléfono.",
      "s.display.sec.look": "Colores y fondo de pantalla",
      "s.display.sec.screen": "Pantalla y energía",
      "s.display.sec.time": "Fecha y hora",
      "s.display.sec.alerts": "Sonidos y vibración",
      "s.display.sec.night": "Brillo y pantalla nocturna"
    }
  },
  "it": {
    "strings": {
      "s.area.phone": "Telefono",
      "s.idx.unused": "Non in uso",
      "s.hdr.themeHint": "Cambia solo l'aspetto di questa pagina delle impostazioni, non il pannello del telefono.",
      "s.display.sec.look": "Colori e sfondo",
      "s.display.sec.screen": "Schermo e alimentazione",
      "s.display.sec.time": "Data e ora",
      "s.display.sec.alerts": "Suoni e vibrazione",
      "s.display.sec.night": "Luminosità e schermata notturna"
    }
  },
  "pt": {
    "strings": {
      "s.area.phone": "Telemóvel",
      "s.idx.unused": "Não utilizados",
      "s.hdr.themeHint": "Muda apenas o aspeto desta página de definições, não o painel do telemóvel.",
      "s.display.sec.look": "Cores e imagem de fundo",
      "s.display.sec.screen": "Ecrã e energia",
      "s.display.sec.time": "Data e hora",
      "s.display.sec.alerts": "Sons e vibração",
      "s.display.sec.night": "Brilho e ecrã noturno"
    }
  },
  "pt-BR": {
    "strings": {
      "s.area.phone": "Celular",
      "s.idx.unused": "Não usados",
      "s.hdr.themeHint": "Muda apenas a aparência desta página de configurações, não o painel do celular.",
      "s.display.sec.look": "Cores e papel de parede",
      "s.display.sec.screen": "Tela e energia",
      "s.display.sec.time": "Data e hora",
      "s.display.sec.alerts": "Sons e vibração",
      "s.display.sec.night": "Brilho e tela noturna"
    }
  },
  "ro": {
    "strings": {
      "s.area.phone": "Telefon",
      "s.idx.unused": "Nefolosite",
      "s.hdr.themeHint": "Schimbă doar aspectul acestei pagini de setări, nu panoul telefonului.",
      "s.display.sec.look": "Culori și imagine de fundal",
      "s.display.sec.screen": "Ecran și alimentare",
      "s.display.sec.time": "Data și ora",
      "s.display.sec.alerts": "Sunete și vibrații",
      "s.display.sec.night": "Luminozitate și ecran de noapte"
    }
  },
  "nl": {
    "strings": {
      "s.area.phone": "Telefoon",
      "s.idx.unused": "Niet in gebruik",
      "s.hdr.themeHint": "Verandert alleen hoe deze instellingenpagina eruitziet, niet het paneel op de telefoon.",
      "s.display.sec.look": "Kleuren & achtergrond",
      "s.display.sec.screen": "Scherm & energie",
      "s.display.sec.time": "Datum & tijd",
      "s.display.sec.alerts": "Geluiden & trillen",
      "s.display.sec.night": "Helderheid & nachtscherm"
    }
  },
  "pl": {
    "strings": {
      "s.area.phone": "Telefon",
      "s.idx.unused": "Nieużywane",
      "s.hdr.themeHint": "Zmienia tylko wygląd tej strony ustawień, nie panel na telefonie.",
      "s.display.sec.look": "Kolory i tapeta",
      "s.display.sec.screen": "Ekran i zasilanie",
      "s.display.sec.time": "Data i godzina",
      "s.display.sec.alerts": "Dźwięki i wibracje",
      "s.display.sec.night": "Jasność i ekran nocny"
    }
  },
  "ru": {
    "strings": {
      "s.area.phone": "Телефон",
      "s.idx.unused": "Не используются",
      "s.hdr.themeHint": "Меняет только вид этой страницы настроек, а не панель на телефоне.",
      "s.display.sec.look": "Цвета и обои",
      "s.display.sec.screen": "Экран и питание",
      "s.display.sec.time": "Дата и время",
      "s.display.sec.alerts": "Звуки и вибрация",
      "s.display.sec.night": "Яркость и ночной экран"
    }
  },
  "el": {
    "strings": {
      "s.area.phone": "Τηλέφωνο",
      "s.idx.unused": "Εκτός χρήσης",
      "s.hdr.themeHint": "Αλλάζει μόνο την εμφάνιση αυτής της σελίδας ρυθμίσεων, όχι τον πίνακα του τηλεφώνου.",
      "s.display.sec.look": "Χρώματα και ταπετσαρία",
      "s.display.sec.screen": "Οθόνη και ενέργεια",
      "s.display.sec.time": "Ημερομηνία και ώρα",
      "s.display.sec.alerts": "Ήχοι και δόνηση",
      "s.display.sec.night": "Φωτεινότητα και νυχτερινή οθόνη"
    }
  },
  "vi": {
    "strings": {
      "s.area.phone": "Điện thoại",
      "s.idx.unused": "Chưa dùng",
      "s.hdr.themeHint": "Chỉ đổi giao diện của trang cài đặt này, không đổi bảng điều khiển trên điện thoại.",
      "s.display.sec.look": "Màu sắc và hình nền",
      "s.display.sec.screen": "Màn hình và nguồn",
      "s.display.sec.time": "Ngày và giờ",
      "s.display.sec.alerts": "Âm thanh và rung",
      "s.display.sec.night": "Độ sáng và màn hình đêm"
    }
  },
  "zh": {
    "strings": {
      "s.area.phone": "手机",
      "s.idx.unused": "未使用",
      "s.hdr.themeHint": "仅更改此设置页面的外观，不影响手机上的面板。",
      "s.display.sec.look": "颜色与壁纸",
      "s.display.sec.screen": "屏幕与电源",
      "s.display.sec.time": "日期与时间",
      "s.display.sec.alerts": "声音与振动",
      "s.display.sec.night": "亮度与夜间屏幕"
    }
  },
  "ja": {
    "strings": {
      "s.area.phone": "スマートフォン",
      "s.idx.unused": "未使用",
      "s.hdr.themeHint": "この設定ページの見た目だけを変更します。スマートフォンのパネルは変わりません。",
      "s.display.sec.look": "色と壁紙",
      "s.display.sec.screen": "画面と電源",
      "s.display.sec.time": "日付と時刻",
      "s.display.sec.alerts": "サウンドとバイブレーション",
      "s.display.sec.night": "明るさと夜間画面"
    }
  },
  "ko": {
    "strings": {
      "s.area.phone": "휴대폰",
      "s.idx.unused": "사용 안 함",
      "s.hdr.themeHint": "이 설정 페이지의 모양만 바꾸며 휴대폰 패널은 바뀌지 않습니다.",
      "s.display.sec.look": "색상 및 배경화면",
      "s.display.sec.screen": "화면 및 전원",
      "s.display.sec.time": "날짜 및 시간",
      "s.display.sec.alerts": "소리 및 진동",
      "s.display.sec.night": "밝기 및 야간 화면"
    }
  },
  "id": {
    "strings": {
      "s.area.phone": "Ponsel",
      "s.idx.unused": "Tidak dipakai",
      "s.hdr.themeHint": "Hanya mengubah tampilan halaman pengaturan ini, bukan panel di ponsel.",
      "s.display.sec.look": "Warna & wallpaper",
      "s.display.sec.screen": "Layar & daya",
      "s.display.sec.time": "Tanggal & waktu",
      "s.display.sec.alerts": "Suara & getar",
      "s.display.sec.night": "Kecerahan & layar malam"
    }
  },
  "th": {
    "strings": {
      "s.area.phone": "โทรศัพท์",
      "s.idx.unused": "ไม่ได้ใช้",
      "s.hdr.themeHint": "เปลี่ยนเฉพาะหน้าตาของหน้าการตั้งค่านี้ ไม่ใช่แผงบนโทรศัพท์",
      "s.display.sec.look": "สีและวอลเปเปอร์",
      "s.display.sec.screen": "หน้าจอและพลังงาน",
      "s.display.sec.time": "วันที่และเวลา",
      "s.display.sec.alerts": "เสียงและการสั่น",
      "s.display.sec.night": "ความสว่างและหน้าจอกลางคืน"
    }
  },
  "uk": {
    "strings": {
      "s.area.phone": "Телефон",
      "s.idx.unused": "Не використовуються",
      "s.hdr.themeHint": "Змінює лише вигляд цієї сторінки налаштувань, а не панель на телефоні.",
      "s.display.sec.look": "Кольори та шпалери",
      "s.display.sec.screen": "Екран і живлення",
      "s.display.sec.time": "Дата й час",
      "s.display.sec.alerts": "Звуки та вібрація",
      "s.display.sec.night": "Яскравість і нічний екран"
    }
  },
  "hi": {
    "strings": {
      "s.area.phone": "फ़ोन",
      "s.idx.unused": "उपयोग में नहीं",
      "s.hdr.themeHint": "केवल इस सेटिंग पेज का रूप बदलता है, फ़ोन का पैनल नहीं।",
      "s.display.sec.look": "रंग और वॉलपेपर",
      "s.display.sec.screen": "स्क्रीन और पावर",
      "s.display.sec.time": "तारीख और समय",
      "s.display.sec.alerts": "ध्वनि और कंपन",
      "s.display.sec.night": "चमक और रात की स्क्रीन"
    }
  },
  "cs": {
    "strings": {
      "s.area.phone": "Telefon",
      "s.idx.unused": "Nepoužívané",
      "s.hdr.themeHint": "Mění jen vzhled této stránky nastavení, ne panel v telefonu.",
      "s.display.sec.look": "Barvy a tapeta",
      "s.display.sec.screen": "Obrazovka a napájení",
      "s.display.sec.time": "Datum a čas",
      "s.display.sec.alerts": "Zvuky a vibrace",
      "s.display.sec.night": "Jas a noční obrazovka"
    }
  },
  "ar": {
    "strings": {
      "s.area.phone": "الهاتف",
      "s.idx.unused": "غير مستخدمة",
      "s.hdr.themeHint": "يغيّر مظهر صفحة الإعدادات هذه فقط، وليس لوحة الهاتف.",
      "s.display.sec.look": "الألوان والخلفية",
      "s.display.sec.screen": "الشاشة والطاقة",
      "s.display.sec.time": "التاريخ والوقت",
      "s.display.sec.alerts": "الأصوات والاهتزاز",
      "s.display.sec.night": "السطوع والشاشة الليلية"
    }
  },
  "zh-Hant": {
    "strings": {
      "s.area.phone": "手機",
      "s.idx.unused": "未使用",
      "s.hdr.themeHint": "只變更此設定頁面的外觀，不影響手機上的面板。",
      "s.display.sec.look": "顏色與桌布",
      "s.display.sec.screen": "螢幕與電源",
      "s.display.sec.time": "日期與時間",
      "s.display.sec.alerts": "聲音與震動",
      "s.display.sec.night": "亮度與夜間畫面"
    }
  },
  "fa": {
    "strings": {
      "s.area.phone": "تلفن",
      "s.idx.unused": "استفاده‌نشده",
      "s.hdr.themeHint": "فقط ظاهر همین صفحهٔ تنظیمات را تغییر می‌دهد، نه پنل تلفن را.",
      "s.display.sec.look": "رنگ‌ها و تصویر زمینه",
      "s.display.sec.screen": "صفحه‌نمایش و انرژی",
      "s.display.sec.time": "تاریخ و زمان",
      "s.display.sec.alerts": "صداها و لرزش",
      "s.display.sec.night": "روشنایی و صفحهٔ شب"
    }
  }
}));
