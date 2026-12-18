function cargarAppsEnMenuInicio() {
    const contenedor = document.getElementById('lista-apps');
    contenedor.innerHTML = '';

    if (window.Android) {
        const appsJson = window.Android.getInstalledApps();
        const apps = JSON.parse(appsJson);

        // Ordenar alfabéticamente
        apps.sort((a, b) => a.name.localeCompare(b.name));

        apps.forEach(app => {
            const btn = document.createElement('button');
            btn.className = 'app-item';

            const img = document.createElement('img');
            img.src = app.icon;
            img.alt = app.name;
            img.className = 'app-icon';

            const span = document.createElement('span');
            span.textContent = app.name;

            btn.appendChild(img);
            btn.appendChild(span);
            btn.onclick = () => window.Android.launchApp(app.packageName);

            contenedor.appendChild(btn);
        });
    } else {
        console.log("Modo navegador: usando datos de prueba");
    }
}
