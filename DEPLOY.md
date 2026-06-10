# Деплой на PythonAnywhere (бесплатно)

## 1. Регистрация

1. Зайди на https://www.pythonanywhere.com
2. Нажми **Pricing → Create a Beginner account** (бесплатный)
3. Подтверди почту

## 2. Загрузить проект

В консоли PythonAnywhere (Dashboard → Consoles → Bash):

```bash
git clone https://github.com/ТВОЙ_ЛОГИН/portfolio-v2.git
cd portfolio-v2
```

> Если проект не в git, можно загрузить через **Files** вкладку — заархивировать `.zip`, залить и распаковать.

## 3. Создать виртуальное окружение

```bash
mkvirtualenv --python=/usr/bin/python3.12 portfolio
pip install -r requirements.txt
```

## 4. Настроить базу и статику

```bash
python manage.py migrate
python manage.py collectstatic
```

## 5. Настроить Web App

1. **Dashboard → Web → Add a new web app**
2. Выбери **Manual Configuration** → Python 3.12
3. В разделе **Virtualenv**: нажми Enter path → введи `/home/ТВОЙ_ЛОГИН/.virtualenvs/portfolio`
4. В разделе **Code** → **WSGI configuration file** — открой файл по ссылке

Замени весь код внутри на этот:

```python
import os
import sys

path = '/home/ТВОЙ_ЛОГИН/portfolio-v2'
if path not in sys.path:
    sys.path.append(path)

os.environ['DJANGO_SETTINGS_MODULE'] = 'config.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
```

5. В **Static files** добавь:
   - URL: `/static/`
   - Path: `/home/ТВОЙ_ЛОГИН/portfolio-v2/static`

## 6. Перезагрузить

Нажми зелёную кнопку **Reload**.

Сайт будет доступен по адресу: `https://ТВОЙ_ЛОГИН.pythonanywhere.com`

## Важно

- В исходном коде я уже поставил `ALLOWED_HOSTS = ['*']` — это разрешает любой домен
- После деплоя можешь заменить на конкретный домен в `settings.py`
- Если что-то пошло не так — зайди в **Web → Error log** — там все ошибки
