const PASSWORD = "chine5050"; // Change this to your desired password
const passwordInput = document.getElementById('dashboard-password');
document.getElementById('dashboard-login').onclick = function() {
    const input = passwordInput.value;
    const error = document.getElementById('dashboard-error');
    if (input === PASSWORD) {
        error.textContent = "";
        document.getElementById('dashboard-content').style.display = "block";
        document.querySelector('.dashboard-prompt').style.display = "none";
        // Increment dashboard view count
        fetch('/api/dashboard-view', { method: 'POST' })
            .then(res => res.json())
            .then(data => {
                // Show dashboard view count
                let viewDiv = document.getElementById('dashboard-views');
                if (!viewDiv) {
                    viewDiv = document.createElement('div');
                    viewDiv.id = 'dashboard-views';
                    viewDiv.style.textAlign = 'center';
                    viewDiv.style.margin = '1rem 0';
                    document.querySelector('.dashboard-container').insertBefore(viewDiv, document.getElementById('dashboard-content'));
                }
                viewDiv.textContent = `Total dashboard views: ${data.views}`;
            });
        // Show main page view count
        fetch('/api/main-view', { method: 'GET' })
            .then(res => res.json())
            .then(data => {
                let mainViewDiv = document.getElementById('main-views');
                if (!mainViewDiv) {
                    mainViewDiv = document.createElement('div');
                    mainViewDiv.id = 'main-views';
                    mainViewDiv.style.textAlign = 'center';
                    mainViewDiv.style.margin = '1rem 0';
                    document.querySelector('.dashboard-container').insertBefore(mainViewDiv, document.getElementById('dashboard-content'));
                }
                mainViewDiv.textContent = `Total main page views: ${data.views}`;
            });
        // Load ratings
        fetch('/api/ratings')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch ratings');
                return res.json();
            })
            .then(data => {
                const tbody = document.getElementById('dashboard-ratings');
                tbody.innerHTML = "";
                data.ratings.forEach(r => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `<td>${r.rating}</td><td>${r.timestamp}</td>`;
                    tbody.appendChild(tr);
                });
            })
            .catch(err => {
                error.textContent = "Could not load ratings. Please check your server.";
            });
    } else {
        error.textContent = "Incorrect password. Please try again.";
        passwordInput.classList.add('shake');
        setTimeout(() => {
            error.textContent = "Incorrect password. Please try again.";
            passwordInput.classList.remove('shake');
            passwordInput.value = "";
        }, 1500);
    }
};
