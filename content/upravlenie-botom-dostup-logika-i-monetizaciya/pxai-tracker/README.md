# PxAI Tracker

PxAI Tracker позволяет вызывать модели из команд PuzzleBot через действие «Отправить запрос». В запросе всегда передаётся база `bot`, `token`, `user`, `model`; остальные параметры зависят от выбранной модели.

В каталоге PuzzleAI доступны модели для текста, изображений, видео, голоса и музыки. Стоимость обозначается как `💠25` и показывается рядом с моделью или операцией.

## Каталоги моделей

- [Текстовые модели](https://docs.pxsto.re/tracker/treker-zaprosy/tekstovye-modeli).
- [Фото-модели](https://docs.pxsto.re/tracker/treker-zaprosy/foto).
- [Видео-модели](https://docs.pxsto.re/tracker/treker-zaprosy/video).
- [Голосовые модели](https://docs.pxsto.re/tracker/treker-zaprosy/golos-vybor-zadachi), включая [синтез речи](https://docs.pxsto.re/tracker/treker-zaprosy/golos-vybor-zadachi/ozvuchivanie-teksta) и [распознавание речи](https://docs.pxsto.re/tracker/treker-zaprosy/golos-vybor-zadachi/rasshifrovka-audio).
- [Музыкальные модели](https://docs.pxsto.re/tracker/treker-zaprosy/muzyka): Suno, Producer и FlowMusic.

## Ответы в группы и топики Telegram

Для ответа в группу добавьте в запрос поле `chat` с числовым ID группы. Для конкретного топика форума передайте также `topic` с ID топика. Поле `user` остаётся ID пользователя, запускающего запрос, а `send_answer` должно быть `true`.

[Примеры запросов, получение ID и проверка настройки](https://docs.pxsto.re/tracker#otvety-v-gruppy-i-topiki-telegram).

## Основной URL-адрес

`https://api.pxsto.re/main/puzzlebot-tracker`

## Минимальный пример

```jsonc
{
  "bot": "{{BOT_USERNAME_TEXT}}", // обязательно: username бота.
  "token": "[Ваш API-токен]", // обязательно: API-токен бота.
  "user": "{{USER_ID_TEXT}}", // обязательно: ID пользователя.
  "model": "gpt_last", // обязательно: ключ модели.
  "prompt": "{{prompt}}", // обычно обязательно: текст задачи.
  "send_answer": true // необязательно: отправить результат пользователю.
}
```
