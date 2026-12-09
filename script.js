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
});const uxItems = document.querySelectorAll(".ux-item");
const uxAnswerList = document.getElementById("uxAnswerList");
const checkUxAnswer = document.getElementById("checkUxAnswer");
const resetUxTask = document.getElementById("resetUxTask");
const uxTaskResult = document.getElementById("uxTaskResult");

let uxSelectedOrder = [];

uxItems.forEach(function (item) {
    item.addEventListener("click", function () {
        uxSelectedOrder.push(Number(item.dataset.order));

        const listItem = document.createElement("li");
        listItem.textContent = item.textContent;
        uxAnswerList.appendChild(listItem);

        item.disabled = true;
    });
});

checkUxAnswer.addEventListener("click", function () {
    if (uxSelectedOrder.length < 6) {
        uxTaskResult.textContent =
            "Алдымен барлық элементті таңдаңыз.";
        uxTaskResult.style.color = "#d97706";
        return;
    }

    const correctUxOrder = [1, 2, 3, 4, 5, 6];

    const isUxCorrect = uxSelectedOrder.every(
        function (number, index) {
            return number === correctUxOrder[index];
        }
    );

    if (isUxCorrect) {
        uxTaskResult.textContent =
            "Дұрыс! Сіз 20 ұпай жинадыңыз.";
        uxTaskResult.style.color = "green";
    } else {
        uxTaskResult.textContent =
            "Реті дұрыс емес. Қайтадан байқап көріңіз.";
        uxTaskResult.style.color = "red";
    }
});

resetUxTask.addEventListener("click", function () {
    uxSelectedOrder = [];
    uxAnswerList.innerHTML = "";
    uxTaskResult.textContent = "";

    uxItems.forEach(function (item) {
        item.disabled = false;
    });
});const checkUxProblems =
    document.getElementById("checkUxProblems");

const resetUxProblems =
    document.getElementById("resetUxProblems");

const uxProblemResult =
    document.getElementById("uxProblemResult");

const uxProblemCheckboxes = document.querySelectorAll(
    ".ux-options input[type='checkbox']"
);

checkUxProblems.addEventListener("click", function () {
    const selectedProblems = document.querySelectorAll(
        ".ux-options input[type='checkbox']:checked"
    );

    if (selectedProblems.length !== 2) {
        uxProblemResult.textContent =
            "Дәл 2 шешімді таңдаңыз.";
        uxProblemResult.style.color = "#d97706";
        return;
    }

    const allUxCorrect = Array.from(selectedProblems).every(
        function (checkbox) {
            return checkbox.value === "correct";
        }
    );

    if (allUxCorrect) {
        uxProblemResult.textContent =
            "Дұрыс! Сіз 30 ұпай жинадыңыз.";
        uxProblemResult.style.color = "green";
    } else {
        uxProblemResult.textContent =
            "Шешімдердің бірі дұрыс емес. Қайта байқап көріңіз.";
        uxProblemResult.style.color = "red";
    }
});

resetUxProblems.addEventListener("click", function () {
    uxProblemCheckboxes.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    uxProblemResult.textContent = "";
});const mealName = document.getElementById("mealName");
const mealCount = document.getElementById("mealCount");
const pickupTime = document.getElementById("pickupTime");

const createUxPrototype =
    document.getElementById("createUxPrototype");

const resetUxPrototype =
    document.getElementById("resetUxPrototype");

const uxPrototype =
    document.getElementById("uxPrototype");

const uxPrototypeResult =
    document.getElementById("uxPrototypeResult");

createUxPrototype.addEventListener("click", function () {
    if (
        mealName.value === "" ||
        mealCount.value === "" ||
        pickupTime.value === ""
    ) {
        uxPrototypeResult.textContent =
            "Барлық жолды толтырыңыз.";
        uxPrototypeResult.style.color = "#d97706";
        return;
    }

    uxPrototype.innerHTML = `
        <div class="prototype-screen">
            <h4>1-экран: Мәзір</h4>
            <p>Бүгінгі тағамдар</p>
            <p><strong>${mealName.value}</strong></p>
            <div class="screen-button">Таңдау</div>
        </div>

        <div class="prototype-screen">
            <h4>2-экран: Тапсырыс</h4>
            <p><strong>Тағам:</strong> ${mealName.value}</p>
            <p><strong>Саны:</strong> ${mealCount.value}</p>
            <p><strong>Алу уақыты:</strong> ${pickupTime.value}</p>
            <div class="screen-button">Растау</div>
        </div>

        <div class="prototype-screen">
            <h4>3-экран: Дайын</h4>
            <p>Тапсырысыңыз қабылданды!</p>
            <p>${pickupTime.value}-де алып кетіңіз.</p>
            <div class="screen-button">Басты бетке өту</div>
        </div>
    `;

    uxPrototypeResult.textContent =
        "Прототип дайын! Сіз 50 ұпай жинадыңыз.";
    uxPrototypeResult.style.color = "green";
});

resetUxPrototype.addEventListener("click", function () {
    mealName.value = "";
    mealCount.value = "";
    pickupTime.value = "";

    uxPrototype.innerHTML =
        "<p>Үш экранды прототип осы жерде көрсетіледі.</p>";

    uxPrototypeResult.textContent = "";
});let uxFirstScore = 0;
let uxSecondScore = 0;
let uxThirdScore = 0;

checkUxAnswer.addEventListener("click", function () {
    const correctUxOrder = [1, 2, 3, 4, 5, 6];

    const isCorrect =
        uxSelectedOrder.length === 6 &&
        uxSelectedOrder.every(function (number, index) {
            return number === correctUxOrder[index];
        });

    uxFirstScore = isCorrect ? 20 : 0;
});

resetUxTask.addEventListener("click", function () {
    uxFirstScore = 0;
});

checkUxProblems.addEventListener("click", function () {
    const selected = document.querySelectorAll(
        ".ux-options input[type='checkbox']:checked"
    );

    const isCorrect =
        selected.length === 2 &&
        Array.from(selected).every(function (checkbox) {
            return checkbox.value === "correct";
        });

    uxSecondScore = isCorrect ? 30 : 0;
});

resetUxProblems.addEventListener("click", function () {
    uxSecondScore = 0;
});

createUxPrototype.addEventListener("click", function () {
    const completed =
        mealName.value !== "" &&
        mealCount.value !== "" &&
        pickupTime.value !== "";

    uxThirdScore = completed ? 50 : 0;
});

resetUxPrototype.addEventListener("click", function () {
    uxThirdScore = 0;
});

const showUxResult =
    document.getElementById("showUxResult");

const uxResultCard =
    document.getElementById("uxResultCard");

const uxTotalScore =
    document.getElementById("uxTotalScore");

const uxResultTitle =
    document.getElementById("uxResultTitle");

const uxResultText =
    document.getElementById("uxResultText");

showUxResult.addEventListener("click", function () {
    const total =
        uxFirstScore + uxSecondScore + uxThirdScore;

    uxResultCard.style.display = "block";
    uxTotalScore.textContent = total;

    if (total === 100) {
        uxResultTitle.textContent = "Өте жақсы нәтиже!";

        uxResultText.textContent =
            "Сізде ақпаратты реттеу, пайдаланушыны түсіну және интерфейс прототипін жасау қабілеттері байқалды.";
    } else if (total >= 50) {
        uxResultTitle.textContent = "Жақсы нәтиже!";

        uxResultText.textContent =
            "Сізде UX/UI дизайнына қажетті кейбір қабілеттер байқалды. Қалған тапсырмаларды да орындап көріңіз.";
    } else if (total > 0) {
        uxResultTitle.textContent = "Жақсы бастама!";

        uxResultText.textContent =
            "Тәжірибені жалғастырып, нәтижеңізді жақсарта аласыз.";
    } else {
        uxResultTitle.textContent =
            "Тапсырмалар аяқталмаған";

        uxResultText.textContent =
            "Алдымен үш тапсырманы орындаңыз.";
    }

    document.getElementById("uxStructureBar").style.width =
        uxFirstScore === 20 ? "100%" : "20%";

    document.getElementById("uxUserBar").style.width =
        uxSecondScore === 30 ? "100%" : "20%";

    document.getElementById("uxPrototypeBar").style.width =
        uxThirdScore === 50 ? "100%" : "20%";
});const checkTeacherAnswer =
    document.getElementById("checkTeacherAnswer");

const resetTeacherTask =
    document.getElementById("resetTeacherTask");

const teacherTaskResult =
    document.getElementById("teacherTaskResult");

const teacherAnswers = document.querySelectorAll(
    "input[name='teacherAnswer']"
);

checkTeacherAnswer.addEventListener("click", function () {
    const selectedAnswer = document.querySelector(
        "input[name='teacherAnswer']:checked"
    );

    if (!selectedAnswer) {
        teacherTaskResult.textContent =
            "Алдымен бір жауапты таңдаңыз.";
        teacherTaskResult.style.color = "#d97706";
        return;
    }

    if (selectedAnswer.value === "correct") {
        teacherTaskResult.textContent =
            "Дұрыс! Сіз 25 ұпай жинадыңыз.";
        teacherTaskResult.style.color = "green";
    } else {
        teacherTaskResult.textContent =
            "Бұл түсіндіру балаға қолайсыз. Қайта байқап көріңіз.";
        teacherTaskResult.style.color = "red";
    }
});

resetTeacherTask.addEventListener("click", function () {
    teacherAnswers.forEach(function (answer) {
        answer.checked = false;
    });

    teacherTaskResult.textContent = "";
});const lessonTopic =
    document.getElementById("lessonTopic");

const lessonGoal =
    document.getElementById("lessonGoal");

const lessonActivity =
    document.getElementById("lessonActivity");

const lessonQuestion =
    document.getElementById("lessonQuestion");

const createLessonPlan =
    document.getElementById("createLessonPlan");

const resetLessonPlan =
    document.getElementById("resetLessonPlan");

const lessonPreview =
    document.getElementById("lessonPreview");

const lessonPlanResult =
    document.getElementById("lessonPlanResult");

createLessonPlan.addEventListener("click", function () {
    if (
        lessonTopic.value.trim() === "" ||
        lessonGoal.value.trim() === "" ||
        lessonActivity.value.trim() === "" ||
        lessonQuestion.value.trim() === ""
    ) {
        lessonPlanResult.textContent =
            "Барлық жолды толтырыңыз.";
        lessonPlanResult.style.color = "#d97706";
        return;
    }

    lessonPreview.innerHTML = `
        <h3>${lessonTopic.value}</h3>

        <p>
            <strong>Сабақ мақсаты:</strong><br>
            ${lessonGoal.value}
        </p>

        <p>
            <strong>Оқушы әрекеті:</strong><br>
            ${lessonActivity.value}
        </p>

        <p>
            <strong>Тексеру сұрағы:</strong><br>
            ${lessonQuestion.value}
        </p>
    `;

    lessonPlanResult.textContent =
        "Сабақ жоспары дайын! Сіз 35 ұпай жинадыңыз.";
    lessonPlanResult.style.color = "green";
});

resetLessonPlan.addEventListener("click", function () {
    lessonTopic.value = "";
    lessonGoal.value = "";
    lessonActivity.value = "";
    lessonQuestion.value = "";

    lessonPreview.innerHTML =
        "<p>Дайын сабақ жоспары осы жерде көрсетіледі.</p>";

    lessonPlanResult.textContent = "";
});const checkFeedback =
    document.getElementById("checkFeedback");

const resetFeedback =
    document.getElementById("resetFeedback");

const feedbackResult =
    document.getElementById("feedbackResult");

const feedbackAnswers = document.querySelectorAll(
    "input[name='feedbackAnswer']"
);

checkFeedback.addEventListener("click", function () {
    const selectedFeedback = document.querySelector(
        "input[name='feedbackAnswer']:checked"
    );

    if (!selectedFeedback) {
        feedbackResult.textContent =
            "Алдымен бір жауапты таңдаңыз.";
        feedbackResult.style.color = "#d97706";
        return;
    }

    if (selectedFeedback.value === "correct") {
        feedbackResult.textContent =
            "Дұрыс! Сіз 40 ұпай жинадыңыз.";
        feedbackResult.style.color = "green";
    } else {
        feedbackResult.textContent =
            "Бұл жауап оқушыға қолдау көрсетпейді. Қайта байқап көріңіз.";
        feedbackResult.style.color = "red";
    }
});

resetFeedback.addEventListener("click", function () {
    feedbackAnswers.forEach(function (answer) {
        answer.checked = false;
    });

    feedbackResult.textContent = "";
});let teacherFirstScore = 0;
let teacherSecondScore = 0;
let teacherThirdScore = 0;

checkTeacherAnswer.addEventListener("click", function () {
    const selected = document.querySelector(
        "input[name='teacherAnswer']:checked"
    );

    teacherFirstScore =
        selected && selected.value === "correct" ? 25 : 0;
});

resetTeacherTask.addEventListener("click", function () {
    teacherFirstScore = 0;
});

createLessonPlan.addEventListener("click", function () {
    const completed =
        lessonTopic.value.trim() !== "" &&
        lessonGoal.value.trim() !== "" &&
        lessonActivity.value.trim() !== "" &&
        lessonQuestion.value.trim() !== "";

    teacherSecondScore = completed ? 35 : 0;
});

resetLessonPlan.addEventListener("click", function () {
    teacherSecondScore = 0;
});

checkFeedback.addEventListener("click", function () {
    const selected = document.querySelector(
        "input[name='feedbackAnswer']:checked"
    );

    teacherThirdScore =
        selected && selected.value === "correct" ? 40 : 0;
});

resetFeedback.addEventListener("click", function () {
    teacherThirdScore = 0;
});

const showTeacherResult =
    document.getElementById("showTeacherResult");

const teacherResultCard =
    document.getElementById("teacherResultCard");

const teacherTotalScore =
    document.getElementById("teacherTotalScore");

const teacherResultTitle =
    document.getElementById("teacherResultTitle");

const teacherResultText =
    document.getElementById("teacherResultText");

showTeacherResult.addEventListener("click", function () {
    const total =
        teacherFirstScore +
        teacherSecondScore +
        teacherThirdScore;

    teacherResultCard.style.display = "block";
    teacherTotalScore.textContent = total;

    if (total === 100) {
        teacherResultTitle.textContent =
            "Өте жақсы нәтиже!";

        teacherResultText.textContent =
            "Сізде түсінікті жеткізу, сабақты жоспарлау және оқушыға қолдау көрсету қабілеттері байқалды.";
    } else if (total >= 60) {
        teacherResultTitle.textContent =
            "Жақсы нәтиже!";

        teacherResultText.textContent =
            "Сізде педагогикалық бағытқа қажетті кейбір қабілеттер байқалды.";
    } else if (total > 0) {
        teacherResultTitle.textContent =
            "Жақсы бастама!";

        teacherResultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсартыңыз.";
    } else {
        teacherResultTitle.textContent =
            "Тапсырмалар аяқталмаған";

        teacherResultText.textContent =
            "Алдымен үш тапсырманы орындаңыз.";
    }

    document.getElementById("teacherExplainBar").style.width =
        teacherFirstScore === 25 ? "100%" : "20%";

    document.getElementById("teacherPlanBar").style.width =
        teacherSecondScore === 35 ? "100%" : "20%";

    document.getElementById("teacherFeedbackBar").style.width =
        teacherThirdScore === 40 ? "100%" : "20%";
});const checkProductAnswer =
    document.getElementById("checkProductAnswer");

const resetProductTask =
    document.getElementById("resetProductTask");

const productTaskResult =
    document.getElementById("productTaskResult");

const productAnswers = document.querySelectorAll(
    "input[name='productAnswer']"
);

checkProductAnswer.addEventListener("click", function () {
    const selectedProduct = document.querySelector(
        "input[name='productAnswer']:checked"
    );

    if (!selectedProduct) {
        productTaskResult.textContent =
            "Алдымен бір тауарды таңдаңыз.";
        productTaskResult.style.color = "#d97706";
        return;
    }

    if (selectedProduct.value === "correct") {
        productTaskResult.textContent =
            "Дұрыс! Сіз 30 ұпай жинадыңыз.";
        productTaskResult.style.color = "green";
    } else {
        productTaskResult.textContent =
            "Бұл тауардың сұранысы, бәсекесі немесе пайдасы қолайсыз. Қайта таңдаңыз.";
        productTaskResult.style.color = "red";
    }
});

resetProductTask.addEventListener("click", function () {
    productAnswers.forEach(function (answer) {
        answer.checked = false;
    });

    productTaskResult.textContent = "";
});const productTitle =
    document.getElementById("productTitle");

const targetAudience =
    document.getElementById("targetAudience");

const productBenefit =
    document.getElementById("productBenefit");

const productDescription =
    document.getElementById("productDescription");

const createProductCard =
    document.getElementById("createProductCard");

const resetProductCard =
    document.getElementById("resetProductCard");

const productCardPreview =
    document.getElementById("productCardPreview");

const productCardResult =
    document.getElementById("productCardResult");

createProductCard.addEventListener("click", function () {
    if (
        productTitle.value.trim() === "" ||
        targetAudience.value.trim() === "" ||
        productBenefit.value.trim() === "" ||
        productDescription.value.trim() === ""
    ) {
        productCardResult.textContent =
            "Барлық жолды толтырыңыз.";
        productCardResult.style.color = "#d97706";
        return;
    }

    productCardPreview.innerHTML = `
        <span class="product-badge">
            Оқу мен жұмысқа арналған
        </span>

        <h3>${productTitle.value}</h3>

        <p>
            <strong>Кімге арналған:</strong><br>
            ${targetAudience.value}
        </p>

        <p>
            <strong>Негізгі артықшылығы:</strong><br>
            ${productBenefit.value}
        </p>

        <p>
            <strong>Сипаттамасы:</strong><br>
            ${productDescription.value}
        </p>
    `;

    productCardResult.textContent =
        "Тауар карточкасы дайын! Сіз 35 ұпай жинадыңыз.";
    productCardResult.style.color = "green";
});

resetProductCard.addEventListener("click", function () {
    productTitle.value = "";
    targetAudience.value = "";
    productBenefit.value = "";
    productDescription.value = "";

    productCardPreview.innerHTML =
        "<p>Дайын тауар карточкасы осы жерде көрсетіледі.</p>";

    productCardResult.textContent = "";
});const purchasePrice =
    document.getElementById("purchasePrice");

const salePrice =
    document.getElementById("salePrice");

const commissionCost =
    document.getElementById("commissionCost");

const logisticsCost =
    document.getElementById("logisticsCost");

const calculateProfit =
    document.getElementById("calculateProfit");

const resetProfit =
    document.getElementById("resetProfit");

const profitResult =
    document.getElementById("profitResult");

const profitScore =
    document.getElementById("profitScore");

calculateProfit.addEventListener("click", function () {
    if (
        purchasePrice.value === "" ||
        salePrice.value === "" ||
        commissionCost.value === "" ||
        logisticsCost.value === ""
    ) {
        profitScore.textContent =
            "Барлық жолды толтырыңыз.";
        profitScore.style.color = "#d97706";
        return;
    }

    const purchase = Number(purchasePrice.value);
    const sale = Number(salePrice.value);
    const commission = Number(commissionCost.value);
    const logistics = Number(logisticsCost.value);

    const profit =
        sale - purchase - commission - logistics;

    if (profit > 0) {
        profitResult.textContent =
            `Бір тауардан түсетін таза пайда: ${profit} теңге`;

        profitScore.textContent =
            "Есептеу орындалды! Сіз 35 ұпай жинадыңыз.";
        profitScore.style.color = "green";
    } else if (profit === 0) {
        profitResult.textContent =
            "Пайда жоқ: кіріс пен шығын тең.";

        profitScore.textContent =
            "Бағаны немесе шығындарды қайта қарастырыңыз.";
        profitScore.style.color = "#d97706";
    } else {
        profitResult.textContent =
            `Залал мөлшері: ${Math.abs(profit)} теңге`;

        profitScore.textContent =
            "Бұл жағдайда сатылым тиімсіз.";
        profitScore.style.color = "red";
    }
});

resetProfit.addEventListener("click", function () {
    purchasePrice.value = "";
    salePrice.value = "";
    commissionCost.value = "";
    logisticsCost.value = "";

    profitResult.textContent =
        "Нәтиже осы жерде көрсетіледі.";

    profitScore.textContent = "";
});let marketingFirstScore = 0;
let marketingSecondScore = 0;
let marketingThirdScore = 0;

checkProductAnswer.addEventListener("click", function () {
    const selected = document.querySelector(
        "input[name='productAnswer']:checked"
    );

    marketingFirstScore =
        selected && selected.value === "correct" ? 30 : 0;
});

resetProductTask.addEventListener("click", function () {
    marketingFirstScore = 0;
});

createProductCard.addEventListener("click", function () {
    const completed =
        productTitle.value.trim() !== "" &&
        targetAudience.value.trim() !== "" &&
        productBenefit.value.trim() !== "" &&
        productDescription.value.trim() !== "";

    marketingSecondScore = completed ? 35 : 0;
});

resetProductCard.addEventListener("click", function () {
    marketingSecondScore = 0;
});

calculateProfit.addEventListener("click", function () {
    if (
        purchasePrice.value === "" ||
        salePrice.value === "" ||
        commissionCost.value === "" ||
        logisticsCost.value === ""
    ) {
        marketingThirdScore = 0;
        return;
    }

    const profit =
        Number(salePrice.value) -
        Number(purchasePrice.value) -
        Number(commissionCost.value) -
        Number(logisticsCost.value);

    marketingThirdScore = profit > 0 ? 35 : 0;
});

resetProfit.addEventListener("click", function () {
    marketingThirdScore = 0;
});

const showMarketingResult =
    document.getElementById("showMarketingResult");

const marketingResultCard =
    document.getElementById("marketingResultCard");

const marketingTotalScore =
    document.getElementById("marketingTotalScore");

const marketingResultTitle =
    document.getElementById("marketingResultTitle");

const marketingResultText =
    document.getElementById("marketingResultText");

showMarketingResult.addEventListener("click", function () {
    const total =
        marketingFirstScore +
        marketingSecondScore +
        marketingThirdScore;

    marketingResultCard.style.display = "block";
    marketingTotalScore.textContent = total;

    if (total === 100) {
        marketingResultTitle.textContent =
            "Өте жақсы нәтиже!";

        marketingResultText.textContent =
            "Сізде нарықты талдау, тауарды таныстыру және қаржылық есеп жүргізу қабілеттері байқалды.";
    } else if (total >= 60) {
        marketingResultTitle.textContent =
            "Жақсы нәтиже!";

        marketingResultText.textContent =
            "Сізде маркетинг бағытына қажетті кейбір қабілеттер байқалды.";
    } else if (total > 0) {
        marketingResultTitle.textContent =
            "Жақсы бастама!";

        marketingResultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсартыңыз.";
    } else {
        marketingResultTitle.textContent =
            "Тапсырмалар аяқталмаған";

        marketingResultText.textContent =
            "Алдымен үш тапсырманы орындаңыз.";
    }

    document.getElementById("marketAnalysisBar").style.width =
        marketingFirstScore === 30 ? "100%" : "20%";

    document.getElementById("productPresentationBar").style.width =
        marketingSecondScore === 35 ? "100%" : "20%";

    document.getElementById("financeBar").style.width =
        marketingThirdScore === 35 ? "100%" : "20%";
});const checkFactAnswer =
    document.getElementById("checkFactAnswer");

const resetFactTask =
    document.getElementById("resetFactTask");

const factTaskResult =
    document.getElementById("factTaskResult");

const factAnswers = document.querySelectorAll(
    "input[name='factAnswer']"
);

checkFactAnswer.addEventListener("click", function () {
    const selectedFact = document.querySelector(
        "input[name='factAnswer']:checked"
    );

    if (!selectedFact) {
        factTaskResult.textContent =
            "Алдымен бір жауапты таңдаңыз.";
        factTaskResult.style.color = "#d97706";
        return;
    }

    if (selectedFact.value === "correct") {
        factTaskResult.textContent =
            "Дұрыс! Сіз 30 ұпай жинадыңыз.";
        factTaskResult.style.color = "green";
    } else {
        factTaskResult.textContent =
            "Ақпарат жеткілікті тексерілмеді. Қайта байқап көріңіз.";
        factTaskResult.style.color = "red";
    }
});

resetFactTask.addEventListener("click", function () {
    factAnswers.forEach(function (answer) {
        answer.checked = false;
    });

    factTaskResult.textContent = "";
});const checkNewsFacts =
    document.getElementById("checkNewsFacts");

const resetNewsFacts =
    document.getElementById("resetNewsFacts");

const newsFactsResult =
    document.getElementById("newsFactsResult");

const newsFactCheckboxes = document.querySelectorAll(
    ".news-facts input[type='checkbox']"
);

checkNewsFacts.addEventListener("click", function () {
    const selectedFacts = document.querySelectorAll(
        ".news-facts input[type='checkbox']:checked"
    );

    if (selectedFacts.length !== 4) {
        newsFactsResult.textContent =
            "Дәл 4 маңызды деректі таңдаңыз.";
        newsFactsResult.style.color = "#d97706";
        return;
    }

    const allFactsCorrect = Array.from(selectedFacts).every(
        function (checkbox) {
            return checkbox.value === "correct";
        }
    );

    if (allFactsCorrect) {
        newsFactsResult.textContent =
            "Дұрыс! Сіз 35 ұпай жинадыңыз.";
        newsFactsResult.style.color = "green";
    } else {
        newsFactsResult.textContent =
            "Таңдалған деректердің бірі жаңалық үшін маңызды емес. Қайта байқап көріңіз.";
        newsFactsResult.style.color = "red";
    }
});

resetNewsFacts.addEventListener("click", function () {
    newsFactCheckboxes.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    newsFactsResult.textContent = "";
});const newsTitle =
    document.getElementById("newsTitle");

const newsLead =
    document.getElementById("newsLead");

const newsBody =
    document.getElementById("newsBody");

const createNews =
    document.getElementById("createNews");

const resetNews =
    document.getElementById("resetNews");

const newsPreview =
    document.getElementById("newsPreview");

const createNewsResult =
    document.getElementById("createNewsResult");

createNews.addEventListener("click", function () {
    if (
        newsTitle.value.trim().length < 5 ||
        newsLead.value.trim().length < 20 ||
        newsBody.value.trim().length < 30
    ) {
        createNewsResult.textContent =
            "Барлық бөлімді толық әрі түсінікті жазыңыз.";
        createNewsResult.style.color = "#d97706";
        return;
    }

    newsPreview.innerHTML = `
        <h3>${newsTitle.value}</h3>

        <p>
            <strong>${newsLead.value}</strong>
        </p>

        <p>${newsBody.value}</p>
    `;

    createNewsResult.textContent =
        "Жаңалық дайын! Сіз 35 ұпай жинадыңыз.";
    createNewsResult.style.color = "green";
});

resetNews.addEventListener("click", function () {
    newsTitle.value = "";
    newsLead.value = "";
    newsBody.value = "";

    newsPreview.innerHTML =
        "<p>Дайын жаңалық осы жерде көрсетіледі.</p>";

    createNewsResult.textContent = "";
});let journalistFirstScore = 0;
let journalistSecondScore = 0;
let journalistThirdScore = 0;

checkFactAnswer.addEventListener("click", function () {
    const selected = document.querySelector(
        "input[name='factAnswer']:checked"
    );

    journalistFirstScore =
        selected && selected.value === "correct" ? 30 : 0;
});

resetFactTask.addEventListener("click", function () {
    journalistFirstScore = 0;
});

checkNewsFacts.addEventListener("click", function () {
    const selected = document.querySelectorAll(
        ".news-facts input[type='checkbox']:checked"
    );

    const isCorrect =
        selected.length === 4 &&
        Array.from(selected).every(function (checkbox) {
            return checkbox.value === "correct";
        });

    journalistSecondScore = isCorrect ? 35 : 0;
});

resetNewsFacts.addEventListener("click", function () {
    journalistSecondScore = 0;
});

createNews.addEventListener("click", function () {
    const completed =
        newsTitle.value.trim().length >= 5 &&
        newsLead.value.trim().length >= 20 &&
        newsBody.value.trim().length >= 30;

    journalistThirdScore = completed ? 35 : 0;
});

resetNews.addEventListener("click", function () {
    journalistThirdScore = 0;
});

const showJournalistResult =
    document.getElementById("showJournalistResult");

const journalistResultCard =
    document.getElementById("journalistResultCard");

const journalistTotalScore =
    document.getElementById("journalistTotalScore");

const journalistResultTitle =
    document.getElementById("journalistResultTitle");

const journalistResultText =
    document.getElementById("journalistResultText");

showJournalistResult.addEventListener("click", function () {
    const total =
        journalistFirstScore +
        journalistSecondScore +
        journalistThirdScore;

    journalistResultCard.style.display = "block";
    journalistTotalScore.textContent = total;

    if (total === 100) {
        journalistResultTitle.textContent =
            "Өте жақсы нәтиже!";

        journalistResultText.textContent =
            "Сізде ақпаратты тексеру, маңызды деректерді іріктеу және жаңалықты сауатты жазу қабілеттері байқалды.";
    } else if (total >= 60) {
        journalistResultTitle.textContent =
            "Жақсы нәтиже!";

        journalistResultText.textContent =
            "Сізде журналистика бағытына қажетті кейбір қабілеттер байқалды.";
    } else if (total > 0) {
        journalistResultTitle.textContent =
            "Жақсы бастама!";

        journalistResultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсартыңыз.";
    } else {
        journalistResultTitle.textContent =
            "Тапсырмалар аяқталмаған";

        journalistResultText.textContent =
            "Алдымен үш тапсырманы орындаңыз.";
    }

    document.getElementById("factCheckBar").style.width =
        journalistFirstScore === 30 ? "100%" : "20%";

    document.getElementById("newsSelectionBar").style.width =
        journalistSecondScore === 35 ? "100%" : "20%";

    document.getElementById("newsWritingBar").style.width =
        journalistThirdScore === 35 ? "100%" : "20%";
});// Дәрігер: 1-тапсырма
let doctorFirstScore = 0;
let doctorSelectedSteps = [];

const doctorSteps = document.querySelectorAll(".doctor-step");
const doctorAnswerList = document.getElementById("doctorAnswerList");
const doctorTask1Result = document.getElementById("doctorTask1Result");

doctorSteps.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.classList.contains("selected")) return;

        button.classList.add("selected");
        doctorSelectedSteps.push(Number(button.dataset.order));

        const item = document.createElement("li");
        item.textContent = button.textContent.trim();
        doctorAnswerList.appendChild(item);
    });
});

document.getElementById("checkDoctorTask1").addEventListener("click", () => {
    if (doctorSelectedSteps.length < 3) {
        doctorTask1Result.textContent =
            "Алдымен үш әрекетті де таңдаңыз.";
        return;
    }

    const correctOrder = [1, 2, 3];

    const isCorrect = doctorSelectedSteps.every(
        (step, index) => step === correctOrder[index]
    );

    if (isCorrect) {
        doctorFirstScore = 30;
        doctorTask1Result.textContent =
            "Дұрыс! Науқастың қауіпсіздігін бірінші орынға қойдыңыз. Сіз 30 ұпай жинадыңыз.";
    } else {
        doctorFirstScore = 0;
        doctorTask1Result.textContent =
            "Реті дұрыс емес. Қайтадан байқап көріңіз.";
    }
});

document.getElementById("resetDoctorTask1").addEventListener("click", () => {
    doctorSelectedSteps = [];
    doctorFirstScore = 0;
    doctorAnswerList.innerHTML = "";
    doctorTask1Result.textContent = "";

    doctorSteps.forEach((button) => {
        button.classList.remove("selected");
    });
});// Дәрігер: 2-тапсырма
let doctorSecondScore = 0;

const doctorTools = document.querySelectorAll(".doctor-tool");
const doctorTask2Result = document.getElementById("doctorTask2Result");

document.getElementById("checkDoctorTask2").addEventListener("click", () => {
    const selectedTools = [...doctorTools].filter(
        (tool) => tool.checked
    );

    if (selectedTools.length !== 4) {
        doctorTask2Result.textContent =
            "Сөмкеге дәл 4 құрал таңдау керек.";
        return;
    }

    const allCorrect = selectedTools.every(
        (tool) => tool.value === "correct"
    );

    if (allCorrect) {
        doctorSecondScore = 35;
        doctorTask2Result.textContent =
            "Керемет! Дәрігер сөмкесі дұрыс жиналды. Сіз 35 ұпай жинадыңыз.";
    } else {
        doctorSecondScore = 0;
        doctorTask2Result.textContent =
            "Сөмкеде артық зат бар. Қайтадан байқап көріңіз.";
    }
});

document.getElementById("resetDoctorTask2").addEventListener("click", () => {
    doctorTools.forEach((tool) => {
        tool.checked = false;
    });

    doctorSecondScore = 0;
    doctorTask2Result.textContent = "";
});// Дәрігер: 3-тапсырма
let doctorThirdScore = 0;

const doctorTask3Result =
    document.getElementById("doctorTask3Result");

document.getElementById("checkDoctorTask3").addEventListener("click", () => {
    const answer1 =
        document.querySelector('input[name="doctorQ1"]:checked');
    const answer2 =
        document.querySelector('input[name="doctorQ2"]:checked');
    const answer3 =
        document.querySelector('input[name="doctorQ3"]:checked');

    if (!answer1 || !answer2 || !answer3) {
        doctorTask3Result.textContent =
            "Алдымен барлық үш кезеңге жауап беріңіз.";
        return;
    }

    const allCorrect =
        answer1.value === "correct" &&
        answer2.value === "correct" &&
        answer3.value === "correct";

    if (allCorrect) {
        doctorThirdScore = 35;
        doctorTask3Result.textContent =
            "Миссия сәтті аяқталды! Сіз қауіпсіз шешім қабылдап, 35 ұпай жинадыңыз.";
    } else {
        doctorThirdScore = 0;
        doctorTask3Result.textContent =
            "Шешімдердің біреуі қауіпсіз емес. Қайтадан байқап көріңіз.";
    }
});

document.getElementById("resetDoctorTask3").addEventListener("click", () => {
    document
        .querySelectorAll('input[name="doctorQ1"], input[name="doctorQ2"], input[name="doctorQ3"]')
        .forEach((answer) => {
            answer.checked = false;
        });

    doctorThirdScore = 0;
    doctorTask3Result.textContent = "";
});// Дәрігер: қорытынды нәтиже
const showDoctorResult =
    document.getElementById("showDoctorResult");

const doctorResultCard =
    document.getElementById("doctorResultCard");

const doctorTotalScore =
    document.getElementById("doctorTotalScore");

const doctorResultTitle =
    document.getElementById("doctorResultTitle");

const doctorResultText =
    document.getElementById("doctorResultText");

showDoctorResult.addEventListener("click", () => {
    const total =
        doctorFirstScore +
        doctorSecondScore +
        doctorThirdScore;

    doctorResultCard.style.display = "block";
    doctorTotalScore.textContent = total;

    if (total === 100) {
        doctorResultTitle.textContent =
            "Өте жақсы нәтиже!";

        doctorResultText.textContent =
            "Сіз қауіпсіз шешім қабылдап, жауапкершілік таныттыңыз. Дәрігер мамандығына қажетті маңызды қабілеттеріңіз бар.";
    } else if (total >= 65) {
        doctorResultTitle.textContent =
            "Жақсы нәтиже!";

        doctorResultText.textContent =
            "Сізде медицина бағытына қажетті қабілеттер бар. Қалған тапсырманы қайта орындап көріңіз.";
    } else if (total > 0) {
        doctorResultTitle.textContent =
            "Жақсы бастама!";

        doctorResultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсартыңыз.";
    } else {
        doctorResultTitle.textContent =
            "Нәтиже әлі дайын емес";

        doctorResultText.textContent =
            "Алдымен дәрігер мамандығының үш тапсырмасын орындаңыз.";
    }
});// Стоматолог: 1-тапсырма
let dentistFirstScore = 0;

const dentistMistakes =
    document.querySelectorAll(".dentist-mistake");

const dentistTask1Result =
    document.getElementById("dentistTask1Result");

document.getElementById("checkDentistTask1")
    .addEventListener("click", () => {
        const selectedMistakes = [...dentistMistakes].filter(
            (item) => item.checked
        );

        if (selectedMistakes.length !== 5) {
            dentistTask1Result.textContent =
                "Дәл 5 қатені белгілеңіз.";
            return;
        }

        const allCorrect = selectedMistakes.every(
            (item) => item.value === "correct"
        );

        if (allCorrect) {
            dentistFirstScore = 30;
            dentistTask1Result.textContent =
                "Тамаша! Сіз барлық қатені таптыңыз және 30 ұпай жинадыңыз.";
        } else {
            dentistFirstScore = 0;
            dentistTask1Result.textContent =
                "Белгіленген әрекеттердің арасында дұрыс әдет бар. Қайта тексеріңіз.";
        }
    });

document.getElementById("resetDentistTask1")
    .addEventListener("click", () => {
        dentistMistakes.forEach((item) => {
            item.checked = false;
        });

        dentistFirstScore = 0;
        dentistTask1Result.textContent = "";
    });// Стоматолог: 2-тапсырма
let dentistSecondScore = 0;

const dentistToolAnswers =
    document.querySelectorAll(".dentist-tool-answer");

const dentistTask2Result =
    document.getElementById("dentistTask2Result");

document.getElementById("checkDentistTask2")
    .addEventListener("click", () => {
        const allSelected = [...dentistToolAnswers].every(
            (item) => item.value !== ""
        );

        if (!allSelected) {
            dentistTask2Result.textContent =
                "Алдымен барлық құралдың қызметін таңдаңыз.";
            return;
        }

        const allCorrect = [...dentistToolAnswers].every(
            (item) => item.value === item.dataset.correct
        );

        if (allCorrect) {
            dentistSecondScore = 35;
            dentistTask2Result.textContent =
                "Керемет! Барлық құралды дұрыс таныдыңыз. Сіз 35 ұпай жинадыңыз.";
        } else {
            dentistSecondScore = 0;
            dentistTask2Result.textContent =
                "Кейбір құралдың қызметі дұрыс таңдалмаған. Қайта тексеріңіз.";
        }
    });

document.getElementById("resetDentistTask2")
    .addEventListener("click", () => {
        dentistToolAnswers.forEach((item) => {
            item.value = "";
        });

        dentistSecondScore = 0;
        dentistTask2Result.textContent = "";
    });// Стоматолог: 3-тапсырма
let dentistThirdScore = 0;

const dentistTask3Result =
    document.getElementById("dentistTask3Result");

document.getElementById("checkDentistTask3")
    .addEventListener("click", () => {
        const answer1 =
            document.querySelector('input[name="dentistQ1"]:checked');
        const answer2 =
            document.querySelector('input[name="dentistQ2"]:checked');
        const answer3 =
            document.querySelector('input[name="dentistQ3"]:checked');

        if (!answer1 || !answer2 || !answer3) {
            dentistTask3Result.textContent =
                "Алдымен барлық үш сұраққа жауап беріңіз.";
            return;
        }

        const allCorrect =
            answer1.value === "correct" &&
            answer2.value === "correct" &&
            answer3.value === "correct";

        if (allCorrect) {
            dentistThirdScore = 35;
            dentistTask3Result.textContent =
                "Күлімсіреу құтқарылды! Сіз пациентке дұрыс кеңес беріп, 35 ұпай жинадыңыз.";
        } else {
            dentistThirdScore = 0;
            dentistTask3Result.textContent =
                "Кеңестердің біреуі дұрыс емес. Қайтадан байқап көріңіз.";
        }
    });

document.getElementById("resetDentistTask3")
    .addEventListener("click", () => {
        document.querySelectorAll(
            'input[name="dentistQ1"], input[name="dentistQ2"], input[name="dentistQ3"]'
        ).forEach((answer) => {
            answer.checked = false;
        });

        dentistThirdScore = 0;
        dentistTask3Result.textContent = "";
    });// Стоматолог: қорытынды нәтиже
const showDentistResult =
    document.getElementById("showDentistResult");

const dentistResultCard =
    document.getElementById("dentistResultCard");

const dentistTotalScore =
    document.getElementById("dentistTotalScore");

const dentistResultTitle =
    document.getElementById("dentistResultTitle");

const dentistResultText =
    document.getElementById("dentistResultText");

showDentistResult.addEventListener("click", () => {
    const total =
        dentistFirstScore +
        dentistSecondScore +
        dentistThirdScore;

    dentistResultCard.style.display = "block";
    dentistTotalScore.textContent = total;

    if (total === 100) {
        dentistResultTitle.textContent =
            "Керемет нәтиже!";

        dentistResultText.textContent =
            "Сіз тіс күтіміндегі қателерді тауып, құралдарды танып, пациентке дұрыс кеңес бердіңіз. Стоматолог мамандығына қажетті маңызды қабілеттеріңіз бар.";
    } else if (total >= 65) {
        dentistResultTitle.textContent =
            "Жақсы нәтиже!";

        dentistResultText.textContent =
            "Сізде стоматология бағытына қажетті қабілеттер бар. Қалған тапсырманы қайта орындап көріңіз.";
    } else if (total > 0) {
        dentistResultTitle.textContent =
            "Жақсы бастама!";

        dentistResultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсартыңыз.";
    } else {
        dentistResultTitle.textContent =
            "Нәтиже әлі дайын емес";

        dentistResultText.textContent =
            "Алдымен стоматолог мамандығының үш тапсырмасын орындаңыз.";
    }
});// Химик-технолог: 1-тапсырма
let chemistFirstScore = 0;

const chemistEquipment =
    document.querySelectorAll(".chemist-equipment");

const chemistTask1Result =
    document.getElementById("chemistTask1Result");

document.getElementById("checkChemistTask1")
    .addEventListener("click", () => {
        const selectedEquipment = [...chemistEquipment].filter(
            (item) => item.checked
        );

        if (selectedEquipment.length !== 5) {
            chemistTask1Result.textContent =
                "Дәл 5 қорғаныс құралын таңдаңыз.";
            return;
        }

        const allCorrect = selectedEquipment.every(
            (item) => item.value === "correct"
        );

        if (allCorrect) {
            chemistFirstScore = 30;
            chemistTask1Result.textContent =
                "Рұқсат берілді! Сіз қауіпсіздік құралдарын дұрыс таңдап, 30 ұпай жинадыңыз.";
        } else {
            chemistFirstScore = 0;
            chemistTask1Result.textContent =
                "Таңдалған заттардың арасында қауіпті немесе артық зат бар. Қайта тексеріңіз.";
        }
    });

document.getElementById("resetChemistTask1")
    .addEventListener("click", () => {
        chemistEquipment.forEach((item) => {
            item.checked = false;
        });

        chemistFirstScore = 0;
        chemistTask1Result.textContent = "";
    });// Химик-технолог: 2-тапсырма
let chemistSecondScore = 0;
let chemistSelectedStages = [];

const chemistStages =
    document.querySelectorAll(".chemist-stage");

const chemistStageList =
    document.getElementById("chemistStageList");

const chemistTask2Result =
    document.getElementById("chemistTask2Result");

chemistStages.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.classList.contains("selected")) return;

        button.classList.add("selected");
        chemistSelectedStages.push(Number(button.dataset.order));

        const item = document.createElement("li");
        item.textContent = button.textContent.trim();
        chemistStageList.appendChild(item);
    });
});

document.getElementById("checkChemistTask2")
    .addEventListener("click", () => {
        if (chemistSelectedStages.length !== 5) {
            chemistTask2Result.textContent =
                "Алдымен барлық 5 кезеңді таңдаңыз.";
            return;
        }

        const correctOrder = [1, 2, 3, 4, 5];

        const isCorrect = chemistSelectedStages.every(
            (stage, index) => stage === correctOrder[index]
        );

        if (isCorrect) {
            chemistSecondScore = 35;
            chemistTask2Result.textContent =
                "Өндіріс желісі сәтті іске қосылды! Сіз 35 ұпай жинадыңыз.";
        } else {
            chemistSecondScore = 0;
            chemistTask2Result.textContent =
                "Кезеңдердің реті дұрыс емес. Қайтадан байқап көріңіз.";
        }
    });

document.getElementById("resetChemistTask2")
    .addEventListener("click", () => {
        chemistSelectedStages = [];
        chemistSecondScore = 0;
        chemistStageList.innerHTML = "";
        chemistTask2Result.textContent = "";

        chemistStages.forEach((button) => {
            button.classList.remove("selected");
        });
    });// Химик-технолог: 3-тапсырма
let chemistThirdScore = 0;

const chemistTask3Result =
    document.getElementById("chemistTask3Result");

document.getElementById("checkChemistTask3")
    .addEventListener("click", () => {
        const selectedBatch =
            document.querySelector(
                'input[name="chemistBatch"]:checked'
            );

        if (!selectedBatch) {
            chemistTask3Result.textContent =
                "Алдымен бір партияны таңдаңыз.";
            return;
        }

        if (selectedBatch.value === "correct") {
            chemistThirdScore = 35;
            chemistTask3Result.textContent =
                "Зертханалық шешім дұрыс! B партиясы барлық талапқа сай. Сіз 35 ұпай жинадыңыз.";
        } else {
            chemistThirdScore = 0;
            chemistTask3Result.textContent =
                "Бұл партия талаптардың барлығына сай емес. Көрсеткіштерді қайта салыстырыңыз.";
        }
    });

document.getElementById("resetChemistTask3")
    .addEventListener("click", () => {
        document.querySelectorAll(
            'input[name="chemistBatch"]'
        ).forEach((item) => {
            item.checked = false;
        });

        chemistThirdScore = 0;
        chemistTask3Result.textContent = "";
    });// Химик-технолог: қорытынды нәтиже
const showChemistResult =
    document.getElementById("showChemistResult");

const chemistResultCard =
    document.getElementById("chemistResultCard");

const chemistTotalScore =
    document.getElementById("chemistTotalScore");

const chemistResultTitle =
    document.getElementById("chemistResultTitle");

const chemistResultText =
    document.getElementById("chemistResultText");

showChemistResult.addEventListener("click", () => {
    const total =
        chemistFirstScore +
        chemistSecondScore +
        chemistThirdScore;

    chemistResultCard.style.display = "block";
    chemistTotalScore.textContent = total;

    if (total === 100) {
        chemistResultTitle.textContent =
            "Өте жақсы нәтиже!";

        chemistResultText.textContent =
            "Сіз қауіпсіздік құралдарын дұрыс таңдап, өндіріс кезеңдерін реттеп, зертханалық көрсеткіштерді талдадыңыз. Химик-технолог мамандығына қажетті қабілеттеріңіз бар.";
    } else if (total >= 65) {
        chemistResultTitle.textContent =
            "Жақсы нәтиже!";

        chemistResultText.textContent =
            "Сізде химиялық технология бағытына қажетті қабілеттер бар. Қалған тапсырманы қайта орындаңыз.";
    } else if (total > 0) {
        chemistResultTitle.textContent =
            "Жақсы бастама!";

        chemistResultText.textContent =
            "Қалған тапсырмаларды орындап, нәтижеңізді жақсартыңыз.";
    } else {
        chemistResultTitle.textContent =
            "Нәтиже әлі дайын емес";

        chemistResultText.textContent =
            "Алдымен химик-технолог мамандығының үш тапсырмасын орындаңыз.";
    }
});