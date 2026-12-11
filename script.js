const $ = id => document.getElementById(id);

let categories = [
    "All",
    "Food",
    "Makeup",
    "Medicines",
    "Documents",
    "Other"
];

let account = "";
let products = [];
let category = "All";
let tab = "Active";
let signup = false;

let scanner;
let scanning = false;
let busy = false;
let currentImage = "";


// =============================
// PRODUCT EMOJIS
// =============================

function getProductIcon(product) {

    let name = product.name.toLowerCase();

    if (product.category === "Food") {

        let foodIcons = [

            // Prepared meals

            ["apple pie", "🥧"],
            ["fried rice", "🍚"],
            ["fried chicken", "🍗"],
            ["ice cream", "🍦"],
            ["hot dog", "🌭"],
            ["french fries", "🍟"],
            ["fish and chips", "🍟"],
            ["mashed potato", "🥔"],
            ["peanut butter", "🥜"],
            ["coconut milk", "🥥"],
            ["almond milk", "🥛"],
            ["chocolate milk", "🥛"],
            ["orange juice", "🧃"],
            ["apple juice", "🧃"],
            ["fruit salad", "🥗"],
            ["cheesecake", "🍰"],
            ["cheeseburger", "🍔"],
            ["sandwich", "🥪"],
            ["burger", "🍔"],
            ["pizza", "🍕"],
            ["taco", "🌮"],
            ["burrito", "🌯"],
            ["shawarma", "🌯"],
            ["wrap", "🌯"],
            ["falafel", "🧆"],
            ["dumpling", "🥟"],
            ["samosa", "🥟"],
            ["sushi", "🍣"],
            ["ramen", "🍜"],
            ["noodle", "🍜"],
            ["spaghetti", "🍝"],
            ["pasta", "🍝"],
            ["lasagna", "🍝"],
            ["curry", "🍛"],
            ["biryani", "🍛"],
            ["soup", "🍲"],
            ["stew", "🍲"],
            ["salad", "🥗"],
            ["popcorn", "🍿"],

            // Fruits

            ["pineapple", "🍍"],
            ["watermelon", "🍉"],
            ["strawberr", "🍓"],
            ["blueberr", "🫐"],
            ["raspberr", "🫐"],
            ["blackberr", "🫐"],
            ["cranberr", "🫐"],
            ["cherr", "🍒"],
            ["banana", "🍌"],
            ["apple", "🍎"],
            ["pear", "🍐"],
            ["orange", "🍊"],
            ["mandarin", "🍊"],
            ["tangerine", "🍊"],
            ["lemon", "🍋"],
            ["lime", "🍋‍🟩"],
            ["grape", "🍇"],
            ["mango", "🥭"],
            ["peach", "🍑"],
            ["nectarine", "🍑"],
            ["kiwi", "🥝"],
            ["coconut", "🥥"],
            ["avocado", "🥑"],
            ["melon", "🍈"],
            ["papaya", "🥭"],
            ["pomegranate", "🍎"],
            ["plum", "🍑"],
            ["apricot", "🍑"],
            ["guava", "🍐"],
            ["fruit", "🍇"],

            // Vegetables

            ["sweet potato", "🍠"],
            ["potato", "🥔"],
            ["tomato", "🍅"],
            ["carrot", "🥕"],
            ["broccoli", "🥦"],
            ["cucumber", "🥒"],
            ["lettuce", "🥬"],
            ["cabbage", "🥬"],
            ["spinach", "🥬"],
            ["kale", "🥬"],
            ["cauliflower", "🥦"],
            ["aubergine", "🍆"],
            ["eggplant", "🍆"],
            ["courgette", "🥒"],
            ["zucchini", "🥒"],
            ["mushroom", "🍄"],
            ["onion", "🧅"],
            ["garlic", "🧄"],
            ["chilli", "🌶️"],
            ["chili", "🌶️"],
            ["bell pepper", "🫑"],
            ["capsicum", "🫑"],
            ["pepper", "🫑"],
            ["sweetcorn", "🌽"],
            ["corn", "🌽"],
            ["pumpkin", "🎃"],
            ["peas", "🫛"],
            ["bean", "🫘"],
            ["lentil", "🫘"],
            ["chickpea", "🫘"],
            ["ginger", "🫚"],
            ["olive", "🫒"],
            ["vegetable", "🥬"],

            // Dairy and eggs

            ["yoghurt", "🥛"],
            ["yogurt", "🥛"],
            ["milk", "🥛"],
            ["cheddar", "🧀"],
            ["mozzarella", "🧀"],
            ["parmesan", "🧀"],
            ["cheese", "🧀"],
            ["butter", "🧈"],
            ["cream", "🥛"],
            ["egg", "🥚"],

            // Meat and seafood

            ["chicken", "🍗"],
            ["turkey", "🍗"],
            ["beef", "🥩"],
            ["steak", "🥩"],
            ["lamb", "🥩"],
            ["mutton", "🥩"],
            ["pork", "🥩"],
            ["bacon", "🥓"],
            ["sausage", "🌭"],
            ["salami", "🥩"],
            ["ham", "🥩"],
            ["meat", "🥩"],
            ["salmon", "🐟"],
            ["tuna", "🐟"],
            ["sardine", "🐟"],
            ["cod", "🐟"],
            ["fish", "🐟"],
            ["shrimp", "🦐"],
            ["prawn", "🦐"],
            ["lobster", "🦞"],
            ["crab", "🦀"],
            ["squid", "🦑"],
            ["octopus", "🐙"],
            ["oyster", "🦪"],
            ["seafood", "🦐"],

            // Bread and grains

            ["croissant", "🥐"],
            ["baguette", "🥖"],
            ["pretzel", "🥨"],
            ["bagel", "🥯"],
            ["pancake", "🥞"],
            ["waffle", "🧇"],
            ["chapati", "🫓"],
            ["tortilla", "🫓"],
            ["naan", "🫓"],
            ["pita", "🫓"],
            ["flatbread", "🫓"],
            ["toast", "🍞"],
            ["bread", "🍞"],
            ["flour", "🌾"],
            ["wheat", "🌾"],
            ["oats", "🌾"],
            ["cereal", "🥣"],
            ["granola", "🥣"],
            ["porridge", "🥣"],
            ["rice", "🍚"],

            // Desserts and snacks

            ["chocolate", "🍫"],
            ["nutella", "🍫"],
            ["brownie", "🍫"],
            ["biscuit", "🍪"],
            ["cookie", "🍪"],
            ["cracker", "🍘"],
            ["doughnut", "🍩"],
            ["donut", "🍩"],
            ["cupcake", "🧁"],
            ["muffin", "🧁"],
            ["cake", "🍰"],
            ["pie", "🥧"],
            ["pudding", "🍮"],
            ["custard", "🍮"],
            ["jelly", "🍮"],
            ["lollipop", "🍭"],
            ["candy", "🍬"],
            ["sweet", "🍬"],
            ["marshmallow", "🍬"],
            ["crisps", "🥔"],
            ["chips", "🍟"],
            ["peanut", "🥜"],
            ["almond", "🥜"],
            ["cashew", "🥜"],
            ["walnut", "🥜"],
            ["pistachio", "🥜"],
            ["nut", "🥜"],
            ["honey", "🍯"],
            ["jam", "🫙"],
            ["sugar", "🧂"],

            // Drinks

            ["smoothie", "🥤"],
            ["milkshake", "🥤"],
            ["coffee", "☕"],
            ["espresso", "☕"],
            ["cappuccino", "☕"],
            ["latte", "☕"],
            ["tea", "🍵"],
            ["juice", "🧃"],
            ["lemonade", "🥤"],
            ["cola", "🥤"],
            ["pepsi", "🥤"],
            ["sprite", "🥤"],
            ["fanta", "🥤"],
            ["soda", "🥤"],
            ["energy drink", "🥤"],
            ["water", "💧"],

            // Cooking ingredients

            ["ketchup", "🍅"],
            ["mayonnaise", "🫙"],
            ["mustard", "🫙"],
            ["sauce", "🥫"],
            ["canned", "🥫"],
            ["pickle", "🥒"],
            ["vinegar", "🫙"],
            ["oil", "🫙"],
            ["salt", "🧂"],
            ["spice", "🌶️"],
            ["seasoning", "🧂"],
            ["ice", "🧊"]

        ];

        for (let item of foodIcons) {

            if (name.includes(item[0])) {
                return item[1];
            }

        }

        return "🍽️";

    }

    if (product.category === "Makeup") {

        if (name.includes("lipstick")) return "💄";
        if (name.includes("lip gloss")) return "💋";
        if (name.includes("mascara")) return "👁️";
        if (name.includes("eyeliner")) return "👁️";
        if (name.includes("eyeshadow")) return "🎨";
        if (name.includes("foundation")) return "🧴";
        if (name.includes("concealer")) return "🧴";
        if (name.includes("blush")) return "🌸";
        if (name.includes("perfume")) return "🌸";
        if (name.includes("cream")) return "🧴";
        if (name.includes("sunscreen")) return "☀️";
        if (name.includes("moisturiser")) return "🧴";
        if (name.includes("shampoo")) return "🧴";
        if (name.includes("nail")) return "💅";
        if (name.includes("soap")) return "🧼";

        return "💄";

    }

    if (product.category === "Documents") {

        if (name.includes("passport")) return "🛂";
        if (name.includes("licence")) return "🪪";
        if (name.includes("license")) return "🪪";
        if (name.includes("visa")) return "📑";
        if (name.includes("insurance")) return "📋";
        if (name.includes("certificate")) return "📜";
        if (name.includes("identity")) return "🪪";
        if (name.includes("id card")) return "🪪";
        if (name.includes("bank card")) return "💳";
        if (name.includes("credit card")) return "💳";
        if (name.includes("registration")) return "🚗";

        return "📄";

    }

    if (product.category === "Medicines") {

        if (name.includes("syrup")) return "🧴";
        if (name.includes("injection")) return "💉";
        if (name.includes("bandage")) return "🩹";
        if (name.includes("cream")) return "🧴";
        if (name.includes("vitamin")) return "💊";
        if (name.includes("drops")) return "💧";

        return "💊";

    }

    if (name.includes("battery")) return "🔋";
    if (name.includes("paint")) return "🎨";
    if (name.includes("cleaner")) return "🧹";
    if (name.includes("detergent")) return "🧼";
    if (name.includes("fire extinguisher")) return "🧯";
    if (name.includes("ticket")) return "🎫";
    if (name.includes("voucher")) return "🎟️";

    return "📦";

}


// =============================
// LOCAL STORAGE
// =============================

function read(key, fallback) {

    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    }
    catch {
        return fallback;
    }

}

function save() {

    localStorage.setItem(
        "ft.products." + account,
        JSON.stringify(products)
    );

}


// =============================
// LOGIN AND SIGNUP
// =============================

async function hashPassword(password, salt) {

    let encoder = new TextEncoder();

    let key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    let bits = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: encoder.encode(salt),
            iterations: 210000,
            hash: "SHA-256"
        },
        key,
        256
    );

    return Array.from(
        new Uint8Array(bits),
        x => x.toString(16).padStart(2, "0")
    ).join("");

}

$("switchAuth").onclick = function() {

    signup = !signup;

    $("authTitle").textContent =
        signup ? "Sign Up" : "Log In";

    $("authSubmit").textContent =
        signup ? "Sign Up" : "Log In";

    $("switchAuth").textContent =
        signup
        ? "Already registered? Log In"
        : "Create an Account";

    $("authMessage").textContent = "";

};

$("authForm").onsubmit = async function(event) {

    event.preventDefault();

    let email = $("email").value.trim().toLowerCase();
    let password = $("password").value;

    let users = read("ft.users", {});

    $("authSubmit").disabled = true;

    try {

        if (signup) {

            if (users[email]) {
                throw new Error("Account already exists.");
            }

            let salt = crypto.randomUUID();

            users[email] = {
                salt: salt,
                hash: await hashPassword(password, salt)
            };

            localStorage.setItem(
                "ft.users",
                JSON.stringify(users)
            );

        }
        else {

            if (!users[email]) {
                throw new Error("Account does not exist.");
            }

            let enteredHash = await hashPassword(
                password,
                users[email].salt
            );

            if (enteredHash !== users[email].hash) {
                throw new Error("Incorrect password.");
            }

        }

        account = email;

        products = read(
            "ft.products." + account,
            []
        );

        $("authForm").reset();

        $("auth").hidden = true;
        $("dashboard").hidden = false;
        $("logout").hidden = false;

        displayProducts();
        sendNotifications();

    }
    catch (error) {

        $("authMessage").textContent = error.message;

    }
    finally {

        $("authSubmit").disabled = false;

    }

};

$("logout").onclick = async function() {

    if (busy) return;

    if (scanning) {
        await closeScanner();
    }

    if (scanning) return;

    account = "";
    products = [];

    category = "All";
    tab = "Active";

    $("productForm").reset();
    $("search").value = "";

    $("dashboard").hidden = true;
    $("logout").hidden = true;
    $("auth").hidden = false;

    $("authMessage").textContent = "";

};


// =============================
// EXPIRY CALCULATIONS
// =============================

function daysLeft(date) {

    let today = new Date();

    let todayUTC = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    let expiryDate = Date.parse(date + "T00:00:00Z");

    return Math.round(
        (expiryDate - todayUTC) / 86400000
    );

}

function productStatus(product) {

    if (product.used) {
        return "Used";
    }

    if (daysLeft(product.expiry) < 0) {
        return "Expired";
    }

    return "Active";

}


// =============================
// HTML ELEMENTS
// =============================

function createElement(tag, text, className) {

    let element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;

}

function createNavigation(id, values, selected, callback) {

    $(id).innerHTML = "";

    values.forEach(function(value) {

        let button = createElement(
            "button",
            value,
            value === selected ? "selected" : ""
        );

        button.onclick = function() {
            callback(value);
        };

        $(id).appendChild(button);

    });

}


// =============================
// CATEGORY MANAGEMENT
// =============================

function updateCategoryForm(selected) {

    $("category").value = selected;

    $("barcodebox").hidden = selected !== "Food";

    if (selected === "Documents") {

        $("reminder").value = 180;

    }
    else if (
        selected === "Makeup" ||
        selected === "Medicines"
    ) {

        $("reminder").value = 30;

    }
    else {

        $("reminder").value = 7;

    }

}

$("category").onchange = async function() {

    if (busy) {

        $("category").value = "Food";
        return;

    }

    if (scanning) {

        await closeScanner();

        if (scanning) {
            $("category").value = "Food";
            return;
        }

    }

    updateCategoryForm($("category").value);

};


// =============================
// DISPLAY PRODUCTS
// =============================

function displayProducts() {

    if (!account) return;

    createNavigation(
        "categories",
        categories,
        category,
        async function(value) {

            if (busy) return;

            if (scanning) {

                await closeScanner();

                if (scanning) return;

            }

            category = value;

            if (value !== "All") {
                updateCategoryForm(value);
            }

            displayProducts();

        }
    );

    createNavigation(
        "tabs",
        ["Active", "Expired", "Used"],
        tab,
        function(value) {

            tab = value;
            displayProducts();

        }
    );

    let filtered = products.filter(function(product) {

        return category === "All" ||
               product.category === category;

    });

    let active = filtered.filter(function(product) {

        return productStatus(product) === "Active";

    });

    let soon = active.filter(function(product) {

        return daysLeft(product.expiry) <= product.reminder;

    });

    let expired = filtered.filter(function(product) {

        return productStatus(product) === "Expired";

    });

    let used = filtered.filter(function(product) {

        return productStatus(product) === "Used";

    });


    // Dashboard statistics

    let statistics = [
        ["ACTIVE PRODUCTS", active.length],
        ["EXPIRING SOON", soon.length],
        ["EXPIRED", expired.length],
        ["USED", used.length]
    ];

    $("stats").innerHTML = "";

    statistics.forEach(function(stat) {

        let card = createElement("div", undefined, "stat");

        card.appendChild(createElement("small", stat[0]));
        card.appendChild(createElement("strong", stat[1]));

        $("stats").appendChild(card);

    });


    // Search

    let search = $("search").value.toLowerCase();

    let displayed = filtered.filter(function(product) {

        let matchesSearch =
            product.name.toLowerCase().includes(search) ||
            (product.barcode || "").includes(search);

        return productStatus(product) === tab &&
               matchesSearch;

    });


    // Sort by expiry date

    displayed.sort(function(a, b) {

        if ($("sort").value === "asc") {
            return a.expiry.localeCompare(b.expiry);
        }

        return b.expiry.localeCompare(a.expiry);

    });

    $("products").innerHTML = "";

    displayed.forEach(function(product) {

        let item = createElement(
            "div",
            undefined,
            "product"
        );


        // Product image or emoji

        let icon = createElement(
            "span",
            getProductIcon(product)
        );

        icon.style.fontSize = "28px";

        if (product.image) {

            let image = createElement(
                "img",
                undefined,
                "thumb"
            );

            image.src = product.image;
            image.alt = product.name;

            image.onerror = function() {
                image.replaceWith(icon);
            };

            item.appendChild(image);

        }
        else {

            item.appendChild(icon);

        }


        // Product details

        let details = createElement(
            "div",
            undefined,
            "details"
        );

        details.appendChild(
            createElement("strong", product.name)
        );

        details.appendChild(
            createElement("small", product.category)
        );

        details.appendChild(
            createElement(
                "small",
                "Quantity: " + product.quantity
            )
        );

        details.appendChild(
            createElement(
                "small",
                "Expiry: " +
                product.expiry.split("-").reverse().join("/")
            )
        );

        item.appendChild(details);


        // Expiry status

        let days = daysLeft(product.expiry);

        let status;
        let colour;

        if (product.used) {

            status = "Used";
            colour = "";

        }
        else if (days < 0) {

            status = "Expired";
            colour = "bad";

        }
        else if (days <= product.reminder) {

            status = days === 0
                ? "Expires Today"
                : days + " days left";

            colour = "warn";

        }
        else {

            status = days + " days left";
            colour = "";

        }

        item.appendChild(
            createElement(
                "span",
                status,
                "badge " + colour
            )
        );


        // Product buttons

        let actions = createElement(
            "div",
            undefined,
            "actions"
        );

        if (tab === "Active") {

            let usedButton = createElement(
                "button",
                "Mark Used"
            );

            usedButton.onclick = function() {
                markUsed(product.id);
            };

            actions.appendChild(usedButton);

        }

        if (tab === "Used") {

            let restoreButton = createElement(
                "button",
                "Restore"
            );

            restoreButton.onclick = function() {

                product.used = false;

                save();
                displayProducts();

            };

            actions.appendChild(restoreButton);

        }


        // Change product category

        let categoryButton = createElement(
            "button",
            "Change Category"
        );

        categoryButton.onclick = function() {

            let newCategory = prompt(
                "Enter a category:\n" +
                "Food, Makeup, Medicines, Documents, Other",
                product.category
            );

            if (!newCategory) return;

            let validCategory = categories.find(function(value) {

                return value !== "All" &&
                    value.toLowerCase() ===
                    newCategory.trim().toLowerCase();

            });

            if (!validCategory) {

                alert("Invalid category.");
                return;

            }

            product.category = validCategory;

            if (validCategory !== "Food") {
                product.image = "";
            }

            if (validCategory === "Documents") {
                product.reminder = 180;
            }
            else if (
                validCategory === "Makeup" ||
                validCategory === "Medicines"
            ) {
                product.reminder = 30;
            }
            else {
                product.reminder = 7;
            }

            save();
            displayProducts();

        };

        actions.appendChild(categoryButton);


        // Delete button

        let deleteButton = createElement(
            "button",
            "Delete"
        );

        deleteButton.onclick = function() {
            deleteProduct(product.id);
        };

        actions.appendChild(deleteButton);

        item.appendChild(actions);

        $("products").appendChild(item);

    });

    if (displayed.length === 0) {

        $("products").appendChild(
            createElement(
                "p",
                "No products in this section."
            )
        );

    }

    displayRecipes();
    displayNotifications();

}


// =============================
// ADD PRODUCT
// =============================

$("productForm").onsubmit = function(event) {

    event.preventDefault();

    if (busy || scanning) {

        alert("Please finish scanning first.");
        return;

    }

    let name = $("name").value.trim();

    if (name === "") {

        alert("Please enter a product name.");
        return;

    }

    let selectedCategory = $("category").value;

    let product = {

        id: crypto.randomUUID(),

        name: name,

        category: selectedCategory,

        barcode: selectedCategory === "Food"
            ? $("barcode").value.trim()
            : "",

        expiry: $("expiry").value,

        quantity: Number($("quantity").value),

        reminder: Number($("reminder").value),

        image: selectedCategory === "Food"
            ? currentImage
            : "",

        used: false

    };

    products.push(product);

    save();

    $("productForm").reset();

    category = selectedCategory;

    tab = productStatus(product);

    updateCategoryForm(selectedCategory);

    displayProducts();
    sendNotifications();

};


// =============================
// USED PRODUCTS
// =============================

function markUsed(id) {

    let product = products.find(function(product) {
        return product.id === id;
    });

    if (!product) return;

    if (product.quantity > 1) {

        product.quantity--;

        products.push({
            ...product,
            id: crypto.randomUUID(),
            quantity: 1,
            used: true
        });

    }
    else {

        product.used = true;

    }

    save();
    displayProducts();

}


// =============================
// DELETE PRODUCTS
// =============================

function deleteProduct(id) {

    if (!confirm("Permanently delete this product?")) {
        return;
    }

    products = products.filter(function(product) {

        return product.id !== id;

    });

    save();
    displayProducts();

}


// =============================
// CLEAR FORM
// =============================

$("productForm").onreset = function(event) {

    if (scanning || busy) {

        event.preventDefault();
        return;

    }

    currentImage = "";

    $("productImage").hidden = true;
    $("productImage").removeAttribute("src");

    $("scanMessage").textContent = "";

    setTimeout(function() {

        updateCategoryForm(
            category === "All" ? "Food" : category
        );

    }, 0);

};


// =============================
// RECIPE SUGGESTIONS
// =============================

function displayRecipes() {

    let expiringFood = products.filter(function(product) {

        return product.category === "Food" &&
               productStatus(product) === "Active" &&
               daysLeft(product.expiry) <= 7;

    });

    $("recipes").innerHTML = "";

    let recipes = [

        {
            name: "🥞 Pancakes",
            match: /milk|egg|flour/i,
            ingredients: "Milk, eggs, flour and butter"
        },

        {
            name: "🍳 Omelette",
            match: /egg|cheese|spinach|tomato/i,
            ingredients: "Eggs, vegetables and cheese"
        },

        {
            name: "🥤 Fruit Smoothie",
            match: /banana|berry|strawberr|milk|yogurt|mango/i,
            ingredients: "Fruit, milk or yogurt"
        },

        {
            name: "🍝 Tomato Pasta",
            match: /tomato|cheese|pepper|pasta/i,
            ingredients: "Pasta, tomatoes and seasoning"
        },

        {
            name: "🍲 Vegetable Soup",
            match: /carrot|potato|onion|vegetable/i,
            ingredients: "Vegetables and vegetable stock"
        },

        {
            name: "🍞 French Toast",
            match: /bread|milk|egg/i,
            ingredients: "Bread, milk, eggs and cinnamon"
        },

        {
            name: "🥗 Fruit Salad",
            match: /apple|orange|banana|grape|mango/i,
            ingredients: "Mixed fresh fruit"
        },

        {
            name: "🥪 Grilled Cheese Sandwich",
            match: /bread|cheese|butter/i,
            ingredients: "Bread, cheese and butter"
        },

        {
            name: "🍚 Fried Rice",
            match: /rice|egg|carrot|peas/i,
            ingredients: "Rice, eggs, vegetables and soy sauce"
        },

        {
            name: "🌯 Chicken Wrap",
            match: /chicken|lettuce|tomato|tortilla/i,
            ingredients: "Chicken, tortilla and vegetables"
        },

        {
            name: "🥑 Avocado Toast",
            match: /avocado|bread|egg/i,
            ingredients: "Avocado, bread and optional eggs"
        },

        {
            name: "🥗 Garden Salad",
            match: /lettuce|cucumber|tomato|carrot/i,
            ingredients: "Fresh vegetables and dressing"
        },

        {
            name: "🍛 Vegetable Curry",
            match: /potato|carrot|chickpea|cauliflower/i,
            ingredients: "Vegetables, spices and coconut milk"
        },

        {
            name: "🍕 Homemade Pizza",
            match: /cheese|tomato|pepper|mushroom/i,
            ingredients: "Pizza dough, tomato sauce and toppings"
        },

        {
            name: "🥣 Overnight Oats",
            match: /oats|milk|yogurt|banana/i,
            ingredients: "Oats, milk or yogurt and fruit"
        },

        {
            name: "🍌 Banana Bread",
            match: /banana|flour|egg/i,
            ingredients: "Bananas, flour, eggs and butter"
        },

        {
            name: "🥔 Baked Potato",
            match: /potato|cheese|butter/i,
            ingredients: "Potatoes, butter and optional cheese"
        }

    ];

    recipes.forEach(function(recipe) {

        let matching = expiringFood.filter(function(product) {

            return recipe.match.test(product.name);

        });

        if (matching.length > 0) {

            let card = createElement(
                "div",
                undefined,
                "product"
            );

            let details = createElement(
                "div",
                undefined,
                "details"
            );

            details.appendChild(
                createElement("strong", recipe.name)
            );

            details.appendChild(
                createElement(
                    "small",
                    "Use: " + matching.map(function(product) {
                        return product.name;
                    }).join(", ")
                )
            );

            details.appendChild(
                createElement(
                    "small",
                    "Ingredients: " + recipe.ingredients
                )
            );

            card.appendChild(details);

            $("recipes").appendChild(card);

        }

    });

    if ($("recipes").children.length === 0) {

        let message = expiringFood.length > 0
            ? "No matching recipes found."
            : "No food expiring within the next 7 days.";

        $("recipes").appendChild(
            createElement("p", message)
        );

    }

    $("recipes").appendChild(
        createElement(
            "small",
            "Additional ingredients may be required. " +
            "Always follow food safety and storage instructions."
        )
    );

}


// =============================
// NOTIFICATIONS
// =============================

function upcomingProducts() {

    return products.filter(function(product) {

        return productStatus(product) === "Active" &&
               daysLeft(product.expiry) <= product.reminder;

    });

}

function displayNotifications() {

    $("alerts").innerHTML = "";

    let upcoming = upcomingProducts();

    upcoming.forEach(function(product) {

        let days = daysLeft(product.expiry);

        let message = days === 0
            ? product.name + " expires today!"
            : product.name + " expires in " + days + " days.";

        let notification = createElement(
            "div",
            "🔔 " + message,
            "product"
        );

        $("alerts").appendChild(notification);

    });

    if (upcoming.length === 0) {

        $("alerts").appendChild(
            createElement(
                "p",
                "No upcoming expiry reminders."
            )
        );

    }

}

$("enableNotifications").onclick = async function() {

    if (!("Notification" in window)) {

        $("notificationMessage").textContent =
            "Your browser does not support system notifications.";

        return;

    }

    try {

        let permission = await Notification.requestPermission();

        if (permission === "granted") {

            $("notificationMessage").textContent =
                "Notifications enabled while FreshTrack is open.";

            sendNotifications();

        }
        else {

            $("notificationMessage").textContent =
                "Permission denied. In-app reminders remain available.";

        }

    }
    catch (error) {

        $("notificationMessage").textContent =
            "Notifications unavailable on this device.";

    }

};

function sendNotifications() {

    if (!account) return;

    if (!("Notification" in window)) return;

    if (Notification.permission !== "granted") return;

    let today = new Date().toDateString();

    let sent = read(
        "ft.notified." + account,
        {}
    );

    upcomingProducts().forEach(function(product) {

        if (sent[product.id] === today) return;

        try {

            new Notification("FreshTrack Reminder", {

                body: product.name +
                      " expires in " +
                      daysLeft(product.expiry) +
                      " days."

            });

            sent[product.id] = today;

        }
        catch (error) {

            $("notificationMessage").textContent =
                "System notifications unavailable. " +
                "Check your in-app reminders.";

        }

    });

    localStorage.setItem(
        "ft.notified." + account,
        JSON.stringify(sent)
    );

}


// =============================
// PRODUCT IMAGE
// =============================

function showImage(url) {

    currentImage = url || "";

    if (currentImage) {

        $("productImage").src = currentImage;
        $("productImage").hidden = false;

    }
    else {

        $("productImage").hidden = true;
        $("productImage").removeAttribute("src");

    }

}


// =============================
// BARCODE LOOKUP
// =============================

async function findProduct() {

    if (busy || scanning) return;

    let code = $("barcode").value.trim();

    if (code === "") {

        alert("Please enter a barcode.");
        return;

    }

    busy = true;

    $("scanMessage").textContent =
        "Searching for product...";

    showImage("");

    try {

        let response = await fetch(

            "https://world.openfoodfacts.org/api/v2/product/" +
            encodeURIComponent(code) +
            ".json?fields=product_name,image_front_small_url"

        );

        let data = await response.json();

        if (!data.product || !data.product.product_name) {

            throw new Error("Product not found.");

        }

        $("name").value = data.product.product_name;

        showImage(data.product.image_front_small_url);

        $("scanMessage").textContent =
            "Product found! Enter its expiry date.";

        $("expiry").focus();

    }
    catch (error) {

        let saved = products.find(function(product) {

            return product.barcode === code;

        });

        if (saved) {

            $("name").value = saved.name;

            showImage(saved.image);

            $("scanMessage").textContent =
                "Product found in your saved products.";

        }
        else {

            $("scanMessage").textContent =
                "Product not found. Enter its name manually.";

        }

    }
    finally {

        busy = false;

    }

}


// =============================
// OPEN CAMERA SCANNER
// =============================

async function openScanner() {

    if (busy || scanning) return;

    if (typeof Html5Qrcode === "undefined") {

        $("scanMessage").textContent =
            "Scanner unavailable. Check your internet connection.";

        return;

    }

    category = "Food";

    updateCategoryForm("Food");

    displayProducts();

    busy = true;

    $("reader").hidden = false;

    $("scanMessage").textContent = "Opening camera...";

    try {

        scanner = new Html5Qrcode("reader", {

            formatsToSupport: [

                Html5QrcodeSupportedFormats.EAN_13,
                Html5QrcodeSupportedFormats.EAN_8,
                Html5QrcodeSupportedFormats.UPC_A,
                Html5QrcodeSupportedFormats.UPC_E,
                Html5QrcodeSupportedFormats.CODE_128,
                Html5QrcodeSupportedFormats.CODE_39

            ]

        });

        await scanner.start(

            {
                facingMode: "environment"
            },

            {
                fps: 10
            },

            async function(code) {

                if (!scanning || busy) return;

                $("barcode").value = code;

                await closeScanner();

                if (!scanning) {
                    await findProduct();
                }

            },

            function(error) {

                // Continue scanning

            }

        );

        scanning = true;

        $("stopScanner").hidden = false;

        $("scanMessage").textContent =
            "Camera ready. Hold a barcode in front of it.";

        $("reader").scrollIntoView({
            behavior: "smooth"
        });

    }
    catch (error) {

        $("reader").hidden = true;

        $("scanMessage").textContent =
            "Camera unavailable: " + error.message;

    }
    finally {

        busy = false;

    }

}


// =============================
// CLOSE CAMERA SCANNER
// =============================

async function closeScanner() {

    if (!scanning || busy) return;

    busy = true;

    try {

        await scanner.stop();

        scanner.clear();

        scanning = false;

        $("reader").hidden = true;
        $("stopScanner").hidden = true;

        $("scanMessage").textContent = "Camera closed.";

    }
    catch (error) {

        $("scanMessage").textContent =
            "Could not close camera.";

    }
    finally {

        busy = false;

    }

}


// =============================
// EVENT LISTENERS
// =============================

$("search").addEventListener(
    "input",
    displayProducts
);

$("sort").addEventListener(
    "change",
    displayProducts
);

$("lookup").addEventListener(
    "click",
    findProduct
);

$("openScanner").addEventListener(
    "click",
    openScanner
);

$("heroScan").addEventListener(
    "click",
    openScanner
);

$("stopScanner").addEventListener(
    "click",
    closeScanner
);

$("barcode").addEventListener("input", function() {

    showImage("");

    $("scanMessage").textContent = "";

});

$("productImage").addEventListener("error", function() {

    $("productImage").hidden = true;

});


// Check expiry dates every minute

setInterval(function() {

    if (account) {

        displayProducts();
        sendNotifications();

    }

}, 60000);