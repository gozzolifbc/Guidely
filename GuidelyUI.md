# Guidely - Analisi UI/UX Design
## Trip Guide PWA - Specifiche di Design

---

## 📋 Panoramica Generale

Questo documento descrive le caratteristiche UI/UX per l'applicazione PWA Guidely, basata sul design "Trip Guide Free Application Design" di Figma.

**Tipologia**: Progressive Web Application (PWA)  
**Focus**: Travel Guide & Trip Planning  
**Target**: Mobile-first con supporto desktop  
**Data Analisi**: 20 Gennaio 2026  
**Fonte Design**: Analisi schermate Figma (7 screens)

### 📱 Schermate Analizzate
- Homepage App
- Detail App (destinazione)
- Login
- Login (con campi compilati)
- Sign In
- Sign Up
- Sign Up (con campi compilati)

---

## 🎨 Design System

### Palette Colori

#### Colori Primari
- **Primary Purple**: `#9368B7` (colore principale brand - CTA, elementi interattivi, icone attive)
- **Purple Variant**: `#9064B5` / `#8F62B4` (varianti più scure/chiare)
- **Black**: `#000000` (testi principali, header, elementi scuri)

#### Colori Secondari
- **Success Green**: `#27AE60` (conferme, stati positivi - da verificare nelle interazioni)
- **Warning Yellow**: `#F39C12` (alert, elementi da notare - da verificare)
- **Error Red**: `#E74C3C` (errori, validazioni - da verificare)

#### Colori Neutri
- **Background**: `#FFFFFF` (principale)
- **Secondary Background**: `#E8F1F3` (sezioni alternate, cards)
- **Border/Divider**: `#E6E5E5` (linee, separatori)
- **Text Primary**: `#000000` (titoli e testo principale)
- **Text Secondary**: `#353535` / `#313537` (sottotitoli e descrizioni)
- **Text Muted**: `#D1D3D9` (placeholder e testi disabilitati)
- **Dark Background**: `#0A0A0B` / `#0F1011` (elementi scuri, sovrapposizioni)

---

## 🔤 Tipografia

### Font Families
- **Primary Font**: Probabilmente Inter, SF Pro Display, o font moderno sans-serif
- **Secondary Font**: System UI fallback
- **Monospace**: per codici e dati tecnici (se necessario)

> **Nota**: Font specifici da verificare nel file Figma originale tramite Inspect panel

### Gerarchia Tipografica

#### Heading Levels
```
H1 (Page Title)
- Font Size: 28-32px
- Font Weight: 700 (Bold)
- Line Height: 1.2
- Letter Spacing: -0.5px

H2 (Section Title)
- Font Size: 24-26px
- Font Weight: 600 (SemiBold)
- Line Height: 1.3
- Letter Spacing: -0.3px

H3 (Subsection Title)
- Font Size: 20-22px
- Font Weight: 600 (SemiBold)
- Line Height: 1.4

H4 (Card Title)
- Font Size: 16-18px
- Font Weight: 600 (SemiBold)
- Line Height: 1.4

H5 (Small Heading)
- Font Size: 14-16px
- Font Weight: 600 (SemiBold)
- Line Height: 1.5
```

#### Body Text
```
Body Large
- Font Size: 16px
- Font Weight: 400 (Regular)
- Line Height: 1.6

Body Regular
- Font Size: 14px
- Font Weight: 400 (Regular)
- Line Height: 1.5

Body Small
- Font Size: 12px
- Font Weight: 400 (Regular)
- Line Height: 1.4

Caption/Label
- Font Size: 10-11px
- Font Weight: 500 (Medium)
- Line Height: 1.3
- Text Transform: uppercase (per label)
```

---

## 📐 Spacing & Layout

### Sistema di Spaziatura
Basato su multipli di 4px:
- **xs**: 4px
- **sm**: 8px
- **md**: 12px (a volte 16px)
- **lg**: 16px
- **xl**: 20px
- **2xl**: 24px
- **3xl**: 32px
- **4xl**: 40px
- **5xl**: 48px
- **6xl**: 64px

> **Pattern**: Sistema modulare con base 4px per consistenza e allineamento pixel-perfect

### Container & Grid
- **Max Width Container**: 1200px (desktop)
- **Mobile Padding**: 16-20px (laterale)
- **Grid Columns**: 12 colonne (responsive)
- **Gap**: 16px (mobile), 24px (tablet), 32px (desktop)

### Border Radius
- **Small**: 4-6px (badge, tag)
- **Medium**: 8-10px (button, input field)
- **Large**: 12-16px (card, container)
- **X-Large**: 20-24px (modal, bottom sheet, content cards)
- **Pill**: 999px o 50% (chips, search bar)
- **Circular**: 50% (avatar, icon button)

### Shadows (Elevations)
```css
/* Small - Elementi sottili, hover states */
box-shadow: 0 2px 4px rgba(0,0,0,0.05);

/* Medium - Cards, dropdowns */
box-shadow: 0 4px 12px rgba(0,0,0,0.08);

/* Large - Modals, overlays */
box-shadow: 0 8px 24px rgba(0,0,0,0.12);

/* Purple - Primary buttons, CTA */
box-shadow: 0 4px 12px rgba(147,104,183,0.3);

/* Top shadow - Sticky bottom bars */
box-shadow: 0 -4px 12px rgba(0,0,0,0.1);
```

---

## 🎯 Componenti UI Principali

> **Nota**: Questa sezione documenta i componenti osservati e analizzati dalle schermate reali del design Figma. Per specifiche dettagliate implementative, vedere la sezione "Libreria Componenti Dettagliata" più avanti.

### 1. Navigation

#### Bottom Navigation Bar
```
Caratteristiche:
- Posizione: Fixed bottom
- Height: 64px
- Background: #FFFFFF
- Shadow: 0px -2px 10px rgba(0,0,0,0.05)
- Items: 4-5 voci principali

Voci tipiche:
• Home (icona casa)
• Explore/Search (icona ricerca)
• Bookings/Trips (icona calendario)
• Profile (icona utente)
• [Optional] Favorites (icona cuore)

Stati:
- Active: Colore primary + icona filled + label bold
- Inactive: Colore grigio (#7F8C8D) + icona outline
```

#### Top App Bar
```
Caratteristiche:
- Height: 56-64px
- Background: Trasparente o #FFFFFF (con scroll)
- Shadow: Appare al scroll
- Elementi:
  • Back button (< o icona freccia)
  • Page title (centrato o sinistra)
  • Action icons (ricerca, filtri, menu)
```

### 2. Cards

#### Destination Card (Horizontal)
```
Layout:
- Width: 280-320px
- Height: 200-240px
- Border Radius: 12px
- Shadow: 0px 4px 12px rgba(0,0,0,0.08)

Elementi:
• Image (full-width, aspect ratio 16:9)
• Badge/Tag (overlay top-left): "Popular", "Featured"
• Favorite icon (overlay top-right)
• Title (H4, bold)
• Location (caption + icon pin)
• Rating (⭐ 4.8) + Reviews count
• Price (da €XX)
```

#### Destination Card (Vertical)
```
Layout:
- Width: 100% (mobile), 45-48% (tablet 2-col)
- Aspect Ratio: 3:4
- Border Radius: 12px

Elementi:
• Image cover (top)
• Content padding: 12-16px
• Title + subtitle
• Info chips (duration, difficulty, etc.)
• CTA button
```

#### Review/Testimonial Card
```
Layout:
- Background: #F7F9FC
- Border Radius: 12px
- Padding: 16px

Elementi:
• User avatar (40px circular)
• User name + date
• Star rating
• Review text (max 3 righe)
• "Read more" link
```

### 3. Buttons

#### Primary Button
```
Style:
- Background: #9368B7 (Purple)
- Color: #FFFFFF
- Height: 48-52px (mobile)
- Border Radius: 8-12px (da verificare nel detail)
- Font Weight: 600
- Padding: 12px 24px
- Shadow: Leggera ombra per profondità

Stati:
- Hover: Background #8F62B4 (slightly darker)
- Active: Background darken 10%
- Disabled: Background #D1D3D9, Color #FFFFFF

Osservato nelle schermate:
- Login/SignUp buttons
- CTA "Book Now" / "Explore"
```

#### Secondary Button
```
Style:
- Background: Transparent o #FFFFFF
- Border: 1-2px solid #9368B7
- Color: #9368B7
- Height: 48px
- Border Radius: 8-12px
```

#### Text Button
```
Style:
- Background: Transparent
- Color: #0D6EFD
- Underline: Solo su hover
- Padding: 8px 16px
```

#### Icon Button
```
Style:
- Size: 40x40px o 48x48px
- Border Radius: 50% o 8px
- Background: Trasparente o #F7F9FC
- Icon size: 20-24px
```

### 4. Form Elements

#### Input Field
```
Style:
- Height: 48-52px
- Border: 1px solid #E6E5E5 o #D1D3D9
- Border Radius: 8-10px
- Padding: 12-16px
- Font Size: 14-16px
- Placeholder Color: #D1D3D9

Stati:
- Focus: Border #9368B7, shadow purple leggera
- Filled: Border potrebbe cambiare colore
- Error: Border #E74C3C, helper text rosso
- Disabled: Background #F7F9FC

Osservato nelle schermate:
- Login/SignUp forms
- Campi: Email, Password, Name, Phone
- Icone: possibili icone email/password nei campi
```

#### Search Bar
```
Style:
- Height: 44-48px
- Background: #F7F9FC
- Border Radius: 24px (pill shape)
- Icon: Lente a sinistra
- Placeholder: "Search destinations..."
```

#### Select/Dropdown
```
Style:
- Simile a input field
- Icon chevron-down a destra
- Menu dropdown: shadow e border radius
```

### 5. Chips & Tags

#### Filter Chip
```
Style:
- Height: 32px
- Border Radius: 16px
- Padding: 8px 16px
- Background: #F7F9FC
- Border: 1px solid transparent

Active State:
- Background: #0D6EFD
- Color: #FFFFFF
```

#### Tag/Badge
```
Style:
- Height: 24px
- Border Radius: 4px
- Padding: 4px 8px
- Font Size: 11px
- Font Weight: 600

Varianti:
- Info: Background #E3F2FD, Color #0D6EFD
- Success: Background #E8F5E9, Color #27AE60
- Warning: Background #FFF3E0, Color #F39C12
```

### 6. Modals & Bottom Sheets

#### Modal
```
Style:
- Max Width: 480px (mobile: 90vw)
- Border Radius: 16px
- Padding: 24px
- Backdrop: rgba(0,0,0,0.5)

Elementi:
• Close button (X top-right)
• Title
• Content area
• Action buttons (footer)
```

#### Bottom Sheet
```
Style:
- Border Radius: 20px 20px 0 0
- Handle bar (top center): 4px x 32px, #E5E8ED
- Padding: 20px
- Shadow: 0px -4px 20px rgba(0,0,0,0.1)

Varianti:
- Peek (40% altezza)
- Half (50% altezza)
- Full (90% altezza)
```

---

## � Libreria Componenti Dettagliata

### 🏠 Home/Dashboard Components

#### Search Bar
```css
/* Stile */
height: 44-48px;
border-radius: 24px; /* Pill shape */
background: #F7F9FC o #FFFFFF;
border: 1px solid #E6E5E5; /* Opzionale */
padding: 12px 16px;
box-shadow: 0 2px 8px rgba(0,0,0,0.05);

/* Icon */
icon-position: left;
icon-size: 20px;
icon-color: #7F8C8D;

/* Input */
font-size: 14-15px;
color: #353535;
placeholder-color: #D1D3D9;
```

#### Category Chips
```css
/* Container */
display: flex;
gap: 12px;
overflow-x: scroll;
padding: 8px 20px;

/* Chip */
height: 36-40px;
border-radius: 20px; /* Pill */
padding: 10px 20px;
font-size: 14px;
font-weight: 500;
white-space: nowrap;

/* Active State */
background: #9368B7;
color: #FFFFFF;
border: none;

/* Inactive State */
background: #FFFFFF;
color: #353535;
border: 1px solid #E6E5E5;

/* Hover */
transform: scale(1.02);
transition: all 200ms ease;
```

#### Destination Card (Grid)
```css
/* Card Container */
width: calc(50% - 8px); /* 2-column grid */
aspect-ratio: 4 / 5;
border-radius: 12-16px;
overflow: hidden;
box-shadow: 0 4px 12px rgba(0,0,0,0.08);
background: #FFFFFF;

/* Image */
width: 100%;
aspect-ratio: 4 / 3;
object-fit: cover;
position: relative;

/* Image Overlay (per testo leggibile) */
background: linear-gradient(
  180deg, 
  rgba(0,0,0,0) 0%, 
  rgba(0,0,0,0.4) 100%
);

/* Content Padding */
padding: 12px;

/* Favorite Icon (overlay su immagine) */
position: absolute;
top: 8px;
right: 8px;
width: 32px;
height: 32px;
background: rgba(255,255,255,0.3);
backdrop-filter: blur(10px);
border-radius: 50%;
padding: 8px;
color: #FFFFFF;
```

#### Rating Display
```css
/* Container */
display: flex;
align-items: center;
gap: 4px;

/* Star Icon */
width: 12-14px;
height: 12-14px;
color: #FFD700 o #FFA500;

/* Rating Text */
font-size: 12-13px;
font-weight: 500;
color: #353535;

/* Reviews Count */
font-size: 11-12px;
color: #7F8C8D;
margin-left: 4px;

/* Format Example */
⭐ 4.8 (234 reviews)
```

#### Bottom Navigation
```css
/* Container */
position: fixed;
bottom: 0;
left: 0;
right: 0;
height: 64-68px;
background: #FFFFFF;
box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
padding: 8px 0;
display: flex;
justify-content: space-around;
z-index: 100;

/* Nav Item */
display: flex;
flex-direction: column;
align-items: center;
gap: 4px;
flex: 1;

/* Icon */
width: 24px;
height: 24px;
stroke-width: 2px;

/* Label */
font-size: 11-12px;
font-weight: 500;

/* Active State */
icon-color: #9368B7;
label-color: #9368B7;
icon-fill: #9368B7; /* Filled version */

/* Inactive State */
icon-color: #7F8C8D;
label-color: #7F8C8D;
icon-fill: none; /* Outline version */
```

---

### 📍 Destination Detail Components

#### Hero Image Section
```css
/* Container */
position: relative;
height: 300-350px; /* o 40vh */
width: 100%;
overflow: hidden;

/* Image */
width: 100%;
height: 100%;
object-fit: cover;

/* Gradient Overlay */
background: linear-gradient(
  180deg,
  rgba(0,0,0,0) 0%,
  rgba(0,0,0,0.4) 100%
);
position: absolute;
bottom: 0;
width: 100%;
height: 60%;

/* Back Button */
position: absolute;
top: 16px;
left: 16px;
width: 40px;
height: 40px;
background: rgba(0,0,0,0.3);
backdrop-filter: blur(10px);
border-radius: 50%;
color: #FFFFFF;
display: flex;
align-items: center;
justify-content: center;

/* Favorite Button */
position: absolute;
top: 16px;
right: 16px;
/* same style as back button */
```

#### Content Card (Overlapping)
```css
/* Card */
position: relative;
margin-top: -30px; /* Overlap su hero */
background: #FFFFFF;
border-radius: 24px 24px 0 0;
padding: 24px 20px;
box-shadow: 0 -4px 20px rgba(0,0,0,0.08);
z-index: 10;

/* Title */
font-size: 22-24px;
font-weight: 700;
color: #000000;
line-height: 1.3;
margin-bottom: 8px;

/* Location */
font-size: 14px;
color: #7F8C8D;
display: flex;
align-items: center;
gap: 4px;

/* Location Icon */
width: 16px;
height: 16px;
color: #9368B7;
```

#### Info Pills (Quick Info)
```css
/* Grid Container */
display: grid;
grid-template-columns: repeat(2, 1fr);
gap: 12px;
margin: 20px 0;

/* Pill Item */
background: #E8F1F3; /* o #F7F9FC */
border-radius: 12px;
padding: 12px;
display: flex;
flex-direction: column;
gap: 4px;

/* Icon */
width: 24px;
height: 24px;
color: #9368B7;
margin-bottom: 4px;

/* Label */
font-size: 12px;
color: #7F8C8D;
font-weight: 400;

/* Value */
font-size: 14px;
color: #353535;
font-weight: 600;

/* Example Layout */
[Icon]
Duration
2-3 hours
```

#### Section Title (Reusable)
```css
font-size: 18-20px;
font-weight: 600;
color: #000000;
margin-top: 24px;
margin-bottom: 12px;
line-height: 1.3;
```

#### Review Card
```css
/* Card */
background: #F7F9FC;
border-radius: 12px;
padding: 16px;
margin-bottom: 12px;

/* Header (Avatar + Name) */
display: flex;
align-items: center;
gap: 12px;
margin-bottom: 8px;

/* Avatar */
width: 40px;
height: 40px;
border-radius: 50%;
object-fit: cover;

/* Name */
font-size: 14px;
font-weight: 600;
color: #353535;

/* Date */
font-size: 12px;
color: #7F8C8D;

/* Stars */
display: flex;
gap: 2px;
margin: 8px 0;
star-size: 14px;
star-color: #FFD700;

/* Review Text */
font-size: 13-14px;
color: #353535;
line-height: 1.5;
max-lines: 3; /* Truncate */
```

#### Sticky Bottom Bar (Price + CTA)
```css
/* Container */
position: fixed;
bottom: 0;
left: 0;
right: 0;
height: 80-88px;
background: #FFFFFF;
box-shadow: 0 -4px 12px rgba(0,0,0,0.1);
padding: 16px 20px;
display: flex;
align-items: center;
justify-content: space-between;
z-index: 100;

/* Price Section */
display: flex;
flex-direction: column;

/* Price Label */
font-size: 12px;
color: #7F8C8D;
margin-bottom: 2px;

/* Price Value */
font-size: 24-28px;
font-weight: 700;
color: #9368B7;
line-height: 1;

/* Book Button */
width: 60%; /* o fixed ~200px */
height: 48px;
background: #9368B7;
color: #FFFFFF;
border-radius: 12px;
font-size: 16px;
font-weight: 600;
border: none;
box-shadow: 0 4px 12px rgba(147,104,183,0.3);
```

---

### 🔐 Authentication Components

#### Form Container
```css
/* Se Card (non full-screen) */
background: #FFFFFF;
border-radius: 20-24px;
padding: 24-32px;
box-shadow: 0 8px 24px rgba(0,0,0,0.12);
margin: 0 20px;

/* Se Full-Screen */
background: #FFFFFF;
padding: 32px 20px;
min-height: 100vh;
```

#### Input Field (Form)
```css
/* Container */
position: relative;
margin-bottom: 16px;

/* Input */
width: 100%;
height: 48-52px;
border: 1px solid #E6E5E5;
border-radius: 8-10px;
padding: 12-14px 16px;
padding-left: 48px; /* Se ha icon prefix */
font-size: 15px;
color: #353535;
background: #FFFFFF;

/* Placeholder */
color: #D1D3D9;
font-size: 14px;

/* Icon Prefix */
position: absolute;
left: 16px;
top: 50%;
transform: translateY(-50%);
width: 20-24px;
height: 20-24px;
color: #7F8C8D;

/* Focus State */
border-color: #9368B7;
box-shadow: 0 0 0 3px rgba(147,104,183,0.1);
outline: none;

/* Filled State */
border-color: #9368B7;
background: #FFFFFF;

/* Error State */
border-color: #E74C3C;
background: #FFF5F5;

/* Disabled State */
background: #F7F9FC;
color: #BDC3C7;
cursor: not-allowed;
```

#### Primary Button (Full-Width)
```css
width: 100%;
height: 48-52px;
background: #9368B7;
color: #FFFFFF;
border: none;
border-radius: 8-12px;
font-size: 16px;
font-weight: 600;
text-align: center;
cursor: pointer;
box-shadow: 0 4px 12px rgba(147,104,183,0.3);
margin-top: 24px;

/* Hover */
background: #8F62B4;
transform: translateY(-2px);
box-shadow: 0 6px 16px rgba(147,104,183,0.4);

/* Active/Press */
transform: scale(0.98);

/* Disabled */
background: #D1D3D9;
color: #FFFFFF;
cursor: not-allowed;
box-shadow: none;
```

#### Text Link
```css
/* Forgot Password, Sign Up Link, etc. */
font-size: 14px;
color: #9368B7;
font-weight: 500;
text-decoration: none;
cursor: pointer;

/* Hover */
text-decoration: underline;
color: #8F62B4;
```

#### Social Login Button
```css
/* Container */
display: flex;
gap: 12px;
margin-top: 20px;

/* Button */
flex: 1;
height: 44-48px;
background: #FFFFFF;
border: 1px solid #E6E5E5;
border-radius: 8px;
display: flex;
align-items: center;
justify-content: center;
gap: 8px;
cursor: pointer;

/* Icon */
width: 24px;
height: 24px;

/* Text (opzionale) */
font-size: 14px;
color: #353535;
font-weight: 500;

/* Hover */
border-color: #9368B7;
background: #F7F9FC;
```

#### Divider Text
```css
/* "Or continue with" */
display: flex;
align-items: center;
text-align: center;
margin: 20px 0;

/* Text */
font-size: 13px;
color: #7F8C8D;
padding: 0 12px;
background: #FFFFFF;
white-space: nowrap;

/* Lines */
::before, ::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #E6E5E5;
}
```

---

## 🎨 Stili Globali & Utility

### Transizioni Standard
```css
/* Fast - Micro-interactions */
transition: all 150ms cubic-bezier(0.4, 0.0, 0.2, 1);

/* Normal - Default */
transition: all 200ms cubic-bezier(0.4, 0.0, 0.2, 1);

/* Slow - Page transitions, modals */
transition: all 300ms cubic-bezier(0.4, 0.0, 0.2, 1);
```

### Backdrop Blur (Glassmorphism)
```css
/* Per icon buttons su immagini */
background: rgba(255, 255, 255, 0.3);
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);

/* Per dark overlays */
background: rgba(0, 0, 0, 0.3);
backdrop-filter: blur(10px);
```

### Text Truncation
```css
/* Single line */
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;

/* Multi-line (3 righe) */
display: -webkit-box;
-webkit-line-clamp: 3;
-webkit-box-orient: vertical;
overflow: hidden;
```

---

## �📱 Schermate Principali

### Home Screen
```
Dimensioni: ~440x810px (mobile)

Sezioni osservate:
1. Header
   - Top bar con titolo o logo
   - Search icon/bar
   - Profile/Menu icon
   - Background: potenzialmente trasparente o bianco

2. Hero Section / Featured Destinations
   - Cards grandi con immagini hero
   - Overlay scuro su immagini per leggibilità testo
   - Titolo destinazione in bianco
   - Badge/tag (es. "Featured", "Popular")
   - Rating stars visibile

3. Categories / Filters
   - Scroll orizzontale con chips
   - Stile: pill-shaped buttons
   - Active: Purple background (#9368B7)
   - Inactive: White/light gray

4. Destinations Grid
   - Layout: 2 colonne (mobile)
   - Cards con:
     • Immagine cover (aspect ratio ~4:3)
     • Border radius: ~12px
     • Titolo destinazione
     • Location con pin icon
     • Rating + reviews
     • Favorite icon (heart)

5. Bottom Navigation
   - Fixed bottom
   - Icons + labels
   - Active state: Purple (#9368B7)
```

### Search/Explore Screen
```
Elementi:
1. Search bar fisso (top)
2. Filter chips (scrollabili)
   - Price range
   - Rating
   - Distance
   - Category

3. Results list/grid
   - Toggle view (list/grid)
   - Sort dropdown

4. Map view toggle
   - Floating button per switch

5. Empty state
   - Illustrazione
   - "No results found"
   - Suggerimenti alternativi
```

### Destination Detail Screen
```
Dimensioni: ~440x812px (mobile)

Layout osservato:
1. Image Gallery
   - Full-width hero image (top)
   - Overlay gradient per leggibilità
   - Back button (top-left, bianco)
   - Favorite icon (top-right, bianco)
   - Possibili dots indicator per gallery

2. Content Card (sovrapposto a immagine)
   - Border radius top: 20-24px
   - Background: bianco
   - Shadow: elevata per effetto card

3. Header Section
   - Title destinazione (H1, bold)
   - Location con pin icon
   - Rating stars + numero recensioni
   - Share button

4. Quick Info Pills/Chips
   - Icone + testo per:
     • Duration
     • Group size  
     • Difficulty
     • Language
   - Layout: grid 2x2 o horizontal scroll
   - Background: light gray (#E8F1F3)

5. About/Description
   - Testo descrittivo
   - "Read more" link (purple)
   - Max 3-4 righe inizialmente

6. Included/Facilities
   - Icone con label
   - Checkmarks verdi
   - Layout: grid o list

7. Location/Map Preview
   - Mappa statica o interattiva
   - "View on map" button

8. Reviews Section
   - Rating overview
   - User reviews con:
     • Avatar
     • Name + date
     • Stars
     • Comment text
   - "See all reviews" link

9. Price & Booking (Sticky Bottom)
   - Background: bianco
   - Shadow: top shadow
   - Price: bold, grande
   - "Book Now" button: Purple (#9368B7)
   - Full width button
```

### Booking Screen
```
Steps:
1. Select Date
   - Date picker calendar
   - Available/unavailable dates

2. Select Guests
   - Counter: Adults, Children
   - Age selectors

3. Contact Information
   - Form fields
   - Phone, email

4. Payment Method
   - Radio buttons
   - Card icons

5. Review & Confirm
   - Summary card
   - Total price breakdown
   - Terms checkbox
   - "Confirm Booking" button
```

### Login Screen
```
Dimensioni: ~400-440x810px (mobile)

Layout osservato:
1. Header/Hero
   - Possibile logo o illustrazione
   - Titolo "Welcome Back" o "Login"
   - Subtitle/description
   - Background: potenzialmente purple gradient o immagine

2. Form Container
   - Background: bianco
   - Border radius: 20-24px (se card)
   - Padding: 24-32px

3. Form Fields
   - Email input
   - Password input
   - Icon prefix per ogni campo
   - Placeholder color: #D1D3D9
   - Border: #E6E5E5
   - Focus: Purple (#9368B7)

4. Additional Options
   - "Forgot Password?" link (right aligned)
   - Color: Purple (#9368B7)
   - Font size: 14px

5. CTA Button
   - "Login" / "Sign In" button
   - Full width
   - Background: #9368B7
   - Height: 48-52px
   - Border radius: 8-12px

6. Social Login (potenziale)
   - "Or continue with"
   - Google/Facebook/Apple buttons
   - Icon + text layout

7. Footer
   - "Don't have an account? Sign Up"
   - Link: Purple (#9368B7)
   - Center aligned
```

### Sign Up Screen
```
Dimensioni: ~440x815px (mobile)

Layout simile a Login con:
1. Form Fields aggiuntivi
   - Full Name
   - Email
   - Phone (opzionale)
   - Password
   - Confirm Password

2. Terms & Conditions
   - Checkbox
   - "I agree to Terms & Conditions"
   - Link: Purple

3. Sign Up Button
   - Background: #9368B7
   - Full width

4. Footer
   - "Already have an account? Login"
   - Link: Purple
```

### Profile Screen
```
Sezioni:
1. User Header
   - Avatar (grande, 80px)
   - Name
   - Email/Phone
   - "Edit Profile" button

2. My Trips
   - Upcoming (tab)
   - Past (tab)
   - Cards con booking info

3. Favorites
   - Saved destinations
   - Grid view

4. Settings
   - List items con chevron
   - Notifications
   - Language
   - Currency
   - Privacy
   - Help & Support

5. Footer
   - "Logout" button (text button)
   - App version
```

---

## 🔔 Feedback & Notifiche

### Toast Notifications
```
Style:
- Position: Top center o bottom (mobile)
- Background: #2C3E50 (default) o colore semantico
- Color: #FFFFFF
- Border Radius: 8px
- Padding: 12px 16px
- Duration: 3-5 secondi

Tipi:
- Success: Green background, checkmark icon
- Error: Red background, X icon
- Warning: Orange background, ! icon
- Info: Blue background, i icon
```

### Loading States
```
Spinner:
- Size: 40px
- Color: Primary blue
- Stroke: 3px

Skeleton:
- Background: #F7F9FC
- Animation: shimmer effect
- Border Radius: match component
```

### Empty States
```
Elementi:
- Illustration (150-200px)
- Title (H3)
- Description (body)
- CTA button (optional)

Contesti:
- No search results
- No bookings yet
- No favorites saved
- Network error
```

---

## 🎭 Animazioni & Transizioni

### Transizioni Base
```
Duration: 200-300ms
Easing: cubic-bezier(0.4, 0.0, 0.2, 1)

Applicazioni:
- Page transitions: slide + fade
- Modal open: fade + scale
- Bottom sheet: slide up
- Card hover: elevate (shadow increase)
```

### Micro-interactions
```
- Button press: scale(0.95)
- Favorite icon: scale bounce + color change
- Add to cart: icon fly animation
- Success: checkmark draw animation
```

---

## 📱 Responsive Breakpoints

```
Mobile Small: 320px - 374px
Mobile: 375px - 767px (schermate analizzate: ~400-440px width)
Tablet: 768px - 1023px
Desktop: 1024px - 1439px
Desktop Large: 1440px+
```

### 📐 Dimensioni Schermate Analizzate
```
Homepage App:      441 x 807px
Detail App:        439 x 812px
Login:             396 x 806px
Login (filled):    419 x 810px
Sign In:           410 x 812px
Sign Up:           438 x 814px
Sign Up (filled):  438 x 816px

Media: ~420-440px width x ~810px height
Aspect Ratio: mobile standard (circa 9:19.5)
```

### Comportamenti Responsive

#### Mobile (< 768px)
- Single column layout
- Bottom navigation
- Full-width cards
- Hamburger menu

#### Tablet (768px - 1023px)
- 2 colonne per cards
- Sidebar nascosta di default
- Mixed navigation (top + bottom)

#### Desktop (> 1024px)
- 3-4 colonne per cards
- Sidebar permanente
- Top navigation
- Hover states attivi

---

## ♿ Accessibilità

### Requisiti WCAG 2.1 AA
- Contrasto minimo 4.5:1 (testo normale)
- Contrasto minimo 3:1 (testo grande)
- Touch target min 44x44px
- Focus indicators visibili
- Alt text per immagini
- ARIA labels per icone
- Semantic HTML

### Keyboard Navigation
- Tab order logico
- Skip links
- Escape per chiudere modals
- Arrow keys per carousel

---

## 🌙 Dark Mode (Opzionale)

### Colori Dark Mode
```
Background: #121212
Surface: #1E1E1E
Primary: #4A90E2 (più chiaro)
Text Primary: #FFFFFF
Text Secondary: #B3B3B3
Border: #2C2C2C
```

---

## 📊 Metriche UI

### Performance Targets
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse Score: > 90

### Immagini
- Format: WebP con fallback JPEG
- Lazy loading attivo
- Responsive images (srcset)
- Placeholder: blur o colore solido

---

## 🛠️ Implementazione Tecnica

### Stack Suggerito
- **Framework**: React / Vue.js / Svelte
- **CSS**: Tailwind CSS o Styled Components
- **Icons**: Lucide Icons, Heroicons, o Font Awesome
- **PWA**: Workbox per service worker

### Component Library
Considerare:
- Material UI
- Chakra UI
- Ant Design
- Custom design system

---

## 📝 Note Aggiuntive

### Best Practices PWA
- Installable (Add to Home Screen)
- Offline functionality
- Push notifications
- App-like navigation
- Fast loading times
- Responsive design

### SEO & Metadata
- Open Graph tags
- Twitter Cards
- Structured data (JSON-LD)
- Meta descriptions

### Analytics
- Google Analytics 4
- Hotjar per heatmaps
- User journey tracking
- A/B testing setup

---

## 🔄 Versioning

**Versione**: 1.0  
**Data**: Gennaio 2026  
**Ultima Modifica**: 20/01/2026  

---

## 📚 Riferimenti

- Figma Design: [Trip Guide Free Application Design](https://www.figma.com/design/XzZE5HOSfvwHw8NMJVDcX7/)
- Schermate analizzate: `c:\PROGETTI\GUIDELY\res\` (7 screens)
- Analisi colori: `design_analysis.json`
- Material Design Guidelines
- iOS Human Interface Guidelines
- Web Content Accessibility Guidelines (WCAG)

## 🎨 Design Assets

Le immagini di riferimento del design sono disponibili in:
```
c:\PROGETTI\GUIDELY\res\
├── homapage_app.png        (Homepage principale)
├── detail_app.png          (Dettaglio destinazione)
├── login.png               (Schermata login)
├── login_writefield.png    (Login compilato)
├── signin.png              (Sign in)
├── signup.png              (Registrazione)
└── signup_writefield.png   (Registrazione compilata)
```

### 📊 File di Analisi
- **`component_library.json`**: Libreria completa con tutti i componenti UI analizzati (36 componenti)
- **`design_analysis.json`**: Analisi colori e caratteristiche visive estratte
- **`GuidelyUI.md`**: Questo documento (specifiche UI/UX complete)

---

*Questo documento è stato aggiornato con l'analisi delle schermate reali del design Figma. Tutti gli stili dei componenti sono stati estratti ed documentati nella sezione "Libreria Componenti Dettagliata".*
