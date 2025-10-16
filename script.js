// Referensi Elemen HTML
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question');
const choicesContainer = document.getElementById('choices-container');
const progressText = document.getElementById('progressText');
const scoreText = document.getElementById('scoreText');
const progressBarFull = document.getElementById('progressBarFull');

const finalScoreText = document.getElementById('finalScoreText');
const endTitle = document.getElementById('end-title');
const endMessage = document.getElementById('end-message');
const endImage = document.getElementById('end-image');

// Data Kuis (SUDAH DIPERBARUI)
let questions = [
    {
        question: "Seorang pria dengan golongan darah A (heterozigot) menikah dengan seorang wanita dengan golongan darah B (heterozigot). Berapa persentase kemungkinan mereka memiliki anak dengan golongan darah O?",
        choice1: "75%",
        choice2: "50%",
        choice3: "25%",
        choice4: "0%",
        answer: 3,
    },
    {
        question: "Pada tanaman ercis, alel untuk biji bulat (B) dominan terhadap alel untuk biji keriput (b). Jika tanaman dengan genotipe Bb disilangkan dengan tanaman bergenotipe bb, bagaimana rasio fenotipe keturunannya?",
        choice1: "100% biji bulat",
        choice2: "3 bulat : 1 keriput",
        choice3: "1 bulat : 1 keriput",
        choice4: "100% biji keriput",
        answer: 3,
    },
    {
        question: "Buta warna terpaut pada kromosom X dan resesif. Jika wanita carrier (XᴮXᵇ) menikah dengan pria normal (XᴮY), berapa persen kemungkinan anak laki-laki mereka buta warna?",
        choice1: "0%",
        choice2: "25%",
        choice3: "50%",
        choice4: "100%",
        answer: 3,
    },
    {
        question: "Hukum Mendel II (Asortasi Bebas) menyatakan bahwa alel-alel untuk sifat yang berbeda akan...",
        choice1: "Selalu diwariskan bersama",
        choice2: "Memisahkan secara independen saat pembentukan gamet",
        choice3: "Selalu menunjukkan kodominansi",
        choice4: "Menjadi resesif pada generasi F2",
        answer: 2,
    },
    {
        question: "Kelinci berambut hitam (HH) disilangkan dengan kelinci berambut putih (hh). Jika sifat hitam dominan penuh terhadap putih, maka genotipe dari F1 (keturunan pertama) adalah...",
        choice1: "HH",
        choice2: "hh",
        choice3: "Hh",
        choice4: "Tidak dapat ditentukan",
        answer: 3,
    },
    {
        question: "Fenomena di mana alel dominan tidak sepenuhnya menutupi alel resesif, sehingga menghasilkan fenotipe antara (campuran), disebut...",
        choice1: "Kodominansi",
        choice2: "Dominansi tidak sempurna (Incomplete Dominance)",
        choice3: "Epistasis",
        choice4: "Pautan gen",
        answer: 2,
    },
    {
        question: "Istilah yang digunakan untuk menggambarkan keseluruhan susunan genetik suatu organisme adalah...",
        choice1: "Fenotipe",
        choice2: "Genotipe",
        choice3: "Alel",
        choice4: "Kromosom",
        answer: 2,
    },
    {
        question: "Pada persilangan dihibrid antara tanaman ercis berbiji bulat-kuning (BBKK) dengan tanaman berbiji keriput-hijau (bbkk), F1 yang dihasilkan (BbKk) kemudian disilangkan sesamanya. Berapa rasio fenotipe yang diharapkan pada F2?",
        choice1: "3:1",
        choice2: "1:2:1",
        choice3: "9:3:3:1",
        choice4: "1:1:1:1",
        answer: 3,
    },
    {
        question: "Albinisme adalah kelainan genetik yang disebabkan oleh alel resesif (a). Jika dua orang tua normal (tidak albino) memiliki seorang anak yang albino, maka genotipe kedua orang tuanya adalah...",
        choice1: "AA dan AA",
        choice2: "AA dan Aa",
        choice3: "Aa dan Aa",
        choice4: "Aa dan aa",
        answer: 3,
    },
    {
        question: "Seseorang dengan genotipe IᴬIᴮ memiliki golongan darah AB. Ini adalah contoh dari...",
        choice1: "Dominansi tidak sempurna",
        choice2: "Kodominansi",
        choice3: "Alel ganda",
        choice4: "Dominansi penuh",
        answer: 2,
    }
];


// Variabel Status Kuis
let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];

const SCORE_POINTS = 10;
const MAX_QUESTIONS = 10;

// Fungsi untuk memulai kuis
function startQuiz() {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions]; // Salin semua pertanyaan
    
    startScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');

    getNewQuestion();
};

// Fungsi untuk mengambil dan menampilkan pertanyaan baru
function getNewQuestion() {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        // Akhiri kuis jika tidak ada pertanyaan lagi
        showEndScreen();
        return;
    }

    questionCounter++;
    progressText.innerText = `Tantangan #${questionCounter}`;
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    questionText.innerText = currentQuestion.question;

    const choices = Array.from(document.getElementsByClassName('choice-text'));
    choices.forEach(choice => {
        const number = choice.dataset['number'];
        choice.innerText = currentQuestion['choice' + number];
        choice.parentElement.classList.remove('correct', 'incorrect', 'answered');
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
};

// Event listener untuk pilihan jawaban
choicesContainer.addEventListener('click', e => {
    if (!acceptingAnswers) return;
    
    const clickedChoice = e.target.closest('.choice-text');
    if (!clickedChoice) return;

    acceptingAnswers = false;
    const selectedAnswer = clickedChoice.dataset['number'];
    const classToApply = selectedAnswer == currentQuestion.answer ? 'correct' : 'incorrect';

    if (classToApply === 'correct') {
        incrementScore(SCORE_POINTS);
    }

    clickedChoice.parentElement.classList.add(classToApply);
    
    // Tandai semua pilihan sebagai sudah dijawab
    Array.from(choicesContainer.children).forEach(child => {
        child.classList.add('answered');
    });

    // Beri sedikit jeda sebelum ke pertanyaan berikutnya
    setTimeout(() => {
        getNewQuestion();
    }, 1200);
});

// Fungsi untuk menambah skor
function incrementScore(num) {
    score += num;
    scoreText.innerText = score;
}

// Fungsi untuk menampilkan layar akhir
function showEndScreen() {
    quizScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');

    finalScoreText.innerText = `Skor Akhirmu: ${score}`;
    
    if (score >= 80) {
        endTitle.innerText = "PAKAR GENETIKA!";
        endMessage.innerText = "Luar biasa! Pemahamanmu setara dengan Gregor Mendel sendiri. Kamu telah menaklukkan kode kehidupan!";
        endImage.src = "https://em-content.zobj.net/source/microsoft/379/1st-place-medal_1f947.png";
    } else if (score >= 50) {
        endTitle.innerText = "ILMUWAN MUDA!";
        endMessage.innerText = "Kerja bagus! Pengetahuanmu berkembang pesat. Teruslah bereksperimen dan kamu akan segera menjadi pakar!";
        endImage.src = "https://em-content.zobj.net/source/microsoft/379/2nd-place-medal_1f948.png";
    } else {
        endTitle.innerText = "PENJELAJAH DNA!";
        endMessage.innerText = "Awal yang baik! Setiap penjelajahan dimulai dengan satu langkah. Ulangi petualangan ini untuk memperkuat pengetahuanmu!";
        endImage.src = "https://em-content.zobj.net/source/microsoft/379/3rd-place-medal_1f949.png";
    }
}


// Event Listeners untuk Tombol
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);
