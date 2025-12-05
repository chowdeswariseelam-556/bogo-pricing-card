const optionsData = [
    {
        units: 1,
        title: '1 Unit',
        price: 10,
        originalPrice: 24,
        discount: '10% Off',
        subtitle: 'Standard Price',
        isPopular: false,
        hasSelectors: true
    },
    {
        units: 2,
        title: '2 Unit',
        price: 18,
        originalPrice: 24,
        discount: '20% Off',
        subtitle: '',
        isPopular: true,
        hasSelectors: true
    },
    {
        units: 3,
        title: '3 Unit',
        price: 24,
        originalPrice: 24,
        discount: '30% Off',
        subtitle: '',
        isPopular: false,
        hasSelectors: true
    }
];

let selectedOptionIndex = 1; // Default: 2 Unit (Most Popular)

const pricingContainer = document.getElementById('pricingContainer');
const totalAmount = document.getElementById('totalAmount');
const addToCartBtn = document.getElementById('addToCartBtn');

function renderPricingOptions() {
    pricingContainer.innerHTML = optionsData
        .map((option, index) => {
            const isSelected = index === selectedOptionIndex;
            return createOptionElement(option, index, isSelected);
        })
        .join('');

    attachEventListeners();
}

/**
 * Create individual option element HTML
 */
function createOptionElement(option, index, isSelected) {
    const selectorHtml = option.hasSelectors 
        ? createSelectors(option.units) 
        : '';

    return `
        <div class="option ${isSelected ? 'selected' : ''}" data-index="${index}">
            <div class="radio-wrapper">
                <div class="radio"></div>
                <div class="option-main">
                    <div class="option-left">
                        <div class="option-header">
                            <span class="option-title">${option.title}</span>
                            <span class="discount-badge">${option.discount}</span>
                        </div>
                        ${option.subtitle ? `<div class="option-subtitle">${option.subtitle}</div>` : ''}
                        <div class="selectors-container">
                            ${selectorHtml}
                        </div>
                    </div>
                    <div class="price-wrapper">
                        <span class="price">$${option.price}.00 USD</span>
                        <span class="price-original">$${option.originalPrice}.00 USD</span>
                    </div>
                </div>
            </div>
            ${option.isPopular ? '<div class="popular-badge">MOST POPULAR</div>' : ''}
        </div>
    `;
}

/**
 * Create selector fields with conditional labels
 */
function createSelectors(units) {
    let html = '<div class="selectors-grid">';

    for (let i = 1; i <= units; i++) {
        // Logic: Add a specific class to distinguish the first row from others
        const rowClass = i === 1 ? 'is-first-row' : 'is-following-row';
        
        // Logic: Only generate HTML for labels if it is the first row
        const sizeLabel = i === 1 ? '<label class="selector-label">Size</label>' : '';
        const colorLabel = i === 1 ? '<label class="selector-label">Colour</label>' : '';

        html += `
            <div class="selector-row-full ${rowClass}">
                <div class="selector-row">
                    <span class="selector-index">#${i}</span>
                    ${sizeLabel}
                    <select class="selector">
                        <option>S</option>
                        <option>M</option>
                        <option>L</option>
                        <option>XL</option>
                        <option>XXL</option>
                    </select>
                </div>
                <div class="selector-row">
                    ${colorLabel}
                    <select class="selector">
                        <option>Black</option>
                        <option>White</option>
                        <option>Red</option>
                        <option>Blue</option>
                        <option>Green</option>
                        <option>Yellow</option>
                        <option>Purple</option>
                        <option>Orange</option>
                        <option>Pink</option>
                        <option>Gray</option>
                    </select>
                </div>
            </div>
        `;
    }

    html += '</div>';
    return html;
}

function attachEventListeners() {
    const optionElements = document.querySelectorAll('.option');
    
    optionElements.forEach((element, index) => {
        element.addEventListener('click', (e) => {
            // Only trigger if clicking on the option itself, not on a form element
            if (e.target.tagName !== 'SELECT' && e.target.tagName !== 'OPTION') {
                handleOptionClick(index);
            }
        });
    });

    // Stop dropdown clicks from bubbling to parent option
    const selectors = document.querySelectorAll('.selector');
    selectors.forEach(selector => {
        selector.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });
}

function handleOptionClick(index) {
    selectedOptionIndex = index;
    renderPricingOptions();
    updateTotal();
}

function updateTotal() {
    const selectedOption = optionsData[selectedOptionIndex];
    totalAmount.textContent = `$${selectedOption.price}.00 USD`;
}

function handleAddToCart() {
    const selectedOption = optionsData[selectedOptionIndex];
    const message = `Added to cart: ${selectedOption.title} - $${selectedOption.price}.00 USD`;
    alert(message);
}

addToCartBtn.addEventListener('click', handleAddToCart);

function initializeApp() {
    renderPricingOptions();
    updateTotal();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);