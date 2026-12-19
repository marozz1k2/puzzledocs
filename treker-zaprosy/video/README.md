# Видео

Видео-модели для генерации роликов по тексту и референсам.

## Как отправлять запросы

* Ссылка: `https://api.pxsto.re/main/puzzlebot-tracker`
* Метод: `POST`
* Вид запроса в PuzzleBot: `Сформированный`

Минимальная база всегда одна: `bot`, `token`, `user`, `model`. Остальные поля зависят от выбранной модели и описаны в её статье.

## Базовый пример

```jsonc
{
  "bot": "{{BOT_USERNAME_TEXT}}", // обязательно: username бота.
  "token": "[Ваш API-токен]", // обязательно: API-токен бота.
  "user": "{{USER_ID_TEXT}}", // обязательно: ID пользователя или сессии.
  "model": "model_key", // обязательно: ключ нужной модели из списка ниже.
  "prompt": "{{prompt}}", // обязательно: описание видео, сцены и движения.
  "send_answer": true // необязательно: отправить ответ пользователю; по умолчанию `true`.
}
```

## Базовые параметры

| Параметр      | Тип     | Обязательный      | Описание                                                                                                                                      |
| ------------- | ------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `bot`         | string  | Да                | Username бота: `{{BOT_USERNAME_TEXT}}`.                                                                                                       |
| `token`       | string  | Да                | API-токен бота.                                                                                                                               |
| `user`        | string  | Да                | ID пользователя или сессии: `{{USER_ID_TEXT}}`.                                                                                               |
| `model`       | string  | Да                | Ключ модели из списка ниже.                                                                                                                   |
| `prompt`      | string  | Зависит от модели | Описание сцены и движения. Для работы по референсу добавьте исходники, указанные в статье модели.                                             |
| `images`      | string  | Зависит от модели | Ссылки, file\_id или переменные с изображениями через запятую, без массива `[]`.                                                              |
| `params`      | object  | Нет               | Вложенные настройки конкретной модели.                                                                                                        |
| `send_answer` | boolean | Нет               | `true` отправляет результат в чат, `false` отключает отправку в чат. Сохранение в `{{tracker_answer}}` включается отдельно в настройках бота. |

Единица оплаты зависит от модели: **за секунду** или **за генерацию целиком**. При посекундной оплате длительность округляется вверх до целой секунды; например, 5 секунд по 40 AI/сек стоят 200 AI. Для Veo 3.1 действует фиксированная цена за генерацию выбранного варианта 1080p, 8 секунд. Ручная ставка может быть выше 50 AI/сек. Цена и единица показаны до запуска в [каталоге цен](https://docs.pxsto.re/info/ai-modeli-i-stoimost). Запросы требуют действующей подписки.

## Параметры ролика

Каждый параметр укажите в отдельном поле PuzzleBot.

| Задача | Поля запроса |
| --- | --- |
| Вертикальный клип Suno Video | `model` = `suno_video`, `duration` = `5`, `resolution` = `480p`, `aspect_ratio` = `9:16`. В `prompt` опишите сцену. Длительность от 5 до 15 секунд, разрешение 480p или 720p. Пять секунд стоят 250 AI по базовой ставке. |
| Исходные кадры для Suno Video | В поле `images` укажите ссылки через запятую. Выберите `mode` = `frame` для первого кадра или пары начального и конечного кадров. Для образцов внешнего вида выберите `mode` = `reference` и передайте до девяти изображений. |
| Клип к песне или продолжение | Для песни добавьте `song_id`. Для продолжения ролика передайте вместе `job_id` и `creation_id` исходного результата. |
| HappyWan | Укажите `model` = `happywan`, `duration` от 4 до 45 секунд и `resolution`, например `720p`. Для референсов используйте отдельные ссылки `audio_url` и `video_url`. |
| Omni 1.1 Flash | `model` = `omni_1_1_flash`, `duration` = `6`, `resolution` = `720p` или `1080p`. Используйте `aspect_ratio` = `16:9` или `9:16`. Допустимы текст без фото, один кадр или три изображения. |
| Omni 1.2 Flash | `model` = `omni_1_2_flash`, длительность 3–15 секунд. Формат `16:9` или `9:16`. Для `resolution` можно выбрать `360p`, `720p`, `1080p` или `4K`. |
| Grok Imagine Video 1.5 Lite | `model` = `grok_imagine_1_5_lite`. Для `aspect_ratio` выберите `16:9`, `9:16`, `1:1`, `2:3` или `3:2`. Можно приложить один первый кадр. |
| FLUX 3.1 Video | `model` = `flux_3_1_video`, `duration` от 5 до 20 секунд, `resolution` = `720p`. Для портретного ролика передайте `aspect_ratio` = `9:16`. |
| Seedance JM | Например, `model` = `seedance_2_5_jm`, `duration` = `5`, `aspect_ratio` = `16:9`. Для референсов нужны общедоступные ссылки. |

В AI Студии откройте «Видеостудия», выберите модель и нажмите «Настройки видео». В HappyWan и Seedance поле «Ссылка на видео» соответствует `video_url`, а в Suno Video «Режим» соответствует `mode`.

Подробнее о [Veo 3.1 Fast](veo-3.1-fast.md), [Grok Imagine Video](grok-imagine-video.md) и [Midjourney Video](midjourney-video.md).

## Ключи и базовые цены

В поле `model` укажите ключ из таблицы. Список сверён 19 декабря 2026 года.

| Модель | Ключ `model` | Базовая цена |
| --- | --- | ---: |
| FLUX 3 Video Draft | `pxai_black_forest_labs_flux_3_video_draft` | 50 AI / с |
| FLUX 3.1 Video | `flux_3_1_video` | 36 AI / с |
| Grok Imagine Video 1.5 Fast | `pxai_xai_grok_imagine_video_1_5_fast` | 20 AI / с |
| Grok Imagine Video 1.5 Lite | `grok_imagine_1_5_lite` | 20 AI / с |
| HappyHorse 1.0 Image to Video | `pxai_alibaba_happyhorse_1_0_i2v` | 60 AI / с |
| HappyHorse 1.0 Reference to Video | `pxai_alibaba_happyhorse_1_0_r2v` | 60 AI / с |
| HappyHorse 1.0 Text to Video | `pxai_alibaba_happyhorse_1_0_video` | 60 AI / с |
| HappyHorse 1.0 Video Edit | `pxai_alibaba_happyhorse_1_0_video_edit` | 60 AI / с |
| HappyHorse 1.1 Image to Video | `pxai_alibaba_happyhorse_1_1_i2v` | 60 AI / с |
| HappyHorse 1.1 Reference to Video | `pxai_alibaba_happyhorse_1_1_r2v` | 60 AI / с |
| HappyHorse 1.1 Text to Video | `pxai_alibaba_happyhorse_1_1_video` | 60 AI / с |
| HappyWan | `happywan` | 43 AI / с |
| HappyWan JM | `happywan_jm` | 28 AI / с |
| HappyWan Prime | `happywan_prime` | 50 AI / с |
| HappyWan Prime JM | `happywan_prime_jm` | 46 AI / с |
| Kling 2.5 Turbo | `kling_2_5` | 80 AI / с |
| Kling 2.6 Motion Control | `kling_2_6_motion_control` | 60 AI / с |
| Kling 3.0 Omni Edit | `kling_3_omni_edit` | 80 AI / с |
| Kling O1 | `kling_omni` | 80 AI / с |
| Omni 1.1 Flash | `omni_1_1_flash` | 150 AI / запрос |
| Omni 1.2 Flash | `omni_1_2_flash` | 25 AI / с |
| Omni Flash Video | `pxai_google_omni_flash` | 40 AI / с |
| Seedance 2.0 | `seedance_2_0` | 50 AI / с |
| Seedance 2.0 JM | `seedance_2_0_jm` | 26 AI / с |
| Seedance 2.5 Flash | `seedance_2_5_flash` | 50 AI / с |
| Seedance 2.5 Flash JM | `seedance_2_5_flash_jm` | 35 AI / с |
| Seedance 2.5 JM | `seedance_2_5_jm` | 39 AI / с |
| Seedance 2.6 Flash JM | `seedance_2_6_flash_jm` | 20 AI / с |
| Seedance 2.6 JM | `seedance_2_6_jm` | 38 AI / с |
| Suno Video | `suno_video` | 50 AI / с |
| Veo 3.1 Lite | `pxai_google_veo_3_1_lite` | 35 AI / запрос |
| Wan 3.0 Video | `pxai_alibaba_wan_3_0_video` | 60 AI / с |
| Kling 2.6 | `kling_2_6` | 80 AI / с |
| Midjourney Video | `midjourney_video` | 28 AI / с |
| Grok Imagine Video 1.5 | `pxai_xai_grok_imagine_1_5_video` | 30 AI / с |
| SeeDance 2.0 Mini | `catalog_bytedance_seedance_2_0_mini` | 60 AI / с |
| SeeDance 2.0 Fast | `catalog_bytedance_seedance_2_0_fast` | 70 AI / с |
| Kling 3.0 Omni | `kling_3_omni` | 80 AI / с |
| FLUX 3 Video | `pxai_black_forest_labs_flux_3_video` | 150 AI / с |
| Veo 3.1 Fast | `veo_fast` | 70 AI / запрос |
| Grok Imagine Video | `grok_video` | 30 AI / с |

## Снятые варианты

Veo 3.1 Quality и Seedance 2.0 Pro исключены из доступного каталога. Если старый сценарий использует `veo` или `hollywood_video`, выберите другую модель и обновите поле `model`; автоматической замены платной видеомодели нет.
