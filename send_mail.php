<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/vendor/autoload.php';

function send_response(bool $success, string $message, int $statusCode = 200): void
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    $isAjax = isset($_SERVER['HTTP_X_REQUESTED_WITH'])
        && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
    $wantsJson = $isAjax || strpos($accept, 'application/json') !== false;

    http_response_code($statusCode);

    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => $success, 'message' => $message]);
        return;
    }

    header('Content-Type: text/html; charset=utf-8');
    $safeMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    echo '<p>' . $safeMessage . '</p>';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_response(false, 'Method not allowed.', 405);
    exit;
}

$configPath = __DIR__ . '/config.php';
if (!is_file($configPath)) {
    send_response(false, 'Missing config.php.', 500);
    exit;
}

$config = require $configPath;
$requiredKeys = ['host', 'port', 'username', 'password', 'from_email', 'from_name'];
foreach ($requiredKeys as $key) {
    if (empty($config[$key])) {
        send_response(false, 'SMTP config missing: ' . $key . '.', 500);
        exit;
    }
}

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    send_response(false, 'Please complete all fields.', 422);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    send_response(false, 'Please provide a valid email.', 422);
    exit;
}

try {
    $mail = new PHPMailer(true);
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host = $config['host'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['username'];
    $mail->Password = $config['password'];
    $mail->Port = (int)$config['port'];

    $encryption = $config['encryption'] ?? '';
    if ($encryption === 'tls') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    } elseif ($encryption === 'ssl') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } elseif ($encryption !== '') {
        $mail->SMTPSecure = $encryption;
    }

    $mail->setFrom($config['from_email'], $config['from_name']);

    $toEmail = !empty($config['to_email']) ? $config['to_email'] : $config['from_email'];
    $toName = !empty($config['to_name']) ? $config['to_name'] : $config['from_name'];
    $mail->addAddress($toEmail, $toName);

    $mail->addReplyTo($email, $name);
    if (!empty($config['reply_to']) && $config['reply_to'] !== $email) {
        $mail->addReplyTo($config['reply_to']);
    }

    $mail->Subject = 'ProntoApp Contact Form';

    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
    $safeMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');

    $mail->isHTML(true);
    $mail->Body = '<p><strong>Name:</strong> ' . $safeName . '</p>'
        . '<p><strong>Email:</strong> ' . $safeEmail . '</p>'
        . '<p><strong>Message:</strong><br>' . nl2br($safeMessage) . '</p>';
    $mail->AltBody = "Name: {$name}\nEmail: {$email}\nMessage:\n{$message}\n";

    $mail->send();

    send_response(true, 'Message sent.');
} catch (Throwable $e) {
    send_response(false, 'Message could not be sent.', 500);
}
