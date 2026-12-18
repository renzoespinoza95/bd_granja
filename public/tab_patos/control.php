<?php
/**
 * Controlador y endpoints FlightPHP + MeekroDB2 + Mustache para CYBER//PATO (Muscovy 70d)
 */

if (!function_exists('patos_init_db')) {
    function patos_init_db(): void
    {
        global $host, $username, $user, $password, $dbname, $db_name;

        if (!class_exists('DB')) {
            $mdbFile = dirname(__DIR__, 2) . '/inc/meekrodb.2.3.class.php';
            if (is_file($mdbFile)) {
                require_once $mdbFile;
            }
        }

        if (empty(DB::$dbName)) {
            $cfgFile = dirname(__DIR__, 2) . '/inc/config.inc.php';
            if (is_file($cfgFile)) {
                require_once $cfgFile;
            }
            if (!empty($host)) {
                DB::$host = $host;
            }
            if (!empty($username)) {
                DB::$user = $username;
            } elseif (!empty($user)) {
                DB::$user = $user;
            }
            if (isset($password)) {
                DB::$password = $password;
            }
            if (!empty($dbname)) {
                DB::$dbName = $dbname;
            } elseif (!empty($db_name)) {
                DB::$dbName = $db_name;
            }
        }

        DB::$encoding = 'utf8mb4';
        DB::$error_handler = false;
        DB::$throw_exception_on_error = true;
        DB::$nonsql_error_handler = null;
        DB::$throw_exception_on_nonsql_error = true;
    }

    function patos_json_response(array $payload, int $status = 200): void
    {
        if (class_exists('Flight')) {
            Flight::json($payload, $status);
            return;
        }
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE);
        exit;
    }

    function patos_get_request_data(): array
    {
        if (class_exists('Flight')) {
            $data = Flight::request()->data->getData();
            if (!empty($data)) {
                return is_array($data) ? $data : (array) $data;
            }
        }
        $raw = file_get_contents('php://input');
        if ($raw !== false && trim($raw) !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }
        return $_POST;
    }

    function patos_table_exists(string $table): bool
    {
        static $tables = null;
        if ($tables === null) {
            $tables = DB::tableList();
        }
        return in_array($table, $tables, true);
    }

    function patos_get_columns(string $table): array
    {
        static $cache = [];
        if (isset($cache[$table])) {
            return $cache[$table];
        }
        if (!patos_table_exists($table)) {
            $cache[$table] = [];
            return [];
        }
        $cols = DB::columnList($table);
        $cache[$table] = is_array($cols) ? array_flip($cols) : [];
        return $cache[$table];
    }

    function patos_pick_col(array $cols, array $candidates): ?string
    {
        foreach ($candidates as $cand) {
            if (isset($cols[$cand])) {
                return $cand;
            }
        }
        return null;
    }

    function patos_fetch_negocios(): array
    {
        if (!patos_table_exists('reg_neg')) {
            return [];
        }

        $cols = patos_get_columns('reg_neg');
        $whereBorrado = isset($cols['borrado_el']) ? 'WHERE `borrado_el` IS NULL' : '';

        $rows = DB::query(
            "SELECT `neg_id`, `cod_neg`, `nombre`, `slug`, `is_activo`
             FROM `reg_neg`
             {$whereBorrado}
             ORDER BY `nombre` ASC, `neg_id` ASC"
        );

        $negocios = [];
        foreach ($rows as $r) {
            $negId = (int) $r['neg_id'];
            $nombre = trim((string) ($r['nombre'] ?? ''));
            $negocios[] = [
                'neg_id'    => $negId,
                'cod_neg'   => !empty($r['cod_neg']) ? (string) $r['cod_neg'] : '',
                'nombre'    => $nombre !== '' ? $nombre : ('Negocio #' . $negId),
                'slug'      => !empty($r['slug']) ? (string) $r['slug'] : '',
                'is_activo' => isset($r['is_activo']) ? (int) $r['is_activo'] : 1,
            ];
        }

        return $negocios;
    }

    function patos_neg_id(array $data = [], array $negocios = []): int
    {
        global $neg_id;

        $candidato = 0;
        if (isset($data['neg_id']) && is_numeric($data['neg_id']) && (int) $data['neg_id'] > 0) {
            $candidato = (int) $data['neg_id'];
        } elseif (isset($_REQUEST['neg_id']) && is_numeric($_REQUEST['neg_id']) && (int) $_REQUEST['neg_id'] > 0) {
            $candidato = (int) $_REQUEST['neg_id'];
        } elseif (isset($data['empresa_id']) && is_numeric($data['empresa_id']) && (int) $data['empresa_id'] > 0) {
            $candidato = (int) $data['empresa_id'];
        } elseif (isset($_REQUEST['empresa_id']) && is_numeric($_REQUEST['empresa_id']) && (int) $_REQUEST['empresa_id'] > 0) {
            $candidato = (int) $_REQUEST['empresa_id'];
        } elseif (session_status() === PHP_SESSION_ACTIVE && !empty($_SESSION['neg_id']) && is_numeric($_SESSION['neg_id'])) {
            $candidato = (int) $_SESSION['neg_id'];
        } elseif (!empty($neg_id) && is_numeric($neg_id)) {
            $candidato = (int) $neg_id;
        }

        if (!empty($negocios)) {
            $idsValidos = array_column($negocios, 'neg_id');
            if ($candidato > 0 && in_array($candidato, $idsValidos, true)) {
                return $candidato;
            }
            return (int) $negocios[0]['neg_id'];
        }

        return $candidato > 0 ? $candidato : 1;
    }

    function patos_fetch_lote_activo(int $negId): ?array
    {
        $cols = patos_get_columns('gra_lote');
        if (empty($cols)) {
            return null;
        }

        $colId  = patos_pick_col($cols, ['lote_id', 'id', 'gra_lote_id']) ?? array_key_first($cols);
        $colNeg = patos_pick_col($cols, ['neg_id', 'empresa_id']);

        $whereEspecie = isset($cols['especie']) ? "AND `especie` = 'PATO'" : "AND `codigo` LIKE 'PATO-%'";

        $row = null;
        if ($colNeg && isset($cols['estado'])) {
            $row = DB::queryFirstRow(
                "SELECT * FROM `gra_lote`
                 WHERE `{$colNeg}` = %i {$whereEspecie} AND `estado` IN ('CRIANZA', 'ACTIVO')
                 ORDER BY `{$colId}` DESC LIMIT 1",
                $negId
            );
            if (!$row) {
                $row = DB::queryFirstRow(
                    "SELECT * FROM `gra_lote`
                     WHERE `{$colNeg}` = %i {$whereEspecie} AND `estado` <> 'ANULADO'
                     ORDER BY `{$colId}` DESC LIMIT 1",
                    $negId
                );
            }
        } elseif ($colNeg) {
            $row = DB::queryFirstRow(
                "SELECT * FROM `gra_lote` WHERE `{$colNeg}` = %i {$whereEspecie} ORDER BY `{$colId}` DESC LIMIT 1",
                $negId
            );
        }

        if (!$row) {
            return null;
        }

        $colAves   = patos_pick_col($cols, ['cantidad_aves', 'aves_iniciales', 'aves']);
        $colDias   = patos_pick_col($cols, ['dias_objetivo', 'dias']);
        $colMort   = patos_pick_col($cols, ['mortalidad_pct', 'mortalidad_esperada', 'mortalidad']);
        $colGan    = patos_pick_col($cols, ['ganancia_pct', 'margen_ganancia', 'ganancia']);
        $colMo     = patos_pick_col($cols, ['mano_obra_activa', 'mano_obra']);
        $colFrio   = patos_pick_col($cols, ['clima_frio']);
        $colCodigo = patos_pick_col($cols, ['codigo', 'nombre']);

        $fechaVal = '';
        if (!empty($row['fecha_inicio'])) {
            $fechaVal = substr((string) $row['fecha_inicio'], 0, 10);
        } elseif (!empty($row['fecha_ingreso'])) {
            $fechaVal = substr((string) $row['fecha_ingreso'], 0, 10);
        } else {
            $fechaVal = date('Y-m-d');
        }

        $avesVal = 20;
        if (!empty($row['cantidad_aves']) && (int) $row['cantidad_aves'] > 0) {
            $avesVal = (int) $row['cantidad_aves'];
        } elseif (!empty($row['aves_iniciales']) && (int) $row['aves_iniciales'] > 0) {
            $avesVal = (int) $row['aves_iniciales'];
        } elseif ($colAves && isset($row[$colAves])) {
            $avesVal = max(1, (int) $row[$colAves]);
        }

        $idVal = ($colId && isset($row[$colId])) ? (int) $row[$colId] : 0;
        $sx = !empty($row['sexo']) ? strtoupper((string) $row['sexo']) : 'X';
        if (!in_array($sx, ['M', 'H', 'X'], true)) {
            $sx = 'X';
        }

        return [
            'id'           => $idVal,
            'neg_id'       => $negId,
            'codigo'       => $colCodigo && !empty($row[$colCodigo]) ? (string) $row[$colCodigo] : ('PATO-' . ($idVal ?: 1)),
            'fecha_inicio' => $fechaVal,
            'aves'         => $avesVal,
            'sexo'         => $sx,
            'dias'         => $colDias ? (int) $row[$colDias] : 70,
            'mort'         => $colMort ? (float) $row[$colMort] : 2.5,
            'ganancia'     => $colGan ? (float) $row[$colGan] : 25.0,
            'manoObra'     => $colMo ? ((int) $row[$colMo] === 1) : false,
            'climaFrio'    => $colFrio ? ((int) $row[$colFrio] === 1) : false,
        ];
    }

    function patos_fetch_insumos(int $negId): array
    {
        $tableProd = patos_table_exists('pos_product') ? 'pos_product' : (patos_table_exists('productos') ? 'productos' : null);
        if (!$tableProd) {
            return [];
        }

        $cols = patos_get_columns($tableProd);
        $colId     = patos_pick_col($cols, ['product_id', 'id', 'producto_id']) ?? array_key_first($cols);
        $colNeg    = patos_pick_col($cols, ['neg_id', 'empresa_id']);
        $colCod    = patos_pick_col($cols, ['cod_producto', 'codigo', 'cod']);
        $colNombre = patos_pick_col($cols, ['name', 'nombre', 'descripcion']);
        $colTipo   = patos_pick_col($cols, ['tipo_producto', 'tipo', 'categoria']);
        $colPrecio = patos_pick_col($cols, ['price', 'precio', 'precio_compra', 'precio_venta']);

        if (!$colCod || !$colNombre) {
            return [];
        }

        $hasRegla  = patos_table_exists('gra_insumo_regla');
        $rCols     = $hasRegla ? patos_get_columns('gra_insumo_regla') : [];
        $hasPrecio = patos_table_exists('gra_precio');

        $selectParts = ['p.*'];
        $joins = '';

        if ($hasRegla && isset($rCols['product_id']) && $colId) {
            $onNegR = (isset($rCols['neg_id']) && $colNeg) ? "AND r.`neg_id` = p.`{$colNeg}`" : '';
            $joins .= " LEFT JOIN `gra_insumo_regla` r ON r.`product_id` = p.`{$colId}` {$onNegR}";
            $selectParts[] = 'r.`regla` AS r_regla';
            $selectParts[] = 'r.`dia_desde` AS r_d1';
            $selectParts[] = 'r.`dia_hasta` AS r_d2';
            $selectParts[] = 'r.`factor` AS r_factor';
            $selectParts[] = 'r.`contenido` AS r_contenido';
            $selectParts[] = 'r.`unidad_base` AS r_unidad';
        }

        if ($hasPrecio && $colId && $colNeg) {
            $selectParts[] = "(SELECT gp.`precio`
                               FROM `gra_precio` gp
                               WHERE gp.`neg_id` = p.`{$colNeg}`
                                 AND gp.`product_id` = p.`{$colId}`
                                 AND gp.`vigente_desde` <= NOW()
                               ORDER BY gp.`vigente_desde` DESC, gp.`precio_id` DESC
                               LIMIT 1) AS gp_precio";
        }

        $whereParts = ["p.`{$colCod}` LIKE %s"];
        $params = ['PAT-%'];

        if ($colNeg) {
            $whereParts[] = "p.`{$colNeg}` = %i";
            $params[] = $negId;
        }
        if (isset($cols['borrado_el'])) {
            $whereParts[] = 'p.`borrado_el` IS NULL';
        }

        $sql = 'SELECT ' . implode(', ', $selectParts)
             . " FROM `{$tableProd}` p"
             . $joins
             . ' WHERE ' . implode(' AND ', $whereParts)
             . " ORDER BY p.`{$colId}` ASC";

        $rows = DB::query($sql, ...$params);

        $insumos = [];
        foreach ($rows as $r) {
            $cod = (string) $r[$colCod];
            $tipo = $colTipo && !empty($r[$colTipo]) ? (string) $r[$colTipo] : 'INSUMO_GRANJA';
            if ($cod === 'PAT-GALL') {
                $tipo = 'RECUPERO';
            }

            if (isset($r['gp_precio']) && $r['gp_precio'] !== null) {
                $precioVal = (float) $r['gp_precio'];
            } elseif ($colPrecio && isset($r[$colPrecio])) {
                $precioVal = (float) $r[$colPrecio];
            } else {
                $precioVal = 0.0;
            }

            $reglaVal = $r['r_regla'] ?? null;
            $d1Val    = $r['r_d1'] ?? null;
            $d2Val    = $r['r_d2'] ?? null;
            $facVal   = $r['r_factor'] ?? null;
            $contVal  = $r['r_contenido'] ?? 1;
            $uniVal   = $r['r_unidad'] ?? 'und';

            $insumos[] = [
                'id'        => ($colId && isset($r[$colId])) ? (int) $r[$colId] : 0,
                'cod'       => $cod,
                'nombre'    => (string) $r[$colNombre],
                'tipo'      => $tipo,
                'precio'    => round($precioVal, 4),
                'regla'     => ($reglaVal !== null && $reglaVal !== '') ? (string) $reglaVal : null,
                'd1'        => ($d1Val !== null && $d1Val !== '') ? (int) $d1Val : null,
                'd2'        => ($d2Val !== null && $d2Val !== '') ? (int) $d2Val : null,
                'factor'    => ($facVal !== null && $facVal !== '') ? (float) $facVal : null,
                'contenido' => (float) $contVal > 0 ? (float) $contVal : 1,
                'unidad'    => !empty($uniVal) ? (string) $uniVal : 'und',
            ];
        }

        return $insumos;
    }

    function patos_fetch_curva(): ?array
    {
        if (!patos_table_exists('gra_curva')) {
            return null;
        }
        $cols = patos_get_columns('gra_curva');
        if (!isset($cols['especie'], $cols['sexo'], $cols['dia'], $cols['consumo_g'], $cols['peso_g'])) {
            return null;
        }
        $rows = DB::query(
            "SELECT `sexo`, `dia`, `consumo_g`, `peso_g`
             FROM `gra_curva`
             WHERE `especie` = 'PATO'
             ORDER BY `sexo` ASC, `dia` ASC"
        );
        if (empty($rows)) {
            return null;
        }
        $curva = ['M' => [], 'H' => []];
        foreach ($rows as $r) {
            $sx = strtoupper((string) $r['sexo']);
            if (!isset($curva[$sx])) {
                $curva[$sx] = [];
            }
            $curva[$sx][] = [
                'dia'       => (int) $r['dia'],
                'consumo_g' => (float) $r['consumo_g'],
                'peso_g'    => (float) $r['peso_g'],
            ];
        }
        return (!empty($curva['M']) && !empty($curva['H'])) ? $curva : null;
    }

    function patos_build_estado_payload(array $data = []): array
    {
        patos_init_db();
        $negocios = patos_fetch_negocios();
        $negId    = patos_neg_id($data, $negocios);

        return [
            'ok'       => true,
            'neg_id'   => $negId,
            'negocios' => $negocios,
            'lote'     => patos_fetch_lote_activo($negId),
            'insumos'  => patos_fetch_insumos($negId),
            'curva'    => patos_fetch_curva(),
        ];
    }

    function patos_render_index(): void
    {
        global $varhost, $nombre_app, $version;

        $baseHost = isset($varhost) && $varhost !== '' ? rtrim((string) $varhost, '/') : 'http://localhost:84/mis_clientes/bd_granja';
        $base     = $baseHost . '/public/tab_patos';
        $ver      = isset($version) && $version !== '' ? (string) $version : date('Ymd');

        try {
            $estadoInicial = patos_build_estado_payload();
        } catch (Throwable $e) {
            $estadoInicial = [
                'ok'       => false,
                'mensaje'  => $e->getMessage(),
                'neg_id'   => 1,
                'negocios' => [],
                'lote'     => null,
                'insumos'  => [],
                'curva'    => null,
            ];
        }

        $negId = (int) ($estadoInicial['neg_id'] ?? 1);
        $json  = json_encode($estadoInicial, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_INVALID_UTF8_SUBSTITUTE);

        $data = [
            'title'          => 'CYBER-PATOS // Simulador Muscovy 70d',
            'varhost'        => $baseHost,
            'base'           => $base,
            'version'        => $ver,
            'nombre_app'     => $nombre_app ?? 'V65P6G',
            'neg_id'         => $negId,
            'page_data_json' => ($json !== false) ? $json : '{"ok":false}',
        ];

        $archivo = __DIR__ . '/index.html';
        if (!is_file($archivo)) {
            http_response_code(500);
            echo 'No existe la plantilla: ' . $archivo;
            return;
        }

        header('Content-Type: text/html; charset=UTF-8');
        echo (new Mustache)->render(file_get_contents($archivo), $data, []);
    }

    function patos_serve_css(): void
    {
        $cssFile = __DIR__ . '/style.css';
        header('Content-Type: text/css; charset=utf-8');
        if (is_file($cssFile)) {
            readfile($cssFile);
        }
        exit;
    }

    function patos_action_estado(): void
    {
        try {
            patos_json_response(patos_build_estado_payload());
        } catch (Throwable $e) {
            patos_json_response([
                'ok'      => false,
                'mensaje' => $e->getMessage(),
            ], 500);
        }
    }

    function patos_action_guardar_lote(): void
    {
        try {
            patos_init_db();
            $data     = patos_get_request_data();
            $negocios = patos_fetch_negocios();
            $negId    = patos_neg_id($data, $negocios);

            $cols = patos_get_columns('gra_lote');
            if (empty($cols)) {
                throw new RuntimeException('La tabla gra_lote no existe en la base de datos.');
            }

            $colId  = patos_pick_col($cols, ['lote_id', 'id', 'gra_lote_id']) ?? array_key_first($cols);
            $colNeg = patos_pick_col($cols, ['neg_id', 'empresa_id']);

            $loteId = !empty($data['id']) ? (int) $data['id'] : 0;
            if ($loteId > 0 && $colId && $colNeg) {
                $pertenece = DB::queryFirstField(
                    "SELECT `{$colId}` FROM `gra_lote` WHERE `{$colId}` = %i AND `{$colNeg}` = %i LIMIT 1",
                    $loteId,
                    $negId
                );
                if (!$pertenece) {
                    $loteId = 0;
                }
            }

            if ($loteId === 0) {
                $existente = patos_fetch_lote_activo($negId);
                if ($existente) {
                    $loteId = (int) $existente['id'];
                }
            }

            $fechaInicio = !empty($data['fecha_inicio']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) $data['fecha_inicio'])
                ? (string) $data['fecha_inicio']
                : date('Y-m-d');
            $aves      = max(1, (int) ($data['aves'] ?? 20));
            $sxRaw     = isset($data['sexo']) ? strtoupper((string) $data['sexo']) : 'X';
            $sexo      = in_array($sxRaw, ['M', 'H', 'X'], true) ? $sxRaw : 'X';
            $dias      = min(70, max(1, (int) ($data['dias'] ?? 70)));
            $mort      = min(99.9, max(0.0, (float) ($data['mort'] ?? 2.5)));
            $ganancia  = max(0.0, (float) ($data['ganancia'] ?? 25.0));
            $manoObra  = !empty($data['manoObra']) ? 1 : 0;
            $climaFrio = !empty($data['climaFrio']) ? 1 : 0;
            $resumen   = is_array($data['resumen'] ?? null) ? $data['resumen'] : [];

            $campos = [];
            if (isset($cols['neg_id'])) {
                $campos['neg_id'] = $negId;
            }
            if (isset($cols['especie'])) {
                $campos['especie'] = 'PATO';
            }
            if (isset($cols['empresa_id'])) {
                $campos['empresa_id'] = $negId;
            }
            if (isset($cols['fecha_inicio'])) {
                $campos['fecha_inicio'] = $fechaInicio;
            }
            if (isset($cols['fecha_ingreso'])) {
                $campos['fecha_ingreso'] = $fechaInicio;
            }
            if (isset($cols['cantidad_aves'])) {
                $campos['cantidad_aves'] = $aves;
            }
            if (isset($cols['aves_iniciales'])) {
                $campos['aves_iniciales'] = $aves;
            }
            if (isset($cols['sexo'])) {
                $campos['sexo'] = $sexo;
            }
            if (isset($cols['dias_objetivo'])) {
                $campos['dias_objetivo'] = $dias;
            }
            if (isset($cols['mortalidad_pct'])) {
                $campos['mortalidad_pct'] = $mort;
            }
            if (isset($cols['ganancia_pct'])) {
                $campos['ganancia_pct'] = $ganancia;
            }
            if (isset($cols['mano_obra_activa'])) {
                $campos['mano_obra_activa'] = $manoObra;
            }
            if (isset($cols['clima_frio'])) {
                $campos['clima_frio'] = $climaFrio;
            }
            if (isset($cols['costo_total']) && isset($resumen['costoTotal'])) {
                $campos['costo_total'] = round((float) $resumen['costoTotal'], 2);
            }
            if (isset($cols['ingreso_proyectado']) && isset($resumen['ingresoMercado'])) {
                $campos['ingreso_proyectado'] = round((float) $resumen['ingresoMercado'], 2);
            }
            if (isset($cols['utilidad_proyectada']) && isset($resumen['gananciaMercado'])) {
                $campos['utilidad_proyectada'] = round((float) $resumen['gananciaMercado'], 2);
            }
            if (isset($cols['estado'])) {
                $campos['estado'] = 'CRIANZA';
            }

            $codigoGuardado = '';
            if ($loteId > 0 && $colId) {
                DB::update('gra_lote', $campos, "`{$colId}` = %i", $loteId);
                if ($colCodigo = patos_pick_col($cols, ['codigo', 'nombre'])) {
                    $codigoGuardado = (string) DB::queryFirstField(
                        "SELECT `{$colCodigo}` FROM `gra_lote` WHERE `{$colId}` = %i",
                        $loteId
                    );
                }
            } else {
                $codigoGuardado = 'PATO-' . date('Ymd-His');
                if ($colCodigo = patos_pick_col($cols, ['codigo', 'nombre'])) {
                    $campos[$colCodigo] = $codigoGuardado;
                }
                DB::insert('gra_lote', $campos);
                $loteId = (int) DB::insertId();
            }

            patos_json_response([
                'ok'      => true,
                'id'      => $loteId,
                'neg_id'  => $negId,
                'codigo'  => $codigoGuardado !== '' ? $codigoGuardado : ('PATO-' . $loteId),
                'mensaje' => "Lote de patos guardado (Negocio #{$negId})",
            ]);
        } catch (Throwable $e) {
            patos_json_response([
                'ok'      => false,
                'mensaje' => $e->getMessage(),
            ], 500);
        }
    }

    function patos_action_nuevo_lote(): void
    {
        try {
            patos_init_db();
            $data     = patos_get_request_data();
            $negocios = patos_fetch_negocios();
            $negId    = patos_neg_id($data, $negocios);

            $cols = patos_get_columns('gra_lote');
            if (empty($cols)) {
                throw new RuntimeException('La tabla gra_lote no existe en la base de datos.');
            }

            $colNeg = patos_pick_col($cols, ['neg_id', 'empresa_id']);
            $whereEspecie = isset($cols['especie']) ? "AND `especie` = 'PATO'" : "AND `codigo` LIKE 'PATO-%'";

            if (isset($cols['estado'])) {
                if ($colNeg) {
                    DB::query(
                        "UPDATE `gra_lote` SET `estado` = 'CERRADO'
                         WHERE `estado` IN ('CRIANZA', 'ACTIVO') AND `{$colNeg}` = %i {$whereEspecie}",
                        $negId
                    );
                } else {
                    DB::query("UPDATE `gra_lote` SET `estado` = 'CERRADO' WHERE `estado` IN ('CRIANZA', 'ACTIVO') {$whereEspecie}");
                }
            }

            patos_action_guardar_lote();
        } catch (Throwable $e) {
            patos_json_response([
                'ok'      => false,
                'mensaje' => $e->getMessage(),
            ], 500);
        }
    }

    function patos_action_guardar_insumos(): void
    {
        try {
            patos_init_db();
            $data     = patos_get_request_data();
            $negocios = patos_fetch_negocios();
            $negId    = patos_neg_id($data, $negocios);
            $insumos  = $data['insumos'] ?? [];

            if (!is_array($insumos) || empty($insumos)) {
                throw new RuntimeException('No se recibieron insumos para actualizar.');
            }

            $tableProd = patos_table_exists('pos_product') ? 'pos_product' : (patos_table_exists('productos') ? 'productos' : null);
            if (!$tableProd) {
                throw new RuntimeException('La tabla pos_product no existe en la base de datos.');
            }

            $cols      = patos_get_columns($tableProd);
            $colId     = patos_pick_col($cols, ['product_id', 'id', 'producto_id']) ?? array_key_first($cols);
            $colNeg    = patos_pick_col($cols, ['neg_id', 'empresa_id']);
            $colCod    = patos_pick_col($cols, ['cod_producto', 'codigo', 'cod']);
            $colNombre = patos_pick_col($cols, ['name', 'nombre', 'descripcion']);
            $colTipo   = patos_pick_col($cols, ['tipo_producto', 'tipo', 'categoria']);
            $colPrecio = patos_pick_col($cols, ['price', 'precio']);

            $hasRegla  = patos_table_exists('gra_insumo_regla');
            $hasPrecio = patos_table_exists('gra_precio');

            DB::startTransaction();
            $actualizados = 0;

            foreach ($insumos as $item) {
                $cod = trim((string) ($item['cod'] ?? ''));
                if ($cod === '') {
                    continue;
                }

                $precio = max(0.0, (float) ($item['precio'] ?? 0));
                $factor = array_key_exists('factor', $item) && $item['factor'] !== null && $item['factor'] !== ''
                    ? max(0.0, (float) $item['factor'])
                    : null;
                $tipo   = (string) ($item['tipo'] ?? 'INSUMO_GRANJA');
                $nombre = (string) ($item['nombre'] ?? $cod);

                $prodId = null;
                if ($colId) {
                    if ($colNeg) {
                        $prodId = DB::queryFirstField(
                            "SELECT `{$colId}` FROM `{$tableProd}` WHERE `{$colCod}` = %s AND `{$colNeg}` = %i LIMIT 1",
                            $cod,
                            $negId
                        );
                    } else {
                        $prodId = DB::queryFirstField(
                            "SELECT `{$colId}` FROM `{$tableProd}` WHERE `{$colCod}` = %s LIMIT 1",
                            $cod
                        );
                    }
                }

                $campos = [];
                if ($colPrecio) {
                    $campos[$colPrecio] = round($precio, 2);
                }
                if (isset($cols['borrado_el'])) {
                    $campos['borrado_el'] = null;
                }
                if (isset($cols['is_visible'])) {
                    $campos['is_visible'] = 1;
                }
                if (isset($cols['fecha_modificacion'])) {
                    $campos['fecha_modificacion'] = date('Y-m-d H:i:s');
                }

                if ($prodId && $colId) {
                    DB::update($tableProd, $campos, "`{$colId}` = %i", (int) $prodId);
                } else {
                    if ($colNeg) {
                        $campos[$colNeg] = $negId;
                    }
                    $campos[$colCod] = $cod;
                    if ($colNombre) {
                        $campos[$colNombre] = $nombre;
                    }
                    if ($colTipo) {
                        $campos[$colTipo] = in_array($tipo, ['INSUMO_GRANJA', 'ANIMAL_PIE'], true) ? $tipo : 'INSUMO_GRANJA';
                    }
                    if (isset($cols['marca_des'])) {
                        $campos['marca_des'] = 'PATOS';
                    }
                    if (isset($cols['description'])) {
                        $campos['description'] = $nombre;
                    }
                    if (isset($cols['fecha_creacion'])) {
                        $campos['fecha_creacion'] = date('Y-m-d H:i:s');
                    }
                    DB::insert($tableProd, $campos);
                    $prodId = (int) DB::insertId();
                }

                if ($hasPrecio && $prodId) {
                    $ultimoPrecio = DB::queryFirstField(
                        "SELECT `precio` FROM `gra_precio`
                         WHERE `neg_id` = %i AND `product_id` = %i
                         ORDER BY `vigente_desde` DESC, `precio_id` DESC
                         LIMIT 1",
                        $negId,
                        (int) $prodId
                    );
                    if ($ultimoPrecio === null || abs((float) $ultimoPrecio - $precio) > 0.00001) {
                        DB::insert('gra_precio', [
                            'neg_id'        => $negId,
                            'product_id'    => (int) $prodId,
                            'precio'        => $precio,
                            'vigente_desde' => date('Y-m-d H:i:s'),
                        ]);
                    }
                }

                if ($hasRegla && $prodId && !empty($item['regla'])) {
                    $regla = (string) $item['regla'];
                    $d1    = isset($item['d1']) && $item['d1'] !== '' ? (int) $item['d1'] : 1;
                    $d2    = isset($item['d2']) && $item['d2'] !== '' ? (int) $item['d2'] : 70;
                    $fac   = $factor !== null ? $factor : 1.0;
                    $cont  = isset($item['contenido']) && (float) $item['contenido'] > 0 ? (float) $item['contenido'] : 1.0;
                    $uni   = !empty($item['unidad']) ? (string) $item['unidad'] : 'und';

                    DB::query(
                        "INSERT INTO `gra_insumo_regla`
                         (`neg_id`, `product_id`, `regla`, `dia_desde`, `dia_hasta`, `factor`, `contenido`, `unidad_base`)
                         VALUES (%i, %i, %s, %i, %i, %d, %d, %s)
                         ON DUPLICATE KEY UPDATE
                         `regla` = VALUES(`regla`),
                         `dia_desde` = VALUES(`dia_desde`),
                         `dia_hasta` = VALUES(`dia_hasta`),
                         `factor` = VALUES(`factor`),
                         `contenido` = VALUES(`contenido`),
                         `unidad_base` = VALUES(`unidad_base`)",
                        $negId,
                        (int) $prodId,
                        $regla,
                        $d1,
                        $d2,
                        $fac,
                        $cont,
                        $uni
                    );
                }

                $actualizados++;
            }

            DB::commit();

            patos_json_response([
                'ok'           => true,
                'neg_id'       => $negId,
                'actualizados' => $actualizados,
                'mensaje'      => "Precios y factores de patos guardados (Negocio #{$negId})",
            ]);
        } catch (Throwable $e) {
            if (class_exists('DB')) {
                try {
                    DB::rollback();
                } catch (Throwable $ignored) {
                }
            }
            patos_json_response([
                'ok'      => false,
                'mensaje' => $e->getMessage(),
            ], 500);
        }
    }
}

// =========================================================================
// REGISTRO DE RUTAS EN FLIGHT PHP O EJECUCIÓN DIRECTA
// =========================================================================
if (class_exists('Flight')) {
    Flight::route('GET /patos', 'patos_render_index');
    Flight::route('GET /public/tab_patos/style.css', 'patos_serve_css');
    Flight::route('GET /api/patos/estado', 'patos_action_estado');
    Flight::route('POST /api/patos/lote', 'patos_action_guardar_lote');
    Flight::route('POST /api/patos/nuevo_lote', 'patos_action_nuevo_lote');
    Flight::route('POST /api/patos/insumos', 'patos_action_guardar_insumos');
} elseif (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
    $action = $_GET['action'] ?? '';
    switch ($action) {
        case 'estado':
            patos_action_estado();
            break;
        case 'guardar_lote':
            patos_action_guardar_lote();
            break;
        case 'nuevo_lote':
            patos_action_nuevo_lote();
            break;
        case 'guardar_insumos':
            patos_action_guardar_insumos();
            break;
        default:
            $vendorAutoload = dirname(__DIR__, 2) . '/vendor/autoload.php';
            if (is_file($vendorAutoload) && !class_exists('Mustache')) {
                require_once $vendorAutoload;
            }
            patos_render_index();
    }
}
