# Guida all'Analisi del File Figma per Guidely

## 📋 Checklist per l'Analisi

Apri il file `Trip Guide Free Application Design (Community).fig` con **Figma Desktop** e raccogli queste informazioni:

---

## 1. 🎨 Design Tokens da Raccogliere

### Colori
Vai su: Design tab (pannello destro) → Local Styles → Colors

Annotare per ogni colore:
```
Nome: [es. Primary/Blue]
Hex: #______
RGB: rgb(__, __, __)
Uso: [es. Bottoni principali, link, icone attive]
```

**Colori da cercare:**
- [ ] Primary (colore principale)
- [ ] Secondary
- [ ] Success/Green
- [ ] Warning/Yellow
- [ ] Error/Red
- [ ] Background principale
- [ ] Background secondario
- [ ] Text Primary
- [ ] Text Secondary  
- [ ] Text Muted
- [ ] Border/Divider

---

### Tipografia
Vai su: Design tab → Local Styles → Text

Per ogni stile di testo annotare:
```
Nome: [es. Heading/H1]
Font Family: [es. Inter, Poppins]
Font Weight: [es. 700 Bold]
Font Size: [es. 32px]
Line Height: [es. 40px o 125%]
Letter Spacing: [es. -0.5px]
```

**Stili da cercare:**
- [ ] Heading 1
- [ ] Heading 2
- [ ] Heading 3
- [ ] Heading 4
- [ ] Body Large
- [ ] Body Regular
- [ ] Body Small
- [ ] Caption
- [ ] Button Text
- [ ] Label/Tag

---

## 2. 📱 Struttura Schermate

Nel pannello di sinistra (Layers), espandi tutte le pagine e frames.

Annotare:
```
Nome Pagina: [es. Mobile Screens]
├─ Frame 1: [Nome schermata]
│  ├─ Dimensioni: [es. 375x812px]
│  └─ Componenti principali: [elenco]
├─ Frame 2: [Nome schermata]
│  └─ ...
```

**Schermate da documentare:**
- [ ] Splash Screen / Onboarding
- [ ] Home / Dashboard
- [ ] Search / Explore
- [ ] Destination Detail
- [ ] Booking / Checkout
- [ ] Profile
- [ ] Settings
- [ ] Login / Register (se presenti)

---

## 3. 🧩 Componenti da Analizzare

Per ogni tipo di componente, fai clic e usa **Inspect** (pannello destro):

### Button
- [ ] Dimensioni (width x height)
- [ ] Border radius
- [ ] Padding interno
- [ ] Colore background
- [ ] Colore testo
- [ ] Shadow (se presente)
- [ ] Stati: default, hover, active, disabled

### Card
- [ ] Dimensioni
- [ ] Border radius
- [ ] Shadow
- [ ] Padding interno
- [ ] Spaziature tra elementi
- [ ] Image aspect ratio

### Input Field
- [ ] Height
- [ ] Border style
- [ ] Border radius
- [ ] Padding interno
- [ ] Placeholder style
- [ ] Focus state

### Navigation Bar (Bottom/Top)
- [ ] Height
- [ ] Background color
- [ ] Shadow
- [ ] Numero e tipo di icone
- [ ] Active/inactive states

---

## 4. 📏 Spaziature e Layout

### Sistema di Spaziatura
Seleziona vari elementi e misura le distanze (appare con ALT/Option):
- [ ] Padding delle card
- [ ] Margin tra elementi
- [ ] Gap nelle griglie
- [ ] Padding laterale dello schermo

Nota se seguono un pattern (es. multipli di 4 o 8px)

### Grid System
Cerca se c'è una griglia attiva:
- Layout Grid settings
- Numero di colonne
- Gutter size

---

## 5. 🖼️ Assets e Icone

### Icone
- [ ] Stile: outline / filled / duotone
- [ ] Dimensione standard
- [ ] Libreria usata (es. Feather, Heroicons)

### Immagini
- [ ] Border radius delle immagini
- [ ] Aspect ratio comuni (16:9, 4:3, 1:1)
- [ ] Trattamento overlay

---

## 6. ✨ Effetti Speciali

Per ogni componente, controlla nel pannello Effects:

- [ ] Drop Shadow (blur, spread, offset, color)
- [ ] Inner Shadow
- [ ] Blur effects
- [ ] Opacity values

---

## 7. 🎯 Interazioni (se presenti)

Clicca su Prototype tab:
- [ ] Tipo di transizioni
- [ ] Duration delle animazioni
- [ ] Easing functions
- [ ] Interazioni click/hover

---

## 📤 Come Esportare i Dati

### Metodo 1: Screenshot Annotati
1. File → Export → Selection
2. Formato: PNG @ 2x
3. Esporta schermate chiave con annotazioni

### Metodo 2: Copia Specs da Inspect
1. Seleziona elemento
2. Pannello Inspect (destro)
3. Copia CSS o iOS/Android code

### Metodo 3: Export Design Tokens (Plugin)
1. Plugins → Browse plugins
2. Cerca "Design Tokens"
3. Esporta in JSON

---

## 📝 Template per Annotazioni

Crea un documento di testo con questo formato:

```
=== SCHERMATA: Home ===

Dimensioni Frame: 375 x 812px
Background: #FFFFFF

Header:
- Height: 64px
- Padding: 16px
- Search bar height: 48px
- Search bar bg: #F5F5F5
- Search bar radius: 24px

Hero Section:
- Carousel height: 200px
- Image radius: 12px
- Dots size: 8px
- Active dot color: #0D6EFD

[... continua per ogni sezione ...]
```

---

## 🚀 Prossimi Passi

Una volta raccolte queste informazioni:

1. **Condividile** - Copia e incolla le specs o fai screenshot
2. **Aggiorno GuidelyUI.md** - Con dati precisi dal tuo Figma
3. **Creo i component specs** - Specifiche dettagliate per lo sviluppo

---

**Domande Frequenti:**

**Q: Non vedo i Local Styles?**
A: Potrebbero essere components. Vai su Assets tab → Local components

**Q: Come copio i valori esatti?**
A: Seleziona elemento → Inspect panel → Copia il valore (appare al click)

**Q: Posso esportare tutto automaticamente?**
A: Purtroppo no senza API token. Il formato .fig è proprietario e criptato.

---

💡 **Consiglio:** Inizia con i colori e la tipografia, poi passa ai componenti più usati (button, card), infine le schermate complete.
