function calculateNextBirthday(dobString) {
    const dob = new Date(dobString);
    if (isNaN(dob)) {
        return { error: "Invalid date of birth" };
    }

    const today = new Date();
    const birthDay = dob.getDate();
    const birthMonth = dob.getMonth();
    let nextBirthday = new Date(today.getFullYear(), birthMonth, birthDay);

    if (nextBirthday < today || nextBirthday.toDateString() === today.toDateString()) {
        nextBirthday = new Date(today.getFullYear() + 1, birthMonth, birthDay);
    }

    const diffTime = nextBirthday - today;
    const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const formattedDate = nextBirthday.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return {
        nextBirthday: formattedDate,
        daysRemaining: daysRemaining
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const displayBtn = document.getElementById('displayBtn');
    const dobInput = document.getElementById('dob');
    const resultDiv = document.getElementById('result');

    displayBtn.addEventListener('click', () => {
        const dob = dobInput.value;
        const result = calculateNextBirthday(dob);

        if (result.error) {
            resultDiv.classList.add('error');
            resultDiv.textContent = result.error;
        } else {
            resultDiv.classList.remove('error');
            resultDiv.innerHTML = `Your next birthday is on <strong>${result.nextBirthday}</strong>.<br>Days remaining: <strong>${result.daysRemaining} days.</strong>`;
        }
    });
});