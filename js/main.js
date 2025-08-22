function playAudio() {
  const audio = document.getElementById("dik_d");
  
  // Проверяем, загружен ли аудио
  if (audio.readyState >= 2) {
    audio.play()
      .then(() => {
        console.log("Аудио воспроизводится");
      })
      .catch((error) => {
        console.error("Ошибка воспроизведения:", error);
        alert("Не удалось воспроизвести аудио. Возможно, браузер блокирует воспроизведение.");
      });
  } else {
    // Если аудио еще не загружено, ждем загрузки
    audio.addEventListener('canplaythrough', () => {
      audio.play()
        .then(() => {
          console.log("Аудио воспроизводится");
        })
        .catch((error) => {
          console.error("Ошибка воспроизведения:", error);
          alert("Не удалось воспроизвести аудио. Возможно, браузер блокирует воспроизведение.");
        });
    }, { once: true });
  }
}

// Предзагружаем аудио при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById("dik_d");
  audio.load();
});