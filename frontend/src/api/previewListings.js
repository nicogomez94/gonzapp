// Datos ilustrativos para la vista previa pública. No representan vehículos en venta.
export const previewListings = [
  { id: 9001, brand: 'Toyota', model: 'Hilux', title: 'Toyota Hilux SRX 4x4', vehicleType: 'Pickups', year: 2022, mileage: 32000, fuel: 'Diesel', transmission: 'Automática', engine: '2.8', priceArs: 28500000, location: 'Merlo, San Luis', images: ['/hilux.png'], featured: true, verified: false },
  { id: 9002, brand: 'Volkswagen', model: 'Gol Trend', title: 'Volkswagen Gol Trend 1.6', vehicleType: 'Hatchbacks', year: 2018, mileage: 78000, fuel: 'Nafta', transmission: 'Manual', engine: '1.6', priceArs: 12800000, location: 'Villa Mercedes, San Luis', images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900&q=80'], featured: true, verified: false },
  { id: 9003, brand: 'Ford', model: 'Ranger', title: 'Ford Ranger XLT 4x2', vehicleType: 'Pickups', year: 2021, mileage: 55000, fuel: 'Diesel', transmission: 'Manual', engine: '3.2', priceArs: 24900000, location: 'Río Cuarto, Córdoba', images: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=80'], featured: true, verified: false },
  { id: 9004, brand: 'Chevrolet', model: 'Onix', title: 'Chevrolet Onix Premier', vehicleType: 'Hatchbacks', year: 2020, mileage: 47000, fuel: 'Nafta', transmission: 'Automática', engine: '1.0', priceArs: 18200000, location: 'San Luis Capital', images: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80'], featured: false, verified: false },
  { id: 9005, brand: 'Jeep', model: 'Renegade', title: 'Jeep Renegade Sport', vehicleType: 'SUVs', year: 2019, mileage: 61000, fuel: 'Nafta', transmission: 'Manual', engine: '1.8', priceArs: 21900000, location: 'Traslasierra, Córdoba', images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80'], featured: false, verified: false },
  { id: 9006, brand: 'Honda', model: 'Civic', title: 'Honda Civic EXL', vehicleType: 'Sedanes', year: 2017, mileage: 89000, fuel: 'Nafta', transmission: 'Automática', engine: '2.0', priceArs: 19500000, location: 'Merlo, San Luis', images: ['https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=900&q=80'], featured: false, verified: false },
].map(item => ({ ...item, description: 'Publicación de ejemplo para mostrar la plataforma. Vehículo, precio y disponibilidad ilustrativos.', equipment: ['Aire acondicionado', 'Dirección asistida'], phone: '', status: 'ACTIVE', user: { name: 'Demo AutoZona', createdAt: '2025-01-01' } }));

export function getPreviewListings(params = {}) {
  let items = previewListings.filter(item =>
    (!params.featured || item.featured) &&
    (!params.brand || item.brand === params.brand) &&
    (!params.vehicleType || item.vehicleType === params.vehicleType) &&
    (!params.fuel || item.fuel === params.fuel) &&
    (!params.transmission || item.transmission === params.transmission) &&
    (!params.location || item.location.toLowerCase().includes(String(params.location).toLowerCase())) &&
    (!params.search || `${item.brand} ${item.model} ${item.title}`.toLowerCase().includes(String(params.search).toLowerCase())) &&
    (!params.priceMax || item.priceArs <= Number(params.priceMax)) &&
    (!params.priceMin || item.priceArs >= Number(params.priceMin))
  );
  if (params.sort === 'price_asc') items = [...items].sort((a, b) => a.priceArs - b.priceArs);
  if (params.sort === 'price_desc') items = [...items].sort((a, b) => b.priceArs - a.priceArs);
  const total = items.length;
  const page = Number(params.page) || 1;
  const limit = Number(params.limit) || total;
  return { listings: items.slice((page - 1) * limit, page * limit), total };
}
