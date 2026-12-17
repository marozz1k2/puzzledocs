# Текстовые модели

Для платной GPT укажите `gpt_last` (50 AI за запрос). Это одна модель **«GPT Последняя версия»**. Обновлять ключ при выходе новой версии не нужно. Если в вашем сценарии уже стоит `gpt_5`, он продолжит работать.

Для бесплатной GPT используйте `gpt_free` (0 AI). Для общения нужна действующая подписка. Для анализа фото откройте [Vision](grok-4.3-vision.md), для подготовки файла — [Создание документов](sozdanie-dokumentov.md).

## Как отправить запрос

В PuzzleBot выберите «Отправить запрос», метод `POST` и вид «Сформированный». Укажите адрес `https://api.pxsto.re/main/puzzlebot-tracker`. Каждую строку добавьте отдельной парой «Ключ / Значение».

| Ключ | Значение |
| --- | --- |
| `bot` | `{{BOT_USERNAME_TEXT}}` |
| `token` | API-токен бота |
| `user` | `{{USER_ID_TEXT}}` |
| `model` | `gpt_last` |
| `prompt` | Подготовь короткий ответ клиенту по его заявке |
| `send_answer` | `true` |

Обязательны первые пять полей. Вместо текста в `prompt` можно подставить переменную `{{prompt}}`. Чтобы брать модель из настроек бота, укажите `model` со значением `global` и добавьте поле `type` со значением `text`.

## Параметры

| Ключ                | Значение                               | Описание                                                                                                      |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `bot`               | `{{BOT_USERNAME_TEXT}}`                | Username бота.                                                                                                |
| `token`             | API-токен                              | Токен для доступа к Трекеру.                                                                                  |
| `user`              | `{{USER_ID_TEXT}}`                     | ID пользователя или сессии.                                                                                   |
| `model`             | ключ из таблицы                        | Выбранная модель.                                                                                             |
| `prompt`            | текст                                  | Задача для модели.                                                                                            |
| `role`              | текст                                  | Необязательная роль, стиль или ограничения.                                                                   |
| `send_answer`       | `true` / `false`                       | Отправить ответ в чат или сохранить в `{{tracker_answer}}`.                                                   |
| `chat`              | числовой ID, например `-1001234567890` | Для ответа в Telegram-группу или форум. Без поля ответ отправляется пользователю из `user`.                   |
| `topic`             | ID топика, например `123`              | Для ответа в конкретный топик Telegram-форума; передавайте вместе с `chat`. Для обычной группы поле не нужно. |

## Ответ в группу или топик

Для отправки в группу добавьте `chat`, для конкретного топика форума — `chat` и `topic`. Эти поля передаются на верхнем уровне запроса, рядом с `user` и `model`. `user` остаётся ID пользователя, который запускает запрос.

```jsonc
{
  "bot": "{{BOT_USERNAME_TEXT}}", // username бота.
  "token": "[Ваш API-токен]", // API-токен интеграции.
  "user": "{{USER_ID_TEXT}}", // ID пользователя, а не группы.
  "model": "gpt_last", // ключ включённой модели.
  "prompt": "{{prompt}}", // вопрос пользователя.
  "send_answer": true, // отправить ответ в Telegram.
  "chat": "-1001234567890", // пример: замените на ID группы-форума.
  "topic": 123 // пример: замените на ID топика; для обычной группы удалите поле.
}
```

Бот должен быть добавлен в группу и иметь право отправлять сообщения. Если команду запускают в группе, подключите её в PuzzleBot как ресурс и настройте запуск команды. ID топика — это `message_thread_id` входящего Telegram-сообщения, а не номер произвольного сообщения. При `send_answer=false` сообщение в чат не отправляется. Сохранение ответа в переменную включается отдельно.

[Подробная настройка групп и топиков, получение ID и разбор ошибок](https://docs.pxsto.re/tracker#otvety-v-gruppy-i-topiki-telegram).

## Основные модели

Базовые цены сверены 17 декабря 2026 года. В поле `model` скопируйте только ключ.

| Ключ `model` | Модель | AI за запрос |
| --- | --- | ---: |
| `gpt_last` | GPT Последняя версия | 50 |
| `gpt_free` | GPT-5.4 Nano (бесплатная) | 0 |
| `claude_4_5_haiku` | Claude 4.5 Haiku | 25 |
| `deepseek` | DeepSeek V3.2 | 5 |
| `gemini_3_flash` | Gemini 3.5 Flash | 50 |
| `gemini_3_pro` | Gemini 3.1 Pro | 60 |
| `grok_4` | Grok 4.3 | 15 |
| `web_search` | Web Search | 30 |
| `vision` | Grok 4.3 Vision | 20 |

## Дополнительные текстовые модели

| Ключ `model` | Модель | AI за запрос |
| --- | --- | ---: |
| `google_gemma_4_31b_it_free` | Google Gemma 4 31B | 1 |
| `qwen_qwen3_7_flash` | Qwen: Qwen3.7 Flash | 2 |
| `gemini_2_5_flash` | Gemini 2.5 Flash Lite | 5 |
| `pxai_xai_grok_4_20_0309_non_reasoning` | Grok 4.20 Non-Reasoning | 5 |
| `pxai_xai_grok_4_20_0309_reasoning` | Grok 4.20 Reasoning | 5 |
| `pxai_xai_grok_4_20_multi_agent_0309` | Grok 4.20 Multi-Agent | 5 |
| `cognitivecomputations_dolphin_mistral_24b_venice_edition` | Venice: Uncensored | 6 |
| `deepseek_deepseek_chat` | DeepSeek: DeepSeek V3 | 8 |
| `catalog_cursor_composer_2_5` | Composer 2.5 | 10 |
| `google_gemini_2_5_flash` | Google: Gemini 2.5 Flash | 10 |
| `catalog_anthropic_claude_haiku_4_5` | Claude Haiku 4.5 | 15 |
| `deepseek_deepseek_v4_flash` | DeepSeek: DeepSeek V4 Flash | 15 |
| `pxai_anthropic_claude_haiku_5_5` | Claude Haiku 5.5 | 15 |
| `pxai_deepseek_deepseek_flash` | DeepSeek V4.1 Flash | 15 |
| `google_gemini_3_1_flash_lite` | Google: Gemini 3.1 Flash Lite | 20 |
| `google_gemini_3_1_flash_lite_preview` | Google: Gemini 3.1 Flash Lite Preview | 20 |
| `aion_labs_aion_2_0` | AionLabs: Aion-2.0 | 21 |
| `catalog_cursor_composer_2_5_fast` | Composer 2.5 Fast | 25 |
| `pxai_google_gemini_3_8_flash` | Gemini 3.8 Flash | 25 |
| `x_ai_grok_build_0_1` | xAI: Grok Build 0.1 | 26 |
| `deepseek_deepseek_v4_pro` | DeepSeek: DeepSeek V4 Pro | 30 |
| `google_gemini_3_flash_preview` | Google: Gemini 3 Flash Preview | 30 |
| `openai_o3_mini` | OpenAI: o3 Mini | 35 |
| `anthropic_claude_sonnet_5` | Anthropic: Claude Sonnet 5 | 40 |
| `pxai_xai_grok_4_7` | Grok 4.7 | 40 |
| `catalog_anthropic_claude_sonnet_4_6` | Claude Sonnet 4.6 | 45 |
| `x_ai_grok_4_5` | xAI: Grok 4.5 | 45 |
| `gemini_2_5_pro` | Gemini 2.5 Pro | 50 |
| `pxai_anthropic_claude_opus_5_5` | Claude Opus 5.5 | 55 |
| `pxai_anthropic_claude_sonnet_5_5` | Claude Sonnet 5.5 | 55 |
| `catalog_anthropic_claude_opus_4_6` | Claude Opus 4.6 | 75 |
| `catalog_anthropic_claude_opus_4_7` | Claude Opus 4.7 | 75 |
| `catalog_anthropic_claude_opus_4_8` | Claude Opus 4.8 | 75 |
| `moonshotai_kimi_k3` | MoonshotAI: Kimi K3 | 100 |
| `pxai_anthropic_claude_fable_5_1` | Claude Fable 5.1 | 120 |

Через `model=global` и `type=text` можно также выбрать в настройках бота следующие модели.

| Модель | AI за запрос |
| --- | ---: |
| Body Builder (beta) | 1 |
| Gemini 3.6 Flash | 25 |
| Gemini 3.7 Flash | 25 |
| Grok 4.6 | 55 |

## Ответ

Трекер сначала подтверждает приём запроса. При `send_answer=true` готовый текст приходит в чат. Чтобы использовать его в следующем шаге, создайте переменную `tracker_answer` в PuzzleBot и включите сохранение ответа в плагине. Для платной GPT команда завершения — `gpt_5_done`, для бесплатной — `gpt_done`. Если нужен только результат в переменной, укажите `send_answer=false`.
