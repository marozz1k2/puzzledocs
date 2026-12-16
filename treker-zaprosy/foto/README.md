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
