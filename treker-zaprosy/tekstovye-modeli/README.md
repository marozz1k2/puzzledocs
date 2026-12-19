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

Базовая цена текстового запроса не превышает 50 AI. В поле `model` укажите ключ из таблицы.

| Модель | Ключ `model` | Базовая цена |
| --- | --- | ---: |
| AionLabs: Aion-2.0 | `aion_labs_aion_2_0` | 21 AI / запрос |
| Anthropic: Claude Sonnet 5 | `anthropic_claude_sonnet_5` | 40 AI / запрос |
| Body Builder (beta) | `pxai_bodybuilder` | 1 AI / запрос |
| Claude 4.5 Haiku | `claude_4_5_haiku` | 25 AI / запрос |
| Claude Haiku 4.5 | `catalog_anthropic_claude_haiku_4_5` | 15 AI / запрос |
| Claude Haiku 5.5 | `pxai_anthropic_claude_haiku_5_5` | 15 AI / запрос |
| Claude Sonnet 4.6 | `catalog_anthropic_claude_sonnet_4_6` | 45 AI / запрос |
| DeepSeek V3.2 | `deepseek` | 5 AI / запрос |
| DeepSeek: DeepSeek V3 | `deepseek_deepseek_chat` | 8 AI / запрос |
| DeepSeek: DeepSeek V4 Flash | `deepseek_deepseek_v4_flash` | 15 AI / запрос |
| DeepSeek: DeepSeek V4 Pro | `deepseek_deepseek_v4_pro` | 30 AI / запрос |
| Gemini 2.5 Flash Lite | `gemini_2_5_flash` | 5 AI / запрос |
| Gemini 2.5 Pro | `gemini_2_5_pro` | 50 AI / запрос |
| Gemini 3.5 Flash | `gemini_3_flash` | 50 AI / запрос |
| Gemini 3.6 Flash | `pxai_google_gemini_3_6_flash` | 25 AI / запрос |
| Gemini 3.7 Flash | `pxai_google_gemini_3_7_flash` | 25 AI / запрос |
| Gemini 3.8 Flash | `pxai_google_gemini_3_8_flash` | 25 AI / запрос |
| Gemini 4 Argon | `gemini_4_argon` | 30 AI / запрос |
| Gemini 4 Carbon | `gemini_4_carbon` | 30 AI / запрос |
| Gemini 4 Hydrogen | `gemini_4_hydrogen` | 12 AI / запрос |
| Gemini 4 Neon | `gemini_4_neon` | 23 AI / запрос |
| Google: Gemini 2.5 Flash | `google_gemini_2_5_flash` | 10 AI / запрос |
| Google: Gemini 3 Flash Preview | `google_gemini_3_flash_preview` | 30 AI / запрос |
| Google: Gemini 3.1 Flash Lite | `google_gemini_3_1_flash_lite` | 20 AI / запрос |
| Google: Gemini 3.1 Flash Lite Preview | `google_gemini_3_1_flash_lite_preview` | 20 AI / запрос |
| Google: Gemma 4 31B (free) | `google_gemma_4_31b_it_free` | 1 AI / запрос |
| GPT Последняя версия | `gpt_last` | 50 AI / запрос |
| GPT-5.4 Nano (free) | `gpt_free` | 0 AI / запрос |
| Grok 4 Fast | `grok_4_fast` | 7 AI / запрос |
| Grok 4.1 Fast | `grok_4_1_fast` | 7 AI / запрос |
| Grok 4.1 Fast Reasoning | `grok_4_1_fast_reasoning` | 7 AI / запрос |
| Grok 4.3 | `grok_4` | 15 AI / запрос |
| Grok 4.3 Vision | `vision` | 20 AI / запрос |
| Grok 4.7 | `pxai_xai_grok_4_7` | 40 AI / запрос |
| OpenAI: o3 Mini | `openai_o3_mini` | 35 AI / запрос |
| Qwen: Qwen3.7 Flash | `qwen_qwen3_7_flash` | 2 AI / запрос |
| Venice: Uncensored | `cognitivecomputations_dolphin_mistral_24b_venice_edition` | 6 AI / запрос |
| Web Search | `web_search` | 30 AI / запрос |
| xAI: Grok 4.5 | `x_ai_grok_4_5` | 45 AI / запрос |
| xAI: Grok Build 0.1 | `x_ai_grok_build_0_1` | 26 AI / запрос |

## Ответ

Трекер сначала подтверждает приём запроса. При `send_answer=true` готовый текст приходит в чат. Чтобы использовать его в следующем шаге, создайте переменную `tracker_answer` в PuzzleBot и включите сохранение ответа в плагине. Для платной GPT команда завершения — `gpt_5_done`, для бесплатной — `gpt_done`. Если нужен только результат в переменной, укажите `send_answer=false`.
