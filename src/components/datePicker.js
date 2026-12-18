export function initializeDatePicker() {
    const picker = document.getElementById("datePicker");
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    picker.setAttribute("max", today);
    const savedDate = localStorage.getItem("wgrdle_selected_date");

    if (savedDate && savedDate <= today) {
        picker.value = savedDate;
    } else {
        picker.value = today;
        localStorage.setItem("wgrdle_selected_date", today);
    }

    document.getElementById("datePicker").addEventListener("change", () => {
        const dailyToggle = document.getElementById("dailyToggle");
        const dateValue = document.getElementById("datePicker").value;

        if (dailyToggle.checked) {
            localStorage.setItem("wgrdle_selected_date", dateValue);
            location.reload();
        }
    });
}
