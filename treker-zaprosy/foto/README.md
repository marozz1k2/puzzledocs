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

## Модели

Подробные примеры для отдельных моделей приведены по ссылкам ниже.

* [Nano Banana 2](nano-banana-2.md)
* [Nano Banana Pro](nano-banana-pro.md)
* [Midjourney](midjourney.md)
* [GPT Image 2.6](gpt-image-2.5.md)
* [FLUX.2 Flex](flux.2-flex.md)
* [FLUX.2 Max](flux.2-max.md)
* [FLUX.2 Pro](flux.2-pro.md)
* [FLUX.2 Klein](flux.2-klein.md)
* [Topaz Image Upscale](topaz-image-upscale.md)
* [Seedream 5.0 Lite](seedream-5.0-lite.md)
* [Kling O1 Image](kling-o1-image.md)

## Ключи и базовые цены

В поле `model` укажите ключ из таблицы. Список сверён 17 декабря 2026 года.

| Модель | Ключ `model` | Стоимость |
| --- | --- | ---: |
| Topaz Image Upscale | `image_upscale` | 5 AI за запрос |
| Flux.2 Klein 4B | `catalog_black_forest_labs_flux_2_klein_4b` | 10 AI за запрос |
| Flux.2 Klein 9B | `catalog_black_forest_labs_flux_2_klein_9b` | 15 AI за запрос |
| SeeDream 4.0 | `catalog_bytedance_seedream_4_0` | 25 AI за запрос |
| FLUX.2 Pro | `flux_2_pro` | 25 AI за запрос |
| Qwen Image 3.0 Pro | `pxai_alibaba_qwen_image_3_0_pro` | 27 AI за запрос |
| Kling 2.1 Image | `catalog_kuaishou_kling_2_1_image` | 30 AI за запрос |
| Kling 3.0 Image | `catalog_kuaishou_kling_3_0_image` | 30 AI за запрос |
| Kling 3.0 Omni Image | `catalog_kuaishou_kling_3_0_omni_image` | 30 AI за запрос |
| Kling O1 Image | `kling_image` | 30 AI за запрос |
| Seedream 5.0 Lite | `seedream` | 30 AI за запрос |
| SeeDream 4.5 | `catalog_bytedance_seedream_4_5` | 35 AI за запрос |
| Nano Banana | `catalog_google_nano_banana` | 40 AI за запрос |
| Nano Banana 2 Lite | `catalog_google_nano_banana_2_lite` | 40 AI за запрос |
| Midjourney | `midjourney` | 40 AI за запрос |
| Nano Banana 2 | `nano_banana` | 40 AI за запрос |
| Nano Banana Pro | `nano_banana_pro` | 40 AI за запрос |
| Nano Banana 2.1 | `pxai_google_nano_banana_2_1` | 40 AI за запрос |
| FLUX.2 Max | `flux_2_max` | 50 AI за запрос |
| Seedream 5 Pro | `catalog_bytedance_seedream_5_0_pro` | 60 AI за запрос |
| FLUX.2 Flex | `flux_2_flex` | 60 AI за запрос |
| GPT Image 2.6 | `gpt_image` | 80 AI за запрос |

Для следующих моделей выберите нужную карточку в плагине. В трекере передайте `model` со значением `global` и отдельное поле `type` со значением `photo`.

| Модель | Стоимость |
| --- | ---: |
| Grok Imagine 2.0 Image | 25 AI за запрос |
| Kling 4.0 Image | 30 AI за запрос |
