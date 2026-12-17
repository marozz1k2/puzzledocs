# Команды-триггеры (...\_done)

В этом разделе перечислены назначенные команды завершения основных действующих моделей, которые вызывает система PxAI после успешного выполнения AI-функций.&#x20;

**Чтобы настроить списание для конкретной модели:**

* Создайте в вашем боте команду с точным названием из списка ниже.
* Настройте в ней логику, как описано в основном руководстве по [управлению балансом и лимитом пользователей](../upravlenie-botom-dostup-logika-i-monetizaciya/osnovnaya-logika/upravlenie-balansom-i-limitom-polzovatelei.md).

<figure><img src="../.gitbook/assets/image (8).png" alt="" width="556"><figcaption></figcaption></figure>

## Команды действующих моделей

Для платной GPT (`gpt_last`) создайте в PuzzleBot команду `gpt_5_done`. Для бесплатной GPT используйте `gpt_done`. Если сценарий должен получить ответ, заранее создайте переменную `tracker_answer` и включите сохранение ответа в плагине.

Ниже приведены основные настройки на 17 декабря 2026 года. Если вашей модели нет в таблице, проверьте её настройки в плагине.

| Команда | Модель или задача |
| --- | --- |
| `aion_labs_aion_2_0_done` | AionLabs: Aion-2.0 |
| `anthropic_claude_sonnet_5_done` | Anthropic: Claude Sonnet 5 |
| `catalog_alibaba_happyhorse_1_0_video_done` | HappyHorse 1.0 Video |
| `catalog_alibaba_happyhorse_1_1_video_done` | HappyHorse 1.1 Video |
| `catalog_alibaba_wan_2_6_video_done` | Wan 2.6 Video |
| `catalog_alibaba_wan_2_7_video_edit_done` | Wan 2.7 Video Edit |
| `catalog_anthropic_claude_haiku_4_5_done` | Claude Haiku 4.5 |
| `catalog_anthropic_claude_opus_4_6_done` | Claude Opus 4.6 |
| `catalog_anthropic_claude_opus_4_7_done` | Claude Opus 4.7 |
| `catalog_anthropic_claude_opus_4_8_done` | Claude Opus 4.8 |
| `catalog_anthropic_claude_sonnet_4_6_done` | Claude Sonnet 4.6 |
| `catalog_black_forest_labs_flux_2_klein_4b_done` | Flux.2 Klein 4B |
| `catalog_black_forest_labs_flux_2_klein_9b_done` | Flux.2 Klein 9B |
| `catalog_bytedance_seedance_1_0_done` | SeeDance 1.0 |
| `catalog_bytedance_seedance_1_0_pro_done` | SeeDance 1.0 Pro |
| `catalog_bytedance_seedance_1_0_pro_fast_done` | SeeDance 1.0 Pro Fast |
| `catalog_bytedance_seedance_2_0_fast_done` | SeeDance 2.0 Fast |
| `catalog_bytedance_seedance_2_0_mini_done` | SeeDance 2.0 Mini |
| `catalog_bytedance_seedream_4_0_done` | SeeDream 4.0 |
| `catalog_bytedance_seedream_4_5_done` | SeeDream 4.5 |
| `catalog_bytedance_seedream_5_0_pro_done` | Seedream 5 Pro |
| `catalog_cursor_composer_2_5_done` | Composer 2.5 |
| `catalog_cursor_composer_2_5_fast_done` | Composer 2.5 Fast |
| `catalog_elevenlabs_audio_isolation_done` | ElevenLabs Audio Isolation |
| `catalog_elevenlabs_sound_effect_done` | ElevenLabs Sound Effect |
| `catalog_elevenlabs_speech_to_text_done` | Speech To Text |
| `catalog_elevenlabs_text_to_dialogue_done` | ElevenLabs Text to Dialogue |
| `catalog_elevenlabs_text_to_speech_done` | ElevenLabs Text to Speech |
| `catalog_elevenlabs_voice_changer_done` | ElevenLabs Voice Changer |
| `catalog_google_nano_banana_2_lite_done` | Nano Banana 2 Lite |
| `catalog_google_veo_3_1_extend_done` | Veo 3.1 Extend |
| `catalog_google_veo_3_1_lite_relaxed_done` | Veo 3.1 Lite Relaxed |
| `catalog_google_veo_3_1_upscale_done` | Veo 3.1 Upscale |
| `catalog_hailuo_minimax_2_0_done` | MiniMax 2.0 |
| `catalog_hailuo_minimax_2_3_fast_done` | MiniMax 2.3 Fast |
| `catalog_kuaishou_kling_2_1_image_done` | Kling 2.1 Image |
| `catalog_kuaishou_kling_2_1_master_video_done` | Kling 2.1 Master Video |
| `catalog_kuaishou_kling_2_1_video_done` | Kling 2.1 Video |
| `catalog_kuaishou_kling_3_0_image_done` | Kling 3.0 Image |
| `catalog_kuaishou_kling_3_0_omni_image_done` | Kling 3.0 Omni Image |
| `catalog_kuaishou_kling_3_0_turbo_video_done` | Kling 3.0 Turbo Video |
| `catalog_kuaishou_kling_o1_video_edit_done` | Kling O1 Video Edit |
| `catalog_topaz_labs_video_upscale_done` | Topaz Video Upscale |
| `catalog_xai_grok_imagine_upscale_done` | Grok Imagine Upscale |
| `catalog_xai_grok_imagine_video_extend_done` | Grok Imagine Video Extend |
| `claude_4_5_haiku_done` | Claude 4.5 Haiku |
| `cognitivecomputations_dolphin_mistral_24b_venice_edition_done` | Venice: Uncensored |
| `deepgram_nova_3_done` | Deepgram: Nova-3 |
| `deepseek_deepseek_chat_done` | DeepSeek: DeepSeek V3 |
| `deepseek_deepseek_v4_flash_done` | DeepSeek: DeepSeek V4 Flash |
| `deepseek_deepseek_v4_pro_done` | DeepSeek: DeepSeek V4 Pro |
| `deepseek_done` | DeepSeek V3.2 |
| `flux_2_flex_done` | FLUX.2 Flex |
| `flux_2_max_done` | FLUX.2 Max |
| `flux_2_pro_done` | FLUX.2 Pro |
| `gemini_2_5_flash_done` | Gemini 2.5 Flash Lite |
| `gemini_2_5_pro_done` | Gemini 2.5 Pro |
| `gemini_3_flash_done` | Gemini 3.5 Flash |
| `gemini_3_pro_done` | Gemini 3.1 Pro |
| `google_chirp_3_done` | Google: Chirp 3 |
| `google_gemini_2_5_flash_done` | Google: Gemini 2.5 Flash |
| `google_gemini_3_1_flash_lite_done` | Google: Gemini 3.1 Flash Lite |
| `google_gemini_3_1_flash_lite_preview_done` | Google: Gemini 3.1 Flash Lite Preview |
| `google_gemini_3_flash_preview_done` | Google: Gemini 3 Flash Preview |
| `google_gemma_4_31b_it_free_done` | Google Gemma 4 31B |
| `gpt_5_done` | GPT Последняя версия |
| `gpt_audio_done` | Voxtral Mini Transcribe |
| `gpt_done` | GPT-5.4 Nano (бесплатная) |
| `gpt_image_done` | GPT Image 2.6 |
| `grok_4_done` | Grok 4.3 |
| `grok_video_done` | Grok Imagine Video |
| `image_upscale_done` | Topaz Image Upscale |
| `kling_2_5_done` | Kling 2.5 Turbo |
| `kling_2_5_pro_done` | Kling 2.5 Turbo Pro |
| `kling_2_6_done` | Kling 2.6 |
| `kling_2_6_motion_control_done` | Kling 2.6 Motion Control |
| `kling_2_6_pro_done` | Kling 2.6 Pro |
| `kling_3_motion_control_done` | Kling 3.0 Motion Control |
| `kling_3_motion_control_pro_done` | Kling 3.0 Motion Control Pro |
| `kling_3_omni_done` | Kling 3.0 Omni |
| `kling_3_omni_edit_done` | Kling 3.0 Omni Edit |
| `kling_3_omni_edit_pro_done` | Kling 3.0 Omni Edit Pro |
| `kling_3_omni_pro_done` | Kling 3.0 Omni Pro |
| `kling_done` | Kling 3.0 |
| `kling_image_done` | Kling O1 Image |
| `kling_omni_done` | Kling O1 |
| `kling_omni_pro_done` | Kling O1 Pro |
| `kling_pro_done` | Kling 3.0 Pro |
| `midjourney_done` | Midjourney |
| `midjourney_video_done` | Midjourney Video |
| `minimax_hailuo_done` | MiniMax Hailuo 2.3 |
| `mistralai_voxtral_mini_transcribe_done` | Mistral: Voxtral Mini Transcribe |
| `moonshotai_kimi_k3_done` | MoonshotAI: Kimi K3 |
| `nano_banana_done` | Nano Banana 2 |
| `nano_banana_pro_done` | Nano Banana Pro |
| `nvidia_parakeet_tdt_0_6b_v3_done` | NVIDIA: Parakeet TDT 0.6B v3 |
| `openai_gpt_4o_mini_transcribe_done` | OpenAI: GPT-4o Mini Transcribe |
| `openai_gpt_4o_transcribe_done` | OpenAI: GPT-4o Transcribe |
| `openai_o3_mini_done` | OpenAI: o3 Mini |
| `openai_whisper_1_done` | OpenAI: Whisper 1 |
| `openai_whisper_large_v3_done` | OpenAI: Whisper Large V3 |
| `openai_whisper_large_v3_turbo_done` | OpenAI: Whisper Large V3 Turbo |
| `pxai_alibaba_qwen_image_3_0_pro_done` | Qwen Image 3.0 Pro |
| `pxai_alibaba_wan_3_0_video_prime_done` | Wan 3.0 Video Prime |
| `pxai_anthropic_claude_fable_5_1_done` | Claude Fable 5.1 |
| `pxai_anthropic_claude_haiku_5_5_done` | Claude Haiku 5.5 |
| `pxai_anthropic_claude_opus_5_5_done` | Claude Opus 5.5 |
| `pxai_anthropic_claude_sonnet_5_5_done` | Claude Sonnet 5.5 |
| `pxai_deepseek_deepseek_flash_done` | DeepSeek V4.1 Flash |
| `pxai_elevenlabs_eleven_v4_done` | Eleven v4 |
| `pxai_elevenlabs_eleven_v4_turbo_done` | Eleven v4 Turbo |
| `pxai_google_gemini_3_8_flash_done` | Gemini 3.8 Flash |
| `pxai_google_nano_banana_2_1_done` | Nano Banana 2.1 |
| `pxai_hailuo_minimax_h3_done` | Minimax Hailuo H3 |
| `pxai_hailuo_minimax_h3_fast_done` | MiniMax H3 Fast |
| `pxai_hailuo_minimax_h3_lite_done` | MiniMax H3 Lite |
| `pxai_hailuo_minimax_h3_max_done` | MiniMax H3 Max |
| `pxai_hailuo_minimax_h3_max_turbo_done` | MiniMax H3 Max Turbo |
| `pxai_kuaishou_kling_4_0_video_done` | Kling 4.0 Video |
| `pxai_vidu_q4_done` | Vidu Q4 |
| `pxai_xai_grok_4_20_0309_non_reasoning_done` | Grok 4.20 Non-Reasoning |
| `pxai_xai_grok_4_20_0309_reasoning_done` | Grok 4.20 Reasoning |
| `pxai_xai_grok_4_20_multi_agent_0309_done` | Grok 4.20 Multi-Agent |
| `pxai_xai_grok_4_7_done` | Grok 4.7 |
| `qwen_qwen3_7_flash_done` | Qwen: Qwen3.7 Flash |
| `seedream_done` | Seedream 5.0 Lite |
| `suno_done` | Suno |
| `veo_fast_done` | Veo 3.1 Fast |
| `video_studio_done` | Grok Imagine Video 1.5 Fast, Grok Imagine Video 1.5, Veo 3.1 Lite, Omni Flash Video, FLUX 3 Video Draft, HappyHorse 1.0 Image to Video, HappyHorse 1.0 Reference to Video, HappyHorse 1.1 Image to Video, HappyHorse 1.1 Reference to Video, Wan 3.0 Video, HappyHorse 1.0 Text to Video, HappyHorse 1.0 Video Edit, HappyHorse 1.1 Text to Video, Wan 2.7, FLUX 3 Video |
| `vision_done` | Grok 4.3 Vision |
| `voice_studio_done` | Fish Audio S2.1 Pro, HeyGen Voice Turbo, ElevenLabs Multilingual V2 |
| `web_search_done` | Web Search |
| `x_ai_grok_4_5_done` | xAI: Grok 4.5 |
| `x_ai_grok_build_0_1_done` | xAI: Grok Build 0.1 |
| `x_ai_grok_stt_1_0_done` | xAI: Grok STT 1.0 |

Команда завершения зависит от выбранной модели и настроек. Не считайте `<model_key>_done` универсальным правилом для любой модели: у некоторых моделей отдельная команда в каталоге не назначена. Для своего сценария проверьте настройки завершения задачи в плагине.

Успешный HTTP-ответ трекера означает только приём запроса. [Как получить результат и продолжить сценарий](https://docs.pxsto.re/tracker#kak-dozhdatsya-rezultata).
