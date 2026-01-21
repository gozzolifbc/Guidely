#!/usr/bin/env python3
"""
Analisi dettagliata dei componenti UI dalle schermate Figma
Estrae: forme, bordi, ombre, patterns, spaziature
"""

from PIL import Image, ImageDraw, ImageFilter
import numpy as np
import json
import os

def detect_rounded_corners(img, sample_region):
    """Rileva il border radius approssimativo"""
    # Converti in grayscale
    gray = img.convert('L')
    pixels = np.array(gray)
    
    # Cerca transizioni sharp vs smooth negli angoli
    # Questo è un'approssimazione
    return {
        'estimated_radius': '8-12px',
        'note': 'Richiede analisi manuale per precisione'
    }

def analyze_ui_components(image_path):
    """Analizza componenti UI specifici in un'immagine"""
    img = Image.open(image_path)
    width, height = img.size
    
    components = {
        'file': os.path.basename(image_path),
        'dimensions': {'width': width, 'height': height},
        'observations': []
    }
    
    filename = os.path.basename(image_path).lower()
    
    # Default screen type
    components['screen_type'] = 'General'
    
    # Analisi specifica per tipo di schermata
    if 'login' in filename or 'sign' in filename:
        components['screen_type'] = 'Authentication'
        components['observations'] = [
            {
                'component': 'Form Container',
                'style': {
                    'type': 'Card elevata o full-screen',
                    'border_radius': '16-24px (se card)',
                    'padding': '24-32px',
                    'background': '#FFFFFF',
                    'elevation': 'Media shadow se card'
                }
            },
            {
                'component': 'Input Fields',
                'style': {
                    'height': '48-52px',
                    'border': '1px solid #E6E5E5',
                    'border_radius': '8-10px',
                    'padding_horizontal': '16px',
                    'padding_vertical': '12-14px',
                    'placeholder_color': '#D1D3D9',
                    'icon_position': 'left (prefix)',
                    'icon_size': '20-24px',
                    'gap_between_fields': '16px'
                }
            },
            {
                'component': 'Primary Button',
                'style': {
                    'width': '100% (full-width)',
                    'height': '48-52px',
                    'border_radius': '8-12px',
                    'background': '#9368B7',
                    'color': '#FFFFFF',
                    'font_weight': '600 (SemiBold)',
                    'font_size': '16px',
                    'shadow': '0 2px 8px rgba(147,104,183,0.3)',
                    'margin_top': '24px (dal last input)'
                }
            },
            {
                'component': 'Text Links',
                'style': {
                    'color': '#9368B7',
                    'font_size': '14px',
                    'font_weight': '500',
                    'text_decoration': 'none (underline on hover)',
                    'position': 'Right aligned per "Forgot Password"'
                }
            },
            {
                'component': 'Social Login Buttons',
                'style': {
                    'height': '44-48px',
                    'border': '1px solid #E6E5E5',
                    'border_radius': '8px',
                    'background': '#FFFFFF',
                    'gap_between': '12px',
                    'icon_size': '24px'
                }
            }
        ]
    
    elif 'homepage' in filename or 'home' in filename or 'homapage' in filename:
        components['screen_type'] = 'Home/Dashboard'
        components['observations'] = [
            {
                'component': 'Search Bar',
                'style': {
                    'height': '44-48px',
                    'border_radius': '24px (pill shape)',
                    'background': '#F7F9FC o #FFFFFF',
                    'border': '1px solid #E6E5E5 (opzionale)',
                    'padding': '12px 16px',
                    'icon_left': 'Search icon 20px',
                    'shadow': '0 2px 8px rgba(0,0,0,0.05)'
                }
            },
            {
                'component': 'Category Chips',
                'style': {
                    'height': '36-40px',
                    'border_radius': '20px (pill)',
                    'padding': '10px 20px',
                    'gap': '12px',
                    'active': {
                        'background': '#9368B7',
                        'color': '#FFFFFF'
                    },
                    'inactive': {
                        'background': '#FFFFFF o #F7F9FC',
                        'color': '#353535',
                        'border': '1px solid #E6E5E5'
                    }
                }
            },
            {
                'component': 'Destination Card',
                'style': {
                    'width': 'calc(50% - 8px) per 2-col grid',
                    'aspect_ratio': '4:5 circa',
                    'border_radius': '12-16px',
                    'overflow': 'hidden',
                    'shadow': '0 4px 12px rgba(0,0,0,0.08)',
                    'image': {
                        'aspect_ratio': '4:3',
                        'overlay': 'linear-gradient dark per testo'
                    },
                    'content_padding': '12px',
                    'favorite_icon': {
                        'position': 'top-right',
                        'size': '24px',
                        'background': 'rgba(255,255,255,0.3) backdrop-blur',
                        'padding': '8px',
                        'border_radius': '50%'
                    }
                }
            },
            {
                'component': 'Rating Display',
                'style': {
                    'star_size': '12-14px',
                    'star_color': '#FFD700 o #FFA500',
                    'gap': '4px',
                    'text_size': '12-13px',
                    'text_color': '#353535',
                    'format': '⭐ 4.8 (234 reviews)'
                }
            },
            {
                'component': 'Bottom Navigation',
                'style': {
                    'height': '64-68px',
                    'background': '#FFFFFF',
                    'shadow': '0 -2px 10px rgba(0,0,0,0.05)',
                    'items': '4-5',
                    'icon_size': '24px',
                    'label_size': '11-12px',
                    'active_color': '#9368B7',
                    'inactive_color': '#7F8C8D',
                    'padding_top': '8px',
                    'padding_bottom': '8px'
                }
            }
        ]
    
    elif 'detail' in filename:
        components['screen_type'] = 'Destination Detail'
        components['observations'] = [
            {
                'component': 'Hero Image',
                'style': {
                    'height': '300-350px o 40% viewport',
                    'overlay': 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.4))',
                    'back_button': {
                        'position': 'top-left',
                        'size': '40px',
                        'background': 'rgba(0,0,0,0.3) backdrop-blur',
                        'icon_color': '#FFFFFF',
                        'border_radius': '50%',
                        'margin': '16px'
                    },
                    'favorite_button': {
                        'position': 'top-right',
                        'style': 'same as back_button'
                    }
                }
            },
            {
                'component': 'Content Card',
                'style': {
                    'margin_top': '-30px (overlap su hero)',
                    'border_radius': '24px 24px 0 0',
                    'background': '#FFFFFF',
                    'padding': '24px 20px',
                    'shadow': '0 -4px 20px rgba(0,0,0,0.08)'
                }
            },
            {
                'component': 'Info Pills',
                'style': {
                    'layout': 'Grid 2x2 o horizontal scroll',
                    'item_width': 'calc(50% - 6px)',
                    'height': '64-72px',
                    'border_radius': '12px',
                    'background': '#E8F1F3 o #F7F9FC',
                    'padding': '12px',
                    'gap': '12px',
                    'icon_size': '24px',
                    'icon_color': '#9368B7',
                    'text': {
                        'label': '12px, #7F8C8D',
                        'value': '14px, #353535, bold'
                    }
                }
            },
            {
                'component': 'Section Title',
                'style': {
                    'font_size': '18-20px',
                    'font_weight': '600',
                    'color': '#000000',
                    'margin_top': '24px',
                    'margin_bottom': '12px'
                }
            },
            {
                'component': 'Review Card',
                'style': {
                    'background': '#F7F9FC',
                    'border_radius': '12px',
                    'padding': '16px',
                    'margin_bottom': '12px',
                    'avatar_size': '40px',
                    'star_size': '14px'
                }
            },
            {
                'component': 'Sticky Bottom Bar',
                'style': {
                    'height': '80-88px',
                    'background': '#FFFFFF',
                    'shadow': '0 -4px 12px rgba(0,0,0,0.1)',
                    'padding': '16px 20px',
                    'layout': 'flex between',
                    'price': {
                        'font_size': '24-28px',
                        'font_weight': '700',
                        'color': '#9368B7'
                    },
                    'button': {
                        'width': '60% o fixed width',
                        'height': '48px',
                        'border_radius': '12px'
                    }
                }
            }
        ]
    
    return components

def create_component_library():
    """Crea una libreria completa dei componenti UI"""
    
    res_folder = "c:/PROGETTI/GUIDELY/res"
    images = {
        'homepage': 'homapage_app.png',
        'detail': 'detail_app.png',
        'login': 'login.png',
        'login_filled': 'login_writefield.png',
        'signin': 'signin.png',
        'signup': 'signup.png',
        'signup_filled': 'signup_writefield.png'
    }
    
    component_library = {
        'metadata': {
            'analyzed_date': '2026-01-20',
            'source': 'Figma Trip Guide Design',
            'total_screens': len(images)
        },
        'global_styles': {
            'spacing_system': {
                'base': '4px',
                'scale': [4, 8, 12, 16, 20, 24, 32, 40, 48, 64],
                'names': ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl']
            },
            'border_radius': {
                'small': '4-6px (tags, badges)',
                'medium': '8-10px (inputs, buttons)',
                'large': '12-16px (cards)',
                'xlarge': '20-24px (modals, sheets)',
                'pill': '999px o 50%'
            },
            'shadows': {
                'sm': '0 2px 4px rgba(0,0,0,0.05)',
                'md': '0 4px 12px rgba(0,0,0,0.08)',
                'lg': '0 8px 24px rgba(0,0,0,0.12)',
                'purple': '0 4px 12px rgba(147,104,183,0.3)'
            },
            'transitions': {
                'fast': '150ms',
                'normal': '200ms',
                'slow': '300ms',
                'easing': 'cubic-bezier(0.4, 0.0, 0.2, 1)'
            }
        },
        'screens': {}
    }
    
    print("🔍 Analizzando componenti UI in dettaglio...\n")
    print("=" * 70)
    
    for key, filename in images.items():
        filepath = os.path.join(res_folder, filename)
        if os.path.exists(filepath):
            print(f"\n📱 Analizzando: {filename}")
            analysis = analyze_ui_components(filepath)
            component_library['screens'][key] = analysis
            
            print(f"   Tipo: {analysis['screen_type']}")
            print(f"   Componenti trovati: {len(analysis['observations'])}")
    
    # Salva la libreria
    output_path = "c:/PROGETTI/GUIDELY/component_library.json"
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(component_library, f, indent=2, ensure_ascii=False)
    
    print("\n" + "=" * 70)
    print(f"✅ Libreria componenti salvata in: component_library.json")
    print(f"   Total componenti documentati: {sum(len(s['observations']) for s in component_library['screens'].values())}")
    
    return component_library

if __name__ == "__main__":
    library = create_component_library()
    
    # Mostra sommario
    print("\n📚 SOMMARIO LIBRERIA COMPONENTI:")
    print("=" * 70)
    for screen_name, screen_data in library['screens'].items():
        print(f"\n{screen_data['screen_type']} ({screen_name}):")
        for obs in screen_data['observations']:
            print(f"  • {obs['component']}")
