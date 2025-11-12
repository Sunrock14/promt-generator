export const translations = {
  tr: {
    common: {
      brandTitle: 'Prompt Studio',
      brandSubtitle: 'Görsel üretim araçları',
      nav: {
        label: 'Ana menü',
        generator: 'Prompt Üretici',
        examples: 'Örnek Promptlar',
        githubLabel: 'GitHub Repo'
      },
      languageLabel: 'Dil',
      languages: {
        tr: 'Türkçe',
        en: 'İngilizce'
      },
      placeholders: {
        selectOrType: 'Seç veya yaz...',
        selectOrTypeMulti: 'Birden fazla değeri seç veya yaz...',
        jsonOutput: 'JSON çıktısı burada otomatik oluşur. Dilerseniz manuel düzenleyebilirsiniz...'
      }
    },
    leftPanel: {
      title: 'AI Görsel Prompt Üreticisi',
      placeholders: {
        mainDescription: 'İstediğiniz sahneyi birkaç cümleyle anlatın...',
        subjectPose: 'Pozu detaylandırın...',
        subjectExpression: 'Örn: nötr, özgüvenli bakış',
        subjectComposition: 'Kompozisyonu tarif edin...',
        clothingTop: 'Örn: siyah kışlık mont',
        clothingBottom: 'Örn: siyah kargo pantolon',
        clothingFootwear: 'Örn: siyah botlar',
        environmentAtmosphere: 'Örn: sinematik, loş, minimal',
        environmentStudioColor: 'Örn: siyah, beyaz, gri',
        environmentFloorMaterial: 'Örn: mat beton, ahşap parke',
        cameraShutterSpeed: 'Örn: 1/125s',
        cameraFocusPoint: 'Örn: öznenin yüzü',
        lightingType: 'Tip (örn: büyük softbox)',
        lightingPosition: 'Konumu yazın',
        lightingIntensity: 'Şiddeti yazın',
        styleMood: 'Örn: modern, minimal, özgüvenli',
        negativeVisuals: 'Örn: bozulmuş yüz, ekstra uzuv, bulanıklık',
        negativeStyles: 'Örn: illüstrasyon, anime, çizgi film'
      },
      sections: {
        mainDescription: {
          title: 'Ana Açıklama',
          helper: 'Modelin oluşturacağı sahneyi birkaç cümle ile ifade edin.'
        },
        subject: {
          title: 'Konu Detayları',
          clothingTitle: 'Kıyafet',
          clothingHelper: 'Karakterin kıyafet katmanlarını burada tarif edin.',
          fields: {
            gender: {
              label: 'Cinsiyet',
              helper: 'Karakterin cinsiyetini ya da kimliğini seçin veya ekleyin.'
            },
            age: {
              label: 'Yaş',
              helper: 'Konunun ait olduğu yaş aralığını belirtin.'
            },
            pose: {
              label: 'Poz',
              helper: 'Beden duruşunu ve hareketini tanımlar.'
            },
            expression: {
              label: 'İfade',
              helper: 'Yüz mimiklerini ve hissiyatı yazın.'
            },
            shotType: {
              label: 'Çekim Tipi',
              helper: 'Kadraj uzaklığını veya plan tipini seçin.'
            },
            composition: {
              label: 'Kompozisyon',
              helper: 'Kadrajın nasıl kurulacağını tarif edin.'
            },
            clothingTop: {
              label: 'Üst',
              helper: 'Üst kıyafeti ve dokusunu yazın.'
            },
            clothingBottom: {
              label: 'Alt',
              helper: 'Pantolon, etek vb. detayları girin.'
            },
            clothingFootwear: {
              label: 'Ayakkabı',
              helper: 'Ayakkabı veya bot seçimini belirtin.'
            }
          }
        },
        environment: {
          title: 'Çevre',
          fields: {
            setting: {
              label: 'Mekan',
              helper: 'Çekimin gerçekleşeceği ortamı seçin ya da yazın.'
            },
            atmosphere: {
              label: 'Atmosfer',
              helper: 'Işık ve hissiyatı tarif eden kısa ifade.'
            },
            studioColor: {
              label: 'Arka Plan Rengi',
              helper: 'Fon perdesi veya duvar rengini yazın.'
            },
            floorMaterial: {
              label: 'Zemin Malzemesi',
              helper: 'Zemin dokusunu veya malzemesini belirtin.'
            }
          }
        },
        camera: {
          title: 'Kamera Ayarları',
          fields: {
            lensType: {
              label: 'Lens Tipi',
              helper: 'Kullanmak istediğiniz lens türünü seçin.'
            },
            aperture: {
              label: 'Diyafram',
              helper: 'Alan derinliğini belirleyen açıklık değeri.'
            },
            filmStock: {
              label: 'Film/Profil',
              helper: 'Film stoğu veya dijital renk profilini belirtin.'
            },
            iso: {
              label: 'ISO',
              helper: 'Işığa duyarlılık değerini seçin.'
            },
            shutterSpeed: {
              label: 'Enstantane',
              helper: 'Hareketi donduran veya bulanıklaştıran süre.'
            },
            focusPoint: {
              label: 'Netleme Noktası',
              helper: 'Keskin olmasını istediğiniz alanı yazın.'
            }
          }
        },
        lighting: {
          title: 'Işık Kurgusu',
          helper: 'Kullanmak istediğiniz ışıkları açıp özelliklerini tanımlayın.',
          switches: {
            keyLight: 'Ana Işık',
            fillLight: 'Dolgu Işığı',
            rimLight: 'Kontur Işığı',
            backgroundLight: 'Arka Işık'
          },
          fields: {
            type: {
              label: 'Tip',
              helper: 'Softbox, güneş, reflektör vb. ışık türü.'
            },
            position: {
              label: 'Konum',
              helper: 'Işığın açı veya yön bilgisini yazın.'
            },
            intensity: {
              label: 'Şiddet',
              helper: 'Işığın parlaklık seviyesini belirtin.'
            }
          }
        },
        style: {
          title: 'Stil',
          fields: {
            tone: {
              label: 'Ton',
              helper: 'Genel görüntü karakterini seçin.'
            },
            aesthetic: {
              label: 'Estetik (Çoklu)',
              helper: 'Referans alınacak stilleri seçin veya ekleyin.'
            },
            mood: {
              label: 'Duygu',
              helper: 'Sahnenin hissettirmesini istediğiniz duygu.'
            }
          }
        },
        output: {
          title: 'Çıktı Tercihleri',
          fields: {
            resolution: {
              label: 'Çözünürlük',
              helper: 'Hedef çözünürlük değerini seçin.'
            },
            aspectRatio: {
              label: 'En/Boy Oranı',
              helper: 'Görselin oranını belirleyin.'
            }
          }
        },
        negativePrompt: {
          title: 'Negatif Prompt',
          fields: {
            excludeVisuals: {
              label: 'Çıkarma - Görseller',
              helper: 'İstemediğiniz fiziksel sonuçları virgülle ayırın.'
            },
            excludeStyles: {
              label: 'Çıkarma - Stil',
              helper: 'Kaçınılacak stil veya teknikleri yazın.'
            }
          }
        }
      }
    },
    rightPanel: {
      title: 'Üretilen JSON',
      buttons: {
        format: 'Biçimlendir',
        copy: 'Kopyala',
        clear: 'Temizle'
      },
      alerts: {
        invalidJson: 'JSON formatı hatalı',
        confirmClear: 'Tüm alanları temizlemek istediğinize emin misiniz?'
      },
      notifications: {
        copied: 'Kopyalandı!',
        failed: 'Kopyalanamadı'
      }
    },
    examplesPage: {
      heading: 'Örnek Prompt Kütüphanesi',
      description: 'Farklı ışık düzenleri, türler ve çıktı hedefleri için hazırlanmış promptları inceleyin. Her kartı tıklayarak tüm tarifini görün.',
      totalLabel: '{{count}} hazır prompt',
      searchLabel: 'Hızlı arama',
      searchPlaceholder: 'Tarz, ışık, ekipman ara...',
      filterLabel: 'Odağa göre filtrele',
      tagAll: 'Tümü',
      emptyState: 'Filtrelere uyan prompt bulunamadı. Aramayı genişletmeyi deneyin.',
      listHeading: 'Tüm promptlar',
      detail: {
        galleryTitle: 'Örnek çıktılar',
        promptTitle: 'Prompt metni',
        negativeTitle: 'Negatif prompt',
        metaTitle: 'Kamera & ışık tarifesi',
        tagsTitle: 'Odak etiketleri',
        copyPrompt: 'Promptu kopyala',
        copied: 'Kopyalandı!',
        copyFailed: 'Kopyalanamadı',
        jsonTitle: 'JSON çıktısı',
        copyJson: 'JSON kopyala',
        jsonCopied: 'JSON kopyalandı!',
        jsonCopyFailed: 'JSON kopyalanamadı',
        labels: {
          excludeStyles: 'Kaçınılacak stiller'
        }
      },
      detailLabels: {
        shotType: 'Çekim tipi',
        setting: 'Mekan',
        tone: 'Ton',
        cameraBody: 'Kamera gövdesi',
        lens: 'Lens',
        aperture: 'Diyafram',
        iso: 'ISO',
        shutterSpeed: 'Enstantane',
        lighting: 'Işık düzeni',
        colorPalette: 'Renk paleti',
        resolution: 'Çözünürlük',
        aspectRatio: 'En/Boy oranı',
        outputNotes: 'Çıktı notları'
      }
    }
  },
  en: {
    common: {
      brandTitle: 'Prompt Studio',
      brandSubtitle: 'Visual creation toolkit',
      nav: {
        label: 'Primary navigation',
        generator: 'Prompt Builder',
        examples: 'Example Prompts',
        githubLabel: 'GitHub Repo'
      },
      languageLabel: 'Language',
      languages: {
        tr: 'Turkish',
        en: 'English'
      },
      placeholders: {
        selectOrType: 'Select or type...',
        selectOrTypeMulti: 'Select or type multiple values...',
        jsonOutput: 'Your generated JSON appears here automatically. You can manually edit it as well...'
      }
    },
    leftPanel: {
      title: 'AI Image Prompt Generator',
      placeholders: {
        mainDescription: 'Describe the image you want to generate...',
        subjectPose: 'Describe the pose...',
        subjectExpression: 'e.g., neutral, confident gaze',
        subjectComposition: 'Describe composition...',
        clothingTop: 'e.g., black winter jacket',
        clothingBottom: 'e.g., black cargo pants',
        clothingFootwear: 'e.g., black boots',
        environmentAtmosphere: 'e.g., cinematic, moody, minimalist',
        environmentStudioColor: 'e.g., black, white, grey',
        environmentFloorMaterial: 'e.g., dark matte concrete',
        cameraShutterSpeed: 'e.g., 1/125s',
        cameraFocusPoint: "e.g., subject's face",
        lightingType: 'Type (e.g., large softbox)',
        lightingPosition: 'Position',
        lightingIntensity: 'Intensity',
        styleMood: 'e.g., modern, minimalist, confident',
        negativeVisuals: 'e.g., distorted features, extra limbs, blurry',
        negativeStyles: 'e.g., illustration, anime, cartoon'
      },
      sections: {
        mainDescription: {
          title: 'Main Description',
          helper: 'Explain the scene you want the model to generate in a few sentences.'
        },
        subject: {
          title: 'Subject Details',
          clothingTitle: 'Clothing',
          clothingHelper: 'Describe outfit layers here.',
          fields: {
            gender: {
              label: 'Gender',
              helper: 'Select or add the subject’s identity.'
            },
            age: {
              label: 'Age',
              helper: 'Specify the age range of the subject.'
            },
            pose: {
              label: 'Pose',
              helper: 'Describe the body stance or motion.'
            },
            expression: {
              label: 'Expression',
              helper: 'Note the facial emotion or mood.'
            },
            shotType: {
              label: 'Shot Type',
              helper: 'Choose the framing distance or plan.'
            },
            composition: {
              label: 'Composition',
              helper: 'Explain how the frame should be arranged.'
            },
            clothingTop: {
              label: 'Top',
              helper: 'Describe the upper garment and texture.'
            },
            clothingBottom: {
              label: 'Bottom',
              helper: 'Add pants, skirt, or lower garment details.'
            },
            clothingFootwear: {
              label: 'Footwear',
              helper: 'Specify shoes or boots.'
            }
          }
        },
        environment: {
          title: 'Environment',
          fields: {
            setting: {
              label: 'Setting',
              helper: 'Select or type the shooting location.'
            },
            atmosphere: {
              label: 'Atmosphere',
              helper: 'Short description of light and feeling.'
            },
            studioColor: {
              label: 'Backdrop Color',
              helper: 'Name the backdrop or wall color.'
            },
            floorMaterial: {
              label: 'Floor Material',
              helper: 'Describe the texture or material.'
            }
          }
        },
        camera: {
          title: 'Camera Settings',
          fields: {
            lensType: {
              label: 'Lens Type',
              helper: 'Pick the lens you plan to use.'
            },
            aperture: {
              label: 'Aperture',
              helper: 'Controls depth of field.'
            },
            filmStock: {
              label: 'Film/Profile',
              helper: 'Choose a film stock or digital profile.'
            },
            iso: {
              label: 'ISO',
              helper: 'Select the light sensitivity.'
            },
            shutterSpeed: {
              label: 'Shutter Speed',
              helper: 'Controls motion blur or freeze.'
            },
            focusPoint: {
              label: 'Focus Point',
              helper: 'Where should the sharpest focus be?'
            }
          }
        },
        lighting: {
          title: 'Lighting Setup',
          helper: 'Toggle the lights you need and describe their properties.',
          switches: {
            keyLight: 'Key Light',
            fillLight: 'Fill Light',
            rimLight: 'Rim Light',
            backgroundLight: 'Background Light'
          },
          fields: {
            type: {
              label: 'Type',
              helper: 'Softbox, sun, reflector, etc.'
            },
            position: {
              label: 'Position',
              helper: 'Describe the angle or direction.'
            },
            intensity: {
              label: 'Intensity',
              helper: 'Note the brightness level.'
            }
          }
        },
        style: {
          title: 'Style',
          fields: {
            tone: {
              label: 'Tone',
              helper: 'Overall visual character.'
            },
            aesthetic: {
              label: 'Aesthetic (Multiple)',
              helper: 'Select or add reference styles.'
            },
            mood: {
              label: 'Mood',
              helper: 'The feeling you want the scene to evoke.'
            }
          }
        },
        output: {
          title: 'Output Preferences',
          fields: {
            resolution: {
              label: 'Resolution',
              helper: 'Target output resolution.'
            },
            aspectRatio: {
              label: 'Aspect Ratio',
              helper: 'Choose the image ratio.'
            }
          }
        },
        negativePrompt: {
          title: 'Negative Prompt',
          fields: {
            excludeVisuals: {
              label: 'Exclude Visuals',
              helper: 'List visuals you want to avoid, separated by commas.'
            },
            excludeStyles: {
              label: 'Exclude Styles',
              helper: 'List styles or techniques to avoid.'
            }
          }
        }
      }
    },
    rightPanel: {
      title: 'Generated JSON',
      buttons: {
        format: 'Format',
        copy: 'Copy',
        clear: 'Clear'
      },
      alerts: {
        invalidJson: 'Invalid JSON format',
        confirmClear: 'Are you sure you want to clear all fields?'
      },
      notifications: {
        copied: 'Copied!',
        failed: 'Failed to copy'
      }
    },
    examplesPage: {
      heading: 'Example Prompt Library',
      description:
        'Browse ready-to-use prompts crafted for different lighting setups, genres, and delivery formats. Click any card to inspect the full recipe.',
      totalLabel: '{{count}} curated prompts',
      searchLabel: 'Quick search',
      searchPlaceholder: 'Search by genre, lighting, gear...',
      filterLabel: 'Filter by focus',
      tagAll: 'All',
      emptyState: 'No prompts match these filters yet. Try widening your search.',
      listHeading: 'All prompts',
      detail: {
        galleryTitle: 'Sample outputs',
        promptTitle: 'Prompt text',
        negativeTitle: 'Negative prompt',
        metaTitle: 'Camera & lighting recipe',
        tagsTitle: 'Focus tags',
        copyPrompt: 'Copy prompt',
        copied: 'Copied!',
        copyFailed: 'Copy failed',
        jsonTitle: 'Prompt JSON',
        copyJson: 'Copy JSON',
        jsonCopied: 'JSON copied!',
        jsonCopyFailed: 'Copy failed',
        labels: {
          excludeStyles: 'Styles to avoid'
        }
      },
      detailLabels: {
        shotType: 'Shot type',
        setting: 'Setting',
        tone: 'Tone',
        cameraBody: 'Camera body',
        lens: 'Lens',
        aperture: 'Aperture',
        iso: 'ISO',
        shutterSpeed: 'Shutter speed',
        lighting: 'Lighting',
        colorPalette: 'Color palette',
        resolution: 'Resolution',
        aspectRatio: 'Aspect ratio',
        outputNotes: 'Output notes'
      }
    }
  }
}

export const defaultLocale = 'tr'
