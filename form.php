<?php

$to = 'rom1@fedresurs.online';
$subject = 'Заявка ' . $_POST["email"];
$message = '';

foreach($_POST as $key => $value) {
    $message .= "$key: $value;\n";
}

$headers = 'From: ' . $_POST["email"] . "rn" .
    'Reply-To: ' . $_POST["email"] . "rn";
if(mail($to, $subject, $message, $headers)) {
    echo 'Message succesfully sent!';
} else {
    echo 'Error in sending email.';
}