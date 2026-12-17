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

## Модели

Подробные примеры для отдельных моделей приведены по ссылкам ниже.

* [Veo 3.1 Fast](veo-3.1-fast.md)
* [Grok Imagine Video](grok-imagine-video.md)
* [Midjourney Video](midjourney-video.md)
* [MiniMax Hailuo 2.3](minimax-hailuo-2.3.md)
* [Kling 3.0](kling-3.0.md)
* [Kling 3.0 Pro](kling-3.0-pro.md)
* [Kling 2.5 Turbo](kling-2.5-turbo.md)
* [Kling 2.5 Turbo Pro](kling-2.5-turbo-pro.md)
* [Kling 2.6](kling-2.6.md)
* [Kling 2.6 Pro](kling-2.6-pro.md)
* [Kling 2.6 Motion Control](kling-2.6-motion-control.md)
* [Kling 3.0 Motion Control](kling-3.0-motion-control.md)
* [Kling 3.0 Motion Control Pro](kling-3.0-motion-control-pro.md)
* [Kling 3.0 Omni](kling-3.0-omni.md)
* [Kling 3.0 Omni Pro](kling-3.0-omni-pro.md)
* [Kling 3.0 Omni Edit](kling-3.0-omni-edit.md)
* [Kling 3.0 Omni Edit Pro](kling-3.0-omni-edit-pro.md)
* [Kling O1](kling-o1.md)
* [Kling O1 Pro](kling-o1-pro.md)

## Ключи и базовые цены

В поле `model` укажите ключ из таблицы. Список сверён 17 декабря 2026 года.

| Модель | Ключ `model` | Стоимость |
| --- | --- | ---: |
| Veo 3.1 Upscale | `catalog_google_veo_3_1_upscale` | 13 AI за запрос |
| SeeDance 1.0 | `catalog_bytedance_seedance_1_0` | 20 AI за секунду |
| SeeDance 1.0 Pro Fast | `catalog_bytedance_seedance_1_0_pro_fast` | 20 AI за секунду |
| MiniMax H3 Lite | `pxai_hailuo_minimax_h3_lite` | 20 AI за секунду |
| MiniMax H3 Max Turbo | `pxai_hailuo_minimax_h3_max_turbo` | 20 AI за секунду |
| Midjourney Video | `midjourney_video` | 28 AI за секунду |
| Grok Imagine Upscale | `catalog_xai_grok_imagine_upscale` | 30 AI за секунду |
| Grok Imagine Video Extend | `catalog_xai_grok_imagine_video_extend` | 30 AI за секунду |
| Grok Imagine Video | `grok_video` | 30 AI за секунду |
| MiniMax H3 Fast | `pxai_hailuo_minimax_h3_fast` | 36 AI за секунду |
| MiniMax H3 Max | `pxai_hailuo_minimax_h3_max` | 36 AI за секунду |
| MiniMax 2.3 Fast | `catalog_hailuo_minimax_2_3_fast` | 40 AI за секунду |
| Veo 3.1 Lite Relaxed | `catalog_google_veo_3_1_lite_relaxed` | 50 AI за запрос |
| Kling 2.1 Video | `catalog_kuaishou_kling_2_1_video` | 50 AI за секунду |
| Topaz Video Upscale | `catalog_topaz_labs_video_upscale` | 50 AI за секунду |
| Kling 2.5 Turbo Pro | `kling_2_5_pro` | 50 AI за секунду |
| HappyHorse 1.1 Video | `catalog_alibaba_happyhorse_1_1_video` | 60 AI за секунду |
| Wan 2.6 Video | `catalog_alibaba_wan_2_6_video` | 60 AI за секунду |
| Wan 2.7 Video Edit | `catalog_alibaba_wan_2_7_video_edit` | 60 AI за секунду |
| SeeDance 1.0 Pro | `catalog_bytedance_seedance_1_0_pro` | 60 AI за секунду |
| SeeDance 2.0 Mini | `catalog_bytedance_seedance_2_0_mini` | 60 AI за секунду |
| MiniMax 2.0 | `catalog_hailuo_minimax_2_0` | 60 AI за секунду |
| Kling 2.6 Motion Control | `kling_2_6_motion_control` | 60 AI за секунду |
| Kling 2.6 Pro | `kling_2_6_pro` | 60 AI за секунду |
| MiniMax Hailuo 2.3 | `minimax_hailuo` | 60 AI за секунду |
| Wan 3.0 Video Prime | `pxai_alibaba_wan_3_0_video_prime` | 60 AI за секунду |
| Minimax Hailuo H3 | `pxai_hailuo_minimax_h3` | 60 AI за секунду |
| SeeDance 2.0 Fast | `catalog_bytedance_seedance_2_0_fast` | 70 AI за секунду |
| Veo 3.1 Fast | `veo_fast` | 70 AI за запрос |
| Kling 3.0 Turbo Video | `catalog_kuaishou_kling_3_0_turbo_video` | 80 AI за секунду |
| Kling O1 Video Edit | `catalog_kuaishou_kling_o1_video_edit` | 80 AI за секунду |
| Kling 2.5 Turbo | `kling_2_5` | 80 AI за секунду |
| Kling 2.6 | `kling_2_6` | 80 AI за секунду |
| Kling 3.0 Motion Control | `kling_3_motion_control` | 80 AI за секунду |
| Kling 3.0 Motion Control Pro | `kling_3_motion_control_pro` | 80 AI за секунду |
| Kling 3.0 Omni | `kling_3_omni` | 80 AI за секунду |
| Kling 3.0 Omni Edit | `kling_3_omni_edit` | 80 AI за секунду |
| Kling O1 | `kling_omni` | 80 AI за секунду |
| Kling O1 Pro | `kling_omni_pro` | 80 AI за секунду |
| HappyHorse 1.0 Video | `catalog_alibaba_happyhorse_1_0_video` | 90 AI за секунду |
| Kling 2.1 Master Video | `catalog_kuaishou_kling_2_1_master_video` | 100 AI за секунду |
| Kling 4.0 Video | `pxai_kuaishou_kling_4_0_video` | 100 AI за секунду |
| Kling 3.0 | `kling` | 150 AI за секунду |
| Kling 3.0 Omni Edit Pro | `kling_3_omni_edit_pro` | 150 AI за секунду |
| Kling 3.0 Omni Pro | `kling_3_omni_pro` | 150 AI за секунду |
| Kling 3.0 Pro | `kling_pro` | 150 AI за секунду |
| Veo 3.1 Extend | `catalog_google_veo_3_1_extend` | 163 AI за запрос |
| Vidu Q4 | `pxai_vidu_q4` | 250 AI за секунду |

Для следующих моделей выберите нужную карточку в плагине. В трекере передайте `model` со значением `global` и отдельное поле `type` со значением `video`.

| Модель | Стоимость |
| --- | ---: |
| Grok Imagine Video 1.5 Fast | 20 AI за секунду |
| Grok Imagine Video 1.5 | 30 AI за секунду |
| Veo 3.1 Lite | 35 AI за запрос |
| Omni Flash Video | 40 AI за секунду |
| FLUX 3 Video Draft | 50 AI за секунду |
| HappyHorse 1.0 Image to Video | 60 AI за секунду |
| HappyHorse 1.0 Reference to Video | 60 AI за секунду |
| HappyHorse 1.1 Image to Video | 60 AI за секунду |
| HappyHorse 1.1 Reference to Video | 60 AI за секунду |
| Wan 3.0 Video | 60 AI за секунду |
| HappyHorse 1.0 Text to Video | 60 AI за секунду |
| HappyHorse 1.0 Video Edit | 60 AI за секунду |
| HappyHorse 1.1 Text to Video | 60 AI за секунду |
| Wan 2.7 | 60 AI за секунду |
| FLUX 3 Video | 150 AI за секунду |

## Снятые варианты

Veo 3.1 Quality и Seedance 2.0 Pro исключены из доступного каталога. Если старый сценарий использует `veo` или `hollywood_video`, выберите другую модель и обновите поле `model`; автоматической замены платной видеомодели нет.
