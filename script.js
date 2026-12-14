
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const resourceCards = document.querySelectorAll(".resource-card");
const resourceCount = document.getElementById("resourceCount");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "All";

// Search and filter resources
function filterResources() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    resourceCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    resourceCount.textContent = `Showing ${visibleCount} resources`;
    emptyMessage.hidden = visibleCount !== 0;
}

// Search input
searchInput.addEventListener("input", filterResources);

// Category filter buttons
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.filter;

        filterResources();
    });
});

// Subject buttons automatically filter resources
document.querySelectorAll(".text-btn").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.filter === selectedCategory
            );
        });

        filterResources();

        document.getElementById("resources").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Automatically display current year
document.getElementById("year").textContent = new Date().getFullYear();

// Initial resource count
filterResources();
