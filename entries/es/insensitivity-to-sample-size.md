---
slug: insensitivity-to-sample-size
lang: es
title: Insensibilidad al tamaño de la muestra
summary: "Se juzga un resultado sin tener en cuenta el número de casos observados, aunque las muestras pequeñas varían mucho más."
status: in-review
translated_from:
  lang: fr
  hash: "032678b5350c6f62"
  by: claude
---
## Cómo funciona

En un problema de Tversky y Kahneman (1974) se pregunta qué hospital, pequeño o grande, registra más días con más del 60 % de nacimientos de varones. Muchos responden que da igual, cuando el hospital pequeño se aleja más de la media.

## Por qué es problemático

Un resultado espectacular procede a menudo de una muestra pequeña, precisamente porque las muestras pequeñas producen más valores extremos.

## Cómo detectarlo

- Se da un porcentaje sin el número de casos.
- Los extremos de una clasificación son entidades pequeñas.

## Cómo protegerse

- Preguntar siempre cuántos casos son, y cuál es el margen de error.
- Desconfiar de los porcentajes impresionantes calculados sobre pocas personas.
