document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.querySelector('.search-bar');
    const searchInput = document.querySelector('.search-bar input');

    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value;
            console.log(`Search term: "${searchTerm}"`);
            alert(`You searched for: "${searchTerm}"\n(This is a placeholder action)`);
        });
    }

    const loginBtn = document.querySelector('.login-btn');
    if(loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Login button clicked! (Placeholder)');
        });
    }

    const signupBtn = document.querySelector('.signup-btn');
    if(signupBtn) {
        signupBtn.addEventListener('click', () => {
            alert('Sign Up button clicked! (Placeholder)');
        });
    }
});
