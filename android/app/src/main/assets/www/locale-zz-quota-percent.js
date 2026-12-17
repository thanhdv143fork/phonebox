'use strict';
// PhoneBox interface translations for the quota percentages: the Settings choice between what is left (default) and
// what is used, and the pace forecast of a ring that counts what is left. Loads after locale-zz-night.js and uses its
// deep merge. See docs/DEVELOPMENT.md for the locale checks.
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {"strings":{"s.quotas.percent":"Quota percentages show","s.quotas.percent.left":"What is left","s.quotas.percent.used":"What is used","pace.runsOutIn":"At this pace: runs out in {dur}"}},
  "tr": {"strings":{"s.quotas.percent":"Kota yüzdeleri şunu gösterir","s.quotas.percent.left":"Kalan","s.quotas.percent.used":"Kullanılan","pace.runsOutIn":"Bu hızla: {dur} içinde biter"}},
  "de": {"strings":{"s.quotas.percent":"Kontingent-Prozente zeigen","s.quotas.percent.left":"Was übrig ist","s.quotas.percent.used":"Was verbraucht ist","pace.runsOutIn":"Bei diesem Tempo: aufgebraucht in {dur}"}},
  "fr": {"strings":{"s.quotas.percent":"Les pourcentages de quota indiquent","s.quotas.percent.left":"Ce qui reste","s.quotas.percent.used":"Ce qui est utilisé","pace.runsOutIn":"À ce rythme : épuisé dans {dur}"}},
  "es": {"strings":{"s.quotas.percent":"Los porcentajes de cuota muestran","s.quotas.percent.left":"Lo que queda","s.quotas.percent.used":"Lo que se ha usado","pace.runsOutIn":"A este ritmo: se agota en {dur}"}},
  "it": {"strings":{"s.quotas.percent":"Le percentuali di quota mostrano","s.quotas.percent.left":"Quanto resta","s.quotas.percent.used":"Quanto è stato usato","pace.runsOutIn":"A questo ritmo: esaurito tra {dur}"}},
  "pt": {"strings":{"s.quotas.percent":"As percentagens de quota mostram","s.quotas.percent.left":"O que resta","s.quotas.percent.used":"O que foi usado","pace.runsOutIn":"A este ritmo: esgota-se em {dur}"}},
  "pt-BR": {"strings":{"s.quotas.percent":"As porcentagens de cota mostram","s.quotas.percent.left":"O que resta","s.quotas.percent.used":"O que foi usado","pace.runsOutIn":"Neste ritmo: acaba em {dur}"}},
  "ro": {"strings":{"s.quotas.percent":"Procentele de cotă arată","s.quotas.percent.left":"Cât a rămas","s.quotas.percent.used":"Cât s-a folosit","pace.runsOutIn":"În acest ritm: se termină în {dur}"}},
  "nl": {"strings":{"s.quotas.percent":"Quotapercentages tonen","s.quotas.percent.left":"Wat er over is","s.quotas.percent.used":"Wat er gebruikt is","pace.runsOutIn":"In dit tempo: op over {dur}"}},
  "pl": {"strings":{"s.quotas.percent":"Procenty limitu pokazują","s.quotas.percent.left":"Ile zostało","s.quotas.percent.used":"Ile zużyto","pace.runsOutIn":"W tym tempie: skończy się za {dur}"}},
  "ru": {"strings":{"s.quotas.percent":"Проценты квоты показывают","s.quotas.percent.left":"Сколько осталось","s.quotas.percent.used":"Сколько использовано","pace.runsOutIn":"При таком темпе закончится через {dur}"}},
  "el": {"strings":{"s.quotas.percent":"Τα ποσοστά ορίου δείχνουν","s.quotas.percent.left":"Ό,τι απομένει","s.quotas.percent.used":"Ό,τι έχει χρησιμοποιηθεί","pace.runsOutIn":"Με αυτόν τον ρυθμό, τελειώνει σε {dur}"}},
  "vi": {"strings":{"s.quotas.percent":"Phần trăm quota hiển thị","s.quotas.percent.left":"Phần còn lại","s.quotas.percent.used":"Phần đã dùng","pace.runsOutIn":"Với tốc độ này: hết sau {dur}"}},
  "zh": {"strings":{"s.quotas.percent":"配额百分比显示","s.quotas.percent.left":"剩余部分","s.quotas.percent.used":"已用部分","pace.runsOutIn":"按当前速率：{dur}后用完"}},
  "ja": {"strings":{"s.quotas.percent":"クォータの割合の表示","s.quotas.percent.left":"残り","s.quotas.percent.used":"使用済み","pace.runsOutIn":"このペースだと {dur} で使い切ります"}},
  "ko": {"strings":{"s.quotas.percent":"할당량 비율 표시","s.quotas.percent.left":"남은 양","s.quotas.percent.used":"사용한 양","pace.runsOutIn":"이 속도라면 {dur} 후 소진"}},
  "id": {"strings":{"s.quotas.percent":"Persentase kuota menampilkan","s.quotas.percent.left":"Sisa","s.quotas.percent.used":"Yang terpakai","pace.runsOutIn":"Dengan laju ini: habis dalam {dur}"}},
  "th": {"strings":{"s.quotas.percent":"เปอร์เซ็นต์โควตาแสดง","s.quotas.percent.left":"ส่วนที่เหลือ","s.quotas.percent.used":"ส่วนที่ใช้ไป","pace.runsOutIn":"ด้วยอัตรานี้: หมดใน {dur}"}},
  "uk": {"strings":{"s.quotas.percent":"Відсотки квоти показують","s.quotas.percent.left":"Скільки залишилося","s.quotas.percent.used":"Скільки використано","pace.runsOutIn":"За такого темпу закінчиться через {dur}"}},
  "hi": {"strings":{"s.quotas.percent":"कोटा प्रतिशत दिखाएँ","s.quotas.percent.left":"जितना बचा है","s.quotas.percent.used":"जितना इस्तेमाल हुआ","pace.runsOutIn":"इस रफ़्तार से: {dur} में खत्म"}},
  "cs": {"strings":{"s.quotas.percent":"Procenta kvóty ukazují","s.quotas.percent.left":"Kolik zbývá","s.quotas.percent.used":"Kolik je využito","pace.runsOutIn":"Tímto tempem: dojde za {dur}"}},
  "ar": {"strings":{"s.quotas.percent":"تعرض نسب الحصة","s.quotas.percent.left":"المتبقي","s.quotas.percent.used":"المستخدم","pace.runsOutIn":"بهذا المعدل: ينفد خلال {dur}"}},
  "fa": {"strings":{"s.quotas.percent":"درصد سهمیه نشان می‌دهد","s.quotas.percent.left":"مقدار باقی‌مانده","s.quotas.percent.used":"مقدار مصرف‌شده","pace.runsOutIn":"با این سرعت: تا {dur} دیگر تمام می‌شود"}},
  "zh-Hant": {"strings":{"s.quotas.percent":"配額百分比顯示","s.quotas.percent.left":"剩餘部分","s.quotas.percent.used":"已用部分","pace.runsOutIn":"依目前速率：{dur}後用完"}}
}));
