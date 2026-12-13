<?php
// Servidor MCP mínimo (transporte Streamable HTTP, sin estado y de solo lectura)
// para https://jgonzalez.grupoitech.com/mcp
// Herramientas: obtener_contacto, listar_servicios.

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
    // Este servidor no ofrece stream SSE por GET.
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Usa POST con JSON-RPC 2.0. Ver /.well-known/mcp/server-card.json']);
    exit;
}

const PROTOCOLOS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

$CONTACTO = [
    'nombre' => 'José González Camacho',
    'cargo' => 'CEO de GrupoITECH',
    'telefono' => '+34627355297',
    'whatsapp' => 'https://wa.me/34627355297',
    'email' => 'jgonzalez@grupoitech.com',
    'web' => 'https://jgonzalez.grupoitech.com/',
    'empresa' => [
        'nombre' => 'GrupoITECH',
        'web' => 'https://grupoitech.com/',
        'direccion' => 'C/ Mercurio, 1 - Local, 14014 Córdoba (España)',
        'telefono' => '+34957437919',
    ],
];

$SERVICIOS = [
    ['nombre' => 'Venta y reparación de ordenadores', 'descripcion' => 'Ordenadores y portátiles nuevos y reacondicionados. Diagnóstico, reparación y puesta a punto.'],
    ['nombre' => 'Venta y alquiler de TPVs', 'descripcion' => 'Terminales punto de venta para comercio y hostelería, con instalación, soporte y mantenimiento.'],
    ['nombre' => 'Instalación de redes', 'descripcion' => 'Redes cableadas y WiFi estables y seguras para tu negocio o tu hogar.'],
    ['nombre' => 'Alarmas y videovigilancia', 'descripcion' => 'Instalación de alarmas sin cuotas y cámaras con acceso desde el móvil.'],
];

$HERRAMIENTAS = [
    [
        'name' => 'obtener_contacto',
        'title' => 'Datos de contacto',
        'description' => 'Devuelve los datos de contacto de José González Camacho, CEO de GrupoITECH (teléfono, WhatsApp, email y dirección de la empresa).',
        'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
        'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
    [
        'name' => 'listar_servicios',
        'title' => 'Servicios',
        'description' => 'Lista los servicios que ofrece José González Camacho / GrupoITECH: ordenadores, TPV, redes, alarmas y videovigilancia.',
        'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
        'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
    ],
];

function respuesta($id, $result) { return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]; }
function error_rpc($id, $code, $msg) { return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $msg]]; }
function texto($datos) {
    return ['content' => [['type' => 'text', 'text' => json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)]], 'isError' => false];
}

function atender($msg) {
    global $CONTACTO, $SERVICIOS, $HERRAMIENTAS;
    if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0' || !isset($msg['method'])) {
        return error_rpc($msg['id'] ?? null, -32600, 'Petición no válida');
    }
    $id = $msg['id'] ?? null;
    $esNotificacion = !array_key_exists('id', $msg);
    $params = $msg['params'] ?? [];

    switch ($msg['method']) {
        case 'initialize':
            $pedido = $params['protocolVersion'] ?? PROTOCOLOS[0];
            return respuesta($id, [
                'protocolVersion' => in_array($pedido, PROTOCOLOS, true) ? $pedido : PROTOCOLOS[0],
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => ['name' => 'jgonzalez-grupoitech', 'title' => 'José González Camacho | GrupoITECH', 'version' => '1.0.0'],
                'instructions' => 'Información pública de José González Camacho, CEO de GrupoITECH (Córdoba, España): contacto y servicios. Solo lectura.',
            ]);
        case 'ping':
            return respuesta($id, new stdClass());
        case 'tools/list':
            return respuesta($id, ['tools' => $HERRAMIENTAS]);
        case 'tools/call':
            switch ($params['name'] ?? '') {
                case 'obtener_contacto': return respuesta($id, texto($CONTACTO));
                case 'listar_servicios': return respuesta($id, texto($SERVICIOS));
                default: return error_rpc($id, -32602, 'Herramienta desconocida');
            }
        default:
            if ($esNotificacion) return null; // p. ej. notifications/initialized
            return error_rpc($id, -32601, 'Método no encontrado');
    }
}

$entrada = json_decode(file_get_contents('php://input'), true);
if ($entrada === null) {
    header('Content-Type: application/json');
    echo json_encode(error_rpc(null, -32700, 'JSON no válido'));
    exit;
}

$lote = is_array($entrada) && array_keys($entrada) === range(0, count($entrada) - 1);
$salidas = array_values(array_filter(array_map('atender', $lote ? $entrada : [$entrada]), fn($r) => $r !== null));

if (!$salidas) { http_response_code(202); exit; }
header('Content-Type: application/json; charset=utf-8');
echo json_encode($lote ? $salidas : $salidas[0], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
