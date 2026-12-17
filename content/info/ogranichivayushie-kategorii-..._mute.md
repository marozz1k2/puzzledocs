# Ограничивающие категории (...\_mute)

Ограничивающие категории определяют, какие функции ИИ доступны пользователю в вашем боте. Например, `midjourney_mute` отключает Midjourney, а `gpt_mute` ограничивает текстовые модели.

## Как отключить все функции ИИ для одного пользователя

1. В настройках бота в PuzzleBot откройте «Модерация» и создайте категорию `ai_mute`.
2. Назначьте её нужному пользователю в диалоге или через действие команды «Изменить категории» → «Добавить».
3. Чтобы вернуть доступ, снимите `ai_mute` у этого пользователя. Изменение действует со следующего запроса.

Пока активна `ai_mute`, плагин игнорирует новые запросы к ИИ, включая бесплатные. Пользователь не получит текстовый ответ, расшифровку или озвучку и не сможет создать изображение, видео или музыку. За такие запросы баланс не списывается. Уже запущенные задачи продолжают выполняться.

Запрет действует только для выбранного пользователя в этом боте. Обычные команды PuzzleBot остаются доступны. Если у пользователя были и другие ограничения, после снятия `ai_mute` они сохранятся. Например, при активной `midjourney_mute` Midjourney останется недоступной.

## Как настроить ограничивающие категории

### **Шаг 1. Как создать ограничивающую категорию**

1. В конструкторе PuzzleBot перейдите в настройки вашего бота и откройте вкладку «Модерация».
2. Нажмите на иконку «плюс» (`+`) в правом верхнем углу, чтобы создать новую категорию.
3. Введите точное название категории.

<figure><img src="../.gitbook/assets/image (172).png" alt=""><figcaption></figcaption></figure>

{% hint style="danger" %}
**Важно:** Название должно строго соответствовать списку ниже
{% endhint %}

### **Шаг 2. Как назначить категорию пользователю**

Назначить категорию можно множеством способов, в зависимости от логики работы вашего бота:

1. **Вручную через диалоги в PuzzleBot**

<figure><img src="../.gitbook/assets/image (173).png" alt=""><figcaption></figcaption></figure>

2. **С помощью действия в команде.** Например, в команде-ошибке `textModels_error` (из руководства по [управлению балансом и лимитом пользователей](../upravlenie-botom-dostup-logika-i-monetizaciya/osnovnaya-logika/upravlenie-balansom-i-limitom-polzovatelei.md)) можно добавить действие «Добавить категорию» и указать `gpt_mute`.

<figure><img src="../.gitbook/assets/image (174).png" alt=""><figcaption></figcaption></figure>

3. **При старте бота (/start) для всех новых пользователей.** Например, если вы не используете конкретную модель в вашем боте.

<figure><img src="../.gitbook/assets/image (175).png" alt=""><figcaption></figcaption></figure>

4. **Для монетизации вашего бота.** Например, снимать ограничения после оплаты.

<figure><img src="../.gitbook/assets/image (176).png" alt=""><figcaption></figcaption></figure>

### Практические кейсы и примеры использования

Вот несколько сценариев, как можно использовать ограничивающие категории:

**Кейс 1. Блокировка при нулевом балансе (самый частый)**. Вы настраиваете команду-триггер `..._done` для списания запросов. В условии, которое проверяет баланс, вы настраиваете правило: если баланс пользователя равен нулю, ему автоматически присваивается категория `gpt_mute`, и он больше не может использовать **Gpt** до пополнения баланса.

**Кейс 2. Создание тарифных планов.** Вы хотите сделать бесплатный и платный тарифы.

* Бесплатный тариф: При старте бота вы назначаете всем пользователям категории `midjourney_mute`, `suno_mute`, `kling_mute`, не назначая общую категорию `gpt_mute`, которая блокирует текстовые модели.
* Платный тариф: После того как пользователь оплачивает подписку, вы с помощью действия «Удалить категорию» снимаете с него все ограничения.

**Кейс 3. Отключение неиспользуемой модели.** Вы решили, что ваш бот не будет поддерживать генерацию музыки. Чтобы пользователи случайно не пытались её вызвать, вы можете при старте бота всем пользователям сразу присвоить категорию `suno_mute`.

## Категории действующих моделей

Для платной GPT используйте `gpt_5_mute`, для GPT Image — `gpt_image_mute`. Категория `ai_mute` отключает все новые запросы ИИ для пользователя в этом боте.

Ниже приведены основные настройки на 17 декабря 2026 года. Если вашей модели нет в таблице, проверьте её настройки в плагине.

| Категория ограничения | Модель или задача |
| --- | --- |
| `claude_4_5_haiku_mute` | Claude 4.5 Haiku |
| `deepseek_mute` | DeepSeek V3.2 |
| `flux_2_flex_mute` | FLUX.2 Flex |
| `flux_2_max_mute` | FLUX.2 Max |
| `flux_2_pro_mute` | FLUX.2 Pro |
| `gemini_2_5_flash_mute` | Gemini 2.5 Flash Lite |
| `gemini_2_5_pro_mute` | Gemini 2.5 Pro |
| `gemini_3_flash_mute` | Gemini 3.5 Flash |
| `gemini_3_pro_mute` | Gemini 3.1 Pro |
| `gpt_5_mute` | GPT Последняя версия |
| `gpt_audio_mute` | Voxtral Mini Transcribe |
| `gpt_free_mute` | GPT-5.4 Nano (бесплатная) |
| `gpt_image_mute` | GPT Image 2.6 |
| `grok_4_mute` | Grok 4.3 |
| `grok_video_mute` | Grok Imagine Video |
| `image_upscale_mute` | Topaz Image Upscale |
| `kling_2_5_mute` | Kling 2.5 Turbo |
| `kling_2_5_pro_mute` | Kling 2.5 Turbo Pro |
| `kling_2_6_motion_control_mute` | Kling 2.6 Motion Control |
| `kling_2_6_mute` | Kling 2.6 |
| `kling_2_6_pro_mute` | Kling 2.6 Pro |
| `kling_3_motion_control_mute` | Kling 3.0 Motion Control |
| `kling_3_motion_control_pro_mute` | Kling 3.0 Motion Control Pro |
| `kling_3_omni_edit_mute` | Kling 3.0 Omni Edit |
| `kling_3_omni_edit_pro_mute` | Kling 3.0 Omni Edit Pro |
| `kling_3_omni_mute` | Kling 3.0 Omni |
| `kling_3_omni_pro_mute` | Kling 3.0 Omni Pro |
| `kling_image_mute` | Kling O1 Image |
| `kling_mute` | Kling 3.0 |
| `kling_omni_mute` | Kling O1 |
| `kling_omni_pro_mute` | Kling O1 Pro |
| `kling_pro_mute` | Kling 3.0 Pro |
| `midjourney_mute` | Midjourney |
| `midjourney_video_mute` | Midjourney Video |
| `minimax_hailuo_mute` | MiniMax Hailuo 2.3 |
| `nano_banana_mute` | Nano Banana 2 |
| `nano_banana_pro_mute` | Nano Banana Pro |
| `seedream_mute` | Seedream 5.0 Lite |
| `suno_mute` | Suno |
| `veo_fast_mute` | Veo 3.1 Fast |
| `video_studio_mute` | Grok Imagine Video 1.5 Fast, Grok Imagine Video 1.5, Veo 3.1 Lite, Omni Flash Video, FLUX 3 Video Draft, HappyHorse 1.0 Image to Video, HappyHorse 1.0 Reference to Video, HappyHorse 1.1 Image to Video, HappyHorse 1.1 Reference to Video, Wan 3.0 Video, HappyHorse 1.0 Text to Video, HappyHorse 1.0 Video Edit, HappyHorse 1.1 Text to Video, Wan 2.7, FLUX 3 Video |
| `vision_mute` | Grok 4.3 Vision |
| `voice_studio_mute` | ElevenLabs Multilingual V2 |
| `web_search_mute` | Web Search |

Для другой модели проверьте назначенную ей категорию в настройках; не создавайте имя по догадке. Удаление категории не включает отключённую модель и не отменяет ограничения тарифа.
