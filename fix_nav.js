const fs = require('fs');
const path = require('path');

const dir = 'd:/wood working school';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const getNavHTML = (activePage) => {
    return `                    <ul class="navbar-nav justify-content-center flex-grow-1 pe-3">
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'index.html' ? 'active fw-bold text-primary" aria-current="page' : ''}" href="index.html">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'home1.html' ? 'active fw-bold text-primary" aria-current="page' : ''}" href="home1.html">Home 1</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'services.html' ? 'active fw-bold text-primary" aria-current="page' : ''}" href="services.html">Services</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'courses.html' ? 'active fw-bold text-primary" aria-current="page' : ''}" href="courses.html">Courses</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'facilities.html' ? 'active fw-bold text-primary" aria-current="page' : ''}" href="facilities.html">Facilities</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'gallery.html' ? 'active fw-bold text-primary" aria-current="page' : ''}" href="gallery.html">Gallery</a>
                        </li>
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle ${['events.html', 'admissions.html', 'dashboard.html', 'contact.html'].includes(activePage) ? 'active fw-bold text-primary' : ''}" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                More
                            </a>
                            <ul class="dropdown-menu border-0 shadow-sm" aria-labelledby="navbarDropdown">
                                <li><a class="dropdown-item ${activePage === 'events.html' ? 'active bg-primary' : ''}" href="events.html">Events & Batches</a></li>
                                <li><a class="dropdown-item ${activePage === 'admissions.html' ? 'active bg-primary' : ''}" href="admissions.html">Admissions</a></li>
                                <li><a class="dropdown-item ${activePage === 'dashboard.html' ? 'active bg-primary' : ''}" href="dashboard.html">Dashboard</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item ${activePage === 'contact.html' ? 'active bg-primary' : ''}" href="contact.html">Contact Us</a></li>
                            </ul>
                        </li>
                    </ul>`;
};

const footerCompanyHtml = `                    <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
                        <li><a href="index.html">About Us</a></li>
                        <li><a href="courses.html">Our Courses</a></li>
                        <li><a href="facilities.html">Facilities</a></li>
                        <li><a href="gallery.html">Student Gallery</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                    </ul>`;

files.forEach(file => {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');

    // Replace navbar
    const navRegex = /(<div class=\"offcanvas-body align-items-center\">\s*)<ul class=\"navbar-nav[\s\S]*?(?=\s*<!-- Right Actions -->)/;
    if (navRegex.test(content)) {
        content = content.replace(navRegex, '$1' + getNavHTML(file));
    }

    // Replace footer company links
    const footerRegex = /(<h5 class=\"fw-bold mb-4\"[^>]*>Company<\/h5>\s*)<ul class=\"list-unstyled[\s\S]*?<\/ul>/;
    if (footerRegex.test(content)) {
        content = content.replace(footerRegex, '$1' + footerCompanyHtml);
    }

    fs.writeFileSync(fullPath, content);
    console.log('Updated ' + file);
});
console.log('Done mapping navs');
