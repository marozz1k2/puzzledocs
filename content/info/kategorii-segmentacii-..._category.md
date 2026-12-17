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

Ниже приведены основные настройки на 17 декабря 2026 года. Если вашей модели нет в таблице, проверьте её настройки в плагине.

| Категория выбора | Модель или задача |
| --- | --- |
| `catalog_audio_category` | Speech To Text, ElevenLabs Sound Effect, ElevenLabs Audio Isolation, ElevenLabs Voice Changer, ElevenLabs Text to Dialogue, ElevenLabs Text to Speech |
| `catalog_image_category` | Flux.2 Klein 4B, Flux.2 Klein 9B, SeeDream 4.0, Kling 2.1 Image, Kling 3.0 Image, Kling 3.0 Omni Image, SeeDream 4.5, Nano Banana 2 Lite, Seedream 5 Pro |
| `catalog_text_category` | Composer 2.5, Claude Haiku 4.5, Composer 2.5 Fast, Claude Sonnet 4.6, Claude Opus 4.6, Claude Opus 4.7, Claude Opus 4.8 |
| `catalog_video_category` | Veo 3.1 Upscale, SeeDance 1.0, SeeDance 1.0 Pro Fast, Grok Imagine Upscale, Grok Imagine Video Extend, MiniMax 2.3 Fast, Veo 3.1 Lite Relaxed, Kling 2.1 Video, Topaz Video Upscale, HappyHorse 1.1 Video, Wan 2.6 Video, Wan 2.7 Video Edit, SeeDance 1.0 Pro, SeeDance 2.0 Mini, MiniMax 2.0, SeeDance 2.0 Fast, Kling 3.0 Turbo Video, Kling O1 Video Edit, HappyHorse 1.0 Video, Kling 2.1 Master Video, Veo 3.1 Extend |
| `claude_4_5_haiku_category` | Claude 4.5 Haiku |
| `deepseek_category` | DeepSeek V3.2 |
| `flowmusic_category` | FlowMusic |
| `flux_2_flex_category` | FLUX.2 Flex |
| `flux_2_max_category` | FLUX.2 Max |
| `flux_2_pro_category` | FLUX.2 Pro |
| `gemini_2_5_flash_category` | Gemini 2.5 Flash Lite |
| `gemini_2_5_pro_category` | Gemini 2.5 Pro |
| `gemini_3_flash_category` | Gemini 3.5 Flash |
| `gemini_3_pro_category` | Gemini 3.1 Pro |
| `gpt_5_category` | GPT Последняя версия |
| `gpt_audio_category` | Voxtral Mini Transcribe |
| `gpt_free_category` | GPT-5.4 Nano (бесплатная) |
| `gpt_image_category` | GPT Image 2.6 |
| `grok_4_category` | Grok 4.3 |
| `grok_video_category` | Grok Imagine Video |
| `image_upscale_category` | Topaz Image Upscale |
| `kling_2_5_category` | Kling 2.5 Turbo |
| `kling_2_5_pro_category` | Kling 2.5 Turbo Pro |
| `kling_2_6_category` | Kling 2.6 |
| `kling_2_6_motion_control_category` | Kling 2.6 Motion Control |
| `kling_2_6_pro_category` | Kling 2.6 Pro |
| `kling_3_motion_control_category` | Kling 3.0 Motion Control |
| `kling_3_motion_control_pro_category` | Kling 3.0 Motion Control Pro |
| `kling_3_omni_category` | Kling 3.0 Omni |
| `kling_3_omni_edit_category` | Kling 3.0 Omni Edit |
| `kling_3_omni_edit_pro_category` | Kling 3.0 Omni Edit Pro |
| `kling_3_omni_pro_category` | Kling 3.0 Omni Pro |
| `kling_category` | Kling 3.0 |
| `kling_image_category` | Kling O1 Image |
| `kling_omni_category` | Kling O1 |
| `kling_omni_pro_category` | Kling O1 Pro |
| `kling_pro_category` | Kling 3.0 Pro |
| `midjourney_category` | Midjourney |
| `midjourney_video_category` | Midjourney Video |
| `minimax_hailuo_category` | MiniMax Hailuo 2.3 |
| `nano_banana_category` | Nano Banana 2 |
| `nano_banana_pro_category` | Nano Banana Pro |
| `producer_category` | Producer (Google Lyria 3) |
| `pxai_fish_s21_pro_free_tts_category` | Fish Audio S2.1 Pro |
| `pxai_heygen_voice_turbo_category` | HeyGen Voice Turbo |
| `seedream_category` | Seedream 5.0 Lite |
| `suno_category` | Suno |
| `veo_fast_category` | Veo 3.1 Fast |
| `video_studio_category` | Grok Imagine Video 1.5 Fast, Grok Imagine Video 1.5, Veo 3.1 Lite, Omni Flash Video, FLUX 3 Video Draft, HappyHorse 1.0 Image to Video, HappyHorse 1.0 Reference to Video, HappyHorse 1.1 Image to Video, HappyHorse 1.1 Reference to Video, Wan 3.0 Video, HappyHorse 1.0 Text to Video, HappyHorse 1.0 Video Edit, HappyHorse 1.1 Text to Video, Wan 2.7, FLUX 3 Video |
| `vision_category` | Grok 4.3 Vision |
| `voice_studio_category` | Eleven v4 Turbo, Eleven v4, ElevenLabs Multilingual V2 |
| `web_search_category` | Web Search |

Для явного запроса трекера модель задаётся в `model`. Категория не заменяет это поле. Для другой модели проверьте назначенную категорию в настройках плагина.
