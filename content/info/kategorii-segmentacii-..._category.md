# Категории сегментации (...\_category)

В этом руководстве мы разберем инструмент для управления доступом пользователей к нейросетям — категории сегментации. Это специальный функционал Puzzle AI, который позволяет вам включать или отключать доступ к конкретным AI-моделям для отдельных пользователей или групп.

**Принцип очень прост:** если пользователю назначена определенная категория (например, `gpt_5_category`), система использует эту категорию при выборе соответствующей модели. Категория не включает отключённую модель и не отменяет ограничения тарифа, баланса или `..._mute`. Это позволяет вам гибко управлять тем, кто и какими функциями может пользоваться в вашем боте.

### **Шаг 1. Как создать категорию сегментации**

1. В конструкторе PuzzleBot перейдите в настройки вашего бота и откройте вкладку «Модерация».
2. Нажмите на иконку «плюс» (`+`) в правом верхнем углу, чтобы создать новую категорию.
3. Введите точное название категории.

{% hint style="danger" %}
**Важно:** Название должно строго соответствовать списку ниже
{% endhint %}

### **Шаг 2. Как назначить категорию пользователю**

Назначить категорию можно множеством способов, в зависимости от логики работы вашего бота:

1. Вручную через диалоги в PuzzleBot
2. С помощью действия в команде.&#x20;
3. При старте бота (/start) для всех новых пользователей.

## Категории действующих моделей

Для платной GPT используйте `gpt_5_category`. В трекере эту же модель выбирают ключом `gpt_last`.

Ниже приведены основные настройки на 19 декабря 2026 года. Если вашей модели нет в таблице, проверьте её настройки в плагине.

<details>
<summary>Модели C–G · 29 категорий</summary>

| Категория выбора | Модель или задача |
| --- | --- |
| `claude_4_5_haiku_category` | Claude 4.5 Haiku |
| `catalog_text_category` | Claude Haiku 4.5, Claude Sonnet 4.6 |
| `deepseek_category` | DeepSeek V3.2 |
| `pxai_fish_s21_pro_free_tts_category` | Fish Audio S2.1 Pro |
| `flowmusic_category` | FlowMusic |
| `flux_2_flex_category` | FLUX.2 Flex |
| `catalog_image_category` | Flux.2 Klein 4B, Flux.2 Klein 9B, Nano Banana 2 Lite, Seedream 5 Pro |
| `flux_2_max_category` | FLUX.2 Max |
| `flux_2_pro_category` | FLUX.2 Pro |
| `video_studio_category` | FLUX 3 Video, FLUX 3 Video Draft, Grok Imagine Video 1.5, Grok Imagine Video 1.5 Fast, HappyHorse 1.0 Image to Video, HappyHorse 1.0 Reference to Video, HappyHorse 1.0 Text to Video, HappyHorse 1.0 Video Edit, HappyHorse 1.1 Image to Video, HappyHorse 1.1 Reference to Video, HappyHorse 1.1 Text to Video, Omni Flash Video, Veo 3.1 Lite, Wan 3.0 Video |
| `flux_3_1_category` | FLUX 3.1 Image |
| `flux_3_1_video_category` | FLUX 3.1 Video |
| `gemini_2_5_flash_category` | Gemini 2.5 Flash Lite |
| `gemini_2_5_pro_category` | Gemini 2.5 Pro |
| `gemini_3_flash_category` | Gemini 3.5 Flash |
| `gemini_4_argon_category` | Gemini 4 Argon |
| `gemini_4_carbon_category` | Gemini 4 Carbon |
| `gemini_4_hydrogen_category` | Gemini 4 Hydrogen |
| `gemini_4_neon_category` | Gemini 4 Neon |
| `gpt_free_category` | GPT-5.4 Nano (free) |
| `gpt_image_category` | GPT Image 2.6 |
| `gpt_5_category` | GPT Последняя версия |
| `grok_4_fast_category` | Grok 4 Fast |
| `grok_4_1_fast_category` | Grok 4.1 Fast |
| `grok_4_1_fast_reasoning_category` | Grok 4.1 Fast Reasoning |
| `grok_4_category` | Grok 4.3 |
| `vision_category` | Grok 4.3 Vision |
| `grok_video_category` | Grok Imagine Video |
| `grok_imagine_1_5_lite_category` | Grok Imagine Video 1.5 Lite |

</details>

<details>
<summary>Модели H–P · 17 категорий</summary>

| Категория выбора | Модель или задача |
| --- | --- |
| `happywan_category` | HappyWan |
| `happywan_jm_category` | HappyWan JM |
| `happywan_prime_category` | HappyWan Prime |
| `happywan_prime_jm_category` | HappyWan Prime JM |
| `pxai_heygen_voice_turbo_category` | HeyGen Voice Turbo |
| `midjourney_category` | Midjourney |
| `midjourney_video_category` | Midjourney Video |
| `nano_banana_category` | Nano Banana 2 |
| `nano_banana_3_category` | Nano Banana 3 |
| `nano_banana_pro_category` | Nano Banana Pro |
| `novelai_4_5_curated_category` | NovelAI 4.5 Curated |
| `novelai_4_5_full_category` | NovelAI 4.5 Full |
| `novelai_5_curated_category` | NovelAI 5 Curated |
| `novelai_5_full_category` | NovelAI 5 Full |
| `omni_1_1_flash_category` | Omni 1.1 Flash |
| `omni_1_2_flash_category` | Omni 1.2 Flash |
| `producer_category` | Producer (Google Lyria 3) |

</details>

<details>
<summary>Модели S–W · 17 категорий</summary>

| Категория выбора | Модель или задача |
| --- | --- |
| `seedance_2_0_category` | Seedance 2.0 |
| `catalog_video_category` | SeeDance 2.0 Fast, SeeDance 2.0 Mini |
| `seedance_2_0_jm_category` | Seedance 2.0 JM |
| `seedance_2_5_flash_category` | Seedance 2.5 Flash |
| `seedance_2_5_flash_jm_category` | Seedance 2.5 Flash JM |
| `seedance_2_5_jm_category` | Seedance 2.5 JM |
| `seedance_2_6_flash_jm_category` | Seedance 2.6 Flash JM |
| `seedance_2_6_jm_category` | Seedance 2.6 JM |
| `seed_audio_1_5_category` | SeedAudio 1.5 |
| `seed_audio_1_5_jm_category` | SeedAudio 1.5 JM |
| `seedream_5_flash_category` | Seedream 5 Flash |
| `suno_category` | Suno |
| `suno_speech_category` | Suno Speech |
| `suno_video_category` | Suno Video |
| `veo_fast_category` | Veo 3.1 Fast |
| `gpt_audio_category` | Voxtral Mini Transcribe |
| `web_search_category` | Web Search |

</details>

Для явного запроса трекера модель задаётся в `model`. Категория не заменяет это поле. Для другой модели проверьте назначенную категорию в настройках плагина.
