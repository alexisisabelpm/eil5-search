// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterDuration = document.getElementById('filterDuration');
const exampleTags = document.querySelectorAll('.example-tag');
const valueProps = document.querySelectorAll('.value-prop');

// Search functionality
function performSearch(query) {
    if (!query.trim()) {
        showNotification('Please enter a search term', 'error');
        return;
    }

    // Enhance the search query with "explain like I'm 5" variations
    const enhancedQuery = enhanceSearchQuery(query);
    
    // Build YouTube search URL with filters
    const searchParams = new URLSearchParams({
        search_query: enhancedQuery,
        sp: filterDuration.checked ? 'EgIQAQ%3D%3D' : '', // Filter for videos under 4 minutes (YouTube's "short" category)
        duration: filterDuration.checked ? 'short' : ''
    });
    
    const youtubeUrl = `https://www.youtube.com/results?${searchParams.toString()}`;
    
    // Show loading state
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    searchBtn.disabled = true;
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        // Redirect to YouTube
        window.open(youtubeUrl, '_blank');
        
        // Reset button state
        searchBtn.innerHTML = '<i class="fas fa-rocket"></i> Search';
        searchBtn.disabled = false;
        
        // Show success notification
        showNotification(`Searching for "${query}" explained simply!`, 'success');
        
        // Clear input
        searchInput.value = '';
    }, 1000);
}

// Enhance search query with "explain like I am five years old" variations
function enhanceSearchQuery(query) {
    const baseQuery = query.trim().toLowerCase();
    
    // Common "explain like I am five years old" variations
    const variations = [
        `"${baseQuery}" "explain like I am five years old"`,
        `"${baseQuery}" "explained simply"`,
        `"${baseQuery}" "for beginners"`,
        `"${baseQuery}" "simple explanation"`,
        `"${baseQuery}" "in 5 minutes"`,
        `"${baseQuery}" "ELI5"`
    ];
    
    // Return the first variation (most effective)
    return variations[0];
}

// Handle search button click
searchBtn.addEventListener('click', () => {
    performSearch(searchInput.value);
});

// Handle Enter key in search input
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch(searchInput.value);
    }
});

// Handle example tag clicks
exampleTags.forEach(tag => {
    tag.addEventListener('click', () => {
        const query = tag.getAttribute('data-query');
        searchInput.value = query;
        performSearch(query);
    });
});

// Add click functionality to value proposition cards
valueProps.forEach(card => {
    card.addEventListener('click', () => {
        const demoType = card.getAttribute('data-demo');
        demonstrateFeature(demoType);
    });
    
    // Add cursor pointer to show they're clickable
    card.style.cursor = 'pointer';
});

// Demonstrate features when value prop cards are clicked
function demonstrateFeature(demoType) {
    switch(demoType) {
        case 'quick':
            // Show how quick learning works with a demo search
            searchInput.value = 'time travel';
            showNotification('Demo: Searching for "time travel" to show quick learning in action!', 'info');
            setTimeout(() => performSearch('time travel'), 2000);
            break;
            
        case 'simple':
            // Show how simple explanations work
            searchInput.value = 'quantum physics';
            showNotification('Demo: Searching for "quantum physics" to show simple explanations!', 'info');
            setTimeout(() => performSearch('quantum physics'), 2000);
            break;
            
        case 'curated':
            // Show how curated results work
            searchInput.value = 'blockchain';
            showNotification('Demo: Searching for "blockchain" to show curated results!', 'info');
            setTimeout(() => performSearch('blockchain'), 2000);
            break;
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        animation: slideIn 0.3s ease;
        backdrop-filter: blur(10px);
    `;
    
    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add notification animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 5px;
        border-radius: 50%;
        transition: background 0.2s ease;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(style);

// Focus search input on page load
window.addEventListener('load', () => {
    searchInput.focus();
});

// Add some interactive effects
searchInput.addEventListener('focus', () => {
    searchInput.parentElement.style.transform = 'translateY(-2px)';
});

searchInput.addEventListener('blur', () => {
    searchInput.parentElement.style.transform = 'translateY(0)';
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Escape to clear search
    if (e.key === 'Escape') {
        searchInput.value = '';
        searchInput.blur();
    }
});

// Add search analytics (optional - for tracking popular searches)
function trackSearch(query) {
    // You can integrate with Google Analytics or other tracking services here
    console.log(`Search performed: ${query}`);
}

// Enhanced search with analytics
const originalPerformSearch = performSearch;
performSearch = function(query) {
    trackSearch(query);
    return originalPerformSearch(query);
};
