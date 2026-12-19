# Фото

Фото-модели для генерации, редактирования, стилизации и улучшения изображений.

## Как отправить запрос

В PuzzleBot выберите «Отправить запрос», метод `POST` и вид «Сформированный». Укажите адрес `https://api.pxsto.re/main/puzzlebot-tracker`. Добавьте каждую пару «Ключ / Значение» отдельной строкой. Для нескольких исходных изображений укажите ссылки через запятую в одном поле `images`.

## Пример запроса

| Ключ | Значение |
| --- | --- |
| `bot` | `{{BOT_USERNAME_TEXT}}` |
| `token` | API-токен бота |
| `user` | `{{USER_ID_TEXT}}` |
| `model` | `gpt_image` |
| `prompt` | `Маяк на берегу моря на рассвете` |
| `send_answer` | `true` |
| `aspect_ratio` | `9:16` |

## Базовые параметры

| Параметр      | Тип     | Обязательный      | Описание |
| ------------- | ------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `bot`         | string  | Да                | Username бота: `{{BOT_USERNAME_TEXT}}`. |
| `token`       | string  | Да                | API-токен бота. |
| `user`        | string  | Да                | ID пользователя или сессии: `{{USER_ID_TEXT}}`. |
| `model`       | string  | Да                | Ключ модели из списка ниже. |
| `prompt`      | string  | Зависит от модели | Текст задачи. Для апскейла/анализа изображения дополнительно или вместо него может требоваться `images`. |
| `images`      | string  | Зависит от модели | Ссылки, file\_id или переменные с изображениями через запятую. |
| `aspect_ratio` | string | Нет | Пропорции кадра, например `9:16`. |
| `send_answer` | boolean | Нет               | `true` отправляет результат в чат, `false` отключает отправку в чат. Сохранение в `{{tracker_answer}}` включается отдельно в настройках бота. |

## Размер и пропорции

Для вертикального изображения укажите отдельные поля `model` = `nano_banana_3`, `aspect_ratio` = `9:16` и `image_size` = `2K`. Доступные размеры Nano Banana 3 — `1K`, `2K`, `4K` и `8K`. В [GPT Image](gpt-image-2.5.md) и [Midjourney](midjourney.md) пропорции также задаются через `aspect_ratio`.

Стоимость запроса Nano Banana 3 — **80 AI** при любом доступном размере. В AI Студии выберите модель, задайте формат кадра и размер изображения, затем введите описание.

| Модель | Настройки Трекера |
| --- | --- |
| FLUX 3.1 Image | `model` = `flux_3_1`, `aspect_ratio` = `9:16`, `image_size` = `2K`. Для редактирования можно указать до четырёх ссылок в поле `images` через запятую. |
| Grok Imagine 2.0 Image | `model` = `pxai_xai_grok_imagine_2_0_image`. Чтобы изменить готовую картинку, передайте её ссылку в поле `images` и опишите правку в `prompt`. |
| Nano Banana 2.1 | `model` = `pxai_google_nano_banana_2_1`, `image_size` = `1K`, `2K` или `4K`. |
| NovelAI | Например, `model` = `novelai_5_full`. В `negative_prompt` укажите, чего не должно быть на изображении. Поддерживается одно исходное фото. |
| Seedream 5 Pro и Flash | Выберите `catalog_bytedance_seedream_5_0_pro` или `seedream_5_flash`. Поле `image_size` принимает `1K`, `1.5K` или `2K`. |

Подробнее о [FLUX.2 Pro](flux.2-pro.md), [Nano Banana 2](nano-banana-2.md) и [Nano Banana Pro](nano-banana-pro.md).

## Ключи и базовые цены

В поле `model` укажите ключ из таблицы. Список сверён 19 декабря 2026 года.

<details>
<summary>21 модель · ключи и цены</summary>

| Модель | Ключ `model` | Базовая цена |
| --- | --- | ---: |
| FLUX.2 Flex | `flux_2_flex` | 60 AI / запрос |
| Flux.2 Klein 4B | `catalog_black_forest_labs_flux_2_klein_4b` | 10 AI / запрос |
| Flux.2 Klein 9B | `catalog_black_forest_labs_flux_2_klein_9b` | 15 AI / запрос |
| FLUX.2 Max | `flux_2_max` | 50 AI / запрос |
| FLUX.2 Pro | `flux_2_pro` | 25 AI / запрос |
| FLUX 3.1 Image | `flux_3_1` | 84 AI / запрос |
| GPT Image 2.6 | `gpt_image` | 80 AI / запрос |
| Grok Imagine 2.0 Image | `pxai_xai_grok_imagine_2_0_image` | 25 AI / запрос |
| Midjourney | `midjourney` | 40 AI / запрос |
| Nano Banana | `catalog_google_nano_banana` | 40 AI / запрос |
| Nano Banana 2 | `nano_banana` | 40 AI / запрос |
| Nano Banana 2 Lite | `catalog_google_nano_banana_2_lite` | 40 AI / запрос |
| Nano Banana 2.1 | `pxai_google_nano_banana_2_1` | 40 AI / запрос |
| Nano Banana 3 | `nano_banana_3` | 80 AI / запрос |
| Nano Banana Pro | `nano_banana_pro` | 40 AI / запрос |
| NovelAI 4.5 Curated | `novelai_4_5_curated` | 40 AI / запрос |
| NovelAI 4.5 Full | `novelai_4_5_full` | 40 AI / запрос |
| NovelAI 5 Curated | `novelai_5_curated` | 40 AI / запрос |
| NovelAI 5 Full | `novelai_5_full` | 40 AI / запрос |
| Seedream 5 Flash | `seedream_5_flash` | 9 AI / запрос |
| Seedream 5 Pro | `catalog_bytedance_seedream_5_0_pro` | 60 AI / запрос |

</details>
