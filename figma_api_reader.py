#!/usr/bin/env python3
"""
Script alternativo: usa l'API di Figma per ottenere i dati del design
Richiede un token API di Figma
"""

import requests
import json
from pathlib import Path

def get_figma_file(file_key, access_token):
    """
    Ottiene i dati del file Figma tramite API
    
    file_key: ID del file (es: XzZE5HOSfvwHw8NMJVDcX7)
    access_token: Token API di Figma
    """
    
    url = f"https://api.figma.com/v1/files/{file_key}"
    headers = {
        'X-Figma-Token': access_token
    }
    
    print(f"🔍 Recuperando file da Figma API...")
    print(f"📄 File Key: {file_key}\n")
    
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        
        data = response.json()
        
        # Estrai informazioni rilevanti
        analysis = {
            'name': data.get('name', 'Unknown'),
            'lastModified': data.get('lastModified', 'Unknown'),
            'version': data.get('version', 'Unknown'),
            'pages': []
        }
        
        # Analizza le pagine
        document = data.get('document', {})
        for page in document.get('children', []):
            page_info = {
                'name': page.get('name', 'Unnamed Page'),
                'type': page.get('type', 'Unknown'),
                'screens': []
            }
            
            # Analizza screens/frames nella pagina
            for child in page.get('children', []):
                if child.get('type') == 'FRAME':
                    screen_info = {
                        'name': child.get('name', 'Unnamed Screen'),
                        'width': child.get('absoluteBoundingBox', {}).get('width'),
                        'height': child.get('absoluteBoundingBox', {}).get('height'),
                        'backgroundColor': child.get('backgroundColor', {})
                    }
                    page_info['screens'].append(screen_info)
            
            analysis['pages'].append(page_info)
        
        # Analizza stili
        styles = data.get('styles', {})
        analysis['styles_count'] = len(styles)
        
        return analysis
        
    except requests.exceptions.RequestException as e:
        print(f"❌ Errore nella richiesta API: {e}")
        return None

def main():
    # Istruzioni per ottenere il token
    print("=" * 70)
    print("📋 ISTRUZIONI PER OTTENERE IL TOKEN FIGMA API")
    print("=" * 70)
    print("1. Vai su https://www.figma.com/settings")
    print("2. Scorri fino a 'Personal access tokens'")
    print("3. Clicca 'Generate new token'")
    print("4. Copia il token generato")
    print("=" * 70)
    print()
    
    # File key dalla URL
    file_key = "XzZE5HOSfvwHw8NMJVDcX7"
    
    print("💡 Nota: Questo script richiede un token API di Figma")
    print("   Se non hai un token, puoi:")
    print("   - Aprire il file in Figma Desktop")
    print("   - Esportare manualmente le specifiche")
    print()
    print("🔑 File Key rilevato:", file_key)
    print()
    print("⚠️  Per ora, procederò con l'analisi manuale delle immagini estratte...")

if __name__ == "__main__":
    main()
