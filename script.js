document.addEventListener("DOMContentLoaded", () => {
    
    // Function to inject a premium toast greeting dynamically into DOM structure
    const triggerWelcomeToast = () => {
        // Create container element
        const toast = document.createElement("div");
        
        // Define clean message string matching requirements
        toast.innerHTML = `
            <div style="font-size: 1.25rem; margin-bottom: 4px; color: #3b82f6; font-weight: 700;">Deployment Active!</div>
            <div style="color: #f3f4f6; font-weight: 500;">Hello, welcome! I am Nandani Chaurasia.</div>
        `;
        
        // Inject specific inline layout control rules to ensure high styling stability
        Object.assign(toast.style, {
            position: "fixed",
            bottom: "30px",
            right: "30px",
            backgroundColor: "#111827",
            borderLeft: "4px solid #3b82f6",
            padding: "20px 24px",
            borderRadius: "8px",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5), 0 0 15px rgba(59, 130, 246, 0.15)",
            zIndex: "9999",
            maxWidth: "340px",
            fontFamily: "system-ui, -apple-system, sans-serif",
            transform: "translateY(150px)",
            opacity: "0",
            transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease"
        });
        
        // Append child directly onto DOM body architecture
        document.body.appendChild(toast);
        
        // Trigger presentation transitions gracefully after a short initial landing delay
        setTimeout(() => {
            toast.style.transform = "translateY(0)";
            toast.style.opacity = "1";
        }, 1500);

        // Auto slide out smoothly after 6.5 seconds display tracking window
        setTimeout(() => {
            toast.style.transform = "translateY(150px)";
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 500);
        }, 8000);
    };

    // Execute greeting initialization sequence
    triggerWelcomeToast();
});