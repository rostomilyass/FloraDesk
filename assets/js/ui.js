export function clicke(){
document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("default-sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    function openMenu() {
        sidebar.classList.remove("-translate-x-full");
        overlay.classList.remove("hidden");

       
    }

    function closeMenu() {
        sidebar.classList.add("-translate-x-full");
        overlay.classList.add("hidden");

        
    }

    menuBtn.addEventListener("click", () => {
        const isClosed = sidebar.classList.contains("-translate-x-full");

        if (isClosed) {
            openMenu();
        } else {
            closeMenu();
        }
    });

    
    overlay.addEventListener("click", closeMenu);

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth < 768) {
                closeMenu();
            }
        });
    });

});
}