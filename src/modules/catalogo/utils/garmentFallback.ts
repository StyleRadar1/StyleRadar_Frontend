import type { SyntheticEvent } from 'react'

const FALLBACK_PRODUCT_IMAGES = [
  '/img/productos/blazer-oversize.jpg',
  '/img/productos/chaqueta-de-nylon.jpg',
  '/img/productos/gabardina-clasica.jpg',
  '/img/productos/hoodie-azul-noche.jpg',
  '/img/productos/jean-ancho-azul.jpg',
  '/img/productos/pantalon-de-pinzas.jpg',
  '/img/productos/r2c3-chaqueta-cuero.jpg',
  '/img/productos/sueter-de-canale-crudo.jpg',
  '/img/productos/botas-de-plataforma.jpg',
] as const

const CATEGORY_MATCHERS: readonly [RegExp, string][] = [
  [/blazer|saco|paño|traje/, '/img/productos/blazer-oversize.jpg'],
  [/gabardina|abrigo|trench/, '/img/productos/gabardina-clasica.jpg'],
  [/cuero|biker/, '/img/productos/r2c3-chaqueta-cuero.jpg'],
  [/chaqueta|jacket|nylon|bomber/, '/img/productos/chaqueta-de-nylon.jpg'],
  [/hoodie|buzo|capota|sudadera/, '/img/productos/hoodie-azul-noche.jpg'],
  [/jean|denim/, '/img/productos/jean-ancho-azul.jpg'],
  [/pantal[oó]n|cargo|pinza|falda/, '/img/productos/pantalon-de-pinzas.jpg'],
  [/bota|zapato|tenis|calzado/, '/img/productos/botas-de-plataforma.jpg'],
  [/su[eé]ter|camisa|camiseta|chambray|vestido|blusa|top/, '/img/productos/sueter-de-canale-crudo.jpg'],
]

/** Devuelve una foto local coherente con la categoría o nombre de la prenda si falla la URL externa. */
export function garmentFallbackUrl(seed = '', category = ''): string {
  const text = `${category} ${seed}`.toLowerCase()
  for (const [pattern, url] of CATEGORY_MATCHERS) {
    if (pattern.test(text)) return url
  }
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  return FALLBACK_PRODUCT_IMAGES[hash % FALLBACK_PRODUCT_IMAGES.length]
}

/** Reemplaza el src una sola vez por una foto local coherente cuando falla la carga de una imagen externa. */
export function onGarmentImgError(e: SyntheticEvent<HTMLImageElement>, seed = '', category = ''): void {
  const img = e.currentTarget
  if (img.dataset.fallbackApplied === '1') return
  img.dataset.fallbackApplied = '1'
  img.src = garmentFallbackUrl(seed, category)
}
