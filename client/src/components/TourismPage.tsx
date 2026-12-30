import { Suspense, lazy, useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { Headphones } from 'lucide-react';
import { AUDIO_UI } from '@/lib/audioguiasContent';
import Itineraries from './Itineraries';
import LocalTips, { TIPS_TAB } from './LocalTips';
import { ITINERARY_UI } from '@/lib/itineraryData';
import { Route } from 'lucide-react';
import PageHeader from './PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, ExternalLink, Navigation, Phone, Coffee, UtensilsCrossed, CupSoda, Moon, Clock, Euro, Landmark, Map as MapIcon, Ticket, Sandwich, BookOpen, Store } from 'lucide-react';
import { Apartment, Language } from '@/lib/i18n';
import { ibarraRestaurants, quevedoRestaurants, restaurantText, sevillaRestaurants, type Restaurant } from '@/lib/restaurantData';
import { SEVILLA_LISTS, ZONE_LABEL, type SevillaZone } from '@/lib/sevillaRecs';
import { Home, Loader2, MapPinned, Sunrise, Building2, Lightbulb } from 'lucide-react';
const PlacesMap = lazy(() => import('./PlacesMap'));
import { ibarraFastFood, quevedoFastFood } from '@/lib/fastFoodData';
import PersonalPicks from './PersonalPicks';
import FastFoodCard, { fastFoodLabels } from './FastFoodCard';
import { TicketsAndWalks, BarrioPanel } from './Extras';
import { BARRIO, localizeTicketUrl } from '@/lib/extrasI18n';
import { usePlaceInfo, placeQuery } from '@/lib/usePlaceInfo';
import { LiveBadges, GoogleCredit } from './PlaceLive';
import { visitCategoryIds, visitDetails, Visit } from '@/lib/visitData';
import ibarraImageUrl from '@assets/FotoIbarra_1759702831594.webp';
import quevedoImageUrl from '@assets/FotoQuevedo_1759702831586.webp';

// Import stock images for restaurants
import img1 from '@assets/stock_images/traditional_spanish__a8531ed5.webp';
import img2 from '@assets/stock_images/traditional_spanish__70149acc-opt.webp';
import img3 from '@assets/stock_images/traditional_spanish__f9018bb3.webp';
import img4 from '@assets/stock_images/modern_brunch_cafe_a_e64d5442-opt.webp';
import img5 from '@assets/stock_images/modern_brunch_cafe_a_2fe8dd51.webp';
import img6 from '@assets/stock_images/modern_brunch_cafe_a_e727f275-opt.webp';
import img7 from '@assets/stock_images/spanish_tapas_modern_a2f41932-opt.webp';
import img8 from '@assets/stock_images/spanish_tapas_modern_346e78d7-opt.webp';
import img9 from '@assets/stock_images/spanish_tapas_modern_fa802452-opt.webp';
import img10 from '@assets/stock_images/spanish_paella_seafo_53beca91.webp';
import img11 from '@assets/stock_images/spanish_paella_seafo_e3d9edb9.webp';
import img12 from '@assets/stock_images/spanish_paella_seafo_2e59c319.webp';
import img13 from '@assets/stock_images/spanish_traditional__0221f1ec.webp';
import img14 from '@assets/stock_images/spanish_traditional__b4291a21-opt.webp';
import img15 from '@assets/stock_images/spanish_traditional__5f2425d0-opt.webp';
import img16 from '@assets/stock_images/elegant_restaurant_f_f15dec49-opt.webp';
import img17 from '@assets/stock_images/elegant_restaurant_f_5086cc55-opt.webp';
import img18 from '@assets/stock_images/elegant_restaurant_f_95b165b2.webp';
import img19 from '@assets/stock_images/spanish_traditional__310230e0-opt.webp';
import img20 from '@assets/stock_images/spanish_traditional__60fd4f05.webp';
import img21 from '@assets/stock_images/seville_spain_touris_9ba3bc69.webp';
import img22 from '@assets/stock_images/seville_spain_citysc_d2607192.webp';
import img23 from '@assets/stock_images/airport_bus_public_t_f8c6b930-opt.webp';
import img24 from '@assets/stock_images/customer_service_sup_53d26c13-opt.webp';
import img25 from '@assets/stock_images/hotel_check-in_door__08a6987e-opt.webp';

// Import visit images
import imgCatedral from '@assets/Catedral de Sevilla y Giralda _1760287285953.jpeg';
import imgAlcazar from '@assets/real_alcazar_sevilla_1760287300284.jpeg';
import imgArchivo from '@assets/archivo_indias_1760287312876.webp';
import imgTorre from '@assets/torre_oro_1760287326895.webp';
import imgMurallas from '@assets/stock_images/murallas_macarena_wa_31870249.webp';
import imgBellasArtes from '@assets/museo_bellas_artes_1760287361564.webp';
import imgCAAC from '@assets/stock_images/caac_monasterio_cart_7595e310.webp';
import imgArqueologico from '@assets/stock_images/museo_arqueologico_s_ca9dc2cb.webp';
import imgCostumbres from '@assets/stock_images/museo_artes_costumbr_024a987c.webp';
import imgFlamencoMuseo from '@assets/museo_baile_flamenco_1760288572604.webp';
import imgNaval from '@assets/stock_images/naval_museum_torre_d_0a944c8c-opt.webp';
import imgSanJorge from '@assets/stock_images/castillo_san_jorge_s_f02850a8.webp';
import imgMariaLuisa from '@assets/parque_maria_luisa_1760288454408-opt.webp';
import imgJardinesMurillo from '@assets/stock_images/jardines_murillo_sev_33432d8d.webp';
import imgGuadalquivir from '@assets/stock_images/rio_guadalquivir_sev_f9795354.webp';
import imgCartuja from '@assets/stock_images/isla_cartuja_seville_0755dac0.webp';
import imgSantaCruz from '@assets/stock_images/santa_cruz_neighborh_fd07e9ae.webp';
import imgTriana from '@assets/stock_images/barrio_triana_sevill_22bf8537.webp';
import imgMacarenaBarrio from '@assets/stock_images/barrio_macarena_sevi_9174b44a.webp';
import imgArenal from '@assets/stock_images/barrio_arenal_sevill_430ab21c.webp';
import imgPatios from '@assets/stock_images/seville_traditional__6594b4ce.webp';
import imgRutaFlamenco from '@assets/stock_images/flamenco_performance_cfe2193e-opt.webp';
import imgRutaRomana from '@assets/stock_images/roman_ruins_ancient__bb6583ed.webp';
import imgRutaArtistas from '@assets/stock_images/seville_artists_cerv_ac44d679-opt.webp';
import imgTablaos from '@assets/flamenco_tablao_1760287488007-opt.webp';
import imgTeatros from '@assets/stock_images/teatro_maestranza_se_45f14437.webp';
import imgFestivales from '@assets/stock_images/seville_festivals_fe_023c1b1d-opt.webp';
import imgExperiencias from '@assets/stock_images/cultural_experiences_24121b88.jpg';
import imgBasilicaMacarena from '@assets/basilica_macarena_1760287523847.webp';
import imgSalvador from '@assets/stock_images/iglesia_salvador_sev_e5e736c6.webp';
import imgSantaPaula from '@assets/stock_images/convento_santa_paula_37a86f4a.webp';
import imgSanLuis from '@assets/stock_images/san_luis_franceses_c_88cd7e2f.webp';
import imgToursPie from '@assets/stock_images/walking_tour_guide_s_95b1b7ca.webp';
import imgToursBici from '@assets/stock_images/bicycle_tour_bike_se_04fd5384-opt.webp';
import imgCruceros from '@assets/stock_images/guadalquivir_river_c_7fa9aeba.webp';
import imgToursTapas from '@assets/stock_images/tapas_tour_tasting_s_8201f2db-opt.webp';
import imgToursEspeciales from '@assets/stock_images/special_themed_tours_b434fc10.webp';
import imgSetas from '@assets/stock_images/metropol_parasol_set_8cd25218.webp';
import imgPlazaEspana from '@assets/stock_images/plaza_españa_seville_991d599b.webp';
import imgAlamillo from '@assets/stock_images/puente_alamillo_brid_e7b05fc3-opt.webp';
import imgEstadios from '@assets/stock_images/ramon_sanchez_pizjua_4adb6587.webp';
import imgMercados from '@assets/stock_images/traditional_spanish__d3ec19eb.webp';
import imgTalleres from '@assets/stock_images/cooking_class_worksh_7e4edbf3.webp';
import imgBodegas from '@assets/stock_images/jerez_wine_cellar_bo_2687fb83.webp';

// Map image filenames to imported images
const imageMap: Record<string, string> = {
  'traditional_spanish__a8531ed5.jpg': img1,
  'traditional_spanish__70149acc.jpg': img2,
  'traditional_spanish__f9018bb3.jpg': img3,
  'modern_brunch_cafe_a_e64d5442.jpg': img4,
  'modern_brunch_cafe_a_2fe8dd51.jpg': img5,
  'modern_brunch_cafe_a_e727f275.jpg': img6,
  'spanish_tapas_modern_a2f41932.jpg': img7,
  'spanish_tapas_modern_346e78d7.jpg': img8,
  'spanish_tapas_modern_fa802452.jpg': img9,
  'spanish_paella_seafo_53beca91.jpg': img10,
  'spanish_paella_seafo_e3d9edb9.jpg': img11,
  'spanish_paella_seafo_2e59c319.jpg': img12,
  'spanish_traditional__0221f1ec.jpg': img13,
  'spanish_traditional__b4291a21.jpg': img14,
  'spanish_traditional__5f2425d0.jpg': img15,
  'elegant_restaurant_f_f15dec49.jpg': img16,
  'elegant_restaurant_f_5086cc55.jpg': img17,
  'elegant_restaurant_f_95b165b2.jpg': img18,
  'spanish_traditional__310230e0.jpg': img19,
  'spanish_traditional__60fd4f05.jpg': img20,
  'seville_spain_touris_9ba3bc69.jpg': img21,
  'seville_spain_citysc_d2607192.jpg': img22,
  'airport_bus_public_t_f8c6b930.jpg': img23,
  'customer_service_sup_53d26c13.jpg': img24,
  'hotel_check-in_door__08a6987e.jpg': img25,
  // Visit images
  'Catedral de Sevilla y Giralda _1760287285953.jpeg': imgCatedral,
  'real_alcazar_sevilla_1760287300284.jpeg': imgAlcazar,
  'archivo_indias_1760287312876.jpg': imgArchivo,
  'torre_oro_1760287326895.webp': imgTorre,
  'murallas_macarena_wa_31870249.jpg': imgMurallas,
  'museo_bellas_artes_1760287361564.jpg': imgBellasArtes,
  'caac_monasterio_cart_7595e310.jpg': imgCAAC,
  'museo_arqueologico_s_ca9dc2cb.jpg': imgArqueologico,
  'museo_artes_costumbr_024a987c.jpg': imgCostumbres,
  'museo_baile_flamenco_1760288572604.jpg': imgFlamencoMuseo,
  'naval_museum_torre_d_0a944c8c.jpg': imgNaval,
  'castillo_san_jorge_s_f02850a8.jpg': imgSanJorge,
  'parque_maria_luisa_1760288454408.jpg': imgMariaLuisa,
  'jardines_murillo_sev_33432d8d.jpg': imgJardinesMurillo,
  'rio_guadalquivir_sev_f9795354.jpg': imgGuadalquivir,
  'isla_cartuja_seville_0755dac0.jpg': imgCartuja,
  'santa_cruz_neighborh_fd07e9ae.jpg': imgSantaCruz,
  'barrio_triana_sevill_22bf8537.jpg': imgTriana,
  'barrio_macarena_sevi_9174b44a.jpg': imgMacarenaBarrio,
  'barrio_arenal_sevill_430ab21c.jpg': imgArenal,
  'seville_traditional__6594b4ce.jpg': imgPatios,
  'flamenco_performance_cfe2193e.jpg': imgRutaFlamenco,
  'roman_ruins_ancient__bb6583ed.jpg': imgRutaRomana,
  'seville_artists_cerv_ac44d679.jpg': imgRutaArtistas,
  'flamenco_tablao_1760287488007.jpg': imgTablaos,
  'teatro_maestranza_se_45f14437.jpg': imgTeatros,
  'seville_festivals_fe_023c1b1d.jpg': imgFestivales,
  'cultural_experiences_24121b88.jpg': imgExperiencias,
  'basilica_macarena_1760287523847.jpg': imgBasilicaMacarena,
  'iglesia_salvador_sev_e5e736c6.jpg': imgSalvador,
  'convento_santa_paula_37a86f4a.jpg': imgSantaPaula,
  'san_luis_franceses_c_88cd7e2f.jpg': imgSanLuis,
  'walking_tour_guide_s_95b1b7ca.jpg': imgToursPie,
  'bicycle_tour_bike_se_04fd5384.jpg': imgToursBici,
  'guadalquivir_river_c_7fa9aeba.jpg': imgCruceros,
  'tapas_tour_tasting_s_8201f2db.jpg': imgToursTapas,
  'special_themed_tours_b434fc10.jpg': imgToursEspeciales,
  'metropol_parasol_set_8cd25218.jpg': imgSetas,
  'plaza_españa_seville_991d599b.jpg': imgPlazaEspana,
  'puente_alamillo_brid_e7b05fc3.jpg': imgAlamillo,
  'ramon_sanchez_pizjua_4adb6587.jpg': imgEstadios,
  'traditional_spanish__d3ec19eb.jpg': imgMercados,
  'cooking_class_worksh_7e4edbf3.jpg': imgTalleres,
  'jerez_wine_cellar_bo_2687fb83.jpg': imgBodegas,
};

// Helper function to get image from photo path
const getImage = (photoPath?: string) => {
  if (!photoPath) return undefined;
  const filename = photoPath.split('/').pop() || '';
  return imageMap[filename];
};

// Helper function to get price indicator
const getPriceIndicator = (priceLevel?: 'low' | 'medium' | 'high') => {
  switch (priceLevel) {
    case 'low':
      return '€';
    case 'medium':
      return '€€';
    case 'high':
      return '€€€';
    default:
      return '';
  }
};

function VisitCard({ visitData, visitInfo, index, categoryId, apartment, lang, t }: { visitData: Visit; visitInfo: any; index: number; categoryId: string; apartment: string; lang: string; t: any }) {
  // Solo lugares concretos (con enlace a Maps); las categorías genéricas no se consultan
  const live = usePlaceInfo(visitData.mapsUrl ? placeQuery(visitInfo.name, visitData.mapsUrl) : undefined, apartment);
  const distance = live?.walkMinutes ?? (apartment === 'ibarra' ? visitData.distanceIbarra : visitData.distanceQuevedo);
  const image = getImage(visitData.photo) || live?.photo;
  const phone = visitData.phone || live?.phone;
  const mapsUrl = live?.mapsUrl || visitData.mapsUrl;
  const website = visitData.website ? localizeTicketUrl(visitData.website, lang) : live?.website;
  return (
    <Card 
        className={`overflow-hidden ${live?.status === 'CLOSED_PERMANENTLY' ? 'opacity-60' : ''}`}
      data-testid={`visit-item-${categoryId}-${index}`}
    >
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row gap-4 p-4">
          {image && (
            <div className="flex-shrink-0 w-full md:w-48">
              <img 
                src={image} 
                alt={visitInfo.name}
                className="w-full h-48 md:h-full object-cover rounded-md"
                data-testid={`img-visit-${categoryId}-${index}`}
              />
            </div>
          )}
          <div className="flex-1 min-w-0 space-y-3">
            <div>
              <h4 className="font-semibold text-lg text-foreground mb-1" data-testid={`text-visit-name-${categoryId}-${index}`}>
                {visitInfo.name}
              </h4>
              {live && <div className="mb-1.5"><LiveBadges info={live} lang={lang} /></div>}
      <p className="text-sm text-muted-foreground">{visitInfo.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              {visitData.schedule && (
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">{t.tourism.schedule}:</span>
                    <span className="ml-1">{visitData.schedule}</span>
                  </div>
                </div>
              )}
              {visitData.price && (
                <div className="flex items-start gap-2">
                  <Euro className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">{t.tourism.price}:</span>
                    <span className="ml-1 text-emerald-700 font-semibold">{visitData.price}</span>
                  </div>
                </div>
              )}
              {distance && distance > 0 && (
                <div className="flex items-start gap-2">
                  <Navigation className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">{t.tourism.distance}:</span>
                    <span className="ml-1">{distance} min</span>
                  </div>
                </div>
              )}
              {phone && (
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">{t.tourism.phone}:</span>
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className="ml-1 hover:underline">{phone}</a>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2 flex-wrap pt-2">
              {mapsUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(mapsUrl, '_blank', 'noopener,noreferrer')}
                  data-testid={`button-map-visit-${categoryId}-${index}`}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {t.tourism.location}
                </Button>
              )}
              {website && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(website, '_blank', 'noopener,noreferrer')}
                  data-testid={`button-website-visit-${categoryId}-${index}`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Web
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface RestaurantCardProps {
  number?: number;
  anchor?: string;
  restaurant: any;
  index: number;
  category: string;
  t: any;
  apartment: string;
  lang: string;
}

const MENU_LABEL: Record<string, string> = {
  es: 'Ver carta', en: 'See menu', fr: 'Voir la carte', de: 'Speisekarte', it: 'Vedi menù', zh: '查看菜单', pl: 'Zobacz menu', pt: 'Ver cardápio',
};

const RECOMMEND_LABEL: Record<string, string> = {
  es: 'Te recomendamos:',
  en: 'We recommend:',
  fr: 'Nous vous recommandons :',
  de: 'Unsere Empfehlung:',
  it: 'Ti consigliamo:',
  zh: '推荐：',
  pl: 'Polecamy:',
  pt: 'Recomendamos:',
};

function RestaurantCard({ restaurant, index, category, t, apartment, lang, number, anchor }: RestaurantCardProps) {
  const live = usePlaceInfo(placeQuery(restaurant.name, restaurant.mapsUrl), apartment);
  // Dos fotos: el local y su plato típico. La foto propia (aportada o de Wikimedia) manda; si no hay, la de Google en vivo.
  const local = restaurant.localPhoto ?? (live?.photo ? { src: live.photo, credit: '' } : undefined);
  const dishPhoto: string | undefined = restaurant.photo;
  const phone = live?.phone || restaurant.phone;
  const mapsUrl = live?.mapsUrl || restaurant.mapsUrl;
  const minutes = live?.walkMinutes ?? restaurant.distance;
  const closedForever = live?.status === 'CLOSED_PERMANENTLY';
  const { description, dishes } = restaurantText(restaurant, lang);

  return (
    <Card id={anchor} data-testid={`card-restaurant-${category}-${index}`} className={`overflow-hidden scroll-mt-24 ${closedForever ? 'opacity-60' : ''}`}>
      <div className="flex flex-col sm:flex-row">
        {(local || dishPhoto) && (
          <div className={`w-full h-44 sm:w-40 sm:h-auto flex-shrink-0 grid gap-0.5 ${local && dishPhoto ? 'grid-cols-2 sm:grid-cols-1 sm:grid-rows-2' : ''}`}>
            {local && (
              <div className="relative min-h-0 overflow-hidden">
                <img
                  src={local.src}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => { (e.currentTarget.parentElement as HTMLElement).style.display = 'none'; }}
                />
                {local.credit && (
                  <span className="absolute bottom-0 left-0 right-0 bg-black/45 text-white text-[9px] leading-tight px-1 py-0.5 truncate">{local.credit}</span>
                )}
              </div>
            )}
            {dishPhoto && (
              <div className="min-h-0 overflow-hidden">
                <img src={dishPhoto} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            )}
          </div>
        )}
        <div className="flex-1 p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-base text-foreground leading-tight flex items-start gap-2">{number !== undefined && <span className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">{number}</span>}<span>{restaurant.name}</span></h4>
            <div className="flex flex-col gap-1 items-end flex-shrink-0">
              {restaurant.priceLevel && (
                <span className="text-sm font-semibold text-emerald-700" data-testid={`price-${category}-${index}`}>
                  {getPriceIndicator(restaurant.priceLevel)}
                </span>
              )}
            </div>
          </div>

          <LiveBadges info={live} lang={lang} />

          <p className="text-sm text-muted-foreground">{description}</p>

          {dishes && (
            <p className="text-sm text-emerald-700 font-medium">
              ✨ <span className="font-semibold">{RECOMMEND_LABEL[lang] ?? RECOMMEND_LABEL.en}</span> {dishes}
            </p>
          )}

          <div className="space-y-2 pt-1 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
              <Navigation className="w-4 h-4 flex-shrink-0" />
              <span>{minutes} {t.tourism.distance}</span>
              {live?.address && <span className="truncate">· {live.address}</span>}
              <span className="ml-auto"><GoogleCredit info={live} /></span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(mapsUrl, '_blank')}
                data-testid={`button-map-${category}-${index}`}
              >
                <MapPin className="w-4 h-4 mr-2" />
                {t.tourism.viewMap}
              </Button>
              {restaurant.menuUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(restaurant.menuUrl, '_blank', 'noopener,noreferrer')}
                  data-testid={`button-menu-${category}-${index}`}
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  {MENU_LABEL[lang] ?? MENU_LABEL.en}
                </Button>
              )}
              {restaurant.website && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(restaurant.website, '_blank')}
                  data-testid={`button-website-${category}-${index}`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Web
                </Button>
              )}
              {phone && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(`tel:${phone.replace(/\s/g, '')}`, '_self')}
                  data-testid={`button-phone-${category}-${index}`}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {phone}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}


const REC_UI: Record<string, { near: string; all: string; map: string; hideMap: string; intro: string; allIntro: string; list: string }> = {
  es: { near: 'Cerca del apartamento', all: 'Toda Sevilla', map: 'Ver en el mapa', hideMap: 'Ocultar mapa', intro: 'Nuestros sitios favoritos a pocos minutos a pie.', allIntro: 'Nuestros favoritos en toda la ciudad, por zonas. Los minutos son a pie desde tu apartamento.', list: 'Abrir la lista en Google Maps' },
  en: { near: 'Near the apartment', all: 'All of Seville', map: 'Show on map', hideMap: 'Hide map', intro: 'Our favourite places a few minutes’ walk away.', allIntro: 'Our favourites across the city, by area. Minutes are walking time from your apartment.', list: 'Open the list in Google Maps' },
  fr: { near: 'Près de l’appartement', all: 'Tout Séville', map: 'Voir sur la carte', hideMap: 'Masquer la carte', intro: 'Nos adresses préférées à quelques minutes à pied.', allIntro: 'Nos favoris dans toute la ville, par quartier. Les minutes sont à pied depuis l’appartement.', list: 'Ouvrir la liste dans Google Maps' },
  de: { near: 'In der Nähe', all: 'Ganz Sevilla', map: 'Auf der Karte', hideMap: 'Karte ausblenden', intro: 'Unsere Lieblingsorte, wenige Gehminuten entfernt.', allIntro: 'Unsere Favoriten in der ganzen Stadt, nach Vierteln. Minuten zu Fuß ab deiner Wohnung.', list: 'Liste in Google Maps öffnen' },
  it: { near: 'Vicino all’appartamento', all: 'Tutta Siviglia', map: 'Vedi sulla mappa', hideMap: 'Nascondi mappa', intro: 'I nostri posti preferiti a pochi minuti a piedi.', allIntro: 'I nostri preferiti in tutta la città, per zone. I minuti sono a piedi dal tuo appartamento.', list: 'Apri la lista in Google Maps' },
  zh: { near: '公寓附近', all: '整个塞维利亚', map: '在地图上查看', hideMap: '隐藏地图', intro: '步行几分钟可到的我们的最爱。', allIntro: '我们在全城的最爱，按区域划分。时间为从公寓步行的分钟数。', list: '在 Google 地图中打开列表' },
  pl: { near: 'Blisko apartamentu', all: 'Cała Sewilla', map: 'Pokaż na mapie', hideMap: 'Ukryj mapę', intro: 'Nasze ulubione miejsca kilka minut pieszo stąd.', allIntro: 'Nasze ulubione miejsca w całym mieście, według dzielnic. Minuty to czas dojścia pieszo od apartamentu.', list: 'Otwórz listę w Google Maps' },
  pt: { near: 'Perto do apartamento', all: 'Toda Sevilha', map: 'Ver no mapa', hideMap: 'Ocultar mapa', intro: 'Os nossos lugares favoritos a poucos minutos a pé.', allIntro: 'Os nossos favoritos por toda a cidade, por zona. Os minutos são o tempo a pé desde o seu apartamento.', list: 'Abrir a lista no Google Maps' },
};

function RecSection({ value, icon, title, places, category, t, apartment, lang }: {
  value: string; icon: ReactNode; title: string; places: Restaurant[]; category: string; t: any; apartment: Apartment; lang: Language;
}) {
  const ui = REC_UI[lang] ?? REC_UI.en;
  const [showMap, setShowMap] = useState(false);
  const goTo = (k: number) => document.getElementById(`rec-${value}-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <AccordionItem value={value} className="border rounded-xl px-4 sm:px-6 bg-card shadow-sm">
      <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${value}`}>
        <div className="flex items-center gap-2 text-left">
          {icon}
          <h3 className="text-xl font-semibold text-foreground">{title}</h3>
          <Badge variant="secondary">{places.length}</Badge>
        </div>
      </AccordionTrigger>
      <AccordionContent className="space-y-4 pt-4">
        <Button type="button" variant={showMap ? 'secondary' : 'outline'} className="w-full" onClick={() => setShowMap((v) => !v)} aria-expanded={showMap} data-testid={`button-map-${value}`}>
          <MapPinned className="w-4 h-4 mr-2" aria-hidden="true" />{showMap ? ui.hideMap : ui.map}
        </Button>
        {showMap && (
          <Suspense fallback={<div className="h-[300px] rounded-2xl bg-muted flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" /></div>}>
            <PlacesMap places={places} apartment={apartment} lang={lang} onSelect={goTo} />
          </Suspense>
        )}
        {places.map((restaurant, index) => (
          <RestaurantCard key={`${value}-${restaurant.id}`} anchor={`rec-${value}-${index}`} number={index + 1} restaurant={restaurant} index={index} category={category} t={t} apartment={apartment} lang={lang} />
        ))}
      </AccordionContent>
    </AccordionItem>
  );
}

const ZONE_ICON: Record<SevillaZone, ReactNode> = {
  breakfast: <Sunrise className="w-5 h-5 text-primary" />,
  triana: <MapPin className="w-5 h-5 text-primary" />,
  alameda: <MapPin className="w-5 h-5 text-primary" />,
  centro: <MapPin className="w-5 h-5 text-primary" />,
  arenal: <MapPin className="w-5 h-5 text-primary" />,
  santacruz: <MapPin className="w-5 h-5 text-primary" />,
};

interface TourismPageProps {
  onBack: () => void;
  onHome: () => void;
  apartment: Apartment;
  t: any;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function TourismPage({ onBack, onHome, apartment, t, currentLanguage, onLanguageChange }: TourismPageProps) {
  // ?tab=visits|barrio|restaurants|activities (enlaces desde el buscador)
  const [activeTab, setActiveTab] = useState(() => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    return tab && ['restaurants', 'visits', 'tips', 'barrio', 'activities', 'itinerary'].includes(tab) ? tab : 'restaurants';
  });
  const [, setLocation] = useLocation();
  const [recScope, setRecScope] = useState<'near' | 'all'>(() => (new URLSearchParams(window.location.search).get('zona') === 'sevilla' ? 'all' : 'near'));
  const recUi = REC_UI[currentLanguage] ?? REC_UI.en;

  const restaurants = apartment === 'ibarra' ? ibarraRestaurants : quevedoRestaurants;
  const fastFood = apartment === 'ibarra' ? ibarraFastFood : quevedoFastFood;
  const apartmentCoords = apartment === 'ibarra'
    ? '37.3889,-5.9885'
    : '37.3954,-5.9930';
  const apartmentBgUrl = apartment === 'ibarra' ? ibarraImageUrl : quevedoImageUrl;
  const apartmentName = apartment === 'ibarra' ? 'Capricho de Ibarra' : 'Capricho de Quevedo';

  return (
    <div className="min-h-screen bg-background relative">
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-[0.12] pointer-events-none"
        style={{ backgroundImage: `url(${apartmentBgUrl})` }}
      />
      <div className="hidden sm:flex fixed inset-0 items-center justify-center pointer-events-none opacity-5">
        <p className="text-9xl font-bold text-foreground transform -rotate-45">
          {apartmentName}
        </p>
      </div>
      <PageHeader 
        onBack={onBack} 
        onHome={onHome} 
        title={t.tourism.title}
        currentLanguage={currentLanguage}
        onLanguageChange={onLanguageChange}
        changeLanguageLabel={t.common.changeLanguage}
        apartment={apartment}
        apartmentLabel={apartment === 'ibarra' ? t.apartment.ibarra : t.apartment.quevedo}
      />

      <div className="relative z-10 max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        <PersonalPicks apartment={apartment} lang={currentLanguage} />
        <div className="grid grid-cols-6 sm:flex gap-1.5 sm:gap-2 p-1.5 bg-white/90 border border-border shadow-sm rounded-xl">
          <Button
            variant={activeTab === 'restaurants' ? 'default' : 'ghost'}
            className="col-span-2 sm:col-auto w-full sm:flex-1 h-auto min-h-[4.5rem] sm:min-h-12 flex-col sm:flex-row gap-1.5 sm:gap-2 py-2.5 px-1 text-xs sm:text-sm whitespace-normal leading-tight text-center justify-center rounded-lg"
            onClick={() => setActiveTab('restaurants')}
            data-testid="tab-restaurants"
          >
            <UtensilsCrossed className="!w-8 !h-8 sm:!w-6 sm:!h-6 shrink-0" />
            {t.tourism.restaurants}
          </Button>
          <Button
            variant={activeTab === 'visits' ? 'default' : 'ghost'}
            className="col-span-2 sm:col-auto w-full sm:flex-1 h-auto min-h-[4.5rem] sm:min-h-12 flex-col sm:flex-row gap-1.5 sm:gap-2 py-2.5 px-1 text-xs sm:text-sm whitespace-normal leading-tight text-center justify-center rounded-lg"
            onClick={() => setActiveTab('visits')}
            data-testid="tab-visits"
          >
            <Landmark className="!w-8 !h-8 sm:!w-6 sm:!h-6 shrink-0" />
            {t.tourism.visits}
          </Button>
          <Button
            variant={activeTab === 'tips' ? 'default' : 'ghost'}
            className="col-span-2 sm:col-auto w-full sm:flex-1 h-auto min-h-[4.5rem] sm:min-h-12 flex-col sm:flex-row gap-1.5 sm:gap-2 py-2.5 px-1 text-xs sm:text-sm whitespace-normal leading-tight text-center justify-center rounded-lg"
            onClick={() => setActiveTab('tips')}
            data-testid="tab-tips"
          >
            <Lightbulb className="!w-8 !h-8 sm:!w-6 sm:!h-6 shrink-0" />
            {TIPS_TAB[currentLanguage] ?? TIPS_TAB.en}
          </Button>
          <Button
            variant={activeTab === 'barrio' ? 'default' : 'ghost'}
            className="col-span-2 sm:col-auto w-full sm:flex-1 h-auto min-h-[4.5rem] sm:min-h-12 flex-col sm:flex-row gap-1.5 sm:gap-2 py-2.5 px-1 text-xs sm:text-sm whitespace-normal leading-tight text-center justify-center rounded-lg"
            onClick={() => setActiveTab('barrio')}
            data-testid="tab-barrio"
          >
            <Store className="!w-8 !h-8 sm:!w-6 sm:!h-6 shrink-0" />
            {(BARRIO[currentLanguage] || BARRIO.en).tab}
          </Button>
          <Button
            variant={activeTab === 'itinerary' ? 'default' : 'ghost'}
            className="col-span-2 sm:col-auto w-full sm:flex-1 h-auto min-h-[4.5rem] sm:min-h-12 flex-col sm:flex-row gap-1.5 sm:gap-2 py-2.5 px-1 text-xs sm:text-sm whitespace-normal leading-tight text-center justify-center rounded-lg"
            onClick={() => setActiveTab('itinerary')}
            data-testid="tab-itinerary"
          >
            <Route className="!w-8 !h-8 sm:!w-6 sm:!h-6 shrink-0" />
            {(ITINERARY_UI[currentLanguage] || ITINERARY_UI.en).tab}
          </Button>
          <Button
            variant={activeTab === 'activities' ? 'default' : 'ghost'}
            className="col-span-2 sm:col-auto w-full sm:flex-1 h-auto min-h-[4.5rem] sm:min-h-12 flex-col sm:flex-row gap-1.5 sm:gap-2 py-2.5 px-1 text-xs sm:text-sm whitespace-normal leading-tight text-center justify-center rounded-lg"
            onClick={() => setActiveTab('activities')}
            data-testid="tab-activities"
          >
            <Ticket className="!w-8 !h-8 sm:!w-6 sm:!h-6 shrink-0" />
            {t.tourism.activities}
          </Button>
          </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <div className="hidden">
            <TabsList>
              <TabsTrigger value="activities">Activities</TabsTrigger>
              <TabsTrigger value="barrio">Barrio</TabsTrigger>
              <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
              <TabsTrigger value="visits">Visits</TabsTrigger>
              <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
              <TabsTrigger value="tips">Tips</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="activities" className="mt-6">
            <Card>
              <CardContent className="p-0">
                <div className="w-full">
                  <iframe
                    className="w-full rounded-lg"
                    frameBorder="0"
                    scrolling="yes"
                    src={`https://www.civitatis.com/widget-activities/?agencyId=40972&agencyUserId=44118&display=cosy&cant=6&lang=${currentLanguage === 'zh' || currentLanguage === 'pl' ? 'en' : currentLanguage}&currency=EUR&destination=57&transfer=0&cmp=Widget_Sevilla_ES&width=100%&height=700px&hideButton=0&centerContent=1&typeSelection=all&color=325bdf&typography=Montserrat&removeBackground=1&showShadow=1&roundedButtons=1`}
                    loading="lazy"
                    title="Civitatis"
                    style={{ minHeight: '700px', maxWidth: '100%', height: '700px' }}
                    data-testid="iframe-civitatis"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="itinerary" className="mt-4">
            <Itineraries
              apartment={apartment}
              lang={currentLanguage}
              onSeeVisit={() => { setActiveTab('visits'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />
          </TabsContent>

          <TabsContent value="tips" className="mt-4">
            <LocalTips apartment={apartment} lang={currentLanguage} />
          </TabsContent>

          <TabsContent value="barrio" className="mt-4">
            <BarrioPanel apartment={apartment} lang={currentLanguage} />
          </TabsContent>

          <TabsContent value="restaurants" className="mt-4 space-y-4">
            <div className="rounded-xl bg-white/95 dark:bg-card border border-border p-1.5 grid grid-cols-2 gap-1.5 shadow-sm" role="radiogroup" aria-label={t.tourism.restaurants}>
              <button type="button" role="radio" aria-checked={recScope === 'near'} onClick={() => setRecScope('near')} data-testid="rec-scope-near"
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-sm font-semibold ${recScope === 'near' ? 'bg-primary text-primary-foreground shadow' : 'text-foreground'}`}>
                <Home className="w-4 h-4 shrink-0" aria-hidden="true" />{recUi.near}
              </button>
              <button type="button" role="radio" aria-checked={recScope === 'all'} onClick={() => setRecScope('all')} data-testid="rec-scope-all"
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-sm font-semibold ${recScope === 'all' ? 'bg-primary text-primary-foreground shadow' : 'text-foreground'}`}>
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />{recUi.all}
              </button>
            </div>
            <p className="text-sm text-muted-foreground px-1">{recScope === 'near' ? recUi.intro : recUi.allIntro}</p>

            {recScope === 'near' ? (
            <Accordion type="multiple" className="space-y-4" key="near">
              <RecSection value="breakfast" icon={<Coffee className="w-5 h-5 text-primary" />} title={t.tourism.breakfast} places={restaurants.filter(r => r.category === 'breakfast')} category="breakfast" t={t} apartment={apartment} lang={currentLanguage} />
              <RecSection value="lunch" icon={<UtensilsCrossed className="w-5 h-5 text-primary" />} title={t.tourism.lunch} places={restaurants.filter(r => r.category === 'lunch')} category="lunch" t={t} apartment={apartment} lang={currentLanguage} />
              <RecSection value="cafeterias" icon={<CupSoda className="w-5 h-5 text-primary" />} title={t.tourism.cafeterias} places={restaurants.filter(r => r.category === 'cafeterias')} category="cafes" t={t} apartment={apartment} lang={currentLanguage} />
              <RecSection value="dinner" icon={<Moon className="w-5 h-5 text-primary" />} title={t.tourism.dinner} places={restaurants.filter(r => r.category === 'dinner')} category="dinner" t={t} apartment={apartment} lang={currentLanguage} />

              {/* Comida rápida cerca del apartamento */}
              <AccordionItem value="fastfood" className="border rounded-xl px-4 sm:px-6 bg-card shadow-sm">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-fastfood">
                  <div className="flex items-center gap-2">
                    <Sandwich className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">{t.tourism.fastFood}</h3>
                    <Badge variant="secondary">{fastFood.length}</Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">{fastFoodLabels(currentLanguage).intro}</p>
                  {fastFood.map((place) => (
                    <FastFoodCard key={place.id} place={place} lang={currentLanguage} origin={apartmentCoords} apartment={apartment} />
                  ))}
                  <p className="text-[11px] text-muted-foreground text-center">{fastFoodLabels(currentLanguage).prices}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            ) : (
            <Accordion type="multiple" className="space-y-4" key="all">
              {(Object.keys(SEVILLA_LISTS) as SevillaZone[]).map((zone) => (
                <RecSection key={zone} value={`sev-${zone}`} icon={ZONE_ICON[zone]} title={ZONE_LABEL[zone][currentLanguage] ?? ZONE_LABEL[zone].es} places={sevillaRestaurants[apartment][zone]} category={`sev-${zone}`} t={t} apartment={apartment} lang={currentLanguage} />
              ))}
              <Button variant="outline" className="w-full" onClick={() => window.open('https://maps.app.goo.gl/NQBkc5KAE75QbwPi8', '_blank', 'noopener,noreferrer')} data-testid="button-google-list">
                <MapIcon className="w-4 h-4 mr-2" aria-hidden="true" />{recUi.list}
              </Button>
            </Accordion>
            )}
          </TabsContent>

          <TabsContent value="visits" className="mt-4 space-y-4">
            <button
              type="button"
              onClick={() => setLocation('/audioguias')}
              className="w-full flex items-center gap-3 rounded-xl bg-primary text-primary-foreground px-4 py-3 text-left shadow-sm hover:bg-primary/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
              data-testid="button-audioguias"
            >
              <Headphones className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-bold leading-tight">{(AUDIO_UI[currentLanguage] || AUDIO_UI.en).sectionTitle}</span>
                <span className="block text-xs opacity-90">{(AUDIO_UI[currentLanguage] || AUDIO_UI.en).menuDesc}</span>
              </span>
            </button>
            <TicketsAndWalks lang={currentLanguage} />
            <Accordion type="multiple" className="space-y-4">
              {visitCategoryIds.map((categoryId) => {
                const visitsInCategory = visitDetails.filter(v => v.category === categoryId);
                
                return (
                  <AccordionItem key={categoryId} value={categoryId} className="border rounded-xl px-4 sm:px-6 bg-card shadow-sm">
                    <AccordionTrigger className="hover:no-underline" data-testid={`accordion-visit-${categoryId}`}>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {t.tourism.visitCategories[categoryId]}
                        </h3>
                        <Badge variant="secondary">{visitsInCategory.length}</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-4">
                      {visitsInCategory.map((visitData, index) => {
                        const visitInfo = t.tourism.visitItems[visitData.id];
                        if (!visitInfo) return null;
                        return (
                          <VisitCard key={visitData.id} visitData={visitData} visitInfo={visitInfo} index={index} categoryId={categoryId} apartment={apartment} lang={currentLanguage} t={t} />
                        );
                      })}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
