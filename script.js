// Application State
let currentState = {
    selectedLanguage: 'English',
    selectedFestival: null,
    ingredients: '',
    currentRecipe: null,
    currentStep: 0,
    ratings: JSON.parse(localStorage.getItem('recipeRatings') || '{}')
};

// Global data variables (loaded from JSON)
let FESTIVAL_RECIPES = {};
let FESTIVAL_DATES = {};
let RECIPE_DETAILS = {};
let RECIPE_VIDEOS = {};
let LANGUAGES = [];
let TRANSLATIONS = {};

// Common ingredients for suggestions
const commonIngredients = [
    'rice', 'dal', 'flour', 'milk', 'sugar', 'ghee', 'coconut', 'jaggery',
    'cardamom', 'cumin', 'turmeric', 'ginger', 'garlic', 'onion', 'tomato',
    'potato', 'chickpea', 'lentil', 'wheat', 'semolina', 'yogurt', 'butter'
];

// Load recipe data from JSON
async function loadRecipeData() {
    try {
        const response = await fetch('data/recipes.json');
        const data = await response.json();
        
        FESTIVAL_RECIPES = data.festivalRecipes;
        FESTIVAL_DATES = data.festivalDates;
        RECIPE_DETAILS = data.recipeDetails;
        RECIPE_VIDEOS = data.recipeVideos;
        LANGUAGES = data.languages;
        TRANSLATIONS = data.translations;
        
        initializeApp();
    } catch (error) {
        console.error('Error loading recipe data:', error);
        alert('Failed to load recipe data. Please refresh the page.');
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    loadRecipeData();
});

function initializeApp() {
    populateLanguageSelect();
    populateFestivalSelect();
    setupEventListeners();
    updateCountdown();
    showQuickRecipes();
    animateContainer();
}

function populateLanguageSelect() {
    const select = document.getElementById('language');
    LANGUAGES.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang;
        option.textContent = lang;
        if (lang === 'English') option.selected = true;
        select.appendChild(option);
    });
}

function populateFestivalSelect() {
    const select = document.getElementById('festival');
    Object.keys(FESTIVAL_RECIPES).sort().forEach(fest => {
        const option = document.createElement('option');
        option.value = fest;
        option.textContent = fest;
        select.appendChild(option);
    });
}

function setupEventListeners() {
    // Form submission
    document.getElementById('main-form').addEventListener('submit', handleSearch);
    
    // Festival selection
    document.getElementById('festival').addEventListener('change', function() {
        currentState.selectedFestival = this.value;
        updateCountdown();
        showQuickRecipes();
    });
    
    // Language selection
    document.getElementById('language').addEventListener('change', function() {
        currentState.selectedLanguage = this.value;
    });
    
    // Ingredient suggestions
    document.getElementById('ingredients').addEventListener('input', handleIngredientInput);
}

function updateCountdown() {
    const fest = currentState.selectedFestival;
    const countdown = document.getElementById('countdown');
    
    if (!fest || !FESTIVAL_DATES[fest]) {
        countdown.style.display = 'none';
        return;
    }
    
    const target = new Date(FESTIVAL_DATES[fest] + 'T00:00:00');
    const now = new Date();
    const ms = target - now;
    const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
    
    if (isNaN(days)) {
        countdown.style.display = 'none';
        return;
    }
    
    const t = TRANSLATIONS[currentState.selectedLanguage] || TRANSLATIONS['English'];
    countdown.innerHTML = `<i class="fas fa-clock"></i> ${days} ${t.days_left_for} ${fest}`;
    countdown.style.display = 'block';
}

function showQuickRecipes() {
    const fest = currentState.selectedFestival;
    const quickRecipesDiv = document.getElementById('quick-recipes');
    const quickRecipeGrid = document.getElementById('quick-recipe-grid');
    
    if (!fest || !FESTIVAL_RECIPES[fest]) {
        quickRecipesDiv.style.display = 'none';
        return;
    }
    
    const recipes = FESTIVAL_RECIPES[fest];
    quickRecipeGrid.innerHTML = '';
    
    recipes.slice(0, 4).forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'quick-recipe-card';
        recipeCard.innerHTML = `
            <h4>${recipe}</h4>
            <button onclick="searchForRecipe('${recipe}')" class="quick-recipe-btn">
                <i class="fas fa-utensils"></i> View Recipe
            </button>
        `;
        quickRecipeGrid.appendChild(recipeCard);
    });
    
    quickRecipesDiv.style.display = 'block';
}

function handleIngredientInput(e) {
    const value = e.target.value.toLowerCase();
    const suggestions = document.getElementById('ingredient-suggestions');
    
    if (value.length < 2) {
        suggestions.innerHTML = '';
        return;
    }
    
    const matches = commonIngredients.filter(ing => 
        ing.toLowerCase().includes(value) && ing.toLowerCase() !== value
    ).slice(0, 5);
    
    if (matches.length > 0) {
        suggestions.innerHTML = matches.map(ing => 
            `<span class="ingredient-suggestion" onclick="addIngredient('${ing}')">${ing}</span>`
        ).join('');
    } else {
        suggestions.innerHTML = '';
    }
}

function addIngredient(ingredient) {
    const input = document.getElementById('ingredients');
    const current = input.value;
    const ingredients = current ? current.split(',').map(i => i.trim()) : [];
    
    if (!ingredients.includes(ingredient)) {
        ingredients.push(ingredient);
        input.value = ingredients.join(', ');
    }
    
    document.getElementById('ingredient-suggestions').innerHTML = '';
}

function searchForRecipe(recipeName) {
    document.getElementById('ingredients').value = recipeName;
    document.getElementById('main-form').dispatchEvent(new Event('submit'));
}

function handleSearch(e) {
    e.preventDefault();
    
    const language = document.getElementById('language').value;
    const festival = document.getElementById('festival').value;
    const ingredients = document.getElementById('ingredients').value;
    
    currentState.selectedLanguage = language;
    currentState.selectedFestival = festival;
    currentState.ingredients = ingredients;
    
    const tokens = parseIngredientInput(ingredients);
    const results = [];
    const mealdbResults = [];
    
    // Get festival recipes
    if (festival && FESTIVAL_RECIPES[festival]) {
        FESTIVAL_RECIPES[festival].forEach(dishId => {
            const recipe = getRecipeForLanguage(dishId, language);
            if (recipeMatchesIngredients(recipe, tokens)) {
                const avgRating = getAverageRating(dishId);
                results.push({
                    ...recipe,
                    id: dishId,
                    avgRating: avgRating
                });
            }
        });
    }
    
    // Search TheMealDB if ingredients provided
    if (tokens.length > 0) {
        searchMealdbByIngredients(tokens).then(mealdb => {
            mealdbResults.push(...mealdb);
            displayResults(results, mealdbResults, festival, language);
        }).catch(err => {
            console.error('TheMealDB error:', err);
            displayResults(results, [], festival, language);
        });
    } else {
        displayResults(results, [], festival, language);
    }
}

function getRecipeForLanguage(dishId, language) {
    const base = RECIPE_DETAILS[dishId] || {};
    const video = RECIPE_VIDEOS[dishId];
    
    let videoEmbedUrl = null;
    let videoPage = null;
    
    if (video) {
        videoEmbedUrl = toEmbedUrl(video);
        videoPage = video;
    } else {
        const query = encodeURIComponent(`${dishId} recipe`);
        videoEmbedUrl = `https://www.youtube.com/embed?listType=search&list=${query}`;
        videoPage = `https://www.youtube.com/results?search_query=${query}`;
    }
    
    return {
        id: dishId,
        name: dishId,
        ingredients: base.ingredients || [],
        steps: base.steps || [],
        video: videoEmbedUrl,
        videoPage: videoPage
    };
}

async function searchMealdbByIngredients(ingredients) {
    const MEALDB_BASE_URL = "https://www.themealdb.com/api/json/v1/1";
    const recipes = [];
    const seenIds = new Set();
    
    try {
        for (const ingredient of ingredients) {
            if (!ingredient.trim()) continue;
            
            const url = `${MEALDB_BASE_URL}/filter.php?i=${encodeURIComponent(ingredient.trim())}`;
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.meals) {
                for (const meal of data.meals.slice(0, 3)) {
                    if (seenIds.has(meal.idMeal)) continue;
                    seenIds.add(meal.idMeal);
                    
                    const detailUrl = `${MEALDB_BASE_URL}/lookup.php?i=${meal.idMeal}`;
                    const detailResponse = await fetch(detailUrl);
                    const detailData = await detailResponse.json();
                    
                    if (detailData.meals && detailData.meals[0]) {
                        recipes.push(formatMealdbRecipe(detailData.meals[0]));
                    }
                }
            }
            
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        return recipes.slice(0, 10);
    } catch (error) {
        console.error('TheMealDB API Error:', error);
        return [];
    }
}

function formatMealdbRecipe(mealData) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = mealData[`strIngredient${i}`]?.trim();
        const measure = mealData[`strMeasure${i}`]?.trim();
        
        if (ingredient) {
            if (measure) {
                ingredients.push(`${measure} ${ingredient}`);
            } else {
                ingredients.push(ingredient);
            }
        }
    }
    
    const instructions = mealData.strInstructions?.split('\r\n')
        .map(step => step.trim())
        .filter(step => step) || [];
    
    return {
        id: `mealdb_${mealData.idMeal}`,
        name: mealData.strMeal,
        ingredients: ingredients,
        steps: instructions,
        video: null,
        videoPage: null,
        source: 'TheMealDB',
        category: mealData.strCategory || '',
        area: mealData.strArea || '',
        image: mealData.strMealThumb || '',
        tags: mealData.strTags ? mealData.strTags.split(',').map(t => t.trim()) : []
    };
}

function displayResults(results, mealdbResults, festival, language) {
    const t = TRANSLATIONS[language] || TRANSLATIONS['English'];
    const container = document.getElementById('results-container');
    const title = document.getElementById('results-title');
    
    title.textContent = festival ? `${t.results_for} ${festival}` : t.results_for;
    container.innerHTML = '';
    
    // Festival recipes
    if (results.length > 0) {
        const section = document.createElement('div');
        section.className = 'recipes-section';
        section.innerHTML = `<h3><i class="fas fa-star"></i> ${t.recommended_for} ${festival || ''}</h3>`;
        
        const grid = document.createElement('div');
        grid.className = 'recipe-grid';
        
        results.forEach(recipe => {
            grid.appendChild(createRecipeCard(recipe, festival, language));
        });
        
        section.appendChild(grid);
        container.appendChild(section);
    }
    
    // TheMealDB recipes
    if (mealdbResults.length > 0) {
        const section = document.createElement('div');
        section.className = 'recipes-section mealdb-section';
        section.innerHTML = `<h3><i class="fas fa-globe"></i> International Recipes from TheMealDB</h3>`;
        
        const grid = document.createElement('div');
        grid.className = 'recipe-grid';
        
        mealdbResults.forEach(recipe => {
            grid.appendChild(createRecipeCard(recipe, null, language));
        });
        
        section.appendChild(grid);
        container.appendChild(section);
    }
    
    // No results
    if (results.length === 0 && mealdbResults.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No recipes found</h3>
                <p>${t.no_matches}</p>
                <p>Try different ingredients or select a different festival!</p>
            </div>
        `;
    }
    
    showPage('results-page');
    
    // Animate cards
    setTimeout(() => {
        const cards = container.querySelectorAll('.recipe-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

function createRecipeCard(recipe, festival, language) {
    const t = TRANSLATIONS[language] || TRANSLATIONS['English'];
    const card = document.createElement('div');
    card.className = 'recipe-card';
    if (festival) card.classList.add('festival-recipe');
    if (recipe.source === 'TheMealDB') card.classList.add('mealdb-recipe');
    
    let badges = '';
    if (festival) {
        badges = `<span class="recipe-badge festival-badge">${festival}</span>`;
    }
    if (recipe.source === 'TheMealDB') {
        badges += `<span class="recipe-badge mealdb-badge">TheMealDB</span>`;
        if (recipe.category) {
            badges += `<span class="recipe-badge category-badge">${recipe.category}</span>`;
        }
        if (recipe.area) {
            badges += `<span class="recipe-badge area-badge">${recipe.area}</span>`;
        }
    }
    
    let imageHtml = '';
    if (recipe.image) {
        imageHtml = `
            <div class="recipe-image">
                <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
            </div>
        `;
    }
    
    let videoHtml = '';
    if (recipe.video) {
        videoHtml = `
            <div class="video-container">
                <iframe src="${recipe.video}" frameborder="0" allowfullscreen></iframe>
            </div>
        `;
    }
    
    const ingredientsHtml = recipe.ingredients.map(ing => 
        `<li>${ing}</li>`
    ).join('');
    
    const stepsHtml = recipe.steps.map((step, idx) => 
        `<li>${step}</li>`
    ).join('');
    
    const avgRating = recipe.avgRating || getAverageRating(recipe.id);
    const ratingHtml = avgRating ? 
        `<span class="rating-display">${t.average_rating} ${avgRating} / 5</span>` :
        `<span class="no-rating">${t.no_ratings}</span>`;
    
    card.innerHTML = `
        <div class="recipe-header">
            <h4>${recipe.name}</h4>
            <div class="recipe-badges">${badges}</div>
        </div>
        ${imageHtml}
        ${videoHtml}
        <div class="ingredients-section">
            <h5><i class="fas fa-list"></i> ${t.ingredients}:</h5>
            <ul class="ingredients-list">${ingredientsHtml}</ul>
        </div>
        <div class="steps-section">
            <h5><i class="fas fa-clipboard-list"></i> ${t.steps}:</h5>
            <ol class="steps-list">${stepsHtml}</ol>
        </div>
        ${recipe.tags ? `
            <div class="tags-section">
                <h6><i class="fas fa-tags"></i> Tags:</h6>
                <div class="tags">
                    ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        ` : ''}
        <div class="recipe-actions">
            ${festival ? `
                <button onclick="startCooking('${recipe.id}', '${festival}', '${language}')" class="cook-btn">
                    <i class="fas fa-utensils"></i> ${t.cook_now}
                </button>
            ` : ''}
            ${recipe.videoPage ? `
                <a href="${recipe.videoPage}" target="_blank" class="video-btn">
                    <i class="fab fa-youtube"></i> ${t.watch_on_youtube}
                </a>
            ` : ''}
        </div>
        <div class="rating-form">
            <div class="rating-section">
                <label>${t.rate_this}</label>
                <select class="rating-select" onchange="submitRating('${recipe.id}', this.value)">
                    <option value="">Select rating</option>
                    <option value="1">⭐ 1</option>
                    <option value="2">⭐⭐ 2</option>
                    <option value="3">⭐⭐⭐ 3</option>
                    <option value="4">⭐⭐⭐⭐ 4</option>
                    <option value="5">⭐⭐⭐⭐⭐ 5</option>
                </select>
            </div>
            <div class="current-rating">
                ${ratingHtml}
            </div>
        </div>
    `;
    
    return card;
}

function startCooking(recipeId, festival, language) {
    currentState.currentRecipe = {
        id: recipeId,
        festival: festival,
        language: language
    };
    currentState.currentStep = 1;
    showStepsPage();
}

function showStepsPage() {
    const recipe = getRecipeForLanguage(
        currentState.currentRecipe.id,
        currentState.currentRecipe.language
    );
    const steps = recipe.steps || [];
    const total = steps.length;
    const stepId = currentState.currentStep;
    const finished = stepId > total;
    const currentStep = finished ? null : steps[stepId - 1];
    
    const t = TRANSLATIONS[currentState.currentRecipe.language] || TRANSLATIONS['English'];
    const title = document.getElementById('steps-title');
    const container = document.getElementById('steps-container');
    
    title.textContent = recipe.name;
    container.innerHTML = '';
    
    if (recipe.video) {
        container.innerHTML += `
            <div class="video-container">
                <iframe src="${recipe.video}" frameborder="0" allowfullscreen></iframe>
            </div>
        `;
    }
    
    if (finished) {
        container.innerHTML += `
            <div class="step-content">
                <p class="finished-message">✅ ${t.finished}</p>
            </div>
        `;
    } else if (currentStep) {
        const stepLabel = t.step_of.replace('{current}', stepId).replace('{total}', total);
        const nextUrl = stepId < total ? `javascript:nextStep()` : null;
        
        container.innerHTML += `
            <div class="step-content">
                <p class="step-label"><strong>${stepLabel}</strong></p>
                <p class="step-text">${currentStep}</p>
                ${nextUrl ? `
                    <button onclick="nextStep()" class="cook-btn">
                        ${t.next_step}
                    </button>
                ` : ''}
            </div>
        `;
    }
    
    showPage('steps-page');
}

function nextStep() {
    currentState.currentStep++;
    showStepsPage();
}

function submitRating(recipeId, ratingValue) {
    if (!ratingValue) return;
    
    const rating = parseInt(ratingValue);
    if (rating < 1 || rating > 5) return;
    
    if (!currentState.ratings[recipeId]) {
        currentState.ratings[recipeId] = [];
    }
    currentState.ratings[recipeId].push(rating);
    
    localStorage.setItem('recipeRatings', JSON.stringify(currentState.ratings));
    
    showNotification('Rating submitted!', 'success');
    
    // Refresh results to show updated rating
    if (document.getElementById('results-page').classList.contains('active')) {
        handleSearch(new Event('submit'));
    }
}

function getAverageRating(recipeId) {
    const ratings = currentState.ratings[recipeId];
    if (!ratings || ratings.length === 0) return null;
    const sum = ratings.reduce((a, b) => a + b, 0);
    return Math.round((sum / ratings.length) * 100) / 100;
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transition = 'all 0.3s ease';
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function animateContainer() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
}

// Helper functions
function toEmbedUrl(url) {
    if (!url) return null;
    if (url.includes("youtube.com/watch?v=")) {
        const videoId = url.split("watch?v=")[1].split("&")[0];
        return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1].split("?")[0];
        return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
}

function parseIngredientInput(raw) {
    if (!raw) return [];
    return raw.split(',').map(part => part.trim().toLowerCase()).filter(part => part);
}

function recipeMatchesIngredients(recipe, tokens) {
    if (!tokens || tokens.length === 0) return true;
    
    const ingredientsText = recipe.ingredients.join(" ").toLowerCase();
    let matches = 0;
    for (const token of tokens) {
        if (ingredientsText.includes(token)) {
            matches++;
        }
    }
    
    return tokens.length > 1 ? matches >= Math.max(1, tokens.length * 0.5) : matches > 0;
}

