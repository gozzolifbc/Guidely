#!/usr/bin/env python3
"""
Analizza le immagini del design Figma per estrarre caratteristiche UI
"""

from PIL import Image
import os
from collections import Counter
import json

def analyze_image(image_path):
    """Analizza un'immagine per estrarre colori dominanti e dimensioni"""
    img = Image.open(image_path)
    
    # Dimensioni
    width, height = img.size
    
    # Converti in RGB se necessario
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Ridimensiona per analisi più veloce
    img_small = img.resize((100, 100))
    
    # Estrai colori
    pixels = list(img_small.getdata())
    
    # Filtra colori simili (raggruppa)
    def color_distance(c1, c2):
        return sum((a - b) ** 2 for a, b in zip(c1, c2)) ** 0.5
    
    # Conta colori
    color_counts = Counter(pixels)
    
    # Prendi i 10 colori più comuni
    top_colors = color_counts.most_common(10)
    
    # Converti in hex
    colors_hex = []
    for color, count in top_colors:
        hex_color = '#{:02x}{:02x}{:02x}'.format(color[0], color[1], color[2])
        percentage = (count / len(pixels)) * 100
        
        # Filtra bianchi/grigi troppo chiari (probabilmente background)
        if not (color[0] > 240 and color[1] > 240 and color[2] > 240):
            colors_hex.append({
                'hex': hex_color,
                'rgb': color,
                'percentage': round(percentage, 2)
            })
    
    return {
        'file': os.path.basename(image_path),
        'dimensions': {'width': width, 'height': height},
        'dominant_colors': colors_hex[:8]  # Top 8 colori (escludendo bianchi)
    }

def main():
    res_folder = "c:/PROGETTI/GUIDELY/res"
    
    images = [
        'homapage_app.png',
        'detail_app.png',
        'login.png',
        'login_writefield.png',
        'signin.png',
        'signup.png',
        'signup_writefield.png'
    ]
    
    results = []
    
    print("🎨 Analizzando le immagini del design...\n")
    print("=" * 70)
    
    for img_name in images:
        img_path = os.path.join(res_folder, img_name)
        if os.path.exists(img_path):
            print(f"\n📱 {img_name}")
            analysis = analyze_image(img_path)
            results.append(analysis)
            
            print(f"   Dimensioni: {analysis['dimensions']['width']}x{analysis['dimensions']['height']}px")
            print(f"   Colori dominanti:")
            for i, color in enumerate(analysis['dominant_colors'][:5], 1):
                print(f"      {i}. {color['hex']} - {color['percentage']}%")
    
    # Salva risultati
    output_path = "c:/PROGETTI/GUIDELY/design_analysis.json"
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2)
    
    print("\n" + "=" * 70)
    print(f"✅ Analisi completata e salvata in: design_analysis.json")
    
    # Analizza colori comuni tra tutte le immagini
    print("\n🎨 PALETTE COLORI COMUNE:")
    print("=" * 70)
    
    all_colors = {}
    for result in results:
        for color in result['dominant_colors']:
            hex_color = color['hex']
            if hex_color in all_colors:
                all_colors[hex_color] += 1
            else:
                all_colors[hex_color] = 1
    
    # Ordina per frequenza
    sorted_colors = sorted(all_colors.items(), key=lambda x: x[1], reverse=True)
    
    print("\nColori che appaiono in più schermate:")
    for color, count in sorted_colors[:15]:
        if count > 1:
            print(f"   {color} - appare in {count} schermate")

if __name__ == "__main__":
    main()
