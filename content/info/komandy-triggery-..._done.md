# Команды-триггеры (...\_done)

В этом разделе перечислены назначенные команды завершения основных действующих моделей, которые вызывает система PxAI после успешного выполнения AI-функций.&#x20;

**Чтобы настроить списание для конкретной модели:**

* Создайте в вашем боте команду с точным названием из списка ниже.
* Настройте в ней логику, как описано в основном руководстве по [управлению балансом и лимитом пользователей](../upravlenie-botom-dostup-logika-i-monetizaciya/osnovnaya-logika/upravlenie-balansom-i-limitom-polzovatelei.md).

<figure><img src="../.gitbook/assets/image (8).png" alt="" width="556"><figcaption></figcaption></figure>

## Команды действующих моделей

Для платной GPT (`gpt_last`) создайте в PuzzleBot команду `gpt_5_done`. Для бесплатной GPT используйте `gpt_done`. Если сценарий должен получить ответ, заранее создайте переменную `tracker_answer` и включите сохранение ответа в плагине.

Ниже приведены основные настройки на 19 декабря 2026 года. Если вашей модели нет в таблице, проверьте её настройки в плагине.

| Команда | Модель или задача |
| --- | --- |
| `aion_labs_aion_2_0_done` | AionLabs: Aion-2.0 |
| `anthropic_claude_sonnet_5_done` | Anthropic: Claude Sonnet 5 |
| `catalog_anthropic_claude_haiku_4_5_done` | Claude Haiku 4.5 |
| `catalog_anthropic_claude_sonnet_4_6_done` | Claude Sonnet 4.6 |
| `catalog_black_forest_labs_flux_2_klein_4b_done` | Flux.2 Klein 4B |
| `catalog_black_forest_labs_flux_2_klein_9b_done` | Flux.2 Klein 9B |
| `catalog_bytedance_seedance_2_0_fast_done` | SeeDance 2.0 Fast |
| `catalog_bytedance_seedance_2_0_mini_done` | SeeDance 2.0 Mini |
| `catalog_bytedance_seedream_5_0_pro_done` | Seedream 5 Pro |
| `catalog_google_nano_banana_2_lite_done` | Nano Banana 2 Lite |
| `catalog_google_nano_banana_done` | Nano Banana |
| `claude_4_5_haiku_done` | Claude 4.5 Haiku |
| `cognitivecomputations_dolphin_mistral_24b_venice_edition_done` | Venice: Uncensored |
| `deepgram_nova_3_done` | Deepgram: Nova-3 |
| `deepseek_deepseek_chat_done` | DeepSeek: DeepSeek V3 |
| `deepseek_deepseek_v4_flash_done` | DeepSeek: DeepSeek V4 Flash |
| `deepseek_deepseek_v4_pro_done` | DeepSeek: DeepSeek V4 Pro |
| `deepseek_done` | DeepSeek V3.2 |
| `face_swap_done` | SwapFace |
| `flowmusic_done` | FlowMusic |
| `flux_2_flex_done` | FLUX.2 Flex |
| `flux_2_max_done` | FLUX.2 Max |
| `flux_2_pro_done` | FLUX.2 Pro |
| `flux_3_1_done` | FLUX 3.1 Image |
| `flux_3_1_video_done` | FLUX 3.1 Video |
| `gemini_2_5_flash_done` | Gemini 2.5 Flash Lite |
| `gemini_2_5_pro_done` | Gemini 2.5 Pro |
| `gemini_3_flash_done` | Gemini 3.5 Flash |
| `gemini_4_argon_done` | Gemini 4 Argon |
| `gemini_4_carbon_done` | Gemini 4 Carbon |
| `gemini_4_hydrogen_done` | Gemini 4 Hydrogen |
| `gemini_4_neon_done` | Gemini 4 Neon |
| `google_chirp_3_done` | Google: Chirp 3 |
| `google_gemini_2_5_flash_done` | Google: Gemini 2.5 Flash |
| `google_gemini_3_1_flash_lite_done` | Google: Gemini 3.1 Flash Lite |
| `google_gemini_3_1_flash_lite_preview_done` | Google: Gemini 3.1 Flash Lite Preview |
| `google_gemini_3_flash_preview_done` | Google: Gemini 3 Flash Preview |
| `google_gemma_4_31b_it_free_done` | Google: Gemma 4 31B (free) |
| `gpt_5_done` | GPT Последняя версия |
| `gpt_audio_done` | Voxtral Mini Transcribe |
| `gpt_done` | GPT-5.4 Nano (free) |
| `gpt_image_done` | GPT Image 2.6 |
| `grok_4_1_fast_done` | Grok 4.1 Fast |
| `grok_4_1_fast_reasoning_done` | Grok 4.1 Fast Reasoning |
| `grok_4_done` | Grok 4.3 |
| `grok_4_fast_done` | Grok 4 Fast |
| `grok_imagine_1_5_lite_done` | Grok Imagine Video 1.5 Lite |
| `grok_video_done` | Grok Imagine Video |
| `happywan_done` | HappyWan |
| `happywan_jm_done` | HappyWan JM |
| `happywan_prime_done` | HappyWan Prime |
| `happywan_prime_jm_done` | HappyWan Prime JM |
| `kling_2_5_done` | Kling 2.5 Turbo |
| `kling_2_6_done` | Kling 2.6 |
| `kling_2_6_motion_control_done` | Kling 2.6 Motion Control |
| `kling_3_omni_done` | Kling 3.0 Omni |
| `kling_3_omni_edit_done` | Kling 3.0 Omni Edit |
| `kling_omni_done` | Kling O1 |
| `midjourney_done` | Midjourney |
| `midjourney_video_done` | Midjourney Video |
| `mistralai_voxtral_mini_transcribe_done` | Mistral: Voxtral Mini Transcribe |
| `nano_banana_3_done` | Nano Banana 3 |
| `nano_banana_done` | Nano Banana 2 |
| `nano_banana_pro_done` | Nano Banana Pro |
| `novelai_4_5_curated_done` | NovelAI 4.5 Curated |
| `novelai_4_5_full_done` | NovelAI 4.5 Full |
| `novelai_5_curated_done` | NovelAI 5 Curated |
| `novelai_5_full_done` | NovelAI 5 Full |
| `nvidia_parakeet_tdt_0_6b_v3_done` | NVIDIA: Parakeet TDT 0.6B v3 |
| `omni_1_1_flash_done` | Omni 1.1 Flash |
| `omni_1_2_flash_done` | Omni 1.2 Flash |
| `openai_gpt_4o_mini_transcribe_done` | OpenAI: GPT-4o Mini Transcribe |
| `openai_gpt_4o_transcribe_done` | OpenAI: GPT-4o Transcribe |
| `openai_o3_mini_done` | OpenAI: o3 Mini |
| `openai_whisper_1_done` | OpenAI: Whisper 1 |
| `openai_whisper_large_v3_done` | OpenAI: Whisper Large V3 |
| `openai_whisper_large_v3_turbo_done` | OpenAI: Whisper Large V3 Turbo |
| `producer_done` | Producer (Google Lyria 3) |
| `pxai_anthropic_claude_haiku_5_5_done` | Claude Haiku 5.5 |
| `pxai_google_gemini_3_8_flash_done` | Gemini 3.8 Flash |
| `pxai_google_nano_banana_2_1_done` | Nano Banana 2.1 |
| `pxai_xai_grok_4_7_done` | Grok 4.7 |
| `qwen_qwen3_7_flash_done` | Qwen: Qwen3.7 Flash |
| `seed_audio_1_5_done` | SeedAudio 1.5 |
| `seed_audio_1_5_jm_done` | SeedAudio 1.5 JM |
| `seedance_2_0_done` | Seedance 2.0 |
| `seedance_2_0_jm_done` | Seedance 2.0 JM |
| `seedance_2_5_flash_done` | Seedance 2.5 Flash |
| `seedance_2_5_flash_jm_done` | Seedance 2.5 Flash JM |
| `seedance_2_5_jm_done` | Seedance 2.5 JM |
| `seedance_2_6_flash_jm_done` | Seedance 2.6 Flash JM |
| `seedance_2_6_jm_done` | Seedance 2.6 JM |
| `seedream_5_flash_done` | Seedream 5 Flash |
| `suno_done` | Suno |
| `suno_speech_done` | Suno Speech |
| `suno_video_done` | Suno Video |
| `veo_fast_done` | Veo 3.1 Fast |
| `video_studio_done` | HappyHorse 1.0 Image to Video, HappyHorse 1.0 Reference to Video, HappyHorse 1.0 Text to Video, HappyHorse 1.0 Video Edit, HappyHorse 1.1 Image to Video, HappyHorse 1.1 Reference to Video, HappyHorse 1.1 Text to Video, Wan 3.0 Video, FLUX 3 Video, FLUX 3 Video Draft, Omni Flash Video, Veo 3.1 Lite, Grok Imagine Video 1.5, Grok Imagine Video 1.5 Fast |
| `vision_done` | Grok 4.3 Vision |
| `voice_studio_done` | Fish Audio S2.1 Pro, HeyGen Voice Turbo |
| `web_search_done` | Web Search |
| `x_ai_grok_4_5_done` | xAI: Grok 4.5 |
| `x_ai_grok_build_0_1_done` | xAI: Grok Build 0.1 |
| `x_ai_grok_stt_1_0_done` | xAI: Grok STT 1.0 |
