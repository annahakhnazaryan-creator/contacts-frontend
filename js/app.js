// Main Application Module
const App = {
  contacts: [],
  editingContactId: null,

  // DOM Elements
  elements: {
    // Auth elements
    authSection: document.getElementById('authSection'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    loginError: document.getElementById('loginError'),
    registerError: document.getElementById('registerError'),
    authTabs: document.querySelectorAll('.auth-tab'),

    // Main content elements
    mainContent: document.getElementById('mainContent'),
    userInfo: document.getElementById('userInfo'),
    userName: document.getElementById('userName'),
    logoutBtn: document.getElementById('logoutBtn'),

    // Contact form elements
    contactForm: document.getElementById('contactForm'),
    formTitle: document.getElementById('formTitle'),
    contactId: document.getElementById('contactId'),
    contactName: document.getElementById('contactName'),
    contactEmail: document.getElementById('contactEmail'),
    contactPhone: document.getElementById('contactPhone'),
    contactAddress: document.getElementById('contactAddress'),
    contactNotes: document.getElementById('contactNotes'),
    submitBtn: document.getElementById('submitBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
    contactError: document.getElementById('contactError'),

    // Contacts list elements
    contactsList: document.getElementById('contactsList'),
    searchInput: document.getElementById('searchInput'),

    // Modal elements
    deleteModal: document.getElementById('deleteModal'),
    confirmDelete: document.getElementById('confirmDelete'),
    cancelDelete: document.getElementById('cancelDelete')
  },

  // Initialize the application
  init() {
    this.bindEvents();
    this.checkAuth();
  },

  // Bind all event listeners
  bindEvents() {
    // Auth tabs
    this.elements.authTabs.forEach(tab => {
      tab.addEventListener('click', (e) => this.switchAuthTab(e.target.dataset.tab));
    });

    // Auth forms
    this.elements.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    this.elements.registerForm.addEventListener('submit', (e) => this.handleRegister(e));

    // Logout
    this.elements.logoutBtn.addEventListener('click', () => this.handleLogout());

    // Contact form
    this.elements.contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
    this.elements.cancelBtn.addEventListener('click', () => this.resetContactForm());

    // Search
    this.elements.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));

    // Delete modal
    this.elements.cancelDelete.addEventListener('click', () => this.hideDeleteModal());
    this.elements.deleteModal.addEventListener('click', (e) => {
      if (e.target === this.elements.deleteModal) {
        this.hideDeleteModal();
      }
    });
  },

  // Check authentication status
  checkAuth() {
    if (API.auth.isAuthenticated()) {
      this.showMainContent();
      this.loadContacts();
    } else {
      this.showAuthSection();
    }
  },

  // Switch between login and register tabs
  switchAuthTab(tab) {
    this.elements.authTabs.forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

    if (tab === 'login') {
      this.elements.loginForm.style.display = 'block';
      this.elements.registerForm.style.display = 'none';
    } else {
      this.elements.loginForm.style.display = 'none';
      this.elements.registerForm.style.display = 'block';
    }

    // Clear errors
    this.elements.loginError.textContent = '';
    this.elements.registerError.textContent = '';
  },

  // Handle login
  async handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      this.elements.loginError.textContent = '';
      await API.auth.login(email, password);
      this.elements.loginForm.reset();
      this.showMainContent();
      this.loadContacts();
    } catch (error) {
      this.elements.loginError.textContent = error.message;
    }
  },

  // Handle registration
  async handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    try {
      this.elements.registerError.textContent = '';
      await API.auth.register(name, email, password);
      this.elements.registerForm.reset();
      this.showMainContent();
      this.loadContacts();
    } catch (error) {
      this.elements.registerError.textContent = error.message;
    }
  },

  // Handle logout
  handleLogout() {
    API.auth.logout();
    this.contacts = [];
    this.showAuthSection();
  },

  // Show auth section
  showAuthSection() {
    this.elements.authSection.style.display = 'flex';
    this.elements.mainContent.style.display = 'none';
    this.elements.userInfo.style.display = 'none';
  },

  // Show main content
  showMainContent() {
    const user = API.getUser();
    this.elements.authSection.style.display = 'none';
    this.elements.mainContent.style.display = 'grid';
    this.elements.userInfo.style.display = 'flex';
    this.elements.userName.textContent = user ? `Welcome, ${user.name}` : '';
  },

  // Load contacts
  async loadContacts() {
    try {
      this.elements.contactsList.innerHTML = '<div class="loading">Loading contacts...</div>';
      this.contacts = await API.contacts.getAll();
      this.renderContacts(this.contacts);
    } catch (error) {
      this.elements.contactsList.innerHTML = `<div class="error-message">${error.message}</div>`;
    }
  },

  // Render contacts list
  renderContacts(contacts) {
    if (contacts.length === 0) {
      this.elements.contactsList.innerHTML = '<div class="no-contacts">No contacts found. Add your first contact!</div>';
      return;
    }

    this.elements.contactsList.innerHTML = contacts.map(contact => `
      <div class="contact-card" data-id="${contact._id}">
        <div class="contact-info">
          <h3>${this.escapeHtml(contact.name)}</h3>
          ${contact.email ? `<p><span>Email:</span> ${this.escapeHtml(contact.email)}</p>` : ''}
          ${contact.phone ? `<p><span>Phone:</span> ${this.escapeHtml(contact.phone)}</p>` : ''}
          ${contact.address ? `<p><span>Address:</span> ${this.escapeHtml(contact.address)}</p>` : ''}
          ${contact.notes ? `<div class="contact-notes">${this.escapeHtml(contact.notes)}</div>` : ''}
        </div>
        <div class="contact-actions">
          <button class="btn btn-outline btn-sm" onclick="App.editContact('${contact._id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="App.showDeleteModal('${contact._id}')">Delete</button>
        </div>
      </div>
    `).join('');
  },

  // Handle contact form submit
  async handleContactSubmit(e) {
    e.preventDefault();

    const contact = {
      name: this.elements.contactName.value.trim(),
      email: this.elements.contactEmail.value.trim(),
      phone: this.elements.contactPhone.value.trim(),
      address: this.elements.contactAddress.value.trim(),
      notes: this.elements.contactNotes.value.trim()
    };

    try {
      this.elements.contactError.textContent = '';
      this.elements.submitBtn.disabled = true;

      if (this.editingContactId) {
        await API.contacts.update(this.editingContactId, contact);
      } else {
        await API.contacts.create(contact);
      }

      this.resetContactForm();
      await this.loadContacts();
    } catch (error) {
      this.elements.contactError.textContent = error.message;
    } finally {
      this.elements.submitBtn.disabled = false;
    }
  },

  // Edit contact
  editContact(id) {
    const contact = this.contacts.find(c => c._id === id);
    if (!contact) return;

    this.editingContactId = id;
    this.elements.formTitle.textContent = 'Edit Contact';
    this.elements.submitBtn.textContent = 'Update Contact';
    this.elements.cancelBtn.style.display = 'block';

    this.elements.contactName.value = contact.name || '';
    this.elements.contactEmail.value = contact.email || '';
    this.elements.contactPhone.value = contact.phone || '';
    this.elements.contactAddress.value = contact.address || '';
    this.elements.contactNotes.value = contact.notes || '';

    // Scroll to form
    this.elements.contactForm.scrollIntoView({ behavior: 'smooth' });
  },

  // Reset contact form
  resetContactForm() {
    this.editingContactId = null;
    this.elements.formTitle.textContent = 'Add New Contact';
    this.elements.submitBtn.textContent = 'Add Contact';
    this.elements.cancelBtn.style.display = 'none';
    this.elements.contactForm.reset();
    this.elements.contactError.textContent = '';
  },

  // Show delete modal
  showDeleteModal(id) {
    this.deleteContactId = id;
    this.elements.deleteModal.classList.add('active');
    
    // Set up confirm delete handler
    this.elements.confirmDelete.onclick = () => this.deleteContact();
  },

  // Hide delete modal
  hideDeleteModal() {
    this.elements.deleteModal.classList.remove('active');
    this.deleteContactId = null;
  },

  // Delete contact
  async deleteContact() {
    if (!this.deleteContactId) return;

    try {
      this.elements.confirmDelete.disabled = true;
      await API.contacts.delete(this.deleteContactId);
      this.hideDeleteModal();
      await this.loadContacts();
      
      // Reset form if editing the deleted contact
      if (this.editingContactId === this.deleteContactId) {
        this.resetContactForm();
      }
    } catch (error) {
      alert(error.message);
    } finally {
      this.elements.confirmDelete.disabled = false;
    }
  },

  // Handle search
  handleSearch(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) {
      this.renderContacts(this.contacts);
      return;
    }

    const filtered = this.contacts.filter(contact => {
      return (
        contact.name.toLowerCase().includes(searchTerm) ||
        (contact.email && contact.email.toLowerCase().includes(searchTerm)) ||
        (contact.phone && contact.phone.toLowerCase().includes(searchTerm)) ||
        (contact.address && contact.address.toLowerCase().includes(searchTerm)) ||
        (contact.notes && contact.notes.toLowerCase().includes(searchTerm))
      );
    });

    this.renderContacts(filtered);
  },

  // Escape HTML to prevent XSS
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
