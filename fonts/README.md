# 🔤 مجلد الخطوط (اختياري)

يحمّل الموقع هذه الخطوط المجانية من Google Fonts في `index.html`:

- **Aref Ruqaa** — العناوين الكبيرة بخطّ عربي أصيل
- **Amiri** — نص الرسالة والاقتباسات والأرقام
- **Tajawal** — نصوص الواجهة

ويعمل الموقع دون اتصال أيضاً؛ ففي `style.css` سلاسل خطوط بديلة كاملة.

> تنبيه تقني: النص العربي المتصل لا يتحمّل `letter-spacing`، لذلك يصفّر
> `style.css` هذا الخاصية تلقائياً في وضع RTL كي لا تنفصل الحروف.

## استضافة الخطوط محلياً

ضعي ملفات `.woff2` هنا وأضيفي قواعد `@font-face` في أعلى `style.css`:

```css
@font-face {
  font-family: 'Aref Ruqaa';
  src: url('fonts/ArefRuqaa.woff2') format('woff2');
  font-display: swap;
}
```

ثم احذفي روابط Google Fonts من `index.html`.
