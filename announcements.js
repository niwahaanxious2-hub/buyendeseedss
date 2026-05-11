// Announcement Sliding Banner System - Uses Real Announcements
const announcementData = [
    {
        title: "School Reopens - Term 2 2026",
        message: "All students will reopen on May 3, 2026 for the second term. Please be back by 6:00 PM.",
        category: "Academic"
    },
    {
        title: "Sports Day - Save the Date",
        message: "Annual Sports Day on June 15, 2026. Register for events starting May 10, 2026.",
        category: "Co-curricular"
    },
    {
        title: "Holiday Assignment Results Released",
        message: "Results of holiday assignments are now available. Collect from your class teachers.",
        category: "Academic"
    },
    {
        title: "Science Club Meeting",
        message: "Science Club inaugural meeting on Thursday, May 5, 2026 at 4:00 PM in the Science Block.",
        category: "Co-curricular"
    },
    {
        title: "Updated School Uniform Policy",
        message: "New school uniform policy effective from Term 2. Get details from the administration office.",
        category: "Administration"
    },
    {
        title: "First Term Results Available",
        message: "First term results are available for collection from the academic office. Hours: Mon-Fri, 8:00 AM - 4:00 PM.",
        category: "Academic"
    }
];

let currentAnnouncementIndex = 0;
let announcementTimeout;

function showAnnouncement() {
    if (announcementData.length === 0) return;

    const banner = document.getElementById('announcementBanner');
    if (!banner) return;

    const announcement = announcementData[currentAnnouncementIndex];
    const textElement = document.getElementById('announcementText');
    const categoryElement = document.getElementById('announcementCategory');

    if (!textElement || !categoryElement) return;

    // Set content
    textElement.textContent = announcement.message;
    categoryElement.textContent = announcement.category;

    // Reset animation
    banner.classList.remove('slide-in');
    void banner.offsetWidth; // Trigger reflow to restart animation
    banner.classList.add('slide-in');

    // Rotate announcements every 8 seconds
    announcementTimeout = setTimeout(() => {
        currentAnnouncementIndex = (currentAnnouncementIndex + 1) % announcementData.length;
        showAnnouncement();
    }, 8000);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Show first announcement after 1 second
    setTimeout(() => {
        showAnnouncement();
    }, 1000);
});
