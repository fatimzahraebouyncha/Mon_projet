"""TrackMoney — point d'entrée Streamlit.

Ce fichier sert le prototype statique (index.html + CSS + JS) dans un composant
Streamlit, afin de pouvoir le déployer sur Streamlit Community Cloud.

  Lancer en local :   streamlit run streamlit_app.py
  Version statique :   python -m http.server 4173   (ouvrir index.html)

Les fichiers de l'application restent la source de vérité : ce module se contente
de lire index.html, les feuilles de style et les scripts, puis d'« inliner »
les ressources pour les injecter dans l'iframe du composant.
"""

from __future__ import annotations

import pathlib
import re

import streamlit as st
import streamlit.components.v1 as components

BASE_DIR = pathlib.Path(__file__).resolve().parent

APP_TITLE = "TrackMoney — Votre activité, en toute clarté"
APP_ICON = "🧾"
CSS_FILES = ("styles.css", "pages.css", "screens.css", "auth.css", "theme.css")
JS_FILES = ("i18n.js", "vault.js", "partners.js", "helpdesk.js", "app.js")
COMPONENT_HEIGHT = 940


def read_text(name: str) -> str:
    """Lit un fichier du projet en UTF-8."""
    return (BASE_DIR / name).read_text(encoding="utf-8")


def build_app_html() -> str:
    """Retourne l'application complète avec CSS et JS intégrés."""
    html = read_text("index.html")

    for css_name in CSS_FILES:
        html, count = re.subn(
            rf'<link[^>]*href="{re.escape(css_name)}"[^>]*>',
            lambda _match, name=css_name: f"<style>\n{read_text(name)}\n</style>",
            html,
        )
        if count != 1:
            raise RuntimeError(f"Feuille de style introuvable dans index.html : {css_name}")

    for js_name in JS_FILES:
        html, count = re.subn(
            rf'<script[^>]*src="{re.escape(js_name)}[^"]*"[^>]*></script>',
            lambda _match, name=js_name: f"<script>\n{read_text(name)}\n</script>",
            html,
        )
        if count != 1:
            raise RuntimeError(f"Script introuvable dans index.html : {js_name}")

    return html


def main() -> None:
    st.set_page_config(page_title=APP_TITLE, page_icon=APP_ICON, layout="wide")

    # L'application gère elle-même sa mise en page : on réduit l'interface Streamlit.
    st.markdown(
        """
        <style>
          [data-testid="stHeader"] { display: none; }
          .block-container { padding: 0 !important; max-width: 100% !important; }
          [data-testid="stVerticalBlock"] { gap: 0 !important; }
          /* L'iframe occupe exactement l'écran : les fenêtres (ajout d'opération)
             et la barre de navigation mobile restent visibles sur téléphone. */
          iframe[title="streamlit_components.v1.html"],
          iframe[data-testid="stIFrame"] {
            display: block;
            width: 100%;
            height: 100vh !important;
            height: 100dvh !important;
          }
          [data-testid="stElementContainer"]:has(iframe) {
            flex: 0 0 auto !important;
            height: 100vh !important;
            height: 100dvh !important;
          }
          [data-testid="stMain"] { overflow: hidden !important; }
        </style>
        """,
        unsafe_allow_html=True,
    )

    html = build_app_html()
    # st.iframe remplace components.html dans les versions récentes de Streamlit.
    if hasattr(st, "iframe"):
        st.iframe(html, height=COMPONENT_HEIGHT)
    else:  # compatibilité avec les anciennes versions
        components.html(html, height=COMPONENT_HEIGHT, scrolling=True)


main()
