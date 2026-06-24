<?php
// Включаем отображение всех ошибок
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once 'db_connect.php';

// Устанавливаем заголовок JSON
header('Content-Type: application/json');

// Логирование для отладки
$log_file = 'debug.log';
file_put_contents($log_file, date('Y-m-d H:i:s') . " - Запрос получен\n", FILE_APPEND);

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Логируем полученные данные
    file_put_contents($log_file, date('Y-m-d H:i:s') . " - POST данные: " . print_r($_POST, true) . "\n", FILE_APPEND);
    
    // Получение данных
    $full_name = $conn->real_escape_string(trim($_POST['fullName']));
    $phone = $conn->real_escape_string(trim($_POST['phone']));
    $email = $conn->real_escape_string(trim($_POST['email']));
    $course_id = intval($_POST['courseSelect']);
    $agree = isset($_POST['agree']) ? 1 : 0;
    
    // Логируем обработанные данные
    file_put_contents($log_file, date('Y-m-d H:i:s') . " - Обработанные данные: full_name=$full_name, phone=$phone, email=$email, course_id=$course_id, agree=$agree\n", FILE_APPEND);
    
    // Валидация
    $errors = [];
    
    if (empty($full_name)) {
        $errors[] = "ФИО обязательно для заполнения";
    }
    
    // Проверка телефона
    $phone_clean = preg_replace('/\D/', '', $phone);
    if (strlen($phone_clean) !== 11) {
        $errors[] = "Неверный формат телефона. Должно быть 11 цифр";
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Неверный формат email";
    }
    
    if ($course_id <= 0) {
        $errors[] = "Выберите курс";
    }
    
    if (!$agree) {
        $errors[] = "Необходимо согласие на обработку персональных данных";
    }
    
    if (empty($errors)) {
        // Проверяем, существует ли курс
        $check_course = $conn->query("SELECT id FROM courses WHERE id = $course_id");
        if ($check_course->num_rows === 0) {
            file_put_contents($log_file, date('Y-m-d H:i:s') . " - Ошибка: курс с ID $course_id не найден\n", FILE_APPEND);
            echo json_encode([
                'success' => false,
                'message' => '❌ Выбранный курс не существует'
            ], JSON_UNESCAPED_UNICODE);
            $conn->close();
            exit;
        }
        
        // Сохранение в базу данных
        $sql = "INSERT INTO applications (full_name, phone, email, course_id) 
                VALUES ('$full_name', '$phone', '$email', $course_id)";
        
        file_put_contents($log_file, date('Y-m-d H:i:s') . " - SQL запрос: $sql\n", FILE_APPEND);
        
        if ($conn->query($sql) === TRUE) {
            $last_id = $conn->insert_id;
            file_put_contents($log_file, date('Y-m-d H:i:s') . " - Успешно вставлена запись ID: $last_id\n", FILE_APPEND);
            
            echo json_encode([
                'success' => true,
                'message' => '✅ Заявка успешно отправлена! ID: ' . $last_id
            ], JSON_UNESCAPED_UNICODE);
        } else {
            $error_msg = $conn->error;
            file_put_contents($log_file, date('Y-m-d H:i:s') . " - Ошибка БД: $error_msg\n", FILE_APPEND);
            
            echo json_encode([
                'success' => false,
                'message' => '❌ Ошибка базы данных: ' . $error_msg
            ], JSON_UNESCAPED_UNICODE);
        }
    } else {
        file_put_contents($log_file, date('Y-m-d H:i:s') . " - Ошибки валидации: " . implode(', ', $errors) . "\n", FILE_APPEND);
        echo json_encode([
            'success' => false,
            'message' => '❌ ' . implode(', ', $errors)
        ], JSON_UNESCAPED_UNICODE);
    }
} else {
    file_put_contents($log_file, date('Y-m-d H:i:s') . " - Не POST запрос\n", FILE_APPEND);
    echo json_encode([
        'success' => false,
        'message' => '❌ Неверный метод запроса'
    ], JSON_UNESCAPED_UNICODE);
}

$conn->close();
?>