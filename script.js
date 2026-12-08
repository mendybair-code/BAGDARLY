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
});