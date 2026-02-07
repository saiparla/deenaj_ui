
var screenwidth = window.screen.width;

(function () {
    if (screenwidth < 1000) return;

    const styleId = 'frappe-ultimate-sidebar-fix';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.innerHTML = `
            body.sb-open .layout-side-section, 
            body.sb-open .col-lg-2 {
                display: block !important;
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                height: 100vh !important;
                z-index: 99999 !important;
                width: 280px !important;
                // background: linear-gradient(135deg, #1f7ea6, #7de0e6) !important; 
                // box-shadow: 2px 0 15px rgba(0,0,0,0.05) !important;
                backdrop-filter : blur(50px) !important;
                // background : rgba(0,0,0,0.1) !important;
                padding-top: 80px !important;
                background : #d9edfa;
                transition: all 0.3s ease !important;
                border-right: 1px solid #3c3e41 !important;
                overflow-y: auto !important;
                box-shadow: 0px 0 10px rgba(44, 40, 40, 0.05);
            }

            body.sb-open .layout-side-section::after,
            body.sb-open .col-lg-2::after {
                content: "";
                position: absolute;
                top: 10px;
                left: 50%;
                transform: translateX(-50%);
                width: 170px;
                height: 60px;
                background-image: url('/assets/deenaj_ui/images/deenaj_logo.png');
                background-size: contain;
                background-repeat: no-repeat;
                background-position: center;
                z-index: 100002;
                border-bottom: 1px solid rgba(0,0,0,0.1);
                padding-bottom: 20px !important;
            }

         
            // body.sb-open .layout-side-section::before,
            // body.sb-open .col-lg-2::before {
            //     content: '×';
            //     position: absolute;
            //     top: 15px !important;
            //     right: 10px;
            //     width: 20px;
            //     height: 20px;
            //     font-size: 20px;
            //     color: #ffffff !important;
            //     background: #073869 !important;
            //     border-radius: 50%;
            //     display: flex;
            //     align-items: center;
            //     justify-content: center;
            //     cursor: pointer;
            //     z-index: 100003;
            //     border: 1px solid #073869;
            //    padding-bottom :3px
            // }

            body.sb-open .standard-sidebar-item .item-anchor {
                // color: #1212 !important; 
                font-weight: 500 !important;
                padding: 10px 15px !important;
                display: flex !important;
                width: 100% !important;
                text-decoration: none !important;
                border-left: 4px solid transparent !important;
                transition: all 0.2s ease !important;
                font-size:15px !important ;
            }

            body.sb-open .standard-sidebar-item:hover .item-anchor {
                border-left: 4px solid #073869 !important;
                background-color: rgba(79, 70, 229, 0.05) !important;
                margin-left: 5px !important;
                border-radius: 5px 0px 0px 5px;
            }

            body.sb-open .standard-sidebar-item.selected .item-anchor {
                border-left: 4px solid #073869 !important;
                background-color: #ffffff !important;
                font-weight: 700 !important;
                box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
            }

            .custom-toggle {
                background: transparent !important;
                color: #fff !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                font-size: 25px !important;
                margin: 5px 10px !important;
                cursor: pointer;
                vertical-align: middle !important;
            }
                .custom-toggle:active
                {
                background : none !important}

            body.sb-closed .layout-side-section { display: none !important; }
body.sb-open .layout-main-section-wrapper,
body.sb-open .page-head {
    margin-left: 280px !important;
    width: calc(100% - 280px) !important;
    transition: margin-left 0.3s ease, width 0.3s ease !important;
}

body.sb-closed .layout-main-section-wrapper,
body.sb-closed .page-head {
    margin-left: 0 !important;
    width: 100% !important;
    transition: margin-left 0.3s ease, width 0.3s ease !important;
}

/* Fix for fixed navbars if they overlap */
body.sb-open .navbar {
    left: 280px !important;
    width: calc(100% - 280px) !important;
    transition: left 0.3s ease, width 0.3s ease !important;
}
@media (max-width: 1100px) {

    body.sb-open .layout-main-section-wrapper,
    body.sb-open .page-head {
        margin-left: 170px !important;
        width: calc(100% - 160px) !important;
        transition: margin-left 0.3s ease, width 0.3s ease !important;
    }

    body.sb-open .navbar {
        left: 160px !important;
        width: calc(100% - 160px) !important;
        transition: left 0.3s ease, width 0.3s ease !important;
    }

    body.sb-closed .layout-main-section-wrapper,
    body.sb-closed .page-head,
    body.sb-closed .navbar {
        margin-left: 0 !important;
        left: 0 !important;
        width: 100% !important;
    }
    }
    @media (min-width: 1100px) and (max-width: 1500px) {

    body.sb-open .layout-main-section-wrapper,
    body.sb-open .page-head {
        margin-left: 240px !important;
        width: calc(100% - 240px) !important;
        transition: margin-left 0.3s ease, width 0.3s ease !important;
    }

    body.sb-open .navbar {
        left: 240px !important;
        width: calc(100% - 240px) !important;
        transition: left 0.3s ease, width 0.3s ease !important;
    }

    body.sb-closed .layout-main-section-wrapper,
    body.sb-closed .page-head,
    body.sb-closed .navbar {
        margin-left: 0 !important;
        left: 0 !important;
        width: 100% !important;
    }
}

  

        `;
        document.head.appendChild(style);

        const injectLogo = () => {
            const sidebar = document.querySelector('.layout-side-section') || document.querySelector('.col-lg-2');

            if (sidebar && !document.getElementById('custom-sidebar-logo')) {
                const logoContainer = document.createElement('div');
                logoContainer.id = 'custom-sidebar-logo';
                logoContainer.className = 'sb-logo-wrapper';

                logoContainer.innerHTML = `
                  <img src="/assets/deenaj_ui/images/deenaj_logo.png" alt="Logo" style="max-width: 160px; height: auto; display: block;">
        `;

                sidebar.prepend(logoContainer);
            }
        };

        if (document.body.classList.contains('sb-open')) {
            injectLogo();
        }
    }

    const applyState = () => {
        const state = localStorage.getItem('sb_state') || 'open';
        document.body.classList.toggle('sb-open', state === 'open');
        document.body.classList.toggle('sb-closed', state === 'closed');
    };

    document.addEventListener('click', function (e) {
        if (document.body.classList.contains('sb-open')) {
            const side = document.querySelector('.layout-side-section, .col-lg-2');
            if (side) {
                const rect = side.getBoundingClientRect();
                if (e.clientX > (rect.right - 50) && e.clientY < 60) {
                    localStorage.setItem('sb_state', 'closed');
                    applyState();
                    return;
                }
            }
        }

        if (e.target && e.target.id === 'custom-sidebar-toggle') {
            const newState = document.body.classList.contains('sb-open') ? 'closed' : 'open';
            localStorage.setItem('sb_state', 'newState');
            localStorage.setItem('sb_state', newState);
            applyState();
        }
    });

    // document.addEventListener('mousedown', function (e) {
    //     if (document.body.classList.contains('sb-open')) {
    //         const side = document.querySelector('.layout-side-section, .col-lg-2');

    //         if (side && !side.contains(e.target) && e.target.id !== 'custom-sidebar-toggle') {
    //             localStorage.setItem('sb_state', 'closed');
    //             applyState();
    //         }
    //     }
    // });

    const refreshUI = () => {
        applyState();

        const route = window.location.hash;
        const isDesk = route === "" || route === "#desk" || route.includes('workspace');
        if (!isDesk) return;

        const navarea = document.querySelector('.navbar.navbar-expand');
        if (navarea && !document.getElementById('custom-sidebar-toggle')) {
            const btn = document.createElement('button');
            btn.style.border = 'none';
            btn.style.background = 'transparent';
            // btn.id = 'custom-sidebar-toggle';
            // btn.className = 'btn btn-default custom-toggle';
            btn.innerHTML = `
                        <img 
                            src="/assets/deenaj_ui/images/bars-solid.svg"
                            alt="menu icon"
                            style="width:50px;height:50px;display:block"
                            class = 'btn btn-default custom-toggle'
                            id = 'custom-sidebar-toggle'
                        />
                        `;
            // btn.style.marginRight = '20%'
            navarea.prepend(btn);

        }
    };

    const drawerobserver = new MutationObserver(refreshUI);
    drawerobserver.observe(document.body, { childList: true, subtree: true });

    $(document).on('page-change route-change', refreshUI);
    window.addEventListener('hashchange', refreshUI);

    refreshUI();
})();



// const toggleicon = () => {

//     if (screenwidth < 1000) return

//     const element = document.querySelector('.col-md-4.col-sm-6.col-xs-7.page-title');
//     if (!element) return
//     const toggleicon = element.querySelector('.btn-reset.sidebar-toggle-btn')
//     if (toggleicon) {
//         toggleicon.style.display = 'none'
//     }
// }

// const toggleobserver = new MutationObserver(toggleicon);
// toggleobserver.observe(document.body, { childList: true, subtree: true })



(function () {
    if (screenwidth < 1000) return;

    const hideFrappeToggle = (toggleBtn) => {
        if (!toggleBtn || toggleBtn.dataset.hiddenByCustom) return;
        toggleBtn.style.display = 'none';
        toggleBtn.dataset.hiddenByCustom = '1';
    };

    const observeBodyForToggle = () => {
        document.querySelectorAll('.page-title .btn-reset.sidebar-toggle-btn').forEach(hideFrappeToggle);

        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType !== 1) return;

                    if (node.matches('.page-title .btn-reset.sidebar-toggle-btn')) {
                        hideFrappeToggle(node);
                    }

                    node.querySelectorAll && node.querySelectorAll('.page-title .btn-reset.sidebar-toggle-btn')
                        .forEach(hideFrappeToggle);
                });
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });
    };

    observeBodyForToggle();
})();

// function replaceGettingStartedIcon() {
//     const homeicon = document.querySelector('.sidebar-item-icon[item-icon="getting-started"]');
//     if (homeicon) {
//         const svg = homeicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/house-solid.svg');
//         img.setAttributeNS(null, 'width', '18');
//         img.setAttributeNS(null, 'height', '18');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }

//     const accounticon = document.querySelector('.sidebar-item-icon[item-icon="accounting"]');
//     if (accounticon) {
//         const svg = accounticon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/profit.png');
//         img.setAttributeNS(null, 'width', '18');
//         img.setAttributeNS(null, 'height', '18');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const buyingicon = document.querySelector('.sidebar-item-icon[item-icon="buying"]');
//     if (buyingicon) {
//         const svg = buyingicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/shopping-bag.png');
//         img.setAttributeNS(null, 'width', '18');
//         img.setAttributeNS(null, 'height', '18');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const sellingicon = document.querySelector('.sidebar-item-icon[item-icon="sell"]');
//     if (sellingicon) {
//         const svg = sellingicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/money.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const stockicon = document.querySelector('.sidebar-item-icon[item-icon="stock"]');
//     if (stockicon) {
//         const svg = stockicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/product.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const asseticon = document.querySelector('.sidebar-item-icon[item-icon="assets"]');
//     if (asseticon) {
//         const svg = asseticon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/asset.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const manufacturingicon = document.querySelector('.sidebar-item-icon[item-icon="organization"]');
//     if (manufacturingicon) {
//         const svg = manufacturingicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/automation.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const qualityicon = document.querySelector('.sidebar-item-icon[item-icon="quality"]');
//     if (qualityicon) {
//         const svg = qualityicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/quality-assurance.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const educationicon = document.querySelector('.sidebar-item-icon[item-icon="education"]');
//     if (educationicon) {
//         const svg = educationicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/presentation.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const projectsicon = document.querySelector('.sidebar-item-icon[item-icon="project"]');
//     if (projectsicon) {
//         const svg = projectsicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/working.png');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const supporticon = document.querySelector('.sidebar-item-icon[item-icon="support"]');
//     if (supporticon) {
//         const svg = supporticon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/headset.svg');
//         img.setAttributeNS(null, 'width', '18');
//         img.setAttributeNS(null, 'height', '18');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }
//     const usersicon = document.querySelector('.sidebar-item-icon[item-icon="users"]');
//     if (usersicon) {
//         const svg = usersicon.querySelector('svg');
//         if (!svg) return;
//         if (svg.querySelector('.homeimage')) return;
//         svg.innerHTML = '';
//         svg.style.alignContent = 'center'
//         const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//         img.setAttributeNS(null, 'href', '/assets/deenaj_ui/images/users.svg');
//         img.setAttributeNS(null, 'width', '20');
//         img.setAttributeNS(null, 'height', '20');
//         img.setAttributeNS(null, 'x', '0');
//         img.setAttributeNS(null, 'y', '0');
//         img.setAttributeNS(null, 'class', 'homeimage');
//         svg.appendChild(img);
//     }


// }

// document.addEventListener("DOMContentLoaded", replaceGettingStartedIcon);

// const iconsobserver = new MutationObserver(replaceGettingStartedIcon);
// iconsobserver.observe(document.body, {
//     childList: true,
//     subtree: true
// });

// var screenwidth = window.screen.width;

// (function () {
//     if (screenwidth < 1000) return;

//     // 1. INJECT PERMANENT HOVER STYLES
//     const styleId = 'frappe-hover-sidebar-global';
//     if (!document.getElementById(styleId)) {
//         const style = document.createElement('style');
//         style.id = styleId;
//         style.innerHTML = `
//             /* Permanent Mini Sidebar Base */
//             .layout-side-section, 
//             .col-lg-2 {
//                 display: block !important;
//                 position: fixed !important;
//                 top: 0 !important;
//                 left: 0 !important;
//                 height: 100vh !important;
//                 z-index: 99999 !important;
//                 width: 70px !important;
//                 background: #fff !important; 
//                 padding-top: 20px !important;
//                 transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
//                 overflow: hidden !important;
//                 box-shadow: 2px 0 10px rgba(0,0,0,0.05);
//                 white-space: nowrap;
//             }

//             /* Hover Expansion */
//             .layout-side-section:hover, 
//             .col-lg-2:hover {
//                 width: 280px !important;
//                 overflow-y: auto !important;
//             }

//             /* Main Content Offset (Permanent 70px) */
      
//             .page-head,
//             .container.page-body,
//             .navbar {
//                 margin-left: 70px !important;
//                 max-width: calc(100% - 70px) !important;
//                 left: auto !important; /* Fix for fixed navbars */
//                 transition: all 0.3s ease !important;
//             }

//             /* Text Visibility Logic */
//             .sidebar-item-label {
//                 opacity: 0;
//                 transition: opacity 0.2s;
//                 margin-left: 10px;
//             }
//             .layout-side-section:hover .sidebar-item-label,
//             .col-lg-2:hover .sidebar-item-label {
//                 opacity: 1;
//             }

//             /* Sidebar Link Styling */
//             .standard-sidebar-item .item-anchor {
//                 color: #1a1a1a !important; 
//                 padding: 12px 24px !important; 
//                 display: flex !important;
//                 align-items: center;
//                 width: 280px !important;
//                 text-decoration: none !important;
//             }

//             /* Logo Behavior (Hidden in Mini, Visible on Hover) */
//             #custom-sidebar-logo {
//                 text-align: center;
//                 transition: opacity 0.3s;
//                 opacity: 0;
//             }
//             .layout-side-section:hover #custom-sidebar-logo,
//             .col-lg-2:hover #custom-sidebar-logo {
//                 opacity: 1;
//             }

//             /* Hide Frappe's Default Toggle */
//             .page-title .btn-reset.sidebar-toggle-btn { display: none !important; }
//         `;
//         document.head.appendChild(style);
//     }

//     // 2. ICON REPLACEMENT MAP
//     const iconMap = {
//         'getting-started': '/assets/deenaj_ui/images/house-solid-full.svg',
//         'accounting': '/assets/deenaj_ui/images/profit.png',
//         'buying': '/assets/deenaj_ui/images/shopping-bag.png',
//         'sell': '/assets/deenaj_ui/images/money.png',
//         'stock': '/assets/deenaj_ui/images/product.png',
//         'assets': '/assets/deenaj_ui/images/asset.png',
//         'organization': '/assets/deenaj_ui/images/automation.png',
//         'quality': '/assets/deenaj_ui/images/quality-assurance.png',
//         'education': '/assets/deenaj_ui/images/presentation.png',
//         'project': '/assets/deenaj_ui/images/working.png',
//         'support': '/assets/deenaj_ui/images/headset.svg',
//         'users': '/assets/deenaj_ui/images/users.svg'
//     };

//     const replaceIcons = () => {
//         Object.keys(iconMap).forEach(key => {
//             const iconContainer = document.querySelector(`.sidebar-item-icon[item-icon="${key}"] svg`);
//             if (iconContainer && !iconContainer.querySelector('.custom-img-icon')) {
//                 iconContainer.innerHTML = '';
//                 const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
//                 img.setAttributeNS(null, 'href', iconMap[key]);
//                 img.setAttributeNS(null, 'width', '20');
//                 img.setAttributeNS(null, 'height', '20');
//                 img.setAttributeNS(null, 'class', 'custom-img-icon');
//                 iconContainer.appendChild(img);
//             }
//         });
//     };

//     // 3. UI INITIALIZATION
//     const refreshUI = () => {
//         const sidebar = document.querySelector('.layout-side-section, .col-lg-2');

//         if (sidebar && !document.getElementById('custom-sidebar-logo')) {
//             const logo = document.createElement('div');
//             logo.id = 'custom-sidebar-logo';
//             logo.innerHTML = `<img src="http://btct.in/assets/img/bt-light.png" style="max-width: 140px;">`;
//             sidebar.prepend(logo);
//         }
        
//         replaceIcons();
//     };

//     // Observer to handle page transitions without manual refreshes
//     const observer = new MutationObserver(refreshUI);
//     observer.observe(document.body, { childList: true, subtree: true });

//     refreshUI();
// })();