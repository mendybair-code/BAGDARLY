const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {
    document.getElementById("mamandyq").scrollIntoView({
        behavior: "smooth"
    });
});const taskItems = document.querySelectorAll(".task-item");
const answerList = document.getElementById("answerList");
const checkAnswer = document.getElementById("checkAnswer");
const resetTask = document.getElementById("resetTask");
const taskResult = document.getElementById("taskResult");

let selectedOrder = [];

taskItems.forEach(function (item) {
    item.addEventListener("click", function () {
        selectedOrder.push(Number(item.dataset.order));

        const listItem = document.createElement("li");
        listItem.textContent = item.textContent;
        answerList.appendChild(listItem);

        item.disabled = true;
    });
});

checkAnswer.addEventListener("click", function () {
    if (selectedOrder.length < 6) {
        taskResult.textContent = "Алдымен барлық бөлімді таңдаңыз.";
        taskResult.style.color = "#d97706";
        return;
    }

    const correctOrder = [1, 2, 3, 4, 5, 6];
    const isCorrect = selectedOrder.every(function (number, index) {
        return number === correctOrder[index];
    });

    if (isCorrect) {
        taskResult.textContent = "Дұрыс! Сіз 20 ұпай жинадыңыз.";
        taskResult.style.color = "green";
    } else {
        taskResult.textContent = "Реті дұрыс емес. Қайтадан байқап көріңіз.";
        taskResult.style.color = "red";
    }
});

resetTask.addEventListener("click", function () {
    selectedOrder = [];
    answerList.innerHTML = "";
    taskResult.textContent = "";

    taskItems.forEach(function (item) {
        item.disabled = false;
    });
});const checkErrors = document.getElementById("checkErrors");
const resetErrors = document.getElementById("resetErrors");
const errorResult = document.getElementById("errorResult");
const errorCheckboxes = document.querySelectorAll(
    ".error-options input[type='checkbox']"
);

checkErrors.addEventListener("click", function () {
    const selectedErrors = document.querySelectorAll(
        ".error-options input[type='checkbox']:checked"
    );

    if (selectedErrors.length !== 5) {
        errorResult.textContent = "Дәл 5 нұсқаны таңдаңыз.";
        errorResult.style.color = "#d97706";
        return;
    }

    const allCorrect = Array.from(selectedErrors).every(function (checkbox) {
        return checkbox.value === "correct";
    });

    if (allCorrect) {
        errorResult.textContent = "Дұрыс! Сіз 15 ұпай жинадыңыз.";
        errorResult.style.color = "green";
    } else {
        errorResult.textContent = "Кейбір жауаптар қате. Қайтадан байқап көріңіз.";
        errorResult.style.color = "red";
    }
});

resetErrors.addEventListener("click", function () {
    errorCheckboxes.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    errorResult.textContent = "";
});const clubName = document.getElementById("clubName");
const clubDescription = document.getElementById("clubDescription");
const clubSchedule = document.getElementById("clubSchedule");
const clubTeacher = document.getElementById("clubTeacher");
const createPage = document.getElementById("createPage");
const resetPage = document.getElementById("resetPage");
const pagePreview = document.getElementById("pagePreview");
const createResult = document.getElementById("createResult");

createPage.addEventListener("click", function () {
    if (
        clubName.value === "" ||
        clubDescription.value.trim() === "" ||
        clubSchedule.value.trim() === "" ||
        clubTeacher.value.trim() === ""
    ) {
        createResult.textContent = "Барлық жолды толтырыңыз.";
        createResult.style.color = "#d97706";
        return;
    }

    pagePreview.innerHTML = `
        <h3>${clubName.value} үйірмесі</h3>
        <p>${clubDescription.value}</p>
        <p><strong>Сабақ кестесі:</strong> ${clubSchedule.value}</p>
        <p><strong>Жетекшісі:</strong> ${clubTeacher.value}</p>
        <button>Үйірмеге жазылу</button>
    `;

    createResult.textContent =
        "Жарайсыз! Веб-бет дайын. Сіз 65 ұпай жинадыңыз.";
    createResult.style.color = "green";
});

resetPage.addEventListener("click", function () {
    clubName.value = "";
    clubDescription.value = "";
    clubSchedule.value = "";
    clubTeacher.value = "";

    pagePreview.innerHTML =
        "<p>Дайын веб-бет осы жерде көрсетіледі.</p>";

    createResult.textContent = "";
});let firstTaskScore = 0;
let secondTaskScore = 0;
let thirdTaskScore = 0;

checkAnswer.addEventListener("click", function () {
    const correctOrder = [1, 2, 3, 4, 5, 6];

    const isCorrect =
        selectedOrder.length === 6 &&
        selectedOrder.every(function (number, index) {
            return number === correctOrder[index];
        });

    firstTaskScore = isCorrect ? 20 : 0;
});

resetTask.addEventListener("click", function () {
    firstTaskScore = 0;
});

checkErrors.addEventListener("click", function () {
    const selectedErrors = document.querySelectorAll(
        ".error-options input[type='checkbox']:checked"
    );

    const allCorrect =
        selectedErrors.length === 5 &&
        Array.from(selectedErrors).every(function (checkbox) {
            return checkbox.value === "correct";
        });

    secondTaskScore = allCorrect ? 15 : 0;
});

resetErrors.addEventListener("click", function () {
    secondTaskScore = 0;
});

createPage.addEventListener("click", function () {
    const allFieldsCompleted =
        clubName.value !== "" &&
        clubDescription.value.trim() !== "" &&
        clubSchedule.value.trim() !== "" &&
        clubTeacher.value.trim() !== "";

    thirdTaskScore = allFieldsCompleted ? 65 : 0;
});

resetPage.addEventListener("click", function () {
    thirdTaskScore = 0;
});

const showResult = document.getElementById("showResult");
const resultCard = document.getElementById("resultCard");
const totalScore = document.getElementById("totalScore");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");

showResult.addEventListener("click", function () {
    const total =
        firstTaskScore + secondTaskScore + thirdTaskScore;

    resultCard.style.display = "block";
    totalScore.textContent = total;

    if (total === 100) {
        resultTitle.textContent = "Өте жақсы нәтиже!";
        resultText.textContent =
            "Сізде веб-бет құрастыруға қызығушылық, логикалық ойлау және шығармашылық қабілет байқалды.";
    } else if (total >= 65) {
        resultTitle.textContent = "Жақсы нәтиже!";
        resultText.textContent =
            "Сізде frontend бағытына қажетті кейбір қабілеттер байқалды. Қосымша тапсырмаларды орындап көріңіз.";
    } else if (total > 0) {
        resultTitle.textContent = "Жақсы бастама!";
        resultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсарта аласыз.";
    } else {
        resultTitle.textContent = "Тапсырмалар аяқталмаған";
        resultText.textContent =
            "Алдымен үш тапсырманы орындаңыз.";
    }

    document.getElementById("logicBar").style.width =
        firstTaskScore === 20 ? "100%" : "20%";

    document.getElementById("errorBar").style.width =
        secondTaskScore === 15 ? "100%" : "20%";

    document.getElementById("creativeBar").style.width =
        thirdTaskScore === 65 ? "100%" : "20%";
});