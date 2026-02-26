/* ========================================
   PROFESSIONAL STORE DESIGNER - ADVANCED
   ======================================== */

let storeData = null;
let designComponents = [];
let selectedComponent = null;
let componentIdCounter = 0;
let currentZoom = 100;
let history = [];
let historyIndex = -1;

// Get store ID from URL
const urlParams = new URLSearchParams(window.location.search);
const storeId = urlParams.get('storeId');

document.addEventListener('DOMContentLoaded', function() {
    loadStoreData();
    initializeDragAndDrop();
    loadDesign();
    setupKeyboardShortcuts();
    setupComponentSearch();
});

function loadStoreData() {
    const data = localStorage.getItem('storeData');
    if (data) {
        storeData = JSON.parse(data);
        document.getElementById('storeName').textContent = storeData.storeName || 'Your Store';
    }
}

function loadDesign() {
    const saved = localStorage.getItem(`design_${storeId}`);
    if (saved) {
        designComponents = JSON.parse(saved);
        renderCanvas();
    } else {
        addComponent('hero');
    }
    saveToHistory();
}

function initializeDragAndDrop() {
    const canvas = document.getElementById('canvas');
    const items = document.querySelectorAll('.component-item');

    items.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
    });

    canvas.addEventListener('dragover', handleDragOver);
    canvas.addEventListener('drop', handleDrop);
    canvas.addEventListener('dragleave', handleDragLeave);
}

function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('componentType', e.currentTarget.dataset.type);
}

function handleDragEnd(e) {
    document.getElementById('canvas').classList.remove('drag-over');
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    document.getElementById('canvas').classList.add('drag-over');
}

function handleDragLeave(e) {
    if (e.target.id === 'canvas') {
        document.getElementById('canvas').classList.remove('drag-over');
    }
}

function handleDrop(e) {
    e.preventDefault();
    document.getElementById('canvas').classList.remove('drag-over');
    
    const componentType = e.dataTransfer.getData('componentType');
    if (componentType) {
        addComponent(componentType);
    }
}

function addComponent(type) {
    const component = {
        id: `comp_${++componentIdCounter}`,
        type: type,
        content: getDefaultContent(type),
        styles: getDefaultStyles(type)
    };
    
    designComponents.push(component);
    renderCanvas();
    saveToHistory();
    notify(`✓ ${type} component added`, 'success');
}

function getDefaultContent(type) {
    const defaults = {
        hero: {
            title: 'Welcome to Your Store',
            subtitle: 'Discover amazing products here',
            backgroundColor: '#667eea',
            height: '400px'
        },
        banner: {
            text: 'Special Offer - 20% Off',
            backgroundColor: '#764ba2'
        },
        heading: {
            text: 'Section Heading',
            level: 'h2'
        },
        text: {
            text: 'Add your text content here. Edit to customize.'
        },
        image: {
            src: 'placeholder.jpg',
            alt: 'Product Image'
        },
        button: {
            text: 'Click Me',
            url: '#'
        },
        'product-grid': {
            columns: 3,
            title: 'Our Products'
        },
        'featured-products': {
            count: 4,
            title: 'Best Sellers'
        },
        'product-carousel': {
            title: 'Featured Items'
        },
        video: {
            url: 'https://youtube.com/embed/...',
            title: 'Product Video'
        },
        gallery: {
            title: 'Gallery'
        },
        testimonial: {
            quote: 'Amazing product quality!',
            author: 'Customer Name',
            rating: 5
        },
        feature: {
            title: 'Feature Highlight',
            description: 'Feature description'
        },
        'cta-section': {
            title: 'Ready to Shop?',
            buttonText: 'Shop Now',
            backgroundColor: '#667eea'
        },
        form: {
            title: 'Subscribe to our newsletter',
            placeholder: 'Enter your email'
        },
        container: {},
        row: { columns: 2 },
        divider: {}
    };
    
    return defaults[type] || {};
}

function getDefaultStyles(type) {
    return {
        padding: '20px',
        margin: '0'
    };
}

function renderCanvas() {
    const canvas = document.getElementById('canvas');
    const emptyState = document.getElementById('emptyState');
    
    if (designComponents.length === 0) {
        canvas.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }
    
    emptyState.style.display = 'none';
    canvas.innerHTML = '';
    canvas.style.transform = `scale(${currentZoom / 100})`;
    canvas.style.transformOrigin = 'top center';
    
    designComponents.forEach((component, index) => {
        const element = createComponentElement(component, index);
        canvas.appendChild(element);
    });
}

function createComponentElement(component, index) {
    const div = document.createElement('div');
    div.className = 'canvas-component';
    div.id = component.id;
    
    if (selectedComponent && selectedComponent.id === component.id) {
        div.classList.add('selected');
    }
    
    let preview = '';
    
    switch(component.type) {
        case 'hero':
            preview = `
                <div style="width: 100%; background: ${component.content.backgroundColor}; padding: 40px; border-radius: 8px; color: white; text-align: center;">
                    <h1 style="font-size: 2.5rem; margin-bottom: 10px;">${component.content.title}</h1>
                    <p style="font-size: 1.1rem; opacity: 0.9;">${component.content.subtitle}</p>
                </div>
            `;
            break;
        case 'banner':
            preview = `<div style="width: 100%; background: ${component.content.backgroundColor}; color: white; padding: 20px; text-align: center; border-radius: 8px; font-weight: bold;">${component.content.text}</div>`;
            break;
        case 'heading':
            preview = `<${component.content.level} style="color: #2d3748; margin: 20px 0;">${component.content.text}</${component.content.level}>`;
            break;
        case 'text':
            preview = `<p style="color: #718096; line-height: 1.6; margin: 0;">${component.content.text}</p>`;
            break;
        case 'image':
            preview = `<div style="background: #f0f0f0; padding: 40px; text-align: center; border-radius: 8px; border: 2px dashed #999;">🖼️ Image: ${component.content.alt}</div>`;
            break;
        case 'button':
            preview = `<button style="background: #667eea; color: white; padding: 12px 24px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">${component.content.text}</button>`;
            break;
        case 'product-grid':
            preview = `<div style="background: #f7fafc; padding: 20px; border-radius: 8px; text-align: center;">🛍️ Product Grid (${component.content.columns} columns)</div>`;
            break;
        case 'featured-products':
            preview = `<div style="background: #f7fafc; padding: 20px; border-radius: 8px;"><h3 style="color: #2d3748;">${component.content.title}</h3><p style="color: #718096;">⭐ Featured Products</p></div>`;
            break;
        case 'product-carousel':
            preview = `<div style="background: #f7fafc; padding: 20px; border-radius: 8px; text-align: center;">🎠 Product Carousel</div>`;
            break;
        case 'video':
            preview = `<div style="background: #000; padding: 40px; text-align: center; border-radius: 8px; color: white;">▶️ Video Embed</div>`;
            break;
        case 'gallery':
            preview = `<div style="background: #f7fafc; padding: 20px; border-radius: 8px; text-align: center;">📷 Gallery</div>`;
            break;
        case 'testimonial':
            preview = `<div style="background: #fff3cd; padding: 15px; border-radius: 8px; border-left: 3px solid #ffc107;">⭐⭐⭐⭐⭐ "${component.content.quote}" - ${component.content.author}</div>`;
            break;
        case 'feature':
            preview = `<div style="background: #e7f3ff; padding: 15px; border-radius: 8px; border-left: 3px solid #667eea;"><strong>${component.content.title}</strong><p style="margin-top: 5px; font-size: 0.9rem;">${component.content.description}</p></div>`;
            break;
        case 'cta-section':
            preview = `
                <div style="background: ${component.content.backgroundColor}; color: white; padding: 30px; border-radius: 8px; text-align: center;">
                    <h3>${component.content.title}</h3>
                    <button style="background: white; color: ${component.content.backgroundColor}; padding: 12px 24px; border: none; border-radius: 6px; cursor: pointer; margin-top: 15px; font-weight: 600;">${component.content.buttonText}</button>
                </div>
            `;
            break;
        case 'form':
            preview = `<div style="background: #f7fafc; padding: 20px; border-radius: 8px;"><h4 style="color: #2d3748; margin-bottom: 10px;">${component.content.title}</h4><input type="email" placeholder="${component.content.placeholder}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;"></div>`;
            break;
        case 'divider':
            preview = `<hr style="border: 1px solid #e2e8f0; margin: 20px 0;" />`;
            break;
        case 'container':
            preview = `<div style="background: #f7fafc; padding: 20px; border: 2px dashed #667eea; border-radius: 8px; text-align: center;">📦 Container</div>`;
            break;
        case 'row':
            preview = `<div style="display: grid; grid-template-columns: repeat(${component.content.columns}, 1fr); gap: 15px;"><div style="background: #f7fafc; padding: 20px; border-radius: 8px;">Column 1</div><div style="background: #f7fafc; padding: 20px; border-radius: 8px;">Column 2</div></div>`;
            break;
        default:
            preview = `<div style="color: #718096;">Unknown component: ${component.type}</div>`;
    }
    
    const controlsHTML = `
        <div class="component-controls">
            <button class="component-btn" onclick="editComponent('${component.id}')" title="Edit">✏️</button>
            <button class="component-btn" onclick="moveUp(${index})" title="Move Up">⬆️</button>
            <button class="component-btn" onclick="moveDown(${index})" title="Move Down">⬇️</button>
            <button class="component-btn" onclick="duplicateComponent('${component.id}')" title="Duplicate">📋</button>
            <button class="component-btn delete" onclick="deleteComponent('${component.id}')" title="Delete">🗑️</button>
        </div>
    `;
    
    div.innerHTML = `<div class="component-wrapper"><div class="component-content">${preview}</div>${controlsHTML}</div>`;
    
    div.addEventListener('click', () => selectComponent(component));
    
    return div;
}

function selectComponent(component) {
    selectedComponent = component;
    renderCanvas();
    showProperties(component);
}

function showProperties(component) {
    const panel = document.getElementById('propertiesContent');
    let html = '<div class="properties-content">';
    
    html += `<div class="property-group">
        <label>Component: <strong>${component.type}</strong></label>
    </div>`;
    
    if (component.type === 'heading') {
        html += `
            <div class="property-group">
                <label>Text</label>
                <input type="text" value="${component.content.text}" onchange="updateComponentProperty('${component.id}', 'text', this.value)">
            </div>
            <div class="property-group">
                <label>Level</label>
                <select onchange="updateComponentProperty('${component.id}', 'level', this.value)">
                    <option value="h1" ${component.content.level === 'h1' ? 'selected' : ''}>Heading 1</option>
                    <option value="h2" ${component.content.level === 'h2' ? 'selected' : ''}>Heading 2</option>
                    <option value="h3" ${component.content.level === 'h3' ? 'selected' : ''}>Heading 3</option>
                </select>
            </div>
        `;
    } else if (component.type === 'text') {
        html += `
            <div class="property-group">
                <label>Text</label>
                <textarea onchange="updateComponentProperty('${component.id}', 'text', this.value)">${component.content.text}</textarea>
            </div>
        `;
    } else if (component.type === 'button') {
        html += `
            <div class="property-group">
                <label>Button Text</label>
                <input type="text" value="${component.content.text}" onchange="updateComponentProperty('${component.id}', 'text', this.value)">
            </div>
            <div class="property-group">
                <label>Button URL</label>
                <input type="text" value="${component.content.url}" onchange="updateComponentProperty('${component.id}', 'url', this.value)">
            </div>
        `;
    } else if (component.type === 'hero' || component.type === 'banner' || component.type === 'cta-section') {
        html += `
            <div class="property-group">
                <label>Background Color</label>
                <input type="color" value="${component.content.backgroundColor}" onchange="updateComponentProperty('${component.id}', 'backgroundColor', this.value)">
            </div>
        `;
        if (component.type === 'hero') {
            html += `
                <div class="property-group">
                    <label>Title</label>
                    <input type="text" value="${component.content.title}" onchange="updateComponentProperty('${component.id}', 'title', this.value)">
                </div>
                <div class="property-group">
                    <label>Subtitle</label>
                    <input type="text" value="${component.content.subtitle}" onchange="updateComponentProperty('${component.id}', 'subtitle', this.value)">
                </div>
            `;
        }
    } else if (component.type === 'image') {
        html += `
            <div class="property-group">
                <label>Image URL</label>
                <input type="text" value="${component.content.src}" onchange="updateComponentProperty('${component.id}', 'src', this.value)">
            </div>
            <div class="property-group">
                <label>Alt Text</label>
                <input type="text" value="${component.content.alt}" onchange="updateComponentProperty('${component.id}', 'alt', this.value)">
            </div>
        `;
    }
    
    html += '</div>';
    panel.innerHTML = html;
}

function updateComponentProperty(componentId, property, value) {
    const component = designComponents.find(c => c.id === componentId);
    if (component) {
        component.content[property] = value;
        renderCanvas();
        saveDesign();
    }
}

function editComponent(componentId) {
    const component = designComponents.find(c => c.id === componentId);
    if (!component) return;
    
    const modal = document.getElementById('editModal');
    const modalTitle = document.getElementById('editModalTitle');
    const modalBody = document.getElementById('editModalBody');
    
    modalTitle.textContent = `Edit ${component.type}`;
    
    let formHTML = '<div class="edit-form">';
    
    if (component.type === 'heading' || component.type === 'text' || component.type === 'banner') {
        formHTML += `
            <div class="form-group">
                <label>Content</label>
                <textarea id="editContent">${component.content.text || component.content.title || ''}</textarea>
            </div>
        `;
    }
    
    if (component.type === 'hero') {
        formHTML += `
            <div class="form-group">
                <label>Title</label>
                <input type="text" id="editTitle" value="${component.content.title}">
            </div>
            <div class="form-group">
                <label>Subtitle</label>
                <input type="text" id="editSubtitle" value="${component.content.subtitle}">
            </div>
            <div class="form-group">
                <label>Background Color</label>
                <input type="color" id="editColor" value="${component.content.backgroundColor}">
            </div>
        `;
    }
    
    if (component.type === 'button') {
        formHTML += `
            <div class="form-group">
                <label>Button Text</label>
                <input type="text" id="editBtnText" value="${component.content.text}">
            </div>
            <div class="form-group">
                <label>URL</label>
                <input type="text" id="editBtnUrl" value="${component.content.url}">
            </div>
        `;
    }
    
    formHTML += '</div>';
    
    modalBody.innerHTML = formHTML;
    selectedComponent = component;
    modal.classList.add('active');
}

function saveComponentChanges() {
    if (!selectedComponent) return;
    
    const component = designComponents.find(c => c.id === selectedComponent.id);
    if (!component) return;
    
    const editContent = document.getElementById('editContent');
    const editTitle = document.getElementById('editTitle');
    const editSubtitle = document.getElementById('editSubtitle');
    const editColor = document.getElementById('editColor');
    const editBtnText = document.getElementById('editBtnText');
    const editBtnUrl = document.getElementById('editBtnUrl');
    
    if (editContent) component.content.text = editContent.value;
    if (editTitle) component.content.title = editTitle.value;
    if (editSubtitle) component.content.subtitle = editSubtitle.value;
    if (editColor) component.content.backgroundColor = editColor.value;
    if (editBtnText) component.content.text = editBtnText.value;
    if (editBtnUrl) component.content.url = editBtnUrl.value;
    
    renderCanvas();
    saveDesign();
    saveToHistory();
    closeEditModal();
    notify('✓ Component updated', 'success');
}

function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
}

function moveUp(index) {
    if (index > 0) {
        [designComponents[index - 1], designComponents[index]] = [designComponents[index], designComponents[index - 1]];
        renderCanvas();
        saveDesign();
        saveToHistory();
    }
}

function moveDown(index) {
    if (index < designComponents.length - 1) {
        [designComponents[index], designComponents[index + 1]] = [designComponents[index + 1], designComponents[index]];
        renderCanvas();
        saveDesign();
        saveToHistory();
    }
}

function duplicateComponent(componentId) {
    const component = designComponents.find(c => c.id === componentId);
    if (!component) return;
    
    const newComponent = JSON.parse(JSON.stringify(component));
    newComponent.id = `comp_${++componentIdCounter}`;
    
    const index = designComponents.findIndex(c => c.id === componentId);
    designComponents.splice(index + 1, 0, newComponent);
    
    renderCanvas();
    saveDesign();
    saveToHistory();
    notify('✓ Component duplicated', 'success');
}

function deleteComponent(componentId) {
    if (!confirm('Delete this component?')) return;
    
    designComponents = designComponents.filter(c => c.id !== componentId);
    renderCanvas();
    saveDesign();
    saveToHistory();
    notify('✓ Component deleted', 'success');
}

function saveDesign() {
    if (storeId) {
        localStorage.setItem(`design_${storeId}`, JSON.stringify(designComponents));
    }
}

function saveToHistory() {
    historyIndex++;
    history = history.slice(0, historyIndex);
    history.push(JSON.parse(JSON.stringify(designComponents)));
}

function undoAction() {
    if (historyIndex > 0) {
        historyIndex--;
        designComponents = JSON.parse(JSON.stringify(history[historyIndex]));
        renderCanvas();
        saveDesign();
        notify('↶ Undo', 'info');
    }
}

function redoAction() {
    if (historyIndex < history.length - 1) {
        historyIndex++;
        designComponents = JSON.parse(JSON.stringify(history[historyIndex]));
        renderCanvas();
        saveDesign();
        notify('↷ Redo', 'info');
    }
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'z') {
                e.preventDefault();
                undoAction();
            }
            if (e.key === 'y') {
                e.preventDefault();
                redoAction();
            }
        }
        if (e.key === 'Delete' && selectedComponent) {
            deleteComponent(selectedComponent.id);
        }
    });
}

function setupComponentSearch() {
    const searchInput = document.getElementById('componentSearch');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.component-item');
        
        items.forEach(item => {
            const name = item.querySelector('.component-name') || item;
            const desc = item.querySelector('.component-desc') || item;
            const nameText = name.textContent.toLowerCase();
            const descText = desc.textContent.toLowerCase();
            item.style.display = (nameText.includes(query) || descText.includes(query)) ? '' : 'none';
        });
    });
}

function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.component-category').forEach(cat => cat.classList.remove('active'));
    
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    document.querySelectorAll(`[data-tab="${tab}"]`).forEach(el => el.classList.add('active'));
}

function switchPropTab(tab) {
    document.querySelectorAll('.prop-tab').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

function zoomIn() {
    currentZoom = Math.min(200, currentZoom + 10);
    setZoom(currentZoom);
}

function zoomOut() {
    currentZoom = Math.max(50, currentZoom - 10);
    setZoom(currentZoom);
}

function setZoom(value) {
    currentZoom = parseInt(value);
    const slider = document.getElementById('zoomSlider');
    const level = document.getElementById('zoomLevel');
    if (slider) slider.value = currentZoom;
    if (level) level.textContent = currentZoom + '%';
    renderCanvas();
}

function toggleGrid() {
    const canvas = document.getElementById('canvas');
    canvas.style.backgroundImage = canvas.style.backgroundImage ? '' : 'linear-gradient(0deg, transparent 24%, rgba(100,100,100,.05) 25%, rgba(100,100,100,.05) 26%, transparent 27%, transparent 74%, rgba(100,100,100,.05) 75%, rgba(100,100,100,.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(100,100,100,.05) 25%, rgba(100,100,100,.05) 26%, transparent 27%, transparent 74%, rgba(100,100,100,.05) 75%, rgba(100,100,100,.05) 76%, transparent 77%, transparent)';
    canvas.style.backgroundSize = '50px 50px';
    notify('Grid ' + (canvas.style.backgroundImage ? 'ON' : 'OFF'), 'info');
}

function toggleRulers() {
    notify('Rulers feature coming soon!', 'info');
}

function previewStore() {
    const modal = document.getElementById('previewModal');
    const content = document.getElementById('previewContent');
    
    let html = '<div style="width: 100%; background: white; padding: 20px;">';
    
    designComponents.forEach(component => {
        const element = createComponentElement(component, 0);
        const wrapper = element.querySelector('.component-wrapper');
        if (wrapper) {
            html += wrapper.innerHTML.split('<div class="component-controls">')[0];
        }
    });
    
    html += '</div>';
    content.innerHTML = html;
    modal.classList.add('active');
}

function closePreviewModal() {
    document.getElementById('previewModal').classList.remove('active');
}

function setPreviewDevice(device) {
    document.querySelectorAll('.preview-device-btn').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    const content = document.getElementById('previewContent');
    const widths = { desktop: '100%', tablet: '768px', mobile: '375px' };
    content.style.width = widths[device] || '100%';
    content.style.margin = '0 auto';
}

function publishStore() {
    saveDesign();
    alert('✓ Your store has been published!\n\nStore URL: stabledrop.com/stores/' + storeId);
    notify('🚀 Store published successfully!', 'success');
}

function exitDesigner() {
    if (confirm('Exit designer? Your changes are auto-saved.')) {
        saveDesign();
        window.location.href = 'homepage.html';
    }
}

function goHome() {
    exitDesigner();
}

function notify(message, type = 'info') {
    const container = document.getElementById('notifications');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    const editModal = document.getElementById('editModal');
    const previewModal = document.getElementById('previewModal');
    
    if (e.target === editModal) closeEditModal();
    if (e.target === previewModal) closePreviewModal();
});
