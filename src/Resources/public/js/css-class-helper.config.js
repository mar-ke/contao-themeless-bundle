window.cssClassHelperConfig = {
    spacing: {
        label: 'Abstands-Klassen',
        open: false,
        groups: {
            marginTop: {
                label: 'Außenabstand (margin) oben',
                multiple: false,
                options: {
                    mt2XL:  '2XL',
                    mtXL:   'XL',
                    mtL:    'L',
                    mtM:    'M',
                    mtS:    'S',
                    mtXS:   'XS',
                    mt0:    '0 - Kein Abstand',
                },
            },
            marginBottom: {
                label: 'Außenabstand (margin) unten',
                multiple: false,
                options: {
                    mb2XL:  '2XL',
                    mbXL:   'XL',
                    mbL:    'L',
                    mbM:    'M',
                    mbS:    'S',
                    mbXS:   'XS',
                    mb0:    '0 - Kein Abstand',
                },
            },
            paddingTop: {
                label: 'Innenabstand (padding) oben',
                multiple: false,
                options: {
                    pt2XL:  '2XL',
                    ptXL:   'XL',
                    ptL:    'L',
                    ptM:    'M',
                    ptS:    'S',
                    ptXS:   'XS',
                    pt0:    '0 - Kein Abstand',
                },
            },
            paddingBottom: {
                label: 'Innenabstand (padding) unten',
                multiple: false,
                options: {
                    pb2XL:  '2XL',
                    pbXL:   'XL',
                    pbL:    'L',
                    pbM:    'M',
                    pbS:    'S',
                    pbXS:   'XS',
                    pb0:    '0 - Kein Abstand',
                },
            },
            marginSide: {
                label: 'Abstand (margin) links und rechts',
                multiple: false,
                options: {
                    mlAuto:         'Automatischer Abstand links',
                    mrAuto:         'Automatischer Abstand rechts',
                    marginAuto:     'Zentrieren',
                },
            },
            marginAround: {
                label: 'Außenabstand (margin) rundrum',
                multiple: false,
                options: {
                    m2XL:  '2XL',
                    mXL:   'XL',
                    mL:    'L',
                    mM:    'M',
                    mS:    'S',
                    mXS:   'XS',
                    m0:    '0 - Kein Abstand',
                },
            },
            paddingAround: {
                label: 'Innenabstand (padding) rundrum',
                multiple: false,
                options: {
                    p2XL:  '2XL',
                    pXL:   'XL',
                    pL:    'L',
                    pM:    'M',
                    pS:    'S',
                    pXS:   'XS',
                    p0:    '0 - Kein Abstand',
                },
            },
        },
    },
    font: {
        label: 'Schrift-Klassen',
        open: false,
        groups: {
            fontSize: {
                label: 'Schriftgröße',
                multiple: false,
                options: {
                    fontSize5XL:  '5XL',
                    fontSize4XL:  '4XL',
                    fontSize3XL:  '3XL',
                    fontSize2XL:  '2XL',
                    fontSizeXL:   'XL',
                    fontSizeL:    'L',
                    fontSizeM:    'M',
                    fontSizeS:    'S',
                },
            },
            fontColor: {
                label: 'Schriftfarbe',
                multiple: false,
                options: {
                    colorAccent: 'Primäre Farbe',
                    colorSecond: 'Sekundäre Farbe',
                    colorWhite: 'Weiß',
                    colorLightgray: 'Hellgrau',
                    colorGray: 'Grau',
                    colorDarkgray: 'Dunkelgrau',
                    colorBlack: 'Schwarz',
                },
            },
            textOrientation: {
                label: 'Ausrichtung',
                multiple: false,
                options: {
                    textAlignCenter: 'Zentriert',
                    textAlignRight: 'Rechtsbündig',
                },
            },
            
            
            
            fontOthers: {
                label: 'Sonstiges',
                multiple: true,
                options: {
                    subline: 'Als Subline gestalten',
                    checklist: 'Aufzählung als Häckchenliste',
                    noHyphens: 'Keine Zeilenumbrüche',
                    uppercase: 'Versalien',
                },
            },
        },
    },
    presentation: {
        label: 'Darstellung',
        open: false,
        groups: {
            visibility: {
                label: 'Sichtbarkeit',
                multiple: true,
                options: {
                    hideOnMobile:  'Auf dem Smartphone ausblenden',
                    hideOnTablet:  'Auf dem Tablet ausblenden',
                    hideOnDesktop:  'Auf dem Desktop ausblenden',
                },
            },
            bgColor: {
                label: 'Hintergrundfarbe',
                multiple: false,
                options: {
                    bgAccent:   'Primäre Farbe',
                    bgSecond:   'Sekundäre Farbe',
                    bgWhite:    'Weiß',
                    bgLightgray:  'Hellgrau',
                    bgGray:     'Grau',
                    bgDarkgray: 'Dunkelgrau',
                    bgBlack:    'Schwarz',
                },
            },     
            maxWidth: {
                label: 'Maximale Breite (Tablet & Desktop)',
                multiple: false,
                options: {
                    maxW400px:  '400px',
                    maxW500px:  '500px',
                    maxW600px:  '600px',
                    maxW700px:  '700px',
                    maxW800px:  '800px',
                    maxW900px:  '900px',
                },
            },
            maxWidthSmartphone: {
                label: 'Maximale Breite (Smartphone)',
                multiple: false,
                options: {
                    m_maxW400px:  '400px',
                    m_maxW500px:  '500px',
                    m_maxW600px:  '600px',
                    m_maxW700px:  '700px',
                    m_maxW800px:  '800px',
                    m_maxW900px:  '900px',
                },
            },
        },
    },
    image: {
        label: 'Bilder',
        open: false,
        groups: {
            imageBorderRadius: {
                label: 'Runde Ecken',
                multiple: false,
                options: {
                    imageBorderRadius2XL:  '2XL',
                    imageBorderRadiusXL:  'XL',
                    imageBorderRadiusL:  'L',
                    imageBorderRadiusM:  'M',
                    imageBorderRadiusS:  'S',
                    imageBorderRadiusXS:  'XS',
                },
            },
            imageOrientation: {
                label: 'Ausrichtung',
                multiple: false,
                options: {
                    imageCenter:   'Mittig',
                    imageRight:   'Rechts',
                },
            },     
            imageShadow: {
                label: 'Schlagschatten',
                multiple: false,
                options: {
                    imageBoxShadowXL:    'XL',
                    imageBoxShadowL:    'L',
                    imageBoxShadowM:    'M',
                    imageBoxShadowS:    'S',
                },
            },  
            
            imageOthers: {
                label: 'Sonstiges',
                multiple: true,
                options: {
                    imageFullWidth:  'Über volle Breite strecken',
                    imgSoftZoomAnimation: 'Ständiger Zoom in-and-out'
                },
            },
        },
    },
    button: {
        label: 'Button',
        open: false,
        groups: {
            btnSettings: {
                label: 'Link als Button darstellen (erforderlich für alle folgenden Button Klassen)',
                multiple: false,
                options: {
                    btn:  'Ja',
                },
            },
            btnColor: {
                label: 'Farbe',
                multiple: false,
                options: {
                    btnSecond: 'Sekundäre Farbe',
                    btnWhite:   'Weiß',
                    btnGray: 'Grau',
                    btnBlack:   'Schwarz',
                },
            }, 
            btnOthers: {
                label: 'Sonstiges',
                multiple: true,
                options: {
                    btnSolid: 'Schrift kleiner, Versal, mehr Zeichenabstand',
                    btnOutline:   'Hintergrund transparent, Outline',
                },
            }, 
        },
    },
    boxes: {
        label: 'Boxen',
        open: false,
        groups: {
            
            templates: {
                label: 'Box-Vorlagen (ggf. Darstellung » Hintergrundfarbe nutzen)',
                multiple: false,
                options: {
                    simpleCard:  'Einfache Card / Box darstellung',
                    imageCard:  'Nur für Text-Element mit Bild (Quelldatei)',
                    noticeBox:  'Hinweisbox',
                    glassCard:  'Glas-Optik und Hintergrundunschärfe'
                },
            },
            
            borderRadius: {
                label: 'Ecken gleichmäßig abrunden',
                multiple: false,
                options: {
                    borderRadiusXL:  'XL',
                    borderRadiusL:  'L',
                    borderRadiusM:  'M',
                    borderRadiusS:  'S',
                    borderRadiusXS:  'XS',
                },
            },
            
            imageBorderRadiusBig: {
                label: 'Große Abrundung an einer Ecke',
                multiple: true,
                options: {
                    "border-tl-big":  'Oben links',
                    "border-tr-big":  'Oben rechts',
                    "border-br-big":  'unten rechts',
                    "border-bl-big":  'Unten links',
            
                },
            },
            
            boxShadow: {
                label: 'Schlagschatten',
                multiple: false,
                options: {
                    boxShadowXL:  'XL',
                    boxShadowL:  'L',
                    boxShadowM:  'M',
                    boxShadowS:  'S',
                    boxShadowXS:  'XS',
                },
            },
        },
    },
};





