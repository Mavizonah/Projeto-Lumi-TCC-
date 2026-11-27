/* ==========================================
   CONTROLE DE NAVEGAÇÃO E INTERFACE
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os ícones do Lucide
    if (window.lucide) {
        lucide.createIcons();
    }

    // Configura a URL do Typebot a partir do config.js
    const typebotIframe = document.getElementById('typebot-iframe');
    if (typebotIframe && typeof CONFIG !== 'undefined') {
        typebotIframe.src = CONFIG.typebotUrl;
    }

    // Elementos da DOM
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const homeView = document.getElementById('home-view');
    const chatView = document.getElementById('chat-view');

    // Botões de navegação
    const navHome = document.getElementById('nav-home');
    const navChat = document.getElementById('nav-chat');
    const btnHeroChat = document.getElementById('btn-hero-chat');
    const cardChat = document.getElementById('card-chat');
    const btnBackHome = document.getElementById('btn-back-home');
    const cardDocs = document.getElementById('card-biblioteca');
    const navDocs = document.getElementById('nav-biblioteca-de-dicas');

    // Alternar menu mobile
    function toggleMenu() {
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
    }

    if (menuToggleBtn) menuToggleBtn.addEventListener('click', toggleMenu);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', toggleMenu);

    // Abrir tela do Chat
    function openChat(e) {
        if (e) e.preventDefault();
        homeView.style.display = 'none';
        chatView.style.display = 'block';
        if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
            toggleMenu();
        }
    }

    // Voltar para a Home
    
    // Voltar para a Home
    function showHome(e) {
        if (e) e.preventDefault();

        homeView.style.display = 'block';
        chatView.style.display = 'none';

        const viewsToHide = [
            'library-view',
            'studies-view',
            'organization-view',
            'reading-view'
        ];

        viewsToHide.forEach(id => {
            const view = document.getElementById(id);
            if (view) view.style.display = 'none';
        });

        if (
            window.innerWidth <= 768 &&
            sidebar &&
            sidebar.classList.contains('active')
        ) {
            toggleMenu();
        }
    }

    // Eventos de clique
    if (navHome) navHome.addEventListener('click', showHome);
    if (btnBackHome) btnBackHome.addEventListener('click', showHome);

    if (navChat) navChat.addEventListener('click', openChat);
    if (btnHeroChat) btnHeroChat.addEventListener('click', openChat);
    if (cardChat) cardChat.addEventListener('click', openChat);

    
function openLibrary(e) {
    if (e) e.preventDefault();

    homeView.style.display = 'none';
    chatView.style.display = 'none';

    const libraryView = document.getElementById('library-view');
    if (libraryView) {
        libraryView.style.display = 'block';
    }

    if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains('active')
    ) {
        toggleMenu();
    }
}

if (cardDocs) cardDocs.addEventListener('click', openLibrary);
if (navDocs) navDocs.addEventListener('click', openLibrary);


    // Elementos das categorias da biblioteca
    const libraryView = document.getElementById('library-view');

    const libraryCategories = [
        { cardId: 'tip-studies', viewId: 'studies-view' },
        { cardId: 'tip-organization', viewId: 'organization-view' },
        { cardId: 'tip-reading', viewId: 'reading-view' }
    ];

    // Abrir a categoria selecionada
    function openLibraryCategory(e, viewId) {
        if (e) e.preventDefault();

        homeView.style.display = 'none';
        chatView.style.display = 'none';
        libraryView.style.display = 'none';

        libraryCategories.forEach(category => {
            const view = document.getElementById(category.viewId);
            if (view) view.style.display = 'none';
        });

        const selectedView = document.getElementById(viewId);

        if (selectedView) {
            selectedView.style.display = 'block';
        }

        if (
            window.innerWidth <= 768 &&
            sidebar &&
            sidebar.classList.contains('active')
        ) {
            toggleMenu();
        }

        if (window.lucide) {
            lucide.createIcons();
        }
    }

    // Conectar cada card à sua categoria
    libraryCategories.forEach(category => {
        const card = document.getElementById(category.cardId);

        if (card) {
            card.addEventListener('click', e => {
                openLibraryCategory(e, category.viewId);
            });
        }
    });

    // Botões para voltar à biblioteca
    document.querySelectorAll('[data-library-back]').forEach(button => {
        button.addEventListener('click', e => {
            if (e) e.preventDefault();

            const detailViews = libraryCategories.map(category =>
                document.getElementById(category.viewId)
            );

            detailViews.forEach(view => {
                if (view) view.style.display = 'none';
            });

            libraryView.style.display = 'block';

            if (window.lucide) {
                lucide.createIcons();
            }
        });
    });

    // Botões para voltar ao início
    document.querySelectorAll('[data-library-home]').forEach(button => {
        button.addEventListener('click', showHome);
    });

    
    // Mini desafio da página Dicas de Estudo
    const studyQuiz = document.getElementById('study-quiz');

    if (studyQuiz) {
        const answerButtons = studyQuiz.querySelectorAll('[data-study-answer]');
        const feedback = document.getElementById('study-quiz-feedback');
        const retryButton = document.getElementById('study-quiz-retry');

        answerButtons.forEach(button => {
            button.addEventListener('click', () => {
                const isCorrect = button.dataset.studyAnswer === 'correct';

                answerButtons.forEach(option => {
                    option.disabled = true;

                    if (option.dataset.studyAnswer === 'correct') {
                        option.classList.add('is-correct');
                    }
                });

                if (isCorrect) {
                    feedback.textContent =
                        'Muito bem! Explicar o conteúdo com suas próprias palavras ajuda você a verificar o que realmente compreendeu.';
                } else {
                    button.classList.add('is-wrong');
                    feedback.textContent =
                        'Ainda não! Experimente explicar o conteúdo com suas próprias palavras. Isso ajuda a identificar o que você já entendeu e o que precisa revisar.';
                }

                retryButton.hidden = false;
            });
        });

        retryButton.addEventListener('click', () => {
            answerButtons.forEach(button => {
                button.disabled = false;
                button.classList.remove('is-correct', 'is-wrong');
            });

            feedback.textContent = '';
            retryButton.hidden = true;
        });
    }

    // Atualiza os ícones da página de estudo
    if (window.lucide) {
        lucide.createIcons();
    }
    
        // QUIZ DE LEITURA E INTERPRETAÇÃO
    const readingQuiz = document.getElementById('reading-quiz');

    if (readingQuiz) {
        const passage = document.getElementById('reading-passage');
        const question = document.getElementById('reading-question');
        const optionsContainer = document.getElementById('reading-options');
        const feedback = document.getElementById('reading-quiz-feedback');
        const questionNumber = document.getElementById('reading-question-number');
        const scoreDisplay = document.getElementById('reading-question-score');
        const progressFill = document.getElementById('reading-quiz-progress-fill');
        const nextButton = document.getElementById('reading-next-question');
        const game = document.getElementById('reading-quiz-game');
        const result = document.getElementById('reading-quiz-result');
        const resultTitle = document.getElementById('reading-result-title');
        const resultMessage = document.getElementById('reading-result-message');
        const retryButton = document.getElementById('reading-quiz-retry');

        const questions = [
            {
                passage: 'Marina passou a organizar seus estudos em pequenas etapas. Depois de algumas semanas, percebeu que conseguia revisar os conteúdos com mais tranquilidade.',
                question: 'Qual é a ideia principal do texto?',
                options: [
                    'Marina desistiu de estudar.',
                    'Organizar os estudos ajudou Marina a revisar com mais tranquilidade.',
                    'Marina passou a estudar somente antes das provas.'
                ],
                correct: 1,
                explanation: 'Isso mesmo! O texto mostra que dividir os estudos em etapas tornou as revisões mais tranquilas.'
            },
            {
                passage: 'Ao olhar pela janela, Pedro viu as pessoas abrindo guarda-chuvas e voltou para buscar o seu antes de sair.',
                question: 'O que podemos concluir a partir das pistas do texto?',
                options: [
                    'Pedro estava atrasado para a escola.',
                    'Pedro não gostava de sair de casa.',
                    'Provavelmente estava chovendo ou começando a chover.'
                ],
                correct: 2,
                explanation: 'Correto! Os guarda-chuvas são uma pista que permite deduzir que estava chovendo ou que a chuva estava começando.'
            },
            {
                passage: 'Na frase “Mesmo cansada, Ana continuou a leitura até terminar o capítulo”, a expressão “mesmo cansada” indica uma dificuldade.',
                question: 'O que essa expressão revela sobre a atitude de Ana?',
                options: [
                    'Ela continuou apesar do cansaço.',
                    'Ela decidiu abandonar o livro.',
                    'Ela não estava interessada na leitura.'
                ],
                correct: 0,
                explanation: 'Exatamente! A expressão mostra que Ana continuou lendo apesar de estar cansada.'
            },
            {
                passage: 'Em um cartaz da escola estava escrito: “Doe um livro e ajude a espalhar histórias!”.',
                question: 'Qual é a principal intenção desse cartaz?',
                options: [
                    'Ensinar como escrever um livro.',
                    'Incentivar as pessoas a doarem livros.',
                    'Avisar que a biblioteca será fechada.'
                ],
                correct: 1,
                explanation: 'Muito bem! O cartaz procura incentivar a doação de livros.'
            },
            {
                passage: 'Leia o enunciado: “Compare os dois personagens e explique uma diferença entre eles”.',
                question: 'O que a questão pede para você fazer?',
                options: [
                    'Copiar todo o texto dos personagens.',
                    'Escolher o personagem de que mais gosta.',
                    'Apontar uma diferença entre os personagens e explicá-la.'
                ],
                correct: 2,
                explanation: 'Isso mesmo! Comparar é observar semelhanças ou diferenças. Nesse caso, o enunciado pede uma diferença explicada.'
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let answered = false;

        function showQuestion() {
            const item = questions[currentQuestion];

            answered = false;
            questionNumber.textContent =
                `Pergunta ${currentQuestion + 1} de ${questions.length}`;
            scoreDisplay.textContent = `Acertos: ${score}`;
            progressFill.style.width =
                `${(currentQuestion / questions.length) * 100}%`;

            passage.textContent = item.passage;
            question.textContent = item.question;
            feedback.textContent = '';
            optionsContainer.replaceChildren();

            nextButton.hidden = true;
            nextButton.textContent =
                currentQuestion === questions.length - 1
                    ? 'Ver resultado'
                    : 'Próxima pergunta';

            item.options.forEach((optionText, index) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'study-quiz-option';
                button.textContent =
                    `${String.fromCharCode(65 + index)}) ${optionText}`;

                button.addEventListener('click', () => {
                    if (answered) return;

                    answered = true;
                    const isCorrect = index === item.correct;

                    if (isCorrect) {
                        score++;
                        button.classList.add('is-correct');
                        feedback.textContent = `Muito bem! ${item.explanation}`;
                    } else {
                        button.classList.add('is-wrong');
                        feedback.textContent =
                            `Ainda não! ${item.explanation}`;
                    }

                    optionsContainer.querySelectorAll('button').forEach((option, optionIndex) => {
                        option.disabled = true;

                        if (optionIndex === item.correct) {
                            option.classList.add('is-correct');
                        }
                    });

                    scoreDisplay.textContent = `Acertos: ${score}`;
                    progressFill.style.width =
                        `${((currentQuestion + 1) / questions.length) * 100}%`;
                    nextButton.hidden = false;
                });

                optionsContainer.appendChild(button);
            });
        }

        function finishQuiz() {
            game.hidden = true;
            result.hidden = false;
            progressFill.style.width = '100%';
            resultTitle.textContent = `Você acertou ${score} de ${questions.length}!`;

            if (score === 5) {
                resultMessage.textContent =
                    'Excelente! Você demonstrou muita atenção aos textos e enunciados.';
            } else if (score >= 3) {
                resultMessage.textContent =
                    'Muito bom! Você já está no caminho certo. Revise as explicações das questões para aprender ainda mais.';
            } else {
                resultMessage.textContent =
                    'Continue praticando! Leia os textos com calma e procure as pistas antes de responder. Você pode tentar novamente.';
            }

            if (window.lucide) {
                lucide.createIcons();
            }
        }

        nextButton.addEventListener('click', () => {
            if (!answered) return;

            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                showQuestion();
            } else {
                finishQuiz();
            }
        });

        retryButton.addEventListener('click', () => {
            currentQuestion = 0;
            score = 0;
            answered = false;
            game.hidden = false;
            result.hidden = true;
            showQuestion();
        });

        showQuestion();
    }
});