#!/usr/bin/env python3
"""
Script per analizzare il file canvas.fig di Figma
Il formato .fig usa una struttura binaria proprietaria basata su kiwi/protobuf
"""

import struct
import json
import sys
from pathlib import Path

def read_figma_canvas(filepath):
    """Tenta di leggere e parsare il file canvas.fig"""
    
    with open(filepath, 'rb') as f:
        data = f.read()
    
    # Verifica header
    if data[:8] != b'fig-kiwi':
        print("❌ File non è un valido canvas.fig di Figma")
        return None
    
    print("✅ Header Figma valido rilevato: fig-kiwi")
    print(f"📊 Dimensione file: {len(data):,} bytes")
    
    # Cerca patterns JSON nel file binario
    # Spesso Figma include metadati leggibili
    
    json_patterns = []
    
    # Cerca stringhe con caratteri leggibili
    current_string = bytearray()
    strings_found = []
    
    for byte in data:
        if 32 <= byte <= 126:  # ASCII stampabile
            current_string.append(byte)
        else:
            if len(current_string) > 10:
                strings_found.append(current_string.decode('ascii', errors='ignore'))
            current_string = bytearray()
    
    # Analizza stringhe interessanti
    keywords = ['name', 'color', 'font', 'size', 'width', 'height', 'type', 
                'style', 'text', 'fill', 'stroke', 'children', 'id']
    
    interesting_strings = []
    for s in strings_found:
        if any(kw in s.lower() for kw in keywords):
            if len(s) < 200:  # Limita lunghezza
                interesting_strings.append(s)
    
    return {
        'header': 'fig-kiwi',
        'size': len(data),
        'sample_strings': interesting_strings[:50]  # Prime 50 stringhe
    }

def main():
    canvas_path = Path("c:/PROGETTI/GUIDELY/figma_extracted/canvas.fig")
    
    if not canvas_path.exists():
        print(f"❌ File non trovato: {canvas_path}")
        return
    
    print(f"🔍 Analizzando: {canvas_path.name}\n")
    
    result = read_figma_canvas(canvas_path)
    
    if result:
        print("\n📝 Stringhe interessanti trovate nel file:")
        print("=" * 60)
        for i, s in enumerate(result['sample_strings'], 1):
            print(f"{i}. {s[:100]}")  # Primi 100 caratteri
        
        # Salva risultati
        output_path = Path("c:/PROGETTI/GUIDELY/figma_analysis.json")
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(result, f, indent=2, ensure_ascii=False)
        
        print(f"\n✅ Analisi salvata in: {output_path}")

if __name__ == "__main__":
    main()
