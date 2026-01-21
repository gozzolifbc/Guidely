# 📚 Guidely UI Components - Quick Reference

> Reference rapida per sviluppatori - Componenti UI della PWA Guidely

---

## 🎨 Colori Brand

```css
--primary: #9368B7;          /* Purple principale */
--primary-dark: #8F62B4;     /* Purple scuro */
--black: #000000;            /* Testi principali */
--text-secondary: #353535;   /* Testi secondari */
--text-muted: #7F8C8D;       /* Testi disabilitati */
--border: #E6E5E5;           /* Bordi */
--background-light: #E8F1F3; /* Background secondario */
--placeholder: #D1D3D9;      /* Placeholder */
```

---

## 📏 Spacing (Base 4px)

```javascript
const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
  '6xl': '64px'
}
```

---

## 🔘 Border Radius

```javascript
const radius = {
  sm: '4-6px',    // Tags, badges
  md: '8-10px',   // Inputs, buttons
  lg: '12-16px',  // Cards
  xl: '20-24px',  // Modals, sheets
  pill: '999px',  // Pills, chips
  circle: '50%'   // Avatars, icon buttons
}
```

---

## 🌑 Shadows

```css
/* Small */
box-shadow: 0 2px 4px rgba(0,0,0,0.05);

/* Medium */
box-shadow: 0 4px 12px rgba(0,0,0,0.08);

/* Large */
box-shadow: 0 8px 24px rgba(0,0,0,0.12);

/* Purple (CTA buttons) */
box-shadow: 0 4px 12px rgba(147,104,183,0.3);

/* Top (sticky bars) */
box-shadow: 0 -4px 12px rgba(0,0,0,0.1);
```

---

## 🔘 Buttons

### Primary Button
```css
.btn-primary {
  background: #9368B7;
  color: #FFFFFF;
  height: 48px;
  border-radius: 10px;
  padding: 0 24px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  box-shadow: 0 4px 12px rgba(147,104,183,0.3);
  transition: all 200ms ease;
}

.btn-primary:hover {
  background: #8F62B4;
  transform: translateY(-2px);
}

.btn-primary:active {
  transform: scale(0.98);
}
```

### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: #9368B7;
  border: 1px solid #9368B7;
  height: 48px;
  border-radius: 10px;
  padding: 0 24px;
  font-size: 16px;
  font-weight: 600;
}
```

---

## 📝 Form Elements

### Input Field
```css
.input {
  width: 100%;
  height: 50px;
  border: 1px solid #E6E5E5;
  border-radius: 10px;
  padding: 0 16px;
  font-size: 15px;
  color: #353535;
}

.input:focus {
  border-color: #9368B7;
  outline: none;
  box-shadow: 0 0 0 3px rgba(147,104,183,0.1);
}

.input::placeholder {
  color: #D1D3D9;
}

.input.error {
  border-color: #E74C3C;
}
```

### Input con Icon Prefix
```css
.input-group {
  position: relative;
}

.input-group .icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  color: #7F8C8D;
}

.input-group input {
  padding-left: 48px;
}
```

---

## 🃏 Cards

### Destination Card (Grid 2-col)
```css
.destination-card {
  aspect-ratio: 4 / 5;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  background: white;
}

.destination-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.destination-card .content {
  padding: 12px;
}
```

### Review Card
```css
.review-card {
  background: #F7F9FC;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}

.review-card .avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
```

---

## 🧭 Navigation

### Bottom Nav
```css
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 66px;
  background: white;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
  display: flex;
  justify-content: space-around;
  z-index: 100;
}

.bottom-nav .item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.bottom-nav .item.active {
  color: #9368B7;
}

.bottom-nav .item:not(.active) {
  color: #7F8C8D;
}
```

---

## 🎯 Chips & Pills

### Category Chip
```css
.chip {
  height: 38px;
  border-radius: 20px;
  padding: 0 20px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #E6E5E5;
  background: white;
  color: #353535;
  white-space: nowrap;
}

.chip.active {
  background: #9368B7;
  color: white;
  border: none;
}
```

---

## 🔍 Search Bar
```css
.search-bar {
  height: 46px;
  background: #F7F9FC;
  border: 1px solid #E6E5E5;
  border-radius: 24px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.search-bar input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  outline: none;
}

.search-bar .icon {
  width: 20px;
  color: #7F8C8D;
}
```

---

## 📌 Sticky Bottom Bar (Detail)
```css
.sticky-bottom {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 84px;
  background: white;
  box-shadow: 0 -4px 12px rgba(0,0,0,0.1);
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 100;
}

.sticky-bottom .price {
  font-size: 26px;
  font-weight: 700;
  color: #9368B7;
}

.sticky-bottom .btn {
  width: 60%;
  height: 48px;
}
```

---

## 🎭 Transitions
```css
/* Default */
transition: all 200ms cubic-bezier(0.4, 0.0, 0.2, 1);

/* Fast (micro-interactions) */
transition: all 150ms cubic-bezier(0.4, 0.0, 0.2, 1);

/* Slow (page transitions) */
transition: all 300ms cubic-bezier(0.4, 0.0, 0.2, 1);
```

---

## 🌟 Utility Classes

### Glassmorphism
```css
.glass {
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.glass-dark {
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}
```

### Text Truncate
```css
/* Single line */
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Multi-line (3 lines) */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

---

## 📱 Responsive Breakpoints

```javascript
const breakpoints = {
  sm: '375px',   // Mobile
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1440px'   // Large Desktop
}

// Schermate analizzate: ~440x810px
```

---

## 🎨 Icon Style
- **Size**: 20-24px (standard), 16px (small), 32px (large)
- **Stroke**: 2px
- **Style**: Outline (default), Filled (active state)
- **Library**: Lucide, Heroicons, o simili

---

## ⭐ Rating Display
```html
<div class="rating">
  <span class="stars">⭐⭐⭐⭐⭐</span>
  <span class="score">4.8</span>
  <span class="count">(234)</span>
</div>
```

```css
.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
}

.rating .stars {
  color: #FFD700;
  font-size: 14px;
}

.rating .score {
  font-weight: 600;
  color: #353535;
}

.rating .count {
  color: #7F8C8D;
}
```

---

## 📦 Component Imports (React/Vue Example)

```javascript
// Tailwind CSS config excerpt
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#9368B7',
        'primary-dark': '#8F62B4',
      },
      spacing: {
        '18': '72px',
        '22': '88px',
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
      },
      boxShadow: {
        'purple': '0 4px 12px rgba(147,104,183,0.3)',
      }
    }
  }
}
```

---

**📄 Documenti Correlati:**
- `GuidelyUI.md` - Specifiche complete UI/UX
- `component_library.json` - Libreria componenti JSON (36 componenti)
- `design_analysis.json` - Analisi colori

**📁 Assets:**
- `res/` - Screenshots originali Figma (7 schermate)

---

*Quick reference v1.0 - Generato da analisi Figma reale - 20 Gennaio 2026*
