import { sharedObjects } from "./shared/squareSharedObjects.js";
import {
    squaregameInitializeGiveUpBtn,
    initializeSearch,
    initializeShareBtn,
} from "./components/buttons.js";
import { flatten } from "./utils/formatting.js";
import { initializeSearchBox } from "./components/searchbox.js";
import { pickTarget } from "./utils/randomgen.js";
import { initializeDatePicker } from "./components/datePicker.js";
import { initializeTable } from "./components/resultTable.js";
import { isNavalDate } from "./utils/constants.js";
import { getCats } from "./utils/cats.js";
import { populateGrid } from "./components/grid.js";
import { filterUnits } from "./utils/filter.js";

document.addEventListener("DOMContentLoaded", () => {
    sharedObjects.naval = isNavalDate();

    const popup = document.getElementById("popup");
    if (!localStorage.getItem("popupclosed11")) {
        popup.classList.add("active");
    }
    const closePopup = document.getElementById("closePopup");

    closePopup.onclick = () => {
        popup.classList.remove("active");
        localStorage.setItem("popupclosed11", true);
    };

    const toggle = document.getElementById("dailyToggle");
    const savedState = localStorage.getItem("wgrdle_toggle_state");
    toggle.checked = savedState !== "off";

    const saved = localStorage.getItem("wgrdle_selected_date");
    const date = saved ? new Date(saved) : new Date();
    const leopardDay = date.getMonth() === 11 && date.getDate() === 24;
    sharedObjects.repeatGuessName = leopardDay ? "Leopard 2" : null;

    console.log(sharedObjects.naval);
    const jsonUrl = sharedObjects.naval
        ? "data/navalunits.json"
        : "data/units2.json";

    fetch(jsonUrl)
        .then((res) => res.json())
        .then((data) => {
            sharedObjects.units = data.filter((u) => u && u.name);
            // if (sharedObjects.naval) {
            //     sharedObjects.units = sharedObjects.units.filter(
            //         (u) => Number(u.speed) < 600,
            //     );
            // }

            if (leopardDay) {
                const infoBox = document.getElementById("infoBox");
                infoBox.className = "success-box";
                infoBox.textContent = `٩( ๑╹ ꇴ╹)۶ Merry Christmas! ٩( ๑╹ ꇴ╹)۶`;
                infoBox.style.display = "block";
                document.body.style.backgroundImage =
                    "url('images/navalbackground.webp')";
            }

            if (sharedObjects.naval) {
                const infoBox = document.getElementById("infoBox");
                infoBox.className = "success-box";
                infoBox.style.whiteSpace = "pre-line";
                infoBox.textContent = `Christmas day is naval day, as is tradition 	٩(^‿^)۶ \nHint: Last column doesn't float very well.`;
                infoBox.style.display = "block";
                document.body.style.backgroundImage =
                    "url('images/navalbackground.webp')";
            }

            initializeDatePicker();
            squaregameInitializeGiveUpBtn();
            initializeShareBtn();
        })
        .then(() => {
            fetch("data/categories.json")
                .then((res) => res.json())
                .then((data) => {
                    const leopard2 = leopardDay
                        ? sharedObjects.units.find(
                              (unit) => unit.name === "Leopard 2",
                          )
                        : null;
                    sharedObjects.cats = getCats(data, leopard2);
                    if (leopardDay) {
                        if (leopard2) {
                            sharedObjects.correctUnits = Array.from(
                                { length: 9 },
                                () => [leopard2],
                            );
                        }
                    }
                })
                .then(() => {
                    populateGrid();
                });
        });
});
