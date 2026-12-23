const DEFAULTS = {
    enabled: true,
    countryCode: "",
    countryCodes: null,
    customMessage: "Matched with {opponent} ({country}) — stay focused on the clock!"
};

const COUNTRIES = [
    ["AF", "Afghanistan"],
    ["AX", "Åland Islands"],
    ["AL", "Albania"],
    ["DZ", "Algeria"],
    ["AS", "American Samoa"],
    ["AD", "Andorra"],
    ["AO", "Angola"],
    ["AI", "Anguilla"],
    ["AQ", "Antarctica"],
    ["AG", "Antigua and Barbuda"],
    ["AR", "Argentina"],
    ["AM", "Armenia"],
    ["AW", "Aruba"],
    ["AU", "Australia"],
    ["AT", "Austria"],
    ["AZ", "Azerbaijan"],
    ["BS", "Bahamas"],
    ["BH", "Bahrain"],
    ["BD", "Bangladesh"],
    ["BB", "Barbados"],
    ["BY", "Belarus"],
    ["BE", "Belgium"],
    ["BZ", "Belize"],
    ["BJ", "Benin"],
    ["BM", "Bermuda"],
    ["BT", "Bhutan"],
    ["BO", "Bolivia"],
    ["BQ", "Bonaire, Sint Eustatius and Saba"],
    ["BA", "Bosnia and Herzegovina"],
    ["BW", "Botswana"],
    ["BV", "Bouvet Island"],
    ["BR", "Brazil"],
    ["IO", "British Indian Ocean Territory"],
    ["BN", "Brunei"],
    ["BG", "Bulgaria"],
    ["BF", "Burkina Faso"],
    ["BI", "Burundi"],
    ["CV", "Cabo Verde"],
    ["KH", "Cambodia"],
    ["CM", "Cameroon"],
    ["CA", "Canada"],
    ["KY", "Cayman Islands"],
    ["CF", "Central African Republic"],
    ["TD", "Chad"],
    ["CL", "Chile"],
    ["CN", "China"],
    ["CX", "Christmas Island"],
    ["CC", "Cocos (Keeling) Islands"],
    ["CO", "Colombia"],
    ["KM", "Comoros"],
    ["CG", "Congo"],
    ["CD", "Congo (Democratic Republic)"],
    ["CK", "Cook Islands"],
    ["CR", "Costa Rica"],
    ["CI", "Côte d'Ivoire"],
    ["HR", "Croatia"],
    ["CU", "Cuba"],
    ["CW", "Curaçao"],
    ["CY", "Cyprus"],
    ["CZ", "Czechia"],
    ["DK", "Denmark"],
    ["DJ", "Djibouti"],
    ["DM", "Dominica"],
    ["DO", "Dominican Republic"],
    ["EC", "Ecuador"],
    ["EG", "Egypt"],
    ["SV", "El Salvador"],
    ["XE", "England (Chess.com)"],
    ["GQ", "Equatorial Guinea"],
    ["ER", "Eritrea"],
    ["EE", "Estonia"],
    ["SZ", "Eswatini"],
    ["ET", "Ethiopia"],
    ["FK", "Falkland Islands"],
    ["FO", "Faroe Islands"],
    ["FJ", "Fiji"],
    ["FI", "Finland"],
    ["FR", "France"],
    ["GF", "French Guiana"],
    ["PF", "French Polynesia"],
    ["TF", "French Southern Territories"],
    ["GA", "Gabon"],
    ["GM", "Gambia"],
    ["GE", "Georgia"],
    ["DE", "Germany"],
    ["GH", "Ghana"],
    ["GI", "Gibraltar"],
    ["GR", "Greece"],
    ["GL", "Greenland"],
    ["GD", "Grenada"],
    ["GP", "Guadeloupe"],
    ["GU", "Guam"],
    ["GT", "Guatemala"],
    ["GG", "Guernsey"],
    ["GN", "Guinea"],
    ["GW", "Guinea-Bissau"],
    ["GY", "Guyana"],
    ["HT", "Haiti"],
    ["HM", "Heard Island and McDonald Islands"],
    ["HN", "Honduras"],
    ["HK", "Hong Kong"],
    ["HU", "Hungary"],
    ["IS", "Iceland"],
    ["IN", "India"],
    ["ID", "Indonesia"],
    ["XX", "International (Chess.com)"],
    ["IR", "Iran"],
    ["IQ", "Iraq"],
    ["IE", "Ireland"],
    ["IM", "Isle of Man"],
    ["IL", "Israel"],
    ["IT", "Italy"],
    ["JM", "Jamaica"],
    ["JP", "Japan"],
    ["JE", "Jersey"],
    ["JO", "Jordan"],
    ["KZ", "Kazakhstan"],
    ["KE", "Kenya"],
    ["KI", "Kiribati"],
    ["XK", "Kosovo"],
    ["KW", "Kuwait"],
    ["KG", "Kyrgyzstan"],
    ["LA", "Laos"],
    ["LV", "Latvia"],
    ["LB", "Lebanon"],
    ["LS", "Lesotho"],
    ["LR", "Liberia"],
    ["LY", "Libya"],
    ["LI", "Liechtenstein"],
    ["LT", "Lithuania"],
    ["LU", "Luxembourg"],
    ["MO", "Macao"],
    ["MG", "Madagascar"],
    ["MW", "Malawi"],
    ["MY", "Malaysia"],
    ["MV", "Maldives"],
    ["ML", "Mali"],
    ["MT", "Malta"],
    ["MH", "Marshall Islands"],
    ["MQ", "Martinique"],
    ["MR", "Mauritania"],
    ["MU", "Mauritius"],
    ["YT", "Mayotte"],
    ["MX", "Mexico"],
    ["FM", "Micronesia"],
    ["MD", "Moldova"],
    ["MC", "Monaco"],
    ["MN", "Mongolia"],
    ["ME", "Montenegro"],
    ["MS", "Montserrat"],
    ["MA", "Morocco"],
    ["MZ", "Mozambique"],
    ["MM", "Myanmar"],
    ["NA", "Namibia"],
    ["NR", "Nauru"],
    ["NP", "Nepal"],
    ["NL", "Netherlands"],
    ["NC", "New Caledonia"],
    ["NZ", "New Zealand"],
    ["NI", "Nicaragua"],
    ["NE", "Niger"],
    ["NG", "Nigeria"],
    ["NU", "Niue"],
    ["NF", "Norfolk Island"],
    ["KP", "North Korea"],
    ["MK", "North Macedonia"],
    ["MP", "Northern Mariana Islands"],
    ["NO", "Norway"],
    ["OM", "Oman"],
    ["PK", "Pakistan"],
    ["PW", "Palau"],
    ["PS", "Palestine"],
    ["PA", "Panama"],
    ["PG", "Papua New Guinea"],
    ["PY", "Paraguay"],
    ["PE", "Peru"],
    ["PH", "Philippines"],
    ["PN", "Pitcairn"],
    ["PL", "Poland"],
    ["PT", "Portugal"],
    ["PR", "Puerto Rico"],
    ["QA", "Qatar"],
    ["RE", "Réunion"],
    ["RO", "Romania"],
    ["RU", "Russia"],
    ["RW", "Rwanda"],
    ["BL", "Saint Barthélemy"],
    ["SH", "Saint Helena, Ascension and Tristan da Cunha"],
    ["KN", "Saint Kitts and Nevis"],
    ["LC", "Saint Lucia"],
    ["MF", "Saint Martin (French part)"],
    ["PM", "Saint Pierre and Miquelon"],
    ["VC", "Saint Vincent and the Grenadines"],
    ["WS", "Samoa"],
    ["SM", "San Marino"],
    ["ST", "Sao Tome and Principe"],
    ["SA", "Saudi Arabia"],
    ["XS", "Scotland (Chess.com)"],
    ["SN", "Senegal"],
    ["RS", "Serbia"],
    ["SC", "Seychelles"],
    ["SL", "Sierra Leone"],
    ["SG", "Singapore"],
    ["SX", "Sint Maarten (Dutch part)"],
    ["SK", "Slovakia"],
    ["SI", "Slovenia"],
    ["SB", "Solomon Islands"],
    ["SO", "Somalia"],
    ["ZA", "South Africa"],
    ["GS", "South Georgia and the South Sandwich Islands"],
    ["KR", "South Korea"],
    ["SS", "South Sudan"],
    ["ES", "Spain"],
    ["LK", "Sri Lanka"],
    ["SD", "Sudan"],
    ["SR", "Suriname"],
    ["SJ", "Svalbard and Jan Mayen"],
    ["SE", "Sweden"],
    ["CH", "Switzerland"],
    ["SY", "Syria"],
    ["TW", "Taiwan"],
    ["TJ", "Tajikistan"],
    ["TZ", "Tanzania"],
    ["TH", "Thailand"],
    ["TL", "Timor-Leste"],
    ["TG", "Togo"],
    ["TK", "Tokelau"],
    ["TO", "Tonga"],
    ["TT", "Trinidad and Tobago"],
    ["TN", "Tunisia"],
    ["TR", "Turkey"],
    ["TM", "Turkmenistan"],
    ["TC", "Turks and Caicos Islands"],
    ["TV", "Tuvalu"],
    ["UG", "Uganda"],
    ["UA", "Ukraine"],
    ["AE", "United Arab Emirates"],
    ["GB", "United Kingdom"],
    ["US", "United States"],
    ["UM", "United States Minor Outlying Islands"],
    ["UY", "Uruguay"],
    ["UZ", "Uzbekistan"],
    ["VU", "Vanuatu"],
    ["VA", "Vatican City"],
    ["VE", "Venezuela"],
    ["VN", "Vietnam"],
    ["VG", "Virgin Islands (British)"],
    ["VI", "Virgin Islands (U.S.)"],
    ["XW", "Wales (Chess.com)"],
    ["WF", "Wallis and Futuna"],
    ["EH", "Western Sahara"],
    ["YE", "Yemen"],
    ["ZM", "Zambia"],
    ["ZW", "Zimbabwe"]
];

const COUNTRY_MAP = new Map(COUNTRIES);

const countrySearch = document.getElementById("countrySearch");
const countryList = document.getElementById("countryList");
const selectedChips = document.getElementById("selectedChips");
const selectedCount = document.getElementById("selectedCount");
const clearCountriesBtn = document.getElementById("clearCountriesBtn");
const customMessage = document.getElementById("customMessage");
const enabledCheckbox = document.getElementById("enabledCheckbox");
const saveBtn = document.getElementById("saveBtn");
const statusEl = document.getElementById("status");

const selectedCountries = new Set();

function renderSelectedChips() {
    selectedCount.textContent = String(selectedCountries.size);
    selectedChips.innerHTML = "";

    const fragment = document.createDocumentFragment();
    const sorted = [...selectedCountries].sort((a, b) => {
        const nameA = COUNTRY_MAP.get(a) || a;
        const nameB = COUNTRY_MAP.get(b) || b;
        return nameA.localeCompare(nameB);
    });

    for (const code of sorted) {
        const chip = document.createElement("span");
        chip.className = "chip";

        const label = document.createElement("span");
        label.textContent = `${COUNTRY_MAP.get(code) || code} (${code})`;

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.title = `Remove ${code}`;
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
            selectedCountries.delete(code);
            const checkbox = countryList.querySelector(`input[value="${code}"]`);
            if (checkbox) checkbox.checked = false;
            renderSelectedChips();
        });

        chip.append(label, removeBtn);
        fragment.appendChild(chip);
    }

    selectedChips.appendChild(fragment);
}

function renderCountryList(filter = "") {
    const query = filter.trim().toLowerCase();
    countryList.innerHTML = "";

    const fragment = document.createDocumentFragment();
    for (const [code, name] of COUNTRIES) {
        if (
            query &&
            !name.toLowerCase().includes(query) &&
            !code.toLowerCase().includes(query)
        ) {
            continue;
        }

        const label = document.createElement("label");
        label.className = "country-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = code;
        checkbox.checked = selectedCountries.has(code);
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                selectedCountries.add(code);
            } else {
                selectedCountries.delete(code);
            }
            renderSelectedChips();
        });

        const text = document.createElement("span");
        text.textContent = `${name} (${code})`;

        label.append(checkbox, text);
        fragment.appendChild(label);
    }

    countryList.appendChild(fragment);
}

countrySearch.addEventListener("input", () => {
    renderCountryList(countrySearch.value);
});

clearCountriesBtn.addEventListener("click", () => {
    selectedCountries.clear();
    renderCountryList(countrySearch.value);
    renderSelectedChips();
});

document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.sync.get(DEFAULTS, (settings) => {
        selectedCountries.clear();

        const storedCodes = Array.isArray(settings.countryCodes)
            ? settings.countryCodes
            : settings.countryCode
                ? [settings.countryCode]
                : [];

        for (const code of storedCodes) {
            const normalized = String(code || "").trim().toUpperCase();
            if (normalized) selectedCountries.add(normalized);
        }

        renderCountryList();
        renderSelectedChips();
        customMessage.value = settings.customMessage;
        enabledCheckbox.checked = Boolean(settings.enabled);
    });
});

saveBtn.addEventListener("click", () => {
    const settings = {
        enabled: enabledCheckbox.checked,
        countryCodes: [...selectedCountries].sort(),
        countryCode: "",
        customMessage:
            customMessage.value.trim() || DEFAULTS.customMessage
    };

    chrome.storage.sync.set(settings, () => {
        statusEl.textContent = "Saved.";
        setTimeout(() => {
            statusEl.textContent = "";
        }, 1800);
    });
});
