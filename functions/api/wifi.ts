// GET /api/wifi?apartment=ibarra|quevedo
// SOLO PARA LA TRANSICIÓN: da el wifi a los huéspedes cuyo enlace es anterior a la clave (?acceso=).
// No comprueba quién pregunta: solo vale para las claves actuales, hasta que se cambien.
// Al cambiar las claves del wifi: quitar WIFI y contestar siempre 410 (así los móviles olvidan la clave vieja).
// No poner nunca aquí las claves nuevas
// (van cifradas con scripts/huespedes/sellar-wifi.mjs).
const WIFI: Record<string, { ssid: string; password: string }> = {
  ibarra: { ssid: 'REDWIFI_DCCZ', password: 'SCAZ94sb7xQNNGPd' },
  quevedo: { ssid: 'REDWIFI_uSGd', password: 'TtdzDQ9DR4DcRkES' },
};

export async function onRequestGet({ request }: { request: Request }) {
  const wifi = WIFI[new URL(request.url).searchParams.get('apartment') ?? ''];
  return new Response(JSON.stringify(wifi ?? { error: 'bad-request' }), {
    status: wifi ? 200 : 400,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
