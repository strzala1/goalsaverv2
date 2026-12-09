// ====================================================================
// GoalSaver v2
// ====================================================================

// ---------- Translations ----------

const I18N = {
    en: {
        title: "GoalSaver v2 - Savings calculator",
        tagline: "Plan your savings. Reach your goals.",
        languageLabel: "Language",
        currencyLabel: "Currency",
        formTitle: "Your numbers",
        modeLegend: "What do you want to know?",
        modeTime: "When will I get there?",
        modeDeadline: "How much per month?",
        goal: "How much do you want to save?",
        current: "Already saved",
        savings: "How much do you save each month?",
        deadline: "Reach the goal by",
        income: "Monthly income (net)",
        interest: "Annual interest rate (%)",
        interestPlaceholder: "e.g. 3.5",
        interestHint: "Optional. Leave empty if your savings earn no interest. Interest is added every month.",
        calculate: "Calculate",
        reset: "Reset",
        planTitle: "Your plan",
        progress: "Saved so far",
        emptyTitle: "Your plan will show up here",
        emptyText: "Fill in the form and press Calculate.",
        leadDate: "Goal date",
        leadMonthly: "Save each month",
        congrats: "Congratulations!",
        reached: "Goal reached",
        rowTimeNeeded: "Time needed",
        rowTimeLeft: "Time left",
        rowDeadline: "Deadline",
        rowMonthly: "Monthly savings",
        rowShare: "Share of your income",
        rowRemaining: "Still to save",
        rowInterest: "Interest earned",
        noteInterestOnly: "Interest alone will get you there. No monthly savings needed.",
        currencyNote: "Changing the currency only changes the symbol. Amounts are not converted.",
        and: "and",
        jarLabel: "Saved so far: {percent}",
        errFillAll: "Fill in all fields.",
        errInvalid: "Enter valid amounts.",
        errGoal: "The savings goal must be greater than 0.",
        errIncome: "Monthly income must be greater than 0.",
        errCurrentNegative: "Current savings can't be negative.",
        errRate: "The interest rate must be between 0% and 100%.",
        errSavingsNegative: "Monthly savings can't be negative.",
        errSavingsOverIncome: "Savings can't be higher than income.",
        errSavingsZero: "Save more than 0 each month to reach your goal.",
        errDeadlineFormat: "Enter the deadline as YYYY-MM, for example 2028-06.",
        errDeadlinePast: "Pick a deadline in a future month.",
        errTooLong: "At this pace it would take more than 100 years. Try saving more each month.",
        errNeedMore: "You'd need to save {amount} a month, which is more than your income. Try a later deadline."
    },

    pl: {
        title: "GoalSaver v2 - Kalkulator oszczędności",
        tagline: "Zaplanuj oszczędzanie. Osiągnij swoje cele.",
        languageLabel: "Język",
        currencyLabel: "Waluta",
        formTitle: "Twoje dane",
        modeLegend: "Co chcesz obliczyć?",
        modeTime: "Kiedy osiągnę cel?",
        modeDeadline: "Ile odkładać miesięcznie?",
        goal: "Ile chcesz zaoszczędzić?",
        current: "Już zaoszczędzone",
        savings: "Ile odkładasz miesięcznie?",
        deadline: "Cel chcę osiągnąć do",
        income: "Miesięczny dochód netto",
        interest: "Oprocentowanie roczne (%)",
        interestPlaceholder: "np. 3,5",
        interestHint: "Opcjonalnie. Zostaw puste, jeśli oszczędności nie przynoszą odsetek. Odsetki są doliczane co miesiąc.",
        calculate: "Oblicz",
        reset: "Wyczyść",
        planTitle: "Twój plan",
        progress: "Dotąd zaoszczędzono",
        emptyTitle: "Tutaj pojawi się Twój plan",
        emptyText: "Wypełnij formularz i naciśnij Oblicz.",
        leadDate: "Data osiągnięcia celu",
        leadMonthly: "Odkładaj miesięcznie",
        congrats: "Gratulacje!",
        reached: "Cel osiągnięty",
        rowTimeNeeded: "Potrzebny czas",
        rowTimeLeft: "Pozostały czas",
        rowDeadline: "Termin",
        rowMonthly: "Miesięczne oszczędności",
        rowShare: "Udział w dochodzie",
        rowRemaining: "Jeszcze do odłożenia",
        rowInterest: "Zarobione odsetki",
        noteInterestOnly: "Same odsetki wystarczą. Nie musisz nic odkładać miesięcznie.",
        currencyNote: "Zmiana waluty zmienia tylko symbol. Kwoty nie są przeliczane.",
        and: "i",
        jarLabel: "Dotąd zaoszczędzono: {percent}",
        errFillAll: "Wypełnij wszystkie pola.",
        errInvalid: "Wpisz poprawne kwoty.",
        errGoal: "Cel oszczędzania musi być większy od 0.",
        errIncome: "Miesięczny dochód musi być większy od 0.",
        errCurrentNegative: "Dotychczasowe oszczędności nie mogą być ujemne.",
        errRate: "Oprocentowanie musi mieścić się w przedziale od 0% do 100%.",
        errSavingsNegative: "Miesięczne oszczędności nie mogą być ujemne.",
        errSavingsOverIncome: "Oszczędności nie mogą być wyższe niż dochód.",
        errSavingsZero: "Odkładaj więcej niż 0 miesięcznie, aby osiągnąć cel.",
        errDeadlineFormat: "Wpisz termin w formacie RRRR-MM, na przykład 2028-06.",
        errDeadlinePast: "Wybierz termin w przyszłym miesiącu.",
        errTooLong: "W tym tempie zajęłoby to ponad 100 lat. Spróbuj odkładać więcej miesięcznie.",
        errNeedMore: "Trzeba by odkładać {amount} miesięcznie, czyli więcej niż wynosi Twój dochód. Wybierz późniejszy termin."
    },

    nl: {
        title: "GoalSaver v2 - Spaarcalculator",
        tagline: "Plan je spaargeld. Bereik je doelen.",
        languageLabel: "Taal",
        currencyLabel: "Valuta",
        formTitle: "Jouw gegevens",
        modeLegend: "Wat wil je weten?",
        modeTime: "Wanneer ben ik er?",
        modeDeadline: "Hoeveel per maand?",
        goal: "Hoeveel wil je sparen?",
        current: "Al gespaard",
        savings: "Hoeveel spaar je per maand?",
        deadline: "Doel bereikt uiterlijk",
        income: "Netto maandinkomen",
        interest: "Jaarlijkse rente (%)",
        interestPlaceholder: "bijv. 3,5",
        interestHint: "Optioneel. Laat leeg als je spaargeld geen rente oplevert. De rente wordt elke maand bijgeschreven.",
        calculate: "Bereken",
        reset: "Wissen",
        planTitle: "Jouw plan",
        progress: "Tot nu toe gespaard",
        emptyTitle: "Hier verschijnt je plan",
        emptyText: "Vul het formulier in en druk op Bereken.",
        leadDate: "Doeldatum",
        leadMonthly: "Spaar per maand",
        congrats: "Gefeliciteerd!",
        reached: "Doel bereikt",
        rowTimeNeeded: "Benodigde tijd",
        rowTimeLeft: "Resterende tijd",
        rowDeadline: "Deadline",
        rowMonthly: "Maandelijks sparen",
        rowShare: "Deel van je inkomen",
        rowRemaining: "Nog te sparen",
        rowInterest: "Verdiende rente",
        noteInterestOnly: "De rente alleen is genoeg. Maandelijks sparen is niet nodig.",
        currencyNote: "Een andere valuta verandert alleen het symbool. Bedragen worden niet omgerekend.",
        and: "en",
        jarLabel: "Tot nu toe gespaard: {percent}",
        errFillAll: "Vul alle velden in.",
        errInvalid: "Voer geldige bedragen in.",
        errGoal: "Het spaardoel moet groter zijn dan 0.",
        errIncome: "Het maandinkomen moet groter zijn dan 0.",
        errCurrentNegative: "Je spaargeld kan niet negatief zijn.",
        errRate: "De rente moet tussen 0% en 100% liggen.",
        errSavingsNegative: "Maandelijks sparen kan niet negatief zijn.",
        errSavingsOverIncome: "Sparen kan niet meer zijn dan je inkomen.",
        errSavingsZero: "Spaar elke maand meer dan 0 om je doel te halen.",
        errDeadlineFormat: "Vul de deadline in als JJJJ-MM, bijvoorbeeld 2028-06.",
        errDeadlinePast: "Kies een deadline in een toekomstige maand.",
        errTooLong: "In dit tempo duurt het meer dan 100 jaar. Probeer meer per maand te sparen.",
        errNeedMore: "Je zou {amount} per maand moeten sparen, meer dan je inkomen. Kies een latere deadline."
    }
};

// Unit names by plural category (Intl.PluralRules decides which one applies)
const UNITS = {
    en: {
        year: { one: "year", other: "years" },
        month: { one: "month", other: "months" }
    },
    pl: {
        year: { one: "rok", few: "lata", many: "lat", other: "lat" },
        month: { one: "miesiąc", few: "miesiące", many: "miesięcy", other: "miesięcy" }
    },
    nl: {
        year: { one: "jaar", other: "jaar" },
        month: { one: "maand", other: "maanden" }
    }
};

const LOCALES = { en: "en-US", pl: "pl-PL", nl: "nl-NL" };
const CURRENCIES = ["EUR", "USD", "PLN", "GBP"];

// ---------- Elements ----------

const form = document.getElementById("calculator-form");

const goal = document.getElementById("goal");
const income = document.getElementById("income");
const savings = document.getElementById("savings");
const deadline = document.getElementById("deadline");
const current = document.getElementById("current");
const interest = document.getElementById("interest");

const languageSelect = document.getElementById("language");
const currencySelect = document.getElementById("currency");

const savingsGroup = document.getElementById("savings-group");
const deadlineGroup = document.getElementById("deadline-group");
const modeRadios = document.querySelectorAll('input[name="mode"]');

const resetButton = document.getElementById("reset");

const message = document.getElementById("message");
const stage = document.getElementById("stage");
const emptyBox = document.getElementById("empty");
const planBox = document.getElementById("plan");
const lead = document.getElementById("lead");
const value = document.getElementById("value");
const note = document.getElementById("note");
const details = document.getElementById("details");
const percent = document.getElementById("percent");
const jar = document.getElementById("jar");
const jarFill = document.getElementById("jar-fill");

const STORAGE_KEY = "goalSaverData";
const inputs = [goal, income, savings, deadline, current, interest];

let lang = "en";
let currency = "EUR";

// What the page is currently showing, kept as raw data so it can be
// redrawn when the language or currency changes
let view = { type: "empty" };

// <math>
// ---------- Savings math ----------
// Model: every month the balance grows by the monthly rate first,
// then the monthly deposit is added.

const MAX_MONTHS = 1200; // 100 years

function futureValue(start, monthly, rate, months) {
    if (rate === 0) {
        return start + monthly * months;
    }

    const growth = Math.pow(1 + rate, months);

    return start * growth + monthly * (growth - 1) / rate;
}

// Smallest number of months after which the balance reaches the goal,
// or null if that takes longer than MAX_MONTHS
function monthsToReach(goalAmount, start, monthly, rate) {
    if (start >= goalAmount) {
        return 0;
    }

    let months;

    if (rate === 0) {
        months = Math.ceil((goalAmount - start) / monthly);
    } else {
        months = Math.ceil(
            Math.log((goalAmount * rate + monthly) / (start * rate + monthly)) /
            Math.log(1 + rate)
        );
    }

    if (!(months <= MAX_MONTHS)) {
        return null;
    }

    // Guard against floating point rounding in the closed formula
    while (months > 0 && futureValue(start, monthly, rate, months - 1) >= goalAmount) {
        months--;
    }

    while (futureValue(start, monthly, rate, months) < goalAmount) {
        months++;

        if (months > MAX_MONTHS) {
            return null;
        }
    }

    return months;
}

// Monthly deposit needed to reach the goal in a given number of months,
// rounded up to whole cents (0 if interest alone is enough)
function requiredMonthly(goalAmount, start, rate, months) {
    let monthly;

    if (rate === 0) {
        monthly = (goalAmount - start) / months;
    } else {
        const growth = Math.pow(1 + rate, months);
        monthly = (goalAmount - start * growth) * rate / (growth - 1);
    }

    if (monthly <= 0) {
        return 0;
    }

    return Math.ceil(Number((monthly * 100).toFixed(6))) / 100;
}
// </math>

// ---------- Text and formatting ----------

function t(key, params) {
    const dictionary = I18N[lang] || I18N.en;
    let text = dictionary[key];

    if (text === undefined) {
        text = I18N.en[key] !== undefined ? I18N.en[key] : key;
    }

    if (params) {
        Object.keys(params).forEach(function(name) {
            text = text.split("{" + name + "}").join(params[name]);
        });
    }

    return text;
}

function locale() {
    return LOCALES[lang] || LOCALES.en;
}

function formatMoney(amount) {
    // Whole amounts without decimals, everything else with two (357.50)
    const decimals = Number.isInteger(amount) ? 0 : 2;

    return new Intl.NumberFormat(locale(), {
        style: "currency",
        currency: currency,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(amount);
}

function currencySymbol() {
    const parts = new Intl.NumberFormat(locale(), {
        style: "currency",
        currency: currency
    }).formatToParts(0);

    const symbol = parts.find(function(part) {
        return part.type === "currency";
    });

    return symbol ? symbol.value : currency;
}

function formatPercent(number) {
    return new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(number) + "%";
}

function capitalize(text) {
    return text.charAt(0).toLocaleUpperCase(locale()) + text.slice(1);
}

function formatMonthYear(date) {
    return capitalize(
        new Intl.DateTimeFormat(locale(), { month: "long", year: "numeric" }).format(date)
    );
}

function countUnit(count, unit) {
    const forms = (UNITS[lang] || UNITS.en)[unit];
    const category = new Intl.PluralRules(locale()).select(count);

    return count + " " + (forms[category] || forms.other);
}

function formatDuration(totalMonths) {
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const parts = [];

    if (years > 0) {
        parts.push(countUnit(years, "year"));
    }

    if (months > 0) {
        parts.push(countUnit(months, "month"));
    }

    return parts.join(" " + t("and") + " ");
}

function addMonths(date, months) {
    return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

// Value for <input type="month">, e.g. "2027-03"
function monthValue(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
}

// Number of months from the current month to a "YYYY-MM" value, or null
function monthsUntil(text) {
    const match = /^(\d{4})-(\d{2})$/.exec(text);

    if (!match) {
        return null;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);

    if (month < 1 || month > 12) {
        return null;
    }

    const now = new Date();

    return (year - now.getFullYear()) * 12 + (month - 1 - now.getMonth());
}

// ---------- Language and currency ----------

function detectLanguage() {
    const code = (navigator.language || "en").slice(0, 2).toLowerCase();

    return I18N[code] ? code : "en";
}

function detectCurrency() {
    const full = (navigator.language || "").toLowerCase();

    if (full.startsWith("pl")) {
        return "PLN";
    }

    if (full === "en-gb") {
        return "GBP";
    }

    if (full === "en-us") {
        return "USD";
    }

    return "EUR";
}

// Updates every fixed piece of text on the page
function applyStaticText() {
    document.documentElement.lang = lang;
    document.title = t("title");

    document.querySelectorAll("[data-i18n]").forEach(function(element) {
        element.textContent = t(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(element) {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    const symbol = currencySymbol();

    document.querySelectorAll("[data-currency-symbol]").forEach(function(element) {
        element.textContent = symbol;
    });

    languageSelect.value = lang;
    currencySelect.value = currency;
}

// ---------- Storage (safe against private mode / corrupted data) ----------

function saveData() {
    const data = {
        lang: lang,
        currency: currency,
        mode: getMode(),
        goal: goal.value,
        income: income.value,
        savings: savings.value,
        deadline: deadline.value,
        current: current.value,
        interest: interest.value
    };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        // Storage unavailable - the calculator still works without it
    }
}

function loadData() {
    lang = detectLanguage();
    currency = detectCurrency();

    try {
        // Old versions also stored the result - clean it up
        localStorage.removeItem("goalSaverResult");

        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return;
        }

        const data = JSON.parse(savedData);

        goal.value = data.goal || "";
        income.value = data.income || "";
        savings.value = data.savings || "";
        deadline.value = data.deadline || "";
        current.value = data.current || "";
        interest.value = data.interest || "";

        if (I18N[data.lang]) {
            lang = data.lang;
        }

        if (CURRENCIES.indexOf(data.currency) !== -1) {
            currency = data.currency;
        }

        if (data.mode === "time" || data.mode === "deadline") {
            setMode(data.mode);
        }
    } catch (error) {
        // Corrupted or unavailable data - start empty
    }
}

// ---------- Mode ----------

function getMode() {
    return document.querySelector('input[name="mode"]:checked').value;
}

function updateModeUI() {
    const deadlineMode = getMode() === "deadline";

    savingsGroup.hidden = deadlineMode;
    deadlineGroup.hidden = !deadlineMode;
}

function setMode(mode) {
    document.getElementById("mode-" + mode).checked = true;
    updateModeUI();
}

// ---------- Validation ----------

// Returns { values } when the input is fine, or { error, field } otherwise.
// "error" is a translation key.
function readValues() {
    const mode = getMode();

    const needed = mode === "time"
        ? [goal, income, savings, current]
        : [goal, income, deadline, current];

    const emptyField = needed.find(function(input) {
        return input.value === "";
    });

    if (emptyField) {
        return { error: "errFillAll", field: emptyField };
    }

    const values = {
        mode: mode,
        goalAmount: Number(goal.value),
        monthlyIncome: Number(income.value),
        currentAmount: Number(current.value),
        annualRate: interest.value === "" ? 0 : Number(interest.value),
        monthlySavings: mode === "time" ? Number(savings.value) : 0,
        monthsToDeadline: null
    };

    const numbers = [
        values.goalAmount,
        values.monthlyIncome,
        values.currentAmount,
        values.annualRate,
        values.monthlySavings
    ];

    if (!numbers.every(Number.isFinite)) {
        return { error: "errInvalid" };
    }

    if (values.goalAmount <= 0) {
        return { error: "errGoal", field: goal };
    }

    if (values.monthlyIncome <= 0) {
        return { error: "errIncome", field: income };
    }

    if (values.currentAmount < 0) {
        return { error: "errCurrentNegative", field: current };
    }

    if (values.annualRate < 0 || values.annualRate > 100) {
        return { error: "errRate", field: interest };
    }

    const goalReached = values.currentAmount >= values.goalAmount;

    if (mode === "time") {
        if (values.monthlySavings < 0) {
            return { error: "errSavingsNegative", field: savings };
        }

        if (values.monthlySavings > values.monthlyIncome) {
            return { error: "errSavingsOverIncome", field: savings };
        }

        // Monthly savings only matter if the goal is not reached yet
        if (!goalReached && values.monthlySavings === 0) {
            return { error: "errSavingsZero", field: savings };
        }
    } else if (!goalReached) {
        const months = monthsUntil(deadline.value);

        if (months === null) {
            return { error: "errDeadlineFormat", field: deadline };
        }

        if (months < 1) {
            return { error: "errDeadlinePast", field: deadline };
        }

        values.monthsToDeadline = months;
    }

    return { values: values };
}

// ---------- Planning ----------

// Returns { plan } or { error, field, amount }
function makePlan(values) {
    const remainingAmount = Math.max(values.goalAmount - values.currentAmount, 0);

    if (remainingAmount === 0) {
        return { plan: { reached: true, remainingAmount: 0 } };
    }

    const rate = values.annualRate / 100 / 12;
    let months;
    let monthly;

    if (values.mode === "time") {
        monthly = values.monthlySavings;
        months = monthsToReach(values.goalAmount, values.currentAmount, monthly, rate);

        if (months === null) {
            return { error: "errTooLong", field: savings };
        }
    } else {
        months = values.monthsToDeadline;
        monthly = requiredMonthly(values.goalAmount, values.currentAmount, rate, months);

        if (monthly > values.monthlyIncome) {
            return { error: "errNeedMore", field: deadline, amount: monthly };
        }
    }

    const finalBalance = futureValue(values.currentAmount, monthly, rate, months);
    const interestEarned = Math.max(finalBalance - values.currentAmount - monthly * months, 0);

    return {
        plan: {
            reached: false,
            remainingAmount: remainingAmount,
            months: months,
            monthly: monthly,
            interestEarned: interestEarned,
            date: addMonths(new Date(), months)
        }
    };
}

// ---------- Drawing ----------

const JAR_HEIGHT = 116;

function setProgress(progress) {
    const label = formatPercent(progress);

    percent.textContent = label;
    jarFill.style.transform = "translateY(" + (JAR_HEIGHT * (1 - progress / 100)).toFixed(2) + "px)";
    jar.setAttribute("aria-label", t("jarLabel", { percent: label }));
}

function addRow(label, text) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const definition = document.createElement("dd");

    row.className = "row";
    term.textContent = label;
    definition.textContent = text;

    row.appendChild(term);
    row.appendChild(definition);
    details.appendChild(row);
}

function clearInvalid() {
    inputs.forEach(function(input) {
        input.removeAttribute("aria-invalid");
    });
}

function renderPlan(values, plan) {
    const progress = Math.min((values.currentAmount / values.goalAmount) * 100, 100);

    details.textContent = "";
    note.hidden = true;
    setProgress(progress);

    if (plan.reached) {
        lead.textContent = t("congrats");
        value.textContent = t("reached");
        return;
    }

    const share = formatPercent(Math.round((plan.monthly / values.monthlyIncome) * 100));

    if (values.mode === "time") {
        lead.textContent = t("leadDate");
        value.textContent = formatMonthYear(plan.date);

        addRow(t("rowTimeNeeded"), formatDuration(plan.months));
        addRow(t("rowMonthly"), formatMoney(plan.monthly));
        addRow(t("rowShare"), share);
    } else {
        lead.textContent = t("leadMonthly");
        value.textContent = formatMoney(plan.monthly);

        if (plan.monthly === 0) {
            note.textContent = t("noteInterestOnly");
            note.hidden = false;
        }

        addRow(t("rowDeadline"), formatMonthYear(plan.date));
        addRow(t("rowTimeLeft"), formatDuration(plan.months));
        addRow(t("rowShare"), share);
    }

    addRow(t("rowRemaining"), formatMoney(plan.remainingAmount));

    if (values.annualRate > 0) {
        addRow(t("rowInterest"), formatMoney(plan.interestEarned));
    }
}

// Draws whatever "view" currently holds, in the current language and currency
function render() {
    clearInvalid();

    emptyBox.hidden = view.type === "result";
    planBox.hidden = view.type !== "result";

    if (view.type === "error") {
        const params = view.amount === undefined ? undefined : { amount: formatMoney(view.amount) };

        message.textContent = t(view.error, params);
        message.hidden = false;

        if (view.field) {
            view.field.setAttribute("aria-invalid", "true");
        }
    } else {
        message.textContent = "";
        message.hidden = true;
    }

    if (view.type === "result") {
        renderPlan(view.values, view.plan);
    } else {
        setProgress(0);
    }
}

// showErrors = false is used on page load and when switching mode, so a
// half-filled form does not greet the user with an error message.
// userAction = true is used when the person pressed Calculate.
function calculate(showErrors, userAction) {
    const parsed = readValues();
    const planned = parsed.values ? makePlan(parsed.values) : parsed;

    if (planned.error) {
        view = showErrors
            ? { type: "error", error: planned.error, field: planned.field, amount: planned.amount }
            : { type: "empty" };

        render();

        if (showErrors && planned.field) {
            planned.field.focus();
        }

        return;
    }

    view = { type: "result", values: parsed.values, plan: planned.plan };
    render();

    if (userAction && window.matchMedia("(max-width: 859px)").matches) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        stage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
}

// ---------- Events ----------

inputs.forEach(function(input) {
    input.addEventListener("input", function() {
        input.removeAttribute("aria-invalid");
        saveData();
    });
});

modeRadios.forEach(function(radio) {
    radio.addEventListener("change", function() {
        updateModeUI();
        saveData();
        view = { type: "empty" };
        calculate(false);
    });
});

languageSelect.addEventListener("change", function() {
    lang = languageSelect.value;
    applyStaticText();
    saveData();
    render();
});

currencySelect.addEventListener("change", function() {
    currency = currencySelect.value;
    applyStaticText();
    saveData();
    render();
});

// Submit handles both the button click and pressing Enter
form.addEventListener("submit", function(event) {
    event.preventDefault();
    saveData();
    calculate(true, true);
});

resetButton.addEventListener("click", function() {
    inputs.forEach(function(input) {
        input.value = "";
    });

    setMode("time");
    saveData(); // keeps language and currency, clears the numbers
    view = { type: "empty" };
    render();
});

// ---------- Start ----------

// The earliest sensible deadline is next month
deadline.min = monthValue(addMonths(new Date(), 1));

loadData();
updateModeUI();
applyStaticText();
calculate(false);


// ---------- Background Music Player ----------

const backgroundMusic = document.getElementById("background-music");

const musicToggle = document.getElementById("music-toggle");
const musicVolume = document.getElementById("music-volume");
const musicStatus = document.getElementById("music-status");

const musicPlayer = document.getElementById("music-player");
const musicExpand = document.getElementById("music-expand");
const musicCollapse = document.getElementById("music-collapse");

const musicProgress = document.getElementById("music-progress");
const musicCurrentTime = document.getElementById("music-current-time");
const musicDuration = document.getElementById("music-duration");

// Check that the music player exists
if (backgroundMusic && musicToggle && musicVolume) {

    // Initial volume
    backgroundMusic.volume = Number(musicVolume.value) || 0.25;

    // Format time: 125 seconds -> 2:05
    function formatMusicTime(seconds) {
        if (!Number.isFinite(seconds)) {
            return "0:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    // Update the player appearance
    function updateMusicUI() {
        const isPlaying = !backgroundMusic.paused;

        musicToggle.textContent = isPlaying ? "⏸" : "▶";

        musicToggle.setAttribute(
            "aria-label",
            isPlaying ? "Pause music" : "Play music"
        );

        musicToggle.classList.toggle("playing", isPlaying);

        if (musicStatus) {
            musicStatus.textContent = isPlaying ? "Playing" : "Paused";
        }
    }

    // Expand music player
    if (musicExpand && musicPlayer) {
        musicExpand.addEventListener("click", function () {
            musicPlayer.classList.add("expanded");
        });
    }

    // Collapse music player
    if (musicCollapse && musicPlayer) {
        musicCollapse.addEventListener("click", function () {
            musicPlayer.classList.remove("expanded");
        });
    }

    // Play / Pause
    musicToggle.addEventListener("click", async function () {

        if (backgroundMusic.paused) {

            try {
                await backgroundMusic.play();
            } catch (error) {
                if (musicStatus) {
                    musicStatus.textContent = "Unable to play music";
                }

                console.error("Music playback error:", error);
            }

        } else {
            backgroundMusic.pause();
        }

        updateMusicUI();
    });

    // Keep the button synchronized with the audio
    backgroundMusic.addEventListener("play", updateMusicUI);
    backgroundMusic.addEventListener("pause", updateMusicUI);

    // Volume control
    musicVolume.addEventListener("input", function () {
        backgroundMusic.volume = Number(musicVolume.value);
    });

    // Audio duration loaded
    backgroundMusic.addEventListener("loadedmetadata", function () {

        if (musicDuration) {
            musicDuration.textContent =
                formatMusicTime(backgroundMusic.duration);
        }

        if (musicProgress) {
            musicProgress.max = backgroundMusic.duration;
        }
    });

    // Update progress bar and current time
    backgroundMusic.addEventListener("timeupdate", function () {

        if (musicCurrentTime) {
            musicCurrentTime.textContent =
                formatMusicTime(backgroundMusic.currentTime);
        }

        if (musicProgress && Number.isFinite(backgroundMusic.duration)) {
            musicProgress.max = backgroundMusic.duration;
            musicProgress.value = backgroundMusic.currentTime;
        }
    });

    // Seek through the song
    if (musicProgress) {
        musicProgress.addEventListener("input", function () {

            backgroundMusic.currentTime =
                Number(musicProgress.value);

        });
    }

    // Initial UI state
    updateMusicUI();

    if (musicCurrentTime) {
        musicCurrentTime.textContent = "0:00";
    }

    if (musicDuration) {
        musicDuration.textContent = "0:00";
    }
}
