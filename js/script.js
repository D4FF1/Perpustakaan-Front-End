// Data Dummy untuk Sistem Perpustakaan

// Data buku
let books = [
    {
        id: 1,
        title: "Pemrograman JavaScript Modern",
        author: "Alex Chandra",
        category: "Teknologi",
        year: 2022,
        total: 5,
        available: 3,
        status: "tersedia",
        isbn: "978-623-123-456-7",
        publisher: "Penerbit Informatika",
        location: "A-12",
        description: "Buku komprehensif tentang JavaScript modern untuk pengembangan web",
        rating: 4.5
    },
    {
        id: 2,
        title: "Machine Learning untuk Pemula",
        author: "Budi Santoso",
        category: "Teknologi",
        year: 2021,
        total: 5,
        available: 2,
        status: "dipinjam",
        isbn: "978-623-123-457-4",
        publisher: "Penerbit AI Indonesia",
        location: "A-13",
        description: "Pengantar machine learning dengan contoh implementasi Python",
        rating: 4.2
    },
    {
        id: 3,
        title: "Sejarah Indonesia Modern",
        author: "Prof. Dr. Anwar Ibrahim",
        category: "Sejarah",
        year: 2020,
        total: 5,
        available: 1,
        status: "habis",
        isbn: "978-623-123-458-1",
        publisher: "Penerbit Sejarah Nusantara",
        location: "B-05",
        description: "Analisis sejarah Indonesia dari masa kemerdekaan hingga reformasi",
        rating: 4.0
    },
    {
        id: 4,
        title: "Filsafat Ilmu Pengetahuan",
        author: "Dr. Siti Aminah",
        category: "Filsafat",
        year: 2019,
        total: 3,
        available: 2,
        status: "tersedia",
        isbn: "978-623-123-459-8",
        publisher: "Penerbit Filsafat",
        location: "C-08",
        description: "Pengantar filsafat ilmu dan perkembangan pemikiran ilmiah",
        rating: 4.0
    },
    {
        id: 5,
        title: "Kimia Dasar untuk Universitas",
        author: "Dr. Rudi Hartono",
        category: "Sains",
        year: 2023,
        total: 7,
        available: 5,
        status: "tersedia",
        isbn: "978-623-123-460-4",
        publisher: "Penerbit Sains Indonesia",
        location: "D-03",
        description: "Buku teks kimia dasar untuk mahasiswa tingkat pertama",
        rating: 5.0
    },
    {
        id: 6,
        title: "Seni Rupa Modern Indonesia",
        author: "Maya Indah",
        category: "Seni",
        year: 2022,
        total: 4,
        available: 1,
        status: "dipinjam",
        isbn: "978-623-123-461-1",
        publisher: "Penerbit Seni Nusantara",
        location: "E-11",
        description: "Perkembangan seni rupa modern Indonesia abad 20-21",
        rating: 3.5
    },
    {
        id: 7,
        title: "Manajemen Bisnis Digital",
        author: "Andi Wijaya",
        category: "Bisnis",
        year: 2023,
        total: 6,
        available: 4,
        status: "tersedia",
        isbn: "978-623-123-462-8",
        publisher: "Penerbit Bisnis Digital",
        location: "F-07",
        description: "Strategi manajemen bisnis di era digital",
        rating: 3.5
    },
    {
        id: 8,
        title: "Kesehatan Mental di Era Digital",
        author: "Dr. Linda Sari",
        category: "Kesehatan",
        year: 2021,
        total: 4,
        available: 0,
        status: "habis",
        isbn: "978-623-123-463-5",
        publisher: "Penerbit Kesehatan",
        location: "G-02",
        description: "Panduan menjaga kesehatan mental di tengah perkembangan teknologi",
        rating: 4.0
    },
    {
        id: 9,
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        category: "Sastra",
        year: 2005,
        total: 8,
        available: 2,
        status: "dipinjam",
        isbn: "978-623-123-464-2",
        publisher: "Bentang Pustaka",
        location: "H-09",
        description: "Novel inspiratif tentang perjuangan pendidikan anak-anak Belitung",
        rating: 5.0
    },
    {
        id: 10,
        title: "Pendidikan Karakter untuk Anak",
        author: "Prof. Dr. Bambang Setyo",
        category: "Pendidikan",
        year: 2020,
        total: 5,
        available: 3,
        status: "tersedia",
        isbn: "978-623-123-465-9",
        publisher: "Penerbit Pendidikan",
        location: "I-04",
        description: "Panduan pengembangan karakter anak usia dini",
        rating: 4.5
    }
];

// Data riwayat peminjaman
let borrowingHistory = [
    {
        id: "TRX-2023-001",
        bookId: 2,
        bookTitle: "Machine Learning untuk Pemula",
        bookAuthor: "Budi Santoso",
        borrower: "Daffi Nafeeza",
        borrowerId: "MEM-023",
        borrowDate: "2023-11-10",
        dueDate: "2023-11-24",
        returnDate: null,
        status: "dipinjam",
        condition: null,
        fine: 0,
        notes: "Peminjaman untuk penelitian",
        extended: false
    },
    {
        id: "TRX-2023-002",
        bookId: 6,
        bookTitle: "Seni Rupa Modern Indonesia",
        bookAuthor: "Maya Indah",
        borrower: "Ahmad Fauzi",
        borrowerId: "MEM-045",
        borrowDate: "2023-11-05",
        dueDate: "2023-11-19",
        returnDate: null,
        status: "dipinjam",
        condition: null,
        fine: 0,
        notes: "Peminjaman untuk tugas kuliah",
        extended: false
    },
    {
        id: "TRX-2023-003",
        bookId: 9,
        bookTitle: "Laskar Pelangi",
        bookAuthor: "Andrea Hirata",
        borrower: "Siti Nurhaliza",
        borrowerId: "MEM-012",
        borrowDate: "2023-11-01",
        dueDate: "2023-11-15",
        returnDate: "2023-11-15",
        status: "dikembalikan",
        condition: "baik",
        fine: 0,
        notes: "Buku dikembalikan tepat waktu",
        extended: false
    },
    {
        id: "TRX-2023-004",
        bookId: 1,
        bookTitle: "Pemrograman JavaScript Modern",
        bookAuthor: "Alex Chandra",
        borrower: "Dewi Sartika",
        borrowerId: "MEM-067",
        borrowDate: "2023-10-25",
        dueDate: "2023-11-08",
        returnDate: "2023-11-10",
        status: "dikembalikan",
        condition: "baik",
        fine: 2000,
        notes: "Terlambat 2 hari, denda Rp 2.000",
        extended: false
    },
    {
        id: "TRX-2023-005",
        bookId: 3,
        bookTitle: "Sejarah Indonesia Modern",
        bookAuthor: "Prof. Dr. Anwar Ibrahim",
        borrower: "Budi Santoso",
        borrowerId: "MEM-034",
        borrowDate: "2023-10-20",
        dueDate: "2023-11-03",
        returnDate: "2023-11-03",
        status: "dikembalikan",
        condition: "rusak_ringan",
        fine: 5000,
        notes: "Halaman 45 robek, denda Rp 5.000",
        extended: true
    }
];

// Data kategori
let categories = [
    { id: 1, name: "Teknologi", description: "Buku tentang pemrograman, jaringan, dan teknologi informasi", bookCount: 42, icon: "laptop-code", color: "blue", status: "active" },
    { id: 2, name: "Sastra", description: "Novel, puisi, dan karya sastra Indonesia & dunia", bookCount: 28, icon: "book-open", color: "purple", status: "active" },
    { id: 3, name: "Sejarah", description: "Sejarah Indonesia dan dunia, biografi, peradaban", bookCount: 19, icon: "landmark", color: "yellow", status: "active" },
    { id: 4, name: "Filsafat", description: "Pemikiran filsafat, etika, logika, dan epistemologi", bookCount: 15, icon: "brain", color: "red", status: "active" },
    { id: 5, name: "Sains", description: "Fisika, kimia, biologi, dan ilmu pengetahuan alam", bookCount: 22, icon: "flask", color: "green", status: "active" },
    { id: 6, name: "Seni", description: "Seni rupa, musik, desain, dan teori seni", bookCount: 14, icon: "palette", color: "pink", status: "active" },
    { id: 7, name: "Bisnis", description: "Manajemen, pemasaran, kewirausahaan, ekonomi", bookCount: 18, icon: "chart-line", color: "indigo", status: "active" },
    { id: 8, name: "Kesehatan", description: "Kedokteran, nutrisi, olahraga, dan kesehatan mental", bookCount: 12, icon: "heartbeat", color: "teal", status: "active" },
    { id: 9, name: "Pendidikan", description: "Teori pendidikan, metode pembelajaran, kurikulum", bookCount: 10, icon: "graduation-cap", color: "orange", status: "active" }
];

// Data user (anggota)
let users = [
    {
        id: 1,
        name: "Daffi Nafeeza",
        email: "daffinafeeza@gmail.com",
        password: "password123",
        memberId: "MEM-023",
        phone: "081234567890",
        address: "Jl. Merdeka No. 123, Jakarta",
        joinDate: "2021-03-15",
        expiryDate: "2024-03-15",
        status: "active",
        type: "regular",
        favoriteCategories: ["Teknologi", "Sastra", "Sains", "Sejarah"],
        borrowedBooks: [2, 6, 9], // IDs buku yang sedang dipinjam
        totalBorrowed: 27,
        rating: 4.5,
        onTimePercentage: 89
    }
];

// Variabel global
let currentPage = 1;
const itemsPerPage = 10;
let currentBookIdForBorrow = null;
let currentBookIdForReturn = null;
let currentUser = null; // User yang sedang login

// Fungsi untuk menyimpan data ke localStorage
function saveDataToStorage() {
    localStorage.setItem('libraryBooks', JSON.stringify(books));
    localStorage.setItem('libraryBorrowingHistory', JSON.stringify(borrowingHistory));
    localStorage.setItem('libraryCategories', JSON.stringify(categories));
    localStorage.setItem('libraryUsers', JSON.stringify(users));
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
}

// Fungsi untuk memuat data dari localStorage
function loadDataFromStorage() {
    const savedBooks = localStorage.getItem('libraryBooks');
    const savedHistory = localStorage.getItem('libraryBorrowingHistory');
    const savedCategories = localStorage.getItem('libraryCategories');
    const savedUsers = localStorage.getItem('libraryUsers');
    const savedCurrentUser = localStorage.getItem('currentUser');
    
    if (savedBooks) books = JSON.parse(savedBooks);
    if (savedHistory) borrowingHistory = JSON.parse(savedHistory);
    if (savedCategories) categories = JSON.parse(savedCategories);
    if (savedUsers) users = JSON.parse(savedUsers);
    if (savedCurrentUser) currentUser = JSON.parse(savedCurrentUser);
}

// Inisialisasi data jika belum ada di localStorage
function initializeData() {
    if (!localStorage.getItem('libraryBooks')) {
        saveDataToStorage();
    } else {
        loadDataFromStorage();
    }
}

// Fungsi untuk mendapatkan status badge
function getStatusBadge(status) {
    switch(status) {
        case 'tersedia':
            return '<span class="px-3 py-1 text-xs rounded-full bg-green-100 text-green-800">Tersedia</span>';
        case 'dipinjam':
            return '<span class="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Sedang Dipinjam</span>';
        case 'habis':
            return '<span class="px-3 py-1 text-xs rounded-full bg-red-100 text-red-800">Stok Habis</span>';
        default:
            return '<span class="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-800">Unknown</span>';
    }
}

// Fungsi untuk mendapatkan status badge riwayat
function getHistoryStatusBadge(status) {
    switch(status) {
        case 'dikembalikan':
            return '<span class="px-3 py-1 text-xs rounded-full bg-green-100 text-green-800">Dikembalikan</span>';
        case 'dipinjam':
            return '<span class="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Dipinjam</span>';
        case 'terlambat':
            return '<span class="px-3 py-1 text-xs rounded-full bg-red-100 text-red-800">Terlambat</span>';
        default:
            return '<span class="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-800">Unknown</span>';
    }
}

// Fungsi untuk format tanggal
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// Fungsi untuk menghitung sisa hari
function getRemainingDays(dueDateString) {
    if (!dueDateString) return 0;
    
    const dueDate = new Date(dueDateString);
    const today = new Date();
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
}

// Fungsi untuk mendapatkan rating bintang
function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// ==================== FUNGSI UNTUK ADMIN ====================

// Fungsi untuk menampilkan data buku di halaman buku.html (admin)
function renderBooksTable(filteredBooks = null) {
    const tableBody = document.getElementById('booksTableBody');
    if (!tableBody) return;
    
    const booksToRender = filteredBooks || books;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedBooks = booksToRender.slice(startIndex, endIndex);
    
    let html = '';
    
    if (paginatedBooks.length === 0) {
        html = `
            <tr>
                <td colspan="7" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-book text-3xl mb-3 text-gray-300"></i>
                    <p class="text-lg">Tidak ada buku ditemukan</p>
                    <p class="text-sm">Coba ubah filter pencarian Anda</p>
                </td>
            </tr>
        `;
    } else {
        paginatedBooks.forEach(book => {
            html += `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4">
                        <div class="font-medium text-gray-900">${book.title}</div>
                        <div class="text-sm text-gray-500">ISBN: ${book.isbn || '-'}</div>
                    </td>
                    <td class="px-6 py-4">${book.author}</td>
                    <td class="px-6 py-4">
                        <span class="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-800">${book.category}</span>
                    </td>
                    <td class="px-6 py-4">${book.year}</td>
                    <td class="px-6 py-4">
                        <div class="flex items-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mr-2">
                                <div class="bg-green-600 h-2 rounded-full" style="width: ${(book.available / book.total) * 100}%"></div>
                            </div>
                            <span>${book.available}/${book.total}</span>
                        </div>
                    </td>
                    <td class="px-6 py-4">${getStatusBadge(book.status)}</td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            ${book.available > 0 ? `<button onclick="openBorrowModal(${book.id})" class="text-blue-600 hover:text-blue-800" title="Pinjam Buku">
                                <i class="fas fa-handshake"></i>
                            </button>` : ''}
                            ${book.status === 'dipinjam' ? `<button onclick="openReturnModal(${book.id})" class="text-green-600 hover:text-green-800" title="Kembalikan Buku">
                                <i class="fas fa-undo"></i>
                            </button>` : ''}
                            <button onclick="editBook(${book.id})" class="text-yellow-600 hover:text-yellow-800" title="Edit Buku">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="deleteBook(${book.id})" class="text-red-600 hover:text-red-800" title="Hapus Buku">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });
    }
    
    tableBody.innerHTML = html;
    
    // Update informasi pagination
    updatePaginationInfo(booksToRender.length);
    
    // Update statistik
    updateBookStats();
}

// Fungsi untuk update informasi pagination
function updatePaginationInfo(totalItems) {
    const startRow = document.getElementById('startRow');
    const endRow = document.getElementById('endRow');
    const totalBooks = document.getElementById('totalBooks');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    
    if (startRow) startRow.textContent = Math.min((currentPage - 1) * itemsPerPage + 1, totalItems);
    if (endRow) endRow.textContent = Math.min(currentPage * itemsPerPage, totalItems);
    if (totalBooks) totalBooks.textContent = totalItems;
    
    if (prevPageBtn) {
        prevPageBtn.disabled = currentPage === 1;
        if (prevPageBtn.disabled) {
            prevPageBtn.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            prevPageBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
    
    if (nextPageBtn) {
        nextPageBtn.disabled = currentPage * itemsPerPage >= totalItems;
        if (nextPageBtn.disabled) {
            nextPageBtn.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            nextPageBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
}

// Fungsi untuk update statistik buku
function updateBookStats() {
    const availableBooks = books.filter(book => book.status === 'tersedia').length;
    const borrowedBooks = books.filter(book => book.status === 'dipinjam').length;
    const outOfStockBooks = books.filter(book => book.status === 'habis').length;
    
    const availableElement = document.getElementById('availableBooks');
    const borrowedElement = document.getElementById('borrowedBooks');
    const outOfStockElement = document.getElementById('outOfStockBooks');
    
    if (availableElement) availableElement.textContent = availableBooks;
    if (borrowedElement) borrowedElement.textContent = borrowedBooks;
    if (outOfStockElement) outOfStockElement.textContent = outOfStockBooks;
}

// Fungsi untuk filter buku (admin)
function filterBooks() {
    const searchTerm = document.getElementById('searchBook')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('filterCategory')?.value || '';
    const statusFilter = document.getElementById('filterStatus')?.value || '';
    
    let filtered = books;
    
    // Filter berdasarkan pencarian
    if (searchTerm) {
        filtered = filtered.filter(book => 
            book.title.toLowerCase().includes(searchTerm) || 
            book.author.toLowerCase().includes(searchTerm) ||
            book.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter berdasarkan kategori
    if (categoryFilter) {
        filtered = filtered.filter(book => book.category === categoryFilter);
    }
    
    // Filter berdasarkan status
    if (statusFilter) {
        filtered = filtered.filter(book => book.status === statusFilter);
    }
    
    // Reset ke halaman 1 saat filter diterapkan
    currentPage = 1;
    
    renderBooksTable(filtered);
}

// Fungsi untuk reset filter
function resetFilter() {
    const searchInput = document.getElementById('searchBook');
    const categorySelect = document.getElementById('filterCategory');
    const statusSelect = document.getElementById('filterStatus');
    
    if (searchInput) searchInput.value = '';
    if (categorySelect) categorySelect.value = '';
    if (statusSelect) statusSelect.value = '';
    
    currentPage = 1;
    renderBooksTable();
}

// Fungsi untuk open modal pinjam buku (admin)
function openBorrowModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    currentBookIdForBorrow = bookId;
    
    const modal = document.getElementById('borrowModal');
    const bookTitle = document.getElementById('borrowBookTitle');
    const bookAuthor = document.getElementById('borrowBookAuthor');
    const borrowDate = document.getElementById('borrowDate');
    const returnDate = document.getElementById('returnDate');
    
    if (bookTitle) bookTitle.textContent = book.title;
    if (bookAuthor) bookAuthor.textContent = `Oleh: ${book.author}`;
    
    // Set tanggal default
    const today = new Date();
    const twoWeeksLater = new Date();
    twoWeeksLater.setDate(today.getDate() + 14);
    
    if (borrowDate) borrowDate.valueAsDate = today;
    if (returnDate) returnDate.valueAsDate = twoWeeksLater;
    
    if (modal) modal.classList.remove('hidden');
}

// Fungsi untuk close modal pinjam buku (admin)
function closeBorrowModal() {
    const modal = document.getElementById('borrowModal');
    if (modal) modal.classList.add('hidden');
    currentBookIdForBorrow = null;
}

// Fungsi untuk pinjam buku (admin)
function borrowBook(event) {
    if (event) event.preventDefault();
    
    const borrowerName = document.getElementById('borrowerName')?.value;
    const borrowDate = document.getElementById('borrowDate')?.value;
    const returnDate = document.getElementById('returnDate')?.value;
    
    if (!borrowerName || !borrowDate || !returnDate) {
        alert('Harap isi semua field yang diperlukan');
        return;
    }
    
    const book = books.find(b => b.id === currentBookIdForBorrow);
    if (!book) return;
    
    // Validasi stok
    if (book.available <= 0) {
        alert('Maaf, stok buku ini sedang habis');
        return;
    }
    
    // Update stok buku
    book.available -= 1;
    
    // Update status buku
    if (book.available === 0) {
        book.status = 'habis';
    } else if (book.available < book.total) {
        book.status = 'dipinjam';
    }
    
    // Generate transaction ID
    const transactionId = `TRX-${new Date().getFullYear()}-${String(borrowingHistory.length + 1).padStart(3, '0')}`;
    
    // Tambahkan ke riwayat peminjaman
    borrowingHistory.unshift({
        id: transactionId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
        borrower: borrowerName,
        borrowerId: `MEM-${String(Math.floor(Math.random() * 100)).padStart(3, '0')}`,
        borrowDate: borrowDate,
        dueDate: returnDate,
        returnDate: null,
        status: 'dipinjam',
        condition: null,
        fine: 0,
        notes: 'Peminjaman baru',
        extended: false
    });
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    // Tutup modal
    closeBorrowModal();
    
    // Refresh tampilan buku
    renderBooksTable();
    
    // Tampilkan pesan sukses
    alert(`Buku "${book.title}" berhasil dipinjam oleh ${borrowerName}`);
}

// Fungsi untuk open modal pengembalian buku (admin)
function openReturnModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    currentBookIdForReturn = bookId;
    
    const modal = document.getElementById('returnModal');
    const bookTitle = document.getElementById('returnBookTitle');
    const bookAuthor = document.getElementById('returnBookAuthor');
    
    if (bookTitle) bookTitle.textContent = book.title;
    if (bookAuthor) bookAuthor.textContent = `Oleh: ${book.author}`;
    
    if (modal) modal.classList.remove('hidden');
}

// Fungsi untuk close modal pengembalian (admin)
function closeReturnModal() {
    const modal = document.getElementById('returnModal');
    if (modal) modal.classList.add('hidden');
    currentBookIdForReturn = null;
}

// Fungsi untuk mengembalikan buku (admin)
function returnBook() {
    const book = books.find(b => b.id === currentBookIdForReturn);
    if (!book) return;
    
    const condition = document.getElementById('returnCondition')?.value || 'baik';
    
    // Update stok buku
    book.available += 1;
    
    // Update status buku
    if (book.available > 0) {
        book.status = 'tersedia';
    }
    
    // Update riwayat peminjaman
    const today = new Date().toISOString().split('T')[0];
    const transaction = borrowingHistory.find(t => t.bookId === book.id && t.status === 'dipinjam');
    
    if (transaction) {
        transaction.returnDate = today;
        transaction.status = 'dikembalikan';
        transaction.condition = condition;
        
        // Hitung denda jika terlambat
        const dueDate = new Date(transaction.dueDate);
        const returnDate = new Date(today);
        
        if (returnDate > dueDate) {
            const diffTime = Math.abs(returnDate - dueDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            transaction.fine = diffDays * 1000; // Denda Rp 1.000 per hari
            transaction.notes = `Terlambat ${diffDays} hari, denda Rp ${transaction.fine}`;
        }
    }
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    // Tutup modal
    closeReturnModal();
    
    // Refresh tampilan buku
    renderBooksTable();
    
    // Tampilkan pesan sukses
    alert(`Buku "${book.title}" berhasil dikembalikan`);
}

// Fungsi untuk edit buku
function editBook(bookId) {
    // Redirect ke form edit dengan parameter ID
    window.location.href = `form-buku.html?edit=${bookId}`;
}

// Fungsi untuk hapus buku
function deleteBook(bookId) {
    if (!confirm('Apakah Anda yakin ingin menghapus buku ini?')) return;
    
    const bookIndex = books.findIndex(b => b.id === bookId);
    if (bookIndex !== -1) {
        books.splice(bookIndex, 1);
        
        // Simpan ke localStorage
        saveDataToStorage();
        
        // Refresh tampilan
        renderBooksTable();
        
        alert('Buku berhasil dihapus');
    }
}

// Fungsi untuk menampilkan riwayat peminjaman (admin)
function renderHistoryTable(filteredHistory = null) {
    const tableBody = document.getElementById('historyTableBody');
    if (!tableBody) return;
    
    const historyToRender = filteredHistory || borrowingHistory;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedHistory = historyToRender.slice(startIndex, endIndex);
    
    let html = '';
    
    if (paginatedHistory.length === 0) {
        html = `
            <tr>
                <td colspan="7" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-history text-3xl mb-3 text-gray-300"></i>
                    <p class="text-lg">Tidak ada riwayat ditemukan</p>
                    <p class="text-sm">Coba ubah filter pencarian Anda</p>
                </td>
            </tr>
        `;
    } else {
        paginatedHistory.forEach(transaction => {
            html += `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 font-medium text-gray-900">${transaction.id}</td>
                    <td class="px-6 py-4">
                        <div class="font-medium">${transaction.bookTitle}</div>
                        <div class="text-sm text-gray-500">${transaction.bookAuthor}</div>
                    </td>
                    <td class="px-6 py-4">
                        <div class="font-medium">${transaction.borrower}</div>
                        <div class="text-sm text-gray-500">${transaction.borrowerId}</div>
                    </td>
                    <td class="px-6 py-4">${formatDate(transaction.borrowDate)}</td>
                    <td class="px-6 py-4">${formatDate(transaction.returnDate)}</td>
                    <td class="px-6 py-4">${getHistoryStatusBadge(transaction.status)}</td>
                    <td class="px-6 py-4">
                        <div class="flex space-x-2">
                            <button onclick="viewTransactionDetail('${transaction.id}')" class="text-blue-600 hover:text-blue-800" title="Lihat Detail">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${transaction.status === 'dipinjam' ? `
                            <button onclick="markAsReturned('${transaction.id}')" class="text-green-600 hover:text-green-800" title="Tandai Dikembalikan">
                                <i class="fas fa-check"></i>
                            </button>` : ''}
                        </div>
                    </td>
                </tr>
            `;
        });
    }
    
    tableBody.innerHTML = html;
    
    // Update informasi pagination
    updateHistoryPaginationInfo(historyToRender.length);
    
    // Update statistik
    updateHistoryStats();
}

// Fungsi untuk update informasi pagination riwayat
function updateHistoryPaginationInfo(totalItems) {
    const startRow = document.getElementById('historyStartRow');
    const endRow = document.getElementById('historyEndRow');
    const totalHistory = document.getElementById('totalHistory');
    const prevPageBtn = document.getElementById('historyPrevPage');
    const nextPageBtn = document.getElementById('historyNextPage');
    
    if (startRow) startRow.textContent = Math.min((currentPage - 1) * itemsPerPage + 1, totalItems);
    if (endRow) endRow.textContent = Math.min(currentPage * itemsPerPage, totalItems);
    if (totalHistory) totalHistory.textContent = totalItems;
    
    if (prevPageBtn) {
        prevPageBtn.disabled = currentPage === 1;
        if (prevPageBtn.disabled) {
            prevPageBtn.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            prevPageBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
    
    if (nextPageBtn) {
        nextPageBtn.disabled = currentPage * itemsPerPage >= totalItems;
        if (nextPageBtn.disabled) {
            nextPageBtn.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            nextPageBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
}

// Fungsi untuk update statistik riwayat
function updateHistoryStats() {
    const totalTransactions = borrowingHistory.length;
    const returnedBooks = borrowingHistory.filter(t => t.status === 'dikembalikan').length;
    const borrowedBooks = borrowingHistory.filter(t => t.status === 'dipinjam').length;
    const lateReturns = borrowingHistory.filter(t => t.fine > 0).length;
    
    const totalElement = document.getElementById('totalTransactions');
    const returnedElement = document.getElementById('returnedBooks');
    const borrowedElement = document.getElementById('borrowedBooks');
    const lateElement = document.getElementById('lateReturns');
    
    if (totalElement) totalElement.textContent = totalTransactions;
    if (returnedElement) returnedElement.textContent = returnedBooks;
    if (borrowedElement) borrowedElement.textContent = borrowedBooks;
    if (lateElement) lateElement.textContent = lateReturns;
}

// Fungsi untuk filter riwayat (admin)
function filterHistory() {
    const statusFilter = document.getElementById('filterStatus')?.value || '';
    const dateFilter = document.getElementById('filterDate')?.value || '';
    const borrowerFilter = document.getElementById('filterBorrower')?.value.toLowerCase() || '';
    
    let filtered = borrowingHistory;
    
    // Filter berdasarkan status
    if (statusFilter) {
        filtered = filtered.filter(transaction => transaction.status === statusFilter);
    }
    
    // Filter berdasarkan periode
    if (dateFilter && dateFilter !== 'all') {
        const now = new Date();
        let startDate = new Date();
        
        switch(dateFilter) {
            case 'week':
                startDate.setDate(now.getDate() - 7);
                break;
            case 'month':
                startDate.setMonth(now.getMonth() - 1);
                break;
            case '3months':
                startDate.setMonth(now.getMonth() - 3);
                break;
            case 'year':
                startDate.setFullYear(now.getFullYear() - 1);
                break;
        }
        
        filtered = filtered.filter(transaction => {
            const transactionDate = new Date(transaction.borrowDate);
            return transactionDate >= startDate;
        });
    }
    
    // Filter berdasarkan nama peminjam
    if (borrowerFilter) {
        filtered = filtered.filter(transaction => 
            transaction.borrower.toLowerCase().includes(borrowerFilter)
        );
    }
    
    // Reset ke halaman 1 saat filter diterapkan
    currentPage = 1;
    
    renderHistoryTable(filtered);
}

// Fungsi untuk melihat detail transaksi (admin)
function viewTransactionDetail(transactionId) {
    const transaction = borrowingHistory.find(t => t.id === transactionId);
    if (!transaction) return;
    
    const modal = document.getElementById('detailModal');
    const bookTitle = document.getElementById('detailBookTitle');
    const bookAuthor = document.getElementById('detailBookAuthor');
    const bookCategory = document.getElementById('detailBookCategory');
    const borrower = document.getElementById('detailBorrower');
    const borrowerContact = document.getElementById('detailBorrowerContact');
    const borrowerId = document.getElementById('detailBorrowerId');
    const borrowDate = document.getElementById('detailBorrowDate');
    const dueDate = document.getElementById('detailDueDate');
    const returnDate = document.getElementById('detailReturnDate');
    const status = document.getElementById('detailStatus');
    const condition = document.getElementById('detailCondition');
    const fine = document.getElementById('detailFine');
    const notes = document.getElementById('detailNotes');
    
    // Cari buku untuk mendapatkan kategori
    const book = books.find(b => b.id === transaction.bookId);
    
    if (bookTitle) bookTitle.textContent = transaction.bookTitle;
    if (bookAuthor) bookAuthor.textContent = `Oleh: ${transaction.bookAuthor}`;
    if (bookCategory) bookCategory.textContent = `Kategori: ${book ? book.category : 'Tidak diketahui'}`;
    if (borrower) borrower.textContent = transaction.borrower;
    if (borrowerContact) borrowerContact.textContent = `Email: ${transaction.borrower.toLowerCase().replace(' ', '.')}@email.com`;
    if (borrowerId) borrowerId.textContent = `ID: ${transaction.borrowerId}`;
    if (borrowDate) borrowDate.textContent = formatDate(transaction.borrowDate);
    if (dueDate) dueDate.textContent = formatDate(transaction.dueDate);
    if (returnDate) returnDate.textContent = transaction.returnDate ? formatDate(transaction.returnDate) : '-';
    
    // Set status badge
    if (status) {
        status.innerHTML = getHistoryStatusBadge(transaction.status);
        // Hapus class yang mungkin sudah ada
        status.className = 'px-3 py-1 rounded-full text-sm';
        // Tambah class berdasarkan status
        if (transaction.status === 'dikembalikan') {
            status.classList.add('bg-green-100', 'text-green-800');
        } else if (transaction.status === 'dipinjam') {
            status.classList.add('bg-yellow-100', 'text-yellow-800');
        } else if (transaction.status === 'terlambat') {
            status.classList.add('bg-red-100', 'text-red-800');
        }
    }
    
    if (condition) {
        let conditionText = 'Baik';
        if (transaction.condition === 'rusak_ringan') conditionText = 'Rusak Ringan';
        if (transaction.condition === 'rusak_berat') conditionText = 'Rusak Berat';
        condition.textContent = conditionText;
    }
    
    if (fine) fine.textContent = `Rp ${transaction.fine.toLocaleString('id-ID')}`;
    if (notes) notes.textContent = transaction.notes || 'Tidak ada catatan.';
    
    if (modal) modal.classList.remove('hidden');
}

// Fungsi untuk menandai buku sebagai dikembalikan dari halaman riwayat (admin)
function markAsReturned(transactionId) {
    if (!confirm('Tandai buku sebagai dikembalikan?')) return;
    
    const transaction = borrowingHistory.find(t => t.id === transactionId);
    if (!transaction) return;
    
    // Update transaksi
    transaction.returnDate = new Date().toISOString().split('T')[0];
    transaction.status = 'dikembalikan';
    transaction.condition = 'baik';
    
    // Update buku
    const book = books.find(b => b.id === transaction.bookId);
    if (book) {
        book.available += 1;
        
        // Update status buku
        if (book.available > 0) {
            book.status = 'tersedia';
        }
    }
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    // Refresh tampilan
    renderHistoryTable();
    
    alert('Buku berhasil ditandai sebagai dikembalikan');
}

// Fungsi untuk close modal detail (admin)
function closeDetailModal() {
    const modal = document.getElementById('detailModal');
    if (modal) modal.classList.add('hidden');
}

// ==================== FUNGSI UNTUK USER ====================

// Tampilkan kartu anggota
function showMembershipCard() {
    const modal = document.getElementById('membershipCardModal');
    if (modal) modal.classList.remove('hidden');
}

// Tutup modal kartu anggota
function closeMembershipModal() {
    const modal = document.getElementById('membershipCardModal');
    if (modal) modal.classList.add('hidden');
}

// Cetak kartu anggota
function printMembershipCard() {
    alert('Fungsi cetak kartu anggota akan membuka dialog cetak.');
    // Dalam implementasi nyata, ini akan memicu pencetakan
}

// Simpan kartu anggota
function saveMembershipCard() {
    alert('Kartu anggota berhasil disimpan sebagai gambar.');
    // Dalam implementasi nyata, ini akan mengunduh gambar kartu
}

// Edit profil
function editProfile() {
    const modal = document.getElementById('editProfileModal');
    if (modal) modal.classList.remove('hidden');
}

// Tutup modal edit profil
function closeEditModal() {
    const modal = document.getElementById('editProfileModal');
    if (modal) modal.classList.add('hidden');
}

// Handle form edit profil
function handleEditProfile(event) {
    event.preventDefault();
    
    const name = document.getElementById('editName')?.value;
    const email = document.getElementById('editEmail')?.value;
    const phone = document.getElementById('editPhone')?.value;
    const address = document.getElementById('editAddress')?.value;
    
    if (!name || !email) {
        alert('Nama dan email harus diisi');
        return;
    }
    
    // Update data user
    if (currentUser) {
        currentUser.name = name;
        currentUser.email = email;
        currentUser.phone = phone;
        currentUser.address = address;
        
        // Update di array users juga
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], name, email, phone, address };
        }
        
        // Simpan ke localStorage
        saveDataToStorage();
        
        alert('Profil berhasil diperbarui!');
        closeEditModal();
        
        // Refresh halaman untuk menampilkan perubahan
        setTimeout(() => {
            window.location.reload();
        }, 500);
    }
}

// Upgrade keanggotaan
function upgradeMembership() {
    alert('Fitur upgrade keanggotaan akan mengarahkan ke halaman pembayaran.');
    // Dalam implementasi nyata, ini akan mengarahkan ke halaman pembayaran
}

// Handle form ubah password
function handleChangePassword(event) {
    event.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword')?.value;
    const newPassword = document.getElementById('newPassword')?.value;
    const confirmPassword = document.getElementById('confirmPassword')?.value;
    
    if (!currentPassword || !newPassword || !confirmPassword) {
        alert('Harap isi semua field password');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        alert('Password baru dan konfirmasi password tidak cocok');
        return;
    }
    
    if (newPassword.length < 8) {
        alert('Password baru harus minimal 8 karakter');
        return;
    }
    
    // Validasi password saat ini
    if (currentUser && currentPassword !== currentUser.password) {
        alert('Password saat ini salah');
        return;
    }
    
    // Update password
    if (currentUser) {
        currentUser.password = newPassword;
        
        // Update di array users juga
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].password = newPassword;
        }
        
        // Simpan ke localStorage
        saveDataToStorage();
        
        alert('Password berhasil diubah!');
        event.target.reset();
    }
}

// Fungsi untuk tab di halaman my-books
function setupTabs() {
    const tabBorrowed = document.getElementById('tabBorrowed');
    const tabHistory = document.getElementById('tabHistory');
    const tabReserved = document.getElementById('tabReserved');
    
    const borrowedContent = document.getElementById('borrowedContent');
    const historyContent = document.getElementById('historyContent');
    const reservedContent = document.getElementById('reservedContent');
    
    if (tabBorrowed && tabHistory && tabReserved) {
        tabBorrowed.addEventListener('click', function() {
            tabBorrowed.classList.add('border-blue-600', 'text-blue-600');
            tabBorrowed.classList.remove('border-transparent', 'text-gray-500');
            tabHistory.classList.add('border-transparent', 'text-gray-500');
            tabHistory.classList.remove('border-blue-600', 'text-blue-600');
            tabReserved.classList.add('border-transparent', 'text-gray-500');
            tabReserved.classList.remove('border-blue-600', 'text-blue-600');
            
            if (borrowedContent) borrowedContent.classList.remove('hidden');
            if (historyContent) historyContent.classList.add('hidden');
            if (reservedContent) reservedContent.classList.add('hidden');
        });
        
        tabHistory.addEventListener('click', function() {
            tabHistory.classList.add('border-blue-600', 'text-blue-600');
            tabHistory.classList.remove('border-transparent', 'text-gray-500');
            tabBorrowed.classList.add('border-transparent', 'text-gray-500');
            tabBorrowed.classList.remove('border-blue-600', 'text-blue-600');
            tabReserved.classList.add('border-transparent', 'text-gray-500');
            tabReserved.classList.remove('border-blue-600', 'text-blue-600');
            
            if (historyContent) historyContent.classList.remove('hidden');
            if (borrowedContent) borrowedContent.classList.add('hidden');
            if (reservedContent) reservedContent.classList.add('hidden');
        });
        
        tabReserved.addEventListener('click', function() {
            tabReserved.classList.add('border-blue-600', 'text-blue-600');
            tabReserved.classList.remove('border-transparent', 'text-gray-500');
            tabBorrowed.classList.add('border-transparent', 'text-gray-500');
            tabBorrowed.classList.remove('border-blue-600', 'text-blue-600');
            tabHistory.classList.add('border-transparent', 'text-gray-500');
            tabHistory.classList.remove('border-blue-600', 'text-blue-600');
            
            if (reservedContent) reservedContent.classList.remove('hidden');
            if (borrowedContent) borrowedContent.classList.add('hidden');
            if (historyContent) historyContent.classList.add('hidden');
        });
    }
}

// Fungsi untuk pinjam buku (user)
function userBorrowBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    if (book.available <= 0) {
        alert('Maaf, stok buku ini sedang habis');
        return;
    }
    
    if (!currentUser) {
        alert('Silakan login terlebih dahulu');
        window.location.href = '../index.html';
        return;
    }
    
    // Cek apakah user sudah mencapai batas maksimal pinjaman
    if (currentUser.borrowedBooks && currentUser.borrowedBooks.length >= 5) {
        alert('Anda sudah mencapai batas maksimal peminjaman (5 buku). Silakan kembalikan buku terlebih dahulu.');
        return;
    }
    
    // Tampilkan modal konfirmasi
    const modal = document.getElementById('borrowModal');
    const bookTitle = document.getElementById('borrowBookTitle');
    const bookAuthor = document.getElementById('borrowBookAuthor');
    
    if (bookTitle) bookTitle.textContent = book.title;
    if (bookAuthor) bookAuthor.textContent = `Oleh: ${book.author}`;
    
    // Set tanggal
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 14);
    
    const borrowDateInput = document.getElementById('borrowDate');
    const returnDateInput = document.getElementById('returnDate');
    
    if (borrowDateInput) borrowDateInput.valueAsDate = today;
    if (returnDateInput) returnDateInput.valueAsDate = dueDate;
    
    if (modal) modal.classList.remove('hidden');
    
    // Simpan bookId untuk konfirmasi
    window.currentBookId = bookId;
}

// Konfirmasi pinjam buku (user)
function confirmUserBorrow() {
    const bookId = window.currentBookId;
    if (!bookId) return;
    
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    if (!currentUser) {
        alert('Silakan login terlebih dahulu');
        return;
    }
    
    // Update stok buku
    book.available -= 1;
    
    // Update status buku
    if (book.available === 0) {
        book.status = 'habis';
    } else if (book.available < book.total) {
        book.status = 'dipinjam';
    }
    
    // Tambahkan ke daftar buku yang dipinjam user
    if (!currentUser.borrowedBooks) {
        currentUser.borrowedBooks = [];
    }
    currentUser.borrowedBooks.push(bookId);
    currentUser.totalBorrowed += 1;
    
    // Tambahkan ke riwayat peminjaman
    const transactionId = `TRX-${new Date().getFullYear()}-${String(borrowingHistory.length + 1).padStart(3, '0')}`;
    const today = new Date().toISOString().split('T')[0];
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    const dueDateStr = dueDate.toISOString().split('T')[0];
    
    borrowingHistory.unshift({
        id: transactionId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
        borrower: currentUser.name,
        borrowerId: currentUser.memberId,
        borrowDate: today,
        dueDate: dueDateStr,
        returnDate: null,
        status: 'dipinjam',
        condition: null,
        fine: 0,
        notes: 'Peminjaman oleh anggota',
        extended: false
    });
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    // Tutup modal
    const modal = document.getElementById('borrowModal');
    if (modal) modal.classList.add('hidden');
    
    // Tampilkan pesan sukses
    alert(`Buku "${book.title}" berhasil dipinjam! Jatuh tempo: ${formatDate(dueDateStr)}`);
    
    // Refresh halaman jika di halaman buku
    if (window.location.pathname.includes('books.html')) {
        window.location.reload();
    }
}

// Fungsi untuk perpanjang pinjaman
function extendLoan(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    // Cari transaksi untuk buku ini
    const transaction = borrowingHistory.find(t => t.bookId === bookId && t.status === 'dipinjam');
    if (!transaction) {
        alert('Transaksi tidak ditemukan');
        return;
    }
    
    // Cek apakah sudah pernah diperpanjang
    if (transaction.extended) {
        alert('Buku ini sudah diperpanjang sebelumnya. Perpanjangan hanya dapat dilakukan 1 kali.');
        return;
    }
    
    // Tampilkan modal perpanjangan
    const modal = document.getElementById('extendModal');
    const bookTitle = document.getElementById('extendBookTitle');
    const newDueDate = document.getElementById('newDueDate');
    
    if (bookTitle) bookTitle.textContent = book.title;
    
    // Hitung tanggal jatuh tempo baru (7 hari dari jatuh tempo asli)
    const currentDueDate = new Date(transaction.dueDate);
    currentDueDate.setDate(currentDueDate.getDate() + 7);
    if (newDueDate) newDueDate.textContent = formatDate(currentDueDate.toISOString().split('T')[0]);
    
    if (modal) modal.classList.remove('hidden');
    
    // Simpan bookId untuk konfirmasi
    window.extendBookId = bookId;
}

// Konfirmasi perpanjangan
function confirmExtend() {
    const agreeTerms = document.getElementById('agreeTerms');
    if (!agreeTerms || !agreeTerms.checked) {
        alert('Anda harus menyetujui ketentuan perpanjangan');
        return;
    }
    
    const bookId = window.extendBookId;
    if (!bookId) return;
    
    // Cari transaksi untuk buku ini
    const transaction = borrowingHistory.find(t => t.bookId === bookId && t.status === 'dipinjam');
    if (!transaction) {
        alert('Transaksi tidak ditemukan');
        return;
    }
    
    // Perpanjang 7 hari
    const currentDueDate = new Date(transaction.dueDate);
    currentDueDate.setDate(currentDueDate.getDate() + 7);
    transaction.dueDate = currentDueDate.toISOString().split('T')[0];
    transaction.extended = true;
    transaction.notes = (transaction.notes || '') + ' (Diperpanjang 7 hari)';
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    alert('Masa pinjam berhasil diperpanjang 7 hari!');
    
    // Tutup modal
    const modal = document.getElementById('extendModal');
    if (modal) modal.classList.add('hidden');
    
    // Refresh halaman
    window.location.reload();
}

// Fungsi untuk mengembalikan buku (user)
function userReturnBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    // Tampilkan modal pengembalian
    const modal = document.getElementById('returnModal');
    const bookTitle = document.getElementById('returnBookTitle');
    const borrowDate = document.getElementById('returnBorrowDate');
    const dueDate = document.getElementById('returnDueDate');
    
    if (bookTitle) bookTitle.textContent = book.title;
    
    // Cari transaksi untuk buku ini
    const transaction = borrowingHistory.find(t => t.bookId === bookId && t.status === 'dipinjam' && t.borrowerId === currentUser.memberId);
    if (transaction) {
        if (borrowDate) borrowDate.textContent = formatDate(transaction.borrowDate);
        if (dueDate) dueDate.textContent = formatDate(transaction.dueDate);
    }
    
    if (modal) modal.classList.remove('hidden');
    
    // Simpan bookId untuk konfirmasi
    window.returnBookId = bookId;
}

// Konfirmasi pengembalian (user)
function confirmUserReturn() {
    const bookId = window.returnBookId;
    if (!bookId) return;
    
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    const condition = document.getElementById('returnCondition')?.value || 'baik';
    const notes = document.getElementById('returnNotes')?.value || '';
    
    // Update stok buku
    book.available += 1;
    
    // Update status buku
    if (book.available > 0) {
        book.status = 'tersedia';
    }
    
    // Hapus dari daftar buku yang dipinjam user
    if (currentUser && currentUser.borrowedBooks) {
        const bookIndex = currentUser.borrowedBooks.indexOf(bookId);
        if (bookIndex !== -1) {
            currentUser.borrowedBooks.splice(bookIndex, 1);
        }
    }
    
    // Update riwayat peminjaman
    const today = new Date().toISOString().split('T')[0];
    const transaction = borrowingHistory.find(t => t.bookId === bookId && t.status === 'dipinjam' && t.borrowerId === currentUser.memberId);
    
    if (transaction) {
        transaction.returnDate = today;
        transaction.status = 'dikembalikan';
        transaction.condition = condition;
        transaction.notes = notes || 'Dikembalikan oleh anggota';
        
        // Hitung denda jika terlambat
        const dueDate = new Date(transaction.dueDate);
        const returnDate = new Date(today);
        
        if (returnDate > dueDate) {
            const diffTime = Math.abs(returnDate - dueDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            transaction.fine = diffDays * 1000; // Denda Rp 1.000 per hari
            transaction.notes = `Terlambat ${diffDays} hari, denda Rp ${transaction.fine}. ${notes}`;
        }
    }
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    // Tutup modal
    const modal = document.getElementById('returnModal');
    if (modal) modal.classList.add('hidden');
    
    // Tampilkan pesan sukses
    alert(`Buku "${book.title}" berhasil dikembalikan!`);
    
    // Refresh halaman
    window.location.reload();
}

// Fungsi untuk render buku di halaman user
function renderUserBooks() {
    const booksGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3.xl\\:grid-cols-4.gap-6');
    if (!booksGrid) return;
    
    let html = '';
    
    books.forEach(book => {
        const isBorrowed = currentUser && currentUser.borrowedBooks && currentUser.borrowedBooks.includes(book.id);
        const canBorrow = book.available > 0 && !isBorrowed;
        
        html += `
            <div class="bg-white rounded-xl shadow hover:shadow-lg transition">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <div class="w-16 h-20 bg-${book.category === 'Teknologi' ? 'blue' : 
                                                book.category === 'Sastra' ? 'purple' : 
                                                book.category === 'Sejarah' ? 'yellow' : 
                                                book.category === 'Filsafat' ? 'red' : 
                                                book.category === 'Sains' ? 'green' : 
                                                book.category === 'Seni' ? 'pink' : 
                                                book.category === 'Bisnis' ? 'indigo' : 
                                                book.category === 'Kesehatan' ? 'teal' : 'orange'}-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-book text-2xl text-${book.category === 'Teknologi' ? 'blue' : 
                                                                    book.category === 'Sastra' ? 'purple' : 
                                                                    book.category === 'Sejarah' ? 'yellow' : 
                                                                    book.category === 'Filsafat' ? 'red' : 
                                                                    book.category === 'Sains' ? 'green' : 
                                                                    book.category === 'Seni' ? 'pink' : 
                                                                    book.category === 'Bisnis' ? 'indigo' : 
                                                                    book.category === 'Kesehatan' ? 'teal' : 'orange'}-600"></i>
                        </div>
                        <span class="px-3 py-1 bg-${book.category === 'Teknologi' ? 'blue' : 
                                                book.category === 'Sastra' ? 'purple' : 
                                                book.category === 'Sejarah' ? 'yellow' : 
                                                book.category === 'Filsafat' ? 'red' : 
                                                book.category === 'Sains' ? 'green' : 
                                                book.category === 'Seni' ? 'pink' : 
                                                book.category === 'Bisnis' ? 'indigo' : 
                                                book.category === 'Kesehatan' ? 'teal' : 'orange'}-100 text-${book.category === 'Teknologi' ? 'blue' : 
                                                book.category === 'Sastra' ? 'purple' : 
                                                book.category === 'Sejarah' ? 'yellow' : 
                                                book.category === 'Filsafat' ? 'red' : 
                                                book.category === 'Sains' ? 'green' : 
                                                book.category === 'Seni' ? 'pink' : 
                                                book.category === 'Bisnis' ? 'indigo' : 
                                                book.category === 'Kesehatan' ? 'teal' : 'orange'}-800 text-xs rounded-full">${book.category}</span>
                    </div>
                    <h3 class="font-bold text-gray-800 text-lg mb-2">${book.title}</h3>
                    <p class="text-gray-600 text-sm mb-4">${book.author}</p>
                    <div class="flex items-center mb-4">
                        <div class="flex text-yellow-400">
                            ${getStarRating(book.rating || 0)}
                        </div>
                        <span class="text-sm text-gray-500 ml-2">${(book.rating || 0).toFixed(1)}/5</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <div>
                            <p class="text-sm text-gray-600">Tahun: <span class="font-medium">${book.year}</span></p>
                            <p class="text-sm text-gray-600">ISBN: <span class="font-medium">${book.isbn || '-'}</span></p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-gray-600">Stok:</p>
                            <p class="font-bold ${book.available > 0 ? 'text-green-600' : 'text-red-600'}">${book.available}/${book.total} tersedia</p>
                        </div>
                    </div>
                    ${isBorrowed ? 
                        `<button class="w-full py-3 bg-gray-400 text-white font-medium rounded-lg transition cursor-not-allowed" disabled>
                            <i class="fas fa-book mr-2"></i>Sudah Dipinjam
                        </button>` :
                        `<button onclick="userBorrowBook(${book.id})" class="w-full py-3 ${canBorrow ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'} text-white font-medium rounded-lg transition" ${!canBorrow ? 'disabled' : ''}>
                            <i class="fas fa-handshake mr-2"></i>${canBorrow ? 'Pinjam Buku' : 'Stok Habis'}
                        </button>`
                    }
                </div>
            </div>
        `;
    });
    
    booksGrid.innerHTML = html;
}

// Fungsi untuk render buku yang dipinjam user
function renderUserBorrowedBooks() {
    const borrowedContent = document.getElementById('borrowedContent');
    if (!borrowedContent || !currentUser) return;
    
    // Filter buku yang sedang dipinjam oleh user
    const userTransactions = borrowingHistory.filter(t => 
        t.borrowerId === currentUser.memberId && t.status === 'dipinjam'
    );
    
    if (userTransactions.length === 0) {
        borrowedContent.innerHTML = `
            <div class="bg-white rounded-xl shadow p-8 text-center">
                <i class="fas fa-book-open text-5xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-800 mb-2">Tidak Ada Buku Dipinjam</h3>
                <p class="text-gray-600 mb-6">Anda belum meminjam buku apapun.</p>
                <a href="books.html" class="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg">
                    <i class="fas fa-search mr-2"></i>Cari Buku untuk Dipinjam
                </a>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    userTransactions.forEach(transaction => {
        const book = books.find(b => b.id === transaction.bookId);
        if (!book) return;
        
        const remainingDays = getRemainingDays(transaction.dueDate);
        let statusClass = 'bg-green-600';
        let statusText = `${remainingDays} hari`;
        
        if (remainingDays <= 3 && remainingDays > 0) {
            statusClass = 'bg-yellow-600';
            statusText = `${remainingDays} hari (hampir jatuh tempo)`;
        } else if (remainingDays <= 0) {
            statusClass = 'bg-red-600';
            statusText = `Terlambat ${Math.abs(remainingDays)} hari`;
        }
        
        html += `
            <div class="bg-white rounded-xl shadow p-6 ${remainingDays <= 3 ? 'border-l-4 border-yellow-500' : ''}">
                <div class="flex flex-col md:flex-row md:items-center justify-between">
                    <div class="flex items-start mb-4 md:mb-0">
                        <div class="w-20 h-24 bg-gray-200 rounded-lg flex items-center justify-center mr-4">
                            <i class="fas fa-book text-3xl text-gray-400"></i>
                        </div>
                        <div>
                            <h3 class="text-xl font-bold text-gray-800">${book.title}</h3>
                            <p class="text-gray-600">${book.author} • ${book.category}</p>
                            <div class="flex flex-wrap gap-2 mt-2">
                                <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">ISBN: ${book.isbn || '-'}</span>
                                <span class="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Dipinjam: ${formatDate(transaction.borrowDate)}</span>
                                <span class="px-3 py-1 ${remainingDays <= 3 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'} text-sm rounded-full">Jatuh Tempo: ${formatDate(transaction.dueDate)}</span>
                            </div>
                            ${remainingDays <= 3 ? `
                            <div class="mt-3 p-3 bg-red-50 rounded-lg">
                                <p class="text-red-700 text-sm">
                                    <i class="fas fa-exclamation-triangle mr-2"></i>
                                    Buku harus dikembalikan dalam ${remainingDays} hari. Denda keterlambatan: Rp 1.000/hari
                                </p>
                            </div>` : ''}
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="mb-4">
                            <p class="text-lg font-bold ${remainingDays > 3 ? 'text-green-600' : remainingDays > 0 ? 'text-yellow-600' : 'text-red-600'}">Sisa: ${statusText}</p>
                            <p class="text-sm text-gray-600">Status: ${remainingDays > 0 ? 'Sedang dipinjam' : 'Terlambat'}</p>
                        </div>
                        <div class="flex space-x-2">
                            ${!transaction.extended ? `<button onclick="extendLoan(${book.id})" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                                <i class="fas fa-sync-alt mr-2"></i>Perpanjang
                            </button>` : ''}
                            <button onclick="userReturnBook(${book.id})" class="px-4 py-2 ${remainingDays <= 0 ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white rounded-lg">
                                <i class="fas fa-undo mr-2"></i>Kembalikan
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    borrowedContent.innerHTML = html;
}

// ==================== FUNGSI UMUM ====================

// Fungsi untuk menangani form login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    
    // Validasi sederhana
    if (!email || !password) {
        alert('Harap isi email dan password');
        return;
    }
    
    // Cek login admin
    if (email === 'admin@perpustakaan.com' && password === 'admin123') {
        currentUser = {
            id: 0,
            name: 'Admin',
            email: 'admin@perpustakaan.com',
            role: 'admin'
        };
        saveDataToStorage();
        alert('Login berhasil sebagai Admin! Mengarahkan ke dashboard...');
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Cek login user biasa
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        saveDataToStorage();
        alert('Login berhasil! Mengarahkan ke dashboard...');
        window.location.href = 'user/index.html';
        return;
    }
    
    alert('Email atau password salah. Coba:\nAdmin: admin@perpustakaan.com / admin123\nUser: daffinafeeza@gmail.com / password123');
}

// Fungsi untuk menangani form register
function handleRegister(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName')?.value;
    const lastName = document.getElementById('lastName')?.value;
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const confirmPassword = document.getElementById('confirmPassword')?.value;
    const terms = document.getElementById('terms')?.checked;
    
    // Validasi
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        alert('Harap isi semua field yang diperlukan');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Password dan konfirmasi password tidak cocok');
        return;
    }
    
    if (password.length < 8) {
        alert('Password harus minimal 8 karakter');
        return;
    }
    
    if (!terms) {
        alert('Anda harus menyetujui syarat dan ketentuan');
        return;
    }
    
    // Cek apakah email sudah terdaftar
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        alert('Email sudah terdaftar. Silakan gunakan email lain.');
        return;
    }
    
    // Buat user baru
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: `${firstName} ${lastName}`,
        email: email,
        password: password,
        memberId: `MEM-${String(users.length + 1).padStart(3, '0')}`,
        phone: '',
        address: '',
        joinDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        status: 'active',
        type: 'regular',
        favoriteCategories: [],
        borrowedBooks: [],
        totalBorrowed: 0,
        rating: 0,
        onTimePercentage: 100
    };
    
    users.push(newUser);
    currentUser = newUser;
    saveDataToStorage();
    
    alert('Pendaftaran berhasil! Anda sekarang dapat login.');
    window.location.href = 'index.html';
}

// Fungsi untuk menangani form buku
function handleBookForm(event) {
    event.preventDefault();
    
    const title = document.getElementById('bookTitle')?.value;
    const author = document.getElementById('bookAuthor')?.value;
    const category = document.getElementById('bookCategory')?.value;
    const year = document.getElementById('bookYear')?.value;
    const total = document.getElementById('bookTotal')?.value;
    const available = document.getElementById('bookAvailable')?.value;
    
    // Validasi
    if (!title || !author || !category || !year || !total || !available) {
        alert('Harap isi semua field yang wajib diisi');
        return;
    }
    
    if (parseInt(available) > parseInt(total)) {
        alert('Jumlah tersedia tidak boleh lebih besar dari jumlah total');
        return;
    }
    
    // Cek apakah mode edit
    const urlParams = new URLSearchParams(window.location.search);
    const editId = urlParams.get('edit');
    
    if (editId) {
        // Edit buku yang sudah ada
        const bookIndex = books.findIndex(b => b.id === parseInt(editId));
        if (bookIndex !== -1) {
            books[bookIndex] = {
                ...books[bookIndex],
                title: title,
                author: author,
                category: category,
                year: parseInt(year),
                total: parseInt(total),
                available: parseInt(available),
                status: parseInt(available) > 0 ? 'tersedia' : 'habis',
                isbn: document.getElementById('bookIsbn')?.value || '',
                publisher: document.getElementById('bookPublisher')?.value || '',
                location: document.getElementById('bookLocation')?.value || '',
                description: document.getElementById('bookDescription')?.value || ''
            };
            
            saveDataToStorage();
            alert('Buku berhasil diperbarui!');
            window.location.href = 'buku.html';
        }
    } else {
        // Tambah buku baru
        const newBook = {
            id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
            title: title,
            author: author,
            category: category,
            year: parseInt(year),
            total: parseInt(total),
            available: parseInt(available),
            status: parseInt(available) > 0 ? 'tersedia' : 'habis',
            isbn: document.getElementById('bookIsbn')?.value || '',
            publisher: document.getElementById('bookPublisher')?.value || '',
            location: document.getElementById('bookLocation')?.value || '',
            description: document.getElementById('bookDescription')?.value || '',
            rating: 0
        };
        
        books.push(newBook);
        saveDataToStorage();
        alert('Buku berhasil ditambahkan!');
        window.location.href = 'buku.html';
    }
}

// Fungsi untuk preview buku di form
function updateBookPreview() {
    const title = document.getElementById('bookTitle')?.value || 'Judul Buku';
    const author = document.getElementById('bookAuthor')?.value || 'Penulis';
    const category = document.getElementById('bookCategory')?.value || 'Kategori';
    const year = document.getElementById('bookYear')?.value || 'Tahun';
    const total = document.getElementById('bookTotal')?.value || '0';
    const available = document.getElementById('bookAvailable')?.value || '0';
    const description = document.getElementById('bookDescription')?.value || 'Deskripsi buku akan muncul di sini setelah diisi.';
    
    const previewTitle = document.getElementById('previewTitle');
    const previewAuthor = document.getElementById('previewAuthor');
    const previewCategory = document.getElementById('previewCategory');
    const previewYear = document.getElementById('previewYear');
    const previewStock = document.getElementById('previewStock');
    const previewDescription = document.getElementById('previewDescription');
    
    if (previewTitle) previewTitle.textContent = title;
    if (previewAuthor) previewAuthor.textContent = author;
    if (previewCategory) {
        previewCategory.textContent = category;
        previewCategory.className = 'px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm';
    }
    if (previewYear) {
        previewYear.textContent = year;
        previewYear.className = 'px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm';
    }
    if (previewStock) {
        previewStock.textContent = `Stok: ${available}/${total}`;
        if (parseInt(available) > 0) {
            previewStock.className = 'px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm';
        } else {
            previewStock.className = 'px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm';
        }
    }
    if (previewDescription) previewDescription.textContent = description;
}

// Fungsi untuk menangani form kategori
function handleCategoryForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('categoryName')?.value;
    
    if (!name) {
        alert('Harap isi nama kategori');
        return;
    }
    
    // Simpan kategori
    const newCategory = {
        id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
        name: name,
        description: document.getElementById('categoryDescription')?.value || '',
        bookCount: 0,
        icon: document.getElementById('categoryIcon')?.value || 'book',
        color: document.querySelector('[data-color].border-blue-500')?.getAttribute('data-color') || 'blue',
        status: 'active'
    };
    
    // Tambahkan ke array kategori
    categories.push(newCategory);
    
    // Simpan ke localStorage
    saveDataToStorage();
    
    alert('Kategori berhasil disimpan!');
    closeCategoryModal();
    
    // Refresh halaman untuk menampilkan kategori baru
    location.reload();
}

// Fungsi untuk open modal kategori
function openCategoryModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) modal.classList.remove('hidden');
    
    // Reset form
    const form = document.getElementById('categoryForm');
    if (form) form.reset();
    
    // Reset warna yang dipilih
    const colorDots = document.querySelectorAll('[data-color]');
    colorDots.forEach(dot => {
        if (dot.getAttribute('data-color') === 'blue') {
            dot.classList.add('border-2', 'border-blue-500');
        } else {
            dot.classList.remove('border-2', 'border-blue-500');
            dot.classList.add('border-2', 'border-gray-300');
        }
    });
}

// Fungsi untuk close modal kategori
function closeCategoryModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) modal.classList.add('hidden');
}

// Fungsi untuk memilih warna kategori
function selectCategoryColor(event) {
    const selectedColor = event.target.getAttribute('data-color');
    if (!selectedColor) return;
    
    // Hapus border dari semua warna
    const colorDots = document.querySelectorAll('[data-color]');
    colorDots.forEach(dot => {
        dot.classList.remove('border-blue-500');
        dot.classList.add('border-gray-300');
    });
    
    // Tambah border ke warna yang dipilih
    event.target.classList.remove('border-gray-300');
    event.target.classList.add('border-blue-500');
}

// Fungsi untuk toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Fungsi untuk next page
function nextPage() {
    const totalItems = books.length;
    if (currentPage * itemsPerPage < totalItems) {
        currentPage++;
        renderBooksTable();
    }
}

// Fungsi untuk prev page
function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderBooksTable();
    }
}

// Fungsi untuk next page riwayat
function nextHistoryPage() {
    const totalItems = borrowingHistory.length;
    if (currentPage * itemsPerPage < totalItems) {
        currentPage++;
        renderHistoryTable();
    }
}

// Fungsi untuk prev page riwayat
function prevHistoryPage() {
    if (currentPage > 1) {
        currentPage--;
        renderHistoryTable();
    }
}

// Fungsi untuk logout
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// ==================== EVENT LISTENERS ====================

// Event Listeners untuk semua halaman
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi data
    initializeData();
    
    // Auto login untuk demo (opsional)
    const demoLogin = localStorage.getItem('demoAutoLogin');
    if (demoLogin === 'true' && !currentUser) {
        currentUser = users.find(u => u.email === 'daffinafeeza@gmail.com');
        if (currentUser) {
            saveDataToStorage();
        }
    }
    
    // Cek halaman saat ini
    const currentPageName = window.location.pathname.split('/').pop();
    const isUserPage = window.location.pathname.includes('/user/');
    
    // Event listeners untuk mobile menu (semua halaman)
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
    
    // Tutup modal jika klik di luar modal
    window.addEventListener('click', function(event) {
        const borrowModal = document.getElementById('borrowModal');
        const returnModal = document.getElementById('returnModal');
        const detailModal = document.getElementById('detailModal');
        const categoryModal = document.getElementById('categoryModal');
        const extendModal = document.getElementById('extendModal');
        const membershipModal = document.getElementById('membershipCardModal');
        const editModal = document.getElementById('editProfileModal');
        
        if (borrowModal && !borrowModal.classList.contains('hidden') && event.target === borrowModal) {
            borrowModal.classList.add('hidden');
        }
        
        if (returnModal && !returnModal.classList.contains('hidden') && event.target === returnModal) {
            returnModal.classList.add('hidden');
        }
        
        if (detailModal && !detailModal.classList.contains('hidden') && event.target === detailModal) {
            detailModal.classList.add('hidden');
        }
        
        if (categoryModal && !categoryModal.classList.contains('hidden') && event.target === categoryModal) {
            categoryModal.classList.add('hidden');
        }
        
        if (extendModal && !extendModal.classList.contains('hidden') && event.target === extendModal) {
            extendModal.classList.add('hidden');
        }
        
        if (membershipModal && !membershipModal.classList.contains('hidden') && event.target === membershipModal) {
            membershipModal.classList.add('hidden');
        }
        
        if (editModal && !editModal.classList.contains('hidden') && event.target === editModal) {
            editModal.classList.add('hidden');
        }
    });
    
    // ==================== ADMIN PAGES ====================
    
    // Event listeners untuk halaman buku (admin)
    if (currentPageName === 'buku.html' && !isUserPage) {
        // Render tabel buku
        renderBooksTable();
        
        // Event listener untuk pencarian
        const searchInput = document.getElementById('searchBook');
        if (searchInput) {
            searchInput.addEventListener('input', filterBooks);
        }
        
        // Event listener untuk filter kategori
        const categoryFilter = document.getElementById('filterCategory');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', filterBooks);
        }
        
        // Event listener untuk filter status
        const statusFilter = document.getElementById('filterStatus');
        if (statusFilter) {
            statusFilter.addEventListener('change', filterBooks);
        }
        
        // Event listener untuk reset filter
        const resetBtn = document.getElementById('resetFilter');
        if (resetBtn) {
            resetBtn.addEventListener('click', resetFilter);
        }
        
        // Event listener untuk next page
        const nextPageBtn = document.getElementById('nextPage');
        if (nextPageBtn) {
            nextPageBtn.addEventListener('click', nextPage);
        }
        
        // Event listener untuk prev page
        const prevPageBtn = document.getElementById('prevPage');
        if (prevPageBtn) {
            prevPageBtn.addEventListener('click', prevPage);
        }
        
        // Event listener untuk modal pinjam buku (admin)
        const closeBorrowModalBtn = document.getElementById('closeBorrowModal');
        if (closeBorrowModalBtn) {
            closeBorrowModalBtn.addEventListener('click', function() {
                const modal = document.getElementById('borrowModal');
                if (modal) modal.classList.add('hidden');
            });
        }
        
        const cancelBorrowBtn = document.getElementById('cancelBorrow');
        if (cancelBorrowBtn) {
            cancelBorrowBtn.addEventListener('click', function() {
                const modal = document.getElementById('borrowModal');
                if (modal) modal.classList.add('hidden');
            });
        }
        
        const borrowForm = document.getElementById('borrowForm');
        if (borrowForm) {
            borrowForm.addEventListener('submit', borrowBook);
        }
        
        // Event listener untuk modal pengembalian buku (admin)
        const closeReturnModalBtn = document.getElementById('closeReturnModal');
        if (closeReturnModalBtn) {
            closeReturnModalBtn.addEventListener('click', function() {
                const modal = document.getElementById('returnModal');
                if (modal) modal.classList.add('hidden');
            });
        }
        
        const cancelReturnBtn = document.getElementById('cancelReturn');
        if (cancelReturnBtn) {
            cancelReturnBtn.addEventListener('click', function() {
                const modal = document.getElementById('returnModal');
                if (modal) modal.classList.add('hidden');
            });
        }
        
        const confirmReturnBtn = document.getElementById('confirmReturn');
        if (confirmReturnBtn) {
            confirmReturnBtn.addEventListener('click', returnBook);
        }
    }
    
    // Event listeners untuk halaman riwayat (admin)
    else if (currentPageName === 'riwayat.html' && !isUserPage) {
        // Render tabel riwayat
        renderHistoryTable();
        
        // Event listener untuk filter status
        const statusFilter = document.getElementById('filterStatus');
        if (statusFilter) {
            statusFilter.addEventListener('change', filterHistory);
        }
        
        // Event listener untuk filter periode
        const dateFilter = document.getElementById('filterDate');
        if (dateFilter) {
            dateFilter.addEventListener('change', filterHistory);
        }
        
        // Event listener untuk filter peminjam
        const borrowerFilter = document.getElementById('filterBorrower');
        if (borrowerFilter) {
            borrowerFilter.addEventListener('input', filterHistory);
        }
        
        // Event listener untuk next page
        const nextPageBtn = document.getElementById('historyNextPage');
        if (nextPageBtn) {
            nextPageBtn.addEventListener('click', nextHistoryPage);
        }
        
        // Event listener untuk prev page
        const prevPageBtn = document.getElementById('historyPrevPage');
        if (prevPageBtn) {
            prevPageBtn.addEventListener('click', prevHistoryPage);
        }
        
        // Event listener untuk modal detail
        const closeDetailModalBtn = document.getElementById('closeDetailModal');
        if (closeDetailModalBtn) {
            closeDetailModalBtn.addEventListener('click', closeDetailModal);
        }
        
        const closeDetailBtn = document.getElementById('closeDetail');
        if (closeDetailBtn) {
            closeDetailBtn.addEventListener('click', closeDetailModal);
        }
        
        // Event listener untuk ekspor data
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', function() {
                alert('Fitur ekspor data akan mengunduh file CSV dengan data riwayat peminjaman.');
                // Dalam implementasi nyata, ini akan menghasilkan file CSV
            });
        }
    }
    
    // Event listeners untuk halaman kategori (admin)
    else if (currentPageName === 'kategori.html' && !isUserPage) {
        // Event listener untuk tombol tambah kategori
        const addCategoryBtn = document.getElementById('addCategoryBtn');
        if (addCategoryBtn) {
            addCategoryBtn.addEventListener('click', openCategoryModal);
        }
        
        // Event listener untuk modal kategori
        const closeCategoryModalBtn = document.getElementById('closeCategoryModal');
        if (closeCategoryModalBtn) {
            closeCategoryModalBtn.addEventListener('click', closeCategoryModal);
        }
        
        const cancelCategoryBtn = document.getElementById('cancelCategory');
        if (cancelCategoryBtn) {
            cancelCategoryBtn.addEventListener('click', closeCategoryModal);
        }
        
        const categoryForm = document.getElementById('categoryForm');
        if (categoryForm) {
            categoryForm.addEventListener('submit', handleCategoryForm);
        }
        
        // Event listener untuk pemilihan warna kategori
        const colorDots = document.querySelectorAll('[data-color]');
        colorDots.forEach(dot => {
            dot.addEventListener('click', selectCategoryColor);
        });
    }
    
    // Event listeners untuk halaman login
    else if (currentPageName === 'index.html' && !isUserPage) {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }
        
        // Set nilai default untuk demo
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const rememberCheckbox = document.getElementById('remember');
        
        if (emailInput && passwordInput) {
            // Uncomment untuk auto fill demo credentials
            // emailInput.value = 'admin@perpustakaan.com';
            // passwordInput.value = 'password123';
            // if (rememberCheckbox) rememberCheckbox.checked = true;
        }
        
        // Demo login button (jika ada)
        const demoAdminBtn = document.getElementById('demoAdmin');
        const demoUserBtn = document.getElementById('demoUser');
        
        if (demoAdminBtn) {
            demoAdminBtn.addEventListener('click', function() {
                if (emailInput) emailInput.value = 'admin@perpustakaan.com';
                if (passwordInput) passwordInput.value = 'admin123';
                if (rememberCheckbox) rememberCheckbox.checked = true;
            });
        }
        
        if (demoUserBtn) {
            demoUserBtn.addEventListener('click', function() {
                if (emailInput) emailInput.value = 'daffinafeeza@gmail.com';
                if (passwordInput) passwordInput.value = 'password123';
                if (rememberCheckbox) rememberCheckbox.checked = true;
            });
        }
    }
    
    // Event listeners untuk halaman register
    else if (currentPageName === 'register.html' && !isUserPage) {
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', handleRegister);
        }
    }
    
    // Event listeners untuk halaman form buku (admin)
    else if (currentPageName === 'form-buku.html' && !isUserPage) {
        const bookForm = document.getElementById('bookForm');
        if (bookForm) {
            bookForm.addEventListener('submit', handleBookForm);
        }
        
        // Event listener untuk preview real-time
        const formInputs = ['bookTitle', 'bookAuthor', 'bookCategory', 'bookYear', 'bookTotal', 'bookAvailable', 'bookDescription'];
        formInputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('input', updateBookPreview);
            }
        });
        
        // Inisialisasi preview
        updateBookPreview();
        
        // Cek apakah mode edit
        const urlParams = new URLSearchParams(window.location.search);
        const editId = urlParams.get('edit');
        
        if (editId) {
            // Ubah judul halaman
            const pageTitle = document.querySelector('h1');
            if (pageTitle) {
                pageTitle.textContent = 'Edit Buku';
            }
            
            const subTitle = document.querySelector('p.text-gray-600');
            if (subTitle) {
                subTitle.textContent = 'Edit informasi buku yang ada di koleksi perpustakaan';
            }
            
            // Isi form dengan data buku yang akan diedit
            const book = books.find(b => b.id === parseInt(editId));
            if (book) {
                document.getElementById('bookTitle').value = book.title;
                document.getElementById('bookAuthor').value = book.author;
                document.getElementById('bookIsbn').value = book.isbn || '';
                document.getElementById('bookYear').value = book.year;
                document.getElementById('bookPublisher').value = book.publisher || '';
                document.getElementById('bookCategory').value = book.category;
                document.getElementById('bookDescription').value = book.description || '';
                document.getElementById('bookTotal').value = book.total;
                document.getElementById('bookAvailable').value = book.available;
                document.getElementById('bookLocation').value = book.location || '';
                
                // Update preview
                updateBookPreview();
            }
        }
    }
    
    // ==================== USER PAGES ====================
    
    // Event listeners untuk halaman dashboard user
    else if (currentPageName === 'index.html' && isUserPage) {
        // Update data user di halaman
        if (currentUser) {
            // Update nama user
            const userNameElements = document.querySelectorAll('.user-name');
            userNameElements.forEach(el => {
                if (el.textContent.includes('Daffi Nafeeza')) {
                    el.textContent = el.textContent.replace('Daffi Nafeeza', currentUser.name);
                }
            });
            
            // Update ID anggota
            const memberIdElements = document.querySelectorAll('.member-id');
            memberIdElements.forEach(el => {
                if (el.textContent.includes('MEM-023')) {
                    el.textContent = el.textContent.replace('MEM-023', currentUser.memberId);
                }
            });
            
            // Hitung statistik
            const borrowedCount = currentUser.borrowedBooks ? currentUser.borrowedBooks.length : 0;
            const historyCount = borrowingHistory.filter(t => t.borrowerId === currentUser.memberId).length;
            
            // Update statistik cards
            const borrowedElement = document.querySelector('.text-2xl.font-bold.text-gray-800');
            if (borrowedElement && borrowedElement.textContent === '3') {
                borrowedElement.textContent = borrowedCount;
            }
            
            const totalBorrowedElement = document.querySelectorAll('.text-2xl.font-bold.text-gray-800')[2];
            if (totalBorrowedElement && totalBorrowedElement.textContent === '24') {
                totalBorrowedElement.textContent = currentUser.totalBorrowed || 0;
            }
        }
    }
    
    // Event listeners untuk halaman books (user)
    else if (currentPageName === 'books.html' && isUserPage) {
        // Render buku untuk user
        renderUserBooks();
        
        // Modal pinjam buku (user)
        const borrowModal = document.getElementById('borrowModal');
        if (borrowModal) {
            const closeBtn = document.getElementById('closeBorrowModal');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    borrowModal.classList.add('hidden');
                });
            }
            
            const cancelBtn = document.getElementById('cancelBorrow');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', function() {
                    borrowModal.classList.add('hidden');
                });
            }
            
            const confirmBtn = document.getElementById('confirmBorrow');
            if (confirmBtn) {
                confirmBtn.addEventListener('click', confirmUserBorrow);
            }
        }
        
        // Filter untuk halaman buku user
        const searchInput = document.getElementById('searchBook');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const searchTerm = searchInput.value.toLowerCase();
                const bookCards = document.querySelectorAll('.bg-white.rounded-xl.shadow');
                
                bookCards.forEach(card => {
                    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                    const author = card.querySelector('p.text-gray-600')?.textContent.toLowerCase() || '';
                    const category = card.querySelector('span.rounded-full')?.textContent.toLowerCase() || '';
                    
                    if (title.includes(searchTerm) || author.includes(searchTerm) || category.includes(searchTerm)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        }
        
        const filterCategory = document.getElementById('filterCategory');
        if (filterCategory) {
            filterCategory.addEventListener('change', function() {
                const selectedCategory = filterCategory.value;
                const bookCards = document.querySelectorAll('.bg-white.rounded-xl.shadow');
                
                bookCards.forEach(card => {
                    const categoryElement = card.querySelector('span.rounded-full');
                    const category = categoryElement?.textContent || '';
                    
                    if (!selectedCategory || category === selectedCategory) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        }
        
        const resetBtn = document.getElementById('resetFilter');
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                if (searchInput) searchInput.value = '';
                if (filterCategory) filterCategory.value = '';
                
                const bookCards = document.querySelectorAll('.bg-white.rounded-xl.shadow');
                bookCards.forEach(card => {
                    card.style.display = 'block';
                });
            });
        }
        
        // Filter checkbox
        const filterAvailable = document.getElementById('filterAvailable');
        if (filterAvailable) {
            filterAvailable.addEventListener('change', function() {
                if (this.checked) {
                    const bookCards = document.querySelectorAll('.bg-white.rounded-xl.shadow');
                    bookCards.forEach(card => {
                        const button = card.querySelector('button');
                        if (button && button.disabled) {
                            card.style.display = 'none';
                        }
                    });
                } else {
                    const bookCards = document.querySelectorAll('.bg-white.rounded-xl.shadow');
                    bookCards.forEach(card => {
                        card.style.display = 'block';
                    });
                }
            });
        }
    }
    
    // Event listeners untuk halaman my-books (user)
    else if (currentPageName === 'my-books.html' && isUserPage) {
        setupTabs();
        renderUserBorrowedBooks();
        
        // Modal perpanjangan
        const extendModal = document.getElementById('extendModal');
        if (extendModal) {
            const closeBtn = document.getElementById('closeExtendModal');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    extendModal.classList.add('hidden');
                });
            }
            
            const cancelBtn = document.getElementById('cancelExtend');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', function() {
                    extendModal.classList.add('hidden');
                });
            }
            
            const confirmBtn = document.getElementById('confirmExtend');
            if (confirmBtn) {
                confirmBtn.addEventListener('click', confirmExtend);
            }
        }
        
        // Modal pengembalian
        const returnModal = document.getElementById('returnModal');
        if (returnModal) {
            const closeBtn = document.getElementById('closeReturnModal');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    returnModal.classList.add('hidden');
                });
            }
            
            const cancelBtn = document.getElementById('cancelReturn');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', function() {
                    returnModal.classList.add('hidden');
                });
            }
            
            const confirmBtn = document.getElementById('confirmReturn');
            if (confirmBtn) {
                confirmBtn.addEventListener('click', confirmUserReturn);
            }
        }
    }
    
    // Event listeners untuk halaman profil user
    else if (currentPageName === 'profile.html' && isUserPage) {
        // Update data profil
        if (currentUser) {
            // Update nama di halaman
            const nameElements = document.querySelectorAll('h2.text-2xl, h3.font-bold');
            nameElements.forEach(el => {
                if (el.textContent.includes('Daffi Nafeeza')) {
                    el.textContent = el.textContent.replace('Daffi Nafeeza', currentUser.name);
                }
            });
            
            // Update email
            const emailElements = document.querySelectorAll('p.font-medium');
            emailElements.forEach(el => {
                if (el.textContent.includes('rina.wijaya@email.com')) {
                    el.textContent = el.textContent.replace('rina.wijaya@email.com', currentUser.email);
                }
            });
            
            // Update ID anggota
            const memberIdElements = document.querySelectorAll('p.font-medium');
            memberIdElements.forEach(el => {
                if (el.textContent.includes('MEM-023')) {
                    el.textContent = el.textContent.replace('MEM-023', currentUser.memberId);
                }
            });
            
            // Update statistik
            const borrowedCount = currentUser.borrowedBooks ? currentUser.borrowedBooks.length : 0;
            const totalBorrowed = currentUser.totalBorrowed || 0;
            const rating = currentUser.rating || 0;
            const onTimePercentage = currentUser.onTimePercentage || 100;
            
            // Update stat cards
            const statElements = document.querySelectorAll('.text-2xl.font-bold');
            if (statElements.length >= 4) {
                statElements[0].textContent = borrowedCount;
                statElements[1].textContent = totalBorrowed;
                statElements[2].innerHTML = getStarRating(rating);
                statElements[3].textContent = `${onTimePercentage}%`;
            }
        }
        
        const membershipModal = document.getElementById('membershipCardModal');
        if (membershipModal) {
            const closeBtn = document.getElementById('closeMembershipModal');
            if (closeBtn) {
                closeBtn.addEventListener('click', closeMembershipModal);
            }
        }
        
        const editModal = document.getElementById('editProfileModal');
        if (editModal) {
            const closeBtn = document.getElementById('closeEditModal');
            if (closeBtn) {
                closeBtn.addEventListener('click', closeEditModal);
            }
            
            const cancelBtn = document.getElementById('cancelEdit');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', closeEditModal);
            }
            
            const editForm = document.getElementById('editProfileForm');
            if (editForm) {
                editForm.addEventListener('submit', handleEditProfile);
                
                // Isi form dengan data user saat ini
                if (currentUser) {
                    document.getElementById('editName').value = currentUser.name;
                    document.getElementById('editEmail').value = currentUser.email;
                    document.getElementById('editPhone').value = currentUser.phone || '';
                    document.getElementById('editAddress').value = currentUser.address || '';
                }
            }
        }
        
        const passwordForm = document.getElementById('changePasswordForm');
        if (passwordForm) {
            passwordForm.addEventListener('submit', handleChangePassword);
        }
    }
    
    // Event listeners untuk halaman history (user)
    else if (currentPageName === 'history.html' && isUserPage) {
        // Filter hanya transaksi user saat ini
        if (currentUser) {
            const userHistory = borrowingHistory.filter(t => t.borrowerId === currentUser.memberId);
            
            // Update statistik
            const totalTransactions = userHistory.length;
            const returnedBooks = userHistory.filter(t => t.status === 'dikembalikan').length;
            const borrowedBooks = userHistory.filter(t => t.status === 'dipinjam').length;
            const lateReturns = userHistory.filter(t => t.fine > 0).length;
            
            const totalElement = document.getElementById('totalTransactions');
            const returnedElement = document.getElementById('returnedBooks');
            const borrowedElement = document.getElementById('borrowedBooks');
            const lateElement = document.getElementById('lateReturns');
            
            if (totalElement) totalElement.textContent = totalTransactions || 0;
            if (returnedElement) returnedElement.textContent = returnedBooks || 0;
            if (borrowedElement) borrowedElement.textContent = borrowedBooks || 0;
            if (lateElement) lateElement.textContent = lateReturns || 0;
            
            // Update tabel dengan filter user
            const tableBody = document.getElementById('historyTableBody');
            if (tableBody) {
                let html = '';
                userHistory.forEach(transaction => {
                    const book = books.find(b => b.id === transaction.bookId);
                    html += `
                        <tr class="hover:bg-gray-50">
                            <td class="px-6 py-4">
                                <div class="font-medium text-gray-900">${transaction.bookTitle}</div>
                                <div class="text-sm text-gray-500">${transaction.bookAuthor}</div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="px-3 py-1 ${book ? `bg-${book.category === 'Teknologi' ? 'blue' : 
                                                                book.category === 'Sastra' ? 'purple' : 
                                                                book.category === 'Sejarah' ? 'yellow' : 
                                                                book.category === 'Filsafat' ? 'red' : 
                                                                book.category === 'Sains' ? 'green' : 
                                                                book.category === 'Seni' ? 'pink' : 
                                                                book.category === 'Bisnis' ? 'indigo' : 
                                                                book.category === 'Kesehatan' ? 'teal' : 'orange'}-100 text-${book.category === 'Teknologi' ? 'blue' : 
                                                                book.category === 'Sastra' ? 'purple' : 
                                                                book.category === 'Sejarah' ? 'yellow' : 
                                                                book.category === 'Filsafat' ? 'red' : 
                                                                book.category === 'Sains' ? 'green' : 
                                                                book.category === 'Seni' ? 'pink' : 
                                                                book.category === 'Bisnis' ? 'indigo' : 
                                                                book.category === 'Kesehatan' ? 'teal' : 'orange'}-800` : 'bg-gray-100 text-gray-800'} text-xs rounded-full">${book ? book.category : 'Tidak diketahui'}</span>
                            </td>
                            <td class="px-6 py-4">${formatDate(transaction.borrowDate)}</td>
                            <td class="px-6 py-4">${transaction.returnDate ? formatDate(transaction.returnDate) : '-'}</td>
                            <td class="px-6 py-4">${getHistoryStatusBadge(transaction.status)}</td>
                            <td class="px-6 py-4">${transaction.fine > 0 ? `Rp ${transaction.fine.toLocaleString('id-ID')}` : 'Rp 0'}</td>
                        </tr>
                    `;
                });
                tableBody.innerHTML = html;
            }
        }
        
        // Event listener untuk filter
        const filterYear = document.getElementById('filterYear');
        const filterStatus = document.getElementById('filterStatus');
        const filterCategory = document.getElementById('filterCategory');
        
        if (filterYear || filterStatus || filterCategory) {
            const applyFilters = function() {
                if (!currentUser) return;
                
                let filteredHistory = borrowingHistory.filter(t => t.borrowerId === currentUser.memberId);
                
                // Filter tahun
                if (filterYear && filterYear.value !== 'all') {
                    filteredHistory = filteredHistory.filter(t => {
                        const year = new Date(t.borrowDate).getFullYear();
                        return year.toString() === filterYear.value;
                    });
                }
                
                // Filter status
                if (filterStatus && filterStatus.value !== 'all') {
                    filteredHistory = filteredHistory.filter(t => t.status === filterStatus.value);
                }
                
                // Filter kategori (akan memerlukan join dengan data buku)
                if (filterCategory && filterCategory.value !== 'all') {
                    filteredHistory = filteredHistory.filter(t => {
                        const book = books.find(b => b.id === t.bookId);
                        return book && book.category === filterCategory.value;
                    });
                }
                
                // Update tabel
                const tableBody = document.getElementById('historyTableBody');
                if (tableBody) {
                    let html = '';
                    filteredHistory.forEach(transaction => {
                        const book = books.find(b => b.id === transaction.bookId);
                        html += `
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4">
                                    <div class="font-medium text-gray-900">${transaction.bookTitle}</div>
                                    <div class="text-sm text-gray-500">${transaction.bookAuthor}</div>
                                </td>
                                <td class="px-6 py-4">
                                    <span class="px-3 py-1 ${book ? `bg-${book.category === 'Teknologi' ? 'blue' : 
                                                                    book.category === 'Sastra' ? 'purple' : 
                                                                    book.category === 'Sejarah' ? 'yellow' : 
                                                                    book.category === 'Filsafat' ? 'red' : 
                                                                    book.category === 'Sains' ? 'green' : 
                                                                    book.category === 'Seni' ? 'pink' : 
                                                                    book.category === 'Bisnis' ? 'indigo' : 
                                                                    book.category === 'Kesehatan' ? 'teal' : 'orange'}-100 text-${book.category === 'Teknologi' ? 'blue' : 
                                                                    book.category === 'Sastra' ? 'purple' : 
                                                                    book.category === 'Sejarah' ? 'yellow' : 
                                                                    book.category === 'Filsafat' ? 'red' : 
                                                                    book.category === 'Sains' ? 'green' : 
                                                                    book.category === 'Seni' ? 'pink' : 
                                                                    book.category === 'Bisnis' ? 'indigo' : 
                                                                    book.category === 'Kesehatan' ? 'teal' : 'orange'}-800` : 'bg-gray-100 text-gray-800'} text-xs rounded-full">${book ? book.category : 'Tidak diketahui'}</span>
                                </td>
                                <td class="px-6 py-4">${formatDate(transaction.borrowDate)}</td>
                                <td class="px-6 py-4">${transaction.returnDate ? formatDate(transaction.returnDate) : '-'}</td>
                                <td class="px-6 py-4">${getHistoryStatusBadge(transaction.status)}</td>
                                <td class="px-6 py-4">${transaction.fine > 0 ? `Rp ${transaction.fine.toLocaleString('id-ID')}` : 'Rp 0'}</td>
                            </tr>
                        `;
                    });
                    tableBody.innerHTML = html;
                }
            };
            
            if (filterYear) filterYear.addEventListener('change', applyFilters);
            if (filterStatus) filterStatus.addEventListener('change', applyFilters);
            if (filterCategory) filterCategory.addEventListener('change', applyFilters);
        }
    }
    
    // Logout button
    const logoutButtons = document.querySelectorAll('a[href*="index.html"]');
    logoutButtons.forEach(button => {
        if (button.textContent.includes('Keluar') || button.textContent.includes('Logout')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        }
    });
});

// Fungsi untuk auto login demo (bisa dipanggil dari console)
function demoAutoLogin(role = 'user') {
    if (role === 'admin') {
        currentUser = {
            id: 0,
            name: 'Admin',
            email: 'admin@perpustakaan.com',
            role: 'admin'
        };
        localStorage.setItem('demoAutoLogin', 'true');
        saveDataToStorage();
        window.location.href = 'dashboard.html';
    } else {
        currentUser = users.find(u => u.email === 'daffinafeeza@gmail.com');
        localStorage.setItem('demoAutoLogin', 'true');
        saveDataToStorage();
        window.location.href = 'user/index.html';
    }
}