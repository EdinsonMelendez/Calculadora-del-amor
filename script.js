// Calcula compatibilidad basada en los nombres
function calculateCompatibility(name1, name2) {
      const combined = (name1 + name2).toLowerCase();
      let sum = 0;
      
      for (let i = 0; i < combined.length; i++) {
            sum += combined.charCodeAt(i);
      }
      
      // Usar la suma como seed para un resultado más consistente
      const compatibility = (sum % 101);
      return Math.max(1, compatibility);
}

// Obtiene mensaje e emoji basado en el porcentaje
function getResultMessage(compatibility, name1, name2) {
      let message = '';
      let emoji = '';
      
      if (compatibility <= 30) {
            message = `Mejor como amigos 😅`;
            emoji = '😅';
      } else if (compatibility <= 60) {
            message = `¡Tiene potencial! 😊`;
            emoji = '😊';
      } else if (compatibility <= 85) {
            message = `¡Muy compatible! 😍`;
            emoji = '😍';
      } else {
            message = `¡Pareja del destino! 💕`;
            emoji = '💕';
      }
      
      return { message, emoji };
}

function calculateLove() {
      const name1 = document.getElementById('name1').value.trim();
      const name2 = document.getElementById('name2').value.trim();

      if (!name1 || !name2) {
            alert('Por favor, ingresa ambos nombres.');
            return;
      }

      // Mostrar animación de carga
      const resultDiv = document.getElementById('result');
      resultDiv.innerHTML = '<div class="loading"><span></span><span></span><span></span></div>';
      resultDiv.style.display = 'block';

      // Simular tiempo de procesamiento
      setTimeout(() => {
            const compatibility = calculateCompatibility(name1, name2);
            const { message, emoji } = getResultMessage(compatibility, name1, name2);
            
            resultDiv.innerHTML = `
                  <div class="result-content">
                        <h2>${emoji}</h2>
                        <p class="result-names">La compatibilidad entre <strong>${name1}</strong> y <strong>${name2}</strong></p>
                        <div class="progress-bar">
                              <div class="progress-fill" style="width: 0%"></div>
                        </div>
                        <p class="result-percentage"><strong>${compatibility}%</strong></p>
                        <p class="result-message">${message}</p>
                  </div>
            `;
            
            // Animar la barra de progreso
            setTimeout(() => {
                  const progressFill = document.querySelector('.progress-fill');
                  progressFill.style.width = compatibility + '%';
            }, 100);
            
            // Agregar confeti si la compatibilidad es alta
            if (compatibility > 70) {
                  createConfetti();
            }
      }, 1500);
}

// Función para crear efecto de confeti
function createConfetti() {
      const colors = ['💕', '💖', '💗', '💓', '💞'];
      const confetti = document.getElementById('confetti');
      
      for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.className = 'confetti-heart';
            heart.textContent = colors[Math.floor(Math.random() * colors.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.appendChild(heart);
      }
      
      setTimeout(() => {
            confetti.innerHTML = '';
      }, 3000);
}

// Función para limpiar el formulario
function resetForm() {
      document.getElementById('name1').value = '';
      document.getElementById('name2').value = '';
      document.getElementById('result').innerHTML = '';
      document.getElementById('result').style.display = 'none';
}

document.getElementById('loveCalculatorForm').addEventListener('submit', function(event) {
      event.preventDefault();
      calculateLove();
});

document.getElementById('resetBtn').addEventListener('click', function(event) {
      event.preventDefault();
      resetForm();
});