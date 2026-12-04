const photos = { 'Яблоки': 'apples', 'Картофель': 'potatoes', 'Мёд гречишный': 'honey' };
export function productPhoto(product) {
  return product.image || (photos[product.name] ? '/market/' + photos[product.name] + '.jpg' : null);
}
