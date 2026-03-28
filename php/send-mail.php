<?php
/**
 * KAF LOGISTICS SARL — send-mail.php
 * Formulaire de contact — PHP Mail natif LWS mutualisé
 * ─────────────────────────────────────────────────────
 * Compatible cPanel LWS · Pas de dépendances externes
 */

/* ====================================================
   CONFIGURATION — À ADAPTER
   ==================================================== */
define('MAIL_TO',        'akarambe@kaflogistics.com');
define('MAIL_FROM_NAME', 'KAF LOGISTICS SARL – Site Web');
define('MAIL_FROM',      'akarambe@kaflogistics.com');  /* Votre domaine LWS */
define('SITE_NAME',      'KAF LOGISTICS SARL');
define('SITE_URL',       'https://kaf-logistics.td');

/* ====================================================
   SÉCURITÉ & HEADERS
   ==================================================== */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Access-Control-Allow-Origin: *');

/* Accepter uniquement POST */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['success' => false, 'message' => 'Méthode non autorisée.']));
}

/* Simple token anti-spam (honeypot) */
if (!empty($_POST['website'])) {
    /* Champ caché rempli = bot → réponse silencieuse */
    exit(json_encode(['success' => true]));
}

/* ====================================================
   RÉCUPÉRATION ET NETTOYAGE DES CHAMPS
   ==================================================== */
function sanitize($val) {
    return htmlspecialchars(strip_tags(trim($val ?? '')), ENT_QUOTES, 'UTF-8');
}

$name    = sanitize($_POST['name']    ?? '');
$phone   = sanitize($_POST['phone']   ?? '');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$service = sanitize($_POST['service'] ?? '');
$message = sanitize($_POST['message'] ?? '');
$lang    = sanitize($_POST['lang']    ?? 'fr');

/* ====================================================
   VALIDATION
   ==================================================== */
$errors = [];

if (empty($name))    $errors[] = 'Nom requis.';
if (empty($email))   $errors[] = 'Email requis.';
if (empty($message)) $errors[] = 'Message requis.';

if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Email invalide.';
}
if (!empty($message) && strlen(strip_tags($message)) < 5) {
    $errors[] = 'Message trop court.';
}
if (!empty($message) && strlen($message) > 6000) {
    $errors[] = 'Message trop long.';
}

if (!empty($errors)) {
    http_response_code(400);
    exit(json_encode(['success' => false, 'message' => implode(' ', $errors)]));
}

/* ====================================================
   CONSTRUCTION DE L'EMAIL HTML (vers KAF Logistics)
   ==================================================== */
$date_fr = date('d/m/Y à H:i');
$subject = '[KAF LOGISTICS] Nouveau message de ' . $name
         . ($service ? ' — ' . $service : '');

$html = '<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:Arial,sans-serif;background:#f2f2f2;padding:24px;}
  .wrap{max-width:580px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.1);}
  .hdr{background:#0A0A0A;padding:28px 32px;text-align:center;}
  .hdr-kaf{font-size:30px;font-weight:900;color:#D4A843;letter-spacing:5px;margin:0;}
  .hdr-sub{font-size:10px;letter-spacing:3px;color:#8A8A8A;margin-top:4px;}
  .body{padding:32px;}
  .badge{display:inline-block;background:#D4A843;color:#000;padding:5px 16px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:22px;}
  h2{font-size:18px;color:#111;margin-bottom:24px;}
  .field{border-bottom:1px solid #f0f0ee;padding:12px 0;}
  .field:last-of-type{border-bottom:none;}
  .lbl{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#999;margin-bottom:3px;font-weight:700;}
  .val{font-size:15px;color:#1a1a1a;font-weight:500;}
  .val a{color:#D4A843;text-decoration:none;}
  .msg-box{background:#f9f8f6;border-left:3px solid #D4A843;padding:14px 16px;margin-top:6px;border-radius:0 6px 6px 0;font-size:14px;color:#333;line-height:1.6;}
  .ftr{background:#f9f8f6;border-top:1px solid #eee;padding:18px 32px;font-size:12px;color:#999;text-align:center;}
  .ftr a{color:#D4A843;}
</style>
</head>
<body>
<div class="wrap">
  <div class="hdr">
    <p class="hdr-kaf">KAF</p>
    <p class="hdr-sub">LOGISTICS SARL — NOUVEAU MESSAGE</p>
  </div>
  <div class="body">
    <span class="badge">📩 Nouveau Contact</span>
    <h2>Demande reçue via le site web</h2>

    <div class="field">
      <div class="lbl">Nom complet</div>
      <div class="val">' . $name . '</div>
    </div>
    <div class="field">
      <div class="lbl">Email</div>
      <div class="val"><a href="mailto:' . $email . '">' . $email . '</a></div>
    </div>
    <div class="field">
      <div class="lbl">Téléphone</div>
      <div class="val">' . ($phone ?: '—') . '</div>
    </div>
    <div class="field">
      <div class="lbl">Service demandé</div>
      <div class="val">' . ($service ?: '—') . '</div>
    </div>
    <div class="field">
      <div class="lbl">Message</div>
      <div class="msg-box">' . nl2br($message) . '</div>
    </div>
  </div>
  <div class="ftr">
    <p>Envoyé depuis <a href="' . SITE_URL . '">' . SITE_URL . '</a></p>
    <p>Langue : <strong>' . strtoupper($lang) . '</strong> &nbsp;·&nbsp; Date : ' . $date_fr . '</p>
    <p style="margin-top:6px">Répondre à : <a href="mailto:' . $email . '">' . $email . '</a></p>
  </div>
</div>
</body>
</html>';

/* ====================================================
   ENVOI PRINCIPAL (PHP mail natif LWS)
   ==================================================== */
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: " . MAIL_FROM_NAME . " <" . MAIL_FROM . ">\r\n";
$headers .= "Reply-To: =?UTF-8?B?" . base64_encode($name) . "?= <" . $email . ">\r\n";
$headers .= "X-Mailer: PHP/" . PHP_VERSION . "\r\n";
$headers .= "X-Priority: 1\r\n";

$sent = mail(MAIL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $html, $headers);

/* ====================================================
   RÉPONSE AUTOMATIQUE À L'EXPÉDITEUR
   ==================================================== */
if ($sent) {
    sendAutoReply($email, $name, $service, $lang);
}

/* ====================================================
   LOG ERREUR (fichier invisible aux visiteurs)
   ==================================================== */
if (!$sent) {
    $log = date('Y-m-d H:i:s') . " | FAIL | $name | $email | $service\n";
    @file_put_contents(__DIR__ . '/../logs/mail-errors.log', $log, FILE_APPEND);
}

/* ====================================================
   RÉPONSE JSON
   ==================================================== */
if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Message envoyé avec succès.']);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erreur d\'envoi. Veuillez nous appeler au +235 66 27 11 03.'
    ]);
}

/* ====================================================
   FONCTION : RÉPONSE AUTOMATIQUE MULTILINGUE
   ==================================================== */
function sendAutoReply($to, $name, $service, $lang) {
    $configs = [
        'fr' => [
            'subject' => 'Votre message a bien été reçu – ' . SITE_NAME,
            'greeting'=> 'Bonjour ' . $name . ',',
            'body'    => "Nous avons bien reçu votre message"
                       . ($service ? " concernant « $service »" : "")
                       . " et nous vous répondrons dans les meilleurs délais (sous 24h ouvrées).\n\n"
                       . "En attendant, n'hésitez pas à nous appeler directement :\n"
                       . "📞 +235 66 27 11 03\n\n"
                       . "Merci de votre confiance.",
            'sign'    => "Cordialement,\nL'équipe " . SITE_NAME
        ],
        'en' => [
            'subject' => 'Your message has been received – ' . SITE_NAME,
            'greeting'=> 'Dear ' . $name . ',',
            'body'    => "We have received your message"
                       . ($service ? " regarding \"$service\"" : "")
                       . " and will get back to you as soon as possible (within 24 business hours).\n\n"
                       . "In the meantime, feel free to call us:\n"
                       . "📞 +235 66 27 11 03\n\n"
                       . "Thank you for your trust.",
            'sign'    => "Best regards,\nThe " . SITE_NAME . " team"
        ],
        'ar' => [
            'subject' => 'تم استلام رسالتك – ' . SITE_NAME,
            'greeting'=> 'عزيزي ' . $name . '،',
            'body'    => "لقد استلمنا رسالتك"
                       . ($service ? " بخصوص \"$service\"" : "")
                       . " وسنرد عليك في أقرب وقت ممكن (خلال 24 ساعة عمل).\n\n"
                       . "في انتظار ذلك، يمكنك الاتصال بنا مباشرة:\n"
                       . "📞 +235 66 27 11 03\n\n"
                       . "شكراً لثقتكم بنا.",
            'sign'    => "مع التحيات،\nفريق " . SITE_NAME
        ],
    ];

    $c = $configs[$lang] ?? $configs['fr'];

    $text = $c['greeting'] . "\n\n" . $c['body'] . "\n\n" . $c['sign'] . "\n\n"
          . "──────────────────\n"
          . SITE_NAME . "\n"
          . "✉ " . MAIL_TO . "\n"
          . "📍 Quartier Djambalbarh, N'Djaména, Tchad\n"
          . "🌐 " . SITE_URL;

    $hdrs  = "Content-Type: text/plain; charset=UTF-8\r\n";
    $hdrs .= "From: " . MAIL_FROM_NAME . " <" . MAIL_FROM . ">\r\n";
    $hdrs .= "X-Mailer: PHP/" . PHP_VERSION . "\r\n";

    @mail($to, '=?UTF-8?B?' . base64_encode($c['subject']) . '?=', $text, $hdrs);
}
?>
