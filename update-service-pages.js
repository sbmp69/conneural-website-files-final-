const fs = require('fs');
const path = require('path');

// Directory containing service pages
const servicesDir = path.join(__dirname, 'services');

// New mobile menu HTML
const mobileMenuHTML = `<!-- Mobile Navigation Menu -->
<div class="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center hidden mobile-menu">
    <div class="absolute top-6 right-6">
        <button class="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-primary transition-colors close-menu">
            <i class="ri-close-line ri-2x"></i>
        </button>
    </div>
    <nav class="flex flex-col items-center space-y-8">
        <a href="../Home.html" class="text-2xl font-medium text-gray-800 hover:text-primary transition-colors">Home</a>
        <a href="../About-us.html" class="text-2xl font-medium text-gray-800 hover:text-primary transition-colors">About Us</a>
        <a href="../Services.html" class="text-2xl font-medium text-primary hover:text-blue-700 transition-colors">Services</a>
        <a href="../Portfolio.html" class="text-2xl font-medium text-gray-800 hover:text-primary transition-colors">Portfolio</a>
        <a href="../Blog.html" class="text-2xl font-medium text-gray-800 hover:text-primary transition-colors">Blog</a>
        <a href="../Contact.html" class="text-2xl font-medium text-gray-800 hover:text-primary transition-colors">Contact</a>
    </nav>
    <div class="mt-12">
        <a href="../Contact.html" class="bg-primary text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-blue-600 transition-colors inline-flex items-center">
            Get a Quote
            <i class="ri-arrow-right-line ml-2"></i>
        </a>
    </div>
</div>`;

// New script include
const scriptInclude = `<!-- Mobile Navigation Script -->
<script src="../js/mobile-nav.js"></script>`;

// Process each HTML file in the services directory
fs.readdir(servicesDir, (err, files) => {
    if (err) {
        console.error('Error reading services directory:', err);
        return;
    }

    const htmlFiles = files.filter(file => file.endsWith('.html'));
    
    htmlFiles.forEach(file => {
        const filePath = path.join(servicesDir, file);
        
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                console.error(`Error reading file ${file}:`, err);
                return;
            }

            // Remove existing mobile menu
            let updatedContent = data.replace(
                /<!-- Mobile Navigation Menu \(Hidden by default\) -->[\s\S]*?<\/div>\s*<!-- Breadcrumb -->/,
                mobileMenuHTML + '\n\n<!-- Breadcrumb -->'
            );

            // Add mobile nav script before closing body tag
            if (!updatedContent.includes('mobile-nav.js')) {
                updatedContent = updatedContent.replace(
                    /<\/body>/,
                    `    ${scriptInclude}\n</body>`
                );
            }

            // Update the file
            fs.writeFile(filePath, updatedContent, 'utf8', (err) => {
                if (err) {
                    console.error(`Error writing file ${file}:`, err);
                    return;
                }
                console.log(`Updated mobile navigation in ${file}`);
            });
        });
    });
});
