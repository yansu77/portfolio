export const API = 'https://dummyjson.com/products?limit=0';
export async function getProducts(signal) {
  const response = await fetch(API, {signal});
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.products)) throw new Error('Неверный формат данных');
  return data.products;
}
export function processProducts(products, search='', category='', sort='default') {
  const q = search.trim().toLowerCase();
  const result = products.filter(p => (!category || p.category === category) && `${p.title} ${p.description ?? ''}`.toLowerCase().includes(q));
  if(sort==='asc') result.sort((a,b)=>a.price-b.price);
  if(sort==='desc') result.sort((a,b)=>b.price-a.price);
  if(sort==='rating') result.sort((a,b)=>b.rating-a.rating);
  return result;
}
