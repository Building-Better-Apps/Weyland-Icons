# Публикация Weyland Icons в VS Code Marketplace

## 1. Один раз: аккаунт издателя
1. Войдите в Microsoft-аккаунт и откройте https://marketplace.visualstudio.com/manage . Нажмите **Create publisher** и придумайте ID (латиница, цифры, дефис), например `ivan-dev`. Он будет виден в адресе расширения.
2. Создайте Personal Access Token: https://dev.azure.com → иконка пользователя → **Personal access tokens** → **New Token**.
   - Organization: **All accessible organizations**
   - Scopes: **Custom defined** → **Show all scopes** → **Marketplace** → **Manage**
   - Сохраните токен, он показывается один раз.

## 2. Данные (уже заполнены)
- `publisher`: WeylandYurii, репозиторий: https://github.com/Building-Better-Apps/weyland-icons
- `author.name`: «Weyland Yurii» (он же в LICENSE). Если имя нужно другое, поправьте в package.json, LICENSE и generator/meta.json.

## 3. GitHub
Создайте публичный репозиторий `weyland-icons` в Building-Better-Apps и загрузите туда всё содержимое этой папки (картинки из `images/` нужны на GitHub, README на витрине берёт их оттуда).

## 4. Публикация
В папке расширения (где package.json):

    npx @vscode/vsce login WeylandYurii      # вставьте токен
    npx @vscode/vsce publish                     # публикует текущую версию из package.json

Новая версия: поднять `version`, дописать CHANGELOG.md, снова `npx @vscode/vsce publish`.
Проверка перед публикацией: `npx @vscode/vsce package` (соберёт .vsix, его можно поставить вручную).

## 5. По желанию: Open VSX (VSCodium, Cursor и др.)
https://open-vsx.org — войти через GitHub, создать namespace и токен, затем `npx ovsx publish -p ТОКЕН`.

Публикация обычно появляется на витрине в течение нескольких минут после проверки.
