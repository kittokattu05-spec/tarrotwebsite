// Tarot Card Draw Application
// This script handles the random selection and display of tarot cards

// Define the Major Arcana cards
const majorArcana = [
    "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
    "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
    "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
    "The Devil", "The Tower", "The Star", "The Moon", "The Sun",
    "Judgement", "The World"
];

// Define the suits and ranks for Minor Arcana
const suits = ["Cups", "Pentacles", "Swords", "Wands"];
const ranks = ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"];

// Card descriptions
const cardDescriptions = {
    // Major Arcana
    "The Fool": "New beginnings, innocence, spontaneity, and a free spirit.",
    "The Magician": "Manifestation, resourcefulness, power, and inspired action.",
    "The High Priestess": "Intuition, inner wisdom, divine feminine, and the subconscious mind.",
    "The Empress": "Femininity, beauty, nature, abundance, and nurturing.",
    "The Emperor": "Authority, establishment, structure, and fatherhood.",
    "The Hierophant": "Spiritual wisdom, religious beliefs, conformity, and tradition.",
    "The Lovers": "Love, harmony, relationships, values alignment, and choices.",
    "The Chariot": "Control, willpower, success, determination, and direction.",
    "Strength": "Strength, courage, persuasion, influence, and compassion.",
    "The Hermit": "Soul searching, introspection, inner guidance, and solitude.",
    "Wheel of Fortune": "Good luck, karma, life cycles, destiny, and turning points.",
    "Justice": "Justice, fairness, truth, cause and effect, and law.",
    "The Hanged Man": "Suspension, restriction, letting go, and sacrifice.",
    "Death": "Endings, beginnings, change, transformation, and transition.",
    "Temperance": "Balance, moderation, patience, purpose, and meaning.",
    "The Devil": "Bondage, addiction, sexuality, materialism, and playfulness.",
    "The Tower": "Sudden change, upheaval, chaos, revelation, and awakening.",
    "The Star": "Hope, faith, purpose, renewal, and spirituality.",
    "The Moon": "Illusion, fear, anxiety, subconscious, and intuition.",
    "The Sun": "Positivity, fun, warmth, success, and vitality.",
    "Judgement": "Judgement, rebirth, inner calling, and absolution.",
    "The World": "Completion, accomplishment, travel, and fulfillment.",
    // Minor Arcana - Cups
    "Ace of Cups": "Love, new relationships, compassion, and creativity.",
    "Two of Cups": "Unified love, partnership, and mutual attraction.",
    "Three of Cups": "Celebration, friendship, creativity, and community.",
    "Four of Cups": "Meditation, contemplation, apathy, and reevaluation.",
    "Five of Cups": "Regret, failure, disappointment, and pessimism.",
    "Six of Cups": "Revisiting the past, childhood memories, innocence, and joy.",
    "Seven of Cups": "Opportunities, choices, wishful thinking, and illusion.",
    "Eight of Cups": "Disappointment, abandonment, withdrawal, and searching for truth.",
    "Nine of Cups": "Contentment, satisfaction, gratitude, and wish come true.",
    "Ten of Cups": "Divine love, blissful relationships, harmony, and alignment.",
    "Page of Cups": "Creative opportunities, intuitive messages, and curiosity.",
    "Knight of Cups": "Creativity, romance, bringing or receiving a message, and idealism.",
    "Queen of Cups": "Compassionate, caring, emotionally stable, and intuitive.",
    "King of Cups": "Emotionally balanced, compassionate, diplomatic, and wise.",
    // Minor Arcana - Pentacles
    "Ace of Pentacles": "A new financial or career opportunity, manifestation, and abundance.",
    "Two of Pentacles": "Multiple priorities, time management, prioritisation, and prioritisation.",
    "Three of Pentacles": "Collaboration, learning, implementation, and teamwork.",
    "Four of Pentacles": "Saving money, security, conservatism, and scarcity.",
    "Five of Pentacles": "Financial loss, poverty, lack mindset, and isolation.",
    "Six of Pentacles": "Giving, receiving, sharing wealth, and generosity.",
    "Seven of Pentacles": "Long-term view, sustainable results, perseverance, and investment.",
    "Eight of Pentacles": "Apprenticeship, repetitive tasks, mastery, and skill development.",
    "Nine of Pentacles": "Abundance, luxury, self-sufficiency, and financial independence.",
    "Ten of Pentacles": "Wealth, financial security, family, and long-term success.",
    "Page of Pentacles": "Learning, studying, apprenticeship, and new ideas.",
    "Knight of Pentacles": "Hard work, productivity, routine, and conservatism.",
    "Queen of Pentacles": "Nurturing, practical, providing financially and emotionally.",
    "King of Pentacles": "Financial success, business acumen, security, and control.",
    // Minor Arcana - Swords
    "Ace of Swords": "Breakthroughs, new ideas, mental clarity, and success.",
    "Two of Swords": "Difficult decisions, weighing up options, and inner conflict.",
    "Three of Swords": "Heartbreak, emotional pain, sorrow, and grief.",
    "Four of Swords": "Rest, relaxation, meditation, and contemplation.",
    "Five of Swords": "Conflict, disagreements, competition, and defeat.",
    "Six of Swords": "Transition, change, rite of passage, and releasing baggage.",
    "Seven of Swords": "Betrayal, deception, getting away with something, and stealth.",
    "Eight of Swords": "Negative thoughts, self-imposed restriction, and imprisonment.",
    "Nine of Swords": "Anxiety, worry, fear, depression, and nightmares.",
    "Ten of Swords": "Painful endings, deep wounds, betrayal, and loss.",
    "Page of Swords": "New ideas, curiosity, thirst for knowledge, and new ways of communicating.",
    "Knight of Swords": "Ambitious, action-oriented, driven to succeed, and fast-thinking.",
    "Queen of Swords": "Independent, unbiased judgement, clear boundaries, and direct communication.",
    "King of Swords": "Mental clarity, intellectual power, authority, and truth.",
    // Minor Arcana - Wands
    "Ace of Wands": "Inspiration, ideas, determination, and a creative spark.",
    "Two of Wands": "Future planning, progress, decisions, and discovery.",
    "Three of Wands": "Expansion, foresight, overseas opportunities, and looking ahead.",
    "Four of Wands": "Celebration, joy, harmony, relaxation, and homecoming.",
    "Five of Wands": "Conflict, disagreements, competition, and tension.",
    "Six of Wands": "Success, public recognition, progress, and self-confidence.",
    "Seven of Wands": "Challenge, competition, perseverance, and defense.",
    "Eight of Wands": "Speed, action, alignment, and air travel.",
    "Nine of Wands": "Resilience, courage, persistence, and test of faith.",
    "Ten of Wands": "Burden, extra responsibility, hard work, and completion.",
    "Page of Wands": "Inspiration, ideas, discovery, and limitless potential.",
    "Knight of Wands": "Energy, passion, inspired action, and adventure.",
    "Queen of Wands": "Courage, confidence, independence, and social butterfly.",
    "King of Wands": "Natural-born leader, vision, entrepreneur, and honour."
};

// Initialize an empty array to hold all card objects
let cards = [];

// Populate the cards array with Major Arcana
majorArcana.forEach((name, index) => {
    // Create the image path for each Major Arcana card
    const img = `assets/Cards-png/${index.toString().padStart(2, '0')}-${name.replace(/\s+/g, '')}.png`;
    // Add the card object to the array
    cards.push({ name, img });
});

// Populate the cards array with Minor Arcana
suits.forEach(suit => {
    ranks.forEach((rank, index) => {
        // Create the full name for each Minor Arcana card
        const name = `${rank} of ${suit}`;
        // Create the image path for each Minor Arcana card
        const img = `assets/Cards-png/${suit}${ (index + 1).toString().padStart(2, '0') }.png`;
        // Add the card object to the array
        cards.push({ name, img });
    });
});

// Get references to DOM elements
const drawBtn = document.getElementById('draw-btn');
const cardDisplay = document.getElementById('card-display');

// Add event listener to the draw button
drawBtn.addEventListener('click', () => {
    // Disable the button to prevent multiple clicks during animation
    drawBtn.disabled = true;
    // Change button text to indicate drawing process
    drawBtn.textContent = 'Drawing...';
    // Display shuffling message
    cardDisplay.innerHTML = '<p>Shuffling the mystical cards...</p>';
    
    // Wait 2 seconds before revealing the card
    setTimeout(() => {
        // Select a random card from the deck
        const randomCard = cards[Math.floor(Math.random() * cards.length)];
        // Update the display with the selected card
        cardDisplay.innerHTML = `
            <div class="card">
                <img src="${randomCard.img}" alt="${randomCard.name}">
                <div class="card-name">${randomCard.name}</div>
                <p class="card-description">${cardDescriptions[randomCard.name]}</p>
            </div>
        `;
        // Re-enable the button
        drawBtn.disabled = false;
        // Change button text back
        drawBtn.textContent = 'Draw Another Card';
    }, 2000); // 2 second delay for dramatic effect
});