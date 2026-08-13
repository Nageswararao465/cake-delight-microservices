// =====================================================
// CONFIGURATION
// =====================================================

const API_BASE_URL = "http://localhost:30000";

const CUSTOMER_ID = "customer003";


// Loaded cakes
let allCakes = [];


// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadCakes();

        updateBasketCount();

    }
);



// =====================================================
// API HELPER
// =====================================================

async function apiRequest(
    endpoint,
    options = {}
) {

    const response =
        await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,

                headers: {

                    "Content-Type":
                        "application/json",

                    ...(options.headers || {})

                }

            }
        );


    let data;


    try {

        data =
            await response.json();

    }

    catch (error) {

        data = {

            success: false,

            message:
                "Invalid server response"

        };

    }


    if (!response.ok) {

        throw new Error(

            data.message ||

            `Request failed with status ${response.status}`

        );

    }


    return data;

}



// =====================================================
// NAVIGATION
// =====================================================

function showSection(sectionId) {


    document
        .querySelectorAll(".page-section")
        .forEach(section => {

            section.classList.remove(
                "active-section"
            );

        });


    document
        .getElementById(sectionId)
        .classList.add(
            "active-section"
        );


    document
        .querySelectorAll(".nav-btn")
        .forEach(button => {

            button.classList.remove(
                "active"
            );

        });


    if (
        sectionId ===
        "cakesSection"
    ) {

        document
            .querySelectorAll(".nav-btn")[0]
            .classList.add("active");

    }


    else if (
        sectionId ===
        "ordersSection"
    ) {

        document
            .querySelectorAll(".nav-btn")[1]
            .classList.add("active");

        loadOrders();

    }


    else if (
        sectionId ===
        "notificationsSection"
    ) {

        document
            .querySelectorAll(".nav-btn")[2]
            .classList.add("active");

        loadNotifications();

    }


    else if (
        sectionId ===
        "basketSection"
    ) {

        loadBasket();

    }

}



// =====================================================
// LOAD CAKES
// =====================================================

async function loadCakes() {


    const loading =
        document.getElementById(
            "loading"
        );


    const cakeGrid =
        document.getElementById(
            "cakeGrid"
        );


    const errorMessage =
        document.getElementById(
            "errorMessage"
        );


    loading.classList.remove(
        "hidden"
    );


    errorMessage.classList.add(
        "hidden"
    );


    cakeGrid.innerHTML = "";


    try {


        const result =
            await apiRequest(
                "/cakes"
            );


        allCakes =
            result.data ||
            result.cakes ||
            [];


        populateCategories();


        displayCakes(
            allCakes
        );


    }

    catch (error) {


        console.error(error);


        errorMessage.textContent =
            `Unable to load cakes: ${error.message}`;


        errorMessage.classList.remove(
            "hidden"
        );

    }

    finally {


        loading.classList.add(
            "hidden"
        );

    }

}



// =====================================================
// CATEGORY DROPDOWN
// =====================================================

function populateCategories() {


    const categoryFilter =
        document.getElementById(
            "categoryFilter"
        );


    const categories = [

        ...new Set(

            allCakes

                .map(
                    cake =>
                        cake.category
                )

                .filter(Boolean)

        )

    ];


    categoryFilter.innerHTML = `

        <option value="">
            All Categories
        </option>

    `;


    categories.forEach(
        category => {


            const option =
                document.createElement(
                    "option"
                );


            option.value =
                category;


            option.textContent =
                category;


            categoryFilter.appendChild(
                option
            );

        }
    );

}



// =====================================================
// DISPLAY CAKES
// =====================================================

function displayCakes(
    cakes
) {


    const cakeGrid =
        document.getElementById(
            "cakeGrid"
        );


    cakeGrid.innerHTML = "";


    if (!cakes.length) {


        cakeGrid.innerHTML = `

            <div class="loading">
                No cakes found.
            </div>

        `;


        return;

    }


    cakes.forEach(
        cake => {


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "cake-card";


            const image =
                cake.image ||
                cake.imageUrl;


            card.innerHTML = `

                ${
                    image

                    ?

                    `
                    <img
                        class="cake-image"
                        src="${image}"
                        alt="${escapeHtml(
                            cake.name ||
                            cake.cakeName ||
                            "Cake"
                        )}"
                    >
                    `

                    :

                    `
                    <div class="cake-placeholder">
                        🍰
                    </div>
                    `

                }


                <div class="cake-info">


                    <h3 class="cake-name">

                        ${escapeHtml(

                            cake.name ||

                            cake.cakeName ||

                            "Cake"

                        )}

                    </h3>


                    ${
                        cake.category

                        ?

                        `
                        <span class="cake-category">
                            ${escapeHtml(
                                cake.category
                            )}
                        </span>
                        `

                        :

                        ""
                    }


                    <p class="cake-description">

                        ${escapeHtml(

                            cake.description ||

                            "Delicious freshly prepared cake."

                        )}

                    </p>


                    <div class="cake-price">

                        ₹${formatPrice(
                            cake.price
                        )}

                    </div>


                    <div class="cake-actions">


                        <button
                            class="secondary-btn"
                            onclick="viewCakeDetails(
                                '${cake._id}'
                            )"
                        >
                            Details
                        </button>


                        <button
                            class="primary-btn"
                            onclick="addToBasket(
                                '${cake._id}'
                            )"
                        >
                            Add to Basket
                        </button>


                    </div>


                </div>

            `;


            cakeGrid.appendChild(
                card
            );

        }
    );

}



// =====================================================
// FILTER CAKES
// =====================================================

function applyCakeFilters() {


    const searchText =
        document
            .getElementById(
                "searchInput"
            )
            .value
            .toLowerCase()
            .trim();


    const category =
        document
            .getElementById(
                "categoryFilter"
            )
            .value;


    const minPrice =
        Number(
            document
                .getElementById(
                    "minPrice"
                )
                .value
        ) || 0;


    const maxPriceInput =
        document
            .getElementById(
                "maxPrice"
            )
            .value;


    const maxPrice =
        maxPriceInput === ""

        ?

        Infinity

        :

        Number(
            maxPriceInput
        );


    const filteredCakes =
        allCakes.filter(
            cake => {


                const name =
                    (
                        cake.name ||
                        cake.cakeName ||
                        ""
                    )
                    .toLowerCase();


                const cakeCategory =
                    cake.category ||
                    "";


                const price =
                    Number(
                        cake.price ||
                        0
                    );


                const matchesName =

                    !searchText ||

                    name.includes(
                        searchText
                    );


                const matchesCategory =

                    !category ||

                    cakeCategory ===
                    category;


                const matchesMinPrice =

                    price >=
                    minPrice;


                const matchesMaxPrice =

                    price <=
                    maxPrice;


                return (

                    matchesName &&

                    matchesCategory &&

                    matchesMinPrice &&

                    matchesMaxPrice

                );

            }
        );


    displayCakes(
        filteredCakes
    );

}



// =====================================================
// CLEAR FILTERS
// =====================================================

function clearCakeFilters() {


    document.getElementById(
        "searchInput"
    ).value = "";


    document.getElementById(
        "categoryFilter"
    ).value = "";


    document.getElementById(
        "minPrice"
    ).value = "";


    document.getElementById(
        "maxPrice"
    ).value = "";


    displayCakes(
        allCakes
    );

}



// =====================================================
// CAKE DETAILS
// =====================================================

async function viewCakeDetails(
    cakeId
) {


    const modal =
        document.getElementById(
            "cakeModal"
        );


    const details =
        document.getElementById(
            "cakeDetails"
        );


    modal.classList.remove(
        "hidden"
    );


    details.innerHTML = `

        <div class="loading">
            Loading cake details...
        </div>

    `;


    try {


        const result =
            await apiRequest(
                `/cakes/${cakeId}`
            );


        const cake =
            result.data;


        let averageRating =
            null;


        try {


            const ratingResult =
                await apiRequest(
                    `/ratings/cake/${cakeId}/average`
                );


            averageRating =
                ratingResult.data;


        }

        catch (ratingError) {

            console.log(
                "Rating information unavailable"
            );

        }


        details.innerHTML = `

            <h2>

                ${escapeHtml(

                    cake.name ||

                    cake.cakeName ||

                    "Cake"

                )}

            </h2>


            ${
                cake.category

                ?

                `
                <span class="cake-category">
                    ${escapeHtml(
                        cake.category
                    )}
                </span>
                `

                :

                ""
            }


            <div class="cake-price">

                ₹${formatPrice(
                    cake.price
                )}

            </div>


            <p>

                ${escapeHtml(

                    cake.description ||

                    "Delicious freshly prepared cake."

                )}

            </p>


            ${
                averageRating

                ?

                `

                <div class="stars">

                    ⭐ ${averageRating.averageRating}

                </div>


                <p>

                    ${averageRating.totalRatings}

                    review(s)

                </p>

                `

                :

                `

                <p>
                    No ratings yet.
                </p>

                `

            }


            <button
                class="primary-btn"
                onclick="addToBasket(
                    '${cake._id}'
                )"
            >
                Add to Basket
            </button>


            <hr
                style="
                    margin: 25px 0;
                    border: none;
                    border-top: 1px solid #eee;
                "
            >


            <h3>
                Customer Reviews
            </h3>


            <div id="cakeReviews">

                Loading reviews...

            </div>

        `;


        loadCakeReviews(
            cakeId
        );

    }

    catch (error) {


        details.innerHTML = `

            <div class="error-message">

                ${escapeHtml(
                    error.message
                )}

            </div>

        `;

    }

}



// =====================================================
// LOAD REVIEWS
// =====================================================

async function loadCakeReviews(
    cakeId
) {


    const container =
        document.getElementById(
            "cakeReviews"
        );


    if (!container) {

        return;

    }


    try {


        const result =
            await apiRequest(
                `/ratings/cake/${cakeId}`
            );


        const ratings =
            result.data ||
            [];


        if (!ratings.length) {


            container.innerHTML = `

                <p>
                    No reviews yet.
                </p>

            `;


            return;

        }


        container.innerHTML =

            ratings.map(
                rating => `

                    <div class="review">


                        <div class="stars">

                            ${getStars(
                                rating.rating
                            )}

                        </div>


                        <p>

                            ${escapeHtml(

                                rating.review ||

                                "No review text"

                            )}

                        </p>


                        <small>

                            Customer:

                            ${escapeHtml(

                                rating.customerId ||

                                "Customer"

                            )}

                        </small>


                    </div>

                `
            ).join("");

    }

    catch (error) {


        container.innerHTML = `

            <p>
                Unable to load reviews.
            </p>

        `;

    }

}



// =====================================================
// CLOSE CAKE MODAL
// =====================================================

function closeCakeModal() {


    document
        .getElementById(
            "cakeModal"
        )
        .classList.add(
            "hidden"
        );

}



// =====================================================
// ADD TO BASKET
// =====================================================

async function addToBasket(
    cakeId
) {


    try {


        await apiRequest(

            "/basket/items",

            {

                method: "POST",

                headers: {

                    "x-customer-id":
                        CUSTOMER_ID

                },

                body: JSON.stringify({

                    cakeId:
                        cakeId,

                    quantity:
                        1

                })

            }

        );


        showToast(
            "Cake added to basket successfully!"
        );


        await updateBasketCount();

    }

    catch (error) {


        console.error(
            error
        );


        showToast(

            `Unable to add cake: ${error.message}`

        );

    }

}



// =====================================================
// LOAD BASKET
// =====================================================

async function loadBasket() {


    const container =
        document.getElementById(
            "basketContent"
        );


    container.innerHTML = `

        <div class="loading">
            Loading basket...
        </div>

    `;


    try {


        const result =
            await apiRequest(

                "/basket/",

                {

                    headers: {

                        "x-customer-id":
                            CUSTOMER_ID

                    }

                }

            );


        const basket =
            result.data;


        displayBasket(
            basket
        );

    }

    catch (error) {


        container.innerHTML = `

            <div class="error-message">

                Unable to load basket:

                ${escapeHtml(
                    error.message
                )}

            </div>

        `;

    }

}



// =====================================================
// DISPLAY BASKET
// =====================================================

function displayBasket(
    basket
) {


    const container =
        document.getElementById(
            "basketContent"
        );


    if (!basket) {


        container.innerHTML = `

            <div class="loading">
                Your basket is empty.
            </div>

        `;


        return;

    }


    const items =
        basket.items ||
        [];


    if (!items.length) {


        container.innerHTML = `

            <div class="loading">
                Your basket is empty.
            </div>

        `;


        updateBasketCount();


        return;

    }


    let total = 0;


    let html = "";


    items.forEach(
        item => {


            const price =
                Number(
                    item.price ||
                    0
                );


            const quantity =
                Number(
                    item.quantity ||
                    1
                );


            const itemTotal =
                price *
                quantity;


            total +=
                itemTotal;


            html += `

                <div class="basket-card">


                    <div class="basket-details">


                        <div class="basket-name">

                            ${escapeHtml(

                                item.name ||

                                item.cakeName ||

                                "Cake"

                            )}

                        </div>


                        <div class="basket-price">

                            ₹${formatPrice(
                                price
                            )}

                        </div>


                    </div>


                    <div class="quantity-controls">


                        <button
                            onclick="updateQuantity(
                                '${item.cakeId}',
                                ${quantity - 1}
                            )"
                        >
                            −
                        </button>


                        <strong>
                            ${quantity}
                        </strong>


                        <button
                            onclick="updateQuantity(
                                '${item.cakeId}',
                                ${quantity + 1}
                            )"
                        >
                            +
                        </button>


                    </div>


                    <strong>

                        ₹${formatPrice(
                            itemTotal
                        )}

                    </strong>


                    <button
                        class="danger-btn"
                        onclick="removeFromBasket(
                            '${item.cakeId}'
                        )"
                    >
                        Remove
                    </button>


                </div>

            `;

        }
    );


    html += `

        <div class="checkout-area">


            <div class="basket-total">

                Total:
                ₹${formatPrice(
                    total
                )}

            </div>


            <button
                class="primary-btn"
                onclick="checkout()"
                style="
                    width:100%;
                    margin-top:15px;
                "
            >
                Proceed to Checkout
            </button>


        </div>

    `;


    container.innerHTML =
        html;


    updateBasketCount();

}



// =====================================================
// UPDATE QUANTITY
// =====================================================

async function updateQuantity(
    cakeId,
    quantity
) {


    if (quantity <= 0) {


        await removeFromBasket(
            cakeId
        );


        return;

    }


    try {


        await apiRequest(

            `/basket/items/${cakeId}`,

            {

                method: "PUT",

                headers: {

                    "x-customer-id":
                        CUSTOMER_ID

                },

                body: JSON.stringify({

                    quantity:
                        quantity

                })

            }

        );


        showToast(
            "Basket updated"
        );


        await loadBasket();

    }

    catch (error) {


        showToast(

            `Unable to update basket: ${error.message}`

        );

    }

}



// =====================================================
// REMOVE FROM BASKET
// =====================================================

async function removeFromBasket(
    cakeId
) {


    try {


        await apiRequest(

            `/basket/items/${cakeId}`,

            {

                method: "DELETE",

                headers: {

                    "x-customer-id":
                        CUSTOMER_ID

                }

            }

        );


        showToast(
            "Item removed from basket"
        );


        await loadBasket();

    }

    catch (error) {


        showToast(

            `Unable to remove item: ${error.message}`

        );

    }

}



// =====================================================
// BASKET COUNT
// =====================================================

async function updateBasketCount() {


    try {


        const result =
            await apiRequest(

                "/basket/",

                {

                    headers: {

                        "x-customer-id":
                            CUSTOMER_ID

                    }

                }

            );


        const basket =
            result.data;


        const items =
            basket?.items ||
            [];


        const count =
            items.reduce(

                (total, item) =>

                    total +
                    Number(
                        item.quantity ||
                        0
                    ),

                0

            );


        document
            .getElementById(
                "basketCount"
            )
            .textContent =
                count;

    }

    catch (error) {

        console.log(
            "Unable to update basket count"
        );

    }

}



// =====================================================
// CHECKOUT
// =====================================================

async function checkout() {


    if (

        !confirm(
            "Are you sure you want to place this order?"
        )

    ) {

        return;

    }


    try {


        const result =
            await apiRequest(

                "/order/checkout",

                {

                    method: "POST",

                    headers: {

                        "x-customer-id":
                            CUSTOMER_ID

                    }

                }

            );


        console.log(
            "Created order:",
            result.data
        );


        showToast(
            "Order placed successfully! 🎉"
        );


        await updateBasketCount();


        showSection(
            "ordersSection"
        );


        await loadOrders();

    }

    catch (error) {


        console.error(
            error
        );


        showToast(

            `Checkout failed: ${error.message}`

        );

    }

}



// =====================================================
// LOAD ORDERS
// =====================================================

async function loadOrders() {


    const container =
        document.getElementById(
            "ordersContent"
        );


    container.innerHTML = `

        <div class="loading">
            Loading orders...
        </div>

    `;


    try {


        const result =
            await apiRequest(

                "/order/",

                {

                    headers: {

                        "x-customer-id":
                            CUSTOMER_ID

                    }

                }

            );


        const orders =
            result.data ||
            [];


        displayOrders(
            orders
        );

    }

    catch (error) {


        console.error(
            error
        );


        container.innerHTML = `

            <div class="error-message">

                Unable to load orders:

                ${escapeHtml(
                    error.message
                )}

            </div>

        `;

    }

}



// =====================================================
// DISPLAY ORDERS
// =====================================================

function displayOrders(
    orders
) {


    const container =
        document.getElementById(
            "ordersContent"
        );


    if (!orders.length) {


        container.innerHTML = `

            <div class="loading">

                You don't have any
                orders yet.

            </div>

        `;


        return;

    }


    container.innerHTML = "";


    orders.forEach(
        order => {


            const orderCard =
                document.createElement(
                    "div"
                );


            orderCard.className =
                "order-card";


            const orderNumber =
                order.orderNumber ||
                order._id ||
                "Order";


            const status =
                order.status ||
                "CONFIRMED";


            const items =
                order.items ||
                [];


            let itemsHtml = "";


            items.forEach(
                item => {


                    /*
                     * Different projects sometimes
                     * use cakeId, productId or cake._id.
                     *
                     * We support the common forms
                     * without changing your backend.
                     */

                    const cakeId =
                        getCakeIdFromOrderItem(
                            item
                        );


                    const cakeName =
                        item.name ||
                        item.cakeName ||
                        item.cake?.name ||
                        "Purchased Cake";


                    const quantity =
                        item.quantity ||
                        1;


                    const reviewButton =

                        cakeId

                        ?

                        `

                        <button
                            class="primary-btn"
                            onclick="openReviewModal(
                                '${cakeId}',
                                '${escapeHtml(
                                    cakeName
                                )}'
                            )"
                        >
                            ⭐ Review Cake
                        </button>

                        `

                        :

                        "";


                    itemsHtml += `

                        <div class="order-item">


                            <div
                                class="order-item-details"
                            >

                                <div
                                    class="order-item-name"
                                >

                                    ${escapeHtml(
                                        cakeName
                                    )}

                                </div>


                                <div
                                    class="order-item-quantity"
                                >

                                    Quantity:
                                    ${quantity}

                                </div>

                            </div>


                            ${
                                reviewButton
                            }


                        </div>

                    `;

                }
            );


            orderCard.innerHTML = `

                <div class="order-header">


                    <span class="order-number">

                        ${escapeHtml(
                            orderNumber
                        )}

                    </span>


                    <span class="order-status">

                        ${escapeHtml(
                            status
                        )}

                    </span>


                </div>


                ${
                    itemsHtml ||

                    `
                    <div class="order-item">

                        Order items unavailable

                    </div>
                    `
                }


                <div class="order-total">

                    Total:

                    ₹${formatPrice(

                        order.totalAmount ||

                        order.total ||

                        0

                    )}

                </div>

            `;


            container.appendChild(
                orderCard
            );

        }
    );

}



// =====================================================
// GET CAKE ID FROM ORDER ITEM
// =====================================================

function getCakeIdFromOrderItem(
    item
) {


    return (

        item.cakeId ||

        item.cakeID ||

        item.productId ||

        item.productID ||

        item.cake?._id ||

        item.product?._id ||

        null

    );

}



// =====================================================
// OPEN REVIEW MODAL
// =====================================================

function openReviewModal(
    cakeId,
    cakeName
) {


    const modal =
        document.getElementById(
            "reviewModal"
        );


    const content =
        document.getElementById(
            "reviewModalContent"
        );


    modal.classList.remove(
        "hidden"
    );


    content.innerHTML = `

        <h2>

            ⭐ Review

            ${escapeHtml(
                cakeName
            )}

        </h2>


        <p
            style="
                color:#777;
                margin-top:8px;
            "
        >

            You purchased this cake.
            Share your experience.

        </p>


        <div class="review-form">


            <label
                for="reviewRating"
            >
                Rating
            </label>


            <select
                id="reviewRating"
            >

                <option value="5">
                    ⭐⭐⭐⭐⭐ 5 - Excellent
                </option>

                <option value="4">
                    ⭐⭐⭐⭐ 4 - Very Good
                </option>

                <option value="3">
                    ⭐⭐⭐ 3 - Good
                </option>

                <option value="2">
                    ⭐⭐ 2 - Average
                </option>

                <option value="1">
                    ⭐ 1 - Poor
                </option>

            </select>


            <label
                for="reviewText"
            >
                Review
            </label>


            <textarea
                id="reviewText"
                rows="5"
                placeholder="Write your review..."
            ></textarea>


            <button
                class="primary-btn"
                onclick="submitReview(
                    '${cakeId}'
                )"
            >
                Submit Review
            </button>


        </div>

    `;

}



// =====================================================
// SUBMIT REVIEW
// =====================================================

async function submitReview(
    cakeId
) {


    const rating =
        Number(

            document
                .getElementById(
                    "reviewRating"
                )
                .value

        );


    const review =
        document
            .getElementById(
                "reviewText"
            )
            .value
            .trim();


    if (!rating) {


        showToast(
            "Please select a rating."
        );


        return;

    }


    if (!review) {


        showToast(
            "Please enter a review."
        );


        return;

    }


    try {


        const result =
            await apiRequest(

                "/ratings",

                {

                    method: "POST",

                    body: JSON.stringify({

                        cakeId:
                            cakeId,

                        customerId:
                            CUSTOMER_ID,

                        rating:
                            rating,

                        review:
                            review

                    })

                }

            );


        console.log(
            "Rating created:",
            result
        );


        showToast(
            "Review submitted successfully! ⭐"
        );


        closeReviewModal();


        /*
         * Refresh orders.
         * The user remains on My Orders.
         */

        await loadOrders();


    }

    catch (error) {


        console.error(
            "Submit review error:",
            error
        );


        showToast(

            `Unable to submit review: ${error.message}`

        );

    }

}



// =====================================================
// CLOSE REVIEW MODAL
// =====================================================

function closeReviewModal() {


    document
        .getElementById(
            "reviewModal"
        )
        .classList.add(
            "hidden"
        );

}



// =====================================================
// NOTIFICATIONS
// =====================================================

async function loadNotifications() {


    const container =
        document.getElementById(
            "notificationsContent"
        );


    container.innerHTML = `

        <div class="loading">

            Loading notifications...

        </div>

    `;


    try {


        const result =
            await apiRequest(

                `/notifications/customer/${CUSTOMER_ID}`

            );


        const notifications =
            result.data ||
            [];


        displayNotifications(
            notifications
        );

    }

    catch (error) {


        console.error(
            error
        );


        container.innerHTML = `

            <div class="error-message">

                Unable to load notifications:

                ${escapeHtml(
                    error.message
                )}

            </div>

        `;

    }

}



// =====================================================
// DISPLAY NOTIFICATIONS
// =====================================================

function displayNotifications(
    notifications
) {


    const container =
        document.getElementById(
            "notificationsContent"
        );


    if (!notifications.length) {


        container.innerHTML = `

            <div class="loading">

                No notifications found.

            </div>

        `;


        return;

    }


    container.innerHTML =

        notifications.map(

            notification => `

                <div
                    class="notification-card"
                >


                    <div
                        class="notification-message"
                    >

                        🔔

                        ${escapeHtml(

                            notification.message ||

                            "You have a new notification."

                        )}

                    </div>


                    <div
                        class="notification-meta"
                    >

                        Status:

                        ${escapeHtml(

                            notification.status ||

                            "SENT"

                        )}


                        <br>


                        ${
                            notification.createdAt

                            ?

                            new Date(
                                notification.createdAt
                            )
                            .toLocaleString()

                            :

                            ""
                        }

                    </div>


                </div>

            `

        ).join("");

}



// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function formatPrice(
    price
) {


    return Number(
        price || 0
    ).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,

            maximumFractionDigits: 2
        }
    );

}



function getStars(
    rating
) {


    return "⭐".repeat(

        Math.round(
            Number(
                rating || 0
            )
        )

    );

}



function escapeHtml(
    value
) {


    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }


    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}



function showToast(
    message
) {


    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        3000
    );

}