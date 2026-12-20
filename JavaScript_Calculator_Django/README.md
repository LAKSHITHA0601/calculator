# Experiment 06 – JavaScript Calculator (Django)

A simple calculator built with HTML, CSS and JavaScript, served through Django.

## Project structure
- `calculator_project/` – Django project configuration
- `calculator_app/` – Django app, view and URL configuration
- `calculator_app/templates/calculator_app/index.html` – calculator page
- `calculator_app/static/calculator_app/css/style.css` – styling
- `calculator_app/static/calculator_app/js/calculator.js` – calculator behaviour

## Run in VS Code (Windows PowerShell)

1. Open this folder in VS Code.
2. Open Terminal and create a virtual environment:
   `python -m venv venv`
3. Activate it:
   `.\venv\Scripts\Activate.ps1`
4. Install Django:
   `pip install -r requirements.txt`
5. Start the server:
   `python manage.py runserver`
6. Open `http://127.0.0.1:8000/` in your browser.

The `venv` folder is not included in this ZIP because it should be created on your computer.
