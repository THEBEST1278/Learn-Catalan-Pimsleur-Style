"""Catalan text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import re

_L = 'A-Za-zÀ-ÖØ-öø-ÿ'
LETTERS = _L + "·'’\\-"  # letters, the apostrophe and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f"[{_L}]+(?:[·'’-][{_L}]+)*")
UNIT_RE = re.compile('[^\\s—–]+')


def lower(s):
    return s.lower()


def tts(text):
    """The text as the voice is given it (Catalan is read as written)."""
    return text


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    return re.sub(f'[^{LETTERS}]', '', text[start:end]).strip("·-'’")
