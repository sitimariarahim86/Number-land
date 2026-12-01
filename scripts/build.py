#!/usr/bin/env python3
"""Builds index.html from src/ (CSS + JS inlined). Run from anywhere: python3 scripts/build.py"""
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(os.path.join(ROOT,p),encoding='utf-8').read()
js='\n'.join(rd(f'src/{n}.js') for n in ('art','q','data','app'))
css=rd('src/style.css')
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Safaa Safiyyah Number Land</title>
<meta name="description" content="A cute maths game for little learners (ages 5 to 6): number patterns, time, shapes, graphs and more. By The Safaa Safiyyah Publication.">
<meta name="theme-color" content="#9b6bd6">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Number Land">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="preload" href="fonts/fredoka-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>{css}</style></head>
<body><div id="app"></div>
<footer>&copy; THE SAFAA SAFIYYAH PUBLICATION. All rights reserved.</footer>
<script>
{js}
</script>
<script>
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){{
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{{}}));
}}
</script></body></html>'''
open(os.path.join(ROOT,'index.html'),'w',encoding='utf-8').write(html)
print('index.html',len(html)//1024,'KB')
