// Create stars
function createStars() {
    const container = document.getElementById('stars-container');
    const starCount = 200;
    const heartCount = 20;
    
    // Regular stars
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random properties
        const size = Math.random() * 2 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.setProperty('--duration', `${duration}s`);
        
        container.appendChild(star);
    }
}

// Initialize signature pads
function initSignaturePads() {
    const cesarCanvas = document.getElementById('cesar-signature');
    const naomiCanvas = document.getElementById('naomi-signature');
    
    const cesarCtx = cesarCanvas.getContext('2d');
    const naomiCtx = naomiCanvas.getContext('2d');
    
    [cesarCanvas, naomiCanvas].forEach(canvas => {
        const ctx = canvas.getContext('2d');
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2;
        
        let isDrawing = false;
        let lastX = 0;
        let lastY = 0;
        
        canvas.addEventListener('mousedown', (e) => {
            isDrawing = true;
            [lastX, lastY] = [e.offsetX, e.offsetY];
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (!isDrawing) return;
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            [lastX, lastY] = [e.offsetX, e.offsetY];
        });
        
        canvas.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mouseout', () => isDrawing = false);
        
        // Touch support
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            isDrawing = true;
            [lastX, lastY] = [touch.clientX - rect.left, touch.clientY - rect.top];
        });
        
        canvas.addEventListener('touchmove', (e) => {
            if (!isDrawing) return;
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
            ctx.stroke();
            [lastX, lastY] = [touch.clientX - rect.left, touch.clientY - rect.top];
        });
        
        canvas.addEventListener('touchend', () => isDrawing = false);
    });
}

function clearSignature(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function confirmContract() {
    const cesarCanvas = document.getElementById('cesar-signature');
    const naomiCanvas = document.getElementById('naomi-signature');
    
    // Check if both signatures are provided
    if (isCanvasBlank(cesarCanvas) || isCanvasBlank(naomiCanvas)) {
        alert('Por favor, ambos proporcionan sus firmas para confirmar su amor eterno.');
        return;
    }
    
    // Show confirmation message
    const confirmation = document.getElementById('confirmation');
    confirmation.style.opacity = '1';
    
    // Show video in full-screen mode
    const videoContainer = document.getElementById('video-container');
    videoContainer.classList.add('show');
    const video = videoContainer.querySelector('video');
    video.requestFullscreen();
    video.play();
}

function isCanvasBlank(canvas) {
    const ctx = canvas.getContext('2d');
    const pixelBuffer = new Uint32Array(
        ctx.getImageData(0, 0, canvas.width, canvas.height).data.buffer
    );
    return !pixelBuffer.some(color => color !== 0);
}

    function submitSurvey() {
        const surveyMessage = document.getElementById('survey-message');
        const albumSection = document.getElementById('album');
        const contractSection = document.getElementById('contract'); // Get contract section

        // Check if all questions are answered
        // Get all radio button groups (questions)
        const questionGroups = document.querySelectorAll('.question');
        let allAnswered = true;
        questionGroups.forEach(group => {
            const radios = group.querySelectorAll('input[type="radio"]');
            const isGroupAnswered = Array.from(radios).some(radio => radio.checked);
            if (!isGroupAnswered) {
                allAnswered = false;
            }
        });

        if (!allAnswered) {
            surveyMessage.textContent = "Por favor, responde todas las preguntas para continuar.";
            surveyMessage.style.opacity = '1'; // Make sure message is visible
            return;
        }

        surveyMessage.textContent = ''; // Clear message if all answered
        surveyMessage.style.opacity = '0'; // Hide message

        // Mostrar las secciones del álbum y del contrato
        albumSection.style.display = 'block';
        contractSection.style.display = 'block';
        initSignaturePads();

        // Desplácese hasta la sección de álbumes para mejorar la UX
        albumSection.scrollIntoView({ behavior: 'smooth' });
    }
    
// Example for downloadContract (requires jsPDF library)
// You would need to add <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
// to your index.html <head> or before your script.js
    function downloadContract() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text("Contrato de Amor Eterno", 105, 20, null, null, "center");

        doc.setFontSize(12);
        const declaration = document.getElementById('love-declaration').innerText;
        const clauses = Array.from(document.querySelectorAll('.clause')).map(c => c.innerText).join('\n\n');

        const text = declaration + "\n\n" + clauses;
        const splitText = doc.splitTextToSize(text, 180); // Adjust width as needed
        doc.text(splitText, 10, 40);

        // Add signatures if available
        const cesarCanvas = document.getElementById('cesar-signature');
        const naomiCanvas = document.getElementById('naomi-signature');

        if (!isCanvasBlank(cesarCanvas)) {
            const cesarImgData = cesarCanvas.toDataURL('image/png');
            doc.text("Firma de César:", 20, doc.internal.pageSize.height - 60);
            doc.addImage(cesarImgData, 'PNG', 20, doc.internal.pageSize.height - 55, 50, 25); // Adjust size and position
        }
        if (!isCanvasBlank(naomiCanvas)) {
            const naomiImgData = naomiCanvas.toDataURL('image/png');
            doc.text("Firma de Naomi:", 120, doc.internal.pageSize.height - 60);
            doc.addImage(naomiImgData, 'PNG', 120, doc.internal.pageSize.height - 55, 50, 25); // Adjust size and position
        }

        doc.save("Contrato_Amor_Eterno_Cesar_Naomi.pdf");
    }
    

window.onload = function() {
    createStars();
};

// Añadir al final de script.js o dentro de window.onload
document.getElementById('continuar').addEventListener('click', function() {
     document.getElementById('survey').scrollIntoView({ behavior: 'smooth' });
});
    
// Añadir al final de script.js o dentro de window.onload
document.getElementById('continuar').addEventListener('click', function() {
     document.getElementById('survey').style.display = 'block'; // Make survey visible
     document.getElementById('survey').scrollIntoView({ behavior: 'smooth' });
});
    