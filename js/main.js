document.querySelector('#button-next').addEventListener('click', () => {
    let questionNumber = parseInt(document.querySelector('#question-number').textContent);
    const nextQuestion = document.querySelector('.quiz__question_active').nextElementSibling;
    const nextStep = document.querySelector('.form-step_active').nextElementSibling;

    document.querySelectorAll('.quiz__question').forEach(el => {
        el.classList.remove('quiz__question_active');
    });
    
    if (nextQuestion) {
        questionNumber++;
        document.querySelector('#question-number').textContent = questionNumber;
        nextQuestion.classList.add('quiz__question_active');
        return;
    }    

    document.querySelectorAll('.form-step').forEach(el => {
        el.classList.remove('form-step_active');
     });
     nextStep.classList.add('form-step_active');    
});